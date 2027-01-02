---
uid: tcp-individual-compliance-and-tax-planning
description: "Stock options and restricted stock, the AMT, the kiddie tax, imputed interest, and foreign income. Free TCP chapter with practice questions."
---

# Equity Compensation, AMT, and Special Income Rules

## Introduction {/* #introduction */}

<Picture name="unusual-return-drawer" />

REG teaches the everyday parts of an individual return: filing status, dependents, gross income, and deductions. This part of TCP picks up the items that make a return nonroutine, the ones TCP expects you to handle when you prepare or review a return and when a client asks what to do before year end. This chapter covers the income items: equity compensation, the alternative minimum tax, the kiddie tax, imputed interest, and income earned abroad. The planning tools (benefit accounts, deductions, estimated taxes, and gifts of property) follow in [Health Accounts, Deductions, and Estimated Tax](./health-accounts-deductions-and-estimated-tax.md). The year-end review that puts these tools to work, including the effect of changing tax law on timing, has two chapters of its own, starting with [Year-End Tax Planning](./year-end-tax-planning.md).

Throughout, the chapter teaches the law as amended by the **One Big Beautiful Bill Act** (OBBBA, P.L. 119-21), enacted July 4, 2025. The provisions discussed here have been eligible for testing since July 1, 2026, unless the text says otherwise.

---

## Equity Compensation Awards {/* #equity-compensation-awards */}

<Picture name="option-shares" />

Employers often pay key people in stock or in rights to buy stock. For each kind of award, three questions decide the tax result: when the employee has income, whether that income is ordinary or capital, and whether the alternative minimum tax (AMT) is affected.

### Incentive Stock Options (ISOs) {/* #incentive-stock-options-isos */}

An **incentive stock option** under IRC §422 gives an employee the right to buy company stock at a fixed exercise price. ISOs get the most favorable treatment in the Code: there is no regular tax when the option is granted or exercised. If the employee then holds the shares more than 2 years after the grant date and more than 1 year after the exercise date, the entire gain over the exercise price is long-term capital gain when the shares are sold.

<Picture name="share-price" />

The catch is the AMT. The **bargain element** at exercise (FMV minus exercise price) is an AMT adjustment in the year of exercise. If the employee sells too early (a **disqualifying disposition**), the favorable treatment is lost and the bargain element becomes ordinary compensation income. The employer's side mirrors the employee's: it deducts nothing when the shares are held long enough, and it deducts the same ordinary income that the employee reports when they are not.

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

```drawing
id: FIG-TCP-00893
# Riley sells one month too early
text: A timeline. March 1, 2025: Grant. January 15, 2026: Exercise. February 1, 2027: Sale. March 1, 2027: 2 years are up. A period: A sale in this time makes the $30,000 ordinary income.
timeline 0..24
- 0 w=420 March 1, 2025 ;; Grant
- 10.5 w=420 January 15, 2026 ;; Exercise
- 23 ^ w=420 __February 1, 2027__ ;; Sale
- 24 w=420 March 1, 2027 ;; 2 years are up
- span gray 0..24 A sale in this time makes the $30,000 ordinary income
```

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

```drawing
id: FIG-TCP-00894
# The drop after exercise takes $10,000 off the income
text: A bar. Bargain element at exercise: $30,000: $20,000 (actual gain: ordinary income) and $10,000 (gone by the sale: not taxed).
stack max=30000 Bargain element at exercise: $30,000
- green 20000 $20,000 ;; Actual gain: ordinary income
- (hatch) 10000 $10,000 ;; Gone by the sale: not taxed
```

</MultipleChoice>

#### ISO Qualification Requirements {/* #iso-qualification-requirements */}

<Picture name="option-rules-at-grant" />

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

```drawing
id: FIG-TCP-00895
# The limit splits one exercise into two kinds of options
text: Bars to compare. Value of the shares at grant: $160,000: $100,000 (the limit: 5,000 shares are ISOs) and $60,000 (3,000 are nonqualified). Bargain element at $12 a share: $96,000: $60,000 (AMT adjustment) and $36,000 (wages).
stack max=160000 Value of the shares at grant: $160,000
- gray 100000 $100,000 ;; The limit: 5,000 shares are ISOs
- green 60000 $60,000 ;; 3,000 are nonqualified
stack max=96000 Bargain element at $12 a share: $96,000
- gray 60000 $60,000 ;; AMT adjustment
- green 36000 $36,000 ;; Wages
```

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

