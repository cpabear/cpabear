---
uid: tcp-individual-compliance-and-tax-planning
description: "Stock options and restricted stock, the AMT, the kiddie tax, imputed interest, and foreign income. Free TCP chapter with practice questions."
---

# Equity Compensation, AMT, and Special Income Rules

## Introduction {/* #introduction */}

<Picture name="family" />

REG teaches the everyday parts of an individual return: filing status, dependents, gross income, and deductions. This part of TCP picks up the items that make a return nonroutine, the ones TCP expects you to handle when you prepare or review a return and when a client asks what to do before year end. This chapter covers the income items: equity compensation, the alternative minimum tax, the kiddie tax, imputed interest, and income earned abroad. The planning tools (benefit accounts, deductions, estimated taxes, and gifts of property) follow in [Health Accounts, Deductions, and Estimated Tax](./health-accounts-deductions-and-estimated-tax.md). The year-end review that puts these tools to work, including the effect of changing tax law on timing, has two chapters of its own, starting with [Year-End Tax Planning](./year-end-tax-planning.md).

Throughout, the chapter teaches the law as amended by the **One Big Beautiful Bill Act** (OBBBA, P.L. 119-21), enacted July 4, 2025. The provisions discussed here have been eligible for testing since July 1, 2026, unless the text says otherwise.

---

## Equity Compensation Awards {/* #equity-compensation-awards */}

<Picture name="option-shares" />

Employers often pay key people in stock or in rights to buy stock. For each kind of award, three questions decide the tax result: when the employee has income, whether that income is ordinary or capital, and whether the alternative minimum tax (AMT) is affected.

### Incentive Stock Options (ISOs) {/* #incentive-stock-options-isos */}

An **incentive stock option** under IRC §422 gives an employee the right to buy company stock at a fixed exercise price. ISOs get the most favorable treatment in the Code: there is no regular tax when the option is granted or exercised. If the employee then holds the shares more than 2 years after the grant date and more than 1 year after the exercise date, the entire gain over the exercise price is long-term capital gain when the shares are sold.

<Picture name="ira-shares" />

The catch is the AMT. The **bargain element** at exercise (FMV minus exercise price) is an AMT adjustment in the year of exercise. If the employee sells too early (a **disqualifying disposition**), the favorable treatment is lost and the bargain element becomes ordinary compensation income.

| Event | Regular Tax | AMT |
|---|---|---|
| **Grant** | No income | No adjustment |
| **Exercise** | No income | Bargain element is a positive adjustment |
| **Qualifying disposition** | Sale price minus exercise price is long-term capital gain | AMT basis includes the bargain element, so AMT gain is smaller (a negative adjustment) |
| **Disqualifying disposition** | Bargain element (limited to the actual gain) is ordinary income; any excess is capital gain | No adjustment if the sale is in the same year as the exercise |

> **Example:** Polar Inc. grants Riley ISOs to buy 1,000 shares at \$20 per share. Two years later, when the stock trades at \$50, Riley exercises.
>
> - **At exercise:** Riley has no regular income. The \$30,000 bargain element ((\$50 - \$20) × 1,000) is a positive AMT adjustment that year.
> - **Qualifying sale:** Riley sells 18 months after exercise for \$70 per share. The \$50,000 gain ((\$70 - \$20) × 1,000) is long-term capital gain. For AMT, Riley's basis is \$50,000, so AMT gain is only \$20,000, a \$30,000 negative adjustment in the year of sale.
> - **Disqualifying sale instead:** Riley sells later in the year of exercise for \$70 per share. The \$30,000 bargain element is ordinary compensation income, and the remaining \$20,000 is short-term capital gain. Because the sale is in the same year as the exercise, there is no AMT adjustment.

<MultipleChoice id="MCQ-TCP-00001">

On March 1, 2025, Polar Inc. grants its employee Riley incentive stock options to buy 1,000 shares at \$20 per share, the stock's value that day. Riley exercises the options on January 15, 2026, when the stock trades at \$50, and sells all 1,000 shares on February 1, 2027, for \$70 per share. What amount of ordinary income does Riley report for 2027?

- \$0
  > This treats the sale as a qualifying disposition because Riley held the shares more than 1 year after exercise. The shares must also be held more than 2 years after the grant, which would mean selling after March 1, 2027.
- \$20,000
  > This is the gain after exercise, (\$70 - \$50) × 1,000, which is long-term capital gain. In a disqualifying disposition, the ordinary income is the bargain element at exercise.
- [o] \$30,000
  > The sale is a disqualifying disposition, so the bargain element at exercise, (\$50 - \$20) × 1,000, is ordinary compensation income in the year of sale.
- \$50,000
  > This treats the whole gain as ordinary income. Only the bargain element is ordinary; the gain after exercise is capital gain, long-term here because Riley held the shares more than 1 year.

An ISO sale is a qualifying disposition only if the shares are held more than 2 years after the grant and more than 1 year after the exercise. Riley meets the 1-year test but sells a month before the 2-year test is met, so the sale is disqualifying. Riley reports the \$30,000 bargain element as ordinary income for 2027 and the remaining \$20,000 as long-term capital gain. For AMT, Riley had a \$30,000 positive adjustment in 2026 and now has an offsetting \$30,000 negative adjustment, because the AMT basis already includes the bargain element. Waiting one more month would have made all \$50,000 long-term capital gain.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00002">

On March 1, 2026, Grizzly Inc. grants its employee Kim incentive stock options to buy 1,000 shares at \$20 per share, the stock's value that day. Kim exercises the options on June 1, 2026, when the stock trades at \$50, and sells the shares on November 15, 2026, for \$40 each. What is Kim's 2026 AMT adjustment from the options, and what amount of ordinary income does Kim report, respectively?

- [o] \$0; \$20,000
  > The sale is a disqualifying disposition in the year of exercise, so there is no AMT adjustment, and the ordinary income is the bargain element limited to the actual gain of \$20,000.
- \$0; \$30,000
  > This reports the full bargain element as ordinary income. In a disqualifying disposition, the ordinary income cannot exceed the actual gain on the sale, (\$40 - \$20) × 1,000.
- \$30,000; \$0
  > This applies the rule for an exercise when the shares are still held at year end. Kim sold the shares in 2026, a disqualifying disposition that produces ordinary income.
- \$30,000; \$20,000
  > This keeps the AMT adjustment for the exercise. When the disqualifying sale is in the same year as the exercise, there is no AMT adjustment.

Kim sells within 2 years of the grant and within 1 year of the exercise, so the sale is a disqualifying disposition. The bargain element at exercise is (\$50 - \$20) × 1,000 = \$30,000, but the ordinary income is limited to the actual gain, (\$40 - \$20) × 1,000 = \$20,000. That uses up the whole gain, so Kim has no capital gain or loss: the \$20,000 of ordinary income raises her basis to \$40,000, the amount realized. Because the exercise and the sale fall in the same year, the regular tax already reflects the income, and there is no AMT adjustment.

</MultipleChoice>

#### ISO Qualification Requirements {/* #iso-qualification-requirements */}

<Picture name="giving" />

An option gets the treatment above only if it meets every requirement of §422; an option that fails one is taxed as a nonqualified option, described next. Most of the requirements concern the plan and are settled at grant: shareholders must approve the plan, the exercise price must be at least the stock's value on the grant date, the option must expire within 10 years, and it can pass to someone else only at death. Two requirements depend on the employee's own facts, so they are the ones to check when you prepare a return.

**Employment.** The holder must be an employee of the company (or its parent or a subsidiary) at all times from the grant until 3 months before the exercise, or 1 year before if the employee left because of disability. An option exercised later than that is taxed as a nonqualified option, so the bargain element is compensation income at exercise.

**The \$100,000 limit.** Options count as ISOs only to the extent that the stock first becoming exercisable for the employee in any calendar year is worth \$100,000 or less, measured at the grant date. Options over the limit, taken in the order granted, are nonqualified options.

> **Example:** Polar Inc. grants Riley options on 6,000 shares at \$25 per share, the stock's value that day, and all of them first become exercisable in 2027. The stock they cover is worth \$150,000 at grant, so the options on 4,000 shares (\$100,000) are ISOs and the options on the other 2,000 shares are nonqualified. If Riley exercises all of them when the stock trades at \$40, Riley reports \$30,000 of wages (2,000 × \$15) and has a \$60,000 AMT adjustment (4,000 × \$15).

<MultipleChoice id="MCQ-TCP-00003">

On January 15, 2025, under a qualifying plan, Kodiak Corp. grants its employee Emery options, designated as incentive stock options, to buy 8,000 shares at \$20 per share, the stock's value that day. All of them first become exercisable on January 15, 2026. On March 1, 2026, when the stock trades at \$32, Emery, who has no other options, exercises all of them and keeps the shares through year end. What amount of compensation income does Emery report for 2026, and what is the AMT adjustment from the exercise, respectively?

- \$0; \$96,000
  > This treats every option as an ISO. ISO treatment covers only \$100,000 of stock, valued at grant, that first becomes exercisable in a year; the options over that amount are nonqualified.
- [o] \$36,000; \$60,000
  > The options on 5,000 shares (\$100,000 at the \$20 grant-date value) are ISOs, which give a \$60,000 AMT adjustment, and the other 3,000 are nonqualified, which give \$36,000 of wages.
- \$58,500; \$37,500
  > This measures the limit at the \$32 exercise-date value, which leaves only 3,125 shares as ISOs. The limit uses the stock's value on the grant date.
- \$96,000; \$0
  > This treats every option as nonqualified because the grant exceeds the limit. Only the options over the \$100,000 limit lose ISO treatment.

The stock covered by the options that first become exercisable in 2026 is worth 8,000 × \$20 = \$160,000 at grant. ISO treatment is limited to \$100,000 of that value, or 5,000 shares, so the options on the other 3,000 shares are nonqualified. The bargain element is \$32 - \$20 = \$12 per share. Emery reports 3,000 × \$12 = \$36,000 of wages for the nonqualified options, and Kodiak deducts the same amount. The ISOs produce no regular income, but because Emery still holds those shares at year end, their 5,000 × \$12 = \$60,000 bargain element is a positive AMT adjustment.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00004">

