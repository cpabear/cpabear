---
uid: tcp-how-to-review-basis-schedules
description: "How to review S corporation and partner basis schedules step by step, with the rules to check. Free TCP chapter with practice questions."
---

# How to Review Basis Schedules

<Picture name="loss-four-hurdles" />

A basis schedule is the running record of an owner's investment in a pass-through entity, and it settles three things that end up on the owner's return: how much of the owner's share of a loss is deductible, whether a distribution is taxable, and what a loan repayment produces. Software builds most of the schedule from the Schedule K-1, but a contribution of mortgaged property, a loan, a guarantee, and last year's carryforwards come from other documents, and staff often key them by hand. That is where the errors are. The TCP blueprint asks you to find them, at the Analysis skill level, in an S corporation shareholder's stock and debt basis schedules, a partner's basis schedule, and an individual's split of a pass-through loss among the amounts suspended under the at-risk rules, the amounts suspended under the passive activity rules, and the amount allowed.

<Picture name="checklist" />

This page gives you the method and the rules for that review. It starts with how to work a basis schedule: tie each line to its source, rebuild the order of the adjustments, check the carryforwards, and trace each correction to the return, then cross-check a partner's basis against the K-1. A reference of the rules a reviewer checks follows: S corporation stock and debt basis, a partner's outside basis and share of partnership liabilities, the four loss limits, and what becomes of suspended losses in later years. The rules are taught in [S Corporations](./s-corporations.md), [Partnerships](./partnerships.md), and [Passive Activity and At-Risk Loss Limitations](../passive-activity-and-at-risk-loss-limitations/passive-activity-and-at-risk-loss-limitations.md); this page gathers them in the form a reviewer uses. The next page, [Review Exercise: Basis Schedules](./reviewing-basis-schedules.md), puts the method to work on three draft schedules with planted errors.

---

## The Review, Step by Step {/* #how-to-review-a-basis-schedule */}

<Picture name="notes-check" />

A basis schedule is a roll-forward: a beginning balance, increases, decreases, and an ending balance. Errors come from three places: a line that does not match its source document, lines applied in the wrong order, and beginning balances or carryforwards that do not match last year's schedule. Work every schedule the same way:

1. **Tie every line to a source document.** The K-1 supports income, loss, deductions, tax-exempt income, nondeductible expenses, and distributions. Everything else needs its own document: the deed and assumption agreement for contributed property, the note or loan agreement for a loan, the guarantee, the partnership agreement for profit shares and debt sharing, and the statement attached to the K-1 for property distributed.
2. **Rebuild the order.** Basis never goes below zero, so the order of the adjustments decides what is taxable and what is deductible. Recompute the schedule in the order the regulations require and compare.
3. **Check the carryforwards.** Beginning stock basis, debt basis, outside basis, and the amount at risk should equal last year's ending balances, and each suspended loss should be carried under the limit that suspended it.
4. **Trace each correction to the return.** A basis error almost always changes something reported: a gain on Form 8949, a loss on Schedule E, a carryforward. Note the form and the amount.

Two shortcuts never substitute for this work. Item L of a partner's K-1 is a tax-basis capital account, which leaves out the partner's share of liabilities, so it is a cross-check, not a basis figure. And a schedule forced to agree with something by plugging a line is still wrong.

```drawing
id: FIG-TCP-00077
# Errors come from three places
text: Three places where errors in a basis schedule come from. A line that does not match its source document. Lines that are applied in the wrong order. And a beginning balance or a carryforward that does not match last year's schedule.
cards h=220
- ![invoice] Its source ;; A line does not match // its document
- ![sorting] The order ;; Lines are applied // in the wrong order
- ![filing-cabinet] Last year ;; A balance does not // match the old schedule
```

<MultipleChoice id="MCQ-TCP-00391">

Kim owns all of the stock of Cub Inc., an S corporation. A reviewer is tying each line of Kim's draft 2026 Form 7203 to its source. Which line must be supported by a document other than Kim's Schedule K-1 from Cub?

- Tax-exempt interest that increases stock basis
  > Box 16, code A of the K-1 reports tax-exempt interest, so the K-1 itself supports this line.
- Nondeductible expenses that reduce stock basis
  > Box 16, code C of the K-1 reports nondeductible expenses, so the K-1 supports this line.
- Nondividend distributions that reduce stock basis
  > Box 16, code D of the K-1 reports distributions, with an attached statement for any property, so the K-1 supports this line.
- [o] Debt basis from the loan Kim made to Cub
  > The K-1 does not report loans from shareholders. Debt basis needs the note or loan agreement, evidence that Kim advanced her own money, and last year's Form 7203 for any reduction.

The K-1 supports the items Cub passes through: income, losses, deductions, tax-exempt income, nondeductible expenses, and distributions. A shareholder loan is a transaction between Kim and Cub, so the reviewer ties debt basis to the note, the bank record showing that Kim made the advance, and the prior-year Form 7203, which shows whether earlier losses reduced it. The K-1 reports repayments of shareholder loans (box 16, code E), but not the loans themselves.

```drawing
id: FIG-TCP-00460
# The loan is the one line with no box on the K-1
text: A table. Tax-exempt interest: K-1, box 16, code A. Nondeductible expenses: K-1, box 16, code C. Distributions: K-1, box 16, code D. Debt basis: The note and the bank record.
table Line of Form 7203 | What supports it
- Tax-exempt interest | K-1, box 16, code A
- Nondeductible expenses | K-1, box 16, code C
- Distributions | K-1, box 16, code D
- Debt basis | __The note and the bank record__
[phone]
table Line | Support
- Tax-exempt interest | K-1, code A
- Nondeductible expenses | K-1, code C
- Distributions | K-1, code D
- Debt basis | __Note, bank record__
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00392">

Sam owns all of Grizzly Inc., an S corporation with no accumulated E&P. At the start of 2026, his basis is \$5,000 in the stock and \$20,000 in a note from Grizzly. For 2026, Grizzly has \$3,000 of tax-exempt interest and a \$10,000 ordinary business loss and distributes \$12,000 of cash to Sam. The staff's draft applies the loss before the distribution and reports a \$12,000 gain. What amount of capital gain should Sam recognize on the distribution?

- \$0
  > This lets the distribution reduce debt basis once stock basis runs out. Distributions reduce only stock basis, and any excess over stock basis is capital gain, even when debt basis remains.
- [o] \$4,000
  > The tax-exempt interest raises stock basis to \$8,000 before the distribution, so \$4,000 of the \$12,000 exceeds it. The loss comes last and reduces debt basis.
- \$7,000
  > This leaves out the \$3,000 of tax-exempt interest. Tax-exempt income increases stock basis at step 1, before distributions.
- \$12,000
  > This is the draft's figure: it lets the loss use up stock basis first. Distributions reduce basis before losses do.

Rebuilt in the required order, Sam's stock basis is \$5,000 + \$3,000 = \$8,000 before the distribution. The \$12,000 distribution takes it to zero, and the \$4,000 excess is capital gain. The \$10,000 loss then meets zero stock basis and reduces debt basis from \$20,000 to \$10,000, so Sam deducts all of it. The draft overstated the gain by \$8,000 and left debt basis at \$18,000 instead of \$10,000, which would overstate the basis available for later losses and understate the gain if Grizzly repays the note.

```drawing
id: FIG-TCP-00461
# Before the loss, $8,000 of the cash is tax-free
text: Bars to compare. Stock basis before the cash: $8,000: $5,000 (at the start) and $3,000 (tax-exempt interest). Cash to Sam: $12,000: $8,000 (tax-free) and $4,000 (capital gain). The loss comes last and uses the basis in the note.
stack max=12000 Stock basis before the cash: $8,000
- gray 5000 $5,000 ;; At the start
- gray 3000 $3,000 ;; Tax-exempt interest
stack max=12000 Cash to Sam: $12,000
- gray 8000 $8,000 ;; Tax-free
- green 4000 $4,000 ;; Capital gain
small The loss comes last and uses the basis in the note.
```

</MultipleChoice>

### Cross-Checking a Partner's Basis With the K-1 {/* #cross-checking-a-partners-basis-with-the-k-1 */}

<Picture name="marked-return" />

Item L cannot replace a partner's basis schedule, but it is the fastest test of one. A tax-basis capital account starts with the money and the adjusted basis of property the partner contributed, net of any liabilities the partnership assumed. It adds the partner's share of income and subtracts losses, deductions, and distributions (money at its amount, property at the partnership's basis). Outside basis moves with the same items and also includes the partner's share of liabilities. So, as a rule, a partner's outside basis equals the ending capital in item L plus the share of liabilities in item K1, and a schedule that misses that sum needs an explanation.

Three explanations are legitimate. First, a partner who bought or inherited the interest starts with a basis of cost or value plus the share of liabilities, while the capital account generally carries over from the former partner. Second, a loss suspended under §704(d) reduces capital in full, and capital can go below zero, while basis stops at zero. Third, a distribution of more money than the partner's basis, or of property whose basis to the partnership exceeds the basis the partner has left, reduces capital by the full amount while basis stops at zero. Any other difference usually points to an error on the schedule.

> **Example:** Kim's item L shows ending capital of \$12,000, and item K1 shows \$18,000 of liabilities, but her draft basis schedule ends at \$36,000. She has been a partner since the partnership was formed, and none of her losses or distributions has ever exceeded her basis. Her basis should be \$30,000, so the reviewer traces the \$6,000 difference to a line on the schedule.

```drawing
id: FIG-TCP-00078
# Kim's draft basis is $6,000 too high
text: Kim's basis in two bars on one scale. Her K-1 supports $30,000: $12,000 of ending capital from item L and $18,000 of liabilities from item K1. Her draft schedule shows $36,000, so $6,000 has no explanation, and the reviewer traces it.
stack max=36000 What the K-1 supports: $30,000
- gray 12000 $12,000 ;; Capital, item L
- gray 18000 $18,000 ;; Liabilities, item K1
stack max=36000 Kim's draft schedule: $36,000
- gray 30000 $30,000 ;; Supported
- green 6000 $6,000 ;; To trace
```

<MultipleChoice id="MCQ-TCP-00393">

On January 1, 2026, Kim buys Sam's entire interest in Kodiak Partners for \$70,000 of cash, when his tax-basis capital account is \$40,000 and his share of Kodiak's liabilities is \$20,000. Kim's 2026 Schedule K-1 shows \$10,000 of ordinary business income, \$5,000 of cash distributions, ending capital in item L of \$45,000, and an ending share of liabilities in item K1 of \$20,000. What is Kim's outside basis at December 31, 2026?

- \$45,000
  > This takes the capital account in item L as basis. Tax capital leaves out the partner's share of liabilities, and for a purchased interest it carries over from the seller.
- \$65,000
  > This adds item K1 to item L, the cross-check that works for a partner who contributed for her interest. Kim's basis started at her cost, so it exceeds the sum by the \$30,000 she paid above Sam's capital account.
- \$75,000
  > This starts from Kim's \$70,000 cost but leaves out the \$20,000 share of Kodiak's liabilities she took over, which is part of the cost of a partnership interest.
- [o] \$95,000
  > Kim's basis starts at her \$70,000 cost plus her \$20,000 share of liabilities, rises by the \$10,000 of income, and falls by the \$5,000 distribution.

A buyer's outside basis starts at the cost of the interest, which includes the share of partnership liabilities the buyer takes on: \$70,000 + \$20,000 = \$90,000. The year's income raises it to \$100,000, and the distribution lowers it to \$95,000. Item L tells a different story because Kim's capital account carried over from Sam: \$40,000 + \$10,000 - \$5,000 = \$45,000. Item L plus item K1 is \$65,000, and the \$30,000 difference is exactly what Kim paid above Sam's capital account (\$70,000 - \$40,000), so the reviewer accepts it once the purchase agreement supports the price.

```drawing
id: FIG-TCP-00462
# The $30,000 gap is what Kim paid over Sam's capital
text: A table. Price, or Sam's capital, Outside basis: $70,000; Items L and K1: $40,000. Share of liabilities, Outside basis: 20,000; Items L and K1: 20,000. Income, Outside basis: 10,000; Items L and K1: 10,000. Cash, Outside basis: (5,000); Items L and K1: (5,000). At year-end, Outside basis: $95,000; Items L and K1: $65,000.
table Kim's 2026 | Outside basis | Items L and K1
- Price, or Sam's capital | $70,000 | $40,000
- Share of liabilities | 20,000 | 20,000
- Income | 10,000 | 10,000
- Cash | (5,000) | (5,000)
- (total) At year-end | $95,000 | $65,000
[phone]
table | Basis | L and K1
- Price, or capital | $70,000 | $40,000
- Liabilities | 20,000 | 20,000
- Income | 10,000 | 10,000
- Cash | (5,000) | (5,000)
- (total) Year-end | $95,000 | $65,000
```

</MultipleChoice>

---

## Reference: The Rules a Reviewer Checks {/* #reference-the-rules-a-reviewer-checks */}

### S Corporation Stock Basis {/* #s-corporation-stock-basis */}

A shareholder's stock basis rises with everything the corporation earns and falls with everything it pays out or loses. The regulations fix the order (Reg. §1.1367-1(f)), and Form 7203 follows it line by line:

| Step | Adjustment | Form 7203 |
|---|---|---|
| 1 | Increases: contributions, all income items, tax-exempt income | Lines 2 and 3 |
| 2 | Distributions that are not dividends | Line 6 |
| 3 | Nondeductible expenses that are not capital expenditures | Line 8a |
| 4 | Losses and deductions | Line 11 |

<Picture name="scorp-basis-waterfall" />

A nondividend distribution in excess of stock basis is capital gain. Losses and deductions in excess of stock basis go to debt basis, and when the two together cannot absorb them all, the allowed amount is spread pro rata over the loss and deduction items and the rest carries forward with its character (Form 7203, Part III). A shareholder can elect to take losses before nondeductible expenses (Reg. §1.1367-1(g)); nondeductible expenses that then exceed stock and debt basis carry over, the election binds later years, and Form 7203 has a checkbox for it (item E).

Two property rules come up in almost every review. Property [contributed](./s-corporations.md#contributions-of-noncash-property) under §351 adds its adjusted basis minus any liabilities the corporation assumes; if the liabilities exceed the basis, the excess is §357(c) gain to the shareholder, and the new stock takes a zero basis rather than a negative one. A [distribution](./s-corporations.md#distributions-of-noncash-property) of appreciated property produces corporate gain under §311(b) that passes through first, and then the distribution reduces basis at the property's **FMV**.

<MultipleChoice id="MCQ-TCP-00394">

Alex owns all of Polar Inc., an S corporation with no accumulated E&P, and his stock basis at the start of 2026 is \$10,000. He has made no loans to Polar but has guaranteed its \$10,000 bank loan, on which he has paid nothing. His 2026 Schedule K-1 shows the following:

| Item | Amount |
|---|---:|
| Ordinary business loss | (\$20,000) |
| Interest income | 5,000 |
| Tax-exempt interest | 1,000 |
| Nondeductible expenses (a penalty) | 2,000 |
| Cash distributions | 8,000 |

Alex has not elected to deduct losses before nondeductible expenses. What amount of the loss can he deduct for 2026 under the basis limitation?

- [o] \$6,000
  > The income items raise basis to \$16,000, the distribution reduces it to \$8,000, and the nondeductible expenses to \$6,000, which is all the loss can use.
- \$8,000
  > This leaves out the \$2,000 of nondeductible expenses. Without the election, they reduce basis after distributions and before losses.
- \$14,000
  > This takes the loss before the distribution, the order that applied before 1997. Distributions now reduce basis before losses do.
- \$16,000
  > This counts the \$10,000 guarantee as debt basis. A guarantee creates debt basis only when, and to the extent, Alex pays the bank.

Alex's stock basis is \$10,000 + \$5,000 of interest + \$1,000 of tax-exempt interest = \$16,000 before distributions. The \$8,000 distribution is tax-free and reduces basis to \$8,000, and the \$2,000 penalty reduces it to \$6,000. Only \$6,000 of the \$20,000 loss is deductible; the other \$14,000 is suspended and carried forward. Alex has no debt basis to absorb it, because guaranteeing Polar's bank loan is not an economic outlay.

```drawing
id: FIG-TCP-00463
# Cash and the penalty come before the loss
text: A running total: Start, $10,000; interest, plus $5,000; tax-exempt interest, plus $1,000; cash, minus $8,000; penalty, minus $2,000; left for the loss, $6,000.
bridge h=360 $
- (start) Start | 10000
- Interest | 5000
- Tax-exempt // interest | 1000
- Cash | -8000
- Penalty | -2000
- (total) Left for // the loss | 6000
[phone]
table | Amount
- Start | $10,000
- Interest | 5,000
- Tax-exempt interest | 1,000
- Cash | (8,000)
- Penalty | (2,000)
- (total) Left for the loss | $6,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00395">