```drawing
id: FIG-TCP-00896
# Reese has 3 months to exercise, and takes 5
text: A timeline. March 31: Reese resigns. June 30: 3 months are up. September 1: Reese exercises. A period: Still an ISO. A period: Taxed as a nonqualified option.
timeline 0..6
- 0 w=420 March 31 ;; Reese resigns
- 3 w=420 June 30 ;; 3 months are up
- 5 w=420 __September 1__ ;; Reese exercises
- span green 0..3 Still an ISO
- span gray 3..6 Taxed as a nonqualified option
```

</MultipleChoice>

### Nonqualified Stock Options (NQSOs) {/* #nonqualified-stock-options-nqsos */}

<Picture name="w2" />

Any option that does not meet the ISO rules is a **nonqualified stock option**. NQSOs are simpler and less generous. When the option has no readily ascertainable value at grant (the usual case), nothing happens at grant. At exercise, the bargain element is ordinary compensation income, reported as wages and subject to withholding and FICA, and the employer deducts the same amount. The employee's basis in the shares is their FMV at exercise, and the holding period starts then, so any later gain or loss is capital.

If Riley's options above had been NQSOs, Riley would report \$30,000 of wages at exercise. A later sale at \$70 per share would produce \$20,000 of capital gain, long-term if Riley held the shares more than 1 year after exercise.

```drawing
id: FIG-TCP-00001
# Riley's $50,000 gain, taxed in two ways
text: Riley's $50,000 gain on 1,000 Polar Inc. shares under two kinds of options, with an exercise price of $20, a value of $50 at exercise, and a sale at $70. With an incentive stock option held long enough, the whole $50,000 is long-term capital gain. With a nonqualified option, $30,000 is wages at exercise, and $20,000 is capital gain at the sale.
stack max=50000 Incentive stock option, held long enough
- green 50000 $50,000 ;; Capital gain at the sale
stack max=50000 Nonqualified stock option
- dark 30000 $30,000 ;; Wages at exercise
- green 20000 $20,000 ;; Capital gain at the sale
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

```drawing
id: FIG-TCP-00897
# The holding period starts at exercise, not at the grant
text: A timeline. March 2024: Grant. May 1, 2026: Exercise. January 4, 2027: Sale. May 1, 2027. A period: Does not count. A period: Short-term.
timeline -26..14
- -26 w=420 March 2024 ;; Grant
- 0 w=420 May 1, 2026 ;; Exercise
- 8 ^ w=420 __January 4, 2027__ ;; Sale
- 12 w=420 May 1, 2027
- span gray -26..0 Does not count
- span green 0..12 Short-term
```

</MultipleChoice>

### Restricted Stock and Restricted Stock Units (RSUs) {/* #restricted-stock-and-restricted-stock-units-rsus */}

**Restricted stock** is stock the employee receives now but can forfeit until a vesting condition is met, such as staying with the company for three years. Under §83, the employee has ordinary income when the stock vests, equal to its FMV at vesting minus anything the employee paid. A **restricted stock unit (RSU)** is only a promise to deliver shares later, so the employee has ordinary income when the shares are delivered.

<Picture name="thirty-day-election" />

The **§83(b) election** lets a holder of restricted stock (not RSUs) recognize the income at grant instead. It must be filed within **30 days** after the stock is transferred. The election is a bet that the stock will rise: the ordinary income is locked in at the low grant-date value, later appreciation is capital gain, and the capital gain holding period starts at grant. The risk is forfeiture. If the employee leaves before vesting and forfeits the shares, no deduction is allowed for the income already reported. The only loss allowed is a capital loss for whatever the employee paid for the shares and did not get back. Nor can the employee change course: the election can be revoked only with the consent of the IRS. If the stock falls after the election, the ordinary income stays at the grant-date value, and the drop is a capital loss when the shares are sold.

The employer deducts the same ordinary income that the employee reports, generally for the same year. So an election gives the employer a small deduction in the year of grant in place of a larger one at vesting.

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
id: FIG-TCP-00002
# Casey's election turns ordinary income into capital gain
text: Casey's $60,000 of income from 1,000 Bear Co. shares, without and with a Section 83(b) election. Without it, $40,000 is ordinary income and $20,000 is long-term capital gain. With it, only $5,000 is ordinary income and $55,000 is long-term capital gain.
columns h=440 $ stacked
- (legend) dark Ordinary income
- (legend) green Long-term capital gain
- No election | 40000 | 20000
- With the election | 5000 | 55000
[phone]
stack max=60000 No election
- dark 40000 $40,000 ;; Ordinary income
- green 20000 $20,000 ;; Long-term capital gain
stack max=60000 With the election
- dark 5000 $5,000 ;; Ordinary income
- green 55000 $55,000 ;; Long-term capital gain
```