Reese, who is not disabled, resigns from Grizzly Inc. on March 31, 2027. On September 1, 2027, when the stock trades at \$50, Reese exercises incentive stock options granted in 2025 to buy 1,000 shares at \$20 each and still holds the shares at year end. How should Reese treat the \$30,000 bargain element for 2027?

- As a positive AMT adjustment, with no regular income
  > This is the treatment of an ISO exercise. An option exercised more than 3 months after employment ends is not taxed as an ISO, and Reese exercised about 5 months after resigning.
- As long-term capital gain when the shares are sold
  > This is the result of a qualifying ISO disposition, which requires an option that is still an ISO when exercised. Reese's option is taxed as a nonqualified option.
- As compensation income when the shares are sold
  > This is the timing of a disqualifying ISO disposition. A nonqualified option produces compensation income at exercise, not at the later sale.
- [o] As compensation income in the year of exercise
  > Because Reese exercised more than 3 months after leaving, the option is taxed as a nonqualified option, and the bargain element is compensation income in 2027.

An ISO holder must be an employee from the grant until 3 months before the exercise (1 year for an employee who leaves because of disability). Reese resigned on March 31 and exercised on September 1, about 5 months later, so the option is taxed as a nonqualified option. Reese reports (\$50 - \$20) × 1,000 = \$30,000 of compensation income for 2027, takes a \$50,000 basis in the shares, and starts the holding period at exercise. There is no AMT adjustment, because the income is already in regular taxable income. Exercising within 3 months after leaving would have kept ISO treatment.

</MultipleChoice>

### Nonqualified Stock Options (NQSOs) {/* #nonqualified-stock-options-nqsos */}

<Picture name="share-price" />

Any option that does not meet the ISO rules is a **nonqualified stock option**. NQSOs are simpler and less generous. When the option has no readily ascertainable value at grant (the usual case), nothing happens at grant. At exercise, the bargain element is ordinary compensation income, reported as wages and subject to withholding and FICA, and the employer deducts the same amount. The employee's basis in the shares is their FMV at exercise, and the holding period starts then, so any later gain or loss is capital.

If Riley's options above had been NQSOs, Riley would report \$30,000 of wages at exercise. A later sale at \$70 per share would produce \$20,000 of capital gain, long-term if Riley held the shares more than 1 year after exercise.

```drawing
# Same $50,000 gain, different timing and character: ISO vs. NQSO
text: A dual timeline comparing Riley's Polar Inc. options on 1,000 shares granted at $20, exercised 2 years later at $50, and sold 18 months after exercise at $70. On the top qualifying ISO track: $0 regular tax at grant; at exercise, $0 regular income and a +$30,000 AMT adjustment; at the qualifying sale (more than 2 years from grant and 1 year from exercise), all $50,000 is long-term capital gain with a -$30,000 AMT adjustment. On the bottom NQSO track: $0 at grant; at exercise, $30,000 of ordinary wages (subject to FICA, $50,000 basis, $0 AMT); at sale, $20,000 of long-term capital gain.
svg h=540
<g><text x="360" y="34" text-anchor="middle" font-weight="600">Grant ($20/sh)</text><text x="900" y="34" text-anchor="middle" font-weight="600">Exercise, Yr 2 ($50/sh)</text><text x="1450" y="34" text-anchor="middle" font-weight="600">Sale, +18 mo ($70/sh)</text></g>
<g><text x="0" y="106" font-weight="600" fill="var(--green-text)">ISO</text><text class="ax sm" x="0" y="144">(qualifying)</text><trail y="104" stops="360, 900, 1450" /><text class="sm" x="360" y="164" text-anchor="middle">$0 regular tax</text><text class="ax sm" x="360" y="202" text-anchor="middle">$0 AMT</text><text class="sm" x="900" y="164" text-anchor="middle" font-weight="500">$0 regular income</text><text class="sm" x="900" y="202" text-anchor="middle" fill="var(--green-text)" font-weight="500">+$30,000 AMT adj.</text><text class="sm" x="1450" y="164" text-anchor="middle" fill="var(--green-text)" font-weight="600">$50,000 LTCG</text><text class="ax sm" x="1450" y="202" text-anchor="middle">-$30,000 AMT adj.</text></g>
<path d="M0 256H1680" stroke="var(--line)" stroke-width="2" />
<g><text x="0" y="330" font-weight="600">NQSO</text><text class="ax sm" x="0" y="368">(nonqualified)</text><trail y="328" stops="360, 900, 1450" /><text class="sm" x="360" y="388" text-anchor="middle">$0 regular tax</text><text class="ax sm" x="360" y="426" text-anchor="middle">$0 AMT</text><text class="sm" x="900" y="388" text-anchor="middle" font-weight="500">$30,000 wages (+FICA)</text><text class="ax sm" x="900" y="426" text-anchor="middle">Basis becomes $50,000</text><text class="sm" x="1450" y="388" text-anchor="middle" font-weight="500">$20,000 LTCG</text><text class="ax sm" x="1450" y="426" text-anchor="middle">$0 AMT adjustment</text></g>
<g><text class="ax sm" x="0" y="506">Qualifying ISO sale requires holding more than 2 years from grant and more than 1 year from exercise.</text></g>
[phone]
buckets
- [g:ISO (qualifying)]
  - **Grant ($20):** $0 regular, $0 AMT
  - **Exercise ($50):** $0 regular; [g:+$30,000 AMT adj.]
  - **Sale ($70):** [g:$50,000 LTCG]; -$30,000 AMT adj.
- NQSO (nonqualified)
  - **Grant ($20):** $0 regular, $0 AMT
  - **Exercise ($50):** $30,000 wages (+FICA); $50,000 basis
  - **Sale ($70):** $20,000 LTCG; $0 AMT
small Qualifying ISO sale requires holding >2 years from grant and >1 year from exercise.
```

<MultipleChoice id="MCQ-TCP-00005">

Kodiak Corp. grants its employee Casey nonqualified stock options, which have no readily ascertainable value, to buy 1,000 shares at \$15 per share, the stock's value on the grant date. Casey exercises the options in 2026, when the stock trades at \$45 per share, and sells the shares 14 months later for \$40 per share. What total amount of compensation income does Casey report, and what compensation deduction does Kodiak take, respectively?

- \$0; \$0
  > This gives the options ISO treatment: no income at exercise and no deduction for the employer. A nonqualified option produces wages at exercise and a matching deduction.
- \$25,000; \$25,000
  > This measures the compensation at the sale (\$40 - \$15 per share). Compensation is fixed at exercise, and the later \$5,000 decline is a capital loss.
- \$30,000; \$0
  > This denies Kodiak a deduction, which is the rule for an ISO. With a nonqualified option, the employer deducts the amount the employee reports as wages.
- [o] \$30,000; \$30,000
  > Casey reports the \$30,000 bargain element, (\$45 - \$15) × 1,000, as wages at exercise, and Kodiak deducts the same amount.

With no readily ascertainable value at grant, a nonqualified option produces nothing until exercise. At exercise, Casey has \$30,000 of wages, subject to withholding and FICA, and Kodiak deducts \$30,000 in the same year. Casey's basis in the shares is their \$45,000 value at exercise, and the holding period starts then, so the sale 14 months later for \$40,000 produces a \$5,000 long-term capital loss. The decline after exercise does not reduce the compensation already reported.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00006">

In March 2024, Panda Industries grants its employee Emery nonqualified stock options, which have no readily ascertainable value, to buy 1,000 shares at \$10 per share. Emery exercises the options on May 1, 2026, when the stock trades at \$25 per share, and sells all 1,000 shares on January 4, 2027, for \$32 per share. What gain does Emery report on the sale in 2027?

- \$7,000 long-term capital gain
  > This starts the holding period at the grant in 2024. For shares acquired with a nonqualified option, the holding period starts at exercise, and Emery held them about 8 months.
- [o] \$7,000 short-term capital gain
  > Emery's basis is the \$25,000 value at exercise, so the gain is \$32,000 - \$25,000, and the shares were held for only about 8 months after exercise.
- \$22,000 short-term capital gain
  > This uses the \$10 exercise price as basis. The \$15,000 bargain element was taxed as wages at exercise, so it is part of Emery's basis.
- \$22,000 ordinary income
  > This treats the whole gain over the exercise price as compensation at the sale. A nonqualified option produces compensation at exercise; later gain is capital gain.

At exercise in 2026, Emery reports the \$15,000 bargain element, (\$25 - \$10) × 1,000, as wages, and the shares take a \$25,000 basis, their value at exercise. The holding period starts on May 1, 2026, not at the grant, so the January 4, 2027, sale is short-term. The gain is \$32,000 - \$25,000 = \$7,000 of short-term capital gain, taxed at ordinary rates. Holding the shares until after May 1, 2027, would have made the gain long-term.

</MultipleChoice>

### Restricted Stock and Restricted Stock Units (RSUs) {/* #restricted-stock-and-restricted-stock-units-rsus */}

**Restricted stock** is stock the employee receives now but can forfeit until a vesting condition is met, such as staying with the company for three years. Under §83, the employee has ordinary income when the stock vests, equal to its FMV at vesting minus anything the employee paid. A **restricted stock unit (RSU)** is only a promise to deliver shares later, so the employee has ordinary income when the shares are delivered.

<Picture name="w2" />

The **§83(b) election** lets a holder of restricted stock (not RSUs) recognize the income at grant instead. It must be filed within **30 days** after the stock is transferred. The election is a bet that the stock will rise: the ordinary income is locked in at the low grant-date value, later appreciation is capital gain, and the capital gain holding period starts at grant. The risk is forfeiture. If the employee leaves before vesting and forfeits the shares, no deduction is allowed for the income already reported. The only loss allowed is a capital loss for whatever the employee paid for the shares and did not get back.

With or without the election, the employee's basis in the shares is the amount paid for them plus the ordinary income reported, and the capital gain holding period starts on the date that income is recognized: at grant with the election, at vesting without it.