Dana owns all of Polar Inc., an S corporation with no accumulated E&P, and has elected to deduct losses before nondeductible expenses. At the start of 2026, she has \$30,000 of stock basis and no debt basis. For 2026, Polar has \$10,000 of interest income, \$6,000 of nondeductible expenses, and a \$32,000 ordinary business loss and distributes \$15,000 of cash. How much of the loss can Dana deduct for 2026, and how much of the nondeductible expenses carries over to 2027, respectively?

- \$15,000; \$6,000
  > This skips the \$10,000 of interest income. Income increases stock basis first, so \$25,000 is left after the distribution.
- \$19,000; \$0
  > This is the result without the election, when nondeductible expenses reduce basis before losses. The election reverses those two steps.
- \$25,000; \$0
  > This takes the loss first but lets the unabsorbed nondeductible expenses disappear. Under the election, the excess carries over to later years.
- [o] \$25,000; \$6,000
  > Basis is \$25,000 after the interest income and the distribution. Under the election the loss uses it all, and the \$6,000 of nondeductible expenses carries over.

Income comes first: \$30,000 + \$10,000 = \$40,000. The \$15,000 distribution reduces basis to \$25,000. The election under Reg. §1.1367-1(g) puts losses before nondeductible expenses, so Dana deducts \$25,000 of the \$32,000 loss and carries \$7,000 forward. The nondeductible expenses find no basis left, and under the election they carry over and are treated as nondeductible expenses of 2027. The election helps when nondeductible expenses would otherwise use up basis that could support a deduction, and once made, it binds later years.

```drawing
id: FIG-TCP-00464
# The loss takes the last basis, so the expenses wait
text: Bars to compare. Basis with the year's interest: $40,000: $15,000 (cash) and $25,000 (loss deducted). No basis left for: $7,000 (loss) and $6,000 (expenses).
stack max=40000 Basis with the year's interest: $40,000
- gray 15000 $15,000 ;; Cash
- green 25000 $25,000 ;; Loss deducted
stack max=40000 No basis left for
- (hatch) 7000 $7,000 ;; Loss
- (hatch) 6000 $6,000 ;; Expenses
```

</MultipleChoice>

#### Basis by Share When Part of the Stock Is Sold {/* #basis-by-share-when-part-of-the-stock-is-sold */}

<Picture name="equal-shares" />

Form 7203 shows one stock basis, but the regulations keep basis share by share, and the difference shows up when a shareholder who bought shares at different times and prices sells some of them. Each item of income, loss, deduction, and distribution is spread over the shares equally, so every share gets the same adjustment. If a decrease is larger than a share's basis, the excess neither disappears nor waits: it reduces the basis of the shareholder's other shares, in proportion to their remaining basis (Reg. §1.1367-1(c)(3)). When a shareholder sells shares during the year, the year's adjustments for those shares take effect immediately before the sale (Reg. §1.1367-1(d)(1)), so the gain reflects the income and losses allocated to the shares sold. A reviewer who sees a partial sale therefore asks for the basis of each block, not just the total.

> **Example:** Sam owns 100 shares of Grizzly Inc. that he bought for \$2,000 and 100 shares he bought later for \$18,000. Grizzly allocates him a \$10,000 loss, \$5,000 to each block. The first block absorbs \$2,000, and its \$3,000 excess reduces the second block, which ends at \$18,000 - \$5,000 - \$3,000 = \$10,000. Sam deducts the whole loss, because his total basis was \$20,000. If he sells the second block for \$12,000 the next year, his gain is \$2,000, not the \$1,000 loss that a schedule leaving the second block at \$13,000 would show.

<MultipleChoice id="MCQ-TCP-00396">

Kim owns 200 shares of Polar Inc., an S corporation in which she materially participates: 100 bought in 2019 for \$6,000 and 100 bought in 2024 for \$44,000. She has no debt basis. For 2026, Polar allocates her a \$20,000 ordinary business loss and no other items. On January 2, 2027, she sells the 100 shares bought in 2024 for \$36,000, and Polar has no items for 2027. What gain should Kim recognize on the sale?

- \$2,000
  > This charges each block its \$10,000 half of the loss but leaves the 2019 block's \$4,000 excess with that block. The excess reduces the basis of Kim's other shares.
- [o] \$6,000
  > The 2024 shares absorb their own \$10,000 of the loss and the \$4,000 the 2019 shares could not, so their basis is \$30,000.
- \$9,600
  > This spreads the loss over the blocks in proportion to their basis. Items are allocated equally per share; only the excess over a share's basis moves by relative basis.
- \$21,000
  > This uses an average basis for all 200 shares (\$30,000 / 200 × 100 = \$15,000). Each share keeps its own basis, so the shares sold carry their own cost.

Each block of 100 shares takes half of the \$20,000 loss, or \$10,000. The 2019 shares have only \$6,000 of basis, so they go to zero, and the \$4,000 excess reduces the basis of Kim's other shares under Reg. §1.1367-1(c)(3). The 2024 shares end 2026 at \$44,000 - \$10,000 - \$4,000 = \$30,000, and Kim deducts the whole loss, since her total basis of \$50,000 covers it. Selling those shares for \$36,000 produces a \$6,000 long-term capital gain, and the 2019 shares she keeps have a basis of zero.

```drawing
id: FIG-TCP-00465
# What the old shares cannot absorb moves to the new ones
text: A table. Basis, Bought 2019: $6,000; Bought 2024: $44,000. Half of the loss, Bought 2019: (10,000); Bought 2024: (10,000). Excess moves over, Bought 2019: 4,000; Bought 2024: (4,000). Basis after 2026, Bought 2019: $0; Bought 2024: $30,000. Selling the 2024 block for $36,000 leaves $6,000 of gain.
table Block of 100 shares | Bought 2019 | Bought 2024
- Basis | $6,000 | $44,000
- Half of the loss | (10,000) | (10,000)
- Excess moves over | 4,000 | __(4,000)__
- (total) Basis after 2026 | $0 | $30,000
small Selling the 2024 block for $36,000 leaves $6,000 of gain.
[phone]
table 100 shares | 2019 | 2024
- Basis | $6,000 | $44,000
- Half the loss | (10,000) | (10,000)
- Excess moves | 4,000 | __(4,000)__
- (total) Left | $0 | $30,000
small Selling the 2024 block for $36,000 leaves $6,000 of gain.
```

</MultipleChoice>

### S Corporation Debt Basis {/* #s-corporation-debt-basis */}

<Picture name="basis-two-way-tanks" />

Only a loan the shareholder makes directly to the corporation creates debt basis. Nondeductible expenses, losses, and deductions reduce it once stock basis is zero; distributions never do. The reduction is reversed only by a **net increase**: the amount by which the year's income items exceed all of the year's decreases, including distributions, nondeductible expenses, losses, and losses carried in from earlier years (Reg. §1.1367-2(c)). A net increase restores debt basis first, up to the loan's face amount, before it increases stock basis. If the corporation repays a loan whose basis is still reduced, part of each dollar repaid is gain, capital gain if the loan is evidenced by a written note and ordinary income if it is an open account advance (see [S Corporations](./s-corporations.md#restoring-debt-basis-and-repayments)).

> **Example:** Alex lent Polar Inc. \$40,000 on a written note. Losses in earlier years used up his stock basis and reduced his debt basis to \$10,000. In 2026 Polar earns \$50,000 of ordinary income and distributes \$20,000. The net increase is \$30,000 (\$50,000 - \$20,000), and it all goes to debt basis, restoring it to \$40,000; stock basis ends where it began, at zero (\$50,000 - \$20,000 - \$30,000). Now change the facts: Polar has no income in 2026 and repays \$20,000 of the note. Alex's \$10,000 of debt basis is one-quarter of the \$40,000 balance, so one-quarter of the repayment (\$5,000) is tax-free and **\$15,000 is capital gain**. His debt basis falls to \$5,000 on the remaining \$20,000 balance.

```drawing
id: FIG-TCP-00079
# With a quarter of the basis left, a quarter is tax-free
text: Alex's $40,000 note from Polar in two bars. Losses have used $30,000 of its basis, so $10,000, a quarter, is left. When Polar repays $20,000, a quarter of the repayment, $5,000, is tax-free and $15,000 is capital gain. The other $20,000 is still owed.
stack max=40000 Basis in the $40,000 note
- gray 10000 $10,000 ;; Left
- (hatch) 30000 $30,000 ;; Used by losses
stack max=40000 Polar repays $20,000
- gray 5000 $5,000 ;; Tax-free
- green 15000 $15,000 ;; Capital gain
- (hatch) 20000 $20,000 ;; Still owed
```

<MultipleChoice id="MCQ-TCP-00397">

Jordan lent Bear Co., his wholly owned S corporation, \$50,000 on a written note. At the start of 2026, after earlier losses, his stock basis is zero and his debt basis is \$20,000. For 2026, Bear Co. has \$24,000 of ordinary business income and no other items and distributes \$9,000 of cash to Jordan. On December 31, 2026, it repays \$30,000 of the note. What amount of gain should Jordan recognize on the repayment?

- \$0
  > This treats the repayment as tax-free because it is less than the restored debt basis of \$35,000. While debt basis is below the note's face, each dollar repaid carries a proportionate share of gain.
- \$3,600
  > This restores debt basis by the full \$24,000 of income. Only the net increase, the income less the \$9,000 distribution, restores debt basis.
- [o] \$9,000
  > The \$15,000 net increase restores debt basis to \$35,000, which is 70% of the \$50,000 face, so 30% of the \$30,000 repayment is gain.
- \$18,000
  > This uses the \$20,000 debt basis from the start of the year. A net increase in the year of a repayment restores debt basis immediately before the repayment.

The net increase for 2026 is the \$24,000 of income less the \$9,000 distribution, or \$15,000, and it restores debt basis first, from \$20,000 to \$35,000. Stock basis gets the rest of the income (\$24,000 - \$15,000 = \$9,000), so the distribution is tax-free and stock basis ends at zero. On the repayment, \$30,000 × \$35,000 / \$50,000 = \$21,000 is a tax-free recovery of basis and \$9,000 is gain, capital gain because the loan is evidenced by a written note. Jordan's debt basis in the \$20,000 still owed is \$14,000.

