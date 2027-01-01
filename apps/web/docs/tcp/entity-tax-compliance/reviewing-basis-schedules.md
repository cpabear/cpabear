---
uid: tcp-reviewing-basis-schedules
description: "Three review exercises on stock, debt, and partner basis schedules and loss limitations. Free TCP chapter with practice questions."
---

# Review Exercise: Basis Schedules

<Picture name="scorp-basis-waterfall" />

A basis schedule is the running record that decides how much of an owner's share of a pass-through loss is deductible, whether a distribution is taxable, and what a loan repayment produces. Software builds most of it from the Schedule K-1, but a contribution of mortgaged property, a loan, a guarantee, and last year's carryforwards come from other documents, and staff often key them by hand. That is where the errors are. The TCP blueprint asks you to find them in three representative tasks, all at the Analysis skill level:

- "Review a shareholder's stock and debt basis schedules in an S corporation for tax purposes and supporting documentation, including any source data used to create the schedule, to determine the accuracy of transactions reflected."
- "Review a partner's basis schedule in a partnership for tax purposes and supporting documentation, including any source data used to create the schedule, to determine the accuracy of transactions reflected."
- "Review an individual's basis schedules and supporting documentation for a pass-through entity, including any source data used to create the schedules, to confirm the correct allocation of a loss between the amounts suspended for at-risk limitations, suspended for passive activity rules, and allowed for tax purposes."

<Picture name="loss-four-hurdles" />