> **Example:** Bear Co. grants Casey 1,000 restricted shares worth \$5 each, vesting in three years. At vesting the shares are worth \$40, and Casey sells them two years after vesting for \$60.
>
> | Item | No Election | §83(b) Election |
> |---|---|---|
> | Ordinary income at grant | \$0 | \$5,000 |
> | Ordinary income at vesting | \$40,000 | \$0 |
> | Basis in shares | \$40,000 | \$5,000 |
> | Long-term capital gain on sale | \$20,000 | \$55,000 |
> | **Total income** | **\$60,000** | **\$60,000** |
>
> Total income is the same either way. The election converts \$35,000 of ordinary income into long-term capital gain. The price is paying tax on \$5,000 at grant, with no deduction if Casey later forfeits the shares.

```drawing
# A Section 83(b) election shifts $35,000 from ordinary income to capital gain
text: Two side-by-side panels for Casey's 1,000 restricted shares in Bear Co., worth $5,000 at grant, $40,000 at vesting in Year 3, and sold for $60,000 in Year 5. On the left, the share value path rises from $5,000 to $40,000 to $60,000, highlighting the $35,000 appreciation between grant and vesting that flips from ordinary income to long-term capital gain under a Section 83(b) election. On the right, two stacked columns show total income is $60,000 either way: without the election, $40,000 is ordinary income and $20,000 is long-term capital gain; with the election, only $5,000 is ordinary income and $55,000 is long-term capital gain.
svg h=520
<g><text x="380" y="34" text-anchor="middle" font-weight="600">Share value from grant to sale</text><text x="1290" y="34" text-anchor="middle" font-weight="600">Total income: $60,000 either way</text></g>
<g><path d="M110 410H760" stroke="var(--text)" stroke-width="3" /><path d="M110 110H760" stroke="var(--line)" stroke-width="2" /><path d="M110 210H760" stroke="var(--line)" stroke-width="2" /><path d="M110 310H760" stroke="var(--line)" stroke-width="2" /><text class="ax sm" x="94" y="122" text-anchor="end">$60K</text><text class="ax sm" x="94" y="222" text-anchor="end">$40K</text><text class="ax sm" x="94" y="322" text-anchor="end">$20K</text><text class="ax sm" x="94" y="422" text-anchor="end">$0</text><text class="ax sm" x="140" y="454" text-anchor="middle">Grant</text><text class="ax sm" x="480" y="454" text-anchor="middle">Vest (Yr 3)</text><text class="ax sm" x="720" y="454" text-anchor="middle">Sale (Yr 5)</text></g>
<g><rect x="140" y="210" width="340" height="175" fill="var(--tint)" opacity="0.65" /><path d="M140 385L480 210L720 110" fill="none" stroke="var(--green)" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" /><circle cx="140" cy="385" r="10" fill="var(--text)" /><circle cx="480" cy="210" r="10" fill="var(--text)" /><circle cx="720" cy="110" r="10" fill="var(--green)" /><text class="sm" x="148" y="356" font-weight="500">$5K</text><text class="sm" x="470" y="190" text-anchor="end" font-weight="500">$40K</text><text class="sm" x="720" y="90" text-anchor="middle" font-weight="600">$60K</text><text class="sm" x="374" y="330" text-anchor="middle" fill="var(--on-tint)" font-weight="600">$35K shifts</text><text class="sm" x="374" y="366" text-anchor="middle" fill="var(--on-tint)">to LTCG</text></g>
<g><column x="980" y="210" width="210" height="200" class="gray" /><column x="980" y="110" width="210" height="100" class="green" /><text class="sm" x="1085" y="170" text-anchor="middle">$20K LTCG</text><text class="sm" x="1085" y="322" text-anchor="middle">$40K ordinary</text><text x="1085" y="454" text-anchor="middle" font-weight="500">No election</text></g>
<g><column x="1320" y="385" width="210" height="25" class="gray" /><column x="1320" y="110" width="210" height="275" class="green" /><text class="sm" x="1425" y="254" text-anchor="middle" font-weight="500">$55K LTCG</text><text class="ax sm" x="1544" y="406">$5K ord.</text><text x="1425" y="454" text-anchor="middle" font-weight="600">Section 83(b)</text></g>
<path d="M920 412H1650" stroke="var(--text)" stroke-width="3" />
small Must file within 30 days of grant. Risk: if forfeited before Year 3, the $5,000 income reported yields no deduction.
[phone]
svg h=500
<g><text x="410" y="34" text-anchor="middle" font-weight="600">Total income: $60,000 either way</text></g>
<g><column x="110" y="200" width="210" height="200" class="gray" /><column x="110" y="100" width="210" height="100" class="green" /><text class="sm" x="215" y="160" text-anchor="middle">$20K LTCG</text><text class="sm" x="215" y="312" text-anchor="middle">$40K ord.</text><text x="215" y="446" text-anchor="middle" font-weight="500">No election</text></g>
<g><column x="450" y="375" width="210" height="25" class="gray" /><column x="450" y="100" width="210" height="275" class="green" /><text class="sm" x="555" y="246" text-anchor="middle" font-weight="500">$55K LTCG</text><text class="ax sm" x="674" y="396">$5K ord.</text><text x="555" y="446" text-anchor="middle" font-weight="600">Section 83(b)</text></g>
<path d="M50 402H790" stroke="var(--text)" stroke-width="3" />
small Grant $5K to vesting $40K to sale $60K. Section 83(b) shifts $35,000 to LTCG (forfeiture forfeits tax paid on $5K).
```

<MultipleChoice id="MCQ-TCP-00007">

On March 1, 2026, Grizzly Inc. transfers 2,000 restricted shares, worth \$8 each, to its employee Jamie, who pays \$1 per share and files a timely Section 83(b) election. The shares vest on March 1, 2028, if Jamie is still employed, and are worth \$25 each when they vest. Jamie sells all of them on June 1, 2029, for \$30 per share. What amount of long-term capital gain does Jamie report on the sale?

- \$10,000
  > This ignores the election. Without it, Jamie would report \$48,000 of ordinary income at vesting and take a \$50,000 basis, leaving \$10,000 of gain. The election fixed the ordinary income at grant instead.
- [o] \$44,000
  > Jamie's basis is the \$2,000 paid plus the \$14,000 of ordinary income reported at grant, or \$16,000, so the gain is \$60,000 - \$16,000. The holding period began at grant, so the gain is long-term.
- \$46,000
  > This uses only the \$14,000 of income reported at grant as basis and leaves out the \$2,000 Jamie paid for the shares.
- \$58,000
  > This uses only the \$2,000 Jamie paid as basis. The \$14,000 of ordinary income Jamie reported at grant is also part of basis, or it would be taxed twice.

The §83(b) election makes Jamie report ordinary income at grant equal to the shares' value less the amount paid: (\$8 - \$1) × 2,000 = \$14,000. Nothing is reported at vesting. Jamie's basis is the amount paid plus the income reported, \$2,000 + \$14,000 = \$16,000, and the holding period starts at grant, so the sale for \$60,000 produces \$44,000 of long-term capital gain. Over the whole period Jamie reports \$58,000 of income (the \$60,000 sale price less the \$2,000 paid), but only \$14,000 of it is ordinary income.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00008">

On April 1, 2026, Polar Inc. transfers 1,000 restricted shares to its employee Casey, who pays \$2 per share. The shares are worth \$12 each that day and vest on April 1, 2029, if Casey is still employed. Casey files a timely Section 83(b) election. In 2027, Casey resigns before the shares vest and forfeits them, and Polar returns nothing. What amount of loss can Casey deduct for 2027?

- \$0
  > This assumes nothing is deductible after a forfeiture. The election denies a deduction for the income Casey reported, but the amount Casey paid for the shares is still deductible as a capital loss.
- [o] \$2,000
  > The loss is limited to the \$2,000 Casey paid for the shares. No deduction is allowed for the \$10,000 of ordinary income reported under the election.
- \$10,000
  > This deducts the ordinary income Casey reported at grant. The forfeiture rule for §83(b) elections allows no deduction for that income.
- \$12,000
  > This uses Casey's full basis, the \$2,000 paid plus the \$10,000 of income reported. Only the amount paid and not returned can be deducted after a forfeiture.

The election made Casey report (\$12 - \$2) × 1,000 = \$10,000 of ordinary income for 2026, giving a \$12,000 basis. On forfeiture, the regulations allow a loss only for the amount paid less any amount received back: \$2,000, a capital loss. The \$10,000 of income reported under the election produces no deduction, which is the price of the bet the election makes. The election is safest when the grant-date value is low and the employee expects to stay until vesting.

</MultipleChoice>

### Employee Stock Purchase Plans (ESPPs) {/* #employee-stock-purchase-plans-espps */}

<Picture name="weigh-dates" />

An **employee stock purchase plan** under §423 lets nearly all employees buy company stock through payroll deductions at up to a 15% discount. Many plans set the price at 85% of the lower of the stock's value on the first day of the offering period (the grant date) and its value on the purchase date. Like an ISO, a qualified ESPP produces no income at grant or purchase, but unlike an ISO, it creates no AMT adjustment. The tax comes at the sale, and it turns on the ISO holding periods: more than 2 years after the grant date and more than 1 year after the purchase.

- **Qualifying disposition:** ordinary income is the lesser of the actual gain over the price paid or the discount measured at the grant date (the grant-date value minus the price figured as if the purchase had been made that day). The rest of the gain is long-term capital gain, and the employer gets no deduction.
- **Disqualifying disposition:** ordinary income is the full discount at purchase (the value at purchase minus the price paid), even if the shares are later sold for less; unlike an ISO, there is no limit to the actual gain. Basis becomes the value at purchase, so any later change is capital gain or loss, and the employer deducts the ordinary income.

> **Example:** On January 1, 2026, the first day of an offering period under Bear Co.'s plan, the stock trades at \$20. On June 30, 2026, when the stock trades at \$30, Casey buys 1,000 shares at \$17 (85% of \$20).
>
> - **Qualifying sale:** Casey sells on March 1, 2028, for \$40 per share. Ordinary income is the lesser of the \$23,000 gain or the \$3,000 grant-date discount, so \$3,000. Basis becomes \$20,000, and the other \$20,000 is long-term capital gain.
> - **Disqualifying sale:** Casey sells on December 1, 2026, for \$40 per share. Ordinary income is the \$13,000 discount at purchase ((\$30 - \$17) × 1,000), and the other \$10,000 is short-term capital gain.