```drawing
id: FIG-TCP-00466
# Income rebuilds the note's basis first, to 70% of its face
text: Bars to compare. Income: $24,000: $15,000 (to the note's basis: $35,000 of $50,000) and $9,000 (to stock, for the cash). Repayment: $30,000: $21,000 (70% is tax-free) and $9,000 (gain).
stack max=30000 Income: $24,000
- green 15000 $15,000 ;; To the note's basis: $35,000 of $50,000
- gray 9000 $9,000 ;; To stock, for the cash
stack max=30000 Repayment: $30,000
- gray 21000 $21,000 ;; 70% is tax-free
- green 9000 $9,000 ;; Gain
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00398">

Pat owns all of Panda Industries, an S corporation that owes her \$60,000 on a written note. Her 2025 Form 7203 ends with stock basis of \$0, debt basis of \$18,000, and a \$6,000 ordinary loss carried forward. For 2026, Panda has \$30,000 of ordinary business income and no other items, distributes \$5,000 of cash, and repays none of the note. The staff's draft starts 2026 debt basis at \$60,000. What should Pat's debt basis be at the end of 2026?

- [o] \$37,000
  > The net increase is \$19,000: \$30,000 of income less the \$5,000 distribution and the \$6,000 loss carried in. It restores debt basis from \$18,000.
- \$43,000
  > This leaves the \$6,000 carried-forward loss out of the net increase. A loss suspended last year is treated as a loss of 2026, so it is one of the year's decreases.
- \$48,000
  > This restores debt basis by all \$30,000 of income. Only the net increase, income less the year's distributions and losses, restores debt basis.
- \$60,000
  > This is the draft's beginning balance, the note's face. Debt basis carries over from last year's Form 7203 at \$18,000 and rises only by a net increase.

Debt basis starts where 2025 ended, at \$18,000. The 2026 net increase is \$30,000 - \$5,000 - \$6,000 = \$19,000, and it goes to debt basis first, restoring it to \$37,000. Stock basis gets the other \$11,000 of income; the distribution reduces it to \$6,000, and the carried-forward loss uses that \$6,000, so Pat deducts the whole loss in 2026 and her stock basis ends at zero. Starting at the note's \$60,000 face would let basis that earlier losses already used support new deductions.

```drawing
id: FIG-TCP-00467
# Debt basis grows from $18,000, not from the note's $60,000
text: Bars to compare. Panda's income: $30,000: $19,000 (net increase), $5,000 (cash) and $6,000 (old loss). Debt basis at year-end: $37,000: $18,000 (from 2025) and $19,000 (net increase).
stack max=37000 Panda's income: $30,000
- green 19000 $19,000 ;; Net increase
- gray 5000 $5,000 ;; Cash
- gray 6000 $6,000 ;; Old loss
stack max=37000 Debt basis at year-end: $37,000
- gray 18000 $18,000 ;; From 2025
- green 19000 $19,000 ;; Net increase
```

</MultipleChoice>

#### The Lender on the Note {/* #the-lender-on-the-note */}

The first thing a reviewer reads on a loan document is the lender's name. Debt basis comes only from bona fide indebtedness of the S corporation that runs directly to the shareholder (Reg. §1.1366-2(a)(2)). Whether a debt is bona fide is decided under general tax principles, from the facts: a written note, stated interest, a repayment schedule, and actual payments all support it. Whether it runs directly to the shareholder is decided by the documents: the corporation must owe the money to the shareholder personally.

Because the rule looks at who is owed, two arrangements that put the same money in the same place can come out differently. When a related party, such as another company the shareholder owns or a family member, lends to the S corporation, the corporation owes the related party, and the shareholder gets no debt basis, even if he controls the lender. When the shareholder borrows the money from that same related party on his own note and then lends it to the S corporation, a back-to-back loan, the S corporation owes the shareholder, and he has debt basis. A guarantee, as the section above explains, gives none until the shareholder pays.

> **Example:** Sam owns all of the stock of Grizzly Inc., an S corporation, and of Kodiak Leasing Inc., a C corporation. If Kodiak Leasing lends Grizzly \$40,000, Sam's debt basis does not change. If Kodiak Leasing instead lends Sam \$40,000 on his own note and Sam lends it to Grizzly on Grizzly's note, Sam has \$40,000 of debt basis, and the reviewer ties it to both notes and to the bank records showing that the money passed through Sam.

<MultipleChoice id="MCQ-TCP-00399">

Jordan owns all of the stock of Bear Co., an S corporation, and all of the stock of Polar Inc., a C corporation. Bear Co. needs \$50,000 for new equipment, and Jordan has no debt basis in Bear Co. Which of the following arrangements gives Jordan \$50,000 of debt basis in Bear Co.?

- A bank lends Bear Co. \$50,000, and Jordan guarantees the loan
  > A guarantee is not an economic outlay. Jordan has debt basis only when, and to the extent, he pays the bank on it.
- Polar lends Bear Co. \$50,000 on a note that Bear Co. signs
  > Bear Co. owes Polar, not Jordan. A loan from a related company gives no debt basis, even when the shareholder controls the lender.
- Jordan's brother lends Bear Co. \$50,000 on a written note
  > Bear Co. owes Jordan's brother. Debt basis comes only from debt the corporation owes the shareholder himself.
- [o] Jordan borrows \$50,000 from Polar and lends it to Bear Co.
  > Bear Co. now owes Jordan directly, so the loan gives him debt basis even though the money came from Polar.

Debt basis requires bona fide indebtedness that runs directly from the S corporation to the shareholder (Reg. §1.1366-2(a)(2)). In the back-to-back loan, Jordan is Polar's debtor and Bear Co.'s creditor, so Bear Co. owes him \$50,000 and he has \$50,000 of debt basis. The same money lent straight from Polar to Bear Co. creates a debt to Polar instead, and a loan from a family member creates a debt to that person. A guarantee gives nothing until Jordan pays the bank.

```drawing
id: FIG-TCP-00468
# Bear Co. has to owe Jordan himself
text: A table. From a bank, with his guarantee, Bear Co. owes: The bank; Jordan's debt basis: $0. From Polar, Bear Co. owes: Polar; Jordan's debt basis: 0. From his brother, Bear Co. owes: His brother; Jordan's debt basis: 0. From Jordan, who borrows from Polar, Bear Co. owes: Jordan; Jordan's debt basis: 50,000.
table The $50,000 loan | Bear Co. owes | Jordan's debt basis
- From a bank, with his guarantee | The bank | $0
- From Polar | Polar | 0
- From his brother | His brother | 0
- From Jordan, who borrows from Polar | __Jordan__ | 50,000
[phone]
table Lender | Owed to | Debt basis
- A bank | The bank | $0
- Polar | Polar | 0
- His brother | Brother | 0
- Jordan | __Jordan__ | 50,000
```

</MultipleChoice>

### Partner Outside Basis {/* #partner-outside-basis */}

<Picture name="bills" />

A partner's [outside basis](./partnerships.md#what-changes-outside-basis) has the same structure, with one large addition: the partner's share of partnership liabilities, whose increases count as contributions of cash and whose decreases count as distributions of cash. Increases come first, then distributions, then nondeductible expenses and losses. The basis worksheet in the Partner's Instructions for Schedule K-1 (Form 1065) uses this order and applies the year's adjustments at year-end, though its instructions warn that some transactions require basis to be figured on the date they occur.

Cash, including deemed cash, in excess of outside basis is gain (§731(a)). A distribution of other property never produces gain; the partner takes it at the partnership's basis or, if less, the outside basis left (§732). A **guaranteed payment** does not change basis: the partner reports it as income, the partnership deducts it in computing the income or loss the partners share, and the worksheet's list of increases leaves it out.

<Picture name="sorter" />

Beginning with 2025 returns, box 19 of the partner's K-1 codes distributions separately: code A for cash and marketable securities, code C for other property at the partnership's adjusted basis (with FMV in an attached statement), and code D for **deemed distributions of money** from a net decrease in the partner's share of liabilities, including the partner's own liabilities that the partnership assumed. Code D lets a reviewer tie the liability lines directly to the K-1.

```drawing
id: FIG-TCP-00080
# A bank loan helps a partner, but not a shareholder
text: What an owner's basis gets from money that the business borrows. A partner adds her share of the partnership's bank loan. An S corporation's shareholder adds nothing for the corporation's bank loan, even with a guarantee, until the shareholder pays. A shareholder who lends his own money to the corporation has debt basis in that loan.
cards h=220
- ![partners] A partner ;; __Adds a share__ // of the bank's loan
- ![shareholders] A shareholder ;; Adds nothing, // even as guarantor
- ![friend-loan] A shareholder who lends ;; Adds the loan // as debt basis
```

Applying the adjustments at year-end matters for two kinds of cash. An advance or draw against a partner's share of the year's income is treated as a distribution on the last day of the partnership's year (Reg. §1.731-1(a)(1)(ii)), so it is tested against basis after the year's income, not on the day the cash went out. A contribution followed by a distribution needs a different look. When a partner contributes property and the partnership distributes money or other property to that partner within two years, the transfers are presumed to be a **disguised sale** of the property to the partnership unless the facts clearly show otherwise (§707(a)(2)(B); Reg. §1.707-3(c)). The partner is then treated as selling the fraction of the property that the cash bears to the property's FMV, recognizes gain on that part, and contributes only the rest.

<MultipleChoice id="MCQ-TCP-00400">

Kim's outside basis in Kodiak Partners is \$12,000 at January 1, 2026. In June 2026, she withdraws \$30,000 of cash as an advance against her share of the year's income. Her 2026 Schedule K-1 shows \$15,000 of ordinary business income, \$1,000 of tax-exempt interest, and a \$6,000 short-term capital loss, and her share of Kodiak's liabilities does not change. What amount of gain must Kim recognize on the withdrawal for 2026?

- [o] \$2,000
  > The draw is tested at year-end, after the income items raise basis to \$28,000, so \$2,000 of the \$30,000 is gain.
- \$3,000
  > This leaves out the \$1,000 of tax-exempt interest, which increases outside basis just as taxable income does.
- \$8,000
  > This subtracts the capital loss before the distribution. Distributions reduce basis before losses, so the loss waits for whatever basis is left.
- \$18,000
  > This tests the draw against Kim's \$12,000 basis in June. An advance against a partner's share of income is treated as a distribution on the last day of the partnership's year.

A draw against the year's income is treated as a distribution made on December 31, so Kim's basis is first increased by the year's income: \$12,000 + \$15,000 + \$1,000 = \$28,000. The \$30,000 distribution exceeds it by \$2,000, which is gain under §731(a), generally capital. Her basis ends at zero, so the \$6,000 capital loss is suspended under §704(d) until she has basis again.

```drawing
id: FIG-TCP-00469
# December's basis covers all but $2,000 of June's draw
text: A timeline. January 1: Basis of $12,000. June: Kim draws $30,000. December 31: Basis of $28,000.
timeline 0..12
- 0 w=420 January 1 ;; Basis of $12,000
- 5.5 w=420 June ;; Kim draws $30,000
- 12 w=460 __December 31__ ;; Basis of $28,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00401">

In March 2026, Pat contributes land (FMV \$100,000, adjusted basis \$40,000) to Kodiak Partners for a 30% interest. In November 2026, Kodiak distributes \$60,000 of cash to Pat. Kodiak has no liabilities, and Pat's share of its 2026 ordinary income is \$30,000. Nothing in the facts rebuts the presumption that applies to transfers within two years. What amount of gain does Pat recognize because of these transfers?

- \$0
  > This treats the cash as a distribution tested against outside basis of \$70,000. Because the transfers are presumed to be a sale, the cash is the price for part of the land.
- \$20,000
  > This subtracts the land's whole \$40,000 basis from the \$60,000. Pat sold only 60% of the land, so only 60% of its basis is recovered.
- [o] \$36,000
  > Pat is treated as selling 60% of the land (\$60,000 of its \$100,000 value) for \$60,000, against \$24,000 of basis.
- \$60,000
  > This taxes all of the cash. Pat recovers the basis of the part of the land she is treated as selling.

Under §707(a)(2)(B), a contribution followed within two years by a distribution to the contributing partner is presumed to be a sale unless the facts clearly show otherwise. Pat sold \$60,000 / \$100,000 = 60% of the land to Kodiak: an amount realized of \$60,000, less 60% of the \$40,000 basis, or \$24,000, leaves a \$36,000 gain. She contributed the other 40% under §721, so her outside basis is \$16,000 plus her \$30,000 share of income, or \$46,000, and Kodiak's basis in the land is \$60,000 + \$16,000 = \$76,000.

```drawing
id: FIG-TCP-00470
# Pat sold 60% of the land and contributed the rest
text: Bars to compare. The land's value: $100,000: $60,000 (sold for cash) and $40,000 (contributed). The land's basis: $40,000: $24,000 (against the cash) and $16,000 (into outside basis). Gain on the part sold: $60,000 - $24,000 = $36,000.
stack max=100000 The land's value: $100,000
- green 60000 $60,000 ;; Sold for cash
- gray 40000 $40,000 ;; Contributed
stack max=100000 The land's basis: $40,000
- green 24000 $24,000 ;; Against the cash
- gray 16000 $16,000 ;; Into outside basis
small Gain on the part sold: $60,000 - $24,000 = $36,000.
```