This chapter works three exercises for tax year 2026: an S corporation shareholder's stock and debt basis, a general partner's outside basis, and an individual's losses run through all four loss limits. Each gives the source data, a staff member's draft, the exceptions the software raised, and a worked solution. A checklist, exam tips, and a summary close the chapter. The exercises apply the method in [How to Review Basis Schedules](./how-to-review-basis-schedules.md), the page before this one, which shows how to [work a review](./how-to-review-basis-schedules.md#how-to-review-a-basis-schedule) and gathers [the rules a reviewer checks](./how-to-review-basis-schedules.md#reference-the-rules-a-reviewer-checks) in a short reference. The rules themselves are taught in [S Corporations](./s-corporations.md), [Partnerships](./partnerships.md), and [Passive Activity and At-Risk Loss Limitations](../passive-activity-and-at-risk-loss-limitations/passive-activity-and-at-risk-loss-limitations.md). For the entity-level review of Forms 1120-S and 1065, see REG's [Review Exercise: Forms 1120-S and 1065](../../reg/taxation-of-entities/reviewing-forms-1120-s-and-1065.md).

---

## Exercise 1: Sun Bear Outfitters Inc. (Stock and Debt Basis) {/* #exercise-1-sun-bear-outfitters-inc-stock-and-debt-basis */}

{/* #EX-TCP-00001 */}

<Picture name="camp-gear" />

Sun Bear Outfitters Inc. is a calendar-year S corporation that sells and rents camping gear. It has been an S corporation since it was formed, so it has no accumulated E&P. Dana owns all of its stock and works in the business full time.

### Source Data {/* #source-data */}

| Dana's 2026 Schedule K-1 (Form 1120-S) | Amount |
|---|---:|
| Box 1, ordinary business loss | (\$72,000) |
| Box 4, interest income | \$2,000 |
| Box 8a, net long-term capital gain | \$18,000 |
| Box 12, code A, cash charitable contributions | \$8,000 |
| Box 16, code A, tax-exempt interest | \$3,000 |
| Box 16, code C, nondeductible expenses | \$3,000 |
| Box 16, code D, distributions | \$55,000 |

Notes from the file:

1. Dana's 2025 Form 7203 shows ending stock basis of \$0 and ending debt basis of \$30,000. The debt is a \$50,000 loan Dana made to Sun Bear from her savings in 2024, on a written note; 2025 losses reduced its basis by \$20,000. Sun Bear repaid no principal in 2026.
2. In February 2026 Dana contributed \$40,000 of cash.
3. In April 2026 Dana contributed land she had held as an investment since 2018 (adjusted basis \$30,000, FMV \$120,000) for additional shares. Sun Bear assumed the land's \$45,000 mortgage, which dates from 2019.
4. The statement attached to the K-1 shows that the distributions were \$25,000 of cash and publicly traded stock Sun Bear had held since 2021, with an FMV of \$30,000 and a basis to Sun Bear of \$12,000. Sun Bear's \$18,000 gain on distributing the stock is the gain in box 8a.
5. The nondeductible expenses are a \$1,000 IRS penalty and the \$2,000 disallowed half of business meals.

### Draft Schedule {/* #draft-schedule */}

| Draft stock basis | Amount |
|---|---:|
| Beginning stock basis | \$0 |
| Contributions (cash \$40,000; land \$30,000) | \$70,000 |
| Income items (boxes 4, 8a, and 16A) | \$23,000 |
| Ordinary loss and charitable contributions | (\$80,000) |
| Basis before distributions | \$13,000 |
| Distributions (cash \$25,000; stock \$12,000) | (\$37,000) |
| Capital gain, distributions in excess of basis | \$24,000 |
| **Ending stock basis** | **\$0** |

| Draft debt basis | Amount |
|---|---:|
| Beginning debt basis (loan balance) | \$50,000 |
| Losses in excess of stock basis | \$0 |
| **Ending debt basis** | **\$50,000** |

On this draft, Dana deducts the whole \$72,000 ordinary loss and \$8,000 of charitable contributions, and reports a \$24,000 capital gain on the distributions plus the K-1's \$18,000 gain.

### Exceptions Raised {/* #exceptions-raised */}

| No. | Message |
|---|---|
| 1 | Form 7203, line 6 (\$37,000) does not equal Schedule K-1, box 16, code D (\$55,000). |
| 2 | Schedule K-1, box 16, code C reports nondeductible expenses (\$3,000); Form 7203, line 8a is blank. |
| 3 | Beginning debt basis (\$50,000) does not equal the prior-year Form 7203, line 31 (\$30,000). |
| 4 | Gain on distributions in excess of stock basis (\$24,000). Confirm stock basis. |

Message 4 points to an error without naming it, and one error raised no message at all. Work the four messages, then read the draft line by line against the notes.

### Solution {/* #solution */}

**Message 1: the property distribution at Sun Bear's basis.** A distribution of appreciated property reduces stock basis by its **FMV**. Sun Bear's \$18,000 gain under §311(b) is already in box 8a and has already increased Dana's basis; reducing basis by only \$12,000 would leave her \$18,000 of basis for value she has already taken out. The draft took the corporation's basis from the attached statement instead of the K-1 amount. Distributions are **\$55,000**, and Dana's basis in the stock she received is \$30,000.

**Message 2: nondeductible expenses omitted.** The penalty and the disallowed meals cannot be deducted, but they still reduce stock basis, at step 3, after distributions and before losses. Enter **\$3,000** on line 8a.

**Message 3: debt basis at face.** Last year's Form 7203 ended with \$30,000 of debt basis, because \$20,000 of 2025 losses were deducted against it, and 2026 has no net increase to restore it (income items of \$23,000 against \$138,000 of decreases). Starting at the \$50,000 balance would let \$20,000 of debt basis support a second deduction: once the other errors are fixed, the draft would allow \$50,000 against debt basis instead of \$30,000. Beginning debt basis is **\$30,000**.

**Message 4: the order.** The draft took losses before distributions, the order that applied to S corporations before 1997. In the right order, the \$55,000 of distributions is tested against \$63,000 of basis and is entirely tax-free, so the \$24,000 gain disappears; the losses come last and are limited to what is left.

**Not flagged: the land contribution.** The contribution qualifies under §351 (Dana owns 100% of the stock), but Sun Bear assumed a \$45,000 mortgage on land with a \$30,000 basis. The \$15,000 excess is **long-term capital gain to Dana under §357(c)**, reported on her own return, not on the K-1. Her stock basis rises by \$30,000 - \$45,000 + \$15,000 = **\$0**, not \$30,000, and Sun Bear's basis in the land is \$45,000 (\$30,000 + \$15,000). Because the mortgage dates from 2019 and was not put on the land in anticipation of the transfer, §357(b), which would treat the whole liability as boot, does not apply.

| Corrected Form 7203, Part I (stock basis) | Amount |
|---|---:|
| Line 1, beginning stock basis | \$0 |
| Line 2, contributions (cash \$40,000; land \$0) | \$40,000 |
| Line 4, income items (boxes 4, 8a, and 16A) | \$23,000 |
| Line 5, basis before distributions | \$63,000 |
| Line 6, distributions (cash \$25,000; stock at FMV \$30,000) | (\$55,000) |
| Line 8a, nondeductible expenses | (\$3,000) |
| Line 10, basis before losses and deductions | \$5,000 |
| Line 11, allowable losses and deductions | (\$5,000) |
| **Line 15, ending stock basis** | **\$0** |

```drawing
id: FIG-TCP-00083
# With distributions first, none of the $55,000 is taxed
text: Dana's distributions in the draft and in the corrected schedule, on one scale. The draft takes losses first, which leaves only $13,000 of basis for the $37,000 that it enters, so $24,000 is taxed as gain. The corrected schedule takes distributions first, and basis of $63,000 covers all $55,000.
stack max=55000 The draft, with losses first: $37,000
- gray 13000 $13,000 ;; Tax-free
- dark 24000 $24,000 ;; Taxed as gain
stack max=55000 Corrected, with distributions first: $55,000
- green 55000 $55,000 ;; Tax-free
```

<Picture name="basis-two-way-tanks" />

In Part II, debt basis starts at \$30,000 (line 21), no net increase restores it (line 23), and the losses left after stock basis take it to zero (lines 30 and 31). The \$80,000 of losses and deductions therefore meets \$35,000 of basis, so 43.75% of each item is allowed and the rest is suspended with its character:

| Part III | K-1 | From stock basis | From debt basis | Carried forward |
|---|---:|---:|---:|---:|
| Ordinary business loss | \$72,000 | \$4,500 | \$27,000 | \$40,500 |
| Charitable contributions | \$8,000 | \$500 | \$3,000 | \$4,500 |
| **Total** | **\$80,000** | **\$5,000** | **\$30,000** | **\$45,000** |

| Dana's 2026 return | Draft | Corrected |
|---|---:|---:|
| Ordinary loss (before the at-risk and passive limits) | (\$72,000) | (\$31,500) |
| Charitable contributions | \$8,000 | \$3,500 |
| Gain on distributions in excess of basis | \$24,000 | \$0 |
| §357(c) gain on the land | \$0 | \$15,000 |
| K-1 long-term capital gain | \$18,000 | \$18,000 |
| Losses suspended at year-end | \$0 | \$45,000 |
| Ending debt basis on the \$50,000 note | \$50,000 | \$0 |

The draft overstated Dana's deductions by \$45,000 and her capital gains by \$9,000 (\$42,000 against \$33,000). The \$31,500 ordinary loss still has to clear the at-risk and passive limits; Dana's stock and loan were funded with her own money and she works in the business full time, so it does. Two carryforwards go to 2027: \$45,000 of suspended losses and a note with zero basis. Until a net increase restores that basis, **every dollar Sun Bear repays on the note is capital gain**, which is worth a note in the file.

```drawing
id: FIG-TCP-00084
# Basis lets through $35,000 of Dana's $80,000
text: Dana's $80,000 of losses and deductions as 16 coins of $5,000 each. Seven coins, or $35,000, are allowed, one by her stock basis and six by her debt basis. The other nine, or $45,000, wait for a later year.
svg h=250
<many picture="coin" count="16" across="16" x="0" y="0" size="92" step="106" green="7" />
<text x="0" y="146" font-weight="500">$35,000 is allowed</text><text class="ax" x="0" y="192">$5,000 of it by stock basis</text><text class="ax" x="0" y="238">and $30,000 by debt basis</text>
<text x="742" y="146" font-weight="500">$45,000 waits</text><text class="ax" x="742" y="192">Carried forward to 2027</text>
[phone]
svg h=440 w=760
<many picture="coin" count="16" across="8" x="0" y="0" size="86" step="97" green="7" />
<text x="0" y="238" font-weight="500">$35,000 is allowed</text><text class="ax" x="0" y="280">$5,000 of it by stock basis</text><text class="ax" x="0" y="322">and $30,000 by debt basis</text>
<text x="0" y="386" font-weight="500">$45,000 waits</text><text class="ax" x="0" y="428">Carried forward to 2027</text>
```

<MultipleChoice id="MCQ-TCP-00426">

Sarah contributes land held as an investment (adjusted basis \$20,000, FMV \$90,000) to Grizzly Inc., her wholly owned S corporation, for additional shares. Grizzly assumes the land's \$35,000 mortgage, which was placed on it five years ago, not in anticipation of the transfer. Her stock basis before the contribution is \$10,000. What amount of gain does Sarah recognize on the contribution, and what is her stock basis immediately afterward, respectively?

- \$0; \$0
  > This nets the mortgage against her total basis and stops at zero without recognizing gain. Under §357(c), liabilities in excess of the property's basis are gain, which keeps the new shares' basis from going below zero.
- \$0; \$30,000
  > This ignores the mortgage. A liability the corporation assumes is treated as money received: it reduces stock basis, and any excess over the property's basis is gain.
- \$5,000; \$0
  > This compares the mortgage with the land's basis plus Sarah's existing stock basis. Section 357(c) compares liabilities only with the adjusted basis of the property transferred.
- [o] \$15,000; \$10,000
  > The \$35,000 mortgage exceeds the land's \$20,000 basis by \$15,000 of gain, and the new shares take a basis of \$20,000 - \$35,000 + \$15,000 = \$0.

Sarah controls Grizzly, so the contribution falls under §351, but the \$35,000 mortgage Grizzly assumes exceeds the land's \$20,000 basis. The \$15,000 excess is gain under §357(c), long-term capital gain because the land is an investment she has held for years, and it appears on her own return, not on the K-1. Her new shares take a basis of \$20,000 - \$35,000 + \$15,000 = \$0, so her total stock basis stays at \$10,000, and Grizzly's basis in the land is \$20,000 + \$15,000 = \$35,000. The land's \$90,000 FMV does not enter the calculation. Because the mortgage was not placed on the land in anticipation of the transfer, §357(b) does not treat the whole liability as boot.

```drawing
id: FIG-TCP-00594
# The mortgage is $15,000 more than the land's basis
text: A bar. The mortgage that Grizzly takes over: $35,000: $20,000 (covered by the land's basis) and $15,000 (gain). The new shares get a basis of $0, so Sarah's stock basis stays at $10,000.
stack max=35000 The mortgage that Grizzly takes over: $35,000
- gray 20000 $20,000 ;; Covered by the land's basis
- green 15000 $15,000 ;; Gain
small The new shares get a basis of $0, so Sarah's stock basis stays at $10,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00427">

Jordan owns all of the stock of Bear Co., an S corporation. After the year's income items, distributions, and nondeductible expenses, his stock basis is \$12,000, and his debt basis is \$8,000, the reduced basis of a \$20,000 note Bear Co. owes him. His Schedule K-1 also shows the following loss and deduction items:

| Item | Amount |
|---|---:|
| Ordinary business loss | \$24,000 |
| Net Section 1231 loss | 6,000 |
| Cash charitable contributions | 10,000 |

What amount of the ordinary business loss is allowed under the basis limitation?

- \$7,200
  > This uses stock basis alone. Once stock basis is gone, losses and deductions reduce debt basis, so \$20,000 of basis is available.
- [o] \$12,000
  > The \$20,000 of stock and debt basis covers half of the \$40,000 of losses and deductions, so half of each item, including \$12,000 of the ordinary loss, is allowed.
- \$16,000
  > This leaves the charitable contributions out of the allocation. They are separately stated deductions that share the basis limit pro rata with the losses.
- \$20,000
  > This applies all of the basis to the ordinary loss first. When basis is short, the allowed amount is spread pro rata over every loss and deduction item.

Jordan's \$20,000 of basis (\$12,000 of stock and \$8,000 of debt) must absorb \$40,000 of losses and deductions, so 50% of each item is allowed: \$12,000 of the ordinary loss, \$3,000 of the §1231 loss, and \$5,000 of the charitable contributions. The other \$20,000 carries forward item by item, keeping its character, as Form 7203, Part III shows. Both stock basis and debt basis end at zero.

```drawing
id: FIG-TCP-00595
# Half of every item gets through
text: Columns. Ordinary loss: $12,000 (Allowed), $12,000 (Carried forward). Section 1231 loss: $3,000 (Allowed), $3,000 (Carried forward). Charitable gifts: $5,000 (Allowed), $5,000 (Carried forward). $20,000 of basis for $40,000 of items is 50%.
columns h=360 $ stacked
- (legend) green Allowed
- (legend) gray Carried forward
- Ordinary loss | 12000 | 12000
- Section 1231 loss | 3000 | 3000
- Charitable gifts | 5000 | 5000
small $20,000 of basis for $40,000 of items is 50%.
[phone]
table Item | Allowed | Carried on
- Ordinary loss | __$12,000__ | $12,000
- Section 1231 loss | 3,000 | 3,000
- Charitable gifts | 5,000 | 5,000
- (total) Total | $20,000 | $20,000
```

</MultipleChoice>

#### Dana's Basis and Holding Period in the Distributed Stock {/* #danas-basis-and-holding-period-in-the-distributed-stock */}

<Picture name="shares" />

The corrected schedule settles one more figure that Dana's file needs: her basis in what she received. A shareholder who receives property from a corporation, S or C, takes it at its FMV (§301(d)), so Dana's basis in the publicly traded stock is \$30,000, the same amount that reduced her stock basis in Sun Bear. Her holding period starts the day after the distribution. Sun Bear's holding period since 2021 does not carry over, because her basis is not determined by reference to Sun Bear's, so if she sells the stock within a year of receiving it, her gain or loss is short-term.

A partner who receives property generally gets the opposite treatment on both counts. Jamie, in Exercise 2, takes stock in a privately held company at Grizzly's basis, limited to his remaining outside basis (here zero), and his holding period includes Grizzly's (§735(b)). The difference follows from how each entity is taxed on the distribution. An S corporation recognizes its built-in gain under §311(b), and the shareholder is taxed on it through the K-1, so the property comes out with a fresh FMV basis and a fresh holding period. A partnership recognizes nothing, so the built-in gain stays in the property, and the partner takes over the partnership's basis and holding period along with it. Publicly traded stock like Dana's adds a step. When a partnership distributes marketable securities, §731(c) generally counts them as money, at their FMV, so the partner recognizes gain to the extent that value exceeds his outside basis and adds the gain to his basis in the stock.

<MultipleChoice id="MCQ-TCP-00428">

On November 1, 2026, Polar Inc., an S corporation, distributes publicly traded stock to Alex, its only shareholder. Polar bought the stock in 2020 for \$15,000, and it is worth \$40,000 on the date of the distribution. Alex's stock basis in Polar is large enough that the distribution is tax-free. On April 1, 2027, Alex sells the stock for \$43,000. What gain does Alex recognize on the sale?

- [o] \$3,000 short-term capital gain
  > Alex took the stock at its \$40,000 FMV, and his holding period began on November 2, 2026, so he held it for less than a year.
- \$3,000 long-term capital gain
  > This adds Polar's holding period to Alex's, the rule for property a partnership distributes. A shareholder's FMV basis comes with a new holding period.
- \$28,000 long-term capital gain
  > This applies the partnership rules: Polar's \$15,000 basis and its holding period. A shareholder takes distributed property at FMV, and Polar's \$25,000 gain already passed through to Alex.
- \$28,000 short-term capital gain
  > This starts a new holding period but carries over Polar's \$15,000 basis. A shareholder takes property distributed by a corporation at its FMV.

Polar recognizes a \$25,000 gain under §311(b) when it distributes the stock, and the gain passes through to Alex on his K-1, increasing his stock basis before the distribution reduces it by the \$40,000 FMV. Alex's basis in the stock he receives is its \$40,000 FMV (§301(d)), and because that basis is not determined by reference to Polar's, his holding period begins the day after the distribution. Selling for \$43,000 on April 1, 2027, he has a \$3,000 short-term capital gain. A partner who received the same stock would take the partnership's basis and add its holding period to his own.

```drawing
id: FIG-TCP-00596
# Polar's gain was taxed first, so only $3,000 is left
text: A bar. What Alex sells the stock for: $43,000: $15,000 (Polar's basis), $25,000 (gain at the distribution) and $3,000 (gain now). Alex's holding period began on November 2, 2026, so the gain is short-term.
stack max=43000 What Alex sells the stock for: $43,000
- gray 15000 $15,000 ;; Polar's basis
- dark 25000 $25,000 ;; Gain at the distribution
- green 3000 $3,000 ;; Gain now
small Alex's holding period began on November 2, 2026, so the gain is short-term.
```

</MultipleChoice>

---

## Exercise 2: Grizzly Partners LP (Partner Basis) {/* #exercise-2-grizzly-partners-lp-partner-basis */}

{/* #EX-TCP-00002 */}

<Picture name="equal-shares" />

Grizzly Partners LP is a calendar-year limited partnership that owns and runs an indoor climbing gym. Jamie, the only general partner, manages it; Sarah is the limited partner. They share profits and losses 50/50, and the agreement shares excess nonrecourse liabilities the same way.

### Source Data {/* #source-data-1 */}

| Jamie's 2026 Schedule K-1 (Form 1065) | Amount |
|---|---:|
| Box 1, ordinary business loss | (\$24,000) |
| Box 4a, guaranteed payments for services | \$36,000 |
| Box 18, code A, tax-exempt interest | \$1,000 |
| Box 18, code C, nondeductible expenses | \$2,000 |
| Box 19, code A, cash distributions | \$35,000 |
| Box 19, code C, other property (Grizzly's basis) | \$12,000 |
| Box 19, code D, deemed distributions of money | \$50,000 |
| Item K1, share of liabilities, beginning: nonrecourse \$50,000; recourse \$80,000 | \$130,000 |
| Item K1, share of liabilities, ending: nonrecourse \$100,000; recourse \$0 | \$100,000 |

<Picture name="notes-check" />

Notes from the file:

1. Jamie's 2025 basis worksheet ends at \$44,000. That includes his \$130,000 share of Grizzly's debt: all of an \$80,000 recourse bank line of credit (as the only general partner he bears its risk of loss) and half of a \$100,000 nonrecourse mortgage on the gym building.
2. In March 2026 Grizzly paid off the line of credit with a new \$80,000 nonrecourse loan from the same bank, secured by the building. No partner is personally liable on it.
3. In July 2026 Jamie contributed a lot next to the gym for parking. He had bought it in 2025 for \$30,000, and its FMV is still \$30,000. Grizzly took it subject to a \$20,000 nonrecourse mortgage.
4. In September 2026 Sarah lent Grizzly \$30,000 on a note secured only by gym equipment; no partner is personally liable on it.
5. The partnership agreement pays Jamie \$3,000 a month for managing the gym, regardless of income.
6. The property distributed in December was stock in a privately held climbing-equipment maker (not a marketable security), with a basis to Grizzly of \$12,000 and an FMV of \$18,000.
7. The file includes the adviser's memo concluding that the contribution and the 2026 distributions are not a disguised sale.

### Draft Schedule {/* #draft-schedule-1 */}

| Draft basis schedule | Amount |
|---|---:|
| Beginning basis | \$44,000 |
| Land contributed (adjusted basis) | \$30,000 |
| Guaranteed payments | \$36,000 |
| Tax-exempt interest | \$1,000 |
| Share of new debt (50% of Sarah's \$30,000 loan) | \$15,000 |
| Mortgage on the contributed land, assumed by Grizzly | (\$20,000) |
| Cash distributions | (\$35,000) |
| Stock distributed (Grizzly's basis) | (\$12,000) |
| Nondeductible expenses | (\$2,000) |
| Ordinary loss | (\$24,000) |
| **Ending basis** | **\$33,000** |

The preparer made no entry for the refinancing because Grizzly's total debt did not change. On this draft, Jamie deducts the \$24,000 loss on Schedule E, reports no gain, and takes a \$12,000 basis in the stock.

### Exceptions Raised {/* #exceptions-raised-1 */}

| No. | Message |
|---|---|
| 1 | Guaranteed payments (box 4a, \$36,000) are entered as an increase to basis. |
| 2 | Schedule K-1, box 19, code D reports deemed distributions of \$50,000; none are entered. |
| 3 | The change in share of liabilities (\$15,000 increase) does not agree with Schedule K-1, item K1 (\$130,000 to \$100,000). |

### Solution {/* #solution-1 */}

**Message 1: guaranteed payments.** The \$36,000 is ordinary income and self-employment income to Jamie, but it is not a basis item. Grizzly deducted it in computing the \$48,000 loss the partners share, and the cash Jamie received is the payment itself, not a distribution. Remove the \$36,000.

**Messages 2 and 3: liabilities.** Code D is the net decrease in Jamie's share of liabilities from item K1 (\$130,000 to \$100,000, or \$30,000) plus the \$20,000 of his own debt that Grizzly assumed. The draft's liability lines net to a \$5,000 decrease, and three errors explain the \$45,000 difference:

| Change in Jamie's liabilities | Draft | Corrected |
|---|---:|---:|
| Line of credit refinanced (recourse \$80,000 to 50% of \$80,000 nonrecourse) | \$0 | (\$40,000) |
| Loan from Sarah | \$15,000 | \$0 |
| Land mortgage: relief of Jamie's debt | (\$20,000) | (\$20,000) |
| Land mortgage: Jamie's 50% share as partnership debt | \$0 | \$10,000 |
| **Net (box 19, code D)** | **(\$5,000)** | **(\$50,000)** |

- **The refinancing.** Total debt did not change, but Jamie's share did. He bore all of the recourse line; he bears half of the nonrecourse loan that replaced it. The \$40,000 decrease is a deemed cash distribution.
- **Sarah's loan.** A loan from a partner on which no other partner is liable belongs entirely to the lender. None of it is Jamie's.
- **The land mortgage.** The draft subtracted the whole \$20,000 of relief but never added back Jamie's \$10,000 share of the same debt as a partnership liability. The mortgage is less than the land's basis and the land has no built-in gain, so the regulations' special tiers for contributed property give him nothing extra, and the 50% profit share applies. Net relief is **\$10,000**.

**Not flagged: gain on distributions in excess of basis.** With the liabilities right, Jamie's basis before distributions is \$75,000 (\$44,000 + \$30,000 + \$1,000), and he received \$85,000 of money: \$35,000 of cash and \$50,000 of deemed cash. The \$10,000 excess is **gain under §731(a)**, treated as gain from the sale of his partnership interest and generally capital, on Form 8949.

**Not flagged: the stock's basis and the loss.** Cash comes out before other property, so no outside basis is left for the stock. Jamie's basis in it is **zero** (the lesser of Grizzly's \$12,000 basis and his \$0 remaining basis), and he files Form 7217 for the property distribution. With no basis left, neither the nondeductible expenses nor the \$24,000 loss can reduce it. The loss is **suspended under §704(d)**, and the IRS worksheet carries the nondeductible expenses forward with it.

| Corrected basis schedule | Amount |
|---|---:|
| Beginning basis | \$44,000 |
| Land contributed (adjusted basis) | \$30,000 |
| Tax-exempt interest | \$1,000 |
| Basis before distributions | \$75,000 |
| Cash distributions (box 19, code A) | (\$35,000) |
| Deemed distributions (box 19, code D) | (\$50,000) |
| Excess recognized as §731 gain | \$10,000 |
| Stock distributed (\$12,000, limited to remaining basis) | \$0 |
| Nondeductible expenses (\$2,000 carried forward) | \$0 |
| Ordinary loss allowed (\$24,000 suspended) | \$0 |
| **Ending basis** | **\$0** |

| Jamie's 2026 return | Draft | Corrected |
|---|---:|---:|
| Guaranteed payment (ordinary and self-employment income) | \$36,000 | \$36,000 |
| Ordinary loss on Schedule E | (\$24,000) | \$0 |
| §731 gain | \$0 | \$10,000 |
| Basis in the distributed stock | \$12,000 | \$0 |
| Loss suspended under §704(d) | \$0 | \$24,000 |
| Ending outside basis | \$33,000 | \$0 |

Jamie reports a \$10,000 gain in the same year that he cannot deduct a \$24,000 loss. That is the order working as designed: distributions claim basis before losses do, so when basis runs short, the excess distribution is taxed and the loss waits. The \$12,000 of basis the stock did not take is not necessarily lost; if Grizzly has a §754 election in effect, it increases the basis of its remaining property under §734(b).

```drawing
id: FIG-TCP-00085
# Jamie's distributions go $10,000 past his basis
text: Jamie's outside basis in Grizzly for 2026. It starts at $44,000, and the land and tax-exempt interest add $31,000. The $35,000 of cash and the $50,000 of deemed cash from the lower share of debt then take it $10,000 below zero. That $10,000 is taxed as gain, and his basis ends at zero.
bridge h=400 $ min=-10000
- (start) Start // of 2026 | 44000
- Land, // interest | +31000
- Cash | -35000
- Share // of debt | -50000
- green Taxed // as gain | +10000
- (total) End // of 2026 | 0
[phone]
stack max=85000 Basis before distributions: $75,000
- gray 44000 $44,000 ;; Start of 2026
- gray 31000 $31,000 ;; Land and interest
stack max=85000 Cash and deemed cash: $85,000
- gray 75000 $75,000 ;; Covered by basis
- green 10000 $10,000 ;; Taxed as gain
```

<MultipleChoice id="MCQ-TCP-00429">

Dana is a general partner in Kodiak Partners. Her outside basis at the start of 2026 is \$30,000, which includes her \$20,000 share of Kodiak's liabilities. Her 2026 Schedule K-1 shows the following:

| Item | Amount |
|---|---:|
| Ordinary business income | \$10,000 |
| Guaranteed payments for services | 24,000 |
| Tax-exempt interest | 2,000 |
| Cash distributions | 50,000 |
| Share of liabilities at year-end (item K1) | 12,000 |

What amount of gain must Dana recognize from her interest in Kodiak for 2026?

- \$0
  > This adds the guaranteed payments to basis. A guaranteed payment is income to Dana, but Kodiak deducts it in computing the income the partners share, so it is not a basis item.
- \$8,000
  > This leaves out the \$8,000 decrease in Dana's share of liabilities, which is a deemed distribution of money.
- [o] \$16,000
  > Basis before distributions is \$42,000, and Dana receives \$58,000 of money (\$50,000 of cash and an \$8,000 deemed distribution), so \$16,000 is gain.
- \$18,000
  > This omits the \$2,000 of tax-exempt interest. Tax-exempt income increases outside basis just as taxable income does.

Dana's basis before distributions is \$30,000 + \$10,000 of ordinary income + \$2,000 of tax-exempt interest = \$42,000. Her share of liabilities fell from \$20,000 to \$12,000, and that \$8,000 decrease is treated as a distribution of money, so she received \$58,000 of money in all. The \$16,000 excess over basis is gain under §731(a), generally capital gain, and her outside basis ends at zero. The \$24,000 guaranteed payment is ordinary and self-employment income, but it does not change her basis.

```drawing
id: FIG-TCP-00597
# Less debt counts as cash, and the cash outruns the basis
text: Bars to compare. Money received: $58,000: $50,000 (cash) and $8,000 (debt relief). Basis to cover it: $42,000: $30,000 (start of 2026), $12,000 (income and interest) and $16,000 (not covered: gain).
stack max=58000 Money received: $58,000
- gray 50000 $50,000 ;; Cash
- dark 8000 $8,000 ;; Debt // relief
stack max=58000 Basis to cover it: $42,000
- gray 30000 $30,000 ;; Start of 2026
- gray 12000 $12,000 ;; Income // and interest
- green 16000 $16,000 ;; Not covered: gain
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00430">

Kim is a partner in Kodiak Partners. Her outside basis is \$20,000 immediately before a nonliquidating distribution of \$14,000 of cash and stock in a privately held company that is not a marketable security (Kodiak's basis \$9,000, FMV \$15,000). Kodiak bought the stock several years ago, and the distribution is not part of a disguised sale. Two years later, Kim sells the stock for \$16,000. What gain does Kim recognize on the sale?

- \$1,000
  > This gives Kim a basis equal to the stock's \$15,000 FMV, the rule for property an S corporation distributes. A partner takes distributed property at the partnership's basis, limited to her remaining outside basis.
- \$7,000
  > This gives Kim Kodiak's \$9,000 basis. After the \$14,000 of cash, she has only \$6,000 of outside basis left, and the stock's basis cannot exceed it.
- [o] \$10,000
  > The cash reduces Kim's outside basis to \$6,000, which caps her basis in the stock, so the sale for \$16,000 produces a \$10,000 gain.
- \$16,000
  > This gives the stock no basis. Cash comes out first, but the \$6,000 of basis left after it goes to the stock.

Cash comes out of outside basis first: \$20,000 - \$14,000 = \$6,000. The stock then takes the lesser of Kodiak's \$9,000 basis and Kim's \$6,000 of remaining basis, so its basis is \$6,000, her outside basis falls to zero (§732(a)(2)), and neither Kim nor Kodiak recognizes gain on the distribution. The \$3,000 of basis the stock lost in the distribution shows up later as extra gain: \$16,000 - \$6,000 = \$10,000 when Kim sells.

```drawing
id: FIG-TCP-00598
# Basis lost in the distribution comes back as gain
text: A bar. What Kim sells the stock for: $16,000: $6,000 (Kim's basis), $3,000 (Kodiak's basis, lost) and $7,000 (growth). Kim's gain is the last two parts: $10,000.
stack max=16000 What Kim sells the stock for: $16,000
- gray 6000 $6,000 ;; Kim's basis
- green 3000 $3,000 ;; Kodiak's // basis, lost
- green 7000 $7,000 ;; Growth
small Kim's gain is the last two parts: $10,000.
```

</MultipleChoice>

#### The §734(b) Adjustment {/* #the-734b-adjustment */}

<Picture name="coin-grate" />

Exercise 2 leaves one loose end: the \$12,000 of basis the distributed stock lost. Without an election, it simply drops out, and Grizzly's remaining assets carry more built-in gain than the partners' outside bases reflect. With a §754 election in effect, the partnership repairs the mismatch under §734(b). After a distribution, it increases the basis of its remaining property by the gain the distributee recognized under §731(a)(1), plus any excess of the partnership's basis in the distributed property over the distributee's basis in it. A liquidating distribution can call for a decrease instead, by any loss the distributee recognizes and any excess of the distributee's basis in the property over the partnership's. Without the election, no adjustment is made, except that a decrease of more than \$250,000 is required anyway. Under §755, an increase from the distributee's gain, or from basis lost on a capital asset, goes to the partnership's remaining capital assets and §1231 property.

<Picture name="partnership-basis-stepup" />

In Exercise 2, if Grizzly has a §754 election, its adjustment is Jamie's \$10,000 of §731 gain plus the \$12,000 by which Grizzly's basis in the stock exceeds Jamie's zero basis, or \$22,000, added to the basis of the gym building and Grizzly's other capital gain property. The adjustment belongs to the partnership as a whole, so it benefits Sarah as well as Jamie, unlike a §743(b) adjustment, which belongs only to the partner who bought or inherited an interest.

<MultipleChoice id="MCQ-TCP-00431">

Kim's outside basis in Kodiak Partners is \$24,000 immediately before a nonliquidating distribution of \$30,000 of cash and a parcel of land Kodiak holds as an investment (Kodiak's basis \$15,000, FMV \$25,000). Kodiak has a Section 754 election in effect, and the distribution is not part of a disguised sale. By what amount does Kodiak increase the basis of its remaining property?

- \$0
  > This assumes an adjustment needs a gain or loss to Kodiak. With a §754 election, Kodiak adjusts for Kim's gain and for the basis the land lost, even though Kodiak itself recognizes nothing.
- \$6,000
  > This counts Kim's §731 gain but leaves out the \$15,000 of Kodiak's basis in the land that Kim could not take.
- \$15,000
  > This counts the basis the land lost but leaves out Kim's \$6,000 of §731 gain, which also increases the basis of Kodiak's remaining property.
- [o] \$21,000
  > Kodiak adds Kim's \$6,000 of §731 gain and the \$15,000 by which its basis in the land exceeds Kim's zero basis.

The \$30,000 of cash exceeds Kim's \$24,000 outside basis by \$6,000, which is gain under §731(a)(1), and no basis is left for the land, so Kim takes it at zero. With a §754 election in effect, Kodiak increases the basis of its remaining property by both amounts: \$6,000 + (\$15,000 - \$0) = \$21,000. The land's \$25,000 FMV does not enter the calculation. Under §755, the increase goes to Kodiak's remaining capital assets and §1231 property.

```drawing
id: FIG-TCP-00599
# Kodiak adds Kim's gain and the basis the land lost
text: Bars to compare. Cash to Kim: $30,000: $24,000 (covered by outside basis) and $6,000 (gain). Kodiak's basis in the land: $15,000: $15,000 (lost: Kim's basis is $0). The increase is both amounts, $21,000.
stack max=30000 Cash to Kim: $30,000
- gray 24000 $24,000 ;; Covered by outside basis
- green 6000 $6,000 ;; Gain
stack max=30000 Kodiak's basis in the land: $15,000
- green 15000 $15,000 ;; Lost: Kim's basis is $0
small The increase is both amounts, $21,000.
```

</MultipleChoice>

---

## Exercise 3: Riley's Loss Limitations {/* #exercise-3-rileys-loss-limitations */}

{/* #EX-TCP-00003 */}

Riley is single. For 2026 he received W-2 wages of \$180,000, \$15,000 of interest and dividends, and a \$120,000 long-term capital gain on a stock sale. He has two pass-through losses and no suspended losses from earlier years.

### Source Data {/* #source-data-2 */}

1. **Black Bear Builders Inc.** is an S corporation Riley owns entirely and runs full time; his wages come from it. His K-1 shows a \$340,000 ordinary business loss. His Form 7203 shows \$180,000 of stock basis before the loss and \$120,000 of debt basis from a loan he made to the corporation on a written note. He paid for the stock and made the loan with his own savings. Black Bear also owes a bank \$100,000 on a line of credit that Riley personally guaranteed; he has made no payment on the guarantee.
2. **Panda Warehouses LP** owns and leases warehouses. Riley is a limited partner and does no work for it. His K-1 shows a \$90,000 net rental real estate loss. His basis before the loss is \$80,000, which includes his \$45,000 share of Panda's debt from item K1: \$25,000 of qualified nonrecourse financing (a bank mortgage on the warehouses) and \$20,000 of other nonrecourse debt (a note to the seller of one warehouse).
3. **A rental house** Riley owns and manages produced \$25,000 of net rental income.
4. Treat both rental activities as trades or businesses for §461(l).

### Draft Loss Allocation {/* #draft-loss-allocation */}

| Draft | Black Bear | Panda | Total |
|---|---:|---:|---:|
| K-1 loss | \$340,000 | \$90,000 | \$430,000 |
| Suspended, basis | \$0 | \$10,000 | \$10,000 |
| Suspended, at-risk | \$0 | \$0 | \$0 |
| Suspended, passive | \$0 | \$40,000 | \$40,000 |
| Suspended, excess business loss | | | \$0 |
| **Allowed** | **\$340,000** | **\$40,000** | **\$380,000** |

<Picture name="calculator-tape" />

The preparer's notes: Black Bear basis of \$400,000 (stock \$180,000, Riley's loan \$120,000, guaranteed line \$100,000); Panda at risk \$80,000; passive income \$40,000 (rental house \$25,000, interest and dividends \$15,000); §461(l) business deductions \$380,000 less business income \$205,000 (rental house and wages) leaves \$175,000, under the \$256,000 threshold. The carryforward schedule shows "suspended losses, \$50,000" and Panda's ending amount at risk as \$40,000 (\$80,000 less the \$40,000 deducted).

### Exceptions Raised {/* #exceptions-raised-2 */}

| No. | Message |
|---|---|
| 1 | Form 6198 (Panda) includes nonrecourse liabilities from Schedule K-1, item K1 (\$20,000). |
| 2 | Form 8582 passive income includes interest and dividends (\$15,000). |
| 3 | Form 461 business income includes Form W-2 wages (\$180,000). |

### Solution {/* #solution-2 */}

**Basis.** Riley's guarantee is not an economic outlay, so it adds nothing to his debt basis until he pays the bank. Black Bear's loss meets \$300,000 of basis (\$180,000 of stock and \$120,000 of debt), and **\$40,000 is suspended under §1366(d)**. Panda's \$80,000 of basis, which properly includes all of Riley's share of its debt, lets \$80,000 through and suspends **\$10,000 under §704(d)**. The draft had this one right.

**At-risk (message 1).** Black Bear's \$300,000 is all at risk, because Riley paid for the stock and made the loan with his own money. At Panda, the seller's note is nonrecourse debt that is not qualified nonrecourse financing, because financing from the seller of the property never is. Riley is at risk for \$60,000 (\$80,000 of basis less the \$20,000 seller note), so **\$20,000 is suspended under §465**. This correction does not change the 2026 deduction, because the passive rules would have stopped the \$20,000 anyway, but it changes which carryforward holds it and when it can come back.

**Passive (message 2).** Panda's loss is passive because it comes from a rental activity, and as a limited partner Riley cannot use the \$25,000 allowance for active participation. Interest and dividends are portfolio income, which is never passive. Only the rental house's \$25,000 is passive income, so \$25,000 of Panda's \$60,000 is allowed and **\$35,000 is suspended under §469**. Black Bear's loss is nonpassive, because Riley materially participates.

**Excess business loss (message 3).** Wages are income from the trade or business of being an employee, which §461(l) leaves out.

| §461(l) computation | Amount |
|---|---:|
| Business deductions after §469 (\$300,000 + \$25,000) | \$325,000 |
| Business income (rental house) | (\$25,000) |
| Net business loss | \$300,000 |
| Threshold, single, 2026 | (\$256,000) |
| **Excess business loss** | **\$44,000** |

<Picture name="waiting-suitcase" />

The \$44,000 is added back on Riley's return through Form 461 and becomes part of his net operating loss carryforward to 2027. The rental house income and Panda's allowed passive loss cancel here, so the result would be the same if neither rental counted as a trade or business. At the 2027 threshold of \$264,000, the same facts would produce an excess business loss of \$36,000.

| Corrected | Black Bear | Panda | Total |
|---|---:|---:|---:|
| K-1 loss | \$340,000 | \$90,000 | \$430,000 |
| Suspended, basis | \$40,000 | \$10,000 | \$50,000 |
| Suspended, at-risk | \$0 | \$20,000 | \$20,000 |
| Suspended, passive | \$0 | \$35,000 | \$35,000 |
| Reaching §461(l) | \$300,000 | \$25,000 | \$325,000 |
| Excess business loss (NOL) | | | \$44,000 |
| **Allowed** | | | **\$281,000** |

The five amounts add back to the \$430,000 of K-1 losses. The draft overstated Riley's deductions by \$99,000: \$40,000 from the guarantee, \$15,000 from netting against portfolio income, and the \$44,000 excess business loss. Its adjusted gross income was a loss of \$40,000; the corrected figure is \$59,000 (\$180,000 + \$15,000 + \$120,000 + \$25,000 - \$281,000).

```drawing
id: FIG-TCP-00086
# Four limits hold back $149,000 of Riley's losses
text: Riley's $430,000 of losses as they pass the four limits. Basis stops $50,000, the at-risk limit $20,000, the passive activity limit $35,000, and the excess business loss limit $44,000. He deducts the other $281,000 in 2026.
bridge h=400 $
- (start) Losses on // the K-1s | 430000
- Basis | -50000
- At-risk | -20000
- Passive // activity | -35000
- Excess // business | -44000
- (total) green Deducted // in 2026 | 281000
[phone]
table Riley's losses | Amount
- On the K-1s | $430,000
- Basis | (50,000)
- At-risk | (20,000)
- Passive activity | (35,000)
- Excess business loss | (44,000)
- (total) Deducted in 2026 | $281,000
```

**Carryforwards (not flagged).** Each suspended amount comes back under its own rule, so it must be carried under its own limit:

| Carryforward to 2027 | Amount | Released when |
|---|---:|---|
| Black Bear, basis (§1366(d)) | \$40,000 | Riley has stock or debt basis again |
| Panda, basis (§704(d)) | \$10,000 | His outside basis increases |
| Panda, at-risk (§465) | \$20,000 | His amount at risk increases |
| Panda, passive (§469) | \$35,000 | He has passive income or sells the interest |
| Net operating loss (§461(l)) | \$44,000 | Deducted in 2027, up to 80% of taxable income |

<Picture name="empty-bucket" />

Panda's ending amount at risk is **zero**, not \$40,000. The amount at risk falls by the whole \$60,000 that cleared the at-risk limit, even though the passive rules suspended \$35,000 of it; otherwise the same dollars could clear the at-risk limit again next year. Riley's basis in Panda and in Black Bear's stock and debt also ends at zero.

<MultipleChoice id="MCQ-TCP-00432">

Limited partner Pat's 2026 Schedule K-1 from Panda Warehouses LP shows a \$50,000 net rental real estate loss. His outside basis before the loss is \$45,000, including a \$10,000 share of a bank mortgage that is qualified nonrecourse financing and a \$15,000 share of a nonrecourse note to the seller of a warehouse. His only other passive activity is a rental house with \$12,000 of net income, and he has \$20,000 of dividends. What amount of the loss is suspended under the passive activity rules for 2026?

- \$0
  > This counts the dividends as passive income. Dividends are portfolio income, which passive losses cannot offset.
- \$8,000
  > This leaves the bank mortgage out of the amount at risk. Qualified nonrecourse financing on real estate counts as at risk; only the seller note does not.
- [o] \$18,000
  > Of the \$30,000 that clears the basis and at-risk limits, \$12,000 offsets the rental house's passive income and the other \$18,000 is suspended.
- \$33,000
  > This counts the seller note as at risk, so \$45,000 reaches the passive limit. Seller financing is never qualified nonrecourse financing, so \$15,000 stops at the at-risk limit first.

The loss passes through the limits in order. Basis lets \$45,000 through and suspends \$5,000 under §704(d). The amount at risk is \$45,000 less the \$15,000 seller note, or \$30,000, so \$15,000 is suspended under §465. The \$30,000 left is passive, and as a limited partner Pat cannot use the \$25,000 allowance for active participation, so it offsets only the \$12,000 of passive income from the rental house; \$18,000 is suspended under §469. His amount at risk ends at zero, because it falls by the whole \$30,000 that cleared the at-risk limit.

```drawing
id: FIG-TCP-00600
# Three limits in a row, and each holds back a part
text: A running total: Loss on the K-1, $50,000; basis, minus $5,000; at risk, minus $15,000; passive activity, minus $18,000; deducted, $12,000. The $12,000 is as much as the rental house earned.
bridge h=360 $
- (start) Loss on // the K-1 | 50000
- Basis | -5000
- At risk | -15000
- Passive // activity | -18000
- (total) Deducted | 12000
small The $12,000 is as much as the rental house earned.
[phone]
table | Amount
- Loss on the K-1 | $50,000
- Basis | (5,000)
- At risk | (15,000)
- Passive activity | (18,000)
- (total) Deducted | $12,000
small The $12,000 is as much as the rental house earned.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00433">

Riley, who is single, had an excess business loss of \$44,000 for 2026, and he has no other net operating loss. For 2027, his taxable income computed without any net operating loss deduction and without the QBI deduction is \$50,000. What amount of net operating loss can Riley deduct in 2027?

- \$0
  > This treats the excess business loss as permanently disallowed. Section 461(l) only defers it: the excess becomes part of the net operating loss carried to the next year.
- \$35,200
  > This applies the 80% limit to the loss instead of to taxable income. The limit is 80% of taxable income computed without the NOL deduction.
- [o] \$40,000
  > The NOL deduction is limited to 80% of the \$50,000 of taxable income, and the other \$4,000 of the NOL carries to 2028.
- \$44,000
  > This deducts the whole carryforward. A net operating loss arising after 2017 can offset no more than 80% of taxable income in the year it is used.

An excess business loss is added back on Form 461 and becomes a net operating loss carryforward to the next year, where it follows the ordinary NOL rules rather than §461(l) again. For an NOL arising after 2017, the deduction is limited to 80% of taxable income computed without the NOL and QBI deductions: 80% × \$50,000 = \$40,000. Riley deducts \$40,000 in 2027 and carries the other \$4,000 forward with no time limit.

```drawing
id: FIG-TCP-00601
# The loss may cover 80% of the income, and no more
text: Bars to compare. Taxable income for 2027: $50,000: $40,000 (the 80% that a loss can cover) and $10,000 (taxed). The loss from 2026: $44,000: $40,000 (deducted in 2027) and $4,000 (carried on).
stack max=50000 Taxable income for 2027: $50,000
- green 40000 $40,000 ;; The 80% that a loss can cover
- gray 10000 $10,000 ;; Taxed
stack max=50000 The loss from 2026: $44,000
- green 40000 $40,000 ;; Deducted in 2027
- (hatch) 4000 $4,000 ;; Carried on
```

</MultipleChoice>

---

## Review Checklist {/* #review-checklist */}

- **Start from last year.** Beginning balances agree with the prior-year Form 7203, basis worksheet, and Form 6198, including any unrestored reduction in debt basis.
- **Tie the K-1.** Every box is on the schedule, including tax-exempt income and nondeductible expenses, and distributions agree with box 16, code D (Form 1120-S) or box 19 (Form 1065).
- **Value property correctly.** Contributions come in at adjusted basis less liabilities assumed. S corporation property distributions go out at FMV; partnership property distributions at the partnership's basis, limited to outside basis.
- **Test the debt.** S corporation debt basis comes only from direct loans. A partner's share follows item K1 and code D: recourse to the partner at risk, nonrecourse by profit shares, a partner's loan to the lender. Guaranteed payments are not basis.
- **Apply the order and the floor.** Increases, distributions, nondeductible expenses, losses; never below zero.
- **Look for gains off the K-1.** §357(c) gain, gain on repaying a reduced-basis loan, §731 gain on excess cash, and the disguised-sale analysis when a contribution and a distribution fall within two years.
- **Carry each suspended amount under its own limit.**

```drawing
id: FIG-TCP-00087
# Each file held an error that no message flagged
text: One error in each exercise that the software did not flag. The mortgage on Dana's land was $15,000 above her basis, which is taxed as gain. Jamie received $10,000 more cash and deemed cash than his basis, which is also gain. And Riley's carryforwards were added together, although each comes back under its own rule.
cards h=220
- ![farmland] Dana's land ;; Its mortgage is $15,000 // above her basis
- ![jar-over] Jamie's cash ;; It is $10,000 more // than his basis
- ![sorter] Riley's carryforwards ;; Each has a rule // of its own
```

:::tip[Exam Tips]

Simulations hand you a completed schedule with planted errors. The usual ones are losses taken before distributions, nondeductible expenses left out, a guaranteed loan counted as basis, a partner's loan shared by profit ratios, guaranteed payments added to basis, nonrecourse debt counted as at risk, passive losses netted against portfolio income, and wages counted as business income for §461(l). Expect at least one error that no message flags, and expect corrections to cascade: fixing a liability line can turn a deducted loss into a suspended one and a tax-free distribution into gain.

:::

<MultipleChoice id="MCQ-TCP-00434">

Alex owns all of the stock of Polar Inc., an S corporation. A reviewer is checking that Alex's 2026 return picks up every gain from his investment in Polar. Which of the following gains must Alex report even though it does not appear on his Schedule K-1 from Polar?

- Polar's gain on distributing appreciated land to him
  > Polar recognizes this gain under §311(b), and it passes through on the K-1 like any other corporate gain.
- [o] Gain on Polar's repayment of his reduced-basis loan
  > A loan repayment is a transaction between Polar and Alex, not a corporate item, so Alex computes the gain himself from his debt basis.
- Polar's gain on selling equipment used in its business
  > This is Polar's §1231 gain (and any depreciation recapture), which Polar reports on the K-1.
- Polar's gain on selling stock it held as an investment
  > This is Polar's capital gain, which passes through on the K-1 as a separately stated item.

Gains that Polar realizes on its own property pass through on the K-1, whatever their character. Gains that arise from Alex's own dealings with Polar do not: a §357(c) gain when he contributes property subject to liabilities in excess of its basis, capital gain on a distribution in excess of his stock basis, and gain when Polar repays a loan whose debt basis earlier losses have reduced. The K-1 reports the repayment itself (box 16, code E), but the gain comes from Alex's Form 7203.

```drawing
id: FIG-TCP-00602
# The K-1 shows Polar's gains, not Alex's own
text: On the K-1: Gains on property that Polar sold; Gains on property that Polar distributed. Only in Alex's own records: Repayment of a loan with reduced basis; Distributions above stock basis; Debt above the basis of contributed property.
buckets
- On the K-1
  - Gains on property // that Polar sold
  - Gains on property // that Polar distributed
- Only in Alex's own records
  - Repayment of a loan // with reduced basis
  - Distributions // above stock basis
  - Debt above the basis // of contributed property
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00435">

At the start of 2026, limited partner Jordan's amount at risk in Panda Warehouses LP is \$50,000, and his outside basis is \$65,000, including a \$15,000 share of a nonrecourse note to the seller of a warehouse. For 2026, his Schedule K-1 shows only a \$30,000 net rental real estate loss, and his share of Panda's liabilities does not change. His only other passive activity produces \$12,000 of net income. What amount at risk should Jordan's Form 6198 carry forward to 2027?

- [o] \$20,000
  > The whole \$30,000 loss clears the at-risk limit, so it reduces the amount at risk even though the passive rules suspend \$18,000 of it.
- \$35,000
  > This is Jordan's ending outside basis, which includes the seller note. The amount at risk leaves out nonrecourse debt that is not qualified nonrecourse financing.
- \$38,000
  > This reduces the amount at risk only by the \$12,000 Jordan deducts. It falls by every dollar that clears the at-risk limit, including the part the passive rules then suspend.
- \$50,000
  > This leaves the amount at risk unchanged, as if only contributions, distributions, and debt moved it. Losses that clear the at-risk limit reduce it, just as they reduce basis.

The loss clears basis (\$65,000) and the amount at risk (\$50,000) in full, then meets the passive limit: \$12,000 offsets Jordan's passive income, and \$18,000 is suspended under §469. Both running balances fall by the whole \$30,000 that cleared them, so his outside basis ends at \$35,000 and his amount at risk at \$20,000. Carrying \$38,000 forward would let \$18,000 of at-risk amount that this loss already used support a second loss.

```drawing
id: FIG-TCP-00603
# The whole loss uses up at-risk amount, deducted or not
text: A bar. Jordan's amount at risk: $50,000: $12,000 (deducted), $18,000 (suspended as passive) and $20,000 (carried to 2027).
stack max=50000 Jordan's amount at risk: $50,000
- gray 12000 $12,000 ;; Deducted
- dark 18000 $18,000 ;; Suspended as passive
- green 20000 $20,000 ;; Carried to 2027
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule |
|---|---|
| S corporation stock basis | Increases, distributions, nondeductible expenses, losses (Reg. §1.1367-1(f)); a §1.1367-1(g) election reverses the last two |
| S corporation debt basis | Direct loans only; a net increase restores it first; repaying a reduced-basis loan is gain |
| S corporation property | Contributions at basis less liabilities, with §357(c) gain on any excess; distributions at FMV |
| Partner outside basis | Same order; guaranteed payments have no effect; excess cash is §731 gain; property takes the lesser of inside or remaining outside basis |
| Partnership liabilities | Recourse to the partner at risk, nonrecourse by profit shares, a partner's loan to the lender; box 19, code D reports deemed distributions |
| Loss limits | Basis, at-risk, passive, then excess business loss (\$256,000, or \$512,000 joint, for 2026); each carryforward stays with its limit |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-TCP-00436">

Dana owns all of Sun Bear Outfitters Inc., an S corporation, and has elected to deduct losses before nondeductible expenses. For 2026, after all income items but before distributions, her stock basis is \$63,000, and her debt basis is \$30,000. Sun Bear distributes \$55,000 to her and reports \$3,000 of nondeductible expenses, a \$72,000 ordinary business loss, and \$8,000 of cash charitable contributions. What amount of the ordinary business loss is allowed under the basis limitation for 2026?

- \$7,200
  > This stops at stock basis. Losses and deductions in excess of stock basis reduce debt basis, so \$38,000 of basis is available.
- \$31,500
  > This is the result without the election, with the nondeductible expenses using \$3,000 of basis before the losses. The election lets the losses come first.
- [o] \$34,200
  > With the election, the losses meet \$38,000 of basis (\$8,000 of stock and \$30,000 of debt), which covers 47.5% of each loss item: 47.5% × \$72,000.
- \$38,000
  > This applies all of the basis to the ordinary loss. When basis falls short, it is spread pro rata over the loss and deduction items, including the charitable contributions.

Distributions still come before losses: \$63,000 - \$55,000 leaves \$8,000 of stock basis. The election (under Reg. §1.1367-1(g)) puts losses and deductions ahead of nondeductible expenses, so the \$80,000 of losses and deductions meets the \$8,000 of stock basis and the full \$30,000 of debt basis, \$38,000 in all, and \$38,000 / \$80,000 = 47.5% of each item is allowed: \$34,200 of the ordinary loss and \$3,800 of the charitable contributions. The \$3,000 of nondeductible expenses finds no basis left and carries over to 2027. The election moves \$3,000 of basis from the nondeductible expenses to the loss items.

```drawing
id: FIG-TCP-00604
# What is left for losses when they go before the expenses
text: A running total: Stock basis, $63,000; distributions, minus $55,000; debt basis, plus $30,000; left for losses, $38,000. That is 47.5% of the $80,000, so $34,200 of the $72,000 loss.
bridge h=360 $
- (start) Stock // basis | 63000
- Distributions | -55000
- Debt basis | +30000
- (total) Left for // losses | 38000
small That is 47.5% of the $80,000, so $34,200 of the $72,000 loss.
[phone]
table | Amount
- Stock basis | $63,000
- Distributions | (55,000)
- Debt basis | 30,000
- (total) Left for losses | $38,000
small That is 47.5% of the $80,000, so $34,200 of the $72,000 loss.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00437">

Dana owns all of Sun Bear Outfitters Inc., an S corporation with no accumulated E&P. She enters 2027 with no stock basis, no debt basis in its \$50,000 written note to her, and \$45,000 of losses suspended under the basis limit. For 2027, Sun Bear has \$60,000 of ordinary business income and no other items, distributes \$10,000 of cash to her, and repays \$25,000 of the note on December 31. What gain does Dana recognize on the repayment?

- \$0
  > This leaves the \$45,000 of carried-in losses out of the net increase, so it restores debt basis in full. Losses carried from 2026 are decreases of 2027 and shrink the net increase to \$5,000.
- \$17,500
  > This leaves the \$10,000 distribution out of the net increase. Distributions are among the year's decreases, so the net increase is \$5,000, not \$15,000.
- [o] \$22,500
  > The \$5,000 net increase restores debt basis to 10% of the note's face, so 90% of the \$25,000 repayment is gain.
- \$25,000
  > This treats every dollar repaid as gain, as it would be with no net increase. The year's \$5,000 net increase restores debt basis immediately before the repayment.

The net increase is the year's income less all of its decreases, including the distribution and the losses carried in: \$60,000 - \$10,000 - \$45,000 = \$5,000. It restores debt basis first, to \$5,000, immediately before the repayment. With \$5,000 of basis in a \$50,000 note, each dollar repaid carries 10 cents of basis, so \$2,500 of the \$25,000 is a tax-free recovery and \$22,500 is capital gain, because the loan is evidenced by a written note. Stock basis gets the other \$55,000 of income, the distribution reduces it to \$45,000, and the carried losses use all of it, so Dana deducts them in full.

```drawing
id: FIG-TCP-00605
# Only $5,000 of the year's income restores debt basis
text: Bars to compare. Income for 2027: $60,000: $10,000 (distribution), $45,000 (losses carried in) and $5,000 (left). The note: $50,000: $5,000 (basis) and $45,000 (no basis: gain when repaid). Half the note is repaid: $2,500 is tax-free, and $22,500 is gain.
stack max=60000 Income for 2027: $60,000
- gray 10000 $10,000 ;; Distribution
- gray 45000 $45,000 ;; Losses carried in
- green 5000 $5,000 ;; Left
stack max=60000 The note: $50,000
- green 5000 $5,000 ;; Basis
- (hatch) 45000 $45,000 ;; No basis: gain when repaid
small Half the note is repaid: $2,500 is tax-free, and $22,500 is gain.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00438">

Jamie, the general partner of Grizzly Partners LP, and Sarah, its limited partner, share profits, losses, and excess nonrecourse liabilities 50/50. During 2026, Grizzly refinances an \$80,000 recourse line of credit, on which Jamie alone bears the economic risk of loss, with an \$80,000 nonrecourse loan; Jamie contributes a lot subject to a \$20,000 nonrecourse mortgage, also shared 50/50; and Sarah lends Grizzly \$30,000 on a note on which no other partner is liable. Its only other debt, a \$100,000 nonrecourse mortgage, does not change. By what amount does Sarah's share of Grizzly's liabilities increase during 2026?

- \$40,000
  > This makes no entry for the refinancing, as Grizzly's preparer did, because total debt did not change. Sarah's share rose by half of the new \$80,000 nonrecourse loan.
- \$65,000
  > This shares Sarah's loan 50/50. A loan from a partner on which no other partner is liable is allocated entirely to the lender.
- \$70,000
  > This leaves out Sarah's half of the \$20,000 mortgage on the lot Jamie contributed. Once Grizzly holds the lot, the mortgage is a partnership nonrecourse liability shared 50/50.
- [o] \$80,000
  > Sarah gains half of the refinanced loan (\$40,000), half of the lot mortgage (\$10,000), and all of her own loan (\$30,000).

Sarah's share starts at \$50,000, half of the building mortgage; the recourse line was all Jamie's. Refinancing it with nonrecourse debt moves half of it to Sarah (\$40,000), the lot mortgage adds \$10,000, and her own loan is allocated entirely to her (\$30,000), so her share rises by \$80,000 to \$130,000. The increase is treated as a contribution of money that raises her outside basis. Jamie's share, by contrast, falls from \$130,000 to \$100,000.

```drawing
id: FIG-TCP-00606
# Three changes each give Sarah more of the debt
text: A running total: Half of the old mortgage, $50,000; half of the new loan, plus $40,000; half of the lot's mortgage, plus $10,000; all of Sarah's loan, plus $30,000; Sarah's share, $130,000. Up $80,000. Jamie alone bore the old line of credit.
bridge h=360 $
- (start) Half of the // old mortgage | 50000
- Half of the // new loan | +40000
- Half of the // lot's mortgage | +10000
- All of // Sarah's loan | +30000
- (total) Sarah's // share | 130000
small Up $80,000. Jamie alone bore the old line of credit.
[phone]
table | Amount
- Half of the old mortgage | $50,000
- Half of the new loan | 40,000
- Half of the lot's mortgage | 10,000
- All of Sarah's loan | 30,000
- (total) Sarah's share | $130,000
small Up $80,000. Jamie alone bore the old line of credit.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00439">

A reviewer is checking how four draft basis schedules value land that moved between owners and their pass-through entities during 2026. None of the land is subject to a liability, and none of the transfers is part of a disguised sale or a liquidation. Which entry is correct?

- [o] Stock basis reduced by the FMV of land the S corporation distributed
  > A distribution of property by an S corporation reduces stock basis by the property's FMV, after the corporation's §311(b) gain on any appreciation has passed through.
- Outside basis reduced by the FMV of land the partnership distributed
  > A partnership distribution of property reduces outside basis by the partnership's basis in the property, limited to the partner's remaining outside basis, not by its FMV.
- Stock basis increased by the FMV of land contributed to the S corporation
  > A contribution to an S corporation adds the property's adjusted basis to stock basis, not its FMV, so the built-in gain stays in the property.
- Outside basis increased by the FMV of land contributed to the partnership
  > A contribution to a partnership adds the property's adjusted basis to outside basis under §722, not its FMV.

Contributions to either kind of entity come in at the property's adjusted basis, less any liabilities assumed, so the built-in gain stays with both the owner's basis and the entity's basis in the property. Distributions differ. An S corporation recognizes gain on distributing appreciated property, which passes through and raises stock basis, and the distribution then reduces stock basis by the property's FMV, which becomes the shareholder's basis in it. A partnership recognizes no gain, and the partner takes the property at the partnership's basis, limited to outside basis; that same amount comes off outside basis.

```drawing
id: FIG-TCP-00607
# Land goes in at basis, and how it comes out differs
text: A table. Put in by an owner, S corporation: At its basis; Partnership: At its basis. Gain when paid out, S corporation: Yes; Partnership: No. Taken off the owner's basis, S corporation: Its FMV; Partnership: The partnership's basis.
table Land | S corporation | Partnership
- Put in by an owner | At its basis | At its basis
- Gain when paid out | Yes | No
- (total) Taken off the owner's basis | __Its FMV__ | The partnership's basis
[phone]
table Land | S corp. | Partnership
- Put in | At basis | At basis
- Gain, paid out | Yes | No
- (total) Comes off | __At FMV__ | At basis
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00440">

Limited partner Riley enters 2027 with an outside basis of zero in Panda Warehouses LP and Panda losses of \$10,000 suspended under the basis limit, \$20,000 under the at-risk rules, and \$35,000 under the passive activity rules. In 2027, Panda, which has no income or loss, replaces a nonrecourse note to the seller of a warehouse with a bank mortgage that is qualified nonrecourse financing; Riley's share of the debt stays at \$20,000. He also has \$25,000 of net income from a rental house, \$180,000 of wages, and \$15,000 of interest and dividends. What amount of Panda's losses remains suspended under the passive activity rules at the end of 2027?

- \$5,000
  > This applies the \$25,000 allowance for active participation on top of the house income. A limited partner cannot use the allowance, and Riley's income would phase it out anyway.
- \$10,000
  > This leaves the \$20,000 under the at-risk limit. The refinancing puts \$20,000 more at risk, so that loss moves on to the passive limit.
- \$15,000
  > This counts Riley's \$15,000 of interest and dividends as passive income. Portfolio income never absorbs passive losses.
- [o] \$30,000
  > The \$20,000 released from the at-risk limit joins the \$35,000 of passive losses, and the house's \$25,000 of passive income absorbs \$25,000 of the \$55,000.

Replacing the seller note with qualified nonrecourse financing leaves Riley's basis unchanged, so the \$10,000 suspended under §704(d) stays suspended, but it increases his amount at risk by \$20,000. That releases the \$20,000 suspended under §465, which then meets the passive limit along with the \$35,000 already carried there: \$55,000 of passive losses against \$25,000 of passive income from the rental house. Riley deducts \$25,000, and \$30,000 remains suspended under §469. His wages and portfolio income cannot absorb passive losses, and as a limited partner he cannot use the \$25,000 allowance.

```drawing
id: FIG-TCP-00608
# Freed by one limit, the $20,000 meets the next
text: Bars to compare. Losses that reach the passive limit: $55,000: $35,000 (already waiting there) and $20,000 (freed by the mortgage). What becomes of them in 2027: $25,000 (deducted against rent) and $30,000 (still suspended).
stack max=55000 Losses that reach the passive limit: $55,000
- gray 35000 $35,000 ;; Already waiting there
- dark 20000 $20,000 ;; Freed by the mortgage
stack max=55000 What becomes of them in 2027
- gray 25000 $25,000 ;; Deducted against rent
- green 30000 $30,000 ;; Still suspended
```

</MultipleChoice>