<MultipleChoice id="MCQ-TCP-00009">

Grizzly Inc.'s qualified employee stock purchase plan sets the price at 85% of the lower of the stock's value on the first day of the offering period and its value on the purchase date. The offering period begins on July 1, 2025, when the stock trades at \$50. On December 31, 2025, when it trades at \$40, Jamie buys 1,000 shares for \$34 each. Jamie sells them on August 1, 2027, for \$45 each. What amount of ordinary income does Jamie report for 2027?

- \$0
  > This treats a qualifying ESPP sale like a qualifying ISO sale, with all of the gain capital. A qualifying ESPP disposition still produces ordinary income for the discount.
- \$6,000
  > This is the discount at purchase, (\$40 - \$34) × 1,000, which measures ordinary income in a disqualifying disposition. Jamie's sale is qualifying, so the discount is measured at the grant date.
- [o] \$7,500
  > The grant-date discount, \$50 - (85% × \$50) = \$7.50 per share, is less than the \$11 gain per share, so \$7,500 is ordinary income.
- \$11,000
  > This treats the entire gain over the price paid as ordinary income. Only the lesser of the gain or the grant-date discount is ordinary; the rest is long-term capital gain.

Jamie held the shares more than 2 years after the July 1, 2025, grant date and more than 1 year after the December 31, 2025, purchase, so the sale is a qualifying disposition. Ordinary income is the lesser of the actual gain, \$45,000 - \$34,000 = \$11,000, or the discount at the grant date figured as if Jamie had bought that day, (\$50 - \$42.50) × 1,000 = \$7,500. Jamie reports \$7,500 of ordinary income, takes a \$41,500 basis, and reports \$3,500 of long-term capital gain. Grizzly gets no deduction.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00010">

Under Panda Industries' qualified employee stock purchase plan, Harper buys 1,000 shares on June 30, 2026, for \$34 per share, 85% of the stock's \$40 value on January 1, 2026, the first day of the offering period. The stock trades at \$50 on the purchase date. Harper sells all 1,000 shares on October 1, 2026, for \$44 per share. What amounts of ordinary income and capital gain (loss) does Harper report for 2026, respectively?

- \$0; \$10,000
  > This treats the whole gain as capital gain. An ESPP sale produces ordinary income for the discount, and a sale this soon after purchase uses the full discount at purchase.
- \$6,000; \$4,000
  > This applies the rule for a qualifying disposition. Harper sold within 1 year after the purchase and 2 years after the grant, so the sale is disqualifying.
- \$10,000; \$0
  > This limits the ordinary income to the actual gain, the rule for a disqualifying ISO disposition. An ESPP has no such limit.
- [o] \$16,000; (\$6,000)
  > The \$16,000 discount at purchase, (\$50 - \$34) × 1,000, is ordinary income. It raises basis to \$50,000, so the sale for \$44,000 produces a \$6,000 capital loss.

Harper sold 3 months after the purchase, so the sale is a disqualifying disposition. Ordinary income is the value at purchase minus the price paid, (\$50 - \$34) × 1,000 = \$16,000, reported as wages for 2026 and deductible by Panda. Harper's basis is \$34,000 + \$16,000 = \$50,000, so the sale for \$44,000 produces a \$6,000 short-term capital loss. Unlike a disqualifying ISO disposition, the ordinary income is not limited to the \$10,000 actual gain, so the decline after purchase becomes a capital loss rather than a reduction in compensation.

</MultipleChoice>

---

## Alternative Minimum Tax (AMT) {/* #alternative-minimum-tax-amt */}

<Picture name="parent-child" />

The AMT is a second tax computation that runs alongside the regular one. It starts from regular taxable income, adds back certain deductions and exclusions, subtracts a large exemption, and applies a two-rate schedule. If the resulting **tentative minimum tax** is higher than the regular tax, the difference is owed as AMT. TCP expects you to recall which items enter **alternative minimum taxable income (AMTI)** and to follow the computation.

### The Computation {/* #the-computation */}

| Step | Amount |
|---|---|
| Regular taxable income | Starting point |
| Plus or minus: AMT adjustments | Timing and deduction differences (can be negative) |
| Plus: Tax preference items | Always positive |
| **Equals: AMTI** | |
| Less: Exemption | Reduced by 50% of AMTI above the phase-out threshold |
| Times: AMT rates | 26% and 28%; long-term capital gains and qualified dividends keep their regular rates |
| **Equals: Tentative minimum tax** | |
| Less: Regular tax | |
| **Equals: AMT** | If positive |

OBBBA made the larger TCJA exemption permanent but made it disappear faster at high incomes. Starting in 2026, the exemption is reduced by 50 cents (previously 25 cents) for each dollar of AMTI above the phase-out threshold, and the threshold was reset to \$500,000 (\$1,000,000 for joint filers) for 2026, indexed starting in 2027 (\$515,950 and \$1,031,900 for 2027). The exemption amounts are indexed (for 2026, \$90,100 single and \$140,200 joint; for 2027, \$93,000 and \$144,700). The faster phase-out means a large ISO exercise is more likely to trigger AMT than it was in 2025.

```drawing
# OBBBA's 50% phase-out wipes out the AMT exemption twice as fast
text: A line chart comparing the 2026 single AMT exemption ($90,100, phasing out above $500,000 of AMTI) under OBBBA's 50% phase-out rate against the prior 25% rate. Under the 50% rule, the exemption drops to $40,100 at $600,000 of AMTI and reaches $0 at $680,200. Under the old 25% rate, it would still be $45,050 at $680,200 and would not reach $0 until $860,400.
chart h=480 x=400..900 y=0..100000:25000 $ xt="400 $400K, 500 $500K, 680.2 $680.2K, 860.4 $860.4K"
- line gray dash=1 500,90100 860.4,0 at=715,62000 to=680 ;; Prior 25% rate
- line green 400,90100 500,90100 680.2,0 900,0 at=415,46000 to=580 ;; 2026 rule (50%)
- dot dark 500,90100 at=516,95000 ;; $90,100 starts phasing out
small Up: 2026 single AMT exemption ($140,200 above $1,000,000 AMTI for joint filers). Across: AMTI.
[phone]
chart h=480 x=400..900 y=0..100000:25000 $ xt="500 $500K, 680.2 $680K, 860.4 $860K"
- line gray dash=1 500,90100 860.4,0 at=695,62000 ;; Old 25%
- line green 400,90100 500,90100 680.2,0 900,0 at=425,36000 ;; 2026 (50%)
- dot dark 500,90100 at=520,95000 ;; $90,100
small Up: 2026 single AMT exemption. Across: AMTI (joint: $140,200 over $1M).
```

<MultipleChoice id="MCQ-TCP-00011">

Morgan, a single filer who takes the \$16,100 standard deduction, has 2026 regular taxable income of \$180,000 and regular income tax of \$35,800. In 2026, Morgan exercises incentive stock options with a \$90,000 bargain element, keeps the shares through year end, and receives \$10,000 of interest on private activity bonds issued in 2020. The AMT exemption for a single filer is \$90,100, reduced by 50% of AMTI above \$500,000, and all of Morgan's AMT base is taxed at 26%. What is Morgan's AMT for 2026?

- \$0
  > This leaves out the \$90,000 ISO bargain element. Without it, the tentative minimum tax (\$30,160) would be below the regular tax, but the bargain element is an AMT adjustment in the year of exercise.
- \$13,574
  > This leaves out the standard deduction, which is not allowed for AMT and must be added back to regular taxable income.
- \$15,160
  > This leaves out the private activity bond interest. It is exempt from regular tax but is a tax preference item for AMT.
- [o] \$17,760
  > AMTI is \$296,100, and the tentative minimum tax is 26% × (\$296,100 - \$90,100) = \$53,560, which exceeds the \$35,800 regular tax by \$17,760.

AMTI starts with regular taxable income of \$180,000 and adds back the \$16,100 standard deduction, the \$90,000 ISO bargain element, and the \$10,000 of private activity bond interest, for \$296,100. That is below \$500,000, so the full \$90,100 exemption applies, leaving an AMT base of \$206,000. The tentative minimum tax is 26% × \$206,000 = \$53,560, and the AMT is the excess over regular tax: \$53,560 - \$35,800 = \$17,760. The ISO adjustment is a timing difference that reverses when the shares are sold. The other two add-backs never reverse, but on their own they would not have created any AMT (AMTI of \$206,100 gives a tentative minimum tax of \$30,160, below the regular tax), so the whole \$17,760 becomes a minimum tax credit Morgan can use in later years.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00012">

Robin, a single filer who takes the \$16,100 standard deduction, has 2026 regular taxable income of \$283,900, none of it capital gains or qualified dividends, and regular income tax of \$68,100. In 2026, Robin exercises incentive stock options with a \$100,000 bargain element and keeps the shares through year end. The AMT exemption for a single filer is \$90,100, reduced by 50% of AMTI above \$500,000, and the tentative minimum tax is 26% of the first \$244,500 of the AMT base plus 28% of the rest. What is Robin's AMT for 2026?

- \$0
  > This treats \$500,000 as the point where the AMT begins. That is only where the exemption starts to phase out; AMT is owed whenever the tentative minimum tax exceeds the regular tax.
- \$9,274
  > This leaves out the \$16,100 standard deduction, which is not allowed for AMT and must be added back to regular taxable income.
- \$12,474
  > This taxes the whole \$309,900 AMT base at 26%. The part of the base above \$244,500 is taxed at 28%.
- [o] \$13,782
  > The tentative minimum tax is 26% × \$244,500 + 28% × \$65,400 = \$81,882, which exceeds the \$68,100 regular tax by \$13,782.