</MultipleChoice>

#### Allocating Basis Among Distributed Properties {/* #allocating-basis-among-distributed-properties */}

<Picture name="farmland" />

When a partner receives several properties at once and her outside basis cannot cover all of them, §732(c) decides which property absorbs the shortfall. Money comes out first, as always. Then unrealized receivables and inventory take the partnership's basis in them, so the ordinary income built into them is preserved; they take less only if the basis left is too small even for them. Whatever basis remains goes to the other properties, each first up to the partnership's basis in it, with any shortfall spread over them under the basis allocation rules. Problems with receivables or inventory usually state that §751(b), which governs distributions that shift the partners' shares of those assets, does not apply.

A liquidating distribution ends the interest, so it must use up the partner's basis exactly (§732(b)). After the money, including relief from the partner's share of liabilities, the remaining outside basis goes to the property received, even when that gives the property more basis than the partnership had. Receivables and inventory still take no more than the partnership's basis, so a partner who receives only money, receivables, and inventory recognizes a capital loss for any basis left over (§731(a)(2)).

> **Example:** Dana's outside basis is \$40,000 when Kodiak Partners liquidates her interest by distributing \$4,000 of cash, inventory with a basis to Kodiak of \$6,000, and land with a basis to Kodiak of \$15,000; §751(b) does not apply. The cash leaves \$36,000, the inventory takes \$6,000, and the land takes the remaining \$30,000, twice Kodiak's basis. Had the same property come out in a nonliquidating distribution, the land would have taken Kodiak's \$15,000, and Dana would have kept \$15,000 of outside basis for her continuing interest.

<MultipleChoice id="MCQ-TCP-00402">

