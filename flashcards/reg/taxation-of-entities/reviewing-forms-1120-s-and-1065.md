---
chapter: reg-reviewing-forms-1120-s-and-1065
---

## validation-vs-diagnostic
title: Validation check vs. diagnostic
section: how-to-work-a-diagnostic-message

In tax software, how does a validation check differ from a diagnostic?

???

- **Validation check:** tests whether the return **agrees with itself**, such as whether the balance sheet balances.
- **Diagnostic:** flags a **likely misclassification**.

Both tell you where to look, not the answer.

## clearing-a-validation-check
title: Clearing a failed validation check
section: how-to-work-a-diagnostic-message

The Schedules K-1 do not add up to Schedule K, and the software will not e-file the return. How should the reviewer clear the message, and what should the reviewer never do?

???

**Trace the amount to its source** and correct the input that caused the difference.

Never override a computed amount, plug a schedule, or suppress the message.

## section-179-vs-bonus
title: Section 179 vs. bonus depreciation
section: classification-reference

An S corporation's \$90,000 of tax depreciation is \$50,000 of §179 expense, \$30,000 of bonus depreciation, and \$10,000 of regular depreciation. How much is deducted in ordinary business income?

???

**\$40,000**, the bonus and regular depreciation. Bonus depreciation has no owner-level limit.

The \$50,000 of §179 expense is separately stated on Schedule K, because its dollar and business income limits apply again to each owner.

## rental-on-page-1
title: Building rent in other income
section: rental-real-estate-and-form-8825

An S corporation rents out a floor of its building for \$36,000 a year, with \$20,000 of related expenses. The draft return puts both on page 1 of Form 1120-S. What is the correction, and its effect on ordinary business income?

???

Move both to **Form 8825** and report **\$16,000** of net rental real estate income on Schedule K. Ordinary business income falls by \$16,000, the rental's **net** income, not its gross rent.

Page 1 is for trade or business items only.

## interest-tracing
title: Classifying interest expense
section: interest-expense-business-or-investment

A partnership borrows \$200,000 secured by its building. It spends \$150,000 on inventory and \$50,000 on corporate stock held as an investment. Interest for the year is \$12,000. How is it reported?

???

- **\$9,000** (three-fourths) is business interest on page 1.
- **\$3,000** is investment interest expense, separately stated.

Interest follows the **use of the proceeds**, not the collateral.

## per-share-per-day
title: S corporation stock sold during the year
section: allocations-when-ownership-changes

Lee owns 50% of a calendar-year S corporation and sells all of it on day 146 of a 365-day year. The year's ordinary business income is \$73,000, and the books are not closed at the sale. What is Lee's share?

???

**\$14,600.** An S corporation allocates per share, per day: \$73,000 ÷ 365 = \$200 a day, × 146 days × 50%. The seller is treated as owning the stock on the day of the sale.

A partnership does the opposite: it closes its books unless the partners agree to prorate.

## tax-capital-vs-outside-basis
title: Tax capital account vs. outside basis
section: partners-capital-accounts

How does a partner's tax-basis capital account on Schedule K-1 generally differ from the partner's outside basis?

???

By the partner's **share of partnership liabilities**, which is in outside basis but not in tax capital.

That is why tax capital can be negative while outside basis, which never goes below zero, is positive: losses financed with debt reduce capital, and the debt still adds to basis.

## late-filing-penalty
title: Late Form 1065 or 1120-S
section: small-returns-due-dates-and-late-filing

A calendar-year partnership with 3 partners files Form 1065 on May 20 with no extension. If the penalty is \$250 per partner per month, what does it owe?

???

**\$2,250** = \$250 × 3 partners × 3 months. Forms 1065 and 1120-S are due March 15 for a calendar year, and part of a month counts as a month, up to 12.

The penalty applies even though the entity owes no income tax, unless there is reasonable cause.

## accrued-bonus-to-owner
title: Bonus accrued to a small shareholder
section: amounts-owed-to-owners-at-year-end

An accrual-method, calendar-year S corporation accrues a bonus on December 31, Year 1, to a cash-method employee who owns 2% of its stock, and pays it on February 1, Year 2. When is it deductible?

???

**Year 2**, when the cash-method shareholder includes it in income. For an S corporation or a partnership, **every** owner is a related person, however small the interest. For most C corporations, only a shareholder who owns more than 50% is.

Guaranteed payments to partners are excepted: they are deducted when accrued.

## partner-on-payroll
title: Partner paid through payroll
section: partners-pay-and-self-employment-earnings

A draft Form 1065 includes a partner's \$45,000 of pay in salaries and wages, and the partner received a Form W-2. What does the reviewer change, and what happens to ordinary business income?

???

Move the \$45,000 to **guaranteed payments**, report it on Schedule K and that partner's K-1, and add it to the partner's self-employment earnings. **Ordinary business income does not change**, because both lines are deductions.

A partner cannot be an employee of his or her own partnership.

## se-earnings-with-recapture
title: Self-employment earnings with recapture
section: partners-pay-and-self-employment-earnings

A 40% general partner receives a \$30,000 guaranteed payment for services. After it, the partnership's ordinary business income is \$100,000, including \$15,000 of §1245 recapture. What are the partner's net earnings from self-employment?

???

**\$64,000** = 40% × (\$100,000 - \$15,000) + \$30,000.

Recapture comes out first, because gain on business property other than inventory is not self-employment income.

## owner-level-election
title: Elections made by the entity vs. owner
section: elections-and-limits-entity-or-owner

For a partnership's income, who makes the §179 election, who elects out of bonus depreciation, and who chooses between deducting and crediting foreign income taxes?

???

The **partnership** makes the first two on its own return, and they bind every partner. Each **partner** makes the foreign tax choice.

Almost every election that affects how a pass-through entity's income is computed belongs to the entity.

## reclassify-vs-disallow
title: Correcting page 1 deductions
section: solution

A draft Form 1120-S deducts on page 1 a \$10,000 charitable contribution and a \$4,000 penalty paid to a government. After correction, how much do ordinary business income and Schedule K's income total, which Schedule M-1 reconciles to, change?

???

- **Ordinary business income:** up \$14,000.
- **Schedule K total:** up only \$4,000.

Moving an item to Schedule K leaves the total alone, because the total includes both places. Only disallowing a deduction changes it. So a clean Schedule M-1 does not prove the classification is right.

## balance-sheet-out-of-balance
title: Schedule L that does not balance
section: solution

An S corporation's draft Schedule L is out of balance by \$60,000. Book income for the year was \$90,000, and distributions were \$30,000. What is the likely cause?

???

Retained earnings came from the **preclosing** trial balance, which still shows the beginning balance. An imbalance equal to income less distributions (\$90,000 - \$30,000) almost always means a closing-entry problem. Enter the postclosing balance. Taxable income is unaffected.

## guaranteed-payment-three-places
title: Where a guaranteed payment appears
section: solution-1

In what three places does a guaranteed payment for services appear on Form 1065?

???

1. **Page 1**, as a deduction in computing ordinary business income.
2. **Schedule K** and the receiving partner's K-1, as ordinary income.
3. **Net earnings from self-employment** for that partner.

It goes entirely to the partner who receives it, not by profit shares.

## wrong-profit-shares
title: Profit shares that total 100%
section: solution-1

A partnership's K-1 profit percentages total 100%, and the K-1s add up to Schedule K. What still has to be checked, and against what?

???

Whether each partner's percentage is right, against the **partnership agreement**. Equal thirds would pass every validation check even if the agreement says 50/30/20.

For an S corporation, check shares and days held against the stock ledger.