AMTI is \$283,900 + \$16,100 standard deduction + \$100,000 bargain element = \$400,000. That is below \$500,000, so the full \$90,100 exemption applies, and the AMT base is \$309,900. The first \$244,500 is taxed at 26% (\$63,570) and the remaining \$65,400 at 28% (\$18,312), for a tentative minimum tax of \$81,882. The AMT is \$81,882 - \$68,100 = \$13,782. Without the ISO exercise, AMTI would be \$300,000 and the tentative minimum tax 26% × \$209,900 = \$54,574, below the regular tax, so all \$13,782 comes from the ISO exercise, a deferral item, and becomes a minimum tax credit for later years.

</MultipleChoice>

### Common Adjustments and Preferences {/* #common-adjustments-and-preferences */}

| Item | AMT Treatment |
|---|---|
| ISO bargain element at exercise | **Add** (adjustment) |
| State and local taxes deducted as an itemized deduction | **Add back** |
| Standard deduction | **Add back** (not allowed for AMT) |
| Interest on private activity bonds | **Add** (preference item) |
| Depreciation | **Adjust** for the difference between regular and AMT methods; the adjustment turns negative in later years |
| Gain on a later sale of ISO stock | **Subtract** the difference, because AMT basis is higher |

Most AMT adjustments are timing differences. AMT paid because of them creates a **minimum tax credit** that can reduce regular tax in later years, which softens the cost of an ISO exercise.

:::tip[Exam Tip]

The ISO bargain element is the most commonly tested AMT adjustment. When a question mentions an ISO exercise, check the AMT consequences in the year of exercise and again in the year of sale.

:::

<MultipleChoice id="MCQ-TCP-00013">

In 2026, Morgan, a single filer, exercises incentive stock options with a \$100,000 bargain element and still holds the shares at year end. Morgan's regular taxable income is \$420,000, after itemized deductions of \$40,000 for state and local taxes and \$15,000 for charitable contributions. Morgan has no other AMT adjustments or preferences. The 2026 AMT exemption for a single filer is \$90,100, reduced by 50% of AMTI above \$500,000. What is Morgan's AMT exemption for 2026?

- [o] \$60,100
  > AMTI is \$420,000 + \$40,000 + \$100,000 = \$560,000, which is \$60,000 over the threshold. The exemption falls by 50% of that excess, or \$30,000.
- \$75,100
  > This reduces the exemption by 25 cents per dollar, the rule before 2026. OBBBA doubled the phase-out rate to 50 cents starting in 2026.
- \$80,100
  > This leaves out the \$40,000 of state and local taxes, which are not deductible for AMT and must be added back. AMTI of \$520,000 would cut the exemption by only \$10,000.
- \$90,100
  > This leaves out the ISO bargain element. It is an AMT adjustment in the year of exercise even though it is not regular income, and it pushes AMTI over the threshold.

AMTI starts with regular taxable income of \$420,000, adds back the \$40,000 of state and local taxes deducted for regular tax, and adds the \$100,000 ISO bargain element, for \$560,000. The charitable contributions are deductible for AMT too, so they stay out. The exemption is \$90,100 - 50% × (\$560,000 - \$500,000) = \$60,100. A large ISO exercise both creates AMTI and shrinks the exemption, which is why the faster phase-out makes AMT more likely after a big exercise.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00014">

A taxpayer who files as single computes alternative minimum taxable income for 2026. Which of the following items is a negative adjustment in that computation?

- Taking the standard deduction instead of itemizing
  > This is a positive adjustment. The standard deduction is not allowed for AMT, so it is added back to regular taxable income.
- Receiving interest on private activity bonds issued in 2020
  > This is a tax preference item, and preferences are always added. The interest is exempt from regular tax but not from the AMT.
- Exercising ISOs and holding the shares at year end
  > This is a positive adjustment. The bargain element is added to AMTI in the year of exercise when the shares are still held at year end.
- [o] Selling ISO stock acquired by an exercise in 2024
  > The AMT basis of the stock includes the bargain element added in 2024, so the AMT gain is smaller than the regular gain, and the difference is subtracted.

Most adjustments add to regular taxable income, and preference items always do. An adjustment turns negative when an earlier timing difference reverses. Shares acquired by exercising an ISO have a higher basis for AMT, because the bargain element was added to AMTI in the year of exercise, so when they are sold in a later year the AMT gain is smaller and the difference is subtracted. Depreciation adjustments reverse the same way in an asset's later years.

</MultipleChoice>

### The Minimum Tax Credit {/* #the-minimum-tax-credit */}

<Picture name="bond" />

AMT is not always a permanent cost. The items that create it come in two kinds. **Deferral items**, such as the ISO bargain element and the depreciation adjustment, change only when income is taxed, so they reverse in later years. **Exclusion items**, such as the add-backs for the standard deduction and for state and local taxes, and the preference for private activity bond interest, never reverse. AMT caused by deferral items becomes a **minimum tax credit**; AMT caused by exclusion items is never recovered. To measure the credit, recompute the AMT counting only the exclusion items. The credit is the actual AMT minus that amount.

The credit carries forward indefinitely, with no carryback. In a later year it reduces regular tax, but only by the amount that regular tax exceeds that year's tentative minimum tax, so using it can never create AMT. Whatever is not used keeps carrying forward. The sale of ISO shares often frees up credit, because the negative adjustment in the year of sale lowers the tentative minimum tax.

> **Example:** Riley pays \$12,000 of AMT for 2026, all of it caused by an ISO exercise, so the whole \$12,000 becomes a credit. In 2027, Riley's regular tax is \$46,000 and tentative minimum tax is \$41,000. Riley uses \$5,000 of the credit, pays \$41,000, and carries the other \$7,000 to 2028.

```drawing
# The minimum tax credit cuts regular tax only down to the TMT floor
text: Two side-by-side panels for Riley's 2027 return. On the left, 2027 regular tax is $46,000 and tentative minimum tax (TMT) is $41,000, so the $5,000 gap above the $41,000 TMT floor is the most minimum tax credit Riley can use, reducing 2027 tax paid to $41,000. On the right, Riley's $12,000 minimum tax credit from the 2026 ISO exercise splits into $5,000 used in 2027 and $7,000 carried forward indefinitely to 2028.
svg h=500
<g><text x="390" y="34" text-anchor="middle" font-weight="600">2027 tax vs. TMT floor</text><text x="1280" y="34" text-anchor="middle" font-weight="600">2026 MTC ($12,000 from ISOs)</text></g>
<g><column x="130" y="138" width="210" height="270" class="gray" /><column x="130" y="105" width="210" height="33" class="green" /><text x="235" y="88" text-anchor="middle" font-weight="600">$46,000</text><text class="sm" x="235" y="286" text-anchor="middle">$41,000 paid</text><text x="235" y="454" text-anchor="middle" font-weight="500">Regular tax</text></g>
<g><column x="440" y="138" width="210" height="270" class="dark" /><text x="545" y="122" text-anchor="middle" font-weight="600">$41,000</text><text x="545" y="454" text-anchor="middle" font-weight="500">TMT floor</text></g>
<g><path d="M90 138H740" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" /><text class="sm" x="756" y="148" fill="var(--green-text)" font-weight="500">-$5,000 MTC cap</text></g>
<path d="M80 410H700" stroke="var(--text)" stroke-width="3" />
<g><column x="1050" y="278" width="200" height="130" class="green" /><text x="1150" y="260" text-anchor="middle" font-weight="600">$5,000</text><text x="1150" y="454" text-anchor="middle" font-weight="500">Used in 2027</text></g>
<g><column x="1320" y="226" width="200" height="182" class="gray" /><text x="1420" y="208" text-anchor="middle" font-weight="600">$7,000</text><text x="1420" y="454" text-anchor="middle" font-weight="500">Carried to 2028</text></g>
<path d="M1000 410H1570" stroke="var(--text)" stroke-width="3" />
[phone]
[left 100]
cap 2027 regular tax ($46,000) vs. TMT floor ($41,000)
stack max=46000
- gray 41000 $41,000 ;; Paid (TMT floor)
- green 5000 $5,000 ;; Cut by MTC
cap 2026 minimum tax credit ($12,000 total)
stack max=12000
- green 5000 $5,000 ;; Used in 2027
- gray 7000 $7,000 ;; Carried to 2028
```

<MultipleChoice id="MCQ-TCP-00015">

Kim paid \$9,000 of AMT for 2026, all of it caused by exercising incentive stock options, and had no earlier minimum tax credit. For 2027, Kim's regular income tax is \$52,000, her tentative minimum tax is \$48,500, and she has no other credits. Kim still holds the ISO shares at the end of 2027. What amount of minimum tax credit does Kim carry forward to 2028?

- \$0
  > This uses the entire \$9,000 credit in 2027. The credit can reduce regular tax only down to the tentative minimum tax, which allows \$3,500 this year.
- \$3,500
  > This is the credit Kim uses in 2027, the excess of her regular tax over her tentative minimum tax. The question asks what remains for 2028.
- [o] \$5,500
  > Kim uses \$3,500, the excess of her \$52,000 regular tax over her \$48,500 tentative minimum tax, and carries the remaining \$5,500 forward.
- \$9,000
  > This assumes the credit cannot be used until the ISO shares are sold. It can be used in any later year in which regular tax exceeds the tentative minimum tax.

All of Kim's 2026 AMT came from the ISO exercise, a deferral item, so all \$9,000 becomes a minimum tax credit. In 2027, the credit can reduce regular tax only to the tentative minimum tax: \$52,000 - \$48,500 = \$3,500. Kim pays \$48,500 for 2027, and \$9,000 - \$3,500 = \$5,500 carries forward with no time limit. A later sale of the shares, which lowers the tentative minimum tax, would let her use more of it.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00016">

Alex owes AMT for 2026. Which of the following items, to the extent it causes the AMT, creates a minimum tax credit that Alex can use in later years?

- The add-back of state and local income taxes
  > State and local taxes are never deductible for AMT, so the add-back is an exclusion item. It never reverses, and AMT it causes is not recovered.
- The add-back of the standard deduction
  > The standard deduction is permanently disallowed for AMT. It is an exclusion item, so AMT it causes creates no credit.
