---
uid: bar-stock-compensation
description: "Stock options, restricted stock, and SARs: fair value, expense over service, and modifications. Free BAR chapter with practice questions."
---

# Stock Compensation (Share-Based Payments)

<Picture name="graded-vesting-stairs" />

Companies pay employees with stock because it ties pay to the company's success and conserves cash. The accounting question is how to put a cost on something that may be worth a lot or nothing, and that the employee earns only over several years. **ASC 718** answers in three moves: **measure** the award at fair value, **classify** it as equity or a liability, and **recognize** the cost over the period the employee works to earn it. The 2027 BAR blueprint (Area II, Group D) asks you to recall the key concepts (grant date, vesting conditions, valuation inputs and models) and to prepare journal entries from a given fair value for both equity-classified and liability-classified awards. This chapter covers the vocabulary first, then equity awards, liability awards, valuation inputs and the private company expedients, forfeitures, modifications, and profits interests.

---

## The Framework {/* #the-framework */}

ASC 718 applies whenever an entity acquires goods or services by issuing, or offering to issue, its own shares, options, or other equity instruments, or by incurring liabilities that are based on the price of its shares or that may be settled in its shares. It covers awards to **employees and nonemployees** alike, and it can also cover the profits interests that partnerships and LLCs grant (see [Profits Interests](#profits-interests) below).

```mermaid
graph LR
    A["Grant date<br/>Measure fair value"] --> B["Vesting period<br/>Recognize cost"]
    B --> C["Settlement<br/>Exercise or expiration"]
    style A fill:#c2e2ff,stroke:#333
    style B fill:#b4efbf,stroke:#333
    style C fill:#fef925,stroke:#333
```

A few terms carry most of the weight:

| Term | Meaning |
| --- | --- |
| **Grant date** | The date the employer and employee reach a mutual understanding of the key terms. It is the measurement date for equity-classified awards. |
| **Vesting** | The employee earns the right to the award by satisfying its conditions. |
| **Requisite service period** | The period over which the employee must provide service to earn the award, usually the vesting period. Compensation cost is recognized over it. |
| **Exercise (strike) price** | The price the option holder pays for each share. |
| **Fair value** | The price at which the award would be exchanged between willing parties, estimated with an option pricing model. |
| **Intrinsic value** | The share price minus the exercise price. ASC 718 uses it only in limited cases, such as the nonpublic entity election described below. |

On the exam, the fair value of an award is **given**. You will not compute a Black-Scholes value, but you should know what the inputs are and which way each one moves the answer.

<MultipleChoice id="MCQ-BAR-00542">

On January 1, Year 1, Polar Inc. grants employees 6,000 stock options with an exercise price of \$20, the market price of a share on that date, and a grant-date fair value of \$5 each. The options cliff-vest after 3 years, and all are expected to vest. On December 31, Year 1, the share price is \$23. What amount should Polar recognize as compensation cost for Year 1?

- \$0
  > This measures the options at their intrinsic value on the grant date, which is zero because the exercise price equals the share price. Compensation cost is based on grant-date fair value, which includes the chance that the share price will rise.
- \$6,000
  > This remeasures the options at their intrinsic value at year-end, (\$23 - \$20) × 6,000 × 1/3. An award settled in shares is measured once, at its grant-date fair value.
- [o] \$10,000
  > The \$30,000 grant-date fair value (6,000 × \$5), recognized evenly over the 3-year requisite service period.
- \$30,000
  > This recognizes the whole grant-date fair value at once. The employees earn the options by working until they vest, so the cost is spread over the 3-year requisite service period.

The grant date is the measurement date for an award settled in shares, and the award is measured at fair value, not intrinsic value. Total cost is 6,000 × \$5 = \$30,000, recognized over the 3-year requisite service period, or \$10,000 a year. The \$23 share price at year-end does not matter, because the options are not remeasured.

</MultipleChoice>

### Vesting Conditions {/* #vesting-conditions */}

How an award vests changes how its cost is measured and recognized.

| Condition | Example | Effect on the accounting |
| --- | --- | --- |
| **Service condition** | Employee must work for 3 years | Cost is recognized over the 3 years |
| **Performance condition** | Revenue must exceed \$10 million | Not built into fair value. Cost is recognized only if achieving the target is **probable**; the cumulative cost is adjusted when that assessment changes |
| **Market condition** | Share price must reach \$50 | Built into the **grant-date fair value**. Cost is recognized if the employee provides the service, even if the target is never met |

The contrast between the last two rows is a favorite exam point. If a performance target turns out to be unreachable, previously recognized cost is reversed. If a market target is missed, nothing is reversed, because the chance of missing it was already priced into the fair value.

```drawing
# Vesting conditions: only missed service or performance targets reverse cost
text: Three-column comparison of ASC 718 vesting conditions and their reversal rules. Service condition (work 3 years): not in grant-date fair value, recognized evenly over the 3-year service period, and reversed if the employee leaves before vesting. Performance condition (revenue above $10 million): not in grant-date fair value, recognized only while meeting the target is probable with cumulative catch-ups, and reversed in full if the target is missed. Market condition (share price reaches $50): built into grant-date fair value (such as via Monte Carlo simulation), recognized as service is provided, and never reversed if the share price target is missed (reversed only if the employee fails a service condition).
buckets
- Service condition ;; Work 3 years
  - Fair value ;; Not built into grant-date FV
  - Recognition ;; Spread over 3-year service period
  - If missed ;; **Reverse cost** on early departure
- Performance condition ;; Revenue > $10 million
  - Fair value ;; Not built into grant-date FV
  - Recognition ;; Expense only while probable (catch-up)
  - If missed ;; **Reverse all cost** to zero
- Market condition ;; Share price reaches $50
  - Fair value ;; [g:Built into grant-date FV]
  - Recognition ;; Expense as employee provides service
  - If missed ;; [g:Do not reverse] (priced in at grant)
small Market-condition cost reverses only if the employee fails a service condition and forfeits the award.
```

<MultipleChoice id="MCQ-BAR-00543">

On January 1, Year 1, Polar Inc. grants managers 12,000 stock options that vest on December 31, Year 3, if the managers are still employed and Polar's share price has reached \$60. The grant-date fair value, from a Monte Carlo simulation that reflects the target, is \$6 per option. Polar accounts for forfeitures as they occur. The only manager to leave, in Year 2, held 1,000 of the options. The target is missed, and each option is worth \$2 at the end of Year 3. What total compensation cost should Polar recognize over Years 1 through 3?

- \$0
  > This treats the share price target like a performance condition and reverses the cost when the target is missed. A market condition is built into the grant-date fair value, so cost is recognized for every manager who provides the service.
- \$22,000
  > This remeasures the options at their \$2 fair value on December 31, Year 3. Options settled in shares are equity-classified and measured once, at the grant date.
- [o] \$66,000
  > Cost is recognized for the 11,000 options held by the managers who stayed through Year 3, at the \$6 grant-date fair value, even though the share price target was missed.
- \$72,000
  > This includes the 1,000 options of the manager who left in Year 2. Failing a service condition forfeits the award, and the cost recognized for it is reversed.

The share price target is a market condition. Its effect is already reflected in the \$6 grant-date fair value, so missing the target reverses nothing, as long as the employees provide the required service. The requirement to stay employed through Year 3 is a service condition, and the manager who left in Year 2 did not meet it, so the cost for those 1,000 options is reversed when they are forfeited. Total cost is 11,000 × \$6 = \$66,000, recognized over the three years. The options never become exercisable, but the cost remains in paid-in capital.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00544">

On January 1, Year 1, Bear Co. grants managers 9,000 stock options with a grant-date fair value of \$10 each. The options vest on December 31, Year 3, if the managers are still employed and cumulative revenue for Years 1 through 3 exceeds \$50 million. Bear expects no forfeitures. It judges the target not probable at the end of Year 1, and recognizes no cost, but probable at the end of Year 2, when each option's fair value is \$8. What amount should Bear recognize as compensation cost for Year 2?

- \$0
  > This waits until the revenue target is actually met. For a performance condition, cost is recognized once meeting the target becomes probable.
- \$30,000
  > This recognizes only Year 2's third of the cost. When the probability assessment changes, the cumulative cost is caught up to the portion of service completed, which includes Year 1.
- [o] \$60,000
  > The cumulative cost for 2 of the 3 years of service, 9,000 × \$10 × 2/3, all recognized in Year 2 because nothing was recognized in Year 1.
- \$90,000
  > This recognizes the whole cost as soon as the target becomes probable. The cost is still attributed over the 3-year service period, so only two-thirds of it belongs to the first two years.

A revenue target is a performance condition. It is not built into the \$10 grant-date fair value; instead, cost is recognized only while meeting the target is probable, and the cumulative cost is adjusted when that assessment changes. Total cost if the options vest is 9,000 × \$10 = \$90,000. At the end of Year 2, two of the three years of service are complete, so the cumulative cost is \$60,000, and because nothing was recognized in Year 1, all \$60,000 is Year 2 cost. The options are settled in shares, so their \$8 fair value at December 31, Year 2, is not used.

</MultipleChoice>

### Awards to Nonemployees {/* #awards-to-nonemployees */}

<Picture name="scale" />

Companies also pay consultants, suppliers, and other nonemployees with shares and options. Under **ASC 718**, these awards are measured much as employee awards are: an equity-classified award to a nonemployee is measured at its grant-date fair value and is not remeasured afterward.

What differs is when the cost is recognized. A nonemployee provides goods or services rather than employment, so there is no requisite service period. Instead, the grantor recognizes the cost in the same period and in the same manner as if it had paid cash for the goods or services. If it would have capitalized a cash purchase, the cost is an asset; if it would have expensed one, the cost is an expense; and the cost is recognized when the goods are received or as the services are performed. The grantor may also elect, award by award, to use an option's contractual term as its expected term when it values a nonemployee award.

Suppose Bear Co. buys a packaging machine from a supplier and pays with 5,000 fully vested stock options that have a grant-date fair value of \$6 each. Had Bear Co. paid cash, it would have capitalized the machine on delivery, so it records the machine at the options' \$30,000 fair value:

```journal
Dr. Equipment[a] 30,000
Cr. Additional Paid-In Capital (Stock Options)[e] 30,000
```

If Bear Co. had instead granted the options to a consultant for advice given evenly over two years, it would recognize \$15,000 of consulting expense in each year, still measured at the grant-date fair value.

<MultipleChoice id="MCQ-BAR-00545">

On January 1, Year 1, Polar Inc. grants an outside engineering firm 4,000 stock options as its only payment for design work performed evenly over Years 1 and 2. The options vest when the work ends, at the end of Year 2. Polar would have expensed cash payments for the work as it was performed. Each option's fair value is \$9 on the grant date and \$12 on December 31, Year 1. What amount of cost for the options should Polar recognize in Year 1?

- \$0
  > This waits until the options vest at the end of the work. The cost of a nonemployee award is recognized as if Polar had paid cash, and cash paid for work performed evenly would be expensed as the work is done.
- [o] \$18,000
  > The \$36,000 grant-date fair value (4,000 × \$9), recognized as the work is performed: half in Year 1.
- \$24,000
  > This remeasures the options at their \$12 fair value at year-end (4,000 × \$12 × 1/2). An equity-classified award to a nonemployee is measured once, at its grant-date fair value.
- \$36,000
  > This recognizes the whole grant-date fair value when the options are granted. The cost follows the work, as a cash payment for it would, so half of it belongs to Year 2.

An equity-classified award to a nonemployee is measured at its grant-date fair value: 4,000 × \$9 = \$36,000. There is no requisite service period; Polar recognizes the cost in the same periods and in the same manner as a cash payment for the work, which it would have expensed as the work was performed evenly over two years. Year 1 cost is \$36,000 × 1/2 = \$18,000. The \$12 fair value at year-end is not used.

</MultipleChoice>

### Employee Stock Purchase Plans {/* #employee-stock-purchase-plans */}

<Picture name="shares" />

Many companies let employees buy shares through payroll withholding, usually at a discount. An employee stock purchase plan (ESPP) falls within ASC 718, but a plan that gives employees nothing more than any shareholder could get is **noncompensatory**, and no cost is recognized for it. A plan is noncompensatory only if it meets all three of these conditions:

1. Its terms are no more favorable than those available to all holders of the same class of shares, or any discount from the market price is no larger than the per-share issuance costs the company avoids by selling directly to employees. A discount of 5% or less meets this condition automatically.
2. Substantially all employees who meet limited employment qualifications may participate on an equitable basis.
3. The plan has no option features, except that employees may have up to 31 days after the price is fixed to enroll, the price is based solely on the market price on the purchase date, and employees may cancel before the purchase date and get a refund.

A plan that fails any condition is **compensatory**. A discount above 5% that the avoided issuance costs cannot justify makes the **entire** discount compensation cost, not just the part above 5%. A **look-back** feature, which sets the price from the lower of the share price at the start and at the end of the offering period, is an option feature, so a plan with one is compensatory even if it offers no discount.

For example, Bear Co.'s plan lets all employees with 90 days of service buy shares at 85% of the market price on the purchase date. When the share price is \$40, employees buy 10,000 shares for \$34 each. The 15% discount cannot be justified by avoided issuance costs, so Bear Co. recognizes the whole \$60,000 discount (10,000 × \$6) as compensation cost over the offering period, not just the \$40,000 for the 10% above the 5% safe harbor.

<MultipleChoice id="MCQ-BAR-00546">

All employees with six months of service may join Grizzly Inc.'s stock purchase plan. They buy shares at 88% of the market price on the purchase date, with no look-back, and may withdraw for a full refund before then. Selling to employees saves Grizzly issuance costs of about 2% of the share price. In the only Year 1 offering period, January 1 to June 30, employees buy 20,000 shares when the market price is \$50. What amount of compensation cost should Grizzly recognize for the plan in Year 1?

- \$0
  > This treats the plan as noncompensatory because it is broad-based and has no option features. All three conditions must be met, and a 12% discount is larger than both the 5% safe harbor and the 2% of issuance costs Grizzly avoids.
- \$70,000
  > This recognizes only the part of the discount above 5%. A discount that cannot be justified makes the entire discount compensation cost.
- \$100,000
  > This subtracts the 2% of avoided issuance costs from the discount. Avoided costs justify a discount only up to their amount; a larger discount makes the entire discount compensation cost.
- [o] \$120,000
  > The entire 12% discount, \$6 a share (12% × \$50), on the 20,000 shares the employees bought.

An ESPP is noncompensatory only if any discount is no more than 5% or no more than the per-share issuance costs avoided, substantially all employees may participate, and it has no option features beyond those allowed. Grizzly's 12% discount exceeds both the 5% safe harbor and its 2% of avoided costs, so the plan is compensatory, and the entire discount is compensation cost: 20,000 × (\$50 - \$44) = \$120,000, recognized over the January 1 to June 30 offering period, all in Year 1.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00547">

Panda Industries is designing an employee stock purchase plan that it wants to be noncompensatory, so that it recognizes no compensation cost for it. All employees with three months of service will be eligible. Which of the following features would make the plan compensatory?

- A 5% discount from the market price on the purchase date
  > A discount of 5% or less from the market price automatically meets the condition on terms, so it does not make the plan compensatory.
- [o] A look-back to the share price when the offering begins
  > A look-back sets the price from the lower of the share price at the start and at the end of the offering period. That is an option feature, so the plan is compensatory even with no discount.
- A right to withdraw before the purchase for a full refund
  > Letting employees cancel before the purchase date and get a refund is one of the features a noncompensatory plan may have.
- Payment for the shares through payroll withholding
  > Paying through payroll withholding is how most plans work. It gives employees neither an option nor a discount, so it does not make the plan compensatory.

An ESPP is noncompensatory only if (1) any discount is no more than 5% or is justified by avoided issuance costs, (2) substantially all employees who meet limited employment qualifications may participate, and (3) it has no option features other than an enrollment period of up to 31 days after the price is fixed, a price based solely on the market price on the purchase date, and the right to cancel before the purchase date for a refund. A look-back makes the price depend on the lower of two share prices, which gives employees an option, so the plan is compensatory.

</MultipleChoice>

---

## Equity-Classified Awards {/* #equity-classified-awards */}

<Picture name="self-appraisal" />

An award is **equity-classified** when it will be settled by issuing the entity's own shares. Stock options and restricted stock units are the usual examples. Fair value is measured **once, at the grant date**, and is never remeasured, however much the share price moves afterward. Each period's cost is credited to an equity account (additional paid-in capital).

### Example: Bear Co. Stock Options {/* #example-bear-co-stock-options */}

On January 1, Year 1, Bear Co. grants employees 10,000 options to buy its \$1 par common stock at \$25 per share. The grant-date fair value is \$8 per option, the options cliff-vest after 4 years, and Bear Co. expects no forfeitures.

Total compensation cost is 10,000 × \$8 = \$80,000, recognized evenly at \$80,000 / 4 = \$20,000 per year. The same entry is made at the end of each of Years 1 through 4:

```journal
Dec 31, Year 1
Dr. Compensation Expense[x] 20,000
Cr. Additional Paid-In Capital (Stock Options)[e] 20,000
```

After vesting, the employees exercise all 10,000 options and pay \$250,000 (10,000 × \$25). The option account is closed into common stock and APIC:

```journal
Dr. Cash[a] 250,000
Dr. Additional Paid-In Capital (Stock Options)[e] 80,000
Cr. Common Stock[e] 10,000
Cr. Additional Paid-In Capital[e] 320,000
```

If the options instead expire unexercised (because the share price stayed below \$25), the cost already recognized is **not** reversed. The balance is simply moved to ordinary APIC:

```journal
Dr. Additional Paid-In Capital (Stock Options)[e] 80,000
Cr. Additional Paid-In Capital[e] 80,000
```

<MultipleChoice id="MCQ-BAR-00548">

On January 1, Year 1, Polar Inc. grants employees 10,000 options to buy its \$1 par common stock at \$25 per share. Each option has a grant-date fair value of \$8, and all of them cliff-vest after 4 years. In Year 5, when the share price is \$40, employees exercise 8,000 options, and the other 2,000 expire. Ignore income taxes. By what total amount do the grant, vesting, exercise, and expiration of these options increase Polar's total stockholders' equity?

- [o] \$200,000
  > Only the cash employees pay on exercise (8,000 × \$25) adds to equity. The \$80,000 credited to paid-in capital is offset by the same compensation expense in retained earnings, and the later entries move amounts between equity accounts.
- \$264,000
  > This takes the credits to common stock and APIC in the exercise entry. \$64,000 of that comes out of APIC (stock options), which is already part of equity.
- \$280,000
  > This adds the \$80,000 credited to APIC over the vesting period but ignores that the compensation expense reduced retained earnings by the same amount.
- \$320,000
  > This values the shares issued at the \$40 market price on exercise. Equity increases by the cash the employees pay; the options' value was already recognized at the grant-date fair value.

Over the vesting period, Polar debits compensation expense and credits APIC (stock options) for \$80,000, so paid-in capital rises and retained earnings falls by the same amount, with no net effect on total equity. On exercise, Polar receives \$200,000 of cash and moves \$64,000 from APIC (stock options) into common stock (\$8,000) and APIC (\$256,000). On expiration, the remaining \$16,000 moves to ordinary APIC and is not reversed. Only the \$200,000 of cash changes total equity.

</MultipleChoice>

### Example: Bear Co. Restricted Stock Units {/* #example-bear-co-restricted-stock-units */}

<Picture name="tilted-scale" />

A **restricted stock unit (RSU)** entitles the employee to receive a share when it vests, with no exercise price. Its grant-date fair value is generally the share price on the grant date.

On January 1, Year 1, Bear Co. grants an executive 4,500 RSUs when its share price is \$40. The RSUs cliff-vest after 3 years. Total cost is 4,500 × \$40 = \$180,000, or \$60,000 a year:

```journal
Dec 31, Year 1
Dr. Compensation Expense[x] 60,000
Cr. Additional Paid-In Capital (RSUs)[e] 60,000
```

When the RSUs vest at the end of Year 3, Bear Co. issues 4,500 shares of \$1 par stock:

```journal
Dec 31, Year 3
Dr. Additional Paid-In Capital (RSUs)[e] 180,000
Cr. Common Stock[e] 4,500
Cr. Additional Paid-In Capital[e] 175,500
```

<MultipleChoice id="MCQ-BAR-00549">

On January 1, Year 1, Panda Industries grants an executive 3,000 RSUs when its \$1 par common stock trades at \$50 per share. The RSUs cliff-vest after 4 years, and Panda recognizes \$37,500 of compensation cost each year. On December 31, Year 4, when the share price is \$65, the RSUs vest and Panda issues 3,000 shares to the executive. In the entry to issue the shares, what amount should Panda credit to additional paid-in capital?

- \$0
  > This credits the whole \$150,000 to common stock. Common stock is credited only for the \$3,000 par value of the shares issued, and the rest goes to additional paid-in capital.
- [o] \$147,000
  > The \$150,000 balance in APIC (RSUs), 3,000 × \$50, less the \$3,000 par value credited to common stock.
- \$150,000
  > This credits the whole \$150,000 to APIC and leaves out common stock. The \$1 par value of the 3,000 shares issued is credited to common stock.
- \$192,000
  > This measures the shares at the \$65 share price on the vesting date, less par. An award settled in shares is measured at the grant date, and the shares are issued for the \$150,000 already in APIC (RSUs).

An RSU's grant-date fair value is generally the share price on the grant date, so total cost is 3,000 × \$50 = \$150,000, recognized at \$37,500 a year and credited to APIC (RSUs). The award is equity-classified, so the \$65 share price at vesting plays no role. When the shares are issued, the \$150,000 moves out of APIC (RSUs): \$3,000 to common stock for par and \$147,000 to APIC.

```journal
Dec 31, Year 4
Dr. Additional Paid-In Capital (RSUs)[e] 150,000
Cr. Common Stock[e] 3,000
Cr. Additional Paid-In Capital[e] 147,000
```

</MultipleChoice>

### Graded Vesting {/* #graded-vesting */}

Suppose instead the RSUs vested one-third each year (**graded vesting**), so each \$60,000 tranche is earned over a different period. For an award with only service conditions, the entity makes a policy election:

- **Straight-line** over the total service period: \$60,000 each year. The cumulative cost recognized must at least equal the value of the tranches already vested, which it does here.
- **Graded (accelerated) attribution**: each tranche is treated as a separate award and expensed over its own vesting period.

| Year | Tranche 1 (1 year) | Tranche 2 (2 years) | Tranche 3 (3 years) | Graded expense | Straight-line expense |
| --- | --: | --: | --: | --: | --: |
| 1 | \$60,000 | \$30,000 | \$20,000 | \$110,000 | \$60,000 |
| 2 | | \$30,000 | \$20,000 | \$50,000 | \$60,000 |
| 3 | | | \$20,000 | \$20,000 | \$60,000 |
| **Total** | **\$60,000** | **\$60,000** | **\$60,000** | **\$180,000** | **\$180,000** |

Both methods recognize \$180,000 in total; graded attribution simply front-loads it. The election is only for awards with service conditions alone: graded-vesting awards with performance or market conditions must use graded attribution.

```drawing
# Straight-line vs. graded attribution on a $180,000 three-year RSU grant
text: A grouped column chart comparing annual compensation expense on a $180,000 three-year RSU grant vesting one-third each year: straight-line recognizes $60,000 in Years 1, 2, and 3, while graded attribution front-loads $110,000 in Year 1, $50,000 in Year 2, and $20,000 in Year 3.
slide: bar/8.9/graded
columns h=440 $k
- (legend) gray Straight-line (policy option)
- (legend) green Graded (tranche-by-tranche)
- Year 1 | 60 | 110
- Year 2 | 60 | 50
- Year 3 | 60 | 20
[phone]
columns h=440 $k
- (legend) gray Straight-line
- (legend) green Graded
- Yr 1 | 60 | 110
- Yr 2 | 60 | 50
- Yr 3 | 60 | 20
```

<MultipleChoice id="MCQ-BAR-00550">

On January 1, Year 1, Grizzly Inc. grants employees 8,000 restricted stock units (RSUs) when its share price is \$30. One-fourth of the RSUs vest on December 31 of each of Years 1 through 4 if the employee is still employed. The award has only a service condition, Grizzly expects no forfeitures, and it has elected graded (accelerated) attribution. What amount should Grizzly recognize as compensation cost for the RSUs for Year 2?

- \$60,000
  > This uses straight-line attribution over the 4-year service period. Under the graded election, each tranche is a separate award expensed over its own vesting period, which front-loads the cost.
- [o] \$65,000
  > Tranches 2, 3, and 4 each recognize a year's share of their \$60,000 cost: \$30,000 + \$20,000 + \$15,000. Tranche 1 was fully expensed in Year 1.
- \$125,000
  > This is the Year 1 cost under graded attribution, which includes all of tranche 1 and half of tranche 2. By Year 2, tranche 1 has been fully expensed.
- \$190,000
  > This is the cumulative cost through Year 2 (\$125,000 + \$65,000). The Year 2 cost is only the amount added in Year 2.

Total cost is 8,000 × \$30 = \$240,000, or \$60,000 for each of the four tranches. Under graded attribution, each tranche is expensed over its own vesting period: tranche 1 over 1 year, tranche 2 over 2 years, tranche 3 over 3 years, and tranche 4 over 4 years. Year 1 cost is \$60,000 + \$30,000 + \$20,000 + \$15,000 = \$125,000, and Year 2 cost is \$30,000 + \$20,000 + \$15,000 = \$65,000. Straight-line attribution would recognize \$60,000 in each year; both methods total \$240,000.

</MultipleChoice>

### Income Tax Effects {/* #income-tax-effects */}

<Picture name="option-shares" />

Compensation cost is recognized over the service period, but the tax deduction usually comes later and in a different amount. For a nonqualified stock option, the employer deducts the option's intrinsic value when the employee exercises it; for an RSU, it deducts the value of the shares when they are delivered. Because these awards ordinarily produce a deduction, the cost recognized for them creates a deductible temporary difference. The employer recognizes a **deferred tax asset** equal to the cost recognized times the tax rate, and it does not adjust that asset for later changes in the share price. Incentive stock options (ISOs) ordinarily produce no deduction for the employer, so no deferred tax asset is recognized for them; a tax benefit arises only if an employee later makes a disqualifying disposition of the shares.

At settlement, the actual deduction is compared with the cost recognized. If the deduction is larger, the extra tax benefit (an **excess tax benefit**) reduces income tax expense in that period. If it is smaller, or the award expires unexercised, the shortfall (a **tax deficiency**) increases income tax expense. Neither goes to additional paid-in capital.

Return to Bear Co.'s 10,000 options, with \$20,000 of cost a year, and assume they are nonqualified options and the tax rate is 25%. Each year Bear Co. records a \$5,000 deferred tax asset:

```journal
Dec 31, Year 1
Dr. Deferred Tax Asset[a] 5,000
Cr. Income Tax Benefit[cx] 5,000
```

By the end of Year 4, the deferred tax asset is \$20,000. If employees exercise when the share price is \$45, Bear Co. deducts the \$200,000 intrinsic value, (\$45 - \$25) × 10,000, for a tax benefit of \$50,000. That benefit uses up the \$20,000 deferred tax asset, and the \$30,000 excess tax benefit reduces income tax expense in the year of exercise.

```drawing
# Tax windfalls and shortfalls flow to income tax expense, never APIC
text: Flow diagram of income tax accounting for Bear Co.'s 10,000 nonqualified stock options at a 25% tax rate. Over Years 1 to 4, $80,000 of book compensation cost builds a $20,000 deferred tax asset ($5,000 per year), unadjusted for stock price swings. At exercise when Bear's share price is $45 ($25 strike), the $200,000 intrinsic value tax deduction produces a $50,000 actual tax benefit. That closes the $20,000 deferred tax asset and generates a $30,000 excess tax benefit (windfall) that reduces income tax expense. Conversely, if the actual tax benefit falls below the $20,000 deferred tax asset (or options expire), the tax deficiency (shortfall) increases income tax expense. Neither windfalls nor shortfalls go to APIC.
svg h=430
<rect x="20" y="130" width="360" height="164" rx="14" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="200" y="182" text-anchor="middle" font-weight="600">Vesting (Yrs 1-4)</text>
<text x="200" y="224" text-anchor="middle" class="ax sm">$80k cost × 25%</text>
<text x="200" y="266" text-anchor="middle" font-weight="500">DTA = $20,000</text>
<path d="M390 212H476" stroke="var(--text)" stroke-width="3.5" fill="none" />
<path d="M458 199L478 212L458 225" stroke="var(--text)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<rect x="488" y="130" width="460" height="164" rx="14" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="718" y="182" text-anchor="middle" font-weight="600">Exercise at $45</text>
<text x="718" y="224" text-anchor="middle" class="ax sm">$200k deduction ($20 × 10k)</text>
<text x="718" y="266" text-anchor="middle" font-weight="500">Tax benefit = $50,000</text>
<path d="M956 184H1024V104H1104" stroke="var(--green)" stroke-width="3.5" fill="none" stroke-linejoin="round" />
<path d="M1086 91L1106 104L1086 117" stroke="var(--green)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<rect x="1116" y="28" width="544" height="154" rx="14" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text x="1388" y="76" text-anchor="middle" fill="var(--green)" font-weight="600">Windfall (benefit > DTA)</text>
<text x="1388" y="118" text-anchor="middle" font-weight="500">+$30,000 excess benefit</text>
<text x="1388" y="158" text-anchor="middle" fill="var(--green)" class="sm">Reduces income tax expense</text>
<path d="M956 240H1024V312H1104" stroke="var(--text)" stroke-width="3.5" fill="none" stroke-linejoin="round" />
<path d="M1086 299L1106 312L1086 325" stroke="var(--text)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<rect x="1116" y="234" width="544" height="154" rx="14" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="1388" y="282" text-anchor="middle" font-weight="600">Shortfall (benefit &lt; DTA)</text>
<text x="1388" y="324" text-anchor="middle" class="ax sm">Lower stock price or expiry</text>
<text x="1388" y="364" text-anchor="middle" font-weight="500" class="sm">Increases income tax expense</text>
<text x="840" y="420" text-anchor="middle" class="ax sm">Both windfalls and shortfalls go to income tax expense, never APIC</text>
[phone]
svg h=610 w=820
<rect x="30" y="16" width="760" height="106" rx="14" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="410" y="58" text-anchor="middle" font-weight="600">Vesting (Yrs 1-4): $20,000 DTA</text>
<text x="410" y="100" text-anchor="middle" class="ax sm">$80k book cost × 25% (no price true-up)</text>
<path d="M410 126V162" stroke="var(--text)" stroke-width="3.5" fill="none" />
<path d="M398 148L410 164L422 148" stroke="var(--text)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<rect x="30" y="172" width="760" height="106" rx="14" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="410" y="214" text-anchor="middle" font-weight="600">Exercise at $45: $50,000 benefit</text>
<text x="410" y="256" text-anchor="middle" class="ax sm">$200k deduction × 25% closes $20k DTA</text>
<path d="M410 282V318" stroke="var(--green)" stroke-width="3.5" fill="none" />
<path d="M398 304L410 320L422 304" stroke="var(--green)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<rect x="30" y="328" width="760" height="106" rx="14" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text x="410" y="370" text-anchor="middle" fill="var(--green)" font-weight="600">Windfall (+$30,000): benefit > DTA</text>
<text x="410" y="412" text-anchor="middle" class="sm">Reduces income tax expense (never APIC)</text>
<rect x="30" y="456" width="760" height="106" rx="14" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="410" y="498" text-anchor="middle" font-weight="600">Shortfall (if benefit &lt; DTA or expiry)</text>
<text x="410" y="540" text-anchor="middle" class="ax sm">Increases income tax expense (never APIC)</text>
<text x="410" y="598" text-anchor="middle" class="ax sm">All settlement differences hit income tax expense</text>
```

<MultipleChoice id="MCQ-BAR-00551">

On January 1, Year 1, Panda Industries grants employees 6,000 nonqualified stock options with an exercise price of \$20 and a grant-date fair value of \$10 each. The options cliff-vest after 3 years, and Panda expects all of them to vest. Panda's tax rate is 25%. On December 31, Year 2, Panda's share price is \$38. What amount should Panda report as a deferred tax asset for the options in its December 31, Year 2, balance sheet?

- [o] \$10,000
  > The \$40,000 of cost recognized through Year 2 (6,000 × \$10 × 2/3), times the 25% tax rate.
- \$15,000
  > This applies the rate to the full \$60,000 grant-date fair value. The deferred tax asset builds up with the cost recognized, and only two of the three years of cost have been recognized.
- \$18,000
  > This measures the asset by the options' current intrinsic value for the service completed (\$108,000 × 2/3 × 25%). The deferred tax asset is based on the cost recognized and is not adjusted for changes in the share price.
- \$27,000
  > This applies the rate to the full \$108,000 deduction Panda would get if the options were exercised now. The deferred tax asset is based on the cost recognized, not on the current share price.

Nonqualified options ordinarily produce a tax deduction, so the compensation cost recognized for them creates a deductible temporary difference. Cost recognized through Year 2 is 6,000 × \$10 × 2/3 = \$40,000, so the deferred tax asset is \$40,000 × 25% = \$10,000. The higher share price will raise the eventual deduction, but that effect is recognized only when the options are exercised, as an excess tax benefit in income tax expense.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00552">

On January 1, Year 1, Grizzly Inc. grants an executive 3,000 restricted stock units (RSUs) when its share price is \$40. The RSUs cliff-vest on December 31, Year 3, when the share price is \$50. Grizzly's tax deduction equals the value of the shares delivered at vesting, its tax rate is 25%, and it recognized a deferred tax asset on the compensation cost. What amount of excess tax benefit should Grizzly recognize at vesting, and where should it recognize it, respectively?

- \$7,500; additional paid-in capital
  > This applies the rule that was replaced when the FASB simplified the accounting for share-based payments. Excess tax benefits and tax deficiencies are now recognized in income tax expense.
- [o] \$7,500; income tax expense
  > The \$37,500 tax benefit of the \$150,000 deduction exceeds the \$30,000 deferred tax asset by \$7,500, which reduces income tax expense.
- \$30,000; income tax expense
  > This is the amount by which the deduction exceeds the cost recognized (\$150,000 - \$120,000), before applying the tax rate. The excess tax benefit is the tax effect of that difference.
- \$37,500; income tax expense
  > This treats the whole tax benefit of the deduction as excess. \$30,000 of it was already recognized as the deferred tax asset during the vesting period.

Total cost was 3,000 × \$40 = \$120,000, and Grizzly recognized a deferred tax asset of \$120,000 × 25% = \$30,000 as the cost was recognized. At vesting, the deduction is 3,000 × \$50 = \$150,000, a tax benefit of \$37,500. The \$7,500 by which it exceeds the deferred tax asset is an excess tax benefit, recognized as a reduction of income tax expense in Year 3; nothing goes to additional paid-in capital.

</MultipleChoice>

---

## Liability-Classified Awards {/* #liability-classified-awards */}

<Picture name="calendar" />

An award is **liability-classified** when the entity must, or can be required to, settle it in **cash** or other assets. Cash-settled **stock appreciation rights (SARs)** and phantom stock plans are the common examples. Shares the employee can put back to the company for cash within six months after the shares are issued are also liabilities, because the employee never bears the risks and rewards of owning them for a reasonable period.

```mermaid
graph TD
    A["Will the award be settled<br/>in the entity's own shares?"] -->|Yes| E["Equity-classified"]
    A -->|"No, cash settlement"| L["Liability-classified"]
    E --> E1["Measure once<br/>at grant date"]
    L --> L1["Remeasure at each<br/>reporting date"]
    style E fill:#b4efbf,stroke:#333
    style L fill:#ffd2cc,stroke:#333
```

The difference in measurement drives everything else. Because the company will pay cash based on the share price at settlement, a liability award is **remeasured at fair value at each reporting date until it is settled**. At each date, the cumulative cost equals the current fair value times the portion of the service period completed, and the period's expense is whatever brings the liability up (or down) to that amount:

$$
\text{Cumulative cost} = \text{Fair value per award} \times \text{Number of awards} \times \frac{\text{Service completed}}{\text{Total service period}}
$$

A **nonpublic entity** may elect to measure all of its liability-classified awards at intrinsic value instead of fair value, still remeasured each reporting date.

<MultipleChoice id="MCQ-BAR-00553">

Kodiak Corp., a nonpublic entity, has elected to measure its liability awards at intrinsic value. On January 1, Year 1, it grants employees 4,000 cash-settled stock appreciation rights (SARs) with a base price of \$20 that cliff-vest after 2 years. Each SAR's fair value is \$7 on the grant date and \$9 on December 31, Year 1, when an appraisal values a share at \$26. What amount should Kodiak report as the SAR liability in its December 31, Year 1, balance sheet?

- [o] \$12,000
  > The intrinsic value of \$6 a SAR (\$26 - \$20), times 4,000 SARs, times the half of the service period completed.
- \$14,000
  > This uses the \$7 grant-date fair value, as for an equity-classified award. A liability award is remeasured at each reporting date, here at intrinsic value under Kodiak's election.
- \$18,000
  > This measures the SARs at their \$9 fair value. Kodiak elected intrinsic value, which a nonpublic entity may use for all of its liability-classified awards.
- \$24,000
  > This recognizes the full intrinsic value. Only one of the two years of service is complete, so only half of the cost has been recognized.

Cash-settled SARs are liability-classified, so they are remeasured at each reporting date until they are settled, and a nonpublic entity may elect to remeasure them at intrinsic value instead of fair value. At December 31, Year 1, the intrinsic value is (\$26 - \$20) × 4,000 = \$24,000, and one of the two years of service is complete, so the liability, and Year 1 compensation expense, is \$24,000 × 1/2 = \$12,000.

</MultipleChoice>

### Example: Polar Inc. Cash-Settled SARs {/* #example-polar-inc-cash-settled-sars */}

<Picture name="shareholders" />

On January 1, Year 1, Polar Inc. grants employees 6,000 cash-settled SARs with a base price of \$30. Each SAR pays the excess of the share price over \$30. The SARs cliff-vest after 3 years. Fair values per SAR are:

| Date | Fair value per SAR |
| --- | --: |
| Jan 1, Year 1 (grant) | \$7 |
| Dec 31, Year 1 | \$9 |
| Dec 31, Year 2 | \$11 |
| Dec 31, Year 3 (vesting) | \$10 |

The grant-date value plays no role in the accounting, because the award is remeasured at every year-end:

| | Year 1 | Year 2 | Year 3 |
| --- | --: | --: | --: |
| Fair value per SAR | \$9 | \$11 | \$10 |
| Portion of service completed | 1/3 | 2/3 | 3/3 |
| Cumulative cost (and liability balance) | \$18,000 | \$44,000 | \$60,000 |
| **Expense for the year** | **\$18,000** | **\$26,000** | **\$16,000** |

For Year 1, \$9 × 6,000 × 1/3 = \$18,000. For Year 2, \$11 × 6,000 × 2/3 = \$44,000, so the expense is \$44,000 - \$18,000 = \$26,000. Each year's entry has the same form:

```journal
Dec 31, Year 2
Dr. Compensation Expense[x] 26,000
Cr. SAR Liability[l] 26,000
```

On December 31, Year 3, the share price is \$40 and the employees exercise immediately. Polar Inc. pays (\$40 - \$30) × 6,000 = \$60,000, which equals the liability:

```journal
Dec 31, Year 3
Dr. SAR Liability[l] 60,000
Cr. Cash[a] 60,000
```

Total cost for a liability award is not known until settlement. If the fair value falls, the cumulative cost falls with it, and the entity records a credit to compensation expense. If the SARs had stayed outstanding after vesting, Polar Inc. would keep remeasuring the full liability each period, with every change going to expense.

```drawing
# Cash-settled SARs remeasure at every reporting date until settled
text: Timeline and bar chart for Polar Inc.'s 6,000 cash-settled stock appreciation rights ($30 base price, 3-year cliff vesting). The $7 grant-date fair value on January 1, Year 1 is not used. At December 31, Year 1 (1/3 vested, $9 fair value), cumulative liability is $18,000 and Year 1 expense is $18,000. At December 31, Year 2 (2/3 vested, $11 fair value), cumulative liability rises to $44,000, creating $26,000 of Year 2 expense ($44,000 minus $18,000). At December 31, Year 3 (3/3 vested, $10 fair value, $40 share price), cumulative liability reaches $60,000, Year 3 expense is $16,000 ($60,000 minus $44,000), and Polar pays $60,000 cash.
timeline 0..3 pad=180
- 0 Jan 1, Yr 1 ;; Grant FV $7 (unused)
- 1 Dec 31, Yr 1 ;; FV $9; liab. $18k
- 2 Dec 31, Yr 2 ;; FV $11; liab. $44k
- 3 Dec 31, Yr 3 ;; FV $10; pay $60k
- span gray 0..1 Yr 1: 1/3 vested (+$18k)
- span green 1..2 Yr 2: 2/3 vested (+$26k)
- span dark 2..3 Yr 3: 3/3 vested (+$16k)
columns h=320 $
- (legend) gray Cumulative SAR liability
- (legend) green Period compensation expense
- Year 1 // ($9 × 6k × 1/3) | 18000 | 18000
- Year 2 // ($11 × 6k × 2/3) | 44000 | 26000
- Year 3 // ($10 × 6k × 3/3) | 60000 | 16000
small Remeasured every reporting period (quarterly or annually) until cash settlement; post-vesting FV drops credit expense.
[phone]
timeline upright 0..3
- 0 Jan 1, Yr 1 ;; Grant FV $7 (not used)
- span gray 0..1 Year 1: 1/3 vested (+$18k expense)
- 1 Dec 31, Yr 1 ;; FV $9; liability $18,000
- span green 1..2 Year 2: 2/3 vested (+$26k expense)
- 2 Dec 31, Yr 2 ;; FV $11; liability $44,000
- span dark 2..3 Year 3: 3/3 vested (+$16k expense)
- 3 Dec 31, Yr 3 ;; FV $10; settled for $60,000 cash
columns h=330 $
- (legend) gray Cumulative liability ($k)
- (legend) green Year expense ($k)
- Yr 1 | 18 | 18
- Yr 2 | 44 | 26
- Yr 3 | 60 | 16
small Dollar amounts in thousands ($k). Remeasured every period until cash settlement.
```

<MultipleChoice id="MCQ-BAR-00554">

On January 1, Year 1, Bear Co. grants employees 9,000 cash-settled stock appreciation rights (SARs) that cliff-vest on December 31, Year 4. Bear expects no forfeitures. The fair value of each SAR is \$5 on January 1, Year 1, \$6 on December 31, Year 1, and \$7 on December 31, Year 2. What amount should Bear recognize as compensation expense for the SARs for Year 2?

- \$11,250
  > This spreads the \$5 grant-date fair value evenly over four years, as for an equity-classified award. Cash-settled SARs are liabilities, remeasured at fair value at each reporting date.
- \$13,500
  > This repeats Year 1's measurement (\$6 × 9,000 × 1/4) without remeasuring. At December 31, Year 2, the liability is updated to the \$7 fair value.
- \$15,750
  > This applies the \$7 fair value to Year 2's quarter of the service period only. The remeasurement also covers the quarter of service already provided in Year 1.
- [o] \$18,000
  > The cumulative cost at December 31, Year 2, is \$7 × 9,000 × 2/4 = \$31,500. Less the \$13,500 recognized in Year 1 (\$6 × 9,000 × 1/4), Year 2 expense is \$18,000.

A liability-classified award is remeasured at fair value at each reporting date. The cumulative cost equals the current fair value times the portion of the service period completed, and each year's expense is the change in that amount. At the end of Year 1, the liability is \$6 × 9,000 × 1/4 = \$13,500. At the end of Year 2, it is \$7 × 9,000 × 2/4 = \$31,500, so the Year 2 expense is \$18,000:

```journal
Dec 31, Year 2
Dr. Compensation Expense[x] 18,000
Cr. SAR Liability[l] 18,000
```

</MultipleChoice>

### Settlement Choices and Share Withholding {/* #settlement-choices-and-share-withholding */}

<Picture name="share-price" />

Some awards can be settled either in shares or in cash, and their classification depends on who makes the choice. If the **employee** can demand cash, the employer cannot avoid paying it, so the award is a liability. If the **employer** chooses, the award is equity, unless the employer's practice makes cash the real substance: an employer that nominally may settle in shares but usually settles in cash, or that settles in cash whenever an employee asks, has a substantive liability and classifies the award as one.

A related rule covers taxes. When an award vests or is exercised, the employer must withhold the employee's income tax, and many plans let it keep some of the shares (net share settlement) and pay the tax in cash. Withholding does not make an award a liability as long as the shares withheld are worth no more than the tax at the maximum statutory rate in the employee's applicable jurisdictions. If the plan allows withholding above that amount, the whole award is a liability. In the statement of cash flows, the cash the employer remits to the tax authority for withheld shares is a **financing** outflow, because it is in substance a repurchase of the employer's own shares.

<Picture name="weigh-dates" />

For example, suppose Polar Inc.'s SARs let Polar settle in either cash or shares, but Polar has settled every SAR ever exercised in cash. The SARs are liability-classified and remeasured at each reporting date, exactly like the cash-settled SARs above.

<MultipleChoice id="MCQ-BAR-00555">

Bear Co.'s restricted stock units (RSUs) are settled in shares. At vesting, Bear may withhold shares worth up to the employee's taxes at the maximum statutory rate and pay the tax in cash. In Year 3, it withholds 2,000 shares worth \$80,000 and pays \$80,000 to the tax authorities. How should Bear classify the RSUs and, in its statement of cash flows, the payment, respectively?

- Equity award; operating outflow
  > This classifies the payment with the employee's pay. Because Bear keeps shares it would otherwise issue and pays cash instead, the payment is in substance a repurchase of its own shares, a financing outflow.
- Equity award; investing outflow
  > Investing activities involve acquiring and disposing of assets such as property and investments. Paying cash for the employer's own withheld shares is a financing outflow.
- [o] Equity award; financing outflow
  > Withholding up to the maximum statutory rate does not make the RSUs a liability, and the payment for the withheld shares is a financing outflow.
- Liability award; financing outflow
  > Net share settlement makes an award a liability only if the employer may withhold shares worth more than the tax at the maximum statutory rate. Bear's plan stays within that limit.

An award that lets the employer withhold shares to cover the employee's taxes remains equity-classified as long as the shares withheld are worth no more than the tax at the maximum statutory rate in the employee's applicable jurisdictions. Bear's RSUs are settled in shares and stay within that limit, so they are equity awards. The \$80,000 Bear pays the tax authorities for the 2,000 withheld shares is in substance a repurchase of its own shares, so it is a financing outflow.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00556">

On January 1, Year 1, Kodiak Corp., a public company, grants employees 6,000 stock appreciation rights (SARs) that cliff-vest after 3 years, with a base price of \$25. Kodiak may settle exercised SARs in cash or shares but has always settled in cash. Each SAR's fair value is \$5 on the grant date and \$8 on December 31, Year 1, when the share price is \$32. What amount of compensation cost should Kodiak recognize for the SARs for Year 1?

- \$10,000
  > This treats the SARs as equity because Kodiak nominally chooses how to settle them. Its practice of always settling in cash makes them a substantive liability, remeasured at fair value.
- \$14,000
  > This measures the SARs at their \$7 intrinsic value (\$32 - \$25). Only a nonpublic entity may elect intrinsic value for liability awards; Kodiak is public, so it uses fair value.
- [o] \$16,000
  > The SARs are a substantive liability, so they are measured at the \$8 fair value at year-end, times the one-third of the service period completed (6,000 × \$8 × 1/3).
- \$48,000
  > This recognizes the full year-end fair value of the SARs. The employees have completed only one of the three years of service, so only a third of it is recognized.

An award the employer may settle in shares is normally equity, but its substance governs: an employer that usually settles in cash has a substantive liability. Kodiak has always settled in cash, so the SARs are liability-classified and remeasured at fair value at each reporting date. At December 31, Year 1, the liability, and the Year 1 cost, is 6,000 × \$8 × 1/3 = \$16,000.

</MultipleChoice>

---

## Valuation Inputs {/* #valuation-inputs */}

Options are usually valued with the **Black-Scholes-Merton** model. You will not run the model on the exam, but you should know its six inputs and their directional effects:

| Input | What it is | Effect of an increase on option value |
| --- | --- | --- |
| Current share price | Market price of the underlying share | Increases |
| Exercise price | Price the holder pays per share | Decreases |
| Expected term | Expected time until exercise | Increases |
| Risk-free interest rate | Treasury yield for the expected term | Increases |
| Expected volatility | Expected fluctuation of the share price | Increases |
| Expected dividends | Dividends expected during the option's life | Decreases |

The intuition is that an option holder gains from upside but has limited downside. More time and more volatility both widen the range of outcomes and so add value. A higher exercise price and higher dividends (which the option holder does not receive) both reduce it.

Black-Scholes-Merton assumes a single exercise date and constant inputs. A **binomial (lattice) model** handles early exercise and assumptions that change over time. A **Monte Carlo simulation** is common for awards with market conditions, such as total shareholder return targets, where the payoff depends on the path of the share price.

```drawing
# Four inputs push option fair value up; two pull it down
text: Diverging horizontal sensitivity chart showing how an increase in each of the six Black-Scholes-Merton or binomial model inputs moves stock option fair value. Four inputs raise fair value: higher current share price (more intrinsic upside), higher expected volatility (wider upside with floored downside), longer expected term (more time to rise above strike), and higher risk-free interest rate (lower present value of the strike price paid later). Two inputs lower fair value: higher exercise (strike) price (higher cost to buy each share) and higher expected dividends (dividends go to shareholders, not option holders).
svg h=530
<text x="640" y="42" text-anchor="middle" class="ax" font-weight="500">Lowers option fair value</text>
<text x="1060" y="42" text-anchor="middle" fill="var(--green)" font-weight="500">Raises option fair value</text>
<path d="M840 64V462" stroke="var(--text)" stroke-width="3" fill="none" />
<path class="gr" d="M60 330H1620" />
<text x="814" y="111" text-anchor="end" font-weight="500">Current share price</text>
<bar x="844" y="80" width="280" height="38" class="green" />
<text x="1148" y="111" class="ax sm">More intrinsic upside</text>
<text x="814" y="173" text-anchor="end" font-weight="500">Expected volatility</text>
<bar x="844" y="142" width="260" height="38" class="green" />
<text x="1128" y="173" class="ax sm">Wider upside, capped loss</text>
<text x="814" y="235" text-anchor="end" font-weight="500">Expected term</text>
<bar x="844" y="204" width="220" height="38" class="green" />
<text x="1088" y="235" class="ax sm">More time above strike</text>
<text x="814" y="297" text-anchor="end" font-weight="500">Risk-free interest rate</text>
<bar x="844" y="266" width="180" height="38" class="green" />
<text x="1048" y="297" class="ax sm">Lower PV of strike price</text>
<text x="532" y="387" text-anchor="end" class="ax sm">Higher cost to buy share</text>
<bar x="556" y="356" width="280" height="38" class="dark" />
<text x="866" y="387" font-weight="500">Exercise (strike) price</text>
<text x="552" y="449" text-anchor="end" class="ax sm">Holders miss dividends</text>
<bar x="576" y="418" width="260" height="38" class="dark" />
<text x="866" y="449" font-weight="500">Expected dividends</text>
<text x="840" y="514" text-anchor="middle" class="ax sm">Direction of option fair value when each input increases (all else equal)</text>
[phone]
svg h=540 w=820
<text x="432" y="40" text-anchor="middle" class="ax sm" font-weight="500">Lowers FV</text>
<text x="648" y="40" text-anchor="middle" fill="var(--green)" class="sm" font-weight="500">Raises FV</text>
<path d="M535 62V476" stroke="var(--text)" stroke-width="3" fill="none" />
<path class="gr" d="M20 338H800" />
<text x="290" y="106" text-anchor="end" class="sm" font-weight="500">Share price</text>
<bar x="539" y="78" width="200" height="34" class="green" />
<text x="756" y="106" fill="var(--green)" class="sm" font-weight="500">+</text>
<text x="290" y="170" text-anchor="end" class="sm" font-weight="500">Volatility</text>
<bar x="539" y="142" width="185" height="34" class="green" />
<text x="741" y="170" fill="var(--green)" class="sm" font-weight="500">+</text>
<text x="290" y="234" text-anchor="end" class="sm" font-weight="500">Expected term</text>
<bar x="539" y="206" width="155" height="34" class="green" />
<text x="711" y="234" fill="var(--green)" class="sm" font-weight="500">+</text>
<text x="290" y="298" text-anchor="end" class="sm" font-weight="500">Risk-free rate</text>
<bar x="539" y="270" width="125" height="34" class="green" />
<text x="681" y="298" fill="var(--green)" class="sm" font-weight="500">+</text>
<text x="290" y="392" text-anchor="end" class="sm" font-weight="500">Exercise price</text>
<bar x="351" y="364" width="180" height="34" class="dark" />
<text x="334" y="392" text-anchor="end" class="ax sm" font-weight="500">-</text>
<text x="290" y="456" text-anchor="end" class="sm" font-weight="500">Dividends</text>
<bar x="366" y="428" width="165" height="34" class="dark" />
<text x="349" y="456" text-anchor="end" class="ax sm" font-weight="500">-</text>
<text x="410" y="520" text-anchor="middle" class="ax sm">Effect of raising each option input</text>
```

<MultipleChoice id="MCQ-BAR-00557">

Bear Co. values employee stock options with the Black-Scholes-Merton model. It shortens the expected term from 6 years to 5 years and raises the expected dividend yield from 1% to 2%. What is the effect of each change on the estimated fair value of the options, respectively?

- Increase; increase
  > This reverses both effects. A shorter term leaves less time for the share price to rise, and dividends go to shareholders rather than option holders, so both changes lower the value.
- Increase; decrease
  > This gets the expected term wrong. Less time until exercise narrows the range of possible share prices, which lowers the value of an option.
- Decrease; increase
  > This gets the dividend yield wrong. Dividends lower the share price and are paid to shareholders, not option holders, so higher expected dividends lower the value of an option.
- [o] Decrease; decrease
  > A shorter expected term gives the share price less time to rise above the exercise price, and higher dividends, which the holder does not receive, lower the expected share price.

An option holder gains from upside and has limited downside, so anything that widens the range of possible share prices adds value, and anything that lowers the expected share price takes it away. A shorter expected term narrows the range, so it decreases fair value. A higher expected dividend yield lowers the expected share price, and option holders do not receive dividends, so it also decreases fair value.

</MultipleChoice>

### Practical Expedients for Nonpublic Entities {/* #practical-expedients-for-nonpublic-entities */}

<Picture name="software-box" />

A private company has no quoted share price and often no history of its own volatility, so ASC 718 gives a **nonpublic entity** (broadly, one whose equity does not trade in a public market) several simplifications. Each is an election, not a requirement.

| Expedient | What it allows |
| --- | --- |
| **Calculated value** | If the entity cannot reasonably estimate its own expected volatility, it uses the historical volatility of an appropriate industry sector index instead |
| **Current share price** | For equity-classified awards, the entity may use as the current share price a valuation performed under the methods that the tax rules for deferred compensation (IRC Section 409A) presume reasonable, such as an independent appraisal |
| **Expected term** | For a simple option, the entity may use the midpoint between the vesting date and the end of the contractual term |
| **Intrinsic value for liabilities** | The entity may measure all liability-classified awards at intrinsic value, remeasured at each reporting date |

A simple option, for the expected term, is one granted at the money, with no market condition, that the holder cannot sell or hedge and has only a short time to exercise after leaving. The vesting condition then decides which term to use:

- **Service condition:** the midpoint
- **Performance condition that is probable of being met:** the midpoint
- **Performance condition that is not probable:** the midpoint if the award states a service period, or the full contractual term if it does not

<MultipleChoice id="MCQ-BAR-00558">

Grizzly Inc., a nonpublic entity, grants employees at-the-money stock options with a 10-year contractual term that cliff-vest after 4 years, with no other vesting condition. It elects the practical expedient for the expected term and, because it cannot estimate its own volatility, uses the historical volatility of an industry sector index. What expected term should Grizzly use in its option pricing model?

- 4 years
  > This uses the vesting period. Employees cannot exercise before the options vest, and many hold them longer, so the expedient takes the midpoint between vesting and the end of the contractual term.
- 5 years
  > This takes half of the 10-year contractual term. The expedient's midpoint lies between the vesting date and the end of the contractual term, not between the grant date and the end.
- [o] 7 years
  > The midpoint between the vesting date, 4 years after the grant, and the end of the 10-year contractual term: (4 + 10) / 2.
- 10 years
  > This uses the full contractual term. Employees often exercise well before an option expires, so the expected term is shorter than the contractual term.

For a simple at-the-money option with only a service condition, a nonpublic entity may estimate the expected term as the midpoint between the vesting date and the end of the contractual term: (4 + 10) / 2 = 7 years. The industry index volatility is a separate expedient, the calculated value, and does not affect the expected term.

</MultipleChoice>

---

## Forfeitures {/* #forfeitures */}

<Picture name="pay-stubs" />

Employees who leave before vesting **forfeit** their awards, and cost is recognized only for awards that vest. For employee and nonemployee awards, the entity makes a policy election:

- **Estimate forfeitures** at the grant date, then true up the estimate as actual departures differ, through a cumulative catch-up.
- **Account for forfeitures as they occur**: recognize cost as if every award will vest, and reverse the cost of an award in the period it is forfeited.

### Example: Forfeiture True-Up {/* #example-forfeiture-true-up */}

Return to Bear Co.'s grant of 10,000 options (fair value \$8, 4-year cliff vesting), but now assume Bear Co. estimates forfeitures. Through Year 2 it expected 5% to forfeit (9,500 options to vest). During Year 3, departures lead it to expect 8% (9,200 options).

$$
\text{Cumulative cost through Year 3} = 9{,}200 \times \$8 \times \frac{3}{4} = \$55{,}200
$$

$$
\text{Cost recognized through Year 2} = 9{,}500 \times \$8 \times \frac{2}{4} = \$38{,}000
$$

Year 3 expense is \$55,200 - \$38,000 = \$17,200. The catch-up keeps cumulative cost equal to the current estimate times the portion of service completed.

:::note[2027 update: awards to customers]

Under ASU 2025-04 (eligible for testing starting January 1, 2027), the forfeiture election is **not** available for share-based consideration payable to a **customer**, such as warrants that vest based on the customer's purchases. The grantor must estimate forfeitures for those awards, and the vesting condition is treated as a performance condition. Awards to employees and other nonemployees keep the election. See [Revenue Recognition](./revenue-recognition.md) for how these awards reduce revenue.

:::

<MultipleChoice id="MCQ-BAR-00559">

On January 1, Year 1, Panda Industries grants employees 20,000 stock options with a grant-date fair value of \$6 each. The options cliff-vest after 4 years. Panda's history suggests that about 10% of options granted are forfeited, but Panda has elected to account for forfeitures as they occur. No employees leave in Year 1. In Year 2, employees holding 2,000 of the options leave. What amount should Panda recognize as compensation expense for the options for Year 2?

- \$18,000
  > This recognizes a year's cost for all 20,000 options (\$30,000) and then subtracts the whole \$12,000 grant-date fair value of the 2,000 forfeited options. The forfeited options get no Year 2 cost, and only the cost already recognized for them (\$3,000 in Year 1) is reversed.
- [o] \$24,000
  > Cumulative cost at the end of Year 2 is 18,000 × \$6 × 2/4 = \$54,000. Less the \$30,000 recognized in Year 1, Year 2 expense is \$24,000.
- \$27,000
  > This recognizes a year's cost for the 18,000 remaining options but does not reverse the \$3,000 recognized in Year 1 for the options forfeited in Year 2.
- \$30,000
  > This ignores the forfeiture. Under the as-they-occur election, the cost of a forfeited award is reversed in the period it is forfeited.

Under the as-they-occur election, Panda recognizes cost as if every option will vest until one is actually forfeited, so the 10% history plays no part. Year 1 cost is 20,000 × \$6 × 1/4 = \$30,000. In Year 2, the cumulative cost for the 18,000 options still outstanding is 18,000 × \$6 × 2/4 = \$54,000, so Year 2 expense is \$54,000 - \$30,000 = \$24,000. That equals a year's cost for the remaining options (\$27,000) less the \$3,000 reversed for the forfeited ones.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00560">

On January 1, Year 1, Grizzly Inc. grants employees 15,000 stock options with a grant-date fair value of \$4 each. The options cliff-vest after 3 years. Grizzly elects to estimate forfeitures and recognizes Year 1 cost on the basis that 10% of the options will be forfeited. During Year 2, it raises the estimate to 20%. What amount should Grizzly recognize as compensation expense for Year 2?

- [o] \$14,000
  > Cumulative cost at the end of Year 2 is 12,000 × \$4 × 2/3 = \$32,000. Less the \$18,000 recognized in Year 1 (13,500 × \$4 × 1/3), Year 2 expense is \$14,000.
- \$16,000
  > This applies the new estimate to Year 2's third of the service period only (12,000 × \$4 × 1/3). A change in the forfeiture estimate is a cumulative catch-up, so the cost recognized in Year 1 is also brought in line with it.
- \$18,000
  > This keeps the original estimate of 10%. Under the estimate election, the estimate is trued up when expected forfeitures change, so Year 2 reflects the 20% now expected.
- \$32,000
  > This is the cumulative cost through Year 2. The Year 2 expense is that amount less the \$18,000 already recognized in Year 1.

When an entity estimates forfeitures, a change in the estimate is recognized through a cumulative catch-up, so cumulative cost always equals the current estimate times the portion of service completed. Year 1 cost was 13,500 options (90% of 15,000) × \$4 × 1/3 = \$18,000. At the end of Year 2, Grizzly expects 12,000 options (80%) to vest, so cumulative cost is 12,000 × \$4 × 2/3 = \$32,000, and Year 2 expense is \$32,000 - \$18,000 = \$14,000.

</MultipleChoice>

---

## Modifications {/* #modifications */}

<Picture name="old-computer" />

A **modification** is any change to the terms of an award, such as lowering the exercise price of options that are underwater (a **repricing**) or extending the time to exercise. ASC 718 treats it as an exchange of the original award for a new one, and the extra value given to the employee is extra compensation:

$$
\text{Incremental cost} = \text{FV of modified award} - \text{FV of original award immediately before the modification}
$$

For a vested award, the incremental cost is expensed at once. For an unvested award, it is added to the grant-date cost not yet recognized, and the total is spread over the remaining service period. The original grant-date cost is still recognized in full, as long as the award was expected to vest before the modification, so a modification of such an award can add cost but never reduce it. A change that leaves the award's fair value, vesting conditions, and classification all the same needs no modification accounting.

<MultipleChoice id="MCQ-BAR-00561">

On January 1, Year 1, Polar Inc. grants employees 5,000 stock options with a grant-date fair value of \$10 each. The options cliff-vest after 4 years, and Polar recognizes \$12,500 of cost a year. On January 1, Year 3, it shortens their contractual term. Each option is worth \$7 immediately before the change and \$5 immediately after, and Polar still expects all of them to vest. What total compensation cost should Polar recognize for the options over the 4 years?

- \$25,000
  > This measures the whole award at the \$5 fair value of the modified options, as if the modification replaced the original grant. The original grant-date cost is still recognized in full.
- \$37,500
  > This keeps the \$25,000 already recognized and measures the remaining half of the service at the modified fair value (5,000 × \$5 × 2/4). An award that is expected to vest keeps its full grant-date cost.
- \$40,000
  > This subtracts the \$10,000 decline in value, 5,000 × (\$7 - \$5), as negative incremental cost. When the modified award is worth less, the incremental cost is zero, not a reduction.
- [o] \$50,000
  > The original grant-date cost, 5,000 × \$10. The modification lowered the options' value, so there is no incremental cost to add, and the original cost is not reduced.

A modification is treated as an exchange of the original award for a new one. The incremental cost is the fair value of the modified award less the fair value of the original immediately before the modification: (\$5 - \$7) × 5,000, a decrease of \$10,000. A decrease adds no cost, and because the options were expected to vest before the modification, Polar still recognizes the full \$50,000 grant-date cost, \$12,500 in each of the four years.

</MultipleChoice>

### Example: Bear Co. Reprices Its Options {/* #example-bear-co-reprices-its-options */}

<Picture name="calculator-tape" />

Return to Bear Co.'s 10,000 options (grant-date fair value \$8, exercise price \$25, 4-year cliff vesting, \$20,000 of cost a year). At the start of Year 3, after \$40,000 has been recognized, the share price has fallen well below \$25, and Bear Co. lowers the exercise price to \$15. Each option is worth \$2 immediately before the repricing and \$5 immediately after.

$$
\text{Incremental cost} = (\$5 - \$2) \times 10{,}000 = \$30{,}000
$$

The cost still to be recognized is the \$40,000 of original cost not yet expensed plus the \$30,000 of incremental cost, or \$70,000, which is \$35,000 in each of Years 3 and 4:

```journal
Dec 31, Year 3
Dr. Compensation Expense[x] 35,000
Cr. Additional Paid-In Capital (Stock Options)[e] 35,000
```

Total cost over the four years is \$110,000: the original \$80,000 plus the \$30,000 of value the repricing added. If Bear Co. had instead **canceled** the options without granting anything in their place, it would have recognized the \$40,000 of unrecognized cost immediately.

```drawing
# Repricing adds $30,000 of incremental cost over Years 3 and 4
text: Waterfall bridge and annual expense schedule for Bear Co.'s repricing of 10,000 stock options at the start of Year 3. Bear had already recognized $40,000 in Years 1 and 2, with $40,000 of original grant-date cost ($8 per option) remaining. Lowering the exercise price from $25 to $15 raises each option's fair value from $2 immediately before repricing to $5 immediately after, creating $30,000 of incremental cost ($3 times 10,000). Total 4-year cost rises from $80,000 to $110,000, and annual expense jumps from $20,000 in Years 1 and 2 to $35,000 in Years 3 and 4 ($70,000 remaining divided by 2 years).
[left 54]
bridge h=370 $
- (start) Yrs 1-2 // booked | 40
- Orig. // left | +40
- green Added // ($5 - $2) | +30
- (total) Total // cost | 110
small In thousands ($k). Compare post-mod FV ($5) to pre-mod FV ($2), not grant FV ($8).
[right]
columns h=370 $
- gray Yr 1 // orig. | 20000
- gray Yr 2 // orig. | 20000
- green Yr 3 // new | 35000
- green Yr 4 // new | 35000
small Years 3-4 expense: ($40k unrecognized + $30k incremental) ÷ 2 = $35k/yr
[phone]
bridge h=340 $
- (start) Yrs 1-2 // booked | 40
- Orig. // left | +40
- green Added // +$3/opt | +30
- (total) Total // cost | 110
eq Remaining: $40k orig. | + $30k incr. | = $70k ÷ 2 yrs | = **$35k/yr**
small In thousands ($k). Incremental cost uses post-mod FV ($5) minus pre-mod FV ($2).
```

<MultipleChoice id="MCQ-BAR-00562">

Grizzly Inc. granted employees 8,000 stock options with a 10-year contractual term and a grant-date fair value of \$4 each. The options vested on December 31, Year 4, and all \$32,000 of their cost has been recognized. On January 1, Year 5, Grizzly lowers the exercise price. Each option is worth \$2 immediately before the repricing and \$5 immediately after. What amount of compensation cost should Grizzly recognize in Year 5 because of the repricing?

- \$0
  > This treats the cost as complete once the options vested. A repricing gives employees extra value, and that incremental value is compensation even for vested options.
- \$4,000
  > This spreads the \$24,000 of incremental cost over the 6 years left in the contractual term. The options are vested, so no further service is required, and the cost is recognized at once.
- \$8,000
  > This measures the incremental cost against the \$4 grant-date fair value. It is the fair value after the repricing less the fair value immediately before it: \$5 - \$2.
- [o] \$24,000
  > The incremental fair value, (\$5 - \$2) × 8,000, is recognized immediately because the options are already vested.

A repricing is a modification, treated as an exchange of the original options for new ones. The incremental cost is the fair value of the modified options less the fair value of the original options immediately before the modification: (\$5 - \$2) × 8,000 = \$24,000. Because the options are vested, no service period remains, and Grizzly expenses the \$24,000 in Year 5. The \$32,000 already recognized stays as it is.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00563">

On January 1, Year 1, Bear Co. grants employees 6,000 stock options with a grant-date fair value of \$10 each. The options cliff-vest after 3 years, and Bear recognizes \$20,000 of cost in Year 1. On January 1, Year 2, Bear lowers the exercise price. Each option is worth \$3 immediately before the repricing and \$7 immediately after, and all are expected to vest. What amount should Bear recognize as compensation expense for Year 2?

- \$20,000
  > This ignores the repricing. The \$24,000 of extra value it gives the employees is also compensation.
- [o] \$32,000
  > The \$40,000 of original cost not yet recognized plus \$24,000 of incremental cost, (\$7 - \$3) × 6,000, spread over the 2 remaining years of service.
- \$41,000
  > This treats the whole \$42,000 fair value of the repriced options (\$7 × 6,000) as incremental cost. The incremental cost is the fair value after the repricing less the fair value immediately before it.
- \$44,000
  > This expenses the \$24,000 of incremental cost at once, as for vested options. These options are unvested, so the incremental cost is spread over the remaining service period with the original cost not yet recognized.

The repricing is a modification. Its incremental cost is (\$7 - \$3) × 6,000 = \$24,000. Because the options are unvested, the incremental cost is added to the \$40,000 of original grant-date cost not yet recognized (\$60,000 - \$20,000), and the \$64,000 total is recognized over the 2 remaining years: \$32,000 in each of Years 2 and 3. Total cost over the three years is \$84,000, the original \$60,000 plus the \$24,000 of incremental value.

</MultipleChoice>

---

## Profits Interests {/* #profits-interests */}

Partnerships and LLCs often pay employees with a **profits interest**: a right to share in the entity's future profits and growth in value, but not in the value that existed when the award was granted. The question is whether such an award is a share-based payment under **ASC 718** or a profit-sharing or bonus arrangement under general compensation rules. Under ASC 718's ordinary scope test from the start of this chapter, an award is in scope if the holder receives an equity interest, or if a payout is based, at least in part, on the price of the entity's equity or may have to be settled in equity.

| Award | In Topic 718? | Why |
| --- | --- | --- |
| Units that give the holder an equity interest and a share of distributions, vesting with service or on a sale of the company (two of the cases) | Yes | The entity issues equity in exchange for service |
| Phantom units settled in cash at the fair value of the entity's equity units when the company is sold | Yes | The cash payout is based on the price of the entity's equity, so the award is a cash-settled (liability) award |
| Phantom units that pay 1% of the prior year's net income and share in no sale proceeds | No (ASC 710) | The payout is based on an operating metric, not on the price of equity, and can never be settled in equity |

Being in scope settles only which Topic applies. An in-scope award must still be classified as equity or a liability, measured, and recognized under the rules earlier in this chapter. A sale of the company that an award needs in order to vest or pay out is a performance condition, so cost is recognized only once the sale is probable. A sale, like an IPO, is generally not considered probable until it happens, so an award that vests or pays only on a sale usually has no cost recognized before then.

<MultipleChoice id="MCQ-BAR-00564">

Kodiak Partners LLC grants a manager Class B units that give an equity interest and a share of distributions, vest after 4 years of service, and can never require cash settlement. A sales director receives phantom units that pay cash each year equal to 1% of Kodiak's prior-year net income and share in no sale proceeds. How should Kodiak account for the Class B units and the phantom units, respectively?

- [o] Share-based equity award; profit-sharing arrangement
  > The Class B units are equity issued for service and settled only in units, so they are an equity-classified share-based payment (Topic 718). The phantom units pay on an operating metric, not on the price of equity, so they are a profit-sharing arrangement (ASC 710).
- Share-based equity award; share-based liability award
  > This treats the phantom units as cash-settled share-based awards. Their payout is based on net income, not on the price of Kodiak's equity, and they can never be settled in equity, so they are outside the share-based payment rules of Topic 718.
- Profit-sharing arrangement; share-based liability award
  > This reverses the two awards. The Class B units give an equity interest, which makes them a share-based payment, and the phantom units pay on net income, which makes them profit sharing.
- Profit-sharing arrangement; profit-sharing arrangement
  > This treats the Class B units as profit sharing because they share in profits. An award that gives the holder an equity interest is a share-based payment under Topic 718, whatever it is called.

An award is in Topic 718 if the holder receives an equity interest, or if its payout is based, at least in part, on the price of the entity's equity or may have to be settled in equity. The Class B units give an equity interest and are settled only in units, so they are an equity-classified award, measured at grant-date fair value and recognized over the 4 years of service. The phantom units pay a share of net income, an operating metric, and can never be settled in equity, so they are a profit-sharing arrangement under ASC 710, the general compensation guidance, and Kodiak accrues the payout as it is earned.

</MultipleChoice>

---

## Summary {/* #summary */}

| Step | Equity-classified award | Liability-classified award |
| --- | --- | --- |
| **Classify** | Settled in the entity's own shares | Settled, or can be required to be settled, in cash |
| **Measure** | Fair value at grant date, fixed | Fair value at each reporting date until settlement (nonpublic entities may elect intrinsic value) |
| **Recognize** | Over the requisite service period | Cumulative cost trued up each period to current fair value |
| **Record** | Dr. Compensation Expense, Cr. APIC | Dr. Compensation Expense, Cr. Liability |
| **Settle** | Close APIC account to common stock and APIC | Debit the liability, credit cash |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00565">

On January 1, Year 1, Bear Co. grants managers 9,000 restricted stock units (RSUs) when its share price is \$20. The RSUs vest on December 31, Year 3, if the managers are still employed and cumulative earnings for Years 1 through 3 reach a target. Judging the target probable, Bear recognizes \$60,000 of cost in each of Years 1 and 2. All of the managers stay, but the target is missed, and the share price at the end of Year 3 is \$14. What amount should Bear recognize as compensation cost (benefit) for Year 3?

- [o] (\$120,000)
  > The target is a performance condition, and the RSUs will never vest, so the \$120,000 recognized in Years 1 and 2 is reversed in Year 3.
- (\$60,000)
  > This reverses only the cost recognized in Year 2. When a performance condition is not met, all of the cost recognized for the award is reversed, so cumulative cost falls to zero.
- \$0
  > This stops recognizing cost but keeps what was recognized earlier. Cost for an award with a performance condition is recognized only if the award vests, so the earlier cost is reversed.
- \$60,000
  > This treats the earnings target like a market condition and recognizes the last third of the cost because the managers stayed. An earnings target is a performance condition, which is not built into fair value.

An RSU's grant-date fair value is generally the share price on the grant date, so total cost if the RSUs vest is 9,000 × \$20 = \$180,000, or \$60,000 a year. An earnings target is a performance condition: it is not built into fair value, cost is recognized only while meeting it is probable, and if the award does not vest because the target is missed, the cumulative cost is reversed. At the end of Year 3, cumulative cost falls from \$120,000 to zero, so Bear recognizes a \$120,000 benefit. The \$14 share price at year-end plays no role.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00566">

On January 1, Year 1, Grizzly Inc. grants employees 8,000 restricted stock units (RSUs) when its share price is \$30. Half of the RSUs vest on December 31, Year 1, a quarter on December 31, Year 2, and a quarter on December 31, Year 3, subject only to continued employment. Grizzly expects no forfeitures and has elected straight-line attribution over the total service period. What amount should Grizzly recognize as compensation cost for Year 2?

- \$40,000
  > This applies the vested-amount floor in Year 1 but not in Year 2: straight-line cumulative cost of \$160,000 less the \$120,000 recognized in Year 1. By the end of Year 2, \$180,000 of the award has vested, and cumulative cost must at least equal it.
- \$50,000
  > This is Year 2 cost under graded attribution (\$30,000 for the second tranche and \$20,000 for the third). Grizzly elected straight-line attribution, subject to the vested-amount floor.
- [o] \$60,000
  > Cumulative cost must at least equal the \$180,000 vested by the end of Year 2, and \$120,000 was recognized in Year 1.
- \$80,000
  > This is plain straight-line cost, \$240,000 over 3 years. The floor raised Year 1 cost to \$120,000 and sets cumulative cost at \$180,000 by the end of Year 2.

Total cost is 8,000 × \$30 = \$240,000. Under straight-line attribution, cost is spread over the 3-year total service period, but the cumulative cost recognized at any date must at least equal the value of the RSUs vested by then. At the end of Year 1, straight-line gives \$80,000, but half of the award (\$120,000) has vested, so Year 1 cost is \$120,000. At the end of Year 2, straight-line gives \$160,000, but three quarters of the award (\$180,000) has vested, so cumulative cost is \$180,000 and Year 2 cost is \$180,000 - \$120,000 = \$60,000. Year 3 cost is the remaining \$60,000.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00567">

On January 1, Year 1, Panda Industries, a public company, grants employees 3,000 cash-settled stock appreciation rights (SARs) with a base price of \$20 that cliff-vest after 2 years. Each SAR's fair value is \$7 on the grant date, \$11 on December 31, Year 2, and \$8 on December 31, Year 3, when the share price is \$26 and no SARs have been exercised. What amount should Panda report as the SAR liability in its December 31, Year 3, balance sheet?

- \$18,000
  > This measures the SARs at their \$6 intrinsic value (\$26 - \$20). Only a nonpublic entity may elect intrinsic value; Panda is public, so it uses fair value.
- \$21,000
  > This uses the \$7 grant-date fair value, as for an equity-classified award. Cash-settled SARs are liabilities, remeasured at each reporting date until they are settled.
- [o] \$24,000
  > The SARs are vested but not yet settled, so the full liability is remeasured to the \$8 fair value at December 31, Year 3 (3,000 × \$8).
- \$33,000
  > This stops remeasuring the SARs when they vest, at \$11. A liability award is remeasured at each reporting date until it is settled, even after vesting.

A cash-settled SAR is a liability and is remeasured at fair value at each reporting date until it is settled. Once the SARs vest, all of the service has been provided, so the liability equals their full fair value, and every change in it goes to compensation cost. At December 31, Year 3, the liability is 3,000 × \$8 = \$24,000, down from \$33,000, so Panda recognizes a \$9,000 reduction of compensation cost in Year 3.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00568">

Polar Inc. estimates the grant-date fair value of its employee stock options with the Black-Scholes-Merton model. Which of the following changes in an input, by itself, would increase the estimated fair value of an option?

- [o] A higher risk-free interest rate
  > A higher risk-free rate lowers the present value of the exercise price the holder will pay later, which raises the option's value.
- A higher exercise price
  > The holder pays the exercise price to buy the share, so a higher exercise price leaves less gain and lowers the option's value.
- A higher expected dividend yield
  > Dividends go to shareholders, not option holders, and they lower the share price, so higher expected dividends lower the option's value.
- A shorter expected term
  > Less time until exercise narrows the range of possible share prices, which lowers the value of an option.

In an option pricing model, a higher share price, a longer expected term, higher expected volatility, and a higher risk-free interest rate each increase an option's value, while a higher exercise price and higher expected dividends decrease it. Of the changes listed, only the higher risk-free rate increases the value.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00569">

On January 1, Year 1, Bear Co. grants employees 8,000 cash-settled stock appreciation rights (SARs) that cliff-vest after 4 years. Bear accounts for forfeitures as they occur, and employees holding 1,000 of the SARs leave in Year 2. Each SAR's fair value is \$7 on the grant date, \$5 on December 31, Year 1, and \$6 on December 31, Year 2. What amount should Bear report as the SAR liability in its December 31, Year 2, balance sheet?

- [o] \$21,000
  > The 7,000 SARs still outstanding, at the \$6 fair value at December 31, Year 2, times the half of the service period completed.
- \$24,000
  > This ignores the forfeiture. Under the as-they-occur election, the SARs forfeited in Year 2 drop out of the liability in the period they are forfeited.
- \$24,500
  > This uses the \$7 grant-date fair value, as for an equity-classified award. Cash-settled SARs are remeasured at fair value at each reporting date.
- \$42,000
  > This is the full fair value of the 7,000 SARs outstanding. Only two of the four years of service are complete, so only half of it has been recognized.

Cash-settled SARs are liabilities, remeasured at each reporting date: the liability equals the current fair value times the number of awards times the portion of the service period completed. Because Bear accounts for forfeitures as they occur, the 1,000 SARs forfeited in Year 2 are removed in Year 2. At December 31, Year 2, the liability is 7,000 × \$6 × 2/4 = \$21,000. Year 2 expense is the \$11,000 increase from the \$10,000 liability at the end of Year 1 (8,000 × \$5 × 1/4).

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00570">

On January 1, Year 1, Polar Inc. grants employees 5,000 options to buy its \$1 par common stock at \$30 per share. The options have a grant-date fair value of \$6 each and cliff-vest after 3 years. On January 1, Year 2, after recognizing \$10,000 of cost, Polar lowers the exercise price to \$20; each option is worth \$1 immediately before and \$4 immediately after. All of the options are exercised in Year 4, when the share price is \$35. What amount should Polar credit to additional paid-in capital to record the exercise?

- \$125,000
  > This leaves out the \$15,000 of incremental cost from the repricing, (\$4 - \$1) × 5,000. That cost was added to APIC (stock options), so the balance closed on exercise is \$45,000.
- [o] \$140,000
  > The \$100,000 of cash (5,000 × \$20) plus the \$45,000 in APIC (stock options), less the \$5,000 par value credited to common stock.
- \$145,000
  > This credits all of the cash and the option balance to APIC and leaves out common stock. The \$1 par value of the 5,000 shares issued is credited to common stock.
- \$190,000
  > This uses the original \$30 exercise price. After the repricing, employees pay \$20 a share, or \$100,000.

The repricing is a modification with incremental cost of (\$4 - \$1) × 5,000 = \$15,000, so total cost recognized over the vesting period is the original \$30,000 (5,000 × \$6) plus \$15,000, or \$45,000, all credited to APIC (stock options). On exercise, employees pay the new \$20 price, so Polar receives \$100,000. The \$35 share price on the exercise date plays no role:

```journal
Dr. Cash[a] 100,000
Dr. Additional Paid-In Capital (Stock Options)[e] 45,000
Cr. Common Stock[e] 5,000
Cr. Additional Paid-In Capital[e] 140,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00571">

On January 1, Year 1, Grizzly Inc. grants employees 12,000 stock options with a grant-date fair value of \$5 each. The options cliff-vest after 4 years, and Grizzly recognizes \$15,000 of cost in each of Years 1 and 2. On January 1, Year 3, it cancels the options without granting or paying anything in their place. All of the employees remain. What amount should Grizzly recognize as compensation cost (benefit) for Year 3?

- (\$30,000)
  > This treats the cancellation as a forfeiture and reverses the cost already recognized. A forfeiture happens when an employee fails to provide the service; here the employer canceled the award, and the cost is not reversed.
- \$0
  > This stops recognizing cost when the options are canceled. The \$30,000 of grant-date cost not yet recognized is recognized at the cancellation date.
- \$15,000
  > This recognizes Year 3's quarter of the cost as if nothing had happened. Canceling an award without a replacement accelerates all of the remaining cost.
- [o] \$30,000
  > The \$60,000 grant-date cost less the \$30,000 recognized in Years 1 and 2, recognized at once when the options are canceled.

Total grant-date cost is 12,000 × \$5 = \$60,000, of which \$30,000 was recognized in Years 1 and 2. Canceling an award without granting a replacement or paying anything for it does not undo the cost; the \$30,000 not yet recognized is recognized immediately at the cancellation date, so Year 3 cost is \$30,000. Had Grizzly granted replacement options, the cancellation would have been a modification, measured by comparing the fair value of the replacement with that of the canceled options.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00572">

Kodiak Partners LLC grants a manager phantom units. If Kodiak is sold, each phantom unit pays the manager cash equal to the fair value of one of Kodiak's equity units at the sale date. The phantom units share in no annual profits and can never be settled in equity units. How should Kodiak account for the phantom units?

- A profit-sharing arrangement, accrued as the payout is earned
  > Profit-sharing treatment (ASC 710) applies when the payout is based on an operating metric, such as net income, and can never be settled in equity. These units pay the fair value of Kodiak's equity, so they are share-based payments.
- A share-based equity award, measured once at grant-date fair value
  > The units can never be settled in equity units; Kodiak must pay cash. An award settled in cash is a liability, not an equity award.
- A share-based liability award, measured once at grant-date fair value
  > Measuring an award once, at the grant date, is the rule for equity-classified awards. A liability award is remeasured at each reporting date until it is settled.
- [o] A share-based liability award, remeasured at each reporting date
  > The cash payout is based on the price of Kodiak's equity, which makes the units a share-based payment under Topic 718, and cash settlement makes them a liability, remeasured at each reporting date until settled.

An award is in Topic 718 if the holder receives an equity interest or if its payout is based, at least in part, on the price of the entity's equity or may have to be settled in equity. These phantom units pay cash equal to the fair value of Kodiak's equity units, so they are share-based payments, and because they are settled in cash, they are liability-classified. A liability award is remeasured at fair value at each reporting date until it is settled. Because the units pay only if Kodiak is sold, the sale is a performance condition: Kodiak recognizes cost only once a sale is probable, which is generally not until it happens.

</MultipleChoice>