Kim's outside basis in Kodiak Partners is \$25,000 immediately before a nonliquidating distribution of \$5,000 of cash, inventory (Kodiak's basis \$12,000, FMV \$15,000), and a parcel of land Kodiak holds as an investment (Kodiak's basis \$18,000, FMV \$20,000). The disproportionate distribution rules for hot assets do not apply, and the distribution is not part of a disguised sale. What is Kim's basis in the land?

- [o] \$8,000
  > After the cash, \$20,000 of basis is left. The inventory takes Kodiak's \$12,000 basis first, and the land gets the remaining \$8,000.
- \$12,000
  > This splits the \$20,000 left after the cash between the two properties in proportion to Kodiak's bases. Inventory takes its full basis first, and only the remainder goes to the land.
- \$13,000
  > This allocates basis to the properties before the cash. Money always reduces outside basis first, so only \$20,000 is left for the properties.
- \$18,000
  > This gives the land Kodiak's basis first. Section 732(c) serves inventory and receivables first, and the land takes what is left, here less than Kodiak's basis.

Kim's \$25,000 of outside basis goes first to the \$5,000 of cash, leaving \$20,000. Under §732(c), inventory items and unrealized receivables take the partnership's basis in them first, so the inventory gets \$12,000, preserving the \$3,000 of ordinary income built into it. The remaining \$8,000 goes to the land, the only other property, and Kim's outside basis falls to zero. She recognizes no gain, because the cash did not exceed her basis.

```drawing
id: FIG-TCP-00471
# The land takes what the cash and inventory leave
text: Bars to compare. Kodiak's basis in what it gives: $5,000 (cash), $12,000 (inventory) and $18,000 (land). Kim's basis of $25,000: $5,000 (cash), $12,000 (inventory) and $8,000 (land).
stack max=35000 Kodiak's basis in what it gives
- gray 5000 $5,000 ;; Cash
- gray 12000 $12,000 ;; Inventory
- gray 18000 $18,000 ;; Land
stack max=35000 Kim's basis of $25,000
- gray 5000 $5,000 ;; Cash
- gray 12000 $12,000 ;; Inventory
- green 8000 $8,000 ;; Land
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00403">

Pat's outside basis in Kodiak Partners is \$60,000, which includes her \$20,000 share of Kodiak's liabilities. Kodiak liquidates her interest by distributing \$10,000 of cash and a parcel of land it has held for six years (Kodiak's basis \$15,000, FMV \$40,000), and Pat is relieved of her share of the liabilities. Kodiak holds no receivables or inventory. What is Pat's basis in the land?

- \$15,000
  > This gives the land Kodiak's basis, the rule for a nonliquidating distribution that does not use up outside basis. In a liquidation, the land takes whatever outside basis is left after the money.
- [o] \$30,000
  > The \$20,000 of liability relief and the \$10,000 of cash reduce Pat's basis to \$30,000, and in a liquidating distribution all of it goes to the land.
- \$40,000
  > This gives the land its FMV, the rule for property an S corporation distributes. A partner takes distributed property at a basis drawn from her outside basis.
- \$50,000
  > This leaves out the relief from Pat's \$20,000 share of Kodiak's liabilities, which is a deemed distribution of money and comes out of basis before the land.

When Pat's interest is liquidated, she is relieved of her \$20,000 share of Kodiak's liabilities, which is treated as a distribution of money (§752(b)). The \$30,000 of money in all is less than her \$60,000 basis, so she recognizes no gain, and the \$30,000 of basis left goes to the land under §732(b), twice Kodiak's \$15,000 basis. She would have recognized a loss only if she had received nothing but money, receivables, and inventory.

```drawing
id: FIG-TCP-00472
# In a liquidation, the land takes all the basis left
text: A running total: Pat's basis, $60,000; relief from liabilities, minus $20,000; cash, minus $10,000; basis of the land, $30,000.
bridge h=360 $
- (start) Pat's // basis | 60000
- Relief from // liabilities | -20000
- Cash | -10000
- (total) Basis of // the land | 30000
[phone]
table | Amount
- Pat's basis | $60,000
- Relief from liabilities | (20,000)
- Cash | (10,000)
- (total) Basis of the land | $30,000
```

</MultipleChoice>

#### An Inherited Partnership Interest {/* #an-inherited-partnership-interest */}

<Picture name="partnership-basis-stepup" />

A partnership interest acquired from a decedent gets a new basis, like other inherited property, but the starting figure needs two adjustments that a schedule built from the estate's valuation often misses. The value on the estate tax return is the value of the decedent's equity in the partnership, after its debts. Outside basis includes a share of those debts, so the successor adds the share of partnership liabilities that comes with the interest. And part of the value may be income in respect of a decedent, such as the decedent's share of a cash-method partnership's uncollected receivables. Income in respect of a decedent never gets a step-up, so that part of the value is subtracted (Reg. §1.742-1).

The basis of an inherited interest is therefore its FMV at death, plus the successor's share of partnership liabilities, minus the value attributable to income in respect of a decedent. The decedent's own basis drops out. The step-up stops at the interest: the partnership's basis in its own assets changes only through a §743(b) adjustment, which requires a §754 election.

> **Example:** Dana inherits her father's interest in Kodiak Partners, worth \$80,000 at his death. His share of Kodiak's liabilities, which passes to Dana, is \$30,000, and \$5,000 of the interest's value comes from Kodiak's uncollected fees. Dana's outside basis is \$80,000 + \$30,000 - \$5,000 = \$105,000, whatever her father's basis was.

<MultipleChoice id="MCQ-TCP-00404">

Alex inherits his mother's interest in Kodiak Partners, a cash-method partnership with no Section 754 election in effect. At her death on June 30, 2026, the interest is worth \$100,000, and her outside basis is \$45,000. Of the value, \$10,000 comes from Kodiak's uncollected receivables, which are income in respect of a decedent. Alex's share of Kodiak's liabilities is \$20,000. What is Alex's outside basis in the interest immediately after he receives it?

- \$45,000
  > This carries over his mother's basis, the rule for a gift. An interest acquired from a decedent takes a basis drawn from its value at death.
- \$90,000
  > This subtracts the income in respect of a decedent but leaves out Alex's \$20,000 share of Kodiak's liabilities, which outside basis always includes.
- [o] \$110,000
  > The \$100,000 value plus Alex's \$20,000 share of liabilities, less the \$10,000 attributable to income in respect of a decedent, is \$110,000.
- \$120,000
  > This steps up the whole value. The part attributable to income in respect of a decedent gets no step-up, so it comes out of basis.

Alex's basis starts at the interest's \$100,000 value at his mother's death. That value is net of Kodiak's debts, so his \$20,000 share of its liabilities is added. The \$10,000 of value that comes from uncollected receivables is income in respect of a decedent, which Alex will report as Kodiak collects it, so it is subtracted (Reg. §1.742-1): \$100,000 + \$20,000 - \$10,000 = \$110,000. His mother's \$45,000 basis drops out. Because Kodiak has no §754 election, the step-up does not reach its own assets.

```drawing
id: FIG-TCP-00473
# Alex's basis starts from the value at death
text: A running total: Value at death, $100,000; share of liabilities, plus $20,000; uncollected receivables, minus $10,000; Alex's basis, $110,000.
bridge h=360 $
- (start) Value // at death | 100000
- Share of // liabilities | 20000
- Uncollected // receivables | -10000
- (total) Alex's // basis | 110000
[phone]
table | Amount
- Value at death | $100,000
- Share of liabilities | 20,000
- Uncollected receivables | (10,000)
- (total) Alex's basis | $110,000
```

</MultipleChoice>

### Partnership Liabilities (§752) {/* #partnership-liabilities-752 */}

**Recourse** debt goes to the partner who bears the economic risk of loss, which in a limited partnership is usually the general partner. **Nonrecourse** debt is shared under a three-tier rule (Reg. §1.752-3) whose last tier is usually profit shares; exam problems give you the shares. A **loan from a partner** on which no other partner is personally liable is allocated entirely to the lender (Reg. §1.752-2(c)(1)). When a partner contributes mortgaged property, the partnership's assumption of the debt is a deemed cash distribution of the whole debt, and the partner's share of it as a partnership liability is a deemed contribution; only the net relief reduces basis (see [Partnerships](./partnerships.md#partnership-liabilities-and-partner-loans)). Shares also move when the kind of debt changes: refinancing recourse debt with nonrecourse debt shifts shares among partners even though the total debt stays the same. In an LLC, no member is personally liable for its debts under state law, so its debts are nonrecourse unless a member takes on the risk. A member who personally guarantees an LLC loan, with no right to be repaid by the other members, bears its economic risk of loss, and the loan is allocated to that member alone. That is the reverse of the S corporation rule, under which a guarantee adds nothing to basis until the shareholder pays.

<MultipleChoice id="MCQ-TCP-00405">

Sam, the general partner of Kodiak Partners LP, and Pat, its limited partner, share profits, losses, and excess nonrecourse liabilities equally. During 2026, Kodiak replaces its only debt, a \$60,000 recourse bank loan on which Sam alone bears the economic risk of loss, with a \$60,000 nonrecourse loan. It also borrows \$20,000 from Pat on a note on which no other partner is liable and takes out a \$40,000 nonrecourse mortgage. What is Sam's share of Kodiak's liabilities at the end of 2026?

- [o] \$50,000
  > Sam has half of each nonrecourse loan (\$30,000 + \$20,000) and none of Pat's loan.
- \$60,000
  > This shares Pat's loan by the profit ratio. A loan from a partner on which no other partner is liable is allocated entirely to the lending partner.
- \$80,000
  > This leaves the refinanced \$60,000 with Sam, as if it were still recourse debt. Once it is nonrecourse, no partner bears its risk of loss, and it is shared by the profit ratio.
- \$100,000
  > This gives Sam all of the bank debt because he is the general partner. A general partner bears the risk of loss only on recourse debt; nonrecourse debt is shared by the profit ratio.

At year-end, Kodiak owes \$120,000, but only the two nonrecourse loans are shared by the profit ratio: Sam's half is \$30,000 of the refinanced loan and \$20,000 of the new mortgage, or \$50,000. Pat's loan belongs entirely to Pat, whose share is \$30,000 + \$20,000 + \$20,000 = \$70,000. Sam's share fell from \$60,000 to \$50,000 even though Kodiak's total debt doubled, so he has a \$10,000 deemed distribution of money (box 19, code D) that reduces his outside basis.

```drawing
id: FIG-TCP-00474
# Kodiak's debt doubles, but Sam's share falls
text: Bars to compare. Before: $60,000: $60,000 (Sam, who bears the risk). After: $120,000: $50,000 (Sam, half of the nonrecourse debt), $50,000 (Pat, the other half) and $20,000 (Pat's loan).
stack max=120000 Before: $60,000
- green 60000 $60,000 ;; Sam, who bears the risk
stack max=120000 After: $120,000
- green 50000 $50,000 ;; Sam, half of the nonrecourse debt
- gray 50000 $50,000 ;; Pat, the other half
- dark 20000 $20,000 ;; Pat's loan
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00406">

Sam and Pat, the members of Cub Ventures LLC, which is taxed as a partnership, share its profits and excess nonrecourse liabilities equally. At December 31, 2026, the LLC owes \$80,000 on a bank line of credit that Sam alone has personally guaranteed, with no right to reimbursement from Pat, and \$60,000 on a nonrecourse mortgage. What is Sam's share of the LLC's liabilities at December 31, 2026?

- \$0
  > This applies the S corporation rule, under which a guarantee adds nothing until it is paid. A partner's basis includes a share of partnership debt, and a guarantee decides whose share it is.
- \$70,000
  > This shares the line of credit by profit ratio, as if it were nonrecourse. Sam's guarantee makes him bear its economic risk of loss, so it is allocated entirely to him.
- \$80,000
  > This leaves out Sam's half of the mortgage. Nonrecourse debt does not count as at risk, but it is shared by profit ratio and included in outside basis.
- [o] \$110,000
  > Sam bears the economic risk of loss on the guaranteed \$80,000, and he has half of the \$60,000 nonrecourse mortgage.

No member of an LLC is personally liable for its debts, so every LLC debt is nonrecourse unless a member takes on the risk. Sam's guarantee does that for the line of credit: if the LLC could not pay, Sam would have to, with no right to be repaid by Pat, so the \$80,000 is a recourse liability allocated to Sam. The mortgage is shared by profit ratio, \$30,000 each. Sam's share is \$110,000 and Pat's is \$30,000. The same guarantee would give an S corporation shareholder no basis until he paid on it.

```drawing
id: FIG-TCP-00475
# Sam's guarantee makes the line of credit his alone
text: Bars to compare. Line of credit: $80,000: $80,000 (Sam, the guarantor). Mortgage, on which nobody is liable: $60,000: $30,000 (Sam) and $30,000 (Pat).
stack max=80000 Line of credit: $80,000
- green 80000 $80,000 ;; Sam, the guarantor
stack max=80000 Mortgage, on which nobody is liable: $60,000
- green 30000 $30,000 ;; Sam
- gray 30000 $30,000 ;; Pat
```

</MultipleChoice>

#### Recourse Debt When Loss and Profit Shares Differ {/* #recourse-debt-when-loss-and-profit-shares-differ */}

<Picture name="unequal-shares" />

When partners share profits and losses in the same ratio, it hardly matters which ratio a reviewer uses for debt. When the ratios differ, it does. A partner's share of a recourse liability is the part she would have to pay if the partnership could not, and the regulations find it with a **constructive liquidation** (Reg. §1.752-2(b)). Every partnership asset, cash included, is treated as worthless, except that property securing a nonrecourse loan goes to that lender in payment; every liability comes due; and the partnership is treated as selling its assets for nothing. The resulting loss is allocated under the agreement, and each partner bears the recourse debt to the extent she would have to contribute to make up a deficit in her capital account. When capital accounts are in proportion to loss shares, that is simply the loss ratio. Nonrecourse debt, which no partner has to pay, is still shared by profits.

> **Example:** Sam and Pat form a general partnership with \$7,000 and \$3,000 of cash. They share losses 70/30 and profits 50/50, and each must restore a deficit capital account. The partnership borrows \$50,000 on a recourse note and buys equipment for \$60,000. If the equipment became worthless, the \$60,000 loss would leave Sam with a \$35,000 deficit (\$7,000 - \$42,000) and Pat with a \$15,000 deficit (\$3,000 - \$18,000), which they would have to contribute to pay the lender. Sam's share of the note is \$35,000 and Pat's is \$15,000, the 70/30 loss ratio, not half each.

<MultipleChoice id="MCQ-TCP-00407">

Kim and Dana, the partners of Kodiak Partners, a general partnership, share profits equally and losses 70% to Kim and 30% to Dana. Their capital accounts are in the same 70:30 proportion, and each must restore any deficit in her capital account. At December 31, 2026, Kodiak owes \$100,000 on a recourse bank loan and \$60,000 on a nonrecourse mortgage on its building, which has a basis of \$90,000. What is Kim's share of these liabilities?

- \$70,000
  > This gives Kim her 70% of the recourse loan but leaves out her half of the nonrecourse mortgage, which also counts in her outside basis.
- \$80,000
  > This shares both loans by the profit ratio (\$50,000 + \$30,000). Recourse debt follows the economic risk of loss, which here tracks the 70% loss share.
- \$92,000
  > This reverses the two rules, sharing the recourse loan by profits (\$50,000) and the nonrecourse mortgage by losses (\$42,000).
- [o] \$100,000
  > Kim would have to cover 70% of the recourse loan in a constructive liquidation (\$70,000), and she shares the nonrecourse mortgage by profits (\$30,000).

In a constructive liquidation, every asset becomes worthless except the building, which goes to the mortgage lender in payment of the \$60,000 nonrecourse loan. The loss is allocated 70/30, and because the capital accounts are in the same proportion, Kim's deficit is \$70,000 and Dana's is \$30,000, exactly what they would have to contribute to pay the \$100,000 recourse loan. The nonrecourse mortgage, which neither partner has to pay, is shared by the profit ratio: \$30,000 each. Kim's share of Kodiak's liabilities is \$70,000 + \$30,000 = \$100,000, and Dana's is \$30,000 + \$30,000 = \$60,000.

```drawing
id: FIG-TCP-00476
# Losses split one loan, and profits split the other
text: Bars to compare. Recourse bank loan: $100,000: $70,000 (Kim, by losses) and $30,000 (Dana). Nonrecourse mortgage: $60,000: $30,000 (Kim, by profits) and $30,000 (Dana).
stack max=100000 Recourse bank loan: $100,000
- green 70000 $70,000 ;; Kim, by losses
- gray 30000 $30,000 ;; Dana
stack max=100000 Nonrecourse mortgage: $60,000
- green 30000 $30,000 ;; Kim, by profits
- gray 30000 $30,000 ;; Dana
```

</MultipleChoice>

#### Repaying a Partner's Loan {/* #repaying-a-partners-loan */}

<Picture name="note-for-cash" />

A partner who lends money to her partnership wears two hats. As a lender, she gets her money back tax-free when the partnership repays the loan, and the interest is ordinary income to her (§707(a)). As a partner, she carried the whole loan in her outside basis, because it was allocated entirely to her. Repayment changes the second hat: the loan stops being a partnership liability, her share of liabilities falls by the amount repaid, and that decrease is a deemed distribution of money under §752(b). It reduces her outside basis, and any excess over basis is gain under §731(a). The repayment cash itself is not a distribution, so it is not counted a second time.

A reviewer who sees a partner's loan disappear from item K1 should therefore look for a matching reduction on the basis schedule. A partner with little basis apart from the loan can have a gain, even though she was simply repaid her own money: earlier losses used the basis the loan provided.

> **Example:** Kim lent Kodiak Partners \$20,000, and her outside basis is \$25,000, including the loan. When Kodiak repays the loan, the \$20,000 decrease in her share of liabilities reduces her basis to \$5,000. If her basis had been \$12,000, she would have recognized an \$8,000 gain.

<MultipleChoice id="MCQ-TCP-00408">

At the start of 2027, limited partner Sarah's outside basis in Grizzly Partners LP is \$10,000, which includes the \$30,000 she lent it on a note on which no other partner is liable. For 2027, her share of its ordinary business income is \$6,000, she receives no distributions, and her share of its other liabilities does not change. On December 31, 2027, Grizzly repays the loan with \$2,400 of interest. What amount of gain must Sarah recognize from her interest in Grizzly for 2027?

- \$0
  > This treats the repayment only as the return of a loan. Sarah does get her \$30,000 back tax-free as a lender, but the loan also leaves her share of liabilities, and that decrease is a deemed distribution of money.
- [o] \$14,000
  > The \$30,000 decrease in her share of liabilities is a deemed distribution of money, and it exceeds her \$16,000 of basis after the year's income by \$14,000.
- \$20,000
  > This tests the deemed distribution against Sarah's \$10,000 basis at the start of the year. Her \$6,000 share of the year's income increases basis first.
- \$44,000
  > This counts the cash Grizzly repaid as a distribution on top of the deemed distribution. The cash is the repayment of a debt, so only the \$30,000 decrease in liabilities reduces basis.

Sarah's basis of \$10,000 rises by her \$6,000 share of income to \$16,000. When Grizzly repays her loan, it is no longer a partnership liability, so her share of liabilities falls by \$30,000, a deemed distribution of money under §752(b). That exceeds her basis by \$14,000, which is gain under §731(a), and her basis ends at zero. The \$30,000 of cash is a tax-free repayment of the loan, and the \$2,400 of interest is ordinary income to her as a lender; neither changes her outside basis.

```drawing
id: FIG-TCP-00477
# The repaid loan leaves basis, and Sarah has too little
text: Bars to compare. Basis before the repayment: $16,000: $10,000 (at the start) and $6,000 (income). Her share of liabilities falls by $30,000: $16,000 (uses up her basis) and $14,000 (gain).
stack max=30000 Basis before the repayment: $16,000
- gray 10000 $10,000 ;; At the start
- gray 6000 $6,000 ;; Income
stack max=30000 Her share of liabilities falls by $30,000
- gray 16000 $16,000 ;; Uses up her basis
- green 14000 $14,000 ;; Gain
```

</MultipleChoice>

### The Four Loss Limits {/* #the-four-loss-limits */}

A loss passes through the limits in order, and each limit sees only what cleared the one before (see [The Order of the Limits](../passive-activity-and-at-risk-loss-limitations/passive-activity-and-at-risk-loss-limitations.md#the-order-of-the-limits)):

| Order | Limit | What counts | Form |
|---|---|---|---|
| 1 | Basis (§1366(d), §704(d)) | Stock and debt basis, or outside basis | 7203 or partner worksheet |
| 2 | At-risk (§465) | Cash, property basis, recourse debt, qualified nonrecourse financing; not other nonrecourse debt or a guarantee of an S corporation's debt | 6198 |
| 3 | Passive activity (§469) | Passive losses offset only passive income, never wages or portfolio income | 8582 |
| 4 | Excess business loss (§461(l)) | Net business loss above \$256,000 (\$512,000 joint) for 2026 | 461 |

Basis and the amount at risk fall by the loss that cleared them, even when a later limit suspends it. For §461(l), wages are not business income, the limit applies after §469, and the excess joins the next year's net operating loss carryforward. OBBBA made the limit permanent and reset the base year for its indexing; the 2027 threshold is \$264,000 (\$528,000 joint).

```drawing
id: FIG-TCP-00081
# Each limit sees only what cleared the one before
text: A loss passes four limits in order: basis, at-risk, passive activity, and excess business loss. At each limit, part of the loss may stop and wait, and only the rest goes on to the next. What clears all four is deducted this year.
svg h=435
<text x="0" y="48" font-weight="500">Basis</text><bar x="460" y="0" width="1000" class="gray" /><bar x="1480" y="0" width="200" class="hatch" />
<text x="0" y="148" font-weight="500">At-risk</text><bar x="460" y="100" width="780" class="gray" /><bar x="1260" y="100" width="200" class="hatch" />
<text x="0" y="248" font-weight="500">Passive activity</text><bar x="460" y="200" width="560" class="gray" /><bar x="1040" y="200" width="200" class="hatch" />
<text x="0" y="348" font-weight="500">Excess business loss</text><bar x="460" y="300" width="340" class="green" /><bar x="820" y="300" width="200" class="hatch" />
<text x="460" y="424" fill="var(--green-text)">Deducted this year</text><text class="ax" x="820" y="424">Waits for a later year</text>
[phone]
svg h=670 w=760
<text x="0" y="36" font-weight="500">Basis</text><bar x="0" y="54" width="632" class="gray" /><bar x="644" y="54" width="116" class="hatch" />
<text x="0" y="190" font-weight="500">At-risk</text><bar x="0" y="208" width="504" class="gray" /><bar x="516" y="208" width="116" class="hatch" />
<text x="0" y="344" font-weight="500">Passive activity</text><bar x="0" y="362" width="376" class="gray" /><bar x="388" y="362" width="116" class="hatch" />
<text x="0" y="498" font-weight="500">Excess business loss</text><bar x="0" y="516" width="248" class="green" /><bar x="260" y="516" width="116" class="hatch" />
<text x="0" y="640" fill="var(--green-text)">Deducted now</text><text class="ax" x="260" y="640">Waits</text>
```

<MultipleChoice id="MCQ-TCP-00409">

Marcus, who is single, owns all of Cub Entertainment, an S corporation. His 2027 Schedule K-1 shows a \$400,000 ordinary business loss that clears the basis, at-risk, and passive activity limits. He also has \$100,000 of wages from Cub and \$30,000 of net income from a consulting business. The excess business loss threshold for a single taxpayer is \$256,000 for 2026 and \$264,000 for 2027. What is Marcus's excess business loss for 2027?

- \$6,000
  > This counts the wages as business income. Section 461(l) leaves out the trade or business of being an employee, so wages cannot absorb business losses.
- [o] \$106,000
  > The net business loss of \$370,000 (\$400,000 - \$30,000) exceeds the 2027 threshold of \$264,000 by \$106,000.
- \$114,000
  > This uses the 2026 threshold. The loss arises in 2027, so the 2027 threshold of \$264,000 applies.
- \$136,000
  > This ignores the consulting income. The limit applies to business deductions in excess of all business income, including income from other businesses.

The excess business loss limit applies after the basis, at-risk, and passive limits, to the loss that cleared them. Marcus's business deductions of \$400,000 exceed his business income of \$30,000 by \$370,000, and the excess over the \$264,000 threshold, \$106,000, is disallowed. He deducts the other \$294,000 in 2027, and the \$106,000 becomes part of his net operating loss carryforward to 2028. His wages are not business income for this purpose, even though they come from the same corporation.

```drawing
id: FIG-TCP-00478
# Only business income and the threshold come off the loss
text: A running total: Marcus's loss, $400,000; consulting income, minus $30,000; 2027 threshold, minus $264,000; excess loss, $106,000. His $100,000 of wages do not count.
bridge h=360 $
- (start) Marcus's // loss | 400000
- Consulting // income | -30000
- 2027 // threshold | -264000
- (total) Excess // loss | 106000
small His $100,000 of wages do not count.
[phone]
table | Amount
- Marcus's loss | $400,000
- Consulting income | (30,000)
- 2027 threshold | (264,000)
- (total) Excess loss | $106,000
small His $100,000 of wages do not count.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00410">

In January 2026, Taylor buys 30% of the stock of Cub Entertainment, an S corporation, for \$40,000: \$10,000 of cash and a \$30,000 note secured only by the shares, on which he is not personally liable. He does no work for Cub. For 2026, Cub allocates him a \$25,000 ordinary business loss, and his only other passive activity produces \$4,000 of net income. What amounts of the loss are suspended under the at-risk rules and under the passive activity rules, respectively?

- \$0; \$21,000
  > This counts the note as at risk. Taylor is not personally liable on it, and it is secured only by the stock, so only his \$10,000 of cash is at risk.
- \$15,000; \$0
  > This treats the loss as nonpassive. Taylor does not participate in Cub's business, so the loss that clears the at-risk limit is passive.
- [o] \$15,000; \$6,000
  > Only \$10,000 is at risk, so \$15,000 stops there. The \$10,000 left offsets \$4,000 of passive income, and \$6,000 is suspended.
- \$15,000; \$10,000
  > This suspends all of the passive loss. Passive losses are allowed to the extent of passive income, here the \$4,000 from Taylor's other activity.

Taylor's stock basis is his \$40,000 cost, which includes the note, so the whole \$25,000 clears the basis limit. His amount at risk is only the \$10,000 of cash, because nonrecourse borrowing secured by the interest itself is not at risk, so \$15,000 is suspended under §465. The \$10,000 that clears the at-risk limit is passive, because Taylor does not materially participate: \$4,000 offsets his passive income, and \$6,000 is suspended under §469. He deducts \$4,000, his stock basis falls to \$15,000, and his amount at risk falls to zero.

```drawing
id: FIG-TCP-00479
# Two limits stop all but $4,000 of Taylor's loss
text: A bar. His share of the loss: $25,000: $4,000 (deducted), $6,000 (waits: passive) and $15,000 (waits: not at risk).
stack max=25000 His share of the loss: $25,000
- green 4000 $4,000 ;; Deducted
- dark 6000 $6,000 ;; Waits: passive
- (hatch) 15000 $15,000 ;; Waits: not at risk
```

</MultipleChoice>

#### When the Amount at Risk Goes Negative {/* #when-the-amount-at-risk-goes-negative */}

<Picture name="call-loan" />

Basis can never go below zero, but the amount at risk can. The two part ways when cash comes out of an activity financed with debt that counts for basis but not at risk, such as a seller's nonrecourse note. A distribution of that cash reduces both, and while basis may still cover it, the amount at risk can fall below zero. The owner has then deducted losses with money that is no longer at risk, and §465(e) takes the deductions back.

If the amount at risk is less than zero at the end of a year, the owner includes the deficit in gross income. The inclusion is limited to the losses from the activity deducted in earlier years, less any amounts recaptured before. The amount included restores the amount at risk to zero and is treated as a deduction from the same activity in the next year, where it must clear the at-risk limit again. Recapture is a matter of timing: the owner gives the deduction back now and can take it again when more is at risk.

> **Example:** Taylor's amount at risk in an equipment-leasing partnership is \$5,000, and his outside basis is \$40,000, including his share of nonrecourse seller financing. He deducted \$25,000 of losses from the partnership in earlier years. This year the partnership has no income or loss and distributes \$12,000 to him. His basis falls to \$28,000, so the distribution is tax-free under §731, but his amount at risk falls \$7,000 below zero. Taylor includes \$7,000 in income, his amount at risk returns to zero, and he carries a \$7,000 deduction to next year.

<MultipleChoice id="MCQ-TCP-00411">

At the start of 2026, Pat's amount at risk in Panda Warehouses LP is \$6,000, and his outside basis is \$46,000, including a \$40,000 share of a nonrecourse note to the seller of a warehouse. He deducted \$30,000 of Panda losses in earlier years, none of it recaptured. For 2026, his share of Panda's net rental income is \$4,000, and Panda distributes \$25,000 of cash to him. What amount must Pat include in gross income under the at-risk recapture rule for 2026?

- \$0
  > This tests the distribution only against outside basis, which it does not exceed. The amount at risk, which leaves out the seller note, is tested separately and falls below zero.
- [o] \$15,000
  > The amount at risk falls \$15,000 below zero (\$6,000 + \$4,000 - \$25,000), and the \$30,000 of earlier losses is more than enough to cover the recapture.
- \$19,000
  > This leaves out the \$4,000 of rental income, which increases the amount at risk before the year-end test.
- \$30,000
  > This recaptures all of the losses deducted in earlier years. The \$30,000 is only the ceiling; the amount included is the deficit in the amount at risk.

Pat's outside basis is \$46,000 + \$4,000 - \$25,000 = \$25,000, so the distribution is tax-free under §731. His amount at risk, which does not include the seller note, is \$6,000 + \$4,000 - \$25,000, or \$15,000 below zero. Under §465(e), the \$15,000 deficit is included in gross income, because it does not exceed the \$30,000 of losses he deducted in earlier years. His amount at risk returns to zero, and the \$15,000 becomes a deduction from Panda in 2027, subject to the at-risk limit again.

```drawing
id: FIG-TCP-00480
# The cash fits his basis, but not his amount at risk
text: A table. Start, Outside basis: $46,000; At risk: $6,000. Income, Outside basis: 4,000; At risk: 4,000. Cash, Outside basis: (25,000); At risk: (25,000). End, Outside basis: $25,000; At risk: ($15,000).
table Pat's 2026 | Outside basis | At risk
- Start | $46,000 | $6,000
- Income | 4,000 | 4,000
- Cash | (25,000) | (25,000)
- (total) End | $25,000 | __($15,000)__
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00412">

At the end of 2026, Pat's amount at risk in Panda Warehouses LP fell \$15,000 below zero, and he included \$15,000 in gross income under the at-risk recapture rule. In 2027, when his outside basis starts at \$25,000, Pat contributes \$10,000 of cash to Panda, and his share of its net rental loss is \$8,000. What amount of Pat's 2027 losses and deductions from Panda clears the at-risk limit?

- \$0
  > This leaves the amount at risk \$15,000 below zero, so the \$10,000 contribution does not lift it above zero. The recapture restored it to zero at the end of 2026.
- \$8,000
  > This treats the recaptured \$15,000 as gone for good. It becomes a deduction from Panda in 2027, alongside the \$8,000 loss.
- [o] \$10,000
  > The recapture restored the amount at risk to zero, and the \$10,000 contribution brings it to \$10,000, against \$23,000 of losses and deductions.
- \$23,000
  > This lets the recaptured \$15,000 skip the at-risk limit. The deduction carried to 2027 is allowed only to the extent Pat is at risk that year.

Pat starts 2027 with nothing at risk, because the 2026 recapture brought his amount at risk back to zero. The \$10,000 contribution raises it to \$10,000. Against it come the \$8,000 loss for 2027 and the \$15,000 deduction carried from the recapture, \$23,000 in all, so \$10,000 clears the at-risk limit and \$13,000 is suspended under §465. Basis is not a problem: Pat's \$35,000 of outside basis covers the \$8,000 loss, and the recaptured amount already reduced basis when it was first deducted. Whatever clears the at-risk limit still faces the passive activity rules, because Pat is a limited partner in a rental activity.

```drawing
id: FIG-TCP-00481
# Only the new $10,000 is at risk
text: Bars to compare. Waiting to be deducted: $23,000: $8,000 (2027 loss) and $15,000 (from the recapture). At risk: $10,000: $10,000 (clears) and $13,000 (still waits).
stack max=23000 Waiting to be deducted: $23,000
- gray 8000 $8,000 ;; 2027 loss
- gray 15000 $15,000 ;; From the recapture
stack max=23000 At risk: $10,000
- green 10000 $10,000 ;; Clears
- (hatch) 13000 $13,000 ;; Still waits
```

</MultipleChoice>

### Suspended Losses in Later Years {/* #suspended-losses-in-later-years */}

<Picture name="three-gates" />

A suspended loss does not expire, but it comes back only under the rule that stopped it, which is why a reviewer checks that each carryforward sits under the right limit. A loss suspended under the basis limit is treated as a loss of the next year (§1366(d)(2); for partners, Reg. §1.704-1(d)(1)), so it goes through that year's schedule in the usual order, after the year's income and distributions; for an S corporation shareholder, it also counts among the decreases when the net increase that restores debt basis is figured. A loss suspended under the at-risk rules comes back when the amount at risk rises. A passive loss comes back against passive income in a later year, or in full when the owner disposes of the entire interest to an unrelated party in a fully taxable transaction (§469(g)).

A sale treats these carryforwards very differently. A loss suspended under §1366(d) is personal to the shareholder and can be used only while the shareholder holds stock in that corporation whose basis can be restored. It does not pass to a buyer, so it is lost when the shareholder sells all of the stock; the only exception is a transfer to a spouse, or to a former spouse incident to a divorce, who inherits it. Losses that cleared basis and stopped at the passive limit are freed by the same sale.

<MultipleChoice id="MCQ-TCP-00413">

Sam owns 40% of Grizzly Inc., an S corporation in which he does not materially participate. He enters 2027 with a stock basis of zero, \$8,000 of Grizzly losses suspended under the basis limit, and \$12,000 suspended under the passive activity rules. On January 2, 2027, he sells all of his stock to an unrelated buyer for \$5,000. Grizzly has no items for 2027. What amount of the carried-forward losses does Sam lose permanently?

- \$0
  > This assumes the sale frees both carryforwards. It frees the passive losses, but losses suspended for lack of basis can be used only while Sam holds stock whose basis can be restored.
- [o] \$8,000
  > The \$12,000 of passive losses is deductible in full on the sale, but the \$8,000 suspended under the basis limit can never be used once Sam owns no Grizzly stock.
- \$12,000
  > This reverses the two rules. A fully taxable sale to an unrelated party releases passive losses; basis-limited S corporation losses are what the sale cuts off.
- \$20,000
  > This treats both carryforwards as lost. A complete, fully taxable disposition to an unrelated buyer releases the suspended passive losses from that activity.

Each carryforward follows its own limit. Losses suspended under §469 are released in full when Sam sells his entire interest in a fully taxable transaction to an unrelated party, so he deducts the \$12,000 in 2027. Losses suspended under §1366(d) carry forward only while Sam owns Grizzly stock and can be used only if his basis is restored. They do not pass to the buyer, so the \$8,000 is lost. Sam also reports a \$5,000 capital gain on the sale, because his stock basis is zero.

```drawing
id: FIG-TCP-00482
# The sale frees one loss and ends the other
text: A table. The passive rules, Amount: $12,000; When Sam sells: Deducted. The basis limit, Amount: 8,000; When Sam sells: Lost for good.
table Suspended under | Amount | When Sam sells
- The passive rules | $12,000 | Deducted
- The basis limit | 8,000 | __=yellow Lost for good__
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00414">

At the start of 2027, Pat's outside basis in Kodiak Partners is zero, and she carries forward a \$24,000 ordinary loss suspended under the basis limit. Her 2027 Schedule K-1 shows \$10,000 of ordinary business income, \$1,000 of tax-exempt interest, and \$4,000 of cash distributions, and item K1 shows her share of Kodiak's liabilities rising from \$30,000 to \$38,000. Kodiak allocates her no loss for 2027. What amount of the suspended loss can Pat deduct in 2027?

- \$7,000
  > This leaves out the \$8,000 increase in Pat's share of liabilities, which is treated as a contribution of money and increases her basis.
- [o] \$15,000
  > Basis rises to \$19,000 from the income, the tax-exempt interest, and the new debt; the distribution takes it to \$15,000, and the carried loss uses that.
- \$19,000
  > This applies the carried loss before the distribution. A suspended loss is treated as a loss of 2027, so it comes after that year's distributions.
- \$24,000
  > This releases the whole carryforward. A suspended loss is deductible only to the extent Pat has basis at the end of the year.

A loss suspended under §704(d) is treated as a loss of the next year, so it goes through the 2027 schedule in the usual order. Increases come first: \$10,000 of income, \$1,000 of tax-exempt interest, and the \$8,000 increase in her share of liabilities, for \$19,000. The \$4,000 distribution reduces basis to \$15,000, and the carried loss uses that, so Pat deducts \$15,000 (subject to the at-risk and passive limits) and carries \$9,000 to 2028. She also reports the \$10,000 of ordinary income.

```drawing
id: FIG-TCP-00483
# New basis comes first, and the old loss uses it
text: A running total: Income, $10,000; tax-exempt interest, plus $1,000; share of liabilities, plus $8,000; cash, minus $4,000; left for the loss, $15,000.
bridge h=360 $
- (start) Income | 10000
- Tax-exempt // interest | 1000
- Share of // liabilities | 8000
- Cash | -4000
- (total) Left for // the loss | 15000
[phone]
table | Amount
- Income | $10,000
- Tax-exempt interest | 1,000
- Share of liabilities | 8,000
- Cash | (4,000)
- (total) Left for the loss | $15,000
```

</MultipleChoice>

#### Gifts and Deaths {/* #gifts-and-deaths */}

<Picture name="estate" />

A gift or a death also ends an owner's interest, and each carryforward again follows its own limit. A loss suspended under §1366(d) is personal to the shareholder (Reg. §1.1366-2(a)(6)). It cannot follow the stock to a donee or an heir, so it is lost when the shareholder gives the stock away or dies holding it. The one exception is a lifetime transfer: a spouse, or a former spouse who receives the stock incident to a divorce, takes the loss over with it.

Passive losses that cleared the basis and at-risk limits are not simply lost, but neither a gift nor a death releases them the way a fully taxable sale to an unrelated party does. On a gift, the suspended passive losses are added to the basis of the interest immediately before the transfer, the donee takes that basis, and nobody ever deducts them (§469(j)(6)). At death, the losses are deductible on the decedent's final return only to the extent they exceed the step-up in basis the heir receives under §1014; the rest are never deductible (§469(g)(2)).

> **Example:** Kim dies holding Cub Inc. stock with a basis of \$2,000 and an FMV of \$10,000, and \$20,000 of passive losses from Cub are suspended. The step-up is \$8,000, so \$12,000 of the losses is deductible on her final return. Had she given the stock to her son instead, his basis would have been \$22,000 (\$2,000 + \$20,000), though for figuring a loss it could not exceed the stock's \$10,000 FMV at the time of the gift.

```drawing
id: FIG-TCP-00082
# Kim's $20,000 loss depends on how the stock leaves her
text: What becomes of Kim's $20,000 of suspended passive losses in three cases. If she sells the stock to a stranger in a taxable sale, all $20,000 is deducted. If she dies holding it, $12,000 is deducted on her final return, and the $8,000 of the step-up is lost. If she gives it to her son, nobody deducts it, and the $20,000 is added to the son's basis.
stack max=20000 She sells it to a stranger
- green 20000 $20,000 ;; Deducted
stack max=20000 She dies holding it
- green 12000 $12,000 ;; Deducted
- (hatch) 8000 $8,000 ;; Lost to the step-up
stack max=20000 She gives it to her son
- gray 20000 $20,000 ;; Added to his basis
```

<MultipleChoice id="MCQ-TCP-00415">

Jordan has a stock basis of zero in Bear Co., an S corporation in which he does not materially participate. He carries forward \$5,000 of Bear Co. losses suspended under the basis limit and \$18,000 suspended under the passive activity rules. On January 2, 2027, when the stock is worth \$40,000, he gives all of it to his daughter. Bear Co. has no items for 2027. What is the daughter's basis in the stock?

- \$0
  > This carries over Jordan's zero basis without adjustment. On a gift, the suspended passive losses are added to the basis of the interest just before the transfer.
- \$5,000
  > This adds the losses suspended under the basis limit, which are personal to Jordan and lost on the gift. The passive losses are the ones added to basis.
- [o] \$18,000
  > The \$18,000 of suspended passive losses is added to Jordan's zero basis immediately before the gift, and the daughter takes that basis.
- \$40,000
  > This steps the basis up to FMV, the rule for property acquired from a decedent. A donee takes the donor's basis, adjusted for the passive losses.

On a gift of an interest in a passive activity, the suspended passive losses are not deductible by anyone; instead, they increase the basis of the interest immediately before the transfer (§469(j)(6)). Jordan's basis becomes \$18,000, and his daughter takes it under §1015; because the stock's \$40,000 FMV exceeds that basis, the same \$18,000 applies for figuring a gain or a loss. The \$5,000 suspended under §1366(d) is personal to Jordan and is lost, because a gift to a child is not a transfer to a spouse or former spouse.

```drawing
id: FIG-TCP-00484
# The gift turns one loss into basis and ends the other
text: A bar. Jordan's suspended losses: $18,000 passive (added to the daughter's basis) and $5,000 (over basis: lost).
stack max=23000 Jordan's suspended losses
- green 18000 $18,000 passive ;; Added to the daughter's basis
- (hatch) 5000 $5,000 ;; Over basis: lost
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00416">

At his death on March 1, 2027, Alex owns 25% of Polar Inc., an S corporation in which he did not materially participate. The stock, which passes to his son, is worth \$11,000, and Alex's basis in it is zero. Alex has \$9,000 of Polar losses suspended under the basis limit and \$14,000 suspended under the passive activity rules. Polar has no 2027 items before his death. What amount of the losses is deductible on Alex's final return?

- [o] \$3,000
  > The passive losses are deductible only to the extent they exceed the \$11,000 step-up his son receives, and the basis-limited losses are lost.
- \$12,000
  > This reduces both carryforwards by the step-up. The \$9,000 suspended under §1366(d) is personal to Alex and is lost at his death; only the passive losses survive, reduced by the step-up.
- \$14,000
  > This releases all of the passive losses, as on a fully taxable sale to an unrelated buyer. At death, they are deductible only to the extent they exceed the step-up in basis.
- \$23,000
  > This deducts both carryforwards in full. Losses suspended for lack of basis end with the shareholder, and passive losses are reduced by the step-up.

At death, suspended passive losses are deductible on the final return only to the extent they exceed the increase in basis under §1014 (§469(g)(2)). The son's basis is the stock's \$11,000 FMV, against Alex's zero basis, so the step-up is \$11,000, and \$14,000 - \$11,000 = \$3,000 is deductible; the other \$11,000 is never deductible. The \$9,000 suspended under §1366(d) is personal to Alex, does not pass to his son, and is lost.

```drawing
id: FIG-TCP-00485
# Only the loss beyond the step-up is deducted
text: Bars to compare. The son's step-up, from zero: $11,000: $11,000. Alex's passive losses: $14,000: $11,000 (never deducted) and $3,000 (deducted).
stack max=14000 The son's step-up, from zero: $11,000
- gray 11000 $11,000
stack max=14000 Alex's passive losses: $14,000
- (hatch) 11000 $11,000 ;; Never deducted
- green 3000 $3,000 ;; Deducted
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Review Step / Rule | What to Verify |
|---|---|
| **Trace to source documents** | Reconcile starting basis to the prior-year schedule, verify Schedule K-1 lines (separately stated items, distributions, debt shares), and confirm direct loan notes |
| **S corporation ordering** | Adjust stock basis in order: income/gains first, then distributions, then nondeductible expenses, then losses/deductions; debt basis is restored before stock basis in later profitable years |
| **S corporation debt basis** | Only bona fide direct loans from the shareholder create debt basis; shareholder guarantees of corporate bank debt do not create basis until the shareholder actually pays |
| **Partner outside basis** | Adjust for contributions, income, and debt increases first; then distributions and debt decreases; then nondeductible expenses and losses; basis can never drop below zero |
| **Four loss limitations (in order)** | Apply (1) Basis, (2) At-risk (§465), (3) Passive activity (§469), and (4) Excess business loss (§461(l)), with excess business loss carrying forward as an NOL |
| **Dispositions, gifts, and death** | Taxable sale to unrelated buyer releases suspended passive losses; gift adds passive losses to donee basis (basis-limited losses are lost); death allows passive losses only above the FMV step-up |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-TCP-00417">

Kim starts 2026 with stock basis of \$20,000 and debt basis of \$10,000 in Cub Inc., her wholly owned S corporation with no accumulated E&P. For 2026, Cub distributes land (basis \$25,000, FMV \$40,000) to her, and its only other items are \$2,000 of nondeductible expenses and a \$30,000 ordinary business loss. Kim has not elected to deduct losses before nondeductible expenses. What amount of the loss can she deduct under the basis limitation, and what gain does she recognize because the distribution exceeds her stock basis, respectively?

- [o] \$8,000; \$5,000
  > Cub's \$15,000 gain raises stock basis to \$35,000, the land comes out at its \$40,000 FMV with a \$5,000 excess, and the nondeductible expenses leave \$8,000 of debt basis for the loss.
- \$8,000; \$20,000
  > This leaves out Cub's \$15,000 gain on the land, which passes through and increases stock basis before the distribution reduces it.
- \$10,000; \$5,000
  > This lets the nondeductible expenses stop at zero stock basis. Once stock basis is gone, they reduce debt basis, just as losses do.
- \$18,000; \$0
  > This reduces stock basis by Cub's \$25,000 basis in the land. A distribution of property reduces stock basis by its FMV.

Cub recognizes a \$15,000 gain under §311(b) (\$40,000 - \$25,000), which passes through and raises Kim's stock basis to \$35,000. The distribution reduces stock basis by the land's \$40,000 FMV, so the \$5,000 excess is capital gain and stock basis is zero; distributions never reduce debt basis. The nondeductible expenses come next and, with no stock basis left, reduce debt basis from \$10,000 to \$8,000. The \$30,000 loss then uses the \$8,000 of debt basis, and \$22,000 is suspended. Kim's basis in the land is its \$40,000 FMV.

```drawing
id: FIG-TCP-00486
# The land empties the stock, so the loss meets the loan
text: A table. Start, Stock: $20,000; Debt: $10,000. Cub's gain on the land, Stock: 15,000. Land, up to the basis there is, Stock: (35,000). Nondeductible expenses, Debt: (2,000). Left for the loss, Stock: $0; Debt: $8,000. The land is worth $40,000, so the last $5,000 is gain.
table Kim's 2026 | Stock | Debt
- Start | $20,000 | $10,000
- Cub's gain on the land | 15,000 |
- Land, up to the basis there is | (35,000) |
- Nondeductible expenses | | (2,000)
- (total) Left for the loss | $0 | $8,000
small The land is worth $40,000, so the last $5,000 is gain.
[phone]
table | Stock | Debt
- Start | $20,000 | $10,000
- Gain on land | 15,000 |
- Land | (35,000) |
- Expenses | | (2,000)
- (total) For the loss | $0 | $8,000
small The land is worth $40,000, so the last $5,000 is gain.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00418">

Grizzly Inc., Sam's wholly owned S corporation with no accumulated E&P, owes him \$25,000 on a written note. At the start of 2026, he has no stock basis, \$10,000 of debt basis, and no losses carried forward. For 2026, Grizzly has \$12,000 of ordinary business income and no other items, distributes \$15,000 of cash to Sam, and repays none of the note. What gain does Sam recognize on the distribution, and what is his debt basis at December 31, 2026, respectively?

- \$0; \$7,000
  > This lets the part of the distribution that exceeds stock basis reduce debt basis. Distributions reduce only stock basis, and any excess is gain.
- [o] \$3,000; \$10,000
  > The distribution exceeds the year's income, so there is no net increase to restore debt basis; the income goes to stock basis, and the \$3,000 excess distribution is capital gain.
- \$15,000; \$10,000
  > This tests the distribution against the zero stock basis at the start of the year. The year's income increases stock basis before distributions reduce it.
- \$15,000; \$22,000
  > This restores debt basis with all \$12,000 of income. Only a net increase, income in excess of the year's distributions and other decreases, restores debt basis.

A reduction in debt basis is restored only by a net increase: the amount by which the year's income items exceed its decreases, distributions included. Grizzly's \$12,000 of income is less than the \$15,000 distribution, so there is no net increase, and debt basis stays at \$10,000. The income increases stock basis to \$12,000, the distribution reduces it to zero, and the \$3,000 excess is capital gain. Until a later net increase restores debt basis, 60% of every dollar Grizzly repays on the note will be gain.

```drawing
id: FIG-TCP-00487
# No net increase, so the note's basis stays at $10,000
text: Bars to compare. Income: $12,000: $12,000 (all to stock basis). Cash to Sam: $15,000: $12,000 (tax-free) and $3,000 (gain).
stack max=15000 Income: $12,000
- gray 12000 $12,000 ;; All to stock basis
stack max=15000 Cash to Sam: $15,000
- gray 12000 $12,000 ;; Tax-free
- green 3000 $3,000 ;; Gain
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00419">

Kim, whose outside basis in Kodiak Partners is \$5,000, contributes land (adjusted basis \$12,000, FMV \$60,000) to it, subject to a \$40,000 recourse mortgage that Kodiak assumes. Afterward, her share of the mortgage is \$20,000, and her share of Kodiak's other liabilities is unchanged. The contribution is not part of a disguised sale. What gain does Kim recognize on the contribution?

- [o] \$3,000
  > The net relief of \$20,000 (\$40,000 assumed less her \$20,000 share) exceeds her \$17,000 of basis (\$5,000 + \$12,000) by \$3,000.
- \$8,000
  > This tests the net relief against the land's \$12,000 basis alone. The deemed distribution reduces Kim's whole outside basis, including the \$5,000 she had before.
- \$20,000
  > This taxes the whole net relief from the mortgage. A deemed distribution of money is gain only to the extent it exceeds outside basis.
- \$28,000
  > This applies the S corporation rule of §357(c), comparing the whole mortgage with the land's basis. A partner nets her share of the assumed debt against the relief and tests the result against her whole outside basis.

When Kodiak assumes the mortgage, Kim is relieved of \$40,000 of debt, a deemed distribution of money, and she takes on a \$20,000 share of it as a partnership liability, a deemed contribution. Only the net \$20,000 decrease reduces her basis. Her basis before it is \$5,000 + \$12,000 = \$17,000, so \$3,000 is gain under §731(a), and her outside basis ends at zero. Had she contributed the same land to an S corporation she controlled, §357(c) would have made the whole \$28,000 excess of the mortgage over the land's basis gain.

```drawing
id: FIG-TCP-00488
# Half of the mortgage comes back to Kim as a partner
text: Bars to compare. Mortgage Kodiak takes over: $40,000: $20,000 (Kim's share of it) and $20,000 (net relief). Net relief: $20,000: $17,000 (her basis, $5,000 + $12,000) and $3,000 (gain).
stack max=40000 Mortgage Kodiak takes over: $40,000
- gray 20000 $20,000 ;; Kim's share of it
- green 20000 $20,000 ;; Net relief
stack max=40000 Net relief: $20,000
- gray 17000 $17,000 ;; Her basis, $5,000 + $12,000
- green 3000 $3,000 ;; Gain
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00420">

Limited partner Pat has a 40% share of the profits, losses, and excess nonrecourse liabilities of Kodiak Partners LP. At December 31, 2026, Kodiak owes \$100,000 on a recourse bank loan, on which only Sam, the general partner, bears the economic risk of loss, and \$50,000 on a nonrecourse mortgage. Before her share of these liabilities and her \$80,000 share of the 2026 ordinary business loss, Pat's outside basis is \$10,000. What amount of the loss is allowed under the basis limitation?

- \$10,000
  > This leaves Pat's share of Kodiak's liabilities out of her basis. A limited partner's outside basis includes her share of the nonrecourse debt.
- [o] \$30,000
  > Pat's basis is her \$10,000 plus 40% of the \$50,000 nonrecourse mortgage; the recourse loan belongs to Sam, who bears its risk of loss.
- \$50,000
  > This reverses the two sharing rules, giving Pat 40% of the recourse loan and none of the mortgage. Recourse debt goes to the partner who bears the risk of loss, and nonrecourse debt is shared by profits.
- \$70,000
  > This shares the recourse loan by profit shares too. Sam, the general partner, bears its economic risk of loss, so none of it is Pat's.

Pat's outside basis includes her share of Kodiak's liabilities. The recourse loan is allocated entirely to Sam, the general partner who bears its economic risk of loss. The nonrecourse mortgage is shared by profits, so Pat's share is 40% × \$50,000 = \$20,000, and her basis is \$10,000 + \$20,000 = \$30,000. She can deduct \$30,000 under §704(d), subject to the at-risk and passive activity limits that come next, and carries the other \$50,000 forward.

```drawing
id: FIG-TCP-00489
# The mortgage gives Pat basis, but the bank loan does not
text: A table. Before liabilities: $10,000. 40% of the $50,000 mortgage: 20,000. The $100,000 bank loan, all Sam's: 0. Loss allowed: $30,000.
table Pat's basis for the loss | Amount
- Before liabilities | $10,000
- 40% of the $50,000 mortgage | 20,000
- The $100,000 bank loan, all Sam's | __=yellow 0__
- (total) Loss allowed | $30,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00421">

Kim and Alex file a joint return for 2026. Kim's Schedule K-1 from Cub Inc., an S corporation in which she materially participates, shows a \$700,000 ordinary business loss. Her stock and debt basis before the loss total \$600,000, all at risk. Alex has \$200,000 of wages and \$50,000 of net income from a sole proprietorship, a consulting business. The 2026 excess business loss threshold is \$256,000 (\$512,000 on a joint return). What is the couple's excess business loss for 2026?

- [o] \$38,000
  > Only the \$600,000 that clears the basis limit reaches §461(l); net of Alex's \$50,000 of business income, it exceeds the \$512,000 joint threshold by \$38,000.
- \$88,000
  > This leaves out Alex's consulting income. On a joint return, the limit compares the spouses' combined business deductions with their combined business income.
- \$138,000
  > This applies §461(l) to the whole \$700,000 loss. The excess business loss limit applies last, to the \$600,000 that cleared the basis limit; the other \$100,000 waits under §1366(d).
- \$294,000
  > This uses the threshold for a single taxpayer. A joint return uses \$512,000 for 2026.

The loss passes the basis limit first: \$600,000 is allowed and \$100,000 is suspended under §1366(d). The \$600,000 is at risk and nonpassive, so all of it reaches §461(l). On a joint return the spouses' business items are combined: \$600,000 of business deductions less Alex's \$50,000 of business income is a \$550,000 net business loss, \$38,000 more than the \$512,000 threshold. Alex's wages are not business income. Of the \$600,000 loss, \$562,000 is allowed in 2026, but that is more than the couple's \$250,000 of wages and consulting income, so the part their income does not absorb is a net operating loss too. The \$38,000 excess business loss is added to it, and both carry forward to 2027 as an NOL.

```drawing
id: FIG-TCP-00490
# Three amounts come off before the excess
text: A running total: Kim's loss, $700,000; over her basis, minus $100,000; Alex's business, minus $50,000; joint threshold, minus $512,000; excess loss, $38,000.
bridge h=360 $
- (start) Kim's // loss | 700000
- Over // her basis | -100000
- Alex's // business | -50000
- Joint // threshold | -512000
- (total) Excess // loss | 38000
[phone]
table | Amount
- Kim's loss | $700,000
- Over her basis | (100,000)
- Alex's business | (50,000)
- Joint threshold | (512,000)
- (total) Excess loss | $38,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00422">

Taylor's only passive activity is his interest in Cub Entertainment, an S corporation with no accumulated E&P. At the start of 2026, his stock basis was \$18,000. His \$18,000 share of Cub's 2026 ordinary loss was suspended only under the passive activity rules. For 2027, Cub allocates him \$4,000 of ordinary business income and \$1,000 of tax-exempt interest and distributes \$3,000 of cash to him. What amount of the suspended loss can Taylor deduct in 2027, and what is his stock basis at the end of 2027, respectively?

- \$0; \$2,000
  > This holds the passive loss until Taylor disposes of his stock. Suspended passive losses are also allowed against passive income in a later year, and Cub's \$4,000 of income is passive.
- \$4,000; \$0
  > This reduces stock basis a second time when the passive loss is deducted. The loss already reduced basis in 2026, when it cleared the basis limit.
- [o] \$4,000; \$2,000
  > Cub's \$4,000 of passive income frees \$4,000 of the suspended loss, and stock basis is \$5,000 of increases less the \$3,000 distribution.
- \$4,000; \$20,000
  > This treats the suspended passive loss as never having reduced basis. Basis falls by every loss that clears the basis limit, even when a later limit suspends it.

Taylor's 2026 loss cleared the basis limit, so his stock basis fell to zero at the end of 2026 even though the passive rules suspended the deduction. In 2027, the \$4,000 of ordinary income and \$1,000 of tax-exempt interest raise basis to \$5,000, and the \$3,000 distribution, which is tax-free, reduces it to \$2,000. The \$4,000 of income from Cub is passive income, so Taylor deducts \$4,000 of the suspended loss and carries \$14,000 to 2028. The tax-exempt interest is not passive income.

```drawing
id: FIG-TCP-00491
# The old loss used its basis in 2026, not again in 2027
text: A table. Start, Stock basis: $0; Passive loss waiting: $18,000. Ordinary income, Stock basis: 4,000; Passive loss waiting: (4,000). Tax-exempt interest, Stock basis: 1,000. Cash, Stock basis: (3,000). End, Stock basis: $2,000; Passive loss waiting: $14,000.
table Taylor's 2027 | Stock basis | Passive loss waiting
- Start | $0 | $18,000
- Ordinary income | 4,000 | (4,000)
- Tax-exempt interest | 1,000 |
- Cash | (3,000) |
- (total) End | $2,000 | $14,000
[phone]
table | Basis | Loss waiting
- Start | $0 | $18,000
- Income | 4,000 | (4,000)
- Tax-exempt | 1,000 |
- Cash | (3,000) |
- (total) End | $2,000 | $14,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00423">

Kim owns all of Cub Inc., an S corporation, and has no debt basis. Her 2025 Form 7203 ends with stock basis of zero and \$12,000 of suspended losses: a \$9,000 ordinary business loss and a \$3,000 net capital loss. For 2026, Cub has \$6,000 of ordinary business income and no other items and makes no distributions. What amounts of the carried-forward ordinary loss and capital loss clear the basis limit in 2026, respectively?

- \$3,000; \$3,000
  > This applies basis to the capital loss first. When basis cannot absorb every loss item, it is spread over the items in proportion to their amounts.
- [o] \$4,500; \$1,500
  > The \$6,000 of basis covers half of the \$12,000 of carried losses, so half of each item, \$4,500 and \$1,500, clears the limit.
- \$6,000; \$0
  > This applies basis to the ordinary loss first. The allowed amount is spread pro rata over all the loss items, keeping each one's character.
- \$9,000; \$3,000
  > This releases both carryforwards in full. A suspended loss is allowed only to the extent of basis in the year it is carried to, here \$6,000.

Losses suspended under §1366(d) are treated as incurred in 2026, so they go through the 2026 schedule after the year's income: Cub's \$6,000 of income gives Kim \$6,000 of stock basis to absorb \$12,000 of carried losses. When basis falls short, the allowed amount is spread over the loss items in proportion to their size: \$6,000 × 9/12 = \$4,500 of the ordinary loss and \$6,000 × 3/12 = \$1,500 of the capital loss. The other \$4,500 of ordinary loss and \$1,500 of capital loss carry to 2027 with their character, and stock basis ends at zero.

```drawing
id: FIG-TCP-00492
# Half the basis needed clears half of each loss
text: Bars to compare. Ordinary loss: $9,000: $4,500 (clears) and $4,500 (to 2027). Capital loss: $3,000: $1,500 (clears) and $1,500 (to 2027).
stack max=9000 Ordinary loss: $9,000
- green 4500 $4,500 ;; Clears
- (hatch) 4500 $4,500 ;; To 2027
stack max=9000 Capital loss: $3,000
- green 1500 $1,500 ;; Clears
- (hatch) 1500 $1,500 ;; To 2027
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00424">

On December 31, 2026, incident to their divorce, Jordan transfers all of his shares of Bear Co., an S corporation, to Sarah, who materially participates in its business. He has no stock or debt basis and carries forward \$12,000 of ordinary losses suspended under the basis limit. For 2027, Bear Co. allocates \$10,000 of ordinary business income to Sarah and makes no distributions. What amount of the suspended loss can Sarah deduct in 2027?

- \$0
  > This treats the suspended loss as lost when Jordan transferred the stock, the result on a sale or a gift. A transfer to a former spouse incident to divorce carries the loss to her.
- \$6,000
  > This splits the suspended loss between Jordan and Sarah. Jordan transferred all of his shares, so all of the loss goes with them.
- [o] \$10,000
  > The \$12,000 loss is treated as Sarah's for 2027, and the \$10,000 of basis she gets from the year's income lets her deduct \$10,000 of it.
- \$12,000
  > This deducts the whole carried loss. Sarah takes Jordan's zero basis under §1041, so she can deduct the loss only to the extent of her own basis.

A loss suspended under §1366(d) is personal to the shareholder, with one exception: when stock is transferred to a spouse, or to a former spouse incident to divorce, the loss is treated as incurred by the corporation in the next year with respect to the transferee. Sarah takes the stock at Jordan's zero basis under §1041, so the \$12,000 loss is hers for 2027. Bear Co.'s \$10,000 of income raises her basis to \$10,000, and she deducts \$10,000 of the loss, carrying \$2,000 to 2028. Jordan has nothing left to deduct.

```drawing
id: FIG-TCP-00493
# Only a spouse or former spouse takes the losses too
text: A table. A buyer: Lost. His child, as a gift: Lost. His heir: Lost. Sarah, in the divorce: Hers, once she has basis.
table Jordan's stock goes to | Losses over his basis
- A buyer | Lost
- His child, as a gift | Lost
- His heir | Lost
- __Sarah, in the divorce__ | Hers, once she has basis
[phone]
table Stock goes to | His losses
- A buyer | Lost
- His child | Lost
- His heir | Lost
- __Sarah__ | Now hers
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00425">

Marcus owns 20% of the stock of Cub Entertainment, an S corporation and his only passive activity, and carries forward \$30,000 of its losses, suspended only under the passive activity rules. Which of the following transactions, none of which would produce a gain, would allow Marcus to deduct all of the losses in the year it occurs?

- A gift of all of his shares to his daughter
  > A gift does not release suspended passive losses. They are added to the basis of the shares, and the daughter takes that basis.
- A sale of all of his shares to his brother for cash
  > A sale to a related party, such as a brother, does not release the losses. They stay suspended until the brother disposes of the shares to an unrelated party.
- A sale of half of his shares to an unrelated buyer for cash
  > Selling half of the shares does not dispose of Marcus's entire interest in Cub's activity, so the losses stay suspended.
- [o] A sale of all of his shares to an unrelated buyer for cash
  > A fully taxable sale of his entire interest to an unrelated party releases all of the suspended losses from Cub's activity, even with no gain on the sale.

Suspended passive losses are released in full only by a disposition of the taxpayer's entire interest in the activity, in a fully taxable transaction, to a party that is not related (§469(g)(1)). A sale of all of Marcus's shares to an unrelated buyer qualifies even though it produces no gain. A brother is related under §267(b), so after that sale the losses stay suspended until the brother sells to someone unrelated to Marcus; a gift adds the losses to the basis of the shares (§469(j)(6)); and a partial sale leaves Marcus with part of his interest.

```drawing
id: FIG-TCP-00494
# One kind of sale frees all of the losses
text: Questions in order. Do all of his shares go? If no: Half of them sold. Is the transfer fully taxable? If no: A gift to his daughter. Is the buyer unrelated to him? If no: A sale to his brother. At the end: All $30,000 is released.
fork
- Do all of his shares go? | No > Half of them sold
- Is the transfer fully taxable? | No > A gift to his daughter
- Is the buyer unrelated to him? | No > A sale to his brother
- (end) All $30,000 is released
```

</MultipleChoice>