- Interest on private activity bonds issued in 2020
  > This preference never reverses, because the interest is never taxed for regular tax. It is an exclusion item, so AMT it causes creates no credit.
- [o] The AMT depreciation adjustment on equipment
  > AMT depreciation on some property is slower, and the adjustment reverses in the asset's later years. As a deferral item, AMT it causes becomes a minimum tax credit.

The minimum tax credit gives back AMT that only changes when income is taxed. Deferral items, such as depreciation and the ISO bargain element, reverse in later years, so AMT they cause becomes a credit against later regular tax. Exclusion items, including the disallowed standard deduction, state and local taxes, and private activity bond interest, never reverse, so AMT they cause is a permanent cost.

</MultipleChoice>

---

## Tax on a Child's Unearned Income (Kiddie Tax) {/* #tax-on-a-childs-unearned-income-kiddie-tax */}

<Picture name="tax-return" />

Parents in high brackets have an obvious incentive to move investment assets to their children, whose income would otherwise be taxed at the lowest rates. The **kiddie tax** under §1(g) blocks most of that benefit by taxing a child's net unearned income at the parent's marginal rate.

The kiddie tax applies to a child who, at the end of the year:

1. Is under age 18, or is age 18 or a full-time student age 19 through 23 whose earned income does not exceed half of the child's own support,
2. Has at least one living parent,
3. Does not file a joint return, and
4. Has unearned income above the threshold (\$2,700 for 2026 and \$2,800 for 2027, indexed).

The child's unearned income (interest, dividends, capital gains, and other investment income) is split into three layers. The first layer is offset by the child's standard deduction, the second is taxed at the child's own rates, and everything above that is **net unearned income** taxed at the parent's rate. Each of the first two layers is \$1,350 for 2026 (\$1,400 for 2027). Earned income, such as wages from a summer job, is always taxed at the child's rates.

> **Example:** Dana's 16-year-old child has \$5,000 of taxable interest and no other income in 2026. The child's rate is 10%, and Dana's marginal rate is 32%.
>
> | Part of the interest | How it is taxed | Tax |
> |---|---|---:|
> | First \$1,350 | Offset by the child's standard deduction | \$0 |
> | Next \$1,350 | At the child's rate, 10% | 135 |
> | Remaining \$2,300 of net unearned income | At Dana's rate, 32% | 736 |
> | Total | | **\$871** |

```drawing
# A child's $5,000 of interest splits into three tax layers
text: A vertical stack of Dana's 16-year-old child's $5,000 of interest income in 2026. The bottom $1,350 is offset by the child's standard deduction at 0% ($0 tax). The middle $1,350, up to the $2,700 threshold, is taxed at the child's 10% rate ($135 tax). The top $2,300 of net unearned income is taxed at Dana's 32% marginal rate ($736 tax), for $871 total tax.
svg h=520
<g><column x="540" y="378" width="280" height="114" class="gray" /><text x="500" y="424" text-anchor="end" font-weight="500">Standard deduction</text><text class="ax" x="500" y="468" text-anchor="end">$1,350</text><text x="856" y="424" font-weight="500">Tax free (0%)</text><text class="ax" x="856" y="468">$0 tax</text></g>
<g><column x="540" y="250" width="280" height="116" class="dark" /><text x="500" y="296" text-anchor="end" font-weight="500">Child's layer</text><text class="ax" x="500" y="340" text-anchor="end">$1,350</text><text x="856" y="296" font-weight="500">Child's rate (10%)</text><text class="ax" x="856" y="340">$135 tax</text></g>
<g><column x="540" y="26" width="280" height="212" class="green" /><text x="500" y="122" text-anchor="end" font-weight="500">Net unearned income</text><text class="ax" x="500" y="166" text-anchor="end">$2,300</text><text x="856" y="122" font-weight="500">Dana's rate (32%)</text><text class="ax" x="856" y="166">$736 tax (total: $871)</text></g>
<g><path d="M516 244H1320" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" /><text x="1340" y="256">$2,700 threshold</text></g>
<g><path d="M516 372H1320" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" /><text x="1340" y="384">$1,350</text></g>
[phone]
svg h=520
<g><column x="210" y="378" width="160" height="114" class="gray" /><text x="190" y="424" text-anchor="end" font-weight="500">Exempt</text><text class="ax" x="190" y="468" text-anchor="end">$1,350</text><text x="394" y="424" font-weight="500">0% rate</text><text class="ax" x="394" y="468">$0 tax</text></g>
<g><column x="210" y="250" width="160" height="116" class="dark" /><text x="190" y="296" text-anchor="end" font-weight="500">Child</text><text class="ax" x="190" y="340" text-anchor="end">$1,350</text><text x="394" y="296" font-weight="500">10% rate</text><text class="ax" x="394" y="340">$135 tax</text></g>
<g><column x="210" y="26" width="160" height="212" class="green" /><text x="190" y="122" text-anchor="end" font-weight="500">Kiddie tax</text><text class="ax" x="190" y="166" text-anchor="end">$2,300</text><text x="394" y="122" font-weight="500">Dana's 32%</text><text class="ax" x="394" y="166">$736 (total $871)</text></g>
<g><path d="M196 244H670" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" /><text x="810" y="256" text-anchor="end">$2,700</text></g>
<g><path d="M196 372H670" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" /><text x="810" y="384" text-anchor="end">$1,350</text></g>
```

The child normally reports the kiddie tax on the child's own return (Form 8615). If the child's only income is interest and dividends below an indexed ceiling, the parent can instead elect to include it on the parent's return (Form 8814), which avoids a separate return but can raise the parent's AGI and shrink the parent's AGI-based benefits.

Because the kiddie tax reaches only current income, gifts to children work better when the property produces little current income: growth stock that will not be sold until the child is older, or tax-exempt bonds. Accounts that defer income, such as a 529 plan or a Trump account (see [Personal Financial Planning](/textbook/tcp/personal-financial-planning)), avoid the kiddie tax while the money stays in the account.

<MultipleChoice id="MCQ-TCP-00017">

In 2027, Dana's 15-year-old child has \$6,000 of taxable interest from bonds the child's grandparents gave the child, and no other income. Dana's marginal rate is 35%, and the child's own rate is 10%. For 2027, the child's standard deduction is \$1,400, and the kiddie tax reaches unearned income above \$2,800. What is the child's 2027 income tax?

- \$460
  > This taxes all \$4,600 of taxable income at the child's 10% rate and ignores the kiddie tax. The child is under 18 and has a living parent, so unearned income above \$2,800 is taxed at Dana's rate.
- \$1,120
  > This is only the tax on the \$3,200 of net unearned income at Dana's 35% rate. The child also owes 10% on the \$1,400 layer taxed at the child's own rate.
- [o] \$1,260
  > The first \$1,400 is offset by the standard deduction, the next \$1,400 is taxed at 10% (\$140), and the remaining \$3,200 is taxed at 35% (\$1,120).
- \$1,610
  > This taxes everything above the standard deduction at Dana's rate. Only unearned income above \$2,800 is net unearned income; the layer between \$1,400 and \$2,800 is taxed at the child's rate.

The child's \$6,000 of interest splits into three layers: \$1,400 offset by the child's standard deduction, \$1,400 taxed at the child's 10% rate (\$140), and \$3,200 of net unearned income taxed at Dana's 35% rate (\$1,120). The child's tax is \$1,260. Who gave the child the bonds does not matter; the kiddie tax looks at the child's age and support, whether a parent is living, and the amount of unearned income.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00018">

Four children each have \$6,000 of interest income in 2026, no other unearned income, and two living parents. Ages are at the end of 2026. Which of the following is subject to the kiddie tax for 2026?

- [o] A 17-year-old whose wages exceed half of her support
  > A child under 18 at year end is subject to the kiddie tax whatever her earned income. The support test applies only to children who are 18 and to full-time students 19 through 23.
- An 18-year-old whose wages exceed half of her support
  > At 18, the kiddie tax applies only if the child's earned income does not exceed half of her support. Her wages exceed that, so her income is taxed at her own rates.
- A 20-year-old who attends college part-time
  > A child 19 through 23 is covered only if a full-time student. A 20-year-old who studies part-time is outside the kiddie tax.
- A 16-year-old who files a joint return with her spouse
  > A child who files a joint return is not subject to the kiddie tax, even if under 18.

The kiddie tax applies to a child who is under 18 at the end of the year, or who is 18 or a full-time student 19 through 23 and whose earned income does not exceed half of the child's own support, provided a parent is living, the child does not file a joint return, and unearned income exceeds the \$2,700 threshold for 2026. The 17-year-old meets these conditions; her wages do not matter at her age, although they are taxed at her own rates. The 18-year-old supports herself with earnings, the 20-year-old is not a full-time student, and the 16-year-old files jointly.

</MultipleChoice>

### The Parent's Election {/* #the-parents-election */}

<Picture name="marked-return" />

A child who owes the kiddie tax normally files a return with Form 8615. For a child with modest investment income, a parent can skip that return by electing to report the child's income on the parent's own return (Form 8814). The election is available only if:

- the child is under 19 at the end of the year, or under 24 if a full-time student;
- the child's only income is interest and dividends, including capital gain distributions;
- the child's gross income is more than \$1,350 but less than \$13,500 for 2026 (10 times the base amount);
- no estimated tax was paid and no tax was withheld for the child; and
- the child does not file a joint return.

The arithmetic follows the same layers. The parent adds the child's income above \$2,700 to the parent's own gross income, where it is taxed at the parent's rates, and adds a separate tax of 10% of the child's income between \$1,350 and \$2,700 (at most \$135 for 2026). The first \$1,350 stays tax free.

For interest income, the tax usually comes out the same as on the child's return, so the cost of the election lies elsewhere. The amount added raises the parent's AGI, which can shrink AGI-based deductions and credits and add to the net investment income tax. And qualified dividends that might be taxed at 0% on the child's return bear the 10% tax instead.

> **Example:** If Dana makes the election for the child in the example above, Dana adds \$5,000 - \$2,700 = \$2,300 to Dana's own income, taxed at 32% (\$736), plus \$135 of tax on the middle layer. The total, \$871, is the same as on the child's return, but Dana's AGI rises by \$2,300.