An employee can need the election even when there is nothing to report. In [*Alves v. Commissioner*](https://static.case.law/f2d/734/html/0478-01.html) (9th Cir. 1984), Alves joined a new company, General Digital, in 1970 and bought 40,000 of its shares for 10 cents each, which both sides agreed was their full value. The company could buy back two-thirds of the shares at that price if Alves left too soon, a third of them within four years and a third within five. Alves did not file an election. As those limits ended in 1974 and 1975, the stock was worth \$6 and then \$3.43 a share, and the court held that the difference was ordinary income, because §83 covers any stock that an employee gets in connection with services, even at full price. With an election in 1970, Alves would have reported \$0 of income, and the later gain would have been capital gain.

RSUs leave no such choice. The income, the basis, and the holding period all wait for the shares to arrive.

> **Example:** Bear Co. also promises Casey 1,000 RSUs, and delivers the shares when they trade at \$50. Casey has \$50,000 of wages that year, and Bear Co. deducts the same amount. Casey's basis is \$50 a share. If Casey sells the shares for \$60 more than a year later, the other \$10,000 is long-term capital gain.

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

```drawing
id: FIG-TCP-00898
# After the election, all the growth is capital gain
text: A timeline. $1: Paid. $8: Value at grant. $25: Vesting: nothing to report. $30: Sale. A period: $14,000 ordinary. A period: $44,000 of long-term capital gain. Prices are for one share, and the amounts for all 2,000.
timeline 0..32
- 1 w=300 $1 ;; Paid
- 8 w=420 $8 ;; Value at grant
- 25 ^ w=420 $25 ;; Vesting: nothing to report
- 30 w=300 $30 ;; Sale
- span gray 1..8 $14,000 ordinary
- span green 8..30 $44,000 of long-term capital gain
small Prices are for one share, and the amounts for all 2,000.
```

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

```drawing
id: FIG-TCP-00899
# Casey gets back a loss only for the cash paid
text: A bar. Casey's basis in the forfeited shares: $12,000: $2,000 (cash paid: the loss) and $10,000 (taxed in 2026, and never deducted).
stack max=12000 Casey's basis in the forfeited shares: $12,000
- green 2000 $2,000 ;; Cash paid: // the loss
- (hatch) 10000 $10,000 ;; Taxed in 2026, and never deducted
```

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
> - **Disqualifying sale at a loss:** If the stock falls and Casey sells on December 1, 2026, for \$15 per share, Casey is down only \$2,000 in all. The ordinary income is still \$13,000, and the drop from \$30 to \$15 is a \$15,000 short-term capital loss.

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

```drawing
id: FIG-TCP-00900
# Only the discount from the first day is ordinary income
text: A bar. Jamie's actual gain: $11,000: $7,500 (ordinary income: 15% of $50 a share) and $3,500 (long-term capital gain).
stack max=11000 Jamie's actual gain: $11,000
- green 7500 $7,500 ;; Ordinary income: 15% of $50 a share
- gray 3500 $3,500 ;; Long-term // capital gain
```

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

```drawing
id: FIG-TCP-00901
# The drop after the purchase does not reduce the wages
text: A timeline. $34: Price paid. $44: Sale. $50: Value when bought. A period: $16,000 of ordinary income. A period: $6,000 capital loss. Prices are for one share, and the amounts for all 1,000.
timeline 30..54
- 34 w=300 $34 ;; Price paid
- 44 w=300 $44 ;; Sale
- 50 w=420 $50 ;; Value when bought
- span green row=1 34..50 $16,000 of ordinary income
- span gray row=2 44..50 $6,000 capital loss
small Prices are for one share, and the amounts for all 1,000.
```

</MultipleChoice>

---

## Alternative Minimum Tax (AMT) {/* #alternative-minimum-tax-amt */}

<Picture name="two-scales-higher-wins" />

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

What is left after the exemption is the AMT base. For 2026, its first \$244,500 is taxed at 26% and the rest at 28%.

> **Example:** Quinn (single) exercises a large block of ISOs in 2026, which brings AMTI to \$620,000.
>
> - **Exemption:** AMTI is \$120,000 over the threshold, so the \$90,100 exemption drops by 50% × \$120,000 = \$60,000, to \$30,100.
> - **AMT base:** \$620,000 - \$30,100 = \$589,900.
> - **Tentative minimum tax:** 26% × \$244,500 + 28% × \$345,400 = \$63,570 + \$96,712 = **\$160,282**.
>
> Quinn owes AMT to the extent that this is more than the regular tax, which the exercise did not change.

```drawing
id: FIG-TCP-00003
# The AMT exemption now fades twice as fast
text: The 2026 exemption for a single filer, by AMTI. It is $90,100 up to $500,000 of AMTI. At the new rate of 50 cents for each dollar over that, it is gone at $680,200. At the old rate of 25 cents, it would last until $860,400.
chart h=460 x=400..900 y=0..100:25 $ xt="500 $500, 680.2 $680.2, 860.4 $860.4"
- line gray 400,90.1 500,90.1 860.4,0 at=690,58 ;; 25 cents for each dollar
- line green 400,90.1 500,90.1 680.2,0 at=490,30 ;; 50 cents
small The exemption by AMTI, in thousands of dollars
[phone]
chart h=520 x=400..900 y=0..100:25 $ xt="500 $500, 680.2 $680.2, 860.4 $860.4" right=40
- line gray 400,90.1 500,90.1 860.4,0 at=660,70 ;; 25 cents
- line green 400,90.1 500,90.1 680.2,0 at=430,40 ;; 50 cents
small The exemption by AMTI, in thousands of dollars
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

```drawing
id: FIG-TCP-00902
# From regular taxable income to what the AMT taxes
text: A running total: Taxable income, $180,000; standard deduction, plus $16,100; stock options, plus $90,000; bond interest, plus $10,000; exemption, minus $90,100; AMT base, $206,000. At 26%, the tentative minimum tax is $53,560, which is $17,760 over the regular tax.
bridge h=360 $
- (start) Taxable // income | 180000
- Standard // deduction | +16100
- Stock // options | +90000
- Bond // interest | +10000
- Exemption | -90100
- (total) AMT base | 206000
small At 26%, the tentative minimum tax is $53,560, which is $17,760 over the regular tax.
[phone]
table | Amount
- Taxable income | $180,000
- Standard deduction | 16,100
- Stock options | 90,000
- Bond interest | 10,000
- Exemption | (90,100)
- (total) AMT base | $206,000
small At 26%, the tentative minimum tax is $53,560, which is $17,760 over the regular tax.
```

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

```drawing
id: FIG-TCP-00903
# AMT is what the second tax has over the first
text: Bars to compare. Tentative minimum tax: $81,882: $63,570 (26% of the first $244,500) and $18,312 (28% of $65,400). What is paid: $81,882: $68,100 (regular tax) and $13,782 (AMT).
stack max=81882 Tentative minimum tax: $81,882
- gray 63570 $63,570 ;; 26% of the first $244,500
- dark 18312 $18,312 ;; 28% of $65,400
stack max=81882 What is paid: $81,882
- gray 68100 $68,100 ;; Regular tax
- green 13782 __$13,782__ ;; AMT
```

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

The same numbers tell a client how many options to exercise before year end. As long as the tentative minimum tax stays at or below the regular tax, there is no AMT, so the gap between the two is room for an exercise.

> **Example:** Before any exercise, Casey expects a 2026 regular tax of \$31,200 and a tentative minimum tax of \$26,000, and the ISOs have a bargain element of \$40 a share. The room is \$5,200. Each dollar of bargain element adds 26 cents of tentative minimum tax, so Casey can add \$5,200 / 26% = \$20,000 of it, or 500 shares, with no AMT. Exercising the other options in January moves them into 2027, with that year's room, if they do not expire first.

```drawing
id: FIG-TCP-01161
# Casey has room for 500 shares
text: Casey's 2026 taxes before an exercise of incentive stock options. The regular tax is $31,200, and the tentative minimum tax is $26,000. The $5,200 between them is room for 500 shares with a bargain element of $40 each, at 26%.
stack max=31200 Casey's regular tax: $31,200
- gray 26000 $26,000 ;; Tentative minimum tax so far
- green 5200 $5,200 ;; Room
```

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

```drawing
id: FIG-TCP-00904
# The options push Morgan over $500,000
text: A timeline. $420,000: Taxable income. $460,000: With the state taxes. $500,000: Phase-out starts. $560,000: With the options. A period: $60,000 over the line. Half of the $60,000 comes off the exemption: $90,100 falls to $60,100.
timeline 400..580
- 420 w=420 $420,000 ;; Taxable income
- 460 ^ w=420 $460,000 ;; With the state taxes
- 500 w=420 $500,000 ;; Phase-out starts
- 560 ^ w=420 $560,000 ;; With the options
- span green 500..560 $60,000 over the line
small Half of the $60,000 comes off the exemption: $90,100 falls to $60,100.
```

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

<Picture name="credit-thaws-later" />

AMT is not always a permanent cost. The items that create it come in two kinds. **Deferral items**, such as the ISO bargain element and the depreciation adjustment, change only when income is taxed, so they reverse in later years. **Exclusion items**, such as the add-backs for the standard deduction and for state and local taxes, and the preference for private activity bond interest, never reverse. AMT caused by deferral items becomes a **minimum tax credit**; AMT caused by exclusion items is never recovered. To measure the credit, recompute the AMT counting only the exclusion items. The credit is the actual AMT minus that amount.

> **Example:** Avery exercises ISOs in 2026, earns interest on private activity bonds, and owes \$15,000 of AMT. Figured again without the ISO adjustment, with only the standard deduction and the bond interest added back, the AMT would be \$4,000. That part never comes back. The other \$11,000 is the minimum tax credit.

The credit carries forward indefinitely, with no carryback. In a later year it reduces regular tax, but only by the amount that regular tax exceeds that year's tentative minimum tax, so using it can never create AMT. Whatever is not used keeps carrying forward. The sale of ISO shares often frees up credit, because the negative adjustment in the year of sale lowers the tentative minimum tax.

> **Example:** Riley pays \$12,000 of AMT for 2026, all of it caused by an ISO exercise, so the whole \$12,000 becomes a credit. In 2027, Riley's regular tax is \$46,000 and tentative minimum tax is \$41,000. Riley uses \$5,000 of the credit, pays \$41,000, and carries the other \$7,000 to 2028.

```drawing
id: FIG-TCP-00004
# The credit stops at the tentative minimum tax
text: Riley's regular tax of $46,000 for 2027 and the $12,000 credit from 2026. The credit can bring the tax down only to the tentative minimum tax of $41,000, so Riley uses $5,000 of it. The other $7,000 is carried to 2028.
stack max=46000 Riley's regular tax for 2027: $46,000
- dark 41000 $41,000 ;; Still paid: the tentative minimum tax
- green 5000 $5,000 ;; Credit used
stack max=46000 Riley's credit from 2026: $12,000
- green 5000 $5,000 ;; Used
- (hatch) 7000 $7,000 ;; Carried to 2028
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

<Picture name="toddler-with-stock" />

Parents in high brackets have an obvious incentive to move investment assets to their children, whose income would otherwise be taxed at the lowest rates. The **kiddie tax** under §1(g) blocks most of that benefit by taxing a child's net unearned income at the parent's marginal rate.

The kiddie tax applies to a child who, at the end of the year:

1. Is under age 18, or is age 18 or a full-time student age 19 through 23 whose earned income does not exceed half of the child's own support,
2. Has at least one living parent,
3. Does not file a joint return, and
4. Has unearned income above the threshold (\$2,700 for 2026 and \$2,800 for 2027, indexed).

The support test matters only from age 18. If a full-time student of 20 costs \$20,000 to support for the year, wages of \$8,000 leave the student under the kiddie tax, and wages of \$12,000, more than half, take the student out of it. If the parents file separately, the rate comes from the parent with the greater taxable income, or from the custodial parent if they are divorced. Who gave the child the property makes no difference: the income from a grandparent's gift is taxed at the parent's rate too.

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
id: FIG-TCP-00005
# Only the top layer is taxed at Dana's rate
text: The child's $5,000 of interest, in three layers. The first $1,350 is not taxed. The next $1,350 is taxed at the child's 10%, for $135. The last $2,300 is taxed at Dana's 32%, for $736. The total tax is $871.
svg h=440
<column x="453" y="223" width="446" height="87" class="gray" /><column x="907" y="30" width="773" height="280" class="green" />
<line x1="0" x2="1680" y1="310" y2="310" stroke="var(--text)" stroke-width="3" />
<text x="226" y="290" text-anchor="middle">No tax</text><text x="676" y="198" text-anchor="middle">$135 at 10%</text><text x="1293" y="184" text-anchor="middle">$736 at 32%</text>
<text x="226" y="368" text-anchor="middle" font-weight="500">First $1,350</text><text x="676" y="368" text-anchor="middle" font-weight="500">Next $1,350</text><text x="1293" y="368" text-anchor="middle" font-weight="500">Last $2,300</text>
<text class="ax" x="226" y="414" text-anchor="middle">Standard deduction</text><text class="ax" x="676" y="414" text-anchor="middle">The child's rate</text><text class="ax" x="1293" y="414" text-anchor="middle">Dana's rate</text>
[phone]
svg h=440 w=760
<column x="209" y="223" width="196" height="87" class="gray" /><column x="413" y="30" width="347" height="280" class="green" />
<line x1="0" x2="760" y1="310" y2="310" stroke="var(--text)" stroke-width="3" />
<text x="100" y="290" text-anchor="middle">No tax</text><text x="307" y="198" text-anchor="middle">$135</text><text x="586" y="184" text-anchor="middle">$736</text>
<text x="100" y="368" text-anchor="middle" font-weight="500">$1,350</text><text x="307" y="368" text-anchor="middle" font-weight="500">$1,350</text><text x="586" y="368" text-anchor="middle" font-weight="500">$2,300</text>
<text class="ax" x="100" y="414" text-anchor="middle">Deducted</text><text class="ax" x="307" y="414" text-anchor="middle">10%</text><text class="ax" x="586" y="414" text-anchor="middle">Dana's 32%</text>
```

A job does not add to the kiddie tax. A dependent's standard deduction is the greater of the base amount (\$1,350 for 2026) or earned income plus \$450, so it grows with the child's wages, and the net unearned income stays the same.

> **Example:** Dana's child also earns \$3,000 of wages in the summer of 2026. The standard deduction rises to \$3,000 + \$450 = \$3,450, so taxable income is \$8,000 - \$3,450 = \$4,550. Of that, the same \$2,300 of net unearned income is taxed at 32% (\$736), and the other \$2,250 at the child's 10% (\$225). The total is \$961, only \$90 more than without the job.

These layers also cap what a gift can save. Once the child's unearned income passes the threshold, every further dollar is taxed at the parent's rate no matter who owns the property. For Dana, the most is 32% × \$1,350 on the first layer and 32% - 10% = 22% × \$1,350 on the second, or \$729 of income tax for 2026. A parent who owes the 3.8% net investment income tax saves that as well, because a child's income is rarely near its threshold.

The child normally reports the kiddie tax on the child's own return (Form 8615). If the child's only income is interest and dividends below an indexed ceiling, the parent can instead elect to include it on the parent's return (Form 8814), which avoids a separate return but can raise the parent's AGI and shrink the parent's AGI-based benefits.

Because the kiddie tax reaches only current income, gifts to children work better when the property produces little current income: growth stock that will not be sold until the child is older, or tax-exempt bonds. With stock, the date of the sale decides the result. A long-term gain at 16 goes through the same three layers, with the top one at the parent's capital gain rate, often 15%. At 24, the kiddie tax no longer applies, and with a low income the rate can be 0%. Accounts that defer income, such as a 529 plan or a Trump account (see [Personal Financial Planning](/textbooks/tcp/personal-financial-planning)), avoid the kiddie tax while the money stays in the account.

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

```drawing
id: FIG-TCP-00905
# Each of the other three children gets out at one test
text: Questions in order. Does the child file a joint return? If yes: Out: the 16-year-old. Is the child under 18? If yes: Kiddie tax: the 17-year-old. Is the child 18, or a full-time student under 24? If no: Out: the 20-year-old. Do earnings pay over half of the support? If yes: Out: the 18-year-old. At the end: Kiddie tax.
fork
- Does the child file a joint return? | Yes > Out: the 16-year-old
- Is the child under 18? | Yes > __Kiddie tax: the 17-year-old__
- Is the child 18, or a full-time student under 24? | No > Out: the 20-year-old
- Do earnings pay over half of the support? | Yes > Out: the 18-year-old
- (end) Kiddie tax
```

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

> **Example:** If Dana makes the election for the child in the example above, Dana adds \$5,000 - \$2,700 = \$2,300 to Dana's own income, taxed at 32% (\$736), plus \$135 of tax on the middle layer. The total, \$871, is the same as on the child's return, but Dana's AGI rises by \$2,300. If Dana deducts medical expenses, which count only above 7.5% of AGI, that deduction shrinks by 7.5% × \$2,300 = \$172.50.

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

<Picture name="interest-made-visible" />

When a lender charges less than market interest, the borrower receives something of value: the use of money at a discount. **Section 7872** makes that benefit visible. It treats the lender as charging interest at the **applicable federal rate (AFR)** and treats the forgone interest as transferred from the lender to the borrower and then paid back as interest. What the first transfer is called depends on the relationship:

| Loan | Deemed Transfer to Borrower | Lender Reports | Borrower Reports |
|---|---|---|---|
| **Gift loan** (for example, parent to child) | Gift | Interest income | Deemed interest paid, deductible only if it qualifies (investment or home mortgage interest) |
| **Compensation-related loan** (employer to employee) | Compensation | Interest income, plus a deduction for the compensation | Compensation income, plus deemed interest paid as above |
| **Corporation-to-shareholder loan** | Dividend (to the extent of E&P) | Interest income, with no deduction for the dividend | Dividend income, plus deemed interest paid as above |

> **Example:** Grizzly Inc. lends its employee Quinn \$100,000 interest-free, payable on demand, when the AFR is 4%. For the year, Grizzly Inc. is treated as paying Quinn \$4,000 of compensation (which it deducts) and receiving \$4,000 of interest income. Quinn reports \$4,000 of compensation income and is treated as paying \$4,000 of interest, which is nondeductible personal interest unless the loan qualifies as investment or home mortgage debt.

Small loans are exempt, and gift loans of \$100,000 or less get relief tied to the borrower's investment income. Those exceptions, term loans, and seller-financed sales are covered in [Related Party Transactions](/textbooks/tcp/property-transactions/related-party-transactions).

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

```drawing
id: FIG-TCP-00906
# The $8,000 goes around and is taxed twice
text: Two arrows between Bear Co., at the left, and Alex, at the right. A deemed dividend of $8,000 goes from Bear Co. to Alex: income for Alex, and no deduction for Bear Co. Deemed interest of $8,000 comes back from Alex to Bear Co.: income for Bear Co., and no deduction for Alex.
svg h=330
<text x="0" y="34" font-weight="500">Bear Co.</text><text x="1680" y="34" text-anchor="end" font-weight="500">Alex</text>
<arrow x="0" y="58" width="1680" class="green" text="$8,000 deemed dividend" />
<text class="ax" x="0" y="172">No deduction</text><text class="ax" x="1680" y="172" text-anchor="end">Income</text>
<arrow x="0" y="208" width="1680" way="back" class="gray" text="$8,000 deemed interest" />
<text class="ax" x="0" y="322">Income</text><text class="ax" x="1680" y="322" text-anchor="end">No deduction</text>
[phone]
svg h=330 w=760
<text x="0" y="34" font-weight="500">Bear Co.</text><text x="760" y="34" text-anchor="end" font-weight="500">Alex</text>
<arrow x="0" y="58" width="760" class="green" text="$8,000 deemed dividend" />
<text class="ax" x="0" y="172">No deduction</text><text class="ax" x="760" y="172" text-anchor="end">Income</text>
<arrow x="0" y="208" width="760" way="back" class="gray" text="$8,000 deemed interest" />
<text class="ax" x="0" y="322">Income</text><text class="ax" x="760" y="322" text-anchor="end">No deduction</text>
```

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

<Picture name="working-abroad" />

U.S. citizens and resident aliens are taxed on **worldwide income**, so wages earned in another country belong on the U.S. return. Two provisions prevent double taxation: the **foreign tax credit** and the **foreign earned income exclusion (FEIE)** under §911. A taxpayer cannot claim a credit for foreign taxes on income that has been excluded.

To use the FEIE, the taxpayer must have a **tax home** in a foreign country and meet one of two tests:

- **Bona fide residence test:** a bona fide resident of a foreign country for an uninterrupted period that includes an entire tax year, or
- **Physical presence test:** physically present in a foreign country for at least **330 full days** during any 12 consecutive months.

The exclusion covers **earned income only** (wages, salaries, and self-employment income), not interest, dividends, or pensions. The pay must also be foreign, which goes by where the work is done and not by who pays for it or where: pay for days worked in the United States does not count, and neither does pay that the U.S. government gives its own employees. The maximum is indexed (\$132,900 for 2026 and \$137,300 for 2027) and is prorated for a partial qualifying year. For example, a taxpayer who moves abroad on October 1, 2026, and stays for a year qualifies for 92 days of 2026, so the most to exclude for that year is \$132,900 × 92/365 = \$33,498. A taxpayer can also exclude or deduct a **foreign housing amount**, the reasonable housing costs above a base amount.

Two rules surprise people. First, the exclusion does not remove income from the bottom of the rate schedule. Under the **stacking rule**, the remaining income is taxed at the rates that would apply if the excluded income were still included. Second, the FEIE is an income tax rule only: self-employment tax is still due on excluded self-employment income. The relief from it comes from a social security (**totalization**) agreement between the United States and the other country, if there is one. Under most of these agreements, a self-employed person pays social security tax only to the country where the person lives, and a certificate of coverage from that country, attached to the U.S. return, exempts the earnings from U.S. self-employment tax. Without an agreement, a self-employed citizen living abroad can owe social security tax to both countries. On \$150,000 of net earnings for 2026, the U.S. part alone is \$150,000 × 92.35% × 15.3% = \$21,194, however much of the income is excluded.

The exclusion is a choice, made on Form 2555, and it stays in effect for later years until the taxpayer revokes it. A taxpayer who revokes it cannot choose it again for five years without the consent of the IRS.

> **Example:** Kodiak Partners sends Avery, a U.S. citizen, to work in Germany for all of 2026 at a salary of \$150,000. Avery meets the physical presence test and elects the exclusion (\$132,900 for 2026). Only \$17,100 of salary is taxable, but it is taxed at the rates that apply to income between \$132,900 and \$150,000, not at the 10% and 12% rates. When the foreign country's tax rate is higher than the U.S. rate, the foreign tax credit alone often eliminates U.S. tax on the salary, so the exclusion adds little.

```drawing
id: FIG-TCP-00006
# The excluded pay still fills the low brackets
text: Avery's $150,000 salary. The first $132,900 is excluded, but it still uses up the low brackets. The last $17,100 is taxed at the rates that apply above $132,900.
stack max=150000 Avery's salary: $150,000
- (hatch) 132900 $132,900 ;; Excluded, but it fills the low brackets
- green 17100 $17,100 ;; Taxed at // higher rates
```

Which of the two saves more depends mostly on the foreign tax rate. The credit takes the foreign tax off the U.S. tax, dollar for dollar, but only up to the U.S. tax on that income. So at a high foreign rate, the credit alone can bring the U.S. tax to zero and leave some credit to carry to other years. At a low rate, the exclusion usually wins.

> **Example:** Avery is single, and to keep the numbers simple, has no other income and no deductions. U.S. tax on the whole \$150,000 for 2026 is \$28,598. With the exclusion, it is \$17,100 × 24% = \$4,104, and Avery can credit only the foreign tax on that \$17,100.
>
> | | Foreign tax of 35% | Foreign tax of 10% |
> |---|---:|---:|
> | Foreign tax on the salary | \$52,500 | \$15,000 |
> | U.S. tax after the credit alone | \$0 | \$13,598 |
> | U.S. tax after the exclusion, with a credit for the rest | \$0 | \$2,394 |
>
> At 35%, both choices leave no U.S. tax, but the credit alone also leaves \$52,500 - \$28,598 = \$23,902 to carry to other years. At 10%, the exclusion saves Avery \$11,204 more.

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

```drawing
id: FIG-TCP-00907
# The exclusion works on the income tax alone
text: Bars to compare. What the income tax reaches: $137,300 (excluded) and $22,700 (taxed). What self-employment tax reaches: $160,000 (all of Avery's net earnings).
stack max=160000 What the income tax reaches
- (hatch) 137300 $137,300 ;; Excluded
- green 22700 $22,700 ;; Taxed
stack max=160000 What self-employment tax reaches
- green 160000 $160,000 ;; All of Avery's net earnings
```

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

```drawing
id: FIG-TCP-00908
# Only 146 days of the year's exclusion are Parker's
text: Bars to compare. The full-year exclusion: $132,900: $53,160 (146 days) and The other 219 days. Salary earned in Country Y: $80,000: $53,160 (excluded) and $26,840 (taxed).
stack max=132900 The full-year exclusion: $132,900
- green 53160 $53,160 ;; 146 days
- (hatch) 79740 The other 219 days
stack max=132900 Salary earned in Country Y: $80,000
- green 53160 $53,160 ;; Excluded
- gray 26840 $26,840 ;; Taxed
```

</MultipleChoice>

### The Foreign Housing Exclusion {/* #the-foreign-housing-exclusion */}

<Picture name="tiny-flat-abroad" />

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

```drawing
id: FIG-TCP-00909
# Only the middle of Drew's housing costs counts
text: A bar. Rent and utilities: $45,000: $21,264 (base amount, 16% of $132,900), $18,606 (housing exclusion) and $5,130 (over the 30% limit). The $18,606 and the $132,900 for salary make $151,506.
stack max=45000 Rent and utilities: $45,000
- gray 21264 $21,264 ;; Base amount, // 16% of $132,900
- green 18606 $18,606 ;; Housing exclusion
- (hatch) 5130 $5,130 ;; Over the // 30% limit
small The $18,606 and the $132,900 for salary make $151,506.
```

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
