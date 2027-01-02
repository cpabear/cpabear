---
uid: reg-reviewing-forms-1120-s-and-1065
description: "Review exercises for Forms 1120-S and 1065: clear diagnostics and fix classifications. Free REG chapter with practice questions."
---

# Review Exercise: Forms 1120-S and 1065

<Picture name="preparer" />

The REG blueprint does not stop at computing ordinary business income. For both the S corporation and the partnership, it asks you to **review** a prepared return against its source data, decide whether each item is correctly classified as ordinary business income, separately stated, or nondeductible, and **resolve the discrepancies flagged by automated diagnostic and validation checks**. That is the work a reviewer does at a firm, and a task-based simulation can hand you a draft return, a trial balance, and a list of software messages and ask what is wrong.

There is often something to find. In December 2009, the [Government Accountability Office](https://www.gao.gov/products/gao-10-195) reported on S corporation returns for tax years 2003 and 2004. About 68% of them misreported at least one item, small errors included, and the most frequent error was a deduction for an expense that did not qualify.

This chapter starts with how to work a diagnostic message, a one-page classification reference, and twenty items placed on both returns. Then come worked reviews of two small partnerships' Forms 1065 and two exercises: an S corporation on Form 1120-S and a partnership on Form 1065, each for tax year 2026, each with source data, a draft return, the messages the software raised, and a worked solution. A short checklist and exam tips close the chapter. The rules themselves are taught in [S Corporation](./s-corporation.md), [General Partnership](./general-partnership.md), [Book-Tax Differences](./book-tax-differences.md), and [Pass-Through Entity Reporting](../taxation-of-individuals/pass-through-entity-reporting.md); this chapter applies them.

## How to work a diagnostic message {/* #how-to-work-a-diagnostic-message */}

<Picture name="pinned-return" />

Tax software runs two kinds of checks after a return is prepared. **Validation checks** test whether the return agrees with itself: Schedule M-1 reconciles book income to the return's income total (Schedule K, line 18 on Form 1120-S, or the Analysis of Net Income (Loss) on Form 1065), the Schedule L balance sheet balances, the Schedules K-1 add up to Schedule K, and the owners' percentages total 100%. Software often treats a failed validation check as an error that must be cleared before the return can be filed electronically. **Diagnostics** are review notes that flag a likely misclassification, usually because an account description or input code looks out of place, such as a charitable contribution among other deductions. Both kinds of message tell you where to look. Neither tells you the answer.

Work every message the same way:

1. **Read the message and find the amount.** Note which line it names and, for a reconciliation message, the size of the difference.
2. **Trace the amount to the source data.** Find the account in the trial balance, the invoice, the Form 1099, or the partnership agreement that produced it.
3. **Classify the item.** Decide whether it belongs in ordinary business income, on Schedule K as a separately stated item, or in nondeductible expenses, or whether it is not an income item at all (a distribution).
4. **Correct the input and rerun.** Fix the entry or account mapping that caused the problem, recompute, and run the checks again. If the item was already right, leave it and write a short note explaining why.

The one thing a reviewer never does is make the message go away without fixing its cause: overriding a computed amount, plugging Schedule M-1 with an unexplained "other" item, or suppressing the message. A message that disappears because the return was forced to agree is still a wrong return.

<MultipleChoice id="MCQ-REG-00806">

A reviewer runs the checks on a draft 2026 Form 1120-S. One message reports that Schedule M-1, line 8, which the preparer built from the book-tax workpaper, is \$7,000 higher than Schedule K, line 18. Which of the following responses is most appropriate?

- Add a \$7,000 "other" reconciling item to Schedule M-1
  > A plug makes the schedules agree without explaining the difference, so whatever caused it stays in the return.
- Override Schedule K, line 18, so that it equals Schedule M-1
  > Overriding a computed amount hides the problem rather than fixing it. Line 18 is computed from the return's inputs, and one of those inputs is probably wrong.
- [o] Trace the \$7,000 to the source data and correct its cause
  > The size of the difference points to the error. Find the item that produced it, classify it correctly, fix the input, and rerun the checks.
- Suppress the message, since Schedule M-1 is only a reconciliation
  > The reconciliation is only a check, but the difference it found signals an error in the return itself, such as a nondeductible item deducted on page 1, which misstates what the shareholders report.

A reconciliation message tells the reviewer where to look, not what the answer is. The reviewer reads the message, traces the \$7,000 to the trial balance or source documents, classifies the item, corrects the input, and reruns the checks. A difference of this kind often means a nondeductible item, such as a penalty, was deducted on page 1. Plugging, overriding, or suppressing makes the message go away but leaves a wrong return.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00807">

A reviewer sorts the messages raised on a draft 2026 Form 1065 into validation checks and diagnostics. Which of the following messages is a diagnostic rather than a validation check?

- Schedule L total assets do not equal total liabilities and capital
  > A balance sheet that does not balance means the return disagrees with itself, which is what a validation check tests.
- The Schedules K-1, box 1, do not add up to Schedule K, line 1
  > Comparing the K-1s with Schedule K tests whether the return agrees with itself, so this is a validation check.
- The partners' ending profit percentages total 110%
  > Percentages that do not total 100% are an internal inconsistency, which a validation check catches.
- [o] Other deductions include an account described as partner draws
  > This message flags a likely misclassification from an account description. The return may still agree with itself, so this is a diagnostic.

Validation checks test whether the return agrees with itself: Schedule M-1 against the income total, Schedule L against itself, the K-1s against Schedule K, and the owners' percentages against 100%. Software often requires them to be cleared before the return can be filed electronically. Diagnostics read the inputs and flag items that look out of place, such as an account named partner draws among the deductions. A return whose Schedule M-1 is taken from the return's own figures, rather than built from the books, can pass every validation check and still deduct the draws, which is why the diagnostics, and the reviewer's own reading of the source data, matter.

</MultipleChoice>

## Classification reference {/* #classification-reference */}

Ordinary business income is the net of items that every owner treats the same way. Anything that can affect owners differently is separately stated on Schedule K, and nondeductible expenses are reported so the owners can reduce basis. The line numbers below follow the current forms; the IRS renumbers lines from time to time, so on the exam, use the form excerpt you are given.

| Item | Treatment | Form 1120-S | Form 1065 |
|---|---|---|---|
| Sales, cost of goods sold, wages, rent, taxes, repairs, regular and bonus depreciation, deductible half of business meals | Ordinary business income | Page 1; Schedule K, line 1 | Page 1; Schedule K, line 1 |
| Compensation of officers (shareholder wages) | Ordinary business income | Page 1, line 7 | Not applicable |
| Guaranteed payments to partners | Deducted on page 1 and reported to the partner | Not applicable | Page 1, line 10; Schedule K, line 4; part of line 14a |
| Interest, dividends, royalties | Separately stated | Schedule K, lines 4 to 6 | Schedule K, lines 5 to 7 |
| Capital gains and losses | Separately stated | Schedule K, lines 7 and 8a | Schedule K, lines 8 and 9a |
| Net §1231 gain or loss | Separately stated | Schedule K, line 9 | Schedule K, line 10 |
| §179 deduction | Separately stated | Schedule K, line 11 | Schedule K, line 12 |
| Charitable contributions | Separately stated | Schedule K, lines 12a and 12b | Schedule K, lines 13a and 13b |
| Tax-exempt interest | Separately stated; excluded from income | Schedule K, line 16a | Schedule K, line 18a |
| Penalties, disallowed meals, entertainment, political contributions | Nondeductible | Schedule K, line 16c | Schedule K, line 18c |
| Distributions to owners | Not deductible; reduce basis | Schedule K, line 16d | Schedule K, line 19a |

<Picture name="lunch-half" />

Three rules need particular care in 2026 and 2027. Business meals with clients remain **50%** deductible, entertainment is not deductible, and meals an employer provides on its premises for its own convenience are **not deductible at all** starting in 2026, even though employees still exclude them from income. An S corporation or partnership takes **no charitable deduction** of its own, so the 10% cap and the new 1% floor that limit a [C corporation's](./c-corporation.md#charitable-contributions) deduction do not apply to it; each owner applies his or her own individual limits, including the 0.5%-of-AGI floor for itemizers described in [Adjustments and Deductions](../taxation-of-individuals/adjustments-and-deductions.md). And **§179** expense is separately stated because its dollar limit (\$2,560,000 for 2026, phased out above \$4,090,000; \$2,640,000 for 2027, phased out above \$4,230,000) and business income limit apply again at the owner level, while **bonus depreciation** has no owner-level limit and stays in ordinary business income. See [Cost Recovery, Depreciation, and Amortization](../property-transactions/cost-recovery-depreciation-and-amortization.md) for both.

Payments that benefit the owners need the same care. Health insurance premiums a partnership pays for a partner are **guaranteed payments**: deducted on page 1, line 10, and reported to that partner on Schedule K, line 4a. An S corporation that pays premiums for a more-than-2% shareholder includes them in the shareholder's W-2 wages. Either way the premiums stay in ordinary business income; what a reviewer checks is that they are reported as the owner's compensation rather than buried in other deductions.

<MultipleChoice id="MCQ-REG-00808">

Kodiak Partners, a general partnership, is preparing its 2026 Form 1065. Which of the following items belongs in ordinary business income on page 1 rather than being separately stated on Schedule K?

- Gain on sale of land used in the business for five years
  > Land used in a business and held more than one year is §1231 property. The gain goes on Form 4797 and Schedule K, where each partner nets it with his or her own §1231 items.
- Interest earned on the partnership's business savings account
  > Interest is portfolio income, separately stated on Schedule K, even when it is earned on the business's own cash.
- Section 179 expense on equipment placed in service this year
  > Section 179 expense is separately stated because its dollar limit and business income limit apply again at the partner level.
- [o] Bonus depreciation on equipment placed in service this year
  > Bonus depreciation is a depreciation method applied at the partnership level with no partner-level limit, so it is deducted on page 1 with regular depreciation.

An item is separately stated when it can affect partners differently: §1231 gains and losses, portfolio income such as interest, and §179 expense, which partners limit on their own returns. Bonus depreciation has no partner-level limit, so it stays in ordinary business income, which is why a diagnostic flagging it can be cleared with a note rather than a change.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00809">

Polar Partners' draft 2026 Form 1065 deducts each of the following in full among other deductions on page 1:

| Expense | Amount |
|---|---:|
| Meals with clients | \$12,000 |
| Meals served to employees in its on-premises cafeteria for the partnership's convenience | 5,000 |
| Season tickets to basketball games used to entertain clients | 3,000 |

What amounts should Polar deduct on page 1 and report as nondeductible expenses on Schedule K, line 18c, respectively?

- [o] \$6,000; \$14,000
  > Half of the client meals (\$6,000) is deductible. The other half, all of the on-premises meals, and all of the entertainment (\$6,000 + \$5,000 + \$3,000) are nondeductible.
- \$7,500; \$12,500
  > This deducts half of the entertainment. Entertainment has been wholly nondeductible since 2018, even when clients attend.
- \$8,500; \$11,500
  > This deducts half of the on-premises meals, the rule before 2026. Starting in 2026, meals an employer provides on its premises for its own convenience are not deductible at all.
- \$10,000; \$10,000
  > This applies the 50% limit to all three. Only the client meals are 50% deductible in 2026; the entertainment and the on-premises meals are fully nondeductible.

In 2026, business meals with clients remain 50% deductible, entertainment is not deductible, and meals an employer provides on its premises for its own convenience are not deductible either. Polar deducts \$6,000 on page 1 and reports \$6,000 + \$5,000 + \$3,000 = \$14,000 on Schedule K, line 18c, where it reduces the partners' bases. Moving the \$14,000 increases ordinary business income by the same amount and, unlike moving a separately stated item, also changes the total that Schedule M-1 reconciles to.

```drawing
id: FIG-REG-01052
# Only half of one kind of meal is deducted
text: A bar. Deducted in the draft: $20,000: $6,000 (half of client meals), $6,000 (the other half), $5,000 (cafeteria meals) and $3,000 (tickets). The last $14,000 goes on Schedule K, line 18c.
stack max=20000 Deducted in the draft: $20,000
- green 6000 $6,000 ;; Half of client meals
- (hatch) 6000 $6,000 ;; The other half
- (hatch) 5000 $5,000 ;; Cafeteria meals
- (hatch) 3000 $3,000 ;; Tickets
small The last $14,000 goes on Schedule K, line 18c.
```

</MultipleChoice>

### Rental real estate and Form 8825 {/* #rental-real-estate-and-form-8825 */}

<Picture name="flat-above" />

A caution printed above line 1 of both forms says it plainly: page 1 is for trade or business income and expenses only. When an S corporation or partnership also rents out real estate, such as a floor of its building that it does not need, the rental is a separate activity. Its rents and the expenses that belong to it (depreciation on the rented space, property taxes, insurance, and repairs) go on **Form 8825**, and the net income or loss goes to Schedule K, line 2, on either form. It is separately stated because rental real estate is generally a passive activity, and each owner applies the passive activity rules on his or her own return. Rentals of other property, such as equipment, are separately stated as well, on Schedule K, line 3.

A reviewer looks for rent in other income and for the expenses that go with it among the page 1 deductions. The correction moves both, so ordinary business income changes by the rental's net income, not by its gross rent. Schedule K, line 18, and the Analysis of Net Income (Loss) do not change, because both include line 2.

> **Example:** Bear Co., an S corporation, leases a floor of its office building to an unrelated tenant for \$48,000 a year. Depreciation, property taxes, and insurance on that floor come to \$18,000. The draft return includes the \$48,000 in other income on line 5 and the \$18,000 among the page 1 deductions. The reviewer moves both to Form 8825 and reports \$30,000 of net rental real estate income on Schedule K, line 2, so ordinary business income falls by \$30,000.

<MultipleChoice id="MCQ-REG-00810">

Polar Partners, a general partnership that installs commercial kitchens, owns a warehouse that it leases to an unrelated tenant. Its draft 2026 Form 1065 reports ordinary business income of \$250,000, computed after including the following on page 1:

| Item | Amount |
|---|---:|
| Rent received from the warehouse tenant, in other income | \$60,000 |
| Depreciation on the warehouse | 15,000 |
| Property taxes on the warehouse | 9,000 |
| Rent Polar pays for its own office and shop | 24,000 |

What is Polar's corrected ordinary business income?

- \$190,000
  > This removes the \$60,000 of rent but leaves the warehouse's depreciation and taxes on page 1. The rental's expenses move to Form 8825 along with its income.
- [o] \$214,000
  > The warehouse rental's net income, \$60,000 - \$15,000 - \$9,000 = \$36,000, moves to Form 8825 and Schedule K, line 2, so ordinary business income is \$250,000 - \$36,000.
- \$238,000
  > This also moves the \$24,000 of rent Polar pays for its own office and shop. That rent is an expense of Polar's installation business, so it stays on page 1.
- \$250,000
  > This leaves the rental on page 1. Renting out real estate is a separate activity, reported on Form 8825 and separately stated because the partners apply the passive activity rules.

Page 1 reports only trade or business income and expenses. The warehouse lease is a rental real estate activity, so its rent and the expenses that belong to it go on Form 8825, and its \$36,000 of net income goes to Schedule K, line 2. Ordinary business income falls from \$250,000 to \$214,000. The rent Polar pays for its own premises is a business expense and stays on page 1. The Analysis of Net Income (Loss) does not change, because it includes line 2.

```drawing
id: FIG-REG-01053
# The warehouse leaves page 1 with its own costs
text: A bar. Rent from the warehouse: $60,000: $36,000 (net: moves to Schedule K, line 2), $15,000 (depreciation) and $9,000 (property taxes).
stack max=60000 Rent from the warehouse: $60,000
- green 36000 $36,000 ;; Net: moves to Schedule K, line 2
- gray 15000 $15,000 ;; Depreciation
- gray 9000 $9,000 ;; Property taxes
```

</MultipleChoice>

#### Rentals that stay on page 1 {/* #rentals-that-stay-on-page-1 */}

<Picture name="tea-cart" />

Not everything that customers pay to use is a rental on the return. The [instructions](https://www.irs.gov/pub/irs-pdf/i1120s.pdf) to both forms take their meaning of a rental activity from the [passive activity regulations](https://www.law.cornell.edu/cfr/text/26/1.469-1T), and those leave out property that customers use for an average of **7 days or less**. They also leave out property used for an average of 30 days or less when the owner provides significant personal services with it. A business that hires things out for a day or a weekend is therefore a trade or business like any other, and its income and costs stay on page 1. The average is the total number of days in all of the year's rental periods, divided by the number of rentals.

> **Example:** Three partnerships each received \$18,000 in 2026 from customers who used their property, and each had \$6,000 of costs for it.
>
> | What it rents out | For how long | Where the \$12,000 goes on Form 1065 |
> |---|---|---|
> | An apartment above its shop | A year | Form 8825, then Schedule K, line 2 |
> | An oven, leased to a bakery | A year | Schedule K, line 3c |
> | A tea cart, for weddings | Two days on average | Page 1, with the partnership's other sales and costs |

<MultipleChoice id="MCQ-REG-01404">

Polar Partners sells camping gear and also rents canoes to visitors. In 2026, it made 500 canoe rentals that came to 2,000 days in all. A few lasted three weeks. Polar provides no personal services with the canoes. How should Polar report the net income from the rentals on its Form 1065?

- [o] In ordinary business income on page 1
  > The average rental is 2,000 ÷ 500 = 4 days. Property that customers use for an average of 7 days or less is not a rental activity, so its income and costs stay on page 1.
- As net rental real estate income from Form 8825
  > Form 8825 is for real estate, such as a floor of a building leased to a tenant. A canoe is not real estate, whatever the length of the rental.
- As other net rental income on Schedule K
  > This is where equipment goes when its rental is a rental activity, as with a lease for a year. An average of 4 days is too short for that.
- On page 1 for the short rentals and on Schedule K for the rest
  > The test uses one average for all of the year's rentals. The few that lasted three weeks raise the average a little, but they are not reported apart from the others.

A rental on the return is a rental activity as the passive activity regulations define it, and they leave out property that customers use for an average of 7 days or less. The average is the total days in the year's rental periods divided by the number of rentals: 2,000 ÷ 500 = 4 days. Polar's canoe rentals are therefore part of its trade or business, reported on page 1 with its sales and other costs, even though it provides no services with them. Services matter only when the average is more than 7 days and not more than 30.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01405">

Grizzly Partners has 2026 ordinary business income of \$140,000 before the following activities, each of which rents property to unrelated customers:

| Property | Average use by a customer | Personal services provided with it | Net income |
|---|---|---|---:|
| Snowmobiles | 3 days | None | \$20,000 |
| Festival stages | 21 days | Significant | 15,000 |
| Cargo trailers | 25 days | None | 12,000 |

What is Grizzly's ordinary business income after they are reported correctly?

- \$140,000
  > This treats all three as rental activities. The snowmobiles and the stages are outside that term, so their net income belongs on page 1.
- \$160,000
  > This applies only the 7-day test. Property used for an average of 30 days or less also stays on page 1 when the owner provides significant personal services with it, as Grizzly does with the stages.
- [o] \$175,000
  > \$140,000 + \$20,000 from the snowmobiles (7 days or less) + \$15,000 from the stages (30 days or less, with significant personal services).
- \$187,000
  > This adds the trailers too. An average of 25 days is within the 30-day limit, but that limit helps only when significant personal services come with the property.

Two kinds of short rental are not rental activities: property that customers use for an average of 7 days or less, and property used for an average of 30 days or less with significant personal services from the owner. The snowmobiles pass the first test and the stages the second, so ordinary business income is \$140,000 + \$20,000 + \$15,000 = \$175,000. The trailers pass neither, so their \$12,000 is other net rental income, separately stated on Schedule K, line 3.

```drawing
id: FIG-REG-01054
# Two of the three rentals belong on page 1
text: A timeline. 3 days: Snowmobiles, no services. 21 days: Stages, significant services. 25 days: Trailers, no services. A period: Page 1. A period: Page 1 only with significant services. A period: Rental.
timeline 0..38
- 3 3 days ;; Snowmobiles, // no services
- 21 w=380 21 days ;; Stages, // significant services
- 25 ^ w=300 25 days ;; Trailers, no services
- span green 0..7 Page 1
- span gray 7..30 Page 1 only with significant services
- span gray 30..38 Rental
```

</MultipleChoice>

### Sales of business property {/* #sales-of-business-property */}

A sale of business property is split on Form 4797, and the split decides what lands on page 1. Gain on equipment up to the depreciation taken is **§1245 recapture**, ordinary income that flows from Form 4797, Part II, to page 1 (line 4 of Form 1120-S, line 6 of Form 1065), as does gain or loss on business property held one year or less. Gain above the recapture, and gain or loss on business property held more than a year that has no recapture, is **§1231 gain or loss**. It goes from Form 4797, Part I, to Schedule K (line 9 of Form 1120-S, line 10 of Form 1065), because each owner nets it with his or her own §1231 items. So a loss on equipment held more than a year is a separately stated §1231 loss, not a page 1 deduction. (The sale of property on which a §179 deduction passed through to the owners is reported to them on the K-1 instead.)

Buildings placed in service after 1986 are depreciated straight-line, so their sale produces no §1250 recapture for a partnership or S corporation, and the whole gain is §1231 gain. Schedule K also reports the **unrecaptured §1250 gain**, the part of the gain up to the depreciation taken, which the owner taxes at no more than 25% if it ends up as long-term capital gain (line 8c of Form 1120-S, line 9c of Form 1065).

> **Example:** Panda Industries, an S corporation, sells two assets it has used for several years. A forklift that cost \$50,000, with \$35,000 of depreciation taken and no §179 deduction, sells for \$55,000. Its \$40,000 gain is \$35,000 of §1245 recapture on page 1, line 4, and \$5,000 of §1231 gain on Schedule K, line 9. A warehouse that cost \$300,000, with \$60,000 of straight-line depreciation taken, sells for \$330,000. Its whole \$90,000 gain is §1231 gain, and \$60,000 of it is unrecaptured §1250 gain on line 8c.

<MultipleChoice id="MCQ-REG-00811">

Grizzly Inc. has always been an S corporation. In 2026 it sells three assets it had used in its business for more than a year. It depreciated each under MACRS and claimed no Section 179 deduction on any of them.

| Asset | Cost | Depreciation taken | Sale price |
|---|---:|---:|---:|
| Machine | \$80,000 | \$50,000 | \$90,000 |
| Office building, depreciated straight-line | 400,000 | 50,000 | 420,000 |
| Delivery van | 40,000 | 30,000 | 6,000 |

What amount should Grizzly report on page 1, line 4, as net gain from Form 4797, Part II?

- \$46,000
  > This nets the van's \$4,000 loss against the recapture. The van was held more than a year and has no recapture, so its loss is a §1231 loss on Schedule K, line 9.
- [o] \$50,000
  > The machine's gain up to its \$50,000 of depreciation is §1245 recapture, which goes on page 1. Everything else is §1231 gain or loss, separately stated.
- \$60,000
  > This treats the machine's whole \$60,000 gain as recapture. Recapture is limited to the depreciation taken; the \$10,000 by which the price exceeds the cost is §1231 gain.
- \$100,000
  > This treats the building's depreciation as recapture too. Straight-line depreciation on a building creates no recapture for an S corporation, so the \$50,000 is only unrecaptured §1250 gain, reported on line 8c.

The machine's adjusted basis is \$30,000, so its gain is \$60,000: \$50,000 of §1245 recapture, which flows through Form 4797, Part II, to page 1, line 4, and \$10,000 of §1231 gain. The building's adjusted basis is \$350,000, and its \$70,000 gain is all §1231 gain, because straight-line depreciation creates no recapture. The van's adjusted basis is \$10,000, so it produces a \$4,000 §1231 loss. Page 1 gets only the \$50,000 of recapture. Schedule K, line 9, shows net §1231 gain of \$10,000 + \$70,000 - \$4,000 = \$76,000, and line 8c shows \$50,000 of unrecaptured §1250 gain.

```drawing
id: FIG-REG-01055
# Only the machine sends anything to page 1
text: A table. Machine, Gain or loss: $60,000; Page 1, line 4: $50,000; Schedule K, line 9: $10,000. Office building, Gain or loss: 70,000; Page 1, line 4: 0; Schedule K, line 9: 70,000. Delivery van, Gain or loss: (4,000); Page 1, line 4: 0; Schedule K, line 9: (4,000). Total, Gain or loss: $126,000; Page 1, line 4: $50,000; Schedule K, line 9: $76,000.
table Asset | Gain or loss | Page 1, // line 4 | Schedule K, // line 9
- Machine | $60,000 | $50,000 | $10,000
- Office building | 70,000 | 0 | 70,000
- Delivery van | (4,000) | 0 | (4,000)
- (total) Total | $126,000 | $50,000 | $76,000
[phone]
table Asset | Page 1 | Schedule K
- Machine | $50,000 | $10,000
- Building | 0 | 70,000
- Van | 0 | (4,000)
- (total) Total | $50,000 | $76,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00812">

Polar Partners sells an office building it has used in its business for eight years for \$650,000. The building cost \$600,000, and Polar has deducted \$120,000 of straight-line depreciation on it. All of Polar's partners are individuals. What amount should Polar report as unrecaptured Section 1250 gain on Schedule K, line 9c?

- \$0
  > This treats straight-line depreciation as leaving nothing to report. There is no §1250 recapture, but the gain up to the depreciation taken is unrecaptured §1250 gain, which the partners need for the 25% rate.
- \$50,000
  > This is the gain above the building's original cost. Unrecaptured §1250 gain is the part of the gain equal to the depreciation taken, which here is the larger part.
- [o] \$120,000
  > The \$170,000 gain exceeds the \$120,000 of depreciation taken, so \$120,000 of it is unrecaptured §1250 gain.
- \$170,000
  > This treats the whole gain as unrecaptured §1250 gain. Only the gain up to the depreciation taken is; the \$50,000 above the original cost is not.

The adjusted basis is \$600,000 - \$120,000 = \$480,000, so the gain is \$170,000. Because the building was depreciated straight-line, none of the gain is recaptured as ordinary income, and all \$170,000 is §1231 gain on Schedule K, line 10. The part equal to the depreciation taken, \$120,000, is also reported on line 9c as unrecaptured §1250 gain, so that each partner can apply the 25% maximum rate if his or her net §1231 gain turns out to be long-term capital gain. Ordinary business income is unaffected.

```drawing
id: FIG-REG-01056
# The part of the gain that came from depreciation
text: A bar. The gain, all of it Section 1231: $170,000: $120,000 (depreciation taken: also on line 9c) and $50,000 (price above cost).
stack max=170000 The gain, all of it Section 1231: $170,000
- green 120000 $120,000 ;; Depreciation taken: also on line 9c
- gray 50000 $50,000 ;; Price above cost
```

</MultipleChoice>

### Interest expense: business or investment {/* #interest-expense-business-or-investment */}

<Picture name="banker" />

Interest is classified by how the borrowed money was spent, not by what secures the loan. Under the interest tracing rules, interest on debt whose proceeds went into the business, for equipment, inventory, or payroll, is a business expense on page 1. Interest on debt whose proceeds bought investments, such as stocks or bonds held for investment, is **investment interest expense**. It is separately stated on Schedule K (line 12c of Form 1120-S, line 13c of Form 1065), because each owner may deduct investment interest only up to his or her own net investment income. A loan secured by the business's building can therefore produce investment interest, and a loan secured by its stock portfolio can produce business interest.

The software classifies interest by the account the preparer posted it to, so the reviewer traces each loan to the use of its proceeds, usually from the loan documents and the bank statements. Moving investment interest off page 1 increases ordinary business income but leaves Schedule K, line 18, and the Analysis of Net Income (Loss) unchanged, because both subtract it.

> **Example:** Kodiak Partners borrows \$300,000 against its warehouse. It spends \$200,000 on new equipment and \$100,000 on corporate bonds held as an investment. Of the year's \$18,000 of interest, two-thirds, or \$12,000, is business interest on page 1, and the other \$6,000 is investment interest expense on Schedule K, line 13c, even though the warehouse secures the whole loan.

<MultipleChoice id="MCQ-REG-00813">

Grizzly Inc., an S corporation, deducted \$24,000 of interest on page 1 of its draft 2026 Form 1120-S. The loan files show the following:

| Loan | Use of the proceeds | Interest |
|---|---|---:|
| Mortgage on its warehouse | Bought the warehouse | \$12,000 |
| Second mortgage on its warehouse | Bought corporate bonds held for investment | 4,000 |
| Margin loan secured by its stock portfolio | Bought more stock held for investment | 5,000 |
| Bank loan secured by its stock portfolio | Paid suppliers for inventory | 3,000 |

What amount of interest should Grizzly deduct on page 1?

- \$12,000
  > This also removes the interest on the bank loan secured by the stock portfolio. Its proceeds paid for inventory, so under the tracing rules its interest is business interest.
- [o] \$15,000
  > The warehouse mortgage and the loan that paid for inventory financed the business: \$12,000 + \$3,000.
- \$16,000
  > This classifies interest by what secures each loan, keeping both warehouse mortgages on page 1. The second mortgage bought investments, so its interest is investment interest expense.
- \$24,000
  > This leaves all of the interest on page 1. Interest on debt used to buy investments is separately stated, because each shareholder's deduction is limited by his or her net investment income.

Interest follows the use of the borrowed money. The warehouse mortgage (\$12,000) and the loan whose proceeds paid for inventory (\$3,000) financed the business, so \$15,000 stays on page 1. The second mortgage and the margin loan financed investments, so their \$9,000 of interest is investment interest expense on Schedule K, line 12c, which each shareholder deducts only up to his or her own net investment income. Ordinary business income rises by \$9,000, and line 18 does not change.

```drawing
id: FIG-REG-01057
# What the money bought decides, not what secures the loan
text: A bar. Interest deducted in the draft: $24,000: $12,000 (bought the warehouse), $3,000 (inventory), $4,000 (bonds) and $5,000 (stock). The last two go to Schedule K, line 12c, though a warehouse secures one of them.
stack max=24000 Interest deducted in the draft: $24,000
- green 12000 $12,000 ;; Bought the warehouse
- green 3000 $3,000 ;; Inventory
- (hatch) 4000 $4,000 ;; Bonds
- (hatch) 5000 $5,000 ;; Stock
small The last two go to Schedule K, line 12c, though a warehouse secures one of them.
```

</MultipleChoice>

### Twenty items on two returns {/* #twenty-items-on-two-returns */}

<Picture name="two-shops" />

Most items go to the same place on both forms, and only the line number changes. To see which ones do not, give an S corporation and a partnership the same year. Panda Tea Inc. is an S corporation, and Panda Tea Partners is a general partnership. Each is a tea shop that uses the accrual method and the calendar year. Clara runs the shop (the corporation made her its president), and she and Bruno each own half of it. In 2026, both shops had the twenty items below, in the same amounts. (Payroll taxes are left out.)

#### Sixteen that match {/* #sixteen-that-match */}

| Item | Form 1120-S | Form 1065 |
|---|---|---|
| 1. Sales of \$600,000, less \$220,000 for the tea sold | Page 1, line 3 | Page 1, line 3 |
| 2. Wages of the staff, \$150,000 | Page 1, line 8 | Page 1, line 9 |
| 3. Bonus depreciation on a new oven, \$30,000 | Page 1, line 14 | Page 1, line 16c |
| 4. Lunches with customers, \$2,000 | Page 1, line 20: \$1,000. Schedule K, line 16c: \$1,000 | Page 1, line 21: \$1,000. Schedule K, line 18c: \$1,000 |
| 5. Interest from the bank, \$900 | Schedule K, line 4 | Schedule K, line 5 |
| 6. Qualified dividends, \$1,500 | Schedule K, lines 5a and 5b | Schedule K, lines 6a and 6b |
| 7. Long-term gain on shares, \$4,000 | Schedule K, line 8a | Schedule K, line 9a |
| 8. §179 deduction for a van, \$25,000 | Schedule K, line 11 | Schedule K, line 12 |
| 9. Cash gift to a food bank, \$3,000 | Schedule K, line 12a | Schedule K, line 13a |
| 10. Interest on a city's bonds, \$700 | Schedule K, line 16a | Schedule K, line 18a |
| 11. Fine paid to the city, \$500 | Schedule K, line 16c | Schedule K, line 18c |
| 12. Game tickets for customers, \$800 | Schedule K, line 16c | Schedule K, line 18c |
| 13. Cash paid out to the owners, \$80,000 | Schedule K, line 16d | Schedule K, line 19a |
| 14. Loan interest, \$6,000: two-thirds of the loan remodeled the shop, and one-third bought shares | Page 1, line 13: \$4,000. Schedule K, line 12c: \$2,000 | Page 1, line 15: \$4,000. Schedule K, line 13c: \$2,000 |
| 15. A tea boiler, used for years, that cost \$20,000, with \$12,000 of depreciation taken, sold for \$23,000 | Page 1, line 4: \$12,000. Schedule K, line 9: \$3,000 | Page 1, line 6: \$12,000. Schedule K, line 10: \$3,000 |
| 16. Rent from the apartment upstairs, \$18,000, with \$6,000 of costs | Form 8825; Schedule K, line 2: \$12,000 | Form 8825; Schedule K, line 2: \$12,000 |

The items fall into four groups, and each has a reason:

- **Items 1 to 4 are the everyday business.** They come out the same whoever the owner is, so they go into one total.
- **Items 5 to 10 meet something on the owner's own return:** a rate (dividends and long-term gains), a limit (bank interest counts toward the net investment income that limits an owner's investment interest deduction, and the §179 deduction and gifts have limits of their own), or an exclusion (tax-exempt interest, which still raises the owner's basis). Bonus depreciation meets none of these, so if the van had been written off that way, the same \$25,000 would be on page 1.
- **Items 11 to 13 are deducted by nobody.** They are on Schedule K only because the money left the business, which lowers the owners' basis. If the lunches in item 4 had been free meals that the shop bought for its staff, eaten on its premises for its own convenience, the whole \$2,000 would have joined this group in 2026.
- **Items 14 to 16 depend on a fact:** what the loan bought, what the boiler sold for, and what is rented out for how long.

```drawing
id: FIG-REG-00261
# What waits for items 5 to 10 on the owner's return
text: Three groups. Dividends and the long-term gain meet a rate of their own. The Section 179 deduction, the gift, and the bank interest each count toward a limit. The interest on a city's bonds is not taxed, but it still raises basis.
slide: reg/13.4/own/3
buckets h=190
- ![shares] __A rate__
  - Dividends
  - Long-term gain
- ![donation-jar] __A limit__
  - Section 179
  - The gift
  - Bank interest
- ![statehouse] __No tax__
  - A city's bonds
  - It still raises basis
```

The boiler shows how much one fact can change. At \$23,000, its gain is split between the two places. Had it sold for \$5,000, there would be no recapture: the \$3,000 loss would be a §1231 loss on Schedule K, and nothing would go on page 1.

```drawing
id: FIG-REG-00262
# One boiler, two prices
text: Two bars for a boiler with an adjusted basis of $8,000. Sold for $23,000, it has a gain of $15,000: $12,000 of recapture on page 1 and a $3,000 Section 1231 gain on Schedule K. Sold for $5,000, it has a loss of $3,000, all of it on Schedule K.
slide: reg/13.4/loan/4
stack max=15000 Sold for $23,000: a gain of $15,000
- dark 12000 $12,000 ;; Page 1, as recapture
- green 3000 $3,000 ;; Schedule K
stack max=15000 Sold for $5,000: a loss of $3,000
- green 3000 $3,000 ;; Schedule K
```

<MultipleChoice id="MCQ-REG-01406">

Bear Co., an S corporation that sells kitchen tools, earned \$4,000 of interest in 2026 on its savings account. Its shareholders are individuals who pay tax on interest at the same rates as on ordinary business income. Which of the following explains why Bear states the interest separately on Schedule K?

- It is taxed at a lower rate than ordinary income on a shareholder's return
  > That is the reason for qualified dividends and long-term capital gains. Interest is taxed at ordinary rates.
- [o] It can raise the limit on a shareholder's investment interest deduction
  > Interest counts toward net investment income, and a shareholder may deduct investment interest only up to that amount, so each one has to see his or her share.
- It is excluded from income, although it raises a shareholder's stock basis
  > That is the reason for interest on state and local government bonds. Interest on a savings account is taxable.
- It is taxed to a shareholder only when the corporation distributes the cash
  > A shareholder reports a share of every income item for the year in which the S corporation earns it, whether or not any cash is distributed.

An item is separately stated when it can come out differently for different owners. For interest, the difference is not the rate but a limit: it is part of an owner's net investment income, which caps the deduction for investment interest expense. A shareholder who borrowed to buy investments may use a share of Bear's interest to deduct more of that expense, and one with no such debt has no use for it. If the \$4,000 were netted on page 1, nobody could tell.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01407">

In 2026, Panda Industries, an S corporation, sold a machine that it had used in its business for four years for \$31,000. The machine cost \$40,000, and Panda had taken \$24,000 of MACRS depreciation on it, with no Section 179 deduction. What amounts from the sale should Panda report in ordinary business income and as net Section 1231 gain (loss) on Schedule K, respectively?

- \$0; \$15,000
  > This treats the whole gain as Section 1231 gain. Gain on equipment is ordinary income up to the depreciation taken, and only gain above that is Section 1231 gain.
- [o] \$15,000; \$0
  > The gain is \$31,000 - \$16,000 of adjusted basis = \$15,000. It is less than the \$24,000 of depreciation taken, so all of it is recapture on page 1.
- \$24,000; \$0
  > This reports all of the depreciation taken as recapture. Recapture can never be more than the gain, which is \$15,000.
- \$24,000; (\$9,000)
  > This also reports the drop from the \$40,000 cost to the \$31,000 price as a loss. A sale has one gain or loss, measured from the adjusted basis, and this one is a gain.

The adjusted basis is \$40,000 - \$24,000 = \$16,000, so the gain is \$15,000. Section 1245 recapture is the smaller of the gain and the depreciation taken: \$15,000. It flows from Form 4797, Part II, to page 1, and nothing is left for Schedule K. The price decides the split. Above \$40,000, the excess over cost would be a separately stated Section 1231 gain. Below \$16,000, there would be no recapture, and the whole loss would be a separately stated Section 1231 loss.

```drawing
id: FIG-REG-01058
# Where the price falls decides the kind of gain or loss
text: A timeline. $16,000: Basis. $31,000: Panda's price. $40,000: Cost. A period: Section 1231 loss. A period: Recapture: ordinary income. A period: Section 1231 gain.
timeline 0..56
- 16 $16,000 ;; Basis
- 31 ^ __$31,000__ ;; Panda's price
- 40 $40,000 ;; Cost
- span gray 0..16 Section 1231 loss
- span green 16..40 Recapture: ordinary income
- span gray 40..56 Section 1231 gain
```

</MultipleChoice>

#### Four that differ {/* #four-that-differ */}

<Picture name="clara-bruno" />

The last four are about an owner who works in the business. An S corporation shareholder can be its employee, and a partner cannot be an employee of the partnership, so the same pay has two names. Two sections later in this chapter teach the rules behind the table: [Amounts owed to owners at year end](#amounts-owed-to-owners-at-year-end) for item 19, and [Partners' pay and self-employment earnings](#partners-pay-and-self-employment-earnings) for items 17 and 20.

| Item | Form 1120-S | Form 1065 |
|---|---|---|
| 17. Clara's pay for running the shop, \$60,000 | Wages: page 1, line 7, and a Form W-2 | Guaranteed payment: page 1, line 10, and Schedule K, line 4a |
| 18. Clara's health insurance, \$9,000 | Added to her W-2 wages: page 1, line 7 | Guaranteed payment: page 1, line 10, and Schedule K, line 4a |
| 19. Clara's year-end bonus, a fixed \$10,000, set in December 2026 and paid in January 2027 | Deducted in 2027, when she is paid | Guaranteed payment, deducted in 2026: page 1, line 10, and Schedule K, line 4a |
| 20. Net earnings from self-employment | None | Schedule K, line 14a |

```drawing
id: FIG-REG-00263
# Item 19: the same bonus, deducted in two different years
text: A timeline of 2026 and 2027. Each shop sets Clara's $10,000 bonus in December 2026 and pays it in January 2027. Panda Tea Partners deducts it in 2026, when it is accrued. Panda Tea Inc. deducts it in 2027, when Clara is paid.
slide: reg/13.4/late
timeline 0..12 pad=0
- year gray 0..6 2026
- year gray 6..12 2027
- 4.4 December 2026 ;; The bonus is set
- 7.6 January 2027 ;; Clara is paid
- span green row=1 0..6 Panda Tea Partners deducts it
- span gray row=1 6..12 Panda Tea Inc. deducts it
```

Two details of item 18 are easy to miss. The premiums never go with the staff's insurance on the line for employee benefit programs (line 18 of Form 1120-S, line 19 of Form 1065). And because Clara may be able to deduct them on her own return, each form tells her the amount: box 14 of her Form W-2 for the S corporation, and Schedule K, line 13e, with code M in box 13 of her K-1, for the [partnership](https://www.irs.gov/pub/irs-pdf/i1065.pdf).

For item 20, the [instructions to Form 1120-S](https://www.irs.gov/pub/irs-pdf/i1120s.pdf) say it directly: unlike most partnership income, a shareholder's share of the corporation's income is not self-employment income. Schedule K of Form 1120-S has no line for it.

<MultipleChoice id="MCQ-REG-01408">

Dana is the president of Bear Co., an S corporation, and owns 60% of its stock. In 2026, Bear paid the following:

| Item | Amount |
|---|---:|
| Dana's salary | \$90,000 |
| Health insurance premiums for Dana | 10,000 |
| Health insurance premiums for employees who own no stock | 36,000 |

What amounts should Bear deduct on page 1 of its 2026 Form 1120-S as compensation of officers and as employee benefit programs, respectively?

- \$90,000; \$36,000
  > This leaves Dana's premiums out of both lines, as if they were a distribution. Bear deducts them as part of Dana's compensation.
- \$90,000; \$46,000
  > This puts Dana's premiums with the staff's insurance. Premiums for a shareholder who owns more than 2% of the stock are included in that shareholder's wages instead.
- [o] \$100,000; \$36,000
  > The premiums for a more-than-2% shareholder are added to W-2 wages, so officer compensation is \$90,000 + \$10,000. Only the other employees' premiums are an employee benefit.
- \$100,000; \$46,000
  > This deducts Dana's \$10,000 twice, once as wages and once as an employee benefit.

An S corporation that pays health insurance premiums for an employee who owns more than 2% of its stock includes them in the shareholder's W-2 wages. Dana is an officer, so the \$10,000 joins the \$90,000 salary in compensation of officers, for \$100,000. Employee benefit programs has only the \$36,000 for employees who own no stock. A partnership would report the same premiums for a partner as a guaranteed payment. In both cases ordinary business income is unchanged by the choice of line, but the wrong line hides pay that the owner has to report.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01409">

Polar Inc., an S corporation, and Kodiak Partners, a general partnership, each report 2026 ordinary business income of \$120,000 after deducting \$50,000 for the services of an owner with a 50% interest. Polar paid Dana wages through its payroll, and Kodiak paid Ben a guaranteed payment. Neither business sold any property. What are Dana's and Ben's net earnings from self-employment from these businesses, respectively?

- \$0; \$60,000
  > This leaves out Ben's guaranteed payment. A guaranteed payment for services is self-employment income to the partner who receives it.
- [o] \$0; \$110,000
  > Dana is an employee, and a share of an S corporation's income is not self-employment income. Ben has a \$60,000 share of ordinary business income and the \$50,000 guaranteed payment.
- \$50,000; \$110,000
  > This treats Dana's wages as self-employment income. Social Security and Medicare taxes are withheld from wages, so they are not taxed again as self-employment income.
- \$60,000; \$110,000
  > This treats Dana's share of Polar's income like a general partner's. A shareholder's share of an S corporation's income is not self-employment income.

An owner who works in the business is treated differently on the two returns. A shareholder of an S corporation can be its employee, so Dana's \$50,000 is wages, and the \$60,000 share of ordinary business income is not self-employment income. A partner cannot be an employee of the partnership. Ben, a general partner, has net earnings from self-employment of 50% × \$120,000 + \$50,000 = \$110,000. Schedule K of Form 1065 has a line for this amount, and Schedule K of Form 1120-S has none.

```drawing
id: FIG-REG-01059
# The same work and the same share, on two returns
text: Bars to compare. Dana, a shareholder: $50,000 (wages) and $60,000 (half of the income). Ben, a general partner: $50,000 (guaranteed payment) and $60,000 (half of the income). Only Ben's amounts are net earnings from self-employment.
stack max=110000 Dana, a shareholder
- (hatch) 50000 $50,000 ;; Wages
- (hatch) 60000 $60,000 ;; Half of the income
stack max=110000 Ben, a general partner
- green 50000 $50,000 ;; Guaranteed payment
- green 60000 $60,000 ;; Half of the income
small Only Ben's amounts are net earnings from self-employment.
```

</MultipleChoice>

#### Page 1 of each shop {/* #page-1-of-each-shop */}

| Page 1 | Panda Tea Inc. | Panda Tea Partners |
|---|---:|---:|
| Sales, less the tea sold | \$380,000 | \$380,000 |
| Wages, depreciation, lunches, and business interest | (185,000) | (185,000) |
| Recapture on the tea boiler | 12,000 | 12,000 |
| Clara's pay and health insurance | (69,000) | (69,000) |
| Clara's year-end bonus | 0 | (10,000) |
| **Ordinary business income** | **\$138,000** | **\$128,000** |

<Picture name="january-check" />

Of the twenty items, only the bonus makes the two totals different, and only until 2027, when Panda Tea Inc. deducts it. Clara's pay and insurance have other names and other lines, but they lower page 1 by the same amount.

The larger difference is in what the owners pay self-employment tax on. For Panda Tea Partners, line 14a starts from page 1, leaves out the recapture, and adds the three guaranteed payments: \$128,000 - \$12,000 + \$79,000 = **\$195,000**. Clara's part is half of \$116,000, plus \$79,000, or \$137,000, and Bruno's is \$58,000. For Panda Tea Inc., there is nothing to compute. Clara's \$60,000 of pay has Social Security and Medicare taxes taken out, and neither owner's share of the \$138,000 is self-employment income.

<MultipleChoice id="MCQ-REG-01410">

Panda Industries, an S corporation, and Grizzly Partners, a general partnership, use the accrual method and the calendar year. In 2026, they had identical sales and other costs, and each paid \$70,000 to an owner for managing the business. In December 2026, each also set a fixed \$15,000 bonus for that owner, a cash-method individual, and paid it in January 2027. Panda's correct 2026 ordinary business income is \$160,000. What is Grizzly's?

- [o] \$145,000
  > The bonus is a guaranteed payment, which Grizzly deducts for 2026, when it accrues it. Panda deducts the bonus in 2027, so Grizzly's income is \$15,000 lower.
- \$160,000
  > This treats the bonus the same way on both returns. An S corporation waits until a cash-method shareholder is paid, and a partnership deducts a guaranteed payment when it accrues it.
- \$175,000
  > This reverses the two rules, as if Panda had deducted the bonus for 2026 and Grizzly had to wait.
- \$230,000
  > This adds back the \$70,000, as if a partner's pay were a draw. Pay for services that is set without regard to income is a guaranteed payment, deducted on page 1.

The \$70,000 has two names, wages for the shareholder and a guaranteed payment for the partner, but both businesses deduct it on page 1 for 2026. Only the bonus makes a difference. An S corporation cannot deduct an amount owed to a cash-method shareholder until the shareholder includes it in income, which is 2027. A guaranteed payment is an exception to that rule: Grizzly deducts it for 2026, and the partner reports it for the same year. So Grizzly's income is \$160,000 - \$15,000 = \$145,000. The difference reverses in 2027, when Panda takes its deduction.

</MultipleChoice>

#### How often each line is used {/* #how-often-each-line-is-used */}

For tax year 2023, the IRS estimates that S corporations filed about 5.4 million returns. About 96% of them had an amount for ordinary business income or loss, and about 54% had nondeductible expenses. Far fewer had the common separately stated items: about 22% passed through charitable contributions, 21% interest, 11% a §179 deduction, and 4% a net §1231 gain or loss. (The counts are in [Publication 5108](https://www.irs.gov/pub/irs-pdf/p5108.pdf). The percentages are ours.) So on more than half of the returns, somebody had to decide that an expense in the books was not deductible, which is a good reason to read the expense accounts one by one.

```drawing
id: FIG-REG-00264
# What S corporations put on their returns
text: Five columns, for every 100 S corporation returns for tax year 2023. About 96 had ordinary business income or loss, 54 had nondeductible expenses, 22 had charitable contributions, 21 had interest, and 11 had a Section 179 deduction.
slide: reg/13.4/nobody/4
columns h=300 lines=2
- (legend) green Out of 100 S corporation returns, 2023
- Page 1 // total | 96
- Not // deducted | 54
- Gifts | 22
- Interest | 21
- Section // 179 | 11
small Rounded, from IRS Publication 5108, estimates for tax year 2023
[phone]
table Out of 100 returns, 2023 | Had it
- Page 1 total | 96
- Not deducted | 54
- Gifts | 22
- Interest | 21
- Section 179 | 11
small Rounded, from IRS Publication 5108
```

## Other review points {/* #other-review-points */}

A few checks come up on almost every pass-through return, whatever the industry: whether each owner's share was allocated for the right part of the year, whether the equity schedules roll forward, whether the return needed its balance sheet schedules at all, and whether it was filed on time.

### Allocations when ownership changes {/* #allocations-when-ownership-changes */}

<Picture name="shareholders" />

An S corporation allocates every item **per share, per day**: each item for the year is spread evenly over the days of the year, and each day's amount over the shares outstanding that day. A shareholder who sells stock is treated as owning it on the day of the sale, and the buyer from the next day. If a shareholder's entire interest ends during the year, the corporation may instead elect, with the consent of the affected shareholders (the seller and the buyer), to close its books on the day of the sale and allocate to each period the income actually earned in it. A partnership whose partners' interests change during the year closes its books at the change unless the partners agree to prorate the year's items instead.

The software allocates by the percentages entered, so the reviewer checks them against the stock ledger or the partnership agreement and the date of every transfer. A K-1 that gives a buyer a full year's share of income earned before the purchase is a common error.

<MultipleChoice id="MCQ-REG-00814">

Grizzly Inc., a calendar-year S corporation, has 1,000 shares outstanding throughout 2026. Dana sold all 400 of her shares to Lee on April 30, so she is treated as holding them for 120 days of the 365-day year and Lee for 245. Grizzly's 2026 ordinary business income is \$365,000, with \$100,000 earned through April 30. It did not elect to close its books. What amount of ordinary business income should Dana's 2026 Schedule K-1 report?

- \$40,000
  > This allocates the \$100,000 actually earned through April 30, which is the result of electing to close the books. Grizzly made no election, so income is allocated per share, per day.
- [o] \$48,000
  > Income is \$365,000 ÷ 365 = \$1,000 a day, or \$1 per share per day. Dana's 400 shares for 120 days give \$1 × 400 × 120.
- \$98,000
  > This is Lee's share, for the 245 days after the sale. Dana is allocated income only for the days she held the shares, including the day of the sale.
- \$146,000
  > This is a full year's 40% share, which would go to someone who held 400 shares all year. Neither Dana nor Lee did.

Without an election to close the books, each item is allocated per share, per day. Grizzly's \$365,000 is \$1,000 a day, or \$1 per share per day across 1,000 shares. Dana held 400 shares for 120 days, including the day of the sale, so her K-1 reports \$48,000, and Lee's reports \$1 × 400 × 245 = \$98,000. Had Dana, Lee, and Grizzly elected to close the books on April 30, Dana would have been allocated 40% of the \$100,000 earned through that day.

```drawing
id: FIG-REG-01060
# The days divide what the 400 shares earned
text: A bar. Income of the 400 shares: $146,000: $48,000 (Dana, 120 days) and $98,000 (Lee, 245 days).
stack max=146000 Income of the 400 shares: $146,000
- green 48000 $48,000 ;; Dana, 120 days
- gray 98000 $98,000 ;; Lee, 245 days
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00815">

Kodiak Partners, a calendar-year partnership, has 2026 ordinary business income of \$365,000. Its books show that \$150,000 of that income was earned from January 1 through June 30 and \$215,000 after June 30. Ana, a 30% partner, sells her entire interest to Ben effective at the end of the day on June 30, 2026. The partners do not agree to prorate the year's items. What amount of ordinary business income should Ana's 2026 Schedule K-1 report?

- [o] \$45,000
  > With no agreement to prorate, Kodiak closes its books at the sale, and Ana is allocated 30% of the \$150,000 actually earned through June 30.
- \$54,300
  > This prorates the year's income by day: \$1,000 a day × 181 days × 30%. That is the S corporation's default method; a partnership prorates only if its partners agree to.
- \$64,500
  > This is Ben's share, 30% of the \$215,000 earned after June 30. Ana shares only in the income earned while she was a partner.
- \$109,500
  > This gives Ana a full year's 30% share. Her interest ended on June 30, so the income earned after that date is allocated to Ben.

When a partner's interest changes during the year, a partnership closes its books at the change unless the partners agree to prorate the year's items. Kodiak's partners did not agree, so Ana's K-1 reports 30% × \$150,000 = \$45,000, and Ben's reports 30% × \$215,000 = \$64,500. Had the partners agreed to prorate, Ana would have been allocated \$365,000 ÷ 365 × 181 days × 30% = \$54,300. Either way, the reviewer checks the K-1s against the date of the sale and the method the partners actually chose.

</MultipleChoice>

### Schedule M-2 and the accumulated adjustments account {/* #schedule-m-2-and-the-accumulated-adjustments-account */}

<Picture name="jar-plain" />

Schedule M-2 of Form 1120-S rolls forward the S corporation's **accumulated adjustments account (AAA)** and its other equity accounts. AAA starts the year at last year's ending balance. It increases by ordinary business income and separately stated income items, except tax-exempt income, which goes to the other adjustments account instead. It decreases by losses and deductions, including separately stated ones such as §179 expense and charitable contributions, and by nondeductible expenses other than those related to tax-exempt income. Distributions come last, and they can reduce AAA to zero but not below it. (In a year when losses and deductions exceed income, the distributions are taken into account before that net decrease.)

The schedule has a column for each kind of profit, because the cash that comes out of each is taxed in its own way:

| Column | What it holds | Cash from it |
|---|---|---|
| (a) Accumulated adjustments account | Income from S corporation years, which the shareholders have been taxed on | Tax free, up to stock basis |
| (b) Undistributed taxable income previously taxed | Profit from S corporation years before 1983, so it is almost always empty | Generally tax free |
| (c) Accumulated earnings and profits | Profit from C corporation years, which the shareholders have not been taxed on | A dividend |
| (d) Other adjustments account | Mostly tax-exempt income, less the expenses related to it | Tax free, up to stock basis |

Cash takes the columns in that order, from (a) to (d). In each column, lines 1 to 5 bring in the opening balance and the year's items, line 6 adds them up, line 7 takes off the distributions, and line 8 is the balance that opens the next year.

A reviewer ties the schedule to the rest of the return. Line 2 or line 4 is the ordinary income or loss on page 1, line 22. The other income and deductions come from Schedule K. Distributions from every column but (c) should equal Schedule K, line 16d, and they are on the shareholders' Schedules K-1. A dividend from column (c) goes on Schedule K, line 17c, instead, and the shareholders get it on Form 1099-DIV. The full rules, including why AAA matters for a corporation with earnings and profits from C corporation years, are in [S Corporation](./s-corporation.md#accumulated-adjustments-account-aaa).

<MultipleChoice id="MCQ-REG-00816">

Panda Industries has been an S corporation since it was formed. Its AAA was \$50,000 on January 1, 2026. Its 2026 Schedule K shows the following:

| Item | Amount |
|---|---:|
| Ordinary business income | \$40,000 |
| Net long-term capital gain | 10,000 |
| Tax-exempt interest | 6,000 |
| Nondeductible penalties | 4,000 |
| Section 179 deduction | 12,000 |
| Distributions | 70,000 |

What amount should Panda report as AAA at December 31, 2026, on Schedule M-2?

- [o] \$14,000
  > \$50,000 + \$40,000 + \$10,000 - \$4,000 - \$12,000 = \$84,000 before distributions, less the \$70,000 distributed.
- \$18,000
  > This leaves out the nondeductible penalties. Nondeductible expenses reduce AAA, just as deductions do.
- \$20,000
  > This adds the tax-exempt interest. Tax-exempt income increases stock basis and the other adjustments account, not AAA.
- \$26,000
  > This leaves out the §179 deduction. Separately stated deductions reduce AAA as well as ordinary deductions do.

AAA increases by all income items except tax-exempt income and decreases by all deductions, separately stated or not, and by nondeductible expenses. Before distributions, Panda's AAA is \$50,000 + \$40,000 + \$10,000 - \$4,000 - \$12,000 = \$84,000. The \$70,000 distribution, which does not exceed that amount, reduces it to \$14,000. The \$6,000 of tax-exempt interest goes to the other adjustments account.

```drawing
id: FIG-REG-01061
# Everything but the tax-exempt interest reaches AAA
text: A running total: January 1, $50,000; ordinary income, plus $40,000; capital gain, plus $10,000; penalties, minus $4,000; Section 179, minus $12,000; distributions, minus $70,000; dec. 31, $14,000.
bridge h=360 $
- (start) January 1 | 50000
- Ordinary // income | 40000
- Capital // gain | 10000
- Penalties | -4000
- Section // 179 | -12000
- Distributions | -70000
- (total) Dec. 31 | 14000
[phone]
table | Amount
- January 1 | $50,000
- Ordinary income | 40,000
- Capital gain | 10,000
- Penalties | (4,000)
- Section 179 | (12,000)
- Distributions | (70,000)
- (total) Dec. 31 | $14,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00817">

Grizzly Inc. has been an S corporation since it was formed. Its AAA was \$15,000 on January 1, 2026. Its 2026 Schedule K shows an ordinary business loss of \$40,000, interest income of \$5,000, tax-exempt interest of \$2,000, and distributions of \$25,000. What amount should Grizzly report as AAA at December 31, 2026, on Schedule M-2?

- (\$45,000)
  > This subtracts the whole \$25,000 of distributions, taking AAA below zero: \$15,000 + \$5,000 - \$40,000 - \$25,000. Distributions can reduce AAA to zero but not below it.
- [o] (\$35,000)
  > Because losses exceed income this year, the distributions come first and reduce AAA from \$15,000 to zero. The \$35,000 net decrease (\$40,000 - \$5,000) then takes AAA to (\$35,000).
- (\$20,000)
  > This applies the loss before the distributions: \$15,000 + \$5,000 - \$40,000, after which the distributions cannot reduce AAA further. In a year with a net decrease, distributions are taken into account first.
- \$0
  > This stops AAA at zero. Only distributions are limited that way; losses and deductions can make AAA negative.

In most years, AAA is adjusted for income and deductions before distributions. When losses and deductions exceed income, as here, the distributions are taken into account first. Grizzly's \$25,000 of distributions reduces AAA from \$15,000 to zero and no further; the other \$10,000 reduces the shareholders' stock basis but not AAA. The net decrease of \$40,000 - \$5,000 = \$35,000 then takes AAA to (\$35,000). The \$2,000 of tax-exempt interest goes to the other adjustments account, not AAA.

```drawing
id: FIG-REG-01062
# Distributions stop at zero, but losses do not
text: A running total: January 1, $15,000; distributions, as far as zero, minus $15,000; loss, less interest income, minus $35,000; dec. 31, $35,000. The other $10,000 of distributions reduces stock basis, not AAA.
bridge h=360 $
- (start) January 1 | 15000
- Distributions, // as far as zero | -15000
- Loss, less // interest income | -35000
- (total) Dec. 31 | -35000
small The other $10,000 of distributions reduces stock basis, not AAA.
[phone]
table | Amount
- January 1 | $15,000
- Distributions, as far as zero | (15,000)
- Loss, less interest income | (35,000)
- (total) Dec. 31 | ($35,000)
small The other $10,000 of distributions reduces stock basis, not AAA.
```

</MultipleChoice>

#### A good year and a bad year on Schedule M-2 {/* #a-good-year-and-a-bad-year-on-schedule-m-2 */}

<Picture name="boat" />

Polar Marine Inc., which builds small boats, was once a C corporation and is now an S corporation. Claire owns all of its stock and has plenty of stock basis. In 2026, it has \$85,000 of ordinary business income, \$3,000 of interest, \$4,000 of tax-exempt interest, an \$18,000 Section 179 deduction, \$5,000 of charitable contributions, and a \$2,000 fine, and it pays Claire \$60,000.

| Schedule M-2, 2026 | AAA | Accumulated E&P | Other adjustments |
|---|---:|---:|---:|
| 1. Balance, January 1 | \$36,000 | \$27,000 | \$2,000 |
| 2. Ordinary income | 85,000 | | |
| 3. Other additions | 3,000 | | 4,000 |
| 5. Other reductions | (25,000) | | |
| 6. Lines 1 to 5 together | 99,000 | 27,000 | 6,000 |
| 7. Distributions | (60,000) | 0 | 0 |
| 8. Balance, December 31 | \$39,000 | \$27,000 | \$6,000 |

Line 5 is the deduction, the gifts, and the fine: \$18,000 + \$5,000 + \$2,000 = \$25,000. AAA covers the whole \$60,000, so none of it is a dividend.

In 2027, the company has an ordinary loss of \$70,000 and \$4,000 of interest, and it pays Claire \$50,000. Before the cash, the year takes away more than it adds, and that changes the order:

- **The net negative adjustment** is \$70,000 - \$4,000 = \$66,000. It waits until after the cash.
- **The cash** takes AAA from \$39,000 to zero. The other \$11,000 comes from accumulated E&P, so it is a **dividend**, and E&P falls to \$16,000.
- **The net loss** then takes AAA to **(\$66,000)**.

On the form, the loss is above the distributions, so line 6 shows AAA of \$39,000 + \$4,000 - \$70,000 = (\$27,000), and line 7 still takes off \$39,000. That looks wrong, and it is right. The \$39,000 is on Schedule K, line 16d, and the \$11,000 on line 17c and Claire's Form 1099-DIV.

Two mistakes in a draft are worth looking for here. Taking all \$50,000 out of AAA leaves it at (\$77,000) and misses the dividend. Taking the loss first leaves AAA at (\$27,000), with nothing to pay out, so the dividend comes to \$27,000, all of the E&P.

A negative AAA also matters in the years after it. Say that the company earns \$50,000 in 2028. AAA is then still at (\$16,000), so if Claire takes out \$10,000 that year, all of it is a dividend. New profit has to fill the hole before any more cash can come out of AAA:

```drawing
id: FIG-REG-01419
# The profit has to fill the hole first
text: A running total of Polar Marine's AAA. It ends 2027 at negative $66,000. Income of $50,000 in 2028 and $30,000 in 2029 brings it to $14,000 at the end of 2029.
slide: reg/13.11/later/2
bridge h=380 $ min=-66000
- (start) AAA at the // end of 2027 | -66000
- Income // in 2028 | 50000
- Income // in 2029 | 30000
- (total) AAA at the // end of 2029 | 14000
```

An S corporation with no accumulated E&P does not need AAA to work out the tax on its distributions, since there is no dividend to find. The [instructions to the form](https://www.irs.gov/instructions/i1120s) still recommend that every S corporation keep the account, because it may matter after a merger with a company that has E&P.

Owners look at a running total like this one when the S years are about to end. Before Duluth Holdings, which sells work clothes, sold stock to the public in November 2015, [it planned](https://www.sec.gov/Archives/edgar/data/1649744/000119312515371181/d70652ds1a.htm) one last distribution to its S corporation shareholders. It estimated the payment at \$51.1 million, "equal to 100% of our cumulative undistributed taxable income."

### Partners' capital accounts {/* #partners-capital-accounts */}

Each partner's Schedule K-1, item L, reports the partner's capital account on the **tax basis**: beginning capital, plus cash and the adjusted basis of property contributed (less any liabilities the partnership assumed with it), plus the partner's share of the year's income, including tax-exempt income, minus the partner's share of losses and deductions, including nondeductible expenses, minus cash distributed and the partnership's basis in any property distributed. Fair market values do not enter it.

Tax capital is not outside basis. Outside basis also includes the partner's share of partnership liabilities, so for most partners the two differ by about that share. That is also why a partner's tax capital account can be negative while outside basis, which never goes below zero, is positive: deductions financed with partnership debt reduce capital, but the debt keeps adding to basis.

Two other amounts are easy to misplace. A **guaranteed payment** is pay, not a share of the profit, so it never enters item L: the partnership deducts it before it splits the profit, and paying it is not a distribution. And a partner who buys an interest from another partner takes over the seller's tax capital account as it stands, while the buyer's outside basis starts with the price paid, so the two can differ by more than a share of the debt.

**Example.** Three Paws Bakery is a general partnership owned by Ben (50%), Maya (40%), and Leo (10%). In 2026, Ben contributes an oven worth \$22,000, with an adjusted basis of \$15,000 and no loan on it. He also receives \$20,000 of cash and a van worth \$14,000, in which the bakery's basis is \$9,000. Maya receives \$55,000 of cash, much of it borrowed, and Leo \$4,000. The bakery's income and deductions for the year net to \$60,000, after a \$20,000 guaranteed payment to Maya for running the kitchen.

| Tax capital, 2026 | Ben | Maya | Leo | Total |
|---|---:|---:|---:|---:|
| January 1 | \$24,000 | \$6,000 | \$8,000 | \$38,000 |
| Oven, at its basis | 15,000 | 0 | 0 | 15,000 |
| Share of the year | 30,000 | 24,000 | 6,000 | 60,000 |
| Distributions | (29,000) | (55,000) | (4,000) | (88,000) |
| December 31 | \$40,000 | (\$25,000) | \$10,000 | \$25,000 |

- **Ben's distributions** count the van at its basis: \$20,000 + \$9,000 = \$29,000.
- **Maya's account** is below zero, and nothing is wrong. The bakery owes a bank \$120,000, so her outside basis is 40% × \$120,000 - \$25,000 = **\$23,000**. Ben's is 50% × \$120,000 + \$40,000 = **\$100,000**.
- **The total** has to equal the ending balance on Schedule M-2, which follows the capital of the whole partnership.

When tax software flags an account like Maya's, the reviewer does not raise it to zero or add the loan to it. The reviewer leaves it alone and notes the debt that explains it.

```drawing
id: FIG-REG-01409
# The loan counts in only one of Ben's numbers
text: Ben's tax capital account is $40,000. His outside basis is $100,000: the same $40,000, and his 50% share of the bakery's $120,000 bank loan, $60,000.
slide: reg/12.10/basis/2
stack max=100000 Ben's tax capital account: $40,000
- gray 40000 $40,000 ;; What he put in, earned, and took out
stack max=100000 Ben's outside basis: $100,000
- gray 40000 $40,000 ;; The same amount
- green 60000 $60,000 ;; His 50% of the loan
```

<MultipleChoice id="MCQ-REG-00818">

Jordan's tax capital account in Kodiak Partners was \$50,000 on January 1, 2026. During 2026, he contributed equipment with an adjusted basis of \$20,000, a fair market value of \$32,000, and no liability. His Schedule K-1 shows \$30,000 of ordinary business income, \$2,000 of tax-exempt interest, \$1,000 of nondeductible expenses, and \$25,000 of cash distributions. His share of partnership liabilities rose from \$40,000 to \$55,000. What ending capital account should his K-1 report in item L?

- \$74,000
  > This leaves out the tax-exempt interest. Tax capital includes every income item, taxable or not, just as outside basis does.
- [o] \$76,000
  > \$50,000 + \$20,000 basis of the equipment + \$30,000 + \$2,000 - \$1,000 - \$25,000.
- \$88,000
  > This records the equipment at its \$32,000 fair market value, as a book capital account would. The tax basis method uses the equipment's \$20,000 adjusted basis.
- \$91,000
  > This adds the \$15,000 increase in Jordan's share of liabilities. Liabilities are part of outside basis but not of the tax capital account.

The tax capital account starts at \$50,000, increases by the \$20,000 adjusted basis of the equipment and by Jordan's \$32,000 share of income (\$30,000 taxable and \$2,000 tax-exempt), and decreases by his \$1,000 of nondeductible expenses and the \$25,000 distributed: \$76,000. The increase in his liability share raises his outside basis but leaves tax capital alone. The difference between the two, Jordan's share of liabilities, is what a reviewer expects to see.

```drawing
id: FIG-REG-01063
# The equipment goes in at Jordan's basis
text: A running total: January 1, $50,000; equipment, at basis, plus $20,000; income, plus $30,000; tax-exempt interest, plus $2,000; costs not deducted, minus $1,000; cash, minus $25,000; dec. 31, $76,000. More debt raises his outside basis, and leaves this account alone.
bridge h=360 $
- (start) January 1 | 50000
- Equipment, // at basis | 20000
- Income | 30000
- Tax-exempt // interest | 2000
- Costs not // deducted | -1000
- Cash | -25000
- (total) Dec. 31 | 76000
small More debt raises his outside basis, and leaves this account alone.
[phone]
table | Amount
- January 1 | $50,000
- Equipment, at basis | 20,000
- Income | 30,000
- Tax-exempt interest | 2,000
- Costs not deducted | (1,000)
- Cash | (25,000)
- (total) Dec. 31 | $76,000
small More debt raises his outside basis, and leaves this account alone.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00819">

On December 31, 2026, Sarah's Schedule K-1 from Grizzly Partners reports a tax capital account of negative \$30,000, and her own records show an outside basis of \$45,000. She has not bought or inherited any part of her interest. Which of the following most likely explains the difference?

- Her share of tax-exempt income, which only basis includes
  > Tax-exempt income increases both outside basis and the tax capital account, so it does not explain a difference between them.
- Distributions to her, which reduce only her capital account
  > Distributions reduce outside basis as well as the capital account, so they do not explain a difference between them.
- Property she contributed, which capital records at fair value
  > The tax capital account records contributed property at its adjusted basis, the same amount that enters outside basis.
- [o] Her share of partnership debt, which only basis includes
  > Outside basis includes Sarah's share of partnership liabilities, and the tax capital account does not. A \$75,000 share would explain the whole difference.

Outside basis and the tax capital account move together for contributions, income, deductions, and distributions. The main item in one but not the other is the partner's share of partnership liabilities, which adds to outside basis only. Sarah's figures differ by \$45,000 - (-\$30,000) = \$75,000, consistent with a \$75,000 share of the partnership's debt. A negative capital account is not an error; it usually means deductions or distributions were financed with partnership borrowing.

</MultipleChoice>

### Small returns, due dates, and late filing {/* #small-returns-due-dates-and-late-filing */}

<Picture name="tax-return" />

Form 1120-S and Form 1065 are due on the 15th day of the 3rd month after the tax year ends, March 15 for a calendar year, and Form 7004 extends the due date by six months. Some returns can skip the balance sheet schedules. An S corporation whose total receipts for the year and total assets at year end are both under \$250,000 need not complete Schedules L and M-1. A partnership may skip Schedules L, M-1, and M-2, and item L of the K-1s, only if it meets all four conditions in Schedule B: total receipts under \$250,000, total assets at year end under \$1 million, Schedules K-1 filed and furnished to the partners on time, and no requirement to file Schedule M-3.

A partnership or S corporation that files late, or files a return missing required information, owes a penalty for each month or part of a month the failure continues, up to 12 months, multiplied by the number of persons who were partners or shareholders at any time during the year. The base amount (\$195 per person per month in the statute) is indexed for inflation: \$260 per owner per month for a return due in 2027 (a 2026 return) and \$265 per owner per month for a return due in 2028 (a 2027 return). The exam gives you the amount. The penalty applies even though the entity owes no income tax, and only reasonable cause excuses it.

<MultipleChoice id="MCQ-REG-00820">

Bear Co., an S corporation, and Polar Partners, a partnership, each have 2026 total receipts of \$220,000 and total assets of \$600,000 at year end. Polar will file its return and furnish its K-1s on time, and neither entity is required to file Schedule M-3. Must Bear and Polar complete Schedule L on their 2026 returns, respectively?

- Not required; not required
  > This applies the partnership's \$1 million asset test to Bear. An S corporation may skip Schedule L only if its total assets, as well as its receipts, are under \$250,000.
- Not required; required
  > This reverses the two tests. The S corporation test uses \$250,000 for assets, and the partnership test uses \$1 million.
- [o] Required; not required
  > Bear's \$600,000 of assets is \$250,000 or more, so it completes Schedule L. Polar meets all four partnership conditions, including assets under \$1 million.
- Required; required
  > This applies the \$250,000 asset test to Polar. A partnership's asset limit is \$1 million, so with timely K-1s and no Schedule M-3, Polar may skip Schedule L.

The two forms use different tests. An S corporation skips Schedules L and M-1 only when both total receipts and year-end total assets are under \$250,000; Bear's assets are \$600,000, so it must complete them. A partnership skips Schedules L, M-1, and M-2 when its receipts are under \$250,000, its year-end assets are under \$1 million, its K-1s are timely, and it does not file Schedule M-3. Polar meets all four, so Schedule L is optional for it.

```drawing
id: FIG-REG-01064
# The same assets are over one limit and under the other
text: A timeline. $250,000: Bear's limit. $600,000: Assets of each. $1 million: Polar's limit. A period: Bear may skip it. A period: Polar may skip Schedule L.
timeline 0..1100
- 250 w=300 $250,000 ;; Bear's limit
- 600 ^ w=400 __$600,000__ ;; Assets of each
- 1000 w=340 $1 million ;; Polar's limit
- span gray row=1 0..250 Bear may skip it
- span green row=2 0..1000 Polar may skip Schedule L
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00821">

Grizzly Partners, a calendar-year partnership, had four partners on January 1, 2026, and admitted a fifth partner on July 1, 2026. It requested no extension and filed its complete 2026 Form 1065 on May 20, 2027, with no reasonable cause for the delay. Assume the late filing penalty is \$250 for each partner for each month or part of a month. What is Grizzly's penalty, if any?

- \$0
  > The partnership owes no income tax, but the late filing penalty does not depend on tax due. It is a fixed amount for each partner for each month.
- \$2,500
  > This counts only full months late. The penalty applies to each month or part of a month, so the five days after May 15 count as a third month.
- \$3,000
  > This counts only the four partners at the start of the year. The penalty counts everyone who was a partner at any time during the year, which is five.
- [o] \$3,750
  > The return was due March 15, 2027, and was late for two full months and part of a third. Five partners × 3 months × \$250 = \$3,750.

A Form 1065 for a calendar year is due March 15. Filed on May 20 with no extension, Grizzly's return was late from March 16 to May 20: two full months and part of a third, which counts as a month. Everyone who was a partner at any time during 2026 counts, so the penalty is 5 × 3 × \$250 = \$3,750. A six-month extension on Form 7004, filed by March 15, would have avoided it.

```drawing
id: FIG-REG-01065
# Five days of a third month count as a month
text: A timeline. March 15: Due. April 15. May 15. May 20: Filed. A period: Month 1. A period: Month 2. A period: Month 3. 5 partners × 3 months × $250 = $3,750.
timeline 0..3
- 0 w=300 March 15 ;; Due
- 1 w=260 April 15
- 2 w=260 May 15
- 2.17 ^ w=300 May 20 ;; Filed
- span green 0..1 Month 1
- span green 1..2 Month 2
- span green 2..3 Month 3
small 5 partners × 3 months × $250 = $3,750
```

</MultipleChoice>

### Amounts owed to owners at year end {/* #amounts-owed-to-owners-at-year-end */}

<Picture name="calendar" />

An accrual-method business normally deducts an expense in the year it is incurred, even when it pays after year end. Amounts owed to the owners are an exception. Under the related-party matching rule, an accrual-method payer cannot deduct an amount owed to a related person who uses the cash method until the day the payee includes it in income, which for a cash-method individual is the day it is paid. For most C corporations, a shareholder is related only if he or she owns more than 50% of the stock. For an S corporation or a partnership, every shareholder or partner is treated as related, however small the interest. So a bonus, interest, or rent that an S corporation or partnership accrues to an owner at year end and pays the next year is deducted the next year.

Two kinds of payment follow different rules. Guaranteed payments to partners are excepted: the partnership deducts them in the year it accrues them, and the partner reports them for that same year. And a bonus to an employee who owns no interest is deductible when accrued only if it is paid within 2½ months after year end; paid later, it is deferred compensation, deductible when paid. A reviewer therefore compares the year-end accrued liabilities with the list of owners.

> **Example:** Bear Co., an accrual-method, calendar-year S corporation, accrues year-end bonuses of \$10,000 to Jamie, who owns 3% of its stock, and \$10,000 to a warehouse supervisor who owns none. Both are paid on February 15, 2027. Bear deducts the supervisor's bonus in 2026 and Jamie's in 2027, the year Jamie includes it in income.

**Example.** On December 31, 2026, Three Paws Bakery, an accrual-method, calendar-year partnership, owes five bills for 2026, and its draft Form 1065 deducts all \$41,000 of them. Everyone it owes uses the cash method.

| Owed on December 31, 2026 | Paid in 2027 | Deducted in |
|---|---|---|
| \$9,000 of rent to Leo, a 10% partner | January 15 | 2027 |
| \$2,000 of interest to Ben, a 50% partner | January 15 | 2027 |
| \$20,000 guaranteed payment to Maya, a 40% partner | January 15 | 2026 |
| \$7,000 bonus to a baker who is not an owner | February 10 | 2026 |
| \$3,000 bonus to a cashier who is not an owner | April 20 | 2027 |

- **Deducted for 2026:** \$20,000 + \$7,000 = **\$27,000**, so the draft's deductions are \$14,000 too high.
- **The correction** raises ordinary business income by \$14,000, and each partner's K-1 by a share of it. Ben's share of income and his tax capital account both rise by \$7,000.
- **Schedule M-1** explains the difference from the books, which still show all five as expenses of 2026. It adds back \$14,000 for 2026, and subtracts \$14,000 for 2027, when those three bills are paid and deducted.

<MultipleChoice id="MCQ-REG-00822">

Panda Industries, an accrual-method, calendar-year S corporation, accrued the following at December 31, 2026. Every payee uses the cash method.

| Accrued item | Paid | Amount |
|---|---|---:|
| Year-end bonus to Lin, who owns 5% of the stock | February 10, 2027 | \$15,000 |
| Year-end bonus to an employee who owns no stock | February 10, 2027 | 8,000 |
| Interest on a loan from Ana, who owns 60% of the stock | January 5, 2027 | 4,000 |
| Year-end bonus to the sales manager, who owns no stock | April 30, 2027 | 6,000 |

What amount of these accruals may Panda deduct for 2026?

- [o] \$8,000
  > Only the bonus to the employee who owns no stock and was paid within 2½ months after year end is deductible when accrued.
- \$14,000
  > This also deducts the sales manager's bonus. It was paid more than 2½ months after year end, so it is deferred compensation, deductible in 2027 when paid.
- \$23,000
  > This applies the more-than-50% test that defines a related shareholder for most C corporations, so it deducts Lin's bonus. For an S corporation, every shareholder is related, however small the interest.
- \$27,000
  > This deducts the amounts owed to Lin and Ana as well as the employee's bonus, ignoring the related party rule. Amounts owed to shareholders are deductible only when the shareholders include them in income.

Panda's shareholders are related persons under the pass-through matching rules, whatever their percentage, and they use the cash method, so the bonus to Lin and the interest to Ana are deductible in 2027, when they are paid and included in income. The bonus to the employee who owns no stock, paid February 10, is within 2½ months after year end, so the \$8,000 is deductible for 2026. The sales manager's bonus, paid April 30, is deferred compensation, deductible in 2027.

```drawing
id: FIG-REG-01066
# Two tests before an accrual is deducted
text: Questions in order. Is the payee a shareholder? If yes: Lin, Ana: wait until 2027. Was it paid by March 15, 2027? If no: Sales manager: 2027. At the end: Deducted for 2026: $8,000.
fork
- Is the payee a shareholder? | Yes > Lin, Ana: wait until 2027
- Was it paid by March 15, 2027? | No > Sales manager: 2027
- (end) Deducted for 2026: $8,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00823">

Kodiak Partners, an accrual-method, calendar-year partnership, accrued the following at December 31, 2026, and paid each item in January 2027. All of its partners are individuals who use the cash method.

| Accrued item | Amount |
|---|---:|
| Guaranteed payment to Jordan for managing the business | \$30,000 |
| Interest on a loan from Sarah, who has a 60% interest | 5,000 |
| Rent on a storage building owned by Ben, who has a 5% interest | 12,000 |

What amount of these accruals may Kodiak deduct for 2026?

- \$0
  > This applies the related party rule to the guaranteed payment too. Guaranteed payments are excepted: Kodiak deducts the payment when accrued, and Jordan reports it for the same year.
- [o] \$30,000
  > The guaranteed payment is deductible when accrued. The interest and the rent are owed to partners who use the cash method, so they are deductible in 2027, when paid.
- \$42,000
  > This deducts Ben's rent because he owns only 5%, applying a more-than-50% test. For a partnership, every partner is related for this rule, however small the interest.
- \$47,000
  > This deducts every accrual, ignoring the related party rule. Interest and rent owed to partners are deductible only when the partners include them in income.

For a partnership, every partner is treated as related, so interest, rent, and other amounts accrued to a cash-method partner are deductible when paid. Kodiak deducts Sarah's interest and Ben's rent in 2027. Guaranteed payments are the exception: the partnership deducts the \$30,000 for 2026, and Jordan includes it in income for 2026 as well, even though it is paid in January.

</MultipleChoice>

### Partners' pay and self-employment earnings {/* #partners-pay-and-self-employment-earnings */}

<Picture name="pay-stubs" />

A partner cannot be an employee of his or her own partnership, so a partnership never pays a partner wages. A payment to a partner for services that is set without regard to the partnership's income is a guaranteed payment, and the partner pays self-employment tax on it instead of having FICA withheld. A partner who shows up on the payroll with a Form W-2 is therefore an error. The reviewer moves the payment from salaries and wages (line 9, which is for amounts paid to anyone other than partners) to guaranteed payments (line 10), reports it on Schedule K, line 4a, and on that partner's K-1 alone, and adds it to the partner's net earnings from self-employment. Ordinary business income does not change, because both lines are deductions, but the client should stop running the partner through payroll.

Schedule K, line 14a, then follows the self-employment rules. A general partner's net earnings from self-employment are his or her share of ordinary business income plus guaranteed payments for services. Any gain from Form 4797, Part II, that is included in ordinary business income, such as §1245 recapture, is subtracted first, because gain on the sale of business property other than inventory is not self-employment income. (A limited partner reports only guaranteed payments for services.)

> **Example:** Kodiak Partners reports ordinary business income of \$150,000, which includes \$10,000 of §1245 recapture, after deducting \$40,000 it paid Ben, a 50% general partner, through its payroll. The reviewer moves the \$40,000 to line 10 and Schedule K, line 4a. Ordinary business income stays \$150,000, and Ben's net earnings from self-employment are 50% × (\$150,000 - \$10,000) + \$40,000 = \$110,000.

<MultipleChoice id="MCQ-REG-00824">

Jordan is a general partner with a 20% share of every item in Grizzly Partners, which paid him \$50,000 for services through payroll and issued him a Form W-2. Grizzly's draft 2026 Form 1065 deducts the \$50,000 as wages on line 9 and reports \$300,000 of ordinary business income after that deduction, \$4,000 of interest income, and a \$10,000 net Section 1231 gain. After the reviewer corrects the return, what amount should Jordan's Schedule K-1 report as net earnings from self-employment?

- \$60,000
  > This is Jordan's share of ordinary business income alone, treating the \$50,000 as wages. A partner cannot be an employee, so the payment is a guaranteed payment and is self-employment income.
- \$70,000
  > This treats the \$50,000 as a draw: it adds the payment back to ordinary business income and takes 20% of \$350,000. Pay for services set without regard to income is a deductible guaranteed payment.
- [o] \$110,000
  > The payment becomes a guaranteed payment for services, deducted on line 10 and reported to Jordan alone: 20% × \$300,000 + \$50,000.
- \$120,000
  > This removes the deduction from page 1 and also reports the \$50,000 as a guaranteed payment, counting it twice: 20% × \$350,000 + \$50,000.

The \$50,000 moves from line 9 to line 10 as a guaranteed payment and goes on Schedule K, line 4a, and Jordan's K-1. Both lines are deductions, so ordinary business income stays \$300,000. Jordan's net earnings from self-employment are his share of ordinary business income plus his guaranteed payment for services: 20% × \$300,000 + \$50,000 = \$110,000. The interest and the §1231 gain are left out.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00825">

Polar Partners' 2026 Form 1065 reports ordinary business income of \$240,000, which includes \$40,000 of Section 1245 recapture from Form 4797, Part II, and is after a \$30,000 guaranteed payment to Sarah for services. It also reports \$6,000 of interest income and a \$20,000 net Section 1231 gain. Sarah is a general partner with a 50% share of every item except the guaranteed payment. What amount should her Schedule K-1 report as net earnings from self-employment?

- \$100,000
  > This leaves out the guaranteed payment. A guaranteed payment for services is self-employment income to the partner who receives it.
- \$115,000
  > This splits the guaranteed payment by profit shares, 50% × (\$200,000 + \$30,000). The guaranteed payment belongs entirely to Sarah.
- [o] \$130,000
  > 50% × (\$240,000 - \$40,000 of recapture) + \$30,000. Gain on the sale of business property, recapture included, is not self-employment income.
- \$150,000
  > This leaves the recapture in, 50% × \$240,000 + \$30,000. Gain from Form 4797 is taken out of ordinary business income before computing self-employment earnings.

A general partner's net earnings from self-employment are his or her share of ordinary business income plus guaranteed payments for services. Gain on the sale of property other than inventory is excluded from self-employment income, so the \$40,000 of recapture that flowed into ordinary business income comes out first: 50% × (\$240,000 - \$40,000) + \$30,000 = \$130,000. The interest and the §1231 gain are not self-employment income either.

```drawing
id: FIG-REG-01067
# The recapture comes out before Sarah's half
text: Bars to compare. Ordinary business income: $240,000: $40,000 (recapture), $100,000 (Sarah's half of the rest) and $100,000 (the other half). Sarah's self-employment earnings: $130,000: $100,000 (her half) and $30,000 (her pay).
stack max=240000 Ordinary business income: $240,000
- (hatch) 40000 $40,000 ;; Recapture
- green 100000 $100,000 ;; Sarah's half of the rest
- gray 100000 $100,000 ;; The other half
stack max=240000 Sarah's self-employment earnings: $130,000
- green 100000 $100,000 ;; Her half
- green 30000 $30,000 ;; Her pay
```

</MultipleChoice>

### Section 199A information for the owners {/* #section-199a-information-for-the-owners */}

<Picture name="gerald-mail" />

An S corporation or partnership does not take the qualified business income (QBI) deduction; its owners do, on their own returns. The entity's job is to give each owner what the computation needs, on a statement attached to the K-1: the owner's share of QBI items, W-2 wages, and the unadjusted basis of qualified property, and whether the business is a specified service trade or business. If the entity leaves these out, the owner's share of positive QBI, W-2 wages, and the basis of qualified property is presumed to be zero, so a reviewer checks that the statement is there and ties to the return.

QBI is not the same as ordinary business income. It takes in separately stated items that come from the business, such as the §179 deduction, which reduces it. It leaves out investment items, such as interest on the business's bank accounts, dividends, and capital gains, and it leaves out what an owner is paid for working: an S corporation shareholder's reasonable compensation and a partner's guaranteed payments are not QBI to the owner who receives them, although the entity's deduction for them still reduces QBI.

<Picture name="w2" />

W-2 wages follow the payroll. An S corporation's W-2 wages include the wages it pays its shareholder-employees, because they are employees. A partnership's exclude guaranteed payments, because partners are not employees.

> **Example:** Kodiak Partners reports \$200,000 of ordinary business income after deducting \$150,000 of employee wages and a \$50,000 guaranteed payment to Jordan. It also reports \$3,000 of bank interest and a \$20,000 §179 deduction. Its QBI is \$200,000 - \$20,000 = \$180,000, and its W-2 wages are \$150,000. Jordan's guaranteed payment is neither.

<MultipleChoice id="MCQ-REG-00826">

Bear Co., an S corporation whose two shareholders both work in its business, reports the following on its corrected 2026 Form 1120-S:

| Item | Amount |
|---|---:|
| Ordinary business income, after deducting \$100,000 of officer compensation paid to the shareholders | \$250,000 |
| Section 179 deduction | 30,000 |
| Interest on bank deposits | 4,000 |
| Net long-term capital gain on investment stock | 10,000 |
| Tax-exempt interest | 2,000 |

Assuming each shareholder can deduct his or her full share of the Section 179 deduction, what is the total qualified business income from Bear's business?

- [o] \$220,000
  > Ordinary business income less the §179 deduction, \$250,000 - \$30,000. The interest, the capital gain, and the tax-exempt interest are not QBI.
- \$224,000
  > This adds the interest on bank deposits. Interest on a business's working capital is investment income, not QBI.
- \$250,000
  > This ignores the §179 deduction. It is separately stated, but it is a deduction of the business, so it reduces QBI.
- \$320,000
  > This adds back the officer compensation. Reasonable compensation is not QBI to the shareholders who receive it, and Bear's deduction for it reduces QBI.

QBI starts with ordinary business income, which already reflects the deduction for officer compensation, and takes in the separately stated items that belong to the business: \$250,000 - \$30,000 of §179 expense = \$220,000. Bank interest, capital gains, and tax-exempt interest are investment or excluded items, not QBI, and the shareholders' wages are compensation, not QBI. Bear's statements report these items to each shareholder, who computes the deduction.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00827">

In 2026, Kodiak Partners and Grizzly Inc., an S corporation, each paid \$300,000 of wages through payroll to employees who own no part of the business. Kodiak also paid Jordan, a partner, an \$80,000 guaranteed payment for managing the business. Grizzly paid Dana, a shareholder, \$80,000 of wages through its payroll for the same kind of work. What amounts of W-2 wages should Kodiak and Grizzly report to their owners for the QBI deduction, respectively?

- \$300,000; \$300,000
  > This leaves out Dana's wages. A shareholder who works for an S corporation is its employee, so her wages are W-2 wages.
- [o] \$300,000; \$380,000
  > Kodiak's guaranteed payment is not W-2 wages, because a partner is not an employee. Grizzly's wages to Dana are.
- \$380,000; \$300,000
  > This reverses the two rules. A guaranteed payment to a partner is not wages, while an S corporation shareholder's pay through payroll is.
- \$380,000; \$380,000
  > This counts Jordan's guaranteed payment as W-2 wages. A partner is not an employee and receives no Form W-2.

W-2 wages are wages paid to employees and reported on Forms W-2. An S corporation's shareholder-employees are employees, so Grizzly's W-2 wages are \$300,000 + \$80,000 = \$380,000. Partners are not employees, so Kodiak's guaranteed payment to Jordan is not W-2 wages, and its W-2 wages are \$300,000. The guaranteed payment and Dana's wages are also not QBI to the owners who receive them.

```drawing
id: FIG-REG-01068
# A shareholder can be an employee, and a partner cannot
text: Bars to compare. Kodiak's W-2 wages: $300,000: $300,000 (employees) and $80,000 (jordan: not wages). Grizzly's W-2 wages: $380,000: $300,000 (employees) and $80,000 (Dana's wages).
stack max=380000 Kodiak's W-2 wages: $300,000
- gray 300000 $300,000 ;; Employees
- (hatch) 80000 $80,000 ;; Jordan: not wages
stack max=380000 Grizzly's W-2 wages: $380,000
- gray 300000 $300,000 ;; Employees
- green 80000 $80,000 ;; Dana's wages
```

</MultipleChoice>

### Elections and limits: entity or owner {/* #elections-and-limits-entity-or-owner */}

The owners report the income, but the entity makes the choices. Almost every election that affects how an S corporation's or partnership's income is computed is made by the entity on its own return and binds every owner: the accounting method, depreciation methods, the §179 election, electing out of bonus depreciation, and amortizing start-up and organizational costs. An owner who would have chosen differently cannot redo the computation on his or her own return. The Code leaves only a few elections to each owner, and the one that comes up most is whether to deduct foreign income taxes or claim them as a credit.

<Picture name="signpost" />

Limits split the same way. A limit on the business's own deductions applies at the entity level, before ordinary business income is computed: the 50% limit on business meals, the disallowance of entertainment (and, starting in 2026, on-premises meals for the employer's convenience), and the **Section 163(j) business interest limitation** (30% of adjusted taxable income, which OBBBA permanently restored to an EBITDA-like base before depreciation and amortization, with a small-business exemption for average annual gross receipts of \$32 million or less for 2026 and \$33 million or less for 2027). Limits that depend on the owner's own situation apply on the owner's return: the percentage-of-AGI limits on charitable contributions, the investment interest limit, and the basis, at-risk, passive activity, and excess business loss limits. The §179 limits apply at both levels. A reviewer expects page 1 to reflect the entity-level limits already and the owner-level items to pass through in full, for each owner to limit.

> **Example:** Kodiak Partners elects out of bonus depreciation for its 2026 equipment purchases. Jordan, a partner who would rather have the larger deduction now, must use the depreciation Kodiak computed. He does decide for himself whether to deduct or credit his \$2,000 share of the foreign taxes Kodiak paid.

<MultipleChoice id="MCQ-REG-00828">

Polar Partners is preparing its 2026 Form 1065. Which of the following elections is made by each partner on his or her own return rather than by the partnership?

- Electing out of bonus depreciation for a class of property
  > The partnership makes this election on its own return, and it binds every partner.
- Electing to expense equipment under Section 179
  > The partnership makes the §179 election and separately states the deduction. The partners then apply the §179 limits again, but they do not make the election.
- Choosing the method of accounting for inventories
  > Accounting methods are chosen by the partnership and apply to the income every partner reports.
- [o] Choosing to deduct or credit foreign income taxes
  > This is one of the few elections the Code leaves to each partner, which is why foreign taxes are passed through rather than deducted by the partnership.

Elections that affect how a partnership's income is computed, including accounting methods, depreciation, §179, and bonus depreciation, are made by the partnership and bind every partner. Only a few are left to the partners, and the choice to deduct foreign income taxes or claim the foreign tax credit is the one that comes up most. Each partner makes it on his or her own return, for all of his or her foreign taxes.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00829">

Grizzly Inc., an S corporation, is computing its 2026 ordinary business income. Which of the following limits does Grizzly apply in that computation rather than leaving it to its shareholders?

- The limit on deductions for investment interest expense
  > Investment interest is separately stated, and each shareholder limits it to his or her own net investment income.
- The percentage-of-AGI limits on charitable contributions
  > An S corporation takes no charitable deduction. Contributions are separately stated, and each shareholder applies his or her own AGI limits.
- The passive activity loss limits on rental real estate
  > The passive activity rules depend on each shareholder's own situation, such as his or her participation and other passive income, so they apply on the shareholders' returns.
- [o] The 50% limit on deductions for business meals
  > The meals limit shapes the business's own deduction, so Grizzly applies it on page 1 and reports the disallowed half as a nondeductible expense.

A limit on the business's own deductions, such as the 50% limit on business meals, the disallowance of entertainment, or the Section 163(j) business interest limitation (when average annual gross receipts exceed the \$32 million threshold for 2026 or \$33 million for 2027, using an EBITDA-like ATI base), is applied by the S corporation in computing ordinary business income. Limits that depend on the owner's situation, including the charitable contribution limits, the investment interest limit, and the passive activity, at-risk, basis, and excess business loss limits, are applied by each shareholder.

</MultipleChoice>

---

## A worked review: Inkpaw Press (Form 1065) {/* #a-worked-review-inkpaw-press-form-1065 */}

<Picture name="press-partners" />

Before you work the exercises, follow one review from the first message to the last total. Inkpaw Press is a calendar-year general partnership that prints posters and wedding invitations. Goldie runs the shop, and Mabel designs what it prints. The software raised eight messages on the draft of its 2026 return. Six of them are answered by papers in the client's file, and the other two depend on those answers.

### The draft and its messages {/* #the-draft-and-its-messages */}

| Draft Form 1065, page 1 | Amount |
|---|---:|
| Line 1c, gross receipts | \$600,000 |
| Line 7, other income (rent \$24,000, gain on sale of a press \$35,000) | \$59,000 |
| Line 8, total income | \$659,000 |
| Line 9, salaries and wages | \$210,000 |
| Line 10, guaranteed payments to partners | \$0 |
| Line 11, repairs and maintenance | \$20,000 |
| Line 14, taxes and licenses | \$24,000 |
| Line 15, interest | \$12,000 |
| Line 16c, depreciation | \$45,000 |
| Line 21, other deductions | \$140,000 |
| Line 22, total deductions | \$451,000 |
| **Line 23, ordinary business income** | **\$208,000** |

The preparer carried the \$208,000 to Schedule K, line 1, and again to line 14a, and reported \$238,000 of cash distributions on line 19a (Goldie \$146,000, Mabel \$92,000). Every other line of Schedule K is zero, so the Analysis of Net Income (Loss) is \$208,000 as well. Each partner's K-1 has half of the income, \$104,000.

| No. | Message | The paper that answers it |
|---|---|---|
| 1 | Schedule M-1, line 9 (\$268,000) does not equal Analysis of Net Income (Loss), line 1 (\$208,000). | None of its own |
| 2 | Salaries and wages (line 9) include \$60,000 paid to a partner. | The partnership agreement |
| 3 | Other income (line 7) includes rent of \$24,000. | The leases and the building's bills |
| 4 | Other income (line 7) includes "Gain on sale of press" of \$35,000. | The bill of sale and the depreciation schedule |
| 5 | Repairs and maintenance (line 11) are \$20,000, against \$8,000 the year before. | The invoices |
| 6 | The partners' beginning and ending percentages on Schedules K-1, item J, are not the same. | The amendment to the agreement |
| 7 | Net earnings from self-employment (line 14a) equal ordinary business income (line 1). | None of its own |
| 8 | Goldie's ending capital account on Schedule K-1, item L, is negative (\$12,000). | The bank loan |

### Amounts first, results after {/* #amounts-first-results-after */}

Sort the messages before you work them. Messages 2 through 6 are about something that a person entered: an amount on a line, or a percentage. Messages 1, 7, and 8 are about a result, a figure worked out from everything that was entered. A result built from wrong amounts is wrong whatever you do to it, so fix the amounts first, run the checks again, and only then look at the results. Some of those messages will be gone, and the first message on the list is often one of the last to be settled.

<MultipleChoice id="MCQ-REG-01411">

Software raises four messages on the draft 2026 Form 1065 of Kodiak Partners, a general partnership. The reviewer finds that each one describes the draft accurately and that each will lead to a change. Which message should the reviewer leave until the other three have been settled?

- Salaries and wages include payments to a partner
  > This is about an amount that was entered on the wrong line. Moving it to guaranteed payments is a first step, because other figures on the return are computed from it.
- Other income includes rent from an apartment
  > This is about an amount that was entered in the wrong place. The rent and its costs move to Form 8825, which changes ordinary business income, so it comes early.
- Repairs and maintenance include a bill for a partner's home
  > This is about an amount that does not belong among the deductions. Taking it out changes ordinary business income, so it comes before anything computed from that total.
- [o] Self-employment earnings equal ordinary business income
  > This is about a result. Self-employment earnings are worked out from ordinary business income and the guaranteed payments, so they cannot be right until those are.

Some messages are about an amount that somebody entered, and others are about a figure that is worked out from the amounts. A result built from wrong amounts stays wrong, so the amounts come first. Here, each of the other three corrections changes self-employment earnings: the partner's pay becomes a guaranteed payment that is added, the rent leaves ordinary business income, and the partner's bill comes out of the deductions. Working the last message first would mean working it again.

```drawing
id: FIG-REG-01069
# Three corrections feed the last message
text: Self-employment earnings: Partner's pay: Added as a guaranteed payment; Rent: Leaves ordinary business income; Partner's bill: Comes out of the deductions.
tree
- Self-employment earnings
  - Partner's pay ;; Added as a guaranteed payment
  - Rent ;; Leaves ordinary business income
  - Partner's bill ;; Comes out of the deductions
```

</MultipleChoice>

### Five amounts, five papers {/* #five-amounts-five-papers */}

**Message 2: the partnership agreement.** The agreement pays Goldie \$5,000 a month for running the shop, whether or not there is a profit. That is a guaranteed payment for services, and a partner is not an employee. Move the \$60,000 from line 9 to line 10, and report it on Schedule K, line 4a, and on Goldie's K-1 alone. Both lines are deductions, so ordinary business income does not change.

<Picture name="shop-flats" />

**Message 3: the leases.** Inkpaw owns its building and has rented the two apartments over the shop since July 1, at \$2,000 a month each: \$2,000 × 2 × 6 months = \$24,000. That is rental real estate, so it belongs on Form 8825, and so do the costs of those two floors. The draft spread them over four lines of page 1: \$2,000 of property taxes, \$3,000 of interest on the building's loan, \$3,000 of depreciation, and \$1,000 of insurance. The net, \$24,000 - \$9,000 = \$15,000, goes to Schedule K, line 2. Ordinary business income **decreases \$15,000**, not \$24,000.

**Message 4: the bill of sale.** In October, a collector paid \$45,000 for an old hand press that Inkpaw had used for years. The depreciation schedule shows a cost of \$40,000 and \$30,000 of depreciation, so the adjusted basis was \$10,000 and the gain is \$35,000. The first \$30,000, up to the depreciation taken, is §1245 recapture. It stays on page 1, but on line 6, from Form 4797, Part II. The other \$5,000, the part of the price above the original cost, is §1231 gain and goes to Schedule K, line 10. Ordinary business income **decreases \$5,000**. Now change the price: at \$35,000, the gain would be \$25,000, less than the depreciation taken, so all of it would be recapture and line 10 would be zero.

```drawing
id: FIG-REG-00265
# The gain on the press has two parts
text: The $45,000 price of the old press as a bar in three parts. The first $10,000 is its adjusted basis. The next $30,000, up to the depreciation taken, is ordinary income on page 1, line 6. The last $5,000, above the original cost, is Section 1231 gain on Schedule K, line 10.
slide: reg/12.8/press/3
stack max=45000 The price: $45,000
- gray 10000 $10,000 ;; Basis
- green 30000 $30,000 ;; Ordinary income: // page 1, line 6
- dark 5000 $5,000 ;; Section 1231: // Schedule K
```

<Picture name="home-roof" />

**Message 5: an invoice.** One invoice explains the jump: \$12,000 for a new roof, at the address of Goldie's own house. A taxpayer generally may not deduct [personal, living, and family expenses](https://www.law.cornell.edu/cfr/text/26/1.262-1), and when a partnership pays a partner's personal bill, it has in effect handed the partner the money. The payment is a distribution to that partner. The Tax Court treated a farm partnership's payments on its partners' own land debt that way in [Bitker v. Commissioner](https://law.onecle.com/tax/2003/bitker.tcm.wpd24.html) (2003), where nothing showed that the payments were rent for the land. Take the \$12,000 out of line 11, and add it to Schedule K, line 19a, and to Goldie's K-1. Ordinary business income **increases \$12,000**.

**Message 6: the amendment.** The partners shared profits and losses 60% to Goldie and 40% to Mabel until July 1. On that day Mabel put in another \$30,000 of cash, and they signed an amendment that made it 50% each from then on. Percentages may change during a year, so the message is only a question, but its answer is that both K-1s are wrong: the draft gave each partner half of the whole year. A partnership closes its books at the change unless the partners agree to prorate, and these two did not. With the other corrections made, the books show:

```drawing
id: FIG-REG-00266
# The books close at the change
text: Ordinary business income in two columns, one for each half of 2026. From January to June, $80,000 is shared $48,000 to Goldie and $32,000 to Mabel. From July to December, $120,000 is shared $60,000 to each.
slide: reg/12.8/shares/2
columns h=380 stacked
- (legend) green Goldie
- (legend) gray Mabel
- January to June: // $80,000 in all | $48,000 | $32,000
- July to December: // $120,000 in all | $60,000 | $60,000
```

| Ordinary business income | Total | Goldie | Mabel |
|---|---:|---:|---:|
| January to June, 60% and 40% | \$80,000 | \$48,000 | \$32,000 |
| July to December, 50% each | \$120,000 | \$60,000 | \$60,000 |
| **Line 1 for the year** | **\$200,000** | **\$108,000** | **\$92,000** |

<Picture name="hand-press" />

The apartments were rented and the press was sold after July 1, so each partner gets half of those two items. Would an agreement to prorate have changed that for the press? Generally not. The partners may agree to spread the year's everyday items over its days, but gain on business property sold outside the ordinary course of business is an [extraordinary item](https://www.law.cornell.edu/cfr/text/26/1.706-4), shared by the partners' interests on the day of the sale under either method.

Nothing in the software said that the K-1s were wrong. Two halves of any total add up to the total, so the check of the K-1s against Schedule K passed.

<MultipleChoice id="MCQ-REG-01412">

Polar Partners' draft 2026 Form 1065 deducts \$18,000 of repairs on page 1. The invoices show that \$11,000 of it paid for a new kitchen in the home of Jordan, a 40% partner. The payment was not for services, and Jordan does not have to repay it. How should Polar report the \$11,000?

- As a guaranteed payment to Jordan, deducted on page 1
  > A guaranteed payment is for a partner's services or the use of the partner's capital. This payment was for neither, so nothing supports a deduction.
- As a nondeductible expense shared by all of the partners
  > That is the treatment of the business's own nondeductible costs, such as a fine. It would reduce the other partners' bases for a kitchen that only Jordan received.
- [o] As a cash distribution to Jordan alone
  > Paying a partner's personal bill has the same effect as handing the partner the cash. It is not deductible, and it goes on Jordan's K-1 only.
- As a cash distribution to all partners by profit share
  > Profit shares divide the partnership's income. A distribution is reported to the partner who received it, at the amount received.

Personal, living, and family expenses are generally not deductible, and they do not become business expenses because a partnership pays them. When it pays a partner's personal bill, it has in effect distributed the money to that partner. Polar takes the \$11,000 out of repairs, which raises ordinary business income by \$11,000, and reports it as a distribution on Schedule K, line 19a, and on Jordan's K-1. The distribution reduces Jordan's tax capital account and outside basis, and no other partner's.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01413">

In 2026, Sarah bought part of another partner's interest in Polar Partners, a calendar-year partnership. Her share of every item was 20% for the first 146 days and 50% for the last 219. The partners agreed to prorate the year's items by day. In November, outside the ordinary course of business, Polar sold a warehouse at a \$200,000 net Section 1231 gain. What amount of the gain should Sarah's Schedule K-1 report?

- \$40,000
  > This uses the 20% share that Sarah had at the start of the year. By the day of the sale, her share was 50%.
- \$70,000
  > This uses the simple average of 20% and 50%. No method allocates a year's items that way, because the two periods are not the same length.
- \$76,000
  > This prorates the gain by day: \$200,000 × (20% × 146 ÷ 365 + 50% × 219 ÷ 365). Proration spreads the everyday items, but not a gain on business property sold outside the ordinary course.
- [o] \$100,000
  > The gain is an extraordinary item, shared by the partners' interests on the day of the sale: 50% × \$200,000.

Partners whose interests change during the year may agree to prorate its items instead of closing the books. The agreement covers the everyday items, such as sales and wages. Gain on business property sold outside the ordinary course of business is an extraordinary item, which is generally allocated by the partners' interests on the day it occurs, under either method. Sarah had a 50% interest in November, so her K-1 reports \$100,000. An S corporation differs: unless it closes its books, it spreads every item over the year, a gain like this one included.

```drawing
id: FIG-REG-01070
# The gain follows Sarah's interest on the day of the sale
text: A timeline. Day 146: Sarah buys more. November: $200,000 gain. A period: Sarah has 20%. A period: Sarah has 50%.
timeline 0..365
- 146 w=300 Day 146 ;; Sarah buys more
- 318 w=300 November ;; $200,000 gain
- span gray 0..146 Sarah has 20%
- span green 146..365 Sarah has 50%
```

</MultipleChoice>

### Three results {/* #three-results */}

The five papers bring line 23 to \$200,000:

| Form 1065, page 1 | Draft | Change | Corrected |
|---|---:|---:|---:|
| Line 1c, gross receipts | \$600,000 | \$0 | \$600,000 |
| Line 6, net gain from Form 4797, Part II | \$0 | \$30,000 | \$30,000 |
| Line 7, other income | \$59,000 | (\$59,000) | \$0 |
| Line 8, total income | \$659,000 | (\$29,000) | \$630,000 |
| Line 9, salaries and wages | \$210,000 | (\$60,000) | \$150,000 |
| Line 10, guaranteed payments to partners | \$0 | \$60,000 | \$60,000 |
| Line 11, repairs and maintenance | \$20,000 | (\$12,000) | \$8,000 |
| Line 14, taxes and licenses | \$24,000 | (\$2,000) | \$22,000 |
| Line 15, interest | \$12,000 | (\$3,000) | \$9,000 |
| Line 16c, depreciation | \$45,000 | (\$3,000) | \$42,000 |
| Line 21, other deductions | \$140,000 | (\$1,000) | \$139,000 |
| Line 22, total deductions | \$451,000 | (\$21,000) | \$430,000 |
| **Line 23, ordinary business income** | **\$208,000** | **(\$8,000)** | **\$200,000** |

**Message 1 clears by itself.** The preparer built Schedule M-1 from the books: \$208,000 of net income plus Goldie's \$60,000, which the books call a guaranteed payment, for \$268,000. The return had no guaranteed payment on Schedule K, and that was the whole gap. Now the Analysis of Net Income (Loss) is \$200,000 + \$15,000 + \$60,000 + \$5,000 = **\$280,000**, and Schedule M-1 is \$220,000 + \$60,000 = **\$280,000**. Book income went up by \$12,000 because the books had called the roof a repair too. So this check could never have found the roof. It compares the return with the books, and when both have the same mistake, it passes.

```drawing
id: FIG-REG-00267
# Now both totals are $280,000
text: Two bars of the same length, $280,000. Schedule M-1 is $220,000 of book income, with the roof corrected, and Goldie's $60,000 guaranteed payment. The Analysis of Net Income (Loss) is $200,000 of ordinary business income, the $60,000 guaranteed payment, and $20,000 for the apartments and the press's Section 1231 gain.
slide: reg/12.8/rerun/3
stack max=280000 Schedule M-1, from the books
- gray 220000 $220,000 ;; Income, with the roof corrected
- green 60000 $60,000 ;; Goldie's pay
stack max=280000 Schedule K, added up
- gray 200000 $200,000 ;; Ordinary business income
- green 60000 $60,000 ;; Goldie's pay
- gray 20000 $20,000 ;; Rent, press
```

**Message 7 is worked out last.** Line 14a starts from line 1, so it had to wait. Take out the \$30,000 of recapture, since gain on business property is not self-employment income, and add the guaranteed payment for services: \$200,000 - \$30,000 + \$60,000 = **\$230,000**. The rent, which was wrongly in the draft's figure, left with line 7.

<Picture name="bank" />

**Message 8 needs only a note.** After the corrections, Goldie's capital account ends at -\$10,000, so the message comes back. Nothing is wrong. Inkpaw owes the bank \$200,000, and Goldie and Mabel would each have to repay half of it. Goldie's outside basis is the capital account plus that share of the debt, -\$10,000 + \$100,000 = \$90,000, and it is outside basis, not tax capital, that can never go below zero. Leave the balance as it is, and write down what you found and which paper shows it.

```drawing
id: FIG-REG-00268
# Goldie's basis is well above zero
text: A line marks zero. Goldie's tax capital account is a short bar that ends $10,000 below it. Half of the bank loan, $100,000, is a long bar that starts at the same place, $10,000 below zero, and ends at $90,000, Goldie's outside basis.
slide: reg/12.8/note/3
svg h=310
<path d="M200 20V250" stroke="var(--line)" stroke-width="4" />
<text class="ax" x="200" y="300" text-anchor="middle">Zero</text>
<bar x="80" y="40" width="120" class="gray" /><text x="236" y="82">-$10,000: the capital account</text>
<bar x="80" y="160" width="1200" class="green" /><text x="1280" y="290" text-anchor="end">+$100,000: half of the loan</text>
<text x="1316" y="202">Basis: $90,000</text>
[phone]
svg h=430 w=820
<path d="M100 20V290" stroke="var(--line)" stroke-width="4" />
<text class="ax" x="100" y="340" text-anchor="middle">Zero</text>
<bar x="40" y="40" width="60" class="gray" /><text x="130" y="82">-$10,000: the capital account</text>
<bar x="40" y="190" width="600" class="green" /><text x="660" y="232">$90,000</text>
<text x="640" y="336" text-anchor="end">+$100,000: half of the loan</text>
```

<MultipleChoice id="MCQ-REG-01414">

A preparer built Schedule M-1 of Kodiak Partners' draft 2026 Form 1065 from the books, with adjustments for the guaranteed payments and the tax-exempt interest that the books show. The schedule agrees with the Analysis of Net Income (Loss). Which of the following errors could still be in the return?

- Partner draws, which the books do not treat as an expense, deducted on page 1
  > The return would show less income than the books, with no adjustment to explain it, so the two totals would differ by the draws.
- [o] A partner's home repair recorded as an expense in the books and on page 1
  > The books and the return have the same mistake, so both totals are too low by the same amount, and they agree.
- Municipal bond interest reported with the taxable interest on Schedule K
  > Schedule M-1 subtracts the tax-exempt interest from book income, but the return's total would include it, so the two would differ.
- A guaranteed payment deducted on page 1 but left off Schedule K
  > Schedule M-1 adds the guaranteed payment to book income, but the return's total would leave it out, so the two would differ by that amount.

Schedule M-1 compares the return with the books. It finds an error that is in one of them and not in the other, such as a deduction that the books never took or income that the return left out. It cannot find an error that they share. If a partner's personal bill was recorded as a repair, book income and the return's income are both too low by the same amount, and the check passes. Only the invoice shows whose house was repaired, which is why a reviewer reads the source documents even when every total agrees.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01415">

After every other correction to Grizzly Partners' 2026 Form 1065, one message remains: Ben's ending tax capital account in item L of the Schedule K-1 is negative \$15,000. The reviewer recomputes the balance and finds it right. Ben, a general partner, has a \$90,000 share of the partnership's bank debt. What should the reviewer do?

- Report Ben's ending balance as zero, the lowest it can be
  > Outside basis can never go below zero, but a tax capital account can. Raising it to zero would replace a right figure with a wrong one.
- Add the \$90,000 to the balance, so that it becomes positive
  > Debt is part of outside basis, not of the tax capital account. Adding it would give Ben's outside basis, \$75,000, on a line that asks for capital.
- Move \$15,000 of Ben's distributions to another partner's K-1
  > Distributions are reported to the partner who received them, at the amount received. Changing them to clear a message would make two K-1s wrong.
- [o] Leave the balance as it is and write a note that explains it
  > The balance is right. The note says that Ben's share of the debt keeps outside basis positive and names the loan papers that show it.

A message is a question, and sometimes the answer is that nothing is wrong. A tax capital account goes below zero when deductions and distributions come to more than the partner put in and earned, usually because the partnership borrowed the money for them. Ben's outside basis, which includes a share of the debt, is -\$15,000 + \$90,000 = \$75,000, well above zero. So the reviewer changes nothing and documents the reason, and whoever reads the file next does not have to work it out again.

</MultipleChoice>

### Prove that the return agrees {/* #prove-that-the-return-agrees */}

| Corrected Schedule K | Total | Goldie | Mabel |
|---|---:|---:|---:|
| Line 1, ordinary business income | \$200,000 | \$108,000 | \$92,000 |
| Line 2, net rental real estate income | \$15,000 | \$7,500 | \$7,500 |
| Line 4a, guaranteed payments for services | \$60,000 | \$60,000 | \$0 |
| Line 10, net §1231 gain | \$5,000 | \$2,500 | \$2,500 |
| **Analysis of Net Income (Loss), line 1** | **\$280,000** | **\$178,000** | **\$102,000** |
| Line 14a, net earnings from self-employment | \$230,000 | \$153,000 | \$77,000 |
| Line 19a, cash distributions | \$250,000 | \$158,000 | \$92,000 |

Each partner's self-employment earnings leave out half of the \$30,000 of recapture: \$108,000 - \$15,000 + \$60,000 for Goldie, and \$92,000 - \$15,000 for Mabel.

| Tax-basis capital accounts | Total | Goldie | Mabel |
|---|---:|---:|---:|
| Beginning balance | \$50,000 | \$30,000 | \$20,000 |
| Cash contributed | \$30,000 | \$0 | \$30,000 |
| Net income, without the guaranteed payment | \$220,000 | \$118,000 | \$102,000 |
| Distributions | (\$250,000) | (\$158,000) | (\$92,000) |
| **Ending balance** | **\$50,000** | **(\$10,000)** | **\$60,000** |

Three pairs of totals have to agree before the review is finished, and now they do:

1. **Schedule K and the K-1s.** On every line, the two partners' amounts add up to the partnership's.
2. **Schedule M-1 and the Analysis of Net Income (Loss).** Both are \$280,000.
3. **Schedule M-2 and item L.** The partnership's ending capital, \$50,000, is the sum of the partners' ending balances. Schedule M-2 starts its income line from the \$280,000, and its [instructions](https://www.irs.gov/pub/irs-pdf/i1065.pdf) take the guaranteed payment back out on line 7, because it is income to Goldie but no part of the capital accounts.

The draft already passed the first and the third of these, with both partners' shares wrong. The totals prove the arithmetic; only the papers prove the rest.

<MultipleChoice id="MCQ-REG-01416">

On January 1, 2026, the tax capital accounts of the three partners in Kodiak Partners totaled \$120,000. During 2026, they contributed \$25,000 of cash and received \$160,000 of cash distributions. Kodiak's Analysis of Net Income (Loss) is \$240,000, including a \$45,000 guaranteed payment for services. Kodiak has no tax-exempt income or nondeductible expenses. What total should the partners' ending capital accounts in item L of their Schedules K-1 add up to?

- \$135,000
  > This subtracts the guaranteed payment twice. It is in the \$240,000 once, so taking it out once is enough.
- \$155,000
  > This leaves out the \$25,000 of cash contributed. Contributions increase the capital accounts.
- [o] \$180,000
  > \$120,000 + \$25,000 + (\$240,000 - \$45,000) - \$160,000.
- \$225,000
  > This leaves the guaranteed payment in the year's income. It is income to the partner who received it, but it is not part of the capital accounts.

The total in item L has to agree with the partnership's ending capital on Schedule M-2. The year's income starts from the Analysis of Net Income (Loss), \$240,000, and the \$45,000 guaranteed payment comes back out, because it was paid to the partner as compensation rather than credited to capital. That leaves \$195,000. Ending capital is \$120,000 + \$25,000 + \$195,000 - \$160,000 = \$180,000. If the partners' ending balances add up to anything else, an amount was entered differently on Schedule M-2 and on a K-1.

```drawing
id: FIG-REG-01072
# The partner's pay does not stay in capital
text: A running total: January 1, $120,000; cash put in, plus $25,000; Analysis of Net Income, plus $240,000; guaranteed payment, minus $45,000; cash taken out, minus $160,000; dec. 31, $180,000.
bridge h=360 $
- (start) January 1 | 120000
- Cash // put in | 25000
- Analysis of // Net Income | 240000
- Guaranteed // payment | -45000
- Cash // taken out | -160000
- (total) Dec. 31 | 180000
[phone]
table | Amount
- January 1 | $120,000
- Cash put in | 25,000
- Analysis of Net Income | 240,000
- Guaranteed payment | (45,000)
- Cash taken out | (160,000)
- (total) Dec. 31 | $180,000
```

</MultipleChoice>

---

## A second review: Sloth Bear Chairs (Form 1065) {/* #a-second-review-sloth-bear-chairs-form-1065 */}

<Picture name="bamboo-chairs" />

The second review is about how the partners are paid, and how far one mistake there can travel. Sloth Bear Chairs LP is a calendar-year limited partnership that makes and sells bamboo chairs. Dottie, who makes the chairs, and Marvin, who runs the shop, are general partners with 40% each. Rufus is a limited partner with 20%, who put in \$200,000 and does not work there. The software raised one message on the draft of the 2026 return. The draft has seven mistakes.

### The draft and the agreement {/* #the-draft-and-the-agreement */}

| Draft Form 1065, page 1 | Amount | What is in it |
|---|---:|---|
| Chairs sold | \$800,000 | |
| Line 7, other income | 20,000 | Scrap bamboo \$5,000, dividends on stock \$15,000 |
| Bamboo and other materials | (250,000) | |
| Line 9, salaries and wages | (200,000) | Employees only |
| Line 10, guaranteed payments | (90,000) | Marvin \$60,000, Dottie \$30,000 |
| Line 13, rent | (50,000) | |
| Line 15, interest | (10,000) | "Interest" to Rufus |
| Line 16, depreciation | (70,000) | Regular \$30,000, Section 179 on a saw \$40,000 |
| Line 21, other deductions | (50,000) | Shipping, power, and phones \$45,000, a gift to an animal shelter \$2,000, insurance on Marvin's life \$3,000 |
| **Line 23, ordinary business income** | **\$100,000** | |

On Schedule K, the draft has \$90,000 of guaranteed payments for services on line 4a, \$190,000 on line 14a, and \$100,000 of cash distributions on line 19a. Nothing is on lines 4b, 6, 12, 13a, or 18c.

The partnership agreement says what each payment to a partner is:

- **Marvin** gets \$5,000 a month for running the shop, with or without a profit.
- **Dottie** gets \$2,500 a month as an advance on her share of the profit.
- **Rufus** gets 5% a year on the \$200,000 that he put in, with or without a profit.

### What each partner was paid {/* #what-each-partner-was-paid */}

Start with the partners, because their pay changes page 1, and page 1 changes everything after it. Ask of each payment whether it is owed without a profit.

| Payment | Owed without a profit? | What it is | Where it goes |
|---|---|---|---|
| Marvin, \$60,000 | Yes | Guaranteed payment for services | Page 1, line 10; Schedule K, line 4a |
| Dottie, \$30,000 | No | Distribution, taken early | Schedule K, line 19a |
| Rufus, \$10,000 | Yes | Guaranteed payment for the use of capital | Page 1, line 10; Schedule K, line 4b |

Rufus is a partner and not a lender, so what the ledger calls interest is not interest. It is still deducted, on line 10 and not on line 15. Dottie's \$30,000 is not deducted at all. The deduction for payments to partners falls from \$100,000 to \$70,000, and ordinary business income rises by \$30,000.

### What leaves page 1 {/* #what-leaves-page-1 */}

Four more amounts do not belong on page 1, and the software noticed only the saw. Its message said that Form 4562 has \$40,000 of Section 179 expense and that Schedule K has none.

- **Dividends, \$15,000,** go on Schedule K, line 6, because they can have a tax rate of their own.
- **Section 179 expense, \$40,000,** goes on line 12, because each partner has limits of their own. The \$30,000 of regular depreciation stays.
- **The gift, \$2,000,** goes on line 13a. Each partner deducts a share of it.
- **The life insurance, \$3,000,** goes on line 18c. The partnership would get the money if Marvin died, and that money is usually tax free, so nobody deducts the cost. It still reduces each partner's basis.

Page 1 is now \$805,000 of sales and scrap, less \$500,000 for materials, wages, and rent, \$70,000 of guaranteed payments, \$30,000 of depreciation, and \$45,000 of other deductions. Ordinary business income is **\$160,000**.

```drawing
id: FIG-REG-01410
# The corrections add $60,000 to page 1
text: A running total. The draft's ordinary business income is $100,000. Taking out the dividends subtracts $15,000. Dottie's advance adds back $30,000, the saw adds back $40,000, and the gift and the insurance add back $5,000. The corrected total is $160,000.
slide: reg/12.7/total/2
bridge h=400 $
- (start) The draft | 100000
- Dividends | -15000
- Dottie's // advance | +30000
- The saw | +40000
- The gift and // the insurance | +5000
- (total) Correct | 160000
[phone]
table Line 23 | Amount
- The draft | $100,000
- Dividends | (15,000)
- Dottie's advance | 30,000
- The saw | 40,000
- The gift and the insurance | 5,000
- (total) Correct | $160,000
```

### Self-employment income and the K-1s {/* #self-employment-income-and-the-k-1s */}

The seventh mistake is line 14a. The draft added its whole \$100,000 of ordinary business income to its \$90,000 of guaranteed payments. But a limited partner's share of the income generally does not count, and neither does pay for the use of capital. Start from the corrected total and keep the general partners' shares, \$64,000 each. Then add Marvin's \$60,000 for services: \$128,000 + \$60,000 = **\$188,000**.

That is only \$2,000 away from the draft's \$190,000. The draft's total was \$60,000 too low, but the draft also counted Dottie's \$30,000 advance and Rufus's \$32,000 share, and the mistakes nearly canceled out. An amount that looks about right still has to be traced.

Everything else is split 40%, 40%, and 20%:

| Schedule K | Total | Dottie | Marvin | Rufus |
|---|---:|---:|---:|---:|
| Line 1, ordinary business income | \$160,000 | \$64,000 | \$64,000 | \$32,000 |
| Line 4a, guaranteed payments for services | 60,000 | 0 | 60,000 | 0 |
| Line 4b, guaranteed payments for capital | 10,000 | 0 | 0 | 10,000 |
| Line 6, dividends | 15,000 | 6,000 | 6,000 | 3,000 |
| Line 12, Section 179 expense | 40,000 | 16,000 | 16,000 | 8,000 |
| Line 13a, charitable contributions | 2,000 | 800 | 800 | 400 |
| Line 14a, self-employment earnings | 188,000 | 64,000 | 124,000 | 0 |
| Line 18c, nondeductible expenses | 3,000 | 1,200 | 1,200 | 600 |
| Line 19a, cash distributions | 130,000 | 52,000 | 52,000 | 26,000 |

Distributions are the \$100,000 that the partners got in December plus Dottie's \$30,000 advance. Her 40% of the \$130,000 is \$52,000. She had \$30,000 of it early, so her check in December was only \$22,000.

As a last check, the books agree. With Dottie's advance taken out of the expenses, they show net income of \$130,000. Add the \$70,000 of guaranteed payments and the \$3,000 that is not deductible, and Schedule M-1 comes to \$203,000. The Analysis of Net Income (Loss) on the corrected return is the same: \$160,000 + \$70,000 + \$15,000 - \$40,000 - \$2,000 = \$203,000.

### A message that needs only a note {/* #a-message-that-needs-only-a-note */}

After the corrections, the message about the saw is gone, and the software has a new one: Rufus's K-1 has nothing in box 14, self-employment earnings. That is right, because Rufus is a limited partner and his \$10,000 is pay for the use of his money. Leave the box empty, and write down what you found and which paper shows it.

Now change one fact. If the agreement owed Dottie her \$30,000 with or without a profit, it would be a guaranteed payment, and ordinary business income would be \$130,000. The partnership's income and its pay to the partners would still come to \$230,000, but they would be divided in another way:

| Share of income and guaranteed payments | An advance | Owed without a profit | Change |
|---|---:|---:|---:|
| Dottie | \$64,000 | \$82,000 | \$18,000 |
| Marvin | 124,000 | 112,000 | (12,000) |
| Rufus | 42,000 | 36,000 | (6,000) |
| **Together** | **\$230,000** | **\$230,000** | **\$0** |

So open the agreement before you judge any payment to a partner. The ledger shows who got the money, and only the agreement says what it was for.

---

## Exercise 1: Cub Supply Inc. (Form 1120-S) {/* #exercise-1-cub-supply-inc-form-1120-s */}

{/* #EX-REG-00004 */}

Cub Supply Inc. is a calendar-year wholesale distributor of camping gear. It has been an S corporation since it was formed, so it has no accumulated earnings and profits. It owns its warehouse. Dana owns 60% of the stock and serves as president; Taylor owns 40% and serves as vice president of sales. Both work in the business full time.

### Source data {/* #source-data */}

```statement
Cub Supply Inc.
Income Statement (Books)
Year Ended December 31, 2026

| Amount
Net sales | $1,800,000
Cost of goods sold | 1,050,000
---
Gross profit | 750,000

Expenses:
  Officer salaries | 200,000
  Other salaries and wages | 150,000
  Payroll taxes | 30,000
  Property taxes and licenses | 24,000
  Repairs and maintenance | 16,000
  Depreciation | 30,000
  Advertising | 20,000
  Insurance | 16,000
  Utilities and office expense | 24,000
  Meals | 14,000
  Charitable contributions | 12,000
  Penalties | 3,000
---
    Total expenses | 539,000

Other income:
  Interest income (bank deposits and corporate bonds) | 4,000
  Gain on sale of stock investments | 18,000
---
    Total other income | 22,000
---
Net income per books | $233,000
===
```

<Picture name="client-visit" />

Notes from the client file:

1. The stock was publicly traded stock held for three years as an investment. It sold for \$48,000 and had a basis of \$30,000.
2. Officer salaries are W-2 wages: \$120,000 to Dana and \$80,000 to Taylor.
3. Tax depreciation on Form 4562 is \$85,000: a \$40,000 §179 election for a new roof on the warehouse, \$25,000 of 100% bonus depreciation on a forklift bought in March 2026, and \$20,000 of regular MACRS on the building and older equipment.
4. Meals are \$10,000 of meals with customers and \$4,000 of meals provided to warehouse staff on the premises during the year-end inventory count, for the corporation's convenience.
5. The charitable contribution was \$12,000 of cash to a local food bank, a public charity.
6. The penalty is an IRS failure-to-deposit penalty on payroll taxes.
7. Cash distributions were \$100,000: \$60,000 to Dana and \$40,000 to Taylor.
8. The postclosing balance sheet shows total assets of \$1,200,000, liabilities of \$300,000, capital stock of \$20,000, and retained earnings of \$880,000 (beginning retained earnings were \$747,000).

### Draft return {/* #draft-return */}

| Draft Form 1120-S, page 1 | Amount |
|---|---:|
| Line 1c, gross receipts | \$1,800,000 |
| Line 2, cost of goods sold | \$1,050,000 |
| Line 5, other income | \$18,000 |
| Line 6, total income | \$768,000 |
| Line 7, compensation of officers | \$0 |
| Line 8, salaries and wages | \$350,000 |
| Line 9, repairs and maintenance | \$16,000 |
| Line 12, taxes and licenses | \$57,000 |
| Line 14, depreciation | \$85,000 |
| Line 16, advertising | \$20,000 |
| Line 20, other deductions (insurance, utilities, meals, charitable contributions) | \$66,000 |
| Line 21, total deductions | \$594,000 |
| **Line 22, ordinary business income** | **\$174,000** |

| Draft Schedules K, M-1, and L | Amount |
|---|---:|
| Schedule K, line 1, ordinary business income | \$174,000 |
| Schedule K, line 4, interest income | \$4,000 |
| Schedule K, lines 8a, 11, 12a, and 16c | \$0 |
| Schedule K, line 16d, distributions | \$100,000 |
| Schedule K, line 18, income (loss) reconciliation | \$178,000 |
| Schedule M-1, line 8 (prepared from the book-tax workpaper) | \$190,000 |
| Schedule L, line 24, retained earnings at year end | \$747,000 |

### Messages raised by the software {/* #messages-raised-by-the-software */}

| No. | Message |
|---|---|
| 1 | Other income (line 5) includes "Gain on sale of stock investments" (\$18,000). Sales of capital assets are reported on Schedule D. |
| 2 | Other deductions (line 20) include an account coded as charitable contributions (\$12,000). |
| 3 | Section 179 expense from Form 4562 (\$40,000) is included in depreciation on line 14. |
| 4 | Bonus depreciation (\$25,000) is included in ordinary business income. Confirm treatment. |
| 5 | Schedule M-1, line 8 (\$190,000) does not equal Schedule K, line 18 (\$178,000). |
| 6 | Distributions are reported on Schedule K, line 16d, but compensation of officers (line 7) is zero. |
| 7 | Schedule L does not balance: total assets \$1,200,000; total liabilities and shareholders' equity \$1,067,000. |

Before reading the solution, work each message: find its cause in the source data, decide where the item belongs, and compute the corrected ordinary business income and Schedule K.

### Solution {/* #solution */}

<Picture name="share-price" />

**Message 1: capital gain in ordinary income.** Note 1 shows publicly traded stock held three years as an investment, a capital asset, so the \$18,000 is a long-term capital gain. It comes off line 5 and goes to Schedule D (Form 1120-S) and Schedule K, line 8a, where each shareholder nets it with his or her own capital gains and losses and taxes it at preferential rates. Ordinary business income **decreases \$18,000**.

**Message 2: charitable contributions on page 1.** An S corporation never deducts charitable contributions. The \$12,000 cash gift to the food bank comes out of line 20 and is reported on Schedule K, line 12a (cash contributions), and each shareholder deducts his or her share subject to the individual limits. Ordinary business income **increases \$12,000**.

**Message 3: §179 expense in page 1 depreciation.** Note 3 splits the \$85,000. The \$40,000 §179 deduction for the roof (an improvement to nonresidential real property that qualifies for §179 but not for bonus depreciation) moves to Schedule K, line 11, and line 14 falls to \$45,000. Ordinary business income **increases \$40,000**.

**Message 4: bonus depreciation.** No change. Bonus depreciation is a depreciation method applied at the entity level with no owner-level limit, so it belongs in line 14 and ordinary business income. The forklift was acquired in 2026, after January 19, 2025, so the 100% rate is right. Clear the message with a workpaper note citing the invoice and Form 4562.

**Message 5: Schedule M-1 does not reconcile.** The M-1 was prepared from the book-tax workpaper: \$233,000 of book income, plus \$9,000 of nondeductible meals (line 3b) and the \$3,000 penalty (line 3), less \$55,000 of excess tax depreciation (\$85,000 tax minus \$30,000 book, line 6a), for \$190,000. Line 18 is lower by **\$12,000**, which is exactly the nondeductible amount the workpaper added back but page 1 deducted:

- The **penalty** is a fine paid to a government, which is never deductible.
- Of the **meals**, the \$10,000 of customer meals is 50% deductible, so \$5,000 is deductible and \$5,000 is not. The \$4,000 of meals provided on the premises for the corporation's convenience is not deductible at all in 2026.

<Picture name="calculator-tape" />

Line 12 falls to \$54,000, the meals on line 20 fall from \$14,000 to \$5,000, and \$12,000 goes to Schedule K, line 16c, where it reduces each shareholder's basis. Ordinary business income **increases \$12,000**. The size of the difference was the clue; plugging the M-1 with a \$12,000 "other" item would have hidden two errors.

**Message 6: no officer compensation.** Note 2 shows \$200,000 of W-2 wages to the two officer-shareholders, mapped to line 8 instead of line 7. Move the \$200,000 to line 7 and attach Form 1125-E, which is required when total receipts are \$500,000 or more. Ordinary business income does not change, but line 7 is where the IRS looks for reasonable compensation. Had the payroll records shown no wages at all to shareholders who work full time, the message would point to a real problem that no entry on line 7 can fix, because wages never paid through payroll cannot be invented on the return. The reviewer would raise it with the client, since the IRS can recharacterize distributions as wages (see [S Corporation](./s-corporation.md#compensation-issues)).

<Picture name="scale" />

**Message 7: Schedule L does not balance.** The difference is \$133,000, which equals 2026 book income of \$233,000 less \$100,000 of distributions. The preparer took retained earnings from the preclosing trial balance, which still showed the beginning balance of \$747,000. Entering the postclosing balance of \$880,000 balances the schedule. Income is unaffected, but an imbalance equal to the year's income less distributions almost always means a closing-entry problem.

The page 1 corrections net to an increase of \$46,000 (\$12,000 + \$40,000 + \$12,000 - \$18,000):

| Form 1120-S, page 1 | Draft | Change | Corrected |
|---|---:|---:|---:|
| Line 5, other income | \$18,000 | (\$18,000) | \$0 |
| Line 6, total income | \$768,000 | (\$18,000) | \$750,000 |
| Line 7, compensation of officers | \$0 | \$200,000 | \$200,000 |
| Line 8, salaries and wages | \$350,000 | (\$200,000) | \$150,000 |
| Line 12, taxes and licenses | \$57,000 | (\$3,000) | \$54,000 |
| Line 14, depreciation | \$85,000 | (\$40,000) | \$45,000 |
| Line 20, other deductions | \$66,000 | (\$21,000) | \$45,000 |
| Line 21, total deductions | \$594,000 | (\$64,000) | \$530,000 |
| **Line 22, ordinary business income** | **\$174,000** | **\$46,000** | **\$220,000** |

Each shareholder's K-1 shows a pro rata share of every Schedule K item, based on stock owned and days held:

| Corrected Schedule K | Total | Dana (60%) | Taylor (40%) |
|---|---:|---:|---:|
| Line 1, ordinary business income | \$220,000 | \$132,000 | \$88,000 |
| Line 4, interest income | \$4,000 | \$2,400 | \$1,600 |
| Line 8a, net long-term capital gain | \$18,000 | \$10,800 | \$7,200 |
| Line 11, §179 deduction | \$40,000 | \$24,000 | \$16,000 |
| Line 12a, cash charitable contributions | \$12,000 | \$7,200 | \$4,800 |
| Line 16c, nondeductible expenses | \$12,000 | \$7,200 | \$4,800 |
| Line 16d, distributions | \$100,000 | \$60,000 | \$40,000 |
| Line 18, income (loss) reconciliation | \$190,000 | | |

Line 18 is now \$220,000 + \$4,000 + \$18,000 - \$40,000 - \$12,000 = **\$190,000**, which agrees with Schedule M-1. Notice what the M-1 check could and could not catch. Moving the capital gain, the contributions, and the §179 deduction between page 1 and Schedule K changed ordinary business income by \$34,000 but left line 18 untouched, because line 18 includes both. Only turning a deduction into a nondeductible expense changed line 18. A clean reconciliation therefore does not prove the classification is right; the account-level diagnostics and your own reading of the source data do that.

```drawing
id: FIG-REG-00269
# Moving items changes only page 1
text: Ordinary business income and Schedule K, line 18, at three points. In the draft, they are $174,000 and $178,000. Once the gain, the contributions, and the Section 179 deduction are moved, ordinary business income is $208,000 and line 18 is still $178,000. Once the nondeductible items are taken out, they are $220,000 and $190,000.
slide: reg/13.10/mone/6
columns h=320 $
- (legend) gray Ordinary business income
- (legend) green Schedule K, line 18
- The draft | 174000 | 178000
- Three items moved // to Schedule K | 208000 | 178000
- Nondeductible items // taken out | 220000 | 190000
[phone]
table | Page 1 | Line 18
- The draft | $174,000 | $178,000
- Three items moved | 208,000 | 178,000
- Nondeductible out | 220,000 | 190,000
```

The accumulated adjustments account rises by \$78,000 under both the draft and the corrected return (\$178,000 of income less deductions and nondeductible expenses, minus \$100,000 of distributions), because nondeductible expenses reduce AAA just as deductions do. The corrections change the character of what each shareholder reports, not the total.

<MultipleChoice id="MCQ-REG-00830">

A reviewer is checking the draft 2026 Form 1120-S of Honey Security, an S corporation that has always been an S corporation. The draft shows ordinary business income of \$300,000. The reviewer finds four errors:

| Item in the draft | Amount |
|---|---:|
| Cash charitable contributions deducted as other deductions | \$20,000 |
| Long-term capital gain on investment stock included in other income | 15,000 |
| Meals with customers deducted in full | 8,000 |
| Cash distributions to shareholders deducted as salaries and wages | 50,000 |

Every other item in the draft is correct. What is Honey Security's corrected ordinary business income?

- \$309,000
  > This leaves the \$50,000 of distributions deducted. A distribution is not compensation and is never deductible; it goes on Schedule K, line 16d.
- \$339,000
  > This leaves the \$20,000 of contributions on page 1. An S corporation takes no charitable deduction; contributions are separately stated so each shareholder applies his or her own limits.
- \$355,000
  > This leaves the customer meals deducted in full. Only half, \$4,000, is deductible; the other \$4,000 is a nondeductible expense on Schedule K, line 16c.
- [o] \$359,000
  > \$300,000 + \$20,000 contributions + \$4,000 nondeductible meals + \$50,000 distributions - \$15,000 capital gain.

Each correction moves an item off page 1: add back the \$20,000 of contributions (separately stated), the nondeductible half of the meals (\$4,000), and the \$50,000 of distributions (not deductible), and remove the \$15,000 capital gain (separately stated). Corrected ordinary business income is \$300,000 + \$20,000 + \$4,000 + \$50,000 - \$15,000 = \$359,000.

```drawing
id: FIG-REG-01073
# Three errors hid income, and one added it
text: A running total: The draft, $300,000; contributions, plus $20,000; half of the meals, plus $4,000; distributions, plus $50,000; capital gain, minus $15,000; corrected, $359,000.
bridge h=360 min=250000 $
- (start) The draft | 300000
- Contributions | 20000
- Half of // the meals | 4000
- Distributions | 50000
- Capital // gain | -15000
- (total) Corrected | 359000
small The columns start at $250,000.
[phone]
table | Amount
- The draft | $300,000
- Contributions | 20,000
- Half of the meals | 4,000
- Distributions | 50,000
- Capital gain | (15,000)
- (total) Corrected | $359,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00831">

Software raises a message because Bear Co.'s draft 2026 Form 1120-S reports \$180,000 of cash distributions on Schedule K, line 16d, but no compensation of officers on line 7. The company's two shareholders are its only officers and work in the business full time, and payroll records show no wages paid to them. What should the reviewer do?

- [o] Raise the reasonable compensation issue with the client
  > The return reports what happened, but the IRS can recharacterize distributions as wages subject to employment taxes. The client needs to know, and to run payroll for the owners in the future.
- Reclassify part of the distributions as wages on line 7
  > Wages are compensation paid through payroll, with withholding and Forms W-2. Wages that were never paid cannot be created by moving amounts on the return.
- Report the distributions as guaranteed payments to owners
  > Guaranteed payments are a partnership concept. An S corporation pays its shareholder-employees through wages, and Bear paid none.
- Clear the message, because distributions are never deductible
  > The distributions are reported correctly, but the message points to a real risk: shareholders who work full time with no wages invite the IRS to treat distributions as compensation.

An S corporation must pay reasonable compensation to shareholders who perform substantial services before it makes distributions to them. Here the reporting is correct as far as it goes, since no wages were paid, and distributions belong on Schedule K, line 16d. But the absence of wages is a real exposure, because the IRS can recharacterize part of the distributions as wages and assess employment taxes and penalties. The reviewer cannot fix that on the income tax return; the right response is to raise it with the client and document the discussion.

</MultipleChoice>

---

## Exercise 2: Grizzly Partners (Form 1065) {/* #exercise-2-grizzly-partners-form-1065 */}

{/* #EX-REG-00005 */}

Grizzly Partners is a calendar-year general partnership that designs and installs landscapes. Its three partners, Jamie, Sarah, and Jordan, are individuals who work in the business.

### Source data {/* #source-data-1 */}

```statement
Grizzly Partners
Income Statement (Books)
Year Ended December 31, 2026

| Amount
Fee revenue | $900,000

Expenses:
  Employee wages | 250,000
  Guaranteed payment to Jamie | 60,000
  Payroll taxes | 20,000
  Rent | 48,000
  Supplies and materials | 180,000
  Depreciation | 25,000
  Insurance | 12,000
  Meals with clients | 4,000
  Utilities and office expense | 21,000
---
    Total expenses | 620,000

Other income:
  Interest income, bank account | 2,000
  Interest income, municipal bonds | 5,000
  Gain on sale of land | 30,000
---
    Total other income | 37,000
---
Net income per books | $317,000
===
```

<Picture name="filing-cabinet" />

Notes from the client file:

1. The partnership agreement pays Jamie a guaranteed payment of \$60,000 for managing the business, whatever the partnership earns. All other income, gain, loss, and deduction is shared 50% to Jamie, 30% to Sarah, and 20% to Jordan.
2. The land was a storage yard bought in 2019 for \$70,000 and used in the business. It was sold in 2026 for \$100,000.
3. Forms 1099-INT: the bank reports \$2,000 of interest in box 1; the brokerage reports \$5,000 of tax-exempt interest in box 8.
4. Tax depreciation is \$40,000. No §179 election was made.
5. The partners drew cash during the year, recorded in their drawing accounts: Jamie \$50,000, Sarah \$30,000, and Jordan \$20,000.

### Draft return {/* #draft-return-1 */}

| Draft Form 1065, page 1 | Amount |
|---|---:|
| Line 1c, gross receipts | \$900,000 |
| Line 7, other income | \$30,000 |
| Line 8, total income | \$930,000 |
| Line 9, salaries and wages | \$250,000 |
| Line 10, guaranteed payments to partners | \$60,000 |
| Line 13, rent | \$48,000 |
| Line 14, taxes and licenses | \$20,000 |
| Line 16c, depreciation | \$40,000 |
| Line 21, other deductions (supplies, insurance, meals at 50%, utilities, partner draws) | \$315,000 |
| Line 22, total deductions | \$733,000 |
| **Line 23, ordinary business income** | **\$197,000** |

| Draft Schedules K, M-1, and K-1 | Amount |
|---|---:|
| Schedule K, line 1, ordinary business income | \$197,000 |
| Schedule K, line 4c, guaranteed payments | \$0 |
| Schedule K, line 5, interest income | \$7,000 |
| Schedule K, line 10, net §1231 gain | \$0 |
| Schedule K, line 14a, net earnings from self-employment | \$197,000 |
| Schedule K, line 18a, tax-exempt interest | \$0 |
| Schedule K, line 18c, nondeductible expenses | \$2,000 |
| Schedule K, line 19a, distributions | \$0 |
| Analysis of Net Income (Loss), line 1 | \$204,000 |
| Schedule M-1, line 9 (prepared from the book-tax workpaper) | \$359,000 |
| Schedules K-1, item J, ending profit shares: Jamie, Sarah, Jordan | 50%, 30%, 30% |
| Schedules K-1, box 1: Jamie \$98,500; Sarah \$59,100; Jordan \$59,100 | \$216,700 |

### Messages raised by the software {/* #messages-raised-by-the-software-1 */}

| No. | Message |
|---|---|
| 1 | Guaranteed payments to partners on page 1, line 10 (\$60,000) do not equal Schedule K, line 4c (\$0). |
| 2 | Form 1099-INT reports tax-exempt interest of \$5,000 in box 8, but Schedule K, line 18a is zero. |
| 3 | Other income (line 7) includes "Gain on sale of land" (\$30,000). Sales of business property are reported on Form 4797. |
| 4 | Other deductions (line 21) include accounts described as partner draws (\$100,000). |
| 5 | Schedule M-1, line 9 (\$359,000) does not equal Analysis of Net Income (Loss), line 1 (\$204,000). |
| 6 | Partners' ending profit percentages on Schedules K-1, item J, total 110%. |
| 7 | The total of Schedules K-1, box 1 (\$216,700) does not equal Schedule K, line 1 (\$197,000). |

As before, work each message yourself before reading on.

### Solution {/* #solution-1 */}

**Message 1: guaranteed payment missing from Schedule K.** A guaranteed payment appears in three places by design. It is **deducted on page 1**, line 10, in computing ordinary business income; it is **reported on Schedule K**, line 4a (services), and on Jamie's K-1 as ordinary income; and because it pays for services, it is part of Jamie's **self-employment earnings** on line 14a. That is not double counting: at the partnership level the deduction and the income offset, and what remains is Jamie's \$60,000 of income on top of her share of ordinary business income. The draft took the deduction but never reported the income, so \$60,000 of compensation would have disappeared from every return. Enter \$60,000 on Schedule K, lines 4a and 4c, and allocate it entirely to Jamie, not by profit shares. Ordinary business income does not change.

**Message 2: tax-exempt interest reported as taxable.** Note 3 shows that \$5,000 of the \$7,000 on line 5 is municipal bond interest, which is excluded from federal income tax. Move it to Schedule K, line 18a, leaving \$2,000 on line 5. The partners still increase their basis by their shares, so the exclusion is permanent. Ordinary business income does not change.

**Message 3: land sale in ordinary income.** Note 2 shows land used in the business and held more than one year, which is §1231 property. Land is not depreciated, so there is no recapture, and the whole \$30,000 is §1231 gain. Report the sale on Form 4797, Part I, carry the net §1231 gain to Schedule K, line 10, and remove it from line 7. Each partner nets it with his or her own §1231 gains and losses, and it is not self-employment income. Ordinary business income **decreases \$30,000**.

<Picture name="wallet" />

**Message 4: partner draws deducted.** The draws in note 5 are distributions, withdrawals of the partners' shares of profit already taxed to them, and a distribution is never deductible. Remove the \$100,000 from line 21, which falls to \$215,000, and report it on Schedule K, line 19a, and on each K-1 at the amount actually drawn. Ordinary business income **increases \$100,000**. Compare message 1: the guaranteed payment is compensation and is deductible; the draws are not.

**Message 5: Schedule M-1 does not reconcile.** The workpaper reconciliation is \$317,000 of book income, plus the \$60,000 guaranteed payment (line 3) and \$2,000 of nondeductible meals (line 4b), less \$5,000 of tax-exempt interest (line 6a) and \$15,000 of excess tax depreciation (line 7a), for \$359,000. The \$155,000 gap breaks down into three errors already found: the \$60,000 guaranteed payment missing from Schedule K, plus the \$100,000 of draws deducted, less the \$5,000 of tax-exempt interest counted as taxable. The land gain is not part of the gap, because moving it from page 1 to line 10 keeps it within the lines the analysis adds up. Once messages 1, 2, and 4 are fixed, the M-1 reconciles with no adjustment of its own.

```drawing
id: FIG-REG-00270
# Three errors explain the whole gap
text: The way from the draft's total to Schedule M-1. The draft's Analysis of Net Income (Loss) shows $204,000. Adding the $60,000 guaranteed payment and the $100,000 of draws, and taking away the $5,000 of tax-exempt interest, gives the $359,000 on Schedule M-1.
bridge h=360 $
- (start) The draft | 204000
- Guaranteed // payment | 60000
- Partner // draws | 100000
- Tax-exempt // interest | -5000
- (total) Schedule // M-1 | 359000
[phone]
table From the draft to Schedule M-1 | Amount
- The draft's total | $204,000
- Guaranteed payment | 60,000
- Partner draws | 100,000
- Tax-exempt interest | -5,000
- (total) Schedule M-1 | $359,000
```

<Picture name="contract" />

**Messages 6 and 7: allocations.** The agreement gives Jordan 20%, not 30%. Because the software allocates by the item J percentages, it allocated 110% of every item: \$197,000 × 110% = \$216,700. Correcting Jordan's share clears both messages. Now suppose the preparer had instead given each partner a one-third share. The percentages would total 100%, the K-1s would add to Schedule K, neither message would appear, and every K-1 would still be wrong. The validation checks prove the arithmetic; only the partnership agreement proves the allocation.

The page 1 corrections net to an increase of \$70,000 (\$100,000 - \$30,000):

| Form 1065, page 1 | Draft | Change | Corrected |
|---|---:|---:|---:|
| Line 7, other income | \$30,000 | (\$30,000) | \$0 |
| Line 8, total income | \$930,000 | (\$30,000) | \$900,000 |
| Line 21, other deductions | \$315,000 | (\$100,000) | \$215,000 |
| Line 22, total deductions | \$733,000 | (\$100,000) | \$633,000 |
| **Line 23, ordinary business income** | **\$197,000** | **\$70,000** | **\$267,000** |

The K-1s now follow the agreement: the guaranteed payment to Jamie alone, everything else 50/30/20, and distributions as actually drawn.

| Corrected Schedule K | Total | Jamie | Sarah | Jordan |
|---|---:|---:|---:|---:|
| Line 1, ordinary business income | \$267,000 | \$133,500 | \$80,100 | \$53,400 |
| Line 4a, guaranteed payments for services | \$60,000 | \$60,000 | \$0 | \$0 |
| Line 5, interest income | \$2,000 | \$1,000 | \$600 | \$400 |
| Line 10, net §1231 gain | \$30,000 | \$15,000 | \$9,000 | \$6,000 |
| Line 14a, net earnings from self-employment | \$327,000 | \$193,500 | \$80,100 | \$53,400 |
| Line 18a, tax-exempt interest | \$5,000 | \$2,500 | \$1,500 | \$1,000 |
| Line 18c, nondeductible expenses | \$2,000 | \$1,000 | \$600 | \$400 |
| Line 19a, distributions | \$100,000 | \$50,000 | \$30,000 | \$20,000 |

Self-employment earnings for a general partner are his or her share of ordinary business income plus guaranteed payments for services, so Jamie's are \$133,500 + \$60,000 = **\$193,500**. The interest and the §1231 gain are left out. The Analysis of Net Income (Loss) is now \$267,000 + \$60,000 + \$2,000 + \$30,000 = **\$359,000**, which agrees with Schedule M-1. For the QBI deduction, remember that Jamie's guaranteed payment is not qualified business income.

<MultipleChoice id="MCQ-REG-00832">

After review, Kodiak Partners, a general partnership, reports 2026 ordinary business income of \$200,000, after deducting a \$40,000 guaranteed payment to Jordan for services. It also reports \$8,000 of interest income, a \$12,000 net Section 1231 gain, and \$10,000 of tax-exempt interest. Jordan, a general partner, has a 25% share of every item other than the guaranteed payment. What amount should Jordan's Schedule K-1 report as net earnings from self-employment?

- \$50,000
  > This is Jordan's 25% share of ordinary business income alone. A guaranteed payment for services is also self-employment income.
- \$60,000
  > This allocates the guaranteed payment by profit shares, 25% × (\$200,000 + \$40,000). The guaranteed payment belongs entirely to Jordan, the partner who earned it.
- [o] \$90,000
  > Jordan's 25% share of ordinary business income, \$50,000, plus his \$40,000 guaranteed payment for services.
- \$95,000
  > This adds Jordan's shares of the interest (\$2,000) and the §1231 gain (\$3,000). Interest and §1231 gains are not self-employment income.

A general partner's net earnings from self-employment are his share of ordinary business income plus guaranteed payments for services: 25% × \$200,000 + \$40,000 = \$90,000. The guaranteed payment is reported in full to Jordan, not split by profit shares. Interest, §1231 gains, and tax-exempt interest are left out.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00833">

After review, Kodiak Partners' corrected 2026 Schedule K reports the following:

| Item | Amount |
|---|---:|
| Ordinary business income | \$180,000 |
| Guaranteed payments | 40,000 |
| Interest income | 3,000 |
| Ordinary dividends | 2,000 |
| Net long-term capital gain | 10,000 |
| Section 179 deduction | 15,000 |
| Charitable contributions | 6,000 |
| Tax-exempt interest | 4,000 |
| Nondeductible expenses | 2,000 |
| Distributions | 50,000 |

What amount should Kodiak report on line 1 of the Analysis of Net Income (Loss), the total that Schedule M-1 must reconcile to?

- \$174,000
  > This leaves out the guaranteed payments. They are deducted in computing ordinary business income, so the analysis adds them back as income to the partners who received them.
- \$212,000
  > This subtracts the nondeductible expenses. They reduce the partners' bases but are not part of the net income total, which covers only income and deduction items.
- [o] \$214,000
  > \$180,000 + \$40,000 + \$3,000 + \$2,000 + \$10,000 - \$15,000 - \$6,000. Tax-exempt interest, nondeductible expenses, and distributions are left out.
- \$218,000
  > This adds the tax-exempt interest, which is excluded from income. Schedule M-1 subtracts it from book income, so the total it reconciles to leaves it out.

The Analysis of Net Income (Loss) adds the income items on Schedule K, including guaranteed payments, and subtracts the deduction items, such as §179 expense and charitable contributions: \$180,000 + \$40,000 + \$3,000 + \$2,000 + \$10,000 - \$15,000 - \$6,000 = \$214,000. Tax-exempt interest, nondeductible expenses, and distributions are reported on Schedule K but are not part of the total. Because separately stated items are inside the total, moving one between page 1 and Schedule K never changes it. Only an error that wrongly brings in or leaves out tax-exempt income, a nondeductible expense, a distribution, or an omitted item does.

```drawing
id: FIG-REG-01074
# Three of the ten items stay out of the total
text: Added: $235,000: Ordinary income, $180,000; Guaranteed payments, $40,000; Interest, $3,000; Dividends, $2,000; Capital gain, $10,000. Subtracted: $21,000: Section 179, $15,000; Contributions, $6,000. Left out: Tax-exempt interest; Nondeductible expenses; Distributions.
buckets
- Added: $235,000
  - Ordinary income, $180,000
  - Guaranteed payments, $40,000
  - Interest, $3,000
  - Dividends, $2,000
  - Capital gain, $10,000
- Subtracted: $21,000
  - Section 179, $15,000
  - Contributions, $6,000
- __Left out__
  - Tax-exempt interest
  - Nondeductible expenses
  - Distributions
```

</MultipleChoice>

---

## Review checklist {/* #review-checklist */}

- **Tie out the totals.** Book income on the trial balance should reach Schedule K, line 18 (Form 1120-S) or the Analysis of Net Income (Loss) (Form 1065) through Schedule M-1, and Schedule L should agree with the postclosing balance sheet.
- **Read the "other" statements.** Misclassified items hide in other income and other deductions. Read each account name against the source documents.
- **Pull out the separately stated items.** Capital gains and losses, §1231 gains and losses, interest and dividends, charitable contributions, and §179 expense belong on Schedule K, not page 1.
- **Find the nondeductible items.** Penalties, the disallowed half of client meals, entertainment, on-premises meals for the employer's convenience (from 2026), and political contributions go to Schedule K as nondeductible expenses.
- **Follow the money to the owners.** For an S corporation, shareholder wages go on line 7 and distributions on Schedule K, line 16d. For a partnership, guaranteed payments are deducted on line 10 and reported on Schedule K, lines 4 and 14a, and draws are distributions.
- **Check the allocations against the documents.** Item J percentages should match the partnership agreement; S corporation shares should match the stock ledger, by days held.
- **Rerun the checks and document.** After every correction, rerun the diagnostics, and write a note for each message cleared without a change.

:::tip[Exam tips]

For each flagged item, ask two questions: which line is it on, and which line should it be on? Then work out the effect. Moving an item between page 1 and Schedule K changes ordinary business income but not the total that Schedule M-1 reconciles to; turning a deduction into a nondeductible expense changes both. Use the size of any reconciliation difference as evidence, and break it into the errors that explain it. Finally, expect at least one message that is correct as reported, such as bonus depreciation in ordinary income or a guaranteed payment on both page 1 and Schedule K. The right response is an explanation, not a change.

:::

<MultipleChoice id="MCQ-REG-00834">

Bear Co. is an S corporation. Its Schedule M-1, prepared from a book-tax workpaper that the reviewer has verified, shows \$6,000 more than Schedule K, line 18, of the draft Form 1120-S. Which of the following errors in the draft return explains the difference?

- [o] A \$6,000 IRS penalty for late payroll deposits deducted on page 1
  > A deducted penalty lowers ordinary business income and line 18, while the workpaper adds it back as nondeductible. Moving it to Schedule K, line 16c, raises line 18 by \$6,000.
- A \$6,000 charitable contribution deducted on page 1
  > Line 18 subtracts charitable contributions whether they sit on page 1 or on Schedule K, so moving them changes ordinary business income but not line 18.
- A \$6,000 long-term capital gain reported as other income on page 1
  > Line 18 includes both ordinary business income and capital gains, so the misclassification leaves line 18 unchanged.
- \$6,000 of officer wages reported on line 8 instead of line 7
  > Both lines are deductions on page 1, so the mistake changes neither ordinary business income nor line 18.

Schedule K, line 18, adds up the income and deduction items on Schedule K, so moving an item between page 1 and Schedule K changes ordinary business income but not line 18. Of these errors, only the one that deducts a nondeductible expense changes line 18. A penalty is never deductible; deducting it lowers line 18 by \$6,000, while Schedule M-1 correctly adds it back.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00835">

Grizzly Partners' draft 2026 Form 1065 reports \$90,000 of other deductions on page 1, line 21, made up of the following:

| Account | Amount |
|---|---:|
| Supplies | \$40,000 |
| Utilities | 20,000 |
| Health insurance premiums paid for the partners | 12,000 |
| Charitable contributions | 8,000 |
| Contribution to a candidate's political campaign | 3,000 |
| Interest on a business loan | 7,000 |

After the reviewer corrects the classification of these accounts, by how much does Grizzly's ordinary business income increase?

- \$3,000
  > This removes only the political contribution. A partnership takes no charitable deduction either; contributions are separately stated so each partner applies his or her own limits.
- \$8,000
  > This removes only the charitable contributions. A political contribution is never deductible and goes on Schedule K, line 18c, as a nondeductible expense.
- [o] \$11,000
  > The \$8,000 of charitable contributions moves to Schedule K, and the \$3,000 political contribution becomes a nondeductible expense. The insurance and the interest remain deductible on page 1.
- \$23,000
  > This also removes the partners' health insurance. Premiums paid for a partner are a guaranteed payment, deductible on line 10 and reported to the partner, so they stay in ordinary business income.

Read each account in other deductions against the rules. The charitable contributions are separately stated (\$8,000), and the political contribution is nondeductible (\$3,000), so ordinary business income rises by \$11,000. The partners' health insurance moves from line 21 to line 10 as guaranteed payments and onto the partners' K-1s, and the interest on the business loan moves to the interest line, but both remain deductions in computing ordinary business income.

```drawing
id: FIG-REG-01075
# Only two of the six accounts leave page 1
text: A bar. Other deductions: $90,000: $60,000 (supplies and utilities stay), $19,000 (new line, same page) and $11,000 (leaves page 1). The $19,000 is the partners' health insurance and the loan interest.
stack max=90000 Other deductions: $90,000
- gray 60000 $60,000 ;; Supplies and utilities stay
- dark 19000 $19,000 ;; New line, // same page
- green 11000 $11,000 ;; Leaves // page 1
small The $19,000 is the partners' health insurance and the loan interest.
```

</MultipleChoice>

## Summary {/* #summary */}

| Review Area | Key Rule on Form 1120-S and Form 1065 |
| --- | --- |
| Software messages | Fix input errors first, then recheck computed-result messages; clear correct-as-reported items with a workpaper note |
| Page 1 vs. Schedule K | Bonus depreciation and Section 1245 recapture stay on page 1; Section 179 (\$2,560,000/\$4,090,000 for 2026; \$2,640,000/\$4,230,000 for 2027), Section 1231, capital gains/losses, interest/dividends, and charitable gifts go on Schedule K |
| Nondeductible expenses | Government penalties, political contributions, entertainment, 50% of client meals, and (from 2026) 100% of employer-convenience on-premises meals go to Schedule K nondeductible expenses |
| Rentals (Form 8825) | Rental real estate moves off page 1 to Form 8825 and Schedule K line 2, unless an exception applies (average stay 7 days or less, or 30 days or less with significant personal services) |
| Asset sales (Form 4797) | Section 1245 recapture flows from Part II to page 1; Section 1231 gains/losses and unrecaptured Section 1250 gain flow separately to Schedule K |
| Interest tracing | Follows the use of loan proceeds: trade/business stays on page 1, investment goes to Schedule K investment interest, rental goes to Form 8825 |
| Owner pay and benefits | S corp: officer/shareholder wages on line 7 (W-2), >2% health insurance in W-2 Box 1 (FICA-exempt if under a general plan). Partnership: guaranteed payments on line 10 and Schedule K line 4; partner draws are distributions, never expenses |
| Accrued owner payments | Accrual-method pass-through cannot deduct an unpaid year-end bonus or interest to a cash-method related owner (any partner or S corp shareholder) until the year the owner includes it |
| Mid-year ownership change | S corp: per-share, per-day default (closing-of-books only by election). Partnership: closing-of-books default, with extraordinary items allocated on the date they occur |
| Capital accounts & AAA | Form 1120-S tracks AAA on Schedule M-2 (never adjusted for tax-exempt income); Form 1065 reports tax-basis capital accounts in Item L (can go negative from debt-financed losses or distributions) |
| Schedule L & late penalties | Small-return balance sheet exemption applies under \$250,000 receipts and assets (Form 1120-S) or \$250,000 receipts and \$1,000,000 assets (Form 1065); late/incomplete penalty is \$260 per owner per month (due in 2027) or \$265 (due in 2028), up to 12 months |
| Entity vs. owner limits | Section 163(j) (30% of EBITDA under OBBBA; exempt at or below \$32M for 2026 / \$33M for 2027) and Section 179 caps apply at the entity level (and Section 179 again at the owner level); QBI/Section 199A is computed by owners using K-1 statements |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00836">

Software raises four messages on the draft 2026 Form 1065 of Polar Partners, a general partnership. The reviewer has traced each amount to the source data, and each message describes the draft accurately. Which of the following messages should the reviewer clear with a workpaper note rather than a change to the return?

- [o] Guaranteed payments are on both page 1 and Schedule K
  > A guaranteed payment is deducted on page 1, line 10, and reported as the partner's income on Schedule K, line 4a. That is correct by design, so a note explaining it clears the message.
- Partner draws are included in other deductions on page 1
  > Draws are distributions, which are never deductible. They come off page 1 and go on Schedule K, line 19a, which changes ordinary business income.
- Bank interest is included in other income on page 1
  > Interest is portfolio income, separately stated on Schedule K, line 5, even when it is earned on the business's own cash, so the return must change.
- Meals with clients are deducted in full on page 1
  > Only half of the client meals is deductible. The other half moves to Schedule K, line 18c, as a nondeductible expense, so the return must change.

Every message is worked the same way: trace the amount, classify the item, and correct the input, or, if the item is already right, leave it and write a note. A guaranteed payment belongs in both places: the deduction on line 10 offsets the income reported to the partner on line 4a, and what remains is the partner's compensation on top of his or her share of ordinary business income. The draws, the bank interest, and the nondeductible half of the meals are all misclassified, so each requires a change.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00837">

Panda Industries, an S corporation, reports the following for 2026. The reviewer has traced each amount to the source data.

| Item | Amount |
|---|---:|
| Gross profit on sales | \$500,000 |
| Compensation of officers | 120,000 |
| Other salaries and wages | 80,000 |
| Depreciation, including \$20,000 of bonus depreciation | 50,000 |
| Section 179 deduction | 20,000 |
| Cash charitable contributions | 10,000 |
| Meals with customers | 8,000 |
| IRS penalty for late payroll deposits | 5,000 |
| Net long-term capital gain on investment stock | 12,000 |
| Tax-exempt interest | 3,000 |

What amounts should Panda report as ordinary business income and on Schedule K, line 18, respectively?

- \$226,000; \$228,000
  > This deducts the §179 expense on page 1. It is separately stated, so it reduces line 18 but not ordinary business income.
- \$241,000; \$223,000
  > This deducts the penalty on page 1. A penalty paid to a government is never deductible; it goes on Schedule K, line 16c.
- \$246,000; \$223,000
  > This subtracts the penalty in computing line 18. Nondeductible expenses on line 16c are not part of the line 18 total.
- [o] \$246,000; \$228,000
  > Ordinary business income is \$500,000 - \$120,000 - \$80,000 - \$50,000 - \$4,000 of deductible meals. Line 18 adds the capital gain and subtracts the §179 expense and the contributions.

Page 1 deducts the officers' compensation, the other wages, all of the depreciation (bonus depreciation included), and half of the customer meals: \$500,000 - \$120,000 - \$80,000 - \$50,000 - \$4,000 = \$246,000. The §179 deduction, the contributions, and the capital gain are separately stated, and the penalty and the other \$4,000 of meals are nondeductible. Line 18 is \$246,000 + \$12,000 - \$20,000 - \$10,000 = \$228,000. The tax-exempt interest and the nondeductible expenses are reported on Schedule K but are not part of line 18.

```drawing
id: FIG-REG-01076
# Three items stand between the two totals
text: A running total: Ordinary income, $246,000; capital gain, plus $12,000; Section 179, minus $20,000; contributions, minus $10,000; line 18, $228,000.
bridge h=360 min=200000 $
- (start) Ordinary // income | 246000
- Capital // gain | 12000
- Section // 179 | -20000
- Contributions | -10000
- (total) Line 18 | 228000
small The columns start at $200,000.
[phone]
table | Amount
- Ordinary income | $246,000
- Capital gain | 12,000
- Section 179 | (20,000)
- Contributions | (10,000)
- (total) Line 18 | $228,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00838">

Kodiak Partners, a general partnership that runs fitness centers, reports ordinary business income of \$300,000 on its draft 2026 Form 1065. The reviewer finds the following in the draft:

| Item in the draft | Amount |
|---|---:|
| Rent from a tenant leasing part of Kodiak's building, in other income | \$45,000 |
| Depreciation and property taxes on the leased part of the building, among the page 1 deductions | 15,000 |
| Loss on the sale of a delivery truck used in the business for three years, in other deductions | 8,000 |
| Interest on a loan whose proceeds bought corporate bonds held for investment, in interest expense | 6,000 |
| Section 1245 recapture on equipment sold during the year, carried from Form 4797, Part II | 20,000 |

Every other item is correct. What is Kodiak's corrected ordinary business income?

- \$264,000
  > This also removes the §1245 recapture. Recapture is ordinary income that flows from Form 4797, Part II, to page 1, where it belongs.
- \$269,000
  > This removes the rent but leaves the rental's \$15,000 of expenses on page 1. Both move to Form 8825, so ordinary business income falls only by the rental's net income.
- \$276,000
  > This leaves the truck loss on page 1. A loss on business property held more than a year with no recapture is a §1231 loss, separately stated on Schedule K, line 10.
- [o] \$284,000
  > \$300,000 - \$30,000 of net rental income + \$8,000 truck loss + \$6,000 investment interest. The recapture stays on page 1.

The rental's net income, \$45,000 - \$15,000 = \$30,000, moves to Form 8825 and Schedule K, line 2. The \$8,000 truck loss is a §1231 loss on Schedule K, line 10. The \$6,000 of interest traces to an investment, so it is investment interest expense on Schedule K, line 13c. The recapture stays on page 1. Corrected ordinary business income is \$300,000 - \$30,000 + \$8,000 + \$6,000 = \$284,000. None of these corrections changes the Analysis of Net Income (Loss), because each item stays within the lines it adds up.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00839">

Bear Co., a calendar-year S corporation, has 1,000 shares outstanding throughout 2026. Nora sold all 250 of her shares to Derek on May 26, so she is treated as holding them for 146 days of the 365-day year and Derek for 219. On November 2, 2026, Bear sold a warehouse it had used for ten years, at a net Section 1231 gain of \$73,000. It did not elect to close its books. What amount of that gain should Nora's 2026 Schedule K-1 report?

- \$0
  > This allocates the gain only to the shareholders on the day of the sale, which is the result of closing the books. Without that election, every item is spread evenly over the year, whenever it occurred.
- [o] \$7,300
  > \$73,000 ÷ 365 = \$200 a day, or \$0.20 per share per day. Nora's 250 shares for 146 days give \$0.20 × 250 × 146.
- \$10,950
  > This is Derek's share, for the 219 days he held the shares. Nora is allocated a share for the days she held them, even though the warehouse was sold later.
- \$18,250
  > This is a full year's 25% share. Nora held the shares for only 146 days of the year.

Without an election to close the books, an S corporation allocates every item, separately stated items included, per share, per day. The warehouse gain is a §1231 gain, separately stated on Schedule K, line 9, and it is spread over all 365 days even though it arose in November: \$200 a day, or \$0.20 per share per day. Nora's 250 shares for 146 days give \$7,300, and Derek's 250 shares for 219 days give \$10,950. Each also reports a share of ordinary business income on the same basis.

```drawing
id: FIG-REG-01077
# Nora gets part of a gain that came after she sold
text: A timeline. May 26: Nora sells. November 2: The $73,000 gain. A period: Nora: $7,300. A period: Derek: $10,950. Each has 250 of the 1,000 shares, and the gain is $200 for every day of the year.
timeline 0..365
- 146 w=300 May 26 ;; Nora sells
- 306 w=360 November 2 ;; The $73,000 gain
- span green 0..146 Nora: $7,300
- span gray 146..365 Derek: $10,950
small Each has 250 of the 1,000 shares, and the gain is $200 for every day of the year.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00840">

Grizzly Inc. has always been an S corporation. Its draft 2026 Form 1120-S deducts on page 1 a \$6,000 IRS penalty for late payroll deposits and \$20,000 of cash charitable contributions. Its AAA was \$80,000 on January 1, 2026, and it distributed \$50,000 to its shareholders during 2026. By how much does correcting the two items change Grizzly's AAA at December 31, 2026?

- [o] \$0
  > Both items reduce AAA wherever they are reported: the penalty as a nondeductible expense and the contributions as a separately stated deduction.
- \$6,000
  > This treats moving the penalty to Schedule K, line 16c, as an increase in AAA. Nondeductible expenses reduce AAA just as deductions do.
- \$20,000
  > This treats moving the contributions to Schedule K, line 12a, as an increase in AAA. Separately stated deductions reduce AAA just as page 1 deductions do.
- \$26,000
  > This is the increase in ordinary business income. AAA also reflects the separately stated and nondeductible items, so it does not change.

Correcting the return moves the \$20,000 of contributions to Schedule K, line 12a, and the \$6,000 penalty to Schedule K, line 16c, which raises ordinary business income by \$26,000. AAA increases by ordinary business income but decreases by separately stated deductions and by nondeductible expenses (other than those related to tax-exempt income), so the \$26,000 increase is offset by the \$26,000 of items now reported on Schedule K. The corrections change the character of what the shareholders report, not AAA.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00841">

Ben, a 25% partner in Polar Partners, had a tax capital account of \$60,000 on January 1, 2026. His 2026 Schedule K-1 shows a \$20,000 share of ordinary business income and a \$4,000 share of the Section 179 deduction. During 2026, Polar distributed to Ben \$10,000 of cash and land with an adjusted basis to Polar of \$15,000 and a fair market value of \$25,000. What ending capital account should Ben's K-1 report in item L?

- \$41,000
  > This reduces the capital account by the land's \$25,000 fair market value. The tax basis method uses the partnership's \$15,000 adjusted basis in the land.
- [o] \$51,000
  > \$60,000 + \$20,000 - \$4,000 - \$10,000 of cash - \$15,000 adjusted basis of the land.
- \$55,000
  > This leaves out the §179 deduction. Separately stated deductions reduce the tax capital account just as ordinary deductions do.
- \$66,000
  > This leaves out the land. A property distribution reduces the tax capital account by the partnership's adjusted basis in the property.

The tax capital account increases by the partner's share of income and decreases by his share of deductions, separately stated ones included, and by distributions, with distributed property at the partnership's adjusted basis rather than its fair market value: \$60,000 + \$20,000 - \$4,000 - \$10,000 - \$15,000 = \$51,000.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00842">

Kodiak Partners, a calendar-year partnership, had the same three partners throughout 2026. It filed Form 7004 on March 10, 2027, to extend the due date of its 2026 Form 1065, but it did not file the complete return until October 20, 2027, with no reasonable cause for the delay. Assume the late filing penalty is \$250 for each partner for each month or part of a month. What is Kodiak's penalty, if any?

- \$0
  > The extension moved the due date but did not excuse filing after it. The return was still late, and only reasonable cause excuses the penalty.
- \$750
  > This counts only the one full month after the extended due date. The penalty applies to each month or part of a month, so the five days after October 15 count as a second month.
- [o] \$1,500
  > The extended due date was September 15, 2027, and the return was late one full month and part of a second: 3 partners × 2 months × \$250.
- \$6,000
  > This counts 8 months from the original March 15 due date. A timely Form 7004 makes September 15 the due date from which lateness is measured.

A calendar-year Form 1065 is due March 15, and a Form 7004 filed by then extends the due date six months, to September 15. The penalty runs from the due date including extensions, so Kodiak's return was late from September 16 to October 20: one full month and part of a second, which counts as a month. The penalty is 3 × 2 × \$250 = \$1,500. Without the extension, the return would have been late for eight months, counting the partial month, and the penalty would have been \$6,000.

```drawing
id: FIG-REG-01078
# The extension takes six months off the penalty
text: A timeline. March 15: First due date. September 15: Extended due date. October 20: Filed. A period: Six months with no penalty. A period: Month 1. A period: Month 2. 3 partners × 2 months × $250 = $1,500.
timeline 0..8
- 0 w=300 March 15 ;; First due date
- 6 w=400 September 15 ;; Extended due date
- 7.17 ^ w=300 October 20 ;; Filed
- span gray 0..6 Six months with no penalty
- span green 6..7 Month 1
- span green 7..8 Month 2
small 3 partners × 2 months × $250 = $1,500
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00843">

Bear Co., an accrual-method, calendar-year S corporation, deducted the following year-end bonuses on its draft 2026 Form 1120-S. Both were paid on January 20, 2027, and both payees use the cash method.

| Bonus | Amount |
|---|---:|
| To Jamie, an officer who owns 10% of Bear's stock | \$20,000 |
| To a warehouse supervisor who owns no stock | 12,000 |

After the reviewer corrects the draft, by how much do Bear's 2026 ordinary business income and Schedule K, line 18, increase, respectively?

- \$0; \$0
  > This accepts both accruals. Jamie owns only 10%, but for an S corporation every shareholder is a related person, so her bonus is deductible only when she includes it in income.
- \$12,000; \$12,000
  > This defers the supervisor's bonus instead of Jamie's. A bonus to an employee who owns no stock is deductible when accrued if it is paid within 2½ months after year end.
- \$20,000; \$0
  > This treats the correction as a move between page 1 and Schedule K, which would leave line 18 unchanged. Jamie's bonus is not deductible for 2026 at all, so line 18 rises too.
- [o] \$20,000; \$20,000
  > Jamie's bonus moves to 2027, the year she includes it in income, which raises both ordinary business income and line 18 for 2026.

An S corporation cannot deduct an amount owed to any shareholder who uses the cash method until the shareholder includes it in income, however small the shareholder's interest. Jamie's \$20,000 bonus, paid in 2027, is deductible in 2027. Removing it raises 2026 ordinary business income by \$20,000, and because it is not deducted anywhere on the 2026 return, Schedule K, line 18, also rises by \$20,000; Schedule M-1 shows it as an expense recorded on the books but not on the return. The supervisor owns no stock and was paid within 2½ months, so the \$12,000 stays deducted for 2026.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00844">

Panda Industries' draft 2026 Form 1120-S fails a validation check: Schedule L shows total assets of \$900,000 but total liabilities and shareholders' equity of \$815,000. Panda's 2026 net income per books was \$135,000, and it distributed \$50,000 to its shareholders. Which of the following most likely explains the difference?

- [o] Retained earnings were taken from the preclosing trial balance
  > The preclosing balance is still the beginning balance, so equity is short by the year's book income less distributions: \$135,000 - \$50,000 = \$85,000, exactly the difference.
- Distributions were deducted as salaries and wages on page 1
  > That error would misstate ordinary business income and Schedule K, but Schedule L comes from the books, so it would not unbalance the balance sheet.
- Tax-exempt interest was left off Schedule K and Schedule M-1
  > Leaving out tax-exempt interest affects Schedule K and the reconciliation, not the balance sheet, which is taken from the books.
- Accumulated depreciation was taken from the tax depreciation records
  > Mixing tax depreciation into a book balance sheet would unbalance it by the cumulative book-tax depreciation difference, which has no reason to equal the year's income less distributions.

Schedule L is the postclosing balance sheet from the books, so it must balance. An imbalance equal to the year's book income less distributions, here \$135,000 - \$50,000 = \$85,000, almost always means that retained earnings came from the preclosing trial balance, which still shows the beginning balance. Entering the postclosing balance fixes the schedule, and income is unaffected.

```drawing
id: FIG-REG-01079
# The gap is this year's income, less what was paid out
text: Bars to compare. Total assets: $900,000. Liabilities and equity in the draft: $815,000 and $85,000 (missing). $135,000 of income - $50,000 of distributions = $85,000.
stack max=900000 Total assets
- gray 900000 $900,000
stack max=900000 Liabilities and equity in the draft
- gray 815000 $815,000
- (hatch) 85000 $85,000 ;; Missing
small $135,000 of income - $50,000 of distributions = $85,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00845">

Polar Partners' draft 2026 Form 1065 passes every validation check: the partners' profit percentages in item J of the K-1s total 100%, the K-1s add up to Schedule K, and Schedule M-1 reconciles. Before signing off on the K-1 allocations, what should the reviewer compare item J with?

- The percentages used on the prior year's return
  > Last year's percentages show what the partners had then. If the agreement has changed, or last year's return was wrong, comparing with it repeats the error.
- The partners' capital account balances at year end
  > Profit shares are set by the agreement, not by capital balances. Partners with different capital accounts can share profits equally.
- [o] The partnership agreement and any amendments to it
  > The agreement sets each partner's share. The validation checks prove only that the percentages add up, not that they are the right ones.
- The partners' ending shares of partnership liabilities
  > Liability shares follow from the agreement and the debt allocation rules. They are not the profit shares, so matching them would not prove the allocation.

Validation checks prove the arithmetic: percentages that total 100% and K-1s that add up to Schedule K. A return that gave every partner a one-third share would pass them all and still be wrong if the agreement says otherwise. Only the partnership agreement, as amended, proves the allocation, just as the stock ledger and the dates of transfers prove an S corporation's.

</MultipleChoice>