<MultipleChoice id="MCQ-TCP-00019">

In 2026, Dana's 12-year-old child has \$9,000 of taxable interest from corporate bonds and no other income, and no tax was withheld or paid for the child. Dana, whose marginal rate is 32%, elects to report the child's interest on Dana's own return. For 2026, the kiddie tax base amount is \$1,350. By how much does the election increase Dana's federal income tax?

- \$2,016
  > This taxes only the \$6,300 above \$2,700 at Dana's rate. The election also adds a tax of 10% on the child's income between \$1,350 and \$2,700, or \$135.
- [o] \$2,151
  > Dana adds \$6,300 to income, taxed at 32% (\$2,016), plus 10% of the \$1,350 middle layer (\$135).
- \$2,448
  > This taxes everything above the first \$1,350 at Dana's rate, 32% × \$7,650. The layer between \$1,350 and \$2,700 bears only the 10% tax.
- \$2,880
  > This taxes all \$9,000 at Dana's rate. The first \$1,350 is tax free, and the next \$1,350 bears only 10%.

The child qualifies for the election: under 19, interest as the only income, gross income between \$1,350 and \$13,500, and no withholding or estimated payments. Dana adds \$9,000 - \$2,700 = \$6,300 to Dana's own income, taxed at 32% (\$2,016), and adds 10% × \$1,350 = \$135, for \$2,151. That equals the tax the child would have owed on the child's own return, but Dana's AGI is \$6,300 higher, which can cost Dana AGI-based benefits.

</MultipleChoice>

---

## Imputed Interest on Below-Market Loans {/* #imputed-interest-on-below-market-loans */}

<Picture name="couple" />

When a lender charges less than market interest, the borrower receives something of value: the use of money at a discount. **Section 7872** makes that benefit visible. It treats the lender as charging interest at the **applicable federal rate (AFR)** and treats the forgone interest as transferred from the lender to the borrower and then paid back as interest. What the first transfer is called depends on the relationship:

| Loan | Deemed Transfer to Borrower | Lender Reports | Borrower Reports |
|---|---|---|---|
| **Gift loan** (for example, parent to child) | Gift | Interest income | Deemed interest paid, deductible only if it qualifies (investment or home mortgage interest) |
| **Compensation-related loan** (employer to employee) | Compensation | Interest income, plus a deduction for the compensation | Compensation income, plus deemed interest paid as above |
| **Corporation-to-shareholder loan** | Dividend (to the extent of E&P) | Interest income, with no deduction for the dividend | Dividend income, plus deemed interest paid as above |

> **Example:** Grizzly Inc. lends its employee Quinn \$100,000 interest-free, payable on demand, when the AFR is 4%. For the year, Grizzly Inc. is treated as paying Quinn \$4,000 of compensation (which it deducts) and receiving \$4,000 of interest income. Quinn reports \$4,000 of compensation income and is treated as paying \$4,000 of interest, which is nondeductible personal interest unless the loan qualifies as investment or home mortgage debt.

Small loans are exempt, and gift loans of \$100,000 or less get relief tied to the borrower's investment income. Those exceptions, term loans, and seller-financed sales are covered in [Related Party Transactions](/textbook/tcp/property-transactions/related-party-transactions).

<MultipleChoice id="MCQ-TCP-00020">

On January 1, 2026, Bear Co. lends \$200,000 to Alex, its sole shareholder, interest-free and payable on demand. Alex uses the money to buy a boat for personal use. The loan is outstanding all year, the applicable federal rate is 4%, and Bear Co. has ample earnings and profits. By how much does the loan increase Bear Co.'s taxable income and Alex's AGI for 2026, respectively?

- \$0; \$0
  > This ignores §7872. A \$200,000 interest-free loan fits none of the exceptions, so \$8,000 of forgone interest is imputed.
- \$0; \$8,000
  > This gives Bear Co. a deduction that offsets the imputed interest, which is the treatment of a loan to an employee. A deemed dividend is not deductible.
- \$8,000; \$0
  > This lets Alex deduct the deemed interest against the dividend. Interest on a loan used for a personal purchase is nondeductible personal interest, and even deductible investment interest would be an itemized deduction, which does not reduce AGI.
- [o] \$8,000; \$8,000
  > Bear Co. has \$8,000 of interest income and no deduction for the deemed dividend, and Alex has an \$8,000 dividend and no deduction for the deemed interest.

Section 7872 treats Bear Co. as paying Alex the \$8,000 of forgone interest (4% × \$200,000) and Alex as paying it back as interest. Because Alex is a shareholder, the first payment is a dividend: Bear Co. cannot deduct it, but it reports the \$8,000 of deemed interest it receives, so its taxable income rises by \$8,000. Alex reports an \$8,000 dividend, and the deemed interest he pays is personal interest, which is not deductible, so his AGI also rises by \$8,000. Had Alex been an employee rather than a shareholder, Bear Co. would have deducted the deemed compensation and its taxable income would not have changed.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00021">

On January 1, 2026, Dana lends her son \$250,000, payable on demand, at 1% interest, and the son pays her \$2,500 of interest for 2026. The loan is outstanding all year, the applicable federal rate is 4%, and the son's net investment income for 2026 is \$800. Dana makes no other loans or gifts to her son. What amount of interest income should Dana report for 2026?

- \$2,500
  > This reports only the interest actually paid, as if the exception for small gift loans applied because the son's investment income is low. That relief covers only gift loans of \$100,000 or less.
- \$7,500
  > This reports only the imputed interest. Dana also has the \$2,500 of interest her son actually paid.
- [o] \$10,000
  > Dana reports the \$2,500 her son paid plus \$7,500 of forgone interest, the 4% AFR interest less the 1% charged, for a total equal to interest at the AFR.
- \$12,500
  > This imputes the full 4% without subtracting the 1% Dana charged, then adds the interest actually paid. Only the shortfall below the AFR is imputed.

This is a gift loan of more than \$100,000, so none of the exceptions applies. Interest at the AFR would be 4% × \$250,000 = \$10,000, and the son pays only \$2,500, so the forgone interest is \$7,500. Section 7872 treats Dana as giving her son \$7,500 (a gift within the annual exclusion) and the son as paying it back to her as interest. Dana's interest income is the \$2,500 actually paid plus the \$7,500 deemed paid, or \$10,000.

</MultipleChoice>

---

## Income Earned Outside the U.S. {/* #income-earned-outside-the-us */}

<Picture name="foreign-tax-baskets" />

U.S. citizens and resident aliens are taxed on **worldwide income**, so wages earned in another country belong on the U.S. return. Two provisions prevent double taxation: the **foreign tax credit** and the **foreign earned income exclusion (FEIE)** under §911. A taxpayer cannot claim a credit for foreign taxes on income that has been excluded.

To use the FEIE, the taxpayer must have a **tax home** in a foreign country and meet one of two tests:

- **Bona fide residence test:** a bona fide resident of a foreign country for an uninterrupted period that includes an entire tax year, or
- **Physical presence test:** physically present in a foreign country for at least **330 full days** during any 12 consecutive months.

The exclusion covers **earned income only** (wages, salaries, and self-employment income), not interest, dividends, or pensions. The maximum is indexed (\$132,900 for 2026 and \$137,300 for 2027) and is prorated for a partial qualifying year. A taxpayer can also exclude or deduct a **foreign housing amount**, the reasonable housing costs above a base amount.

Two rules surprise people. First, the exclusion does not remove income from the bottom of the rate schedule. Under the **stacking rule**, the remaining income is taxed at the rates that would apply if the excluded income were still included. Second, the FEIE is an income tax rule only: self-employment tax is still due on excluded self-employment income. The relief from it comes from a social security (**totalization**) agreement between the United States and the other country, if there is one. Under most of these agreements, a self-employed person pays social security tax only to the country where the person lives, and a certificate of coverage from that country, attached to the U.S. return, exempts the earnings from U.S. self-employment tax. Without an agreement, a self-employed citizen living abroad can owe social security tax to both countries.

> **Example:** Kodiak Partners sends Avery, a U.S. citizen, to work in Germany for all of 2026 at a salary of \$150,000. Avery meets the physical presence test and elects the exclusion (\$132,900 for 2026). Only \$17,100 of salary is taxable, but it is taxed at the rates that apply to income between \$132,900 and \$150,000, not at the 10% and 12% rates. When the foreign country's tax rate is higher than the U.S. rate, the foreign tax credit alone often eliminates U.S. tax on the salary, so the exclusion adds little.

```drawing
# The FEIE removes the bottom slice, pushing taxable pay to higher rates
text: A vertical stack of Avery's $150,000 salary in 2026. The $132,900 foreign earned income exclusion sits at the bottom and uses up the 10% and 12% brackets. The remaining $17,100 sits on top, above the $132,900 line, and is taxed at the higher rates that apply between $132,900 and $150,000.
svg h=520
<g><column x="590" y="106" width="300" height="384" class="gray" /><text x="930" y="286" font-weight="500">Excluded under FEIE</text><text class="ax" x="930" y="334">Uses up the lower brackets (10%, 12%)</text></g>
<g><column x="590" y="20" width="300" height="76" class="green" /><text x="930" y="68" font-weight="500">$17,100 taxed at top rates</text></g>
<g><path d="M566 101H1310" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" /><text x="1330" y="114">$132,900</text></g>
<g><text x="550" y="68" text-anchor="end" font-weight="500">Taxable salary</text></g>
<g><text x="550" y="286" text-anchor="end" font-weight="500">Excluded salary</text><text class="ax" x="550" y="334" text-anchor="end">$132,900</text></g>
[phone]
svg h=520
<g><column x="195" y="106" width="180" height="384" class="gray" /><text x="400" y="286" font-weight="500">Excluded FEIE</text><text class="ax" x="400" y="334">Fills 10%-12% brackets</text></g>
<g><column x="195" y="20" width="180" height="76" class="green" /><text x="400" y="68" font-weight="500">$17,100 at top rates</text></g>
<g><path d="M180 101H630" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" /><text x="810" y="114" text-anchor="end">$132,900</text></g>
<g><text x="172" y="68" text-anchor="end" font-weight="500">Taxable</text></g>
<g><text x="172" y="286" text-anchor="end" font-weight="500">Excluded</text><text class="ax" x="172" y="334" text-anchor="end">$132,900</text></g>
```

<MultipleChoice id="MCQ-TCP-00022">

Avery, a U.S. citizen, lives in Country X for all of 2027, earning \$160,000 of net self-employment income there as a consultant and \$4,000 of interest from a Country X bank. The United States has no social security (totalization) agreement with Country X. Avery qualifies for and elects the foreign earned income exclusion, \$137,300 for 2027. Which of the following statements about Avery's 2027 U.S. taxes is correct?

- [o] The excluded earnings are still subject to self-employment tax.
  > The exclusion is an income tax rule only. Self-employment tax is figured on all of Avery's net earnings, including the \$137,300 excluded from income, and with no totalization agreement, nothing exempts them.
- The \$4,000 of interest is also excluded from gross income.
  > The exclusion covers only earned income, such as wages and self-employment income. Interest is investment income, so it stays taxable.
- The \$22,700 of taxable earnings is taxed starting at the 10% rate.
  > Under the stacking rule, the remaining income is taxed at the rates that would apply if the excluded \$137,300 were still included, not from the bottom of the rate schedule.
- Country X tax on the excluded earnings is eligible for the credit.
  > No foreign tax credit is allowed for foreign tax on income that has been excluded. Only tax on income Avery does not exclude can be credited.

The foreign earned income exclusion removes up to \$137,300 of Avery's consulting income from income tax, and does nothing else. The \$22,700 that remains is taxed at the rates for income above \$137,300 (the stacking rule), the bank interest is fully taxable because it is not earned income, foreign tax on the excluded income cannot also be credited, and self-employment tax still applies to all of Avery's net earnings. Had the United States and Country X had a totalization agreement, Avery, who lives in Country X, would generally pay social security tax there instead.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00023">

Parker, a U.S. citizen, establishes a tax home in Country Y in 2026 and meets the physical presence test for a 12-month period that includes 146 days of 2026. Parker earns \$80,000 of salary for work in Country Y during those 146 days and, earlier in 2026, \$90,000 for work in the United States. Parker elects the foreign earned income exclusion, which is \$132,900 for 2026. What amount of 2026 income can Parker exclude?

- \$0
  > This requires a full tax year abroad, a condition of the bona fide residence test. The physical presence test can be met with a 12-month period that spans two tax years.
- \$32,000
  > This applies the 146/365 fraction to Parker's foreign salary. The fraction prorates the maximum exclusion, and Parker's foreign salary is more than the prorated amount.
- [o] \$53,160
  > The maximum exclusion is prorated for the 146 qualifying days, \$132,900 × 146 ÷ 365, and Parker's \$80,000 of foreign salary exceeds it.
- \$80,000
  > This excludes all of the foreign salary because it is below \$132,900. For a partial qualifying year, the maximum exclusion is prorated by days.

Parker qualifies under the physical presence test, but only 146 days of 2026 fall in the qualifying period, so the maximum exclusion is \$132,900 × 146 ÷ 365 = \$53,160. The exclusion is the lesser of that amount or Parker's foreign earned income for the period, \$80,000, so Parker excludes \$53,160. The \$90,000 earned in the United States is not foreign earned income. The other \$26,840 of foreign salary and the U.S. wages are taxable, at the rates that would apply if the excluded amount were still included.

</MultipleChoice>

### The Foreign Housing Exclusion {/* #the-foreign-housing-exclusion */}

<Picture name="insurance" />

Housing abroad often costs more than at home, so §911 adds a second benefit to the earned income exclusion. A taxpayer who qualifies for the FEIE can also exclude a **housing amount**: reasonable housing expenses for the taxpayer and family above a base amount. Housing expenses include rent, utilities other than telephone, insurance, and furniture rental, but not the cost of buying a home, mortgage principal, or domestic help. Two percentages of the maximum exclusion set the amount, and both are prorated by days for a partial qualifying year:

- **Base amount:** 16% of the maximum exclusion (\$21,264 for 2026).
- **Limit:** expenses count only up to 30% of the maximum exclusion (\$39,870 for 2026). The IRS raises this limit for listed high-cost cities.

Because the limit applies to the expenses before the base amount comes off, the housing amount in a city without a higher limit is at most \$39,870 - \$21,264 = \$18,606 for 2026. Employees exclude the housing amount; self-employed taxpayers deduct it instead. The housing exclusion is figured first, and the FEIE is then limited to foreign earned income minus the housing exclusion. The stacking rule covers both exclusions.

> **Example:** Continuing the example above, Avery pays \$30,000 of rent and utilities in Germany for 2026. The housing exclusion is \$30,000 - \$21,264 = \$8,736. Avery excludes \$132,900 + \$8,736 = \$141,636 of the \$150,000 salary, leaving \$8,364 taxable at the rates for income above \$141,636.

<MultipleChoice id="MCQ-TCP-00024">

Drew, a U.S. citizen, lives and works in Country Y for all of 2026, meets the bona fide residence test, and earns a salary of \$200,000. Drew pays \$45,000 of reasonable rent and utilities in a city for which the IRS has not raised the housing limit. Drew elects both the housing exclusion and the foreign earned income exclusion, which is at most \$132,900 for 2026. What total amount can Drew exclude from 2026 gross income?

- [o] \$151,506
  > Housing expenses count only up to \$39,870, so the housing exclusion is \$39,870 - \$21,264 = \$18,606, which is added to the full \$132,900 exclusion.
- \$156,636
  > This subtracts the \$21,264 base amount from all \$45,000 of expenses. The 30% limit caps the expenses taken into account before the base amount is subtracted.
- \$172,770
  > This excludes expenses up to the full \$39,870 limit without subtracting the base amount. Only housing expenses above 16% of the maximum exclusion can be excluded.
- \$177,900
  > This excludes all \$45,000 of housing costs. Only expenses above the base amount, and only up to the limit, qualify.

For 2026, the base amount is 16% × \$132,900 = \$21,264, and housing expenses count only up to 30% × \$132,900 = \$39,870. Drew's \$45,000 of expenses is capped at \$39,870, so the housing exclusion is \$18,606. The FEIE is then the lesser of \$132,900 or Drew's \$200,000 salary minus the housing exclusion, so the full \$132,900 applies. Drew excludes \$151,506, and the other \$48,494 of salary is taxed at the rates that would apply if the excluded amounts were still included.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Concept |
|---|---|
| ISOs | No regular tax at grant or exercise; bargain element is an AMT adjustment; qualifying disposition produces long-term capital gain |
| NQSOs | Bargain element is ordinary income at exercise; basis is FMV at exercise |
| Restricted stock and RSUs | Ordinary income at vesting or delivery; §83(b) (restricted stock only) moves income to grant |
| AMT | Regular taxable income plus adjustments and preferences, less an exemption that phases out at 50% from 2026 |
| Kiddie tax | Net unearned income of a qualifying child is taxed at the parent's rate |
| Imputed interest | Below-market loans are recast at the AFR; the deemed transfer is a gift, compensation, or dividend |
| Foreign earned income | FEIE for earned income only, with stacking; foreign tax credit as the alternative |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-TCP-00025">

In 2026, Dana's 17-year-old child, whom Dana claims as a dependent, has \$2,500 of interest income and no other income. Dana's marginal rate is 32%, and the child's own rate is 10%. For 2026, the kiddie tax base amount is \$1,350. What is the child's 2026 income tax?

- \$0
  > This gives the child the \$16,100 standard deduction for a single filer. A dependent with only unearned income gets a standard deduction of \$1,350.
- [o] \$115
  > The child's taxable income is \$2,500 - \$1,350 = \$1,150, taxed at the child's 10% rate. Unearned income does not exceed \$2,700, so none of it is taxed at Dana's rate.
- \$250
  > This taxes all \$2,500 at the child's rate and leaves out the child's \$1,350 standard deduction.
- \$368
  > This taxes the \$1,150 of taxable income at Dana's 32% rate. The kiddie tax reaches only unearned income above \$2,700.

The first \$1,350 of the child's unearned income is offset by the dependent's standard deduction. The kiddie tax applies only to net unearned income, the amount above \$2,700, and the child has none. The remaining \$1,150 is taxed at the child's own 10% rate, for a tax of \$115. Keeping a child's investment income at or below \$2,700 keeps all of it at the child's rates.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00026">

On January 1, 2026, Grizzly Inc. lends its employee Quinn \$150,000, interest-free and payable on demand, and Quinn uses the money to buy corporate bonds. The loan is outstanding all year, and the applicable federal rate is 4%. The bonds pay Quinn \$7,000 of interest for 2026, Quinn has no other investment income or investment expenses, and Quinn itemizes deductions. By how much do the amounts imputed under the below-market loan rules increase Quinn's AGI and taxable income, respectively?

- \$0; \$0
  > This nets the deemed interest against the deemed compensation in AGI. The compensation is in AGI, but investment interest is an itemized deduction, so it reduces only taxable income.
- [o] \$6,000; \$0
  > Quinn has \$6,000 of compensation income, and the \$6,000 of deemed interest is investment interest, fully deductible because Quinn's \$7,000 of net investment income exceeds it.
- \$6,000; \$6,000
  > This treats the deemed interest as nondeductible personal interest. Quinn used the loan to buy bonds, so the deemed interest is investment interest.
- \$12,000; \$6,000
  > This also counts the deemed interest as Quinn's income. Quinn is treated as paying that interest to Grizzly, which reports it as interest income.

Section 7872 treats Grizzly as paying Quinn 4% × \$150,000 = \$6,000 of compensation and Quinn as paying it back as interest. The compensation raises Quinn's AGI by \$6,000. Because Quinn used the loan to buy bonds, the deemed interest is investment interest, an itemized deduction allowed up to net investment income, here \$7,000, so the full \$6,000 is deductible and taxable income does not change. Grizzly reports \$6,000 of interest income and deducts \$6,000 of compensation.

</MultipleChoice>
