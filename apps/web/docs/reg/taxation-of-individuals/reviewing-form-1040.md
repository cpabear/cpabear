---
uid: reg-reviewing-form-1040
description: "Review exercises for Form 1040: find the errors in income, deductions, and losses. Free REG chapter with practice questions."
---

# Review Exercise: Form 1040

<Picture name="magnifier" />

The individual chapters teach you to compute gross income, adjusted gross income (AGI), taxable income, and the losses an individual may deduct. The REG blueprint then asks you to check someone else's computation. Under Area IV, Federal Taxation of Individuals, three topics end with the same pair of tasks, all at the **Analysis** skill level. For gross income they read:

> "Review Form 1040 - U.S. Individual Income Tax Return and supporting documentation, including any source data used to create the return, to determine the completeness and accuracy of the gross income reported."
>
> "Review and resolve discrepancies identified by automated diagnostic and validation checks to ensure the completeness and accuracy of the gross income reported on Form 1040 - U.S. Individual Income Tax Return based on the source data used to prepare the form."

The blueprint repeats the pair for "the accuracy of the adjusted gross income and taxable income reported" and for "the accuracy of the losses reported" and "the loss limitations reported." A task-based simulation can hand you a stack of Forms W-2, 1099, and K-1, a draft return, and a list of software messages, and ask what is wrong.

<Picture name="laptop-messages" />

This chapter works two exercises for tax year 2026, each with source data, a draft return, the software's messages, and a worked solution: a married couple whose return tests gross income, AGI, and taxable income, and a single taxpayer whose return tests losses. A shorter example then covers mistakes that no message points to, and a checklist and exam tips close the chapter. The exercises apply the method and the placement rules in [How to Review Form 1040](./how-to-review-form-1040.md): [how to work a diagnostic message](./how-to-review-form-1040.md#how-to-work-a-diagnostic-message), [where each common item goes on the 2026 return](./how-to-review-form-1040.md#where-items-go-on-the-2026-form-1040), and the information returns behind the most common errors, so read that chapter first. The rules themselves are taught in [Gross Income](./gross-income.md), [Adjustments and Deductions](./adjustments-and-deductions.md), [Pass-Through Entity Reporting](./pass-through-entity-reporting.md), and [Loss Limitations](./loss-limitations.md). This chapter's companion for entity returns is [Review Exercise: Forms 1120-S and 1065](../taxation-of-entities/reviewing-forms-1120-s-and-1065.md).

## Exercise 1: Nina and Owen (Income and Deductions) {/* #exercise-1-nina-and-owen-income-and-deductions */}

{/* #EX-REG-00002 */}

Nina and Owen are married, file jointly, and are both 45, with no dependents. Owen is the marketing director of Polar Inc. Nina is a partner in Honeycomb & Hollow LLP, a CPA firm. The couple had family coverage under a high-deductible health plan through Polar Inc. all year. A staff accountant prepared their 2026 return from the documents below.

### Source Data {/* #source-data */}

| Information returns for 2026 | Amount |
|---|---:|
| Form W-2, Owen, Polar Inc.: box 1, wages | \$205,000 |
| Box 12, code D, 401(k) deferrals | \$24,500 |
| Box 12, code W, employer contributions to an HSA | \$4,000 |
| Box 17, state income tax withheld | \$11,000 |
| Form 1099-INT, Kodiak Bank: box 1, interest | \$2,000 |
| Form 1099-INT, Sun Bear Securities: box 1, interest | \$1,000 |
| Box 8, tax-exempt interest | \$6,000 |
| Form 1099-DIV, Sun Bear Securities: box 1a, ordinary dividends | \$8,000 |
| Box 1b, qualified dividends | \$6,000 |
| Box 2a, capital gain distributions | \$2,500 |
| Form 1099-MISC, Arctic Freight Co.: box 3, other income | \$20,000 |
| Schedule K-1 (Form 1065), Nina: box 1, ordinary business income | \$260,000 |
| Boxes 4a and 4c, guaranteed payments for services | \$160,000 |
| Box 14, code A, net earnings from self-employment | \$420,000 |
| Box 19, code A, cash distributions | \$200,000 |
| Box 20, code Z, qualified business income (marked as an SSTB) | \$260,000 |
| Form 5498-SA, Owen's HSA: 2026 contributions | \$7,000 |
| Form 5498, Nina's traditional IRA: 2026 contributions | \$7,500 |
| Form 1098: mortgage interest | \$24,000 |

<Picture name="filing-cabinet" />

Notes from the client file:

1. In 2025 an Arctic Freight Co. truck struck Owen's car and broke his leg. In 2026 he settled his claim for \$70,000: \$50,000 of compensatory damages for the injury and \$20,000 of punitive damages, the amount on the Form 1099-MISC.
2. Nina's father died in March 2026. As the beneficiary of his life insurance policy, she received a lump-sum death benefit of \$200,000.
3. Owen's mother gave the couple \$30,000 in cash toward a new roof.
4. The HSA contributions on Form 5498-SA are the \$4,000 Polar Inc. contributed through payroll and \$3,000 that Owen deposited from the couple's checking account.
5. Owen participates in Polar Inc.'s 401(k) plan. Nina is not covered by a retirement plan at her firm.
6. The mortgage, originally \$600,000, was used to buy the couple's home in 2021. They paid \$14,000 of real estate taxes in 2026, and Nina paid \$25,000 of 2026 state estimated income tax during 2026.
7. The couple gave \$15,000 of cash to public charities and has written acknowledgments. They paid \$8,000 of unreimbursed medical and dental expenses.

### Draft Return {/* #draft-return */}

| Draft Form 1040, income and AGI | Amount |
|---|---:|
| Line 1a, wages | \$205,000 |
| Line 2a, tax-exempt interest | \$0 |
| Line 2b, taxable interest | \$9,000 |
| Lines 3a and 3b, qualified and ordinary dividends | \$6,000 and \$8,000 |
| Line 7a, capital gain ("Schedule D not required" checked) | \$2,500 |
| Schedule 1, line 5, partnership income from Schedule E | \$260,000 |
| Schedule 1, line 8z, other income: life insurance proceeds | \$200,000 |
| Line 8, additional income from Schedule 1 | \$460,000 |
| **Line 9, total income** | **\$684,500** |
| Schedule 1, line 13, HSA deduction | \$7,000 |
| Schedule 1, line 15, deductible part of self-employment tax | \$14,921 |
| Schedule 1, line 20, IRA deduction | \$0 |
| Line 10, adjustments to income | \$21,921 |
| **Line 11a, adjusted gross income** | **\$662,579** |

| Draft deductions and taxable income | Amount |
|---|---:|
| Schedule A, line 4, medical and dental expenses | \$0 |
| Schedule A, line 5e, state and local taxes | \$40,400 |
| Schedule A, line 10, home mortgage interest | \$24,000 |
| Schedule A, line 13, gifts to charity after the 0.5% floor | \$11,687 |
| Line 12e, itemized deductions | \$76,087 |
| Lines 13a and 13b, Schedule 1-A and QBI deductions | \$0 |
| **Line 15, taxable income** | **\$586,492** |

The draft also includes Schedule SE for Nina (line 2, \$260,000; self-employment tax, \$29,841) and Form 8606 reporting a \$7,500 nondeductible IRA contribution.

### Messages Raised by the Software {/* #messages-raised-by-the-software */}

| No. | Message |
|---|---|
| 1 | Form 1099-INT from Sun Bear Securities reports tax-exempt interest of \$6,000 in box 8, but Form 1040, line 2a is zero. |
| 2 | Schedule 1, line 8z (other income) includes "Life insurance proceeds" (\$200,000). No information return supports the amount. |
| 3 | Form 1099-MISC from Arctic Freight Co. (box 3, other income, \$20,000) has not been entered. |
| 4 | Schedule SE, line 2 (\$260,000) does not equal Schedule K-1 (Form 1065), box 14, code A (\$420,000). |
| 5 | Form 8889: contributions you made (line 2, \$7,000) include employer contributions reported on Form W-2, box 12, code W (\$4,000). |
| 6 | Schedule A, line 5e (\$40,400) was entered directly, and Form 1040, line 11b is more than \$505,000. Complete the SALT limitation worksheet. |
| 7 | Schedule K-1 reports qualified business income of \$260,000 (box 20, code Z), but Form 1040, line 13b is zero. |

Before reading the solution, work each message: find its cause in the source data, decide where the item belongs, and compute the corrected AGI and taxable income.

### Solution {/* #solution */}

<Picture name="w2" />

**Message 1: municipal bond interest reported as taxable.** Box 8 of Form 1099-INT reports interest on state and local bonds, which is excluded from gross income. Move the \$6,000 from Schedule B to line 2a, leaving \$3,000 on line 2b. Line 2a is not part of total income, but it is still reported, because it counts in provisional income for taxing Social Security benefits. Gross income **decreases \$6,000**.

**Message 2: life insurance proceeds included.** Proceeds paid because of the insured's death are excluded from gross income, and the Form 1040 instructions list them as nontaxable income that does not belong on line 8z. The missing information return is the clue: an insurer reports any taxable part, such as interest on proceeds paid in installments, on Form 1099-INT or 1099-R. Nina received a lump sum, so remove the \$200,000. Gross income **decreases \$200,000**. The \$30,000 gift from Owen's mother is excluded from income, and the draft correctly leaves it off.

**Message 3: punitive damages omitted.** The preparer treated the whole \$70,000 settlement as damages for a physical injury. The \$50,000 of compensatory damages for Owen's broken leg is excluded from gross income, but the \$20,000 of **punitive damages is taxable** even in a physical injury case, which is why Arctic Freight Co. issued a Form 1099-MISC. Enter the form and report the \$20,000 on Schedule 1, line 8z. Gross income **increases \$20,000**.

<Picture name="cash" />

**Message 4: guaranteed payments omitted.** Box 14, code A is box 1 plus the guaranteed payments: \$260,000 + \$160,000 = \$420,000. The preparer entered only box 1. A guaranteed payment is ordinary income to the partner, reported on Schedule E with the box 1 amount as nonpassive income, and a payment for services is also self-employment income (see [Pass-Through Entity Reporting](./pass-through-entity-reporting.md#guaranteed-payments)). Add \$160,000 to Schedule E, so Schedule 1, line 5 becomes \$420,000, and to Schedule SE. Gross income **increases \$160,000**. The \$200,000 of distributions in box 19 is a different thing: a withdrawal that reduces Nina's basis, not income.

The fix also raises the deduction for half of self-employment tax. Nina's net earnings become \$420,000 × 92.35% = \$387,870. The 12.4% Social Security portion was already capped at the \$184,500 wage base on the draft (\$22,878; Owen's wages do not count against Nina's base), so only the 2.9% Medicare portion grows, to \$11,248. Self-employment tax rises from \$29,841 to \$34,126, and the deduction on Schedule 1, line 15 from \$14,921 to \$17,063, so adjustments **increase \$2,142**. The extra self-employment tax, the additional Medicare tax, and the net investment income tax change the tax but not taxable income, so this exercise leaves them aside (see [Other Individual Taxes](./other-individual-taxes.md)).

<Picture name="two-savers" />

**Message 5: HSA employer contributions deducted again.** Employer contributions, including any pretax contributions made through a cafeteria plan, are reported in box 12 with code W and are already excluded from box 1. Deducting them again counts the same \$4,000 twice. Only the \$3,000 Owen deposited himself is deductible, and total contributions of \$7,000 are within the 2026 family limit of \$8,750. Schedule 1, line 13 falls to \$3,000, so adjustments **decrease \$4,000**.

With messages 1 to 5 fixed, total income is \$658,500, adjustments are \$20,063, and **AGI is \$638,437**. Only now can the deductions that depend on AGI be checked.

**Message 6: SALT deduction not phased down.** The couple paid \$50,000 of state and local taxes (\$11,000 withheld, \$25,000 of estimated payments, and \$14,000 of real estate taxes). The \$40,400 cap for 2026 shrinks by 30% of MAGI (here, AGI) over \$505,000, but not below \$10,000. The reduction is 30% × (\$638,437 - \$505,000) = \$40,031, which would leave \$369, so the \$10,000 floor applies. Line 5e is **\$10,000**, and itemized deductions **decrease \$30,400**. The new AGI also moves the charitable floor: 0.5% of AGI is \$3,192 instead of \$3,313, so line 13 rises to \$11,808. Medical expenses stay at zero, correctly, because \$8,000 is far below the 7.5% floor of \$47,883. Itemized deductions of \$45,808 still beat the \$32,200 standard deduction, and the overall limit for the 37% bracket cannot apply with AGI below the \$768,700 start of the joint 37% bracket.

<Picture name="marked-return" />

**Message 7: QBI deduction is zero.** No change. Honeycomb & Hollow LLP is an accounting practice, a specified service trade or business (SSTB), and taxable income before the QBI deduction (\$592,629, and \$586,492 on the draft) is above \$553,500, the top of the 2026 joint phase-in range. Above that point, SSTB income produces no deduction (see [Adjustments and Deductions](./adjustments-and-deductions.md#qualified-business-income-qbi-deduction)), and Nina's guaranteed payments would not be QBI in any case. Clear the message with a note.

The IRA contribution was right without any message. Owen is an active participant in a retirement plan (box 13 of his Form W-2 is checked), so Nina's deduction phases out between MAGI of \$242,000 and \$252,000 for 2026, and at \$638,437 none of her \$7,500 is deductible. The draft correctly reports it on Form 8606 as a nondeductible contribution, which gives her basis so it is not taxed again when withdrawn.

The corrections pull in opposite directions:

| Form 1040 | Draft | Change | Corrected |
|---|---:|---:|---:|
| Line 2b, taxable interest | \$9,000 | (\$6,000) | \$3,000 |
| Schedule 1, line 5, Schedule E | \$260,000 | \$160,000 | \$420,000 |
| Schedule 1, line 8z, other income | \$200,000 | (\$180,000) | \$20,000 |
| **Line 9, total income** | **\$684,500** | **(\$26,000)** | **\$658,500** |
| Schedule 1, line 13, HSA deduction | \$7,000 | (\$4,000) | \$3,000 |
| Schedule 1, line 15, half of SE tax | \$14,921 | \$2,142 | \$17,063 |
| Line 10, adjustments to income | \$21,921 | (\$1,858) | \$20,063 |
| **Line 11a, adjusted gross income** | **\$662,579** | **(\$24,142)** | **\$638,437** |
| Schedule A, line 5e, state and local taxes | \$40,400 | (\$30,400) | \$10,000 |
| Schedule A, line 13, gifts to charity | \$11,687 | \$121 | \$11,808 |
| Line 12e, itemized deductions | \$76,087 | (\$30,279) | \$45,808 |
| **Line 15, taxable income** | **\$586,492** | **\$6,137** | **\$592,629** |

<Picture name="scale" />

Look at how little the totals moved. The draft included \$206,000 of excluded items (the municipal interest and the life insurance) and left out \$180,000 of taxable items (the punitive damages and the guaranteed payments), so total income was off by only \$26,000. A reviewer who compared total income with last year's would have seen nothing wrong; only tracing each line to its source found the errors. And AGI fell by \$24,142 while taxable income rose by \$6,137, because the SALT phase-down took back more than the AGI corrections gave.

```drawing
id: FIG-REG-00197
# Large errors nearly cancel out in total income
text: A running total from the draft to the corrected total income. It starts at $684,500, falls by $6,000 of municipal interest and $200,000 of life insurance, rises by $20,000 of punitive damages and $160,000 of guaranteed payments, and ends at $658,500.
slide: reg/10.6/agi/2
bridge h=390 $
- (start) Draft | 684500
- Municipal interest | -6000
- Life insurance | -200000
- Punitive damages | +20000
- Guaranteed payments | +160000
- (total) Corrected | 658500
[phone]
svg h=870
<g><text x="0" y="36" font-weight="500">Draft</text><text x="820" y="36" text-anchor="end" font-weight="500">$684,500</text><bar x="0" y="56" width="820" height="56" class="gray" /></g>
<g><text x="0" y="182">Municipal interest</text><text x="820" y="182" text-anchor="end">-$6,000</text><bar x="813" y="202" width="7" height="56" class="gray" /></g>
<g><text x="0" y="328">Life insurance</text><text x="820" y="328" text-anchor="end">-$200,000</text><bar x="573" y="348" width="240" height="56" class="gray" /></g>
<g><text x="0" y="474">Punitive damages</text><text x="820" y="474" text-anchor="end">+$20,000</text><bar x="573" y="494" width="24" height="56" class="green" /></g>
<g><text x="0" y="620">Guaranteed payments</text><text x="820" y="620" text-anchor="end">+$160,000</text><bar x="597" y="640" width="192" height="56" class="green" /></g>
<g><text x="0" y="766" font-weight="500">Corrected</text><text x="820" y="766" text-anchor="end" font-weight="500">$658,500</text><bar x="0" y="786" width="789" height="56" class="gray" /></g>
```

<MultipleChoice id="MCQ-REG-00638">

Hugo and Mei file a joint 2026 return and had family coverage under a high-deductible health plan all year. Hugo's Form W-2 shows \$3,000 in box 12 with code W, and the Form 5498-SA for his HSA shows \$8,000 of contributions, including \$5,000 he deposited from their checking account. The 2026 family limit is \$8,750. The draft return deducts \$8,000 on Form 8889 and Schedule 1. What is the correct HSA deduction?

- [o] \$5,000
  > Only Hugo's own \$5,000 deposit is deductible. The employer's \$3,000 was already excluded from his wages in box 1.
- \$5,750
  > This deducts the room left under the limit (\$8,750 - \$3,000). The deduction is limited to what the taxpayer actually contributed, \$5,000.
- \$8,000
  > This is the draft's figure. It deducts the employer's \$3,000 again, although that amount was already excluded from Hugo's wages.
- \$8,750
  > This deducts the annual limit. The limit caps total contributions; the deduction is the taxpayer's own contributions within it.

Employer contributions to an HSA, reported in Form W-2, box 12, with code W, are excluded from box 1 wages, so they are never deducted a second time. Only contributions the taxpayer makes personally are an adjustment to income. Total contributions of \$8,000 are within the \$8,750 family limit, so all \$5,000 that Hugo deposited is deductible, and Schedule 1 falls by \$3,000.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00639">

Lia and Max file a joint 2026 return with modified AGI (MAGI) of \$245,000. Max is an active participant in his employer's 401(k) plan, and Lia has no employer plan. The draft reports her \$7,500 traditional IRA contribution as nondeductible on Form 8606. For joint filers, the deduction phases out between MAGI of \$129,000 and \$149,000 for an active participant and between \$242,000 and \$252,000 for a nonparticipant whose spouse is one. What is Lia's IRA deduction?

- \$0
  > This applies the active participant range, as the draft did. Lia is not an active participant herself, so her deduction phases out over the higher range for the spouse of an active participant.
- \$2,250
  > This is the amount of the reduction (\$7,500 × \$3,000 ÷ \$10,000), not the deduction that remains.
- [o] \$5,250
  > Lia's MAGI is \$3,000 into the \$10,000 phase-out range, so 30% of the \$7,500 deduction is lost and \$5,250 remains.
- \$7,500
  > This ignores Max's coverage. When one spouse is an active participant, the other spouse's deduction also phases out, though over a higher range.

Because Max is an active participant, Lia's deduction phases out between \$242,000 and \$252,000 of MAGI. At \$245,000 she is 30% of the way through the range, so her deduction is \$7,500 × (\$252,000 - \$245,000) ÷ \$10,000 = \$5,250, an adjustment on Schedule 1. The other \$2,250 stays a nondeductible contribution on Form 8606, which gives her basis. The correction lowers AGI by \$5,250, so the reviewer then rechecks every deduction that depends on AGI.

```drawing
id: FIG-REG-01339
# Lia's range starts long after Max's has ended
text: A chart of the deductible part of a $7,500 IRA contribution, by joint MAGI. For an active participant such as Max, it falls to zero between $129,000 and $149,000. For Lia, it falls between $242,000 and $252,000, and at $245,000 it is $5,250.
chart h=380 left=150 x=120..260 y=0..7500:2500 $ xt="129 $129, 149 $149, 242 $242, 252 $252"
- line gray 120,7500 129,7500 149,0 260,0 at=152,3600 to=139 ;; Max's own deduction
- line green 120,7500 242,7500 252,0 260,0
- at=221,5250 dot green 245,5250 ;; Lia: $5,250
small Joint MAGI, in thousands
[phone]
chart h=380 left=150 x=120..260 y=0..7500:2500 $ xt="129 $129, 245 $245"
- line gray 120,7500 129,7500 149,0 260,0 at=152,1800 ;; Max's own
- line green 120,7500 242,7500 252,0 260,0
- at=188,5250 dot green 245,5250 ;; Lia: $5,250
small Joint MAGI, in thousands
```

</MultipleChoice>

---

## Exercise 2: Avery (Losses) {/* #exercise-2-avery-losses */}

{/* #EX-REG-00003 */}

Avery is single and 40. She works full time as vice president of operations for Kodiak Outfitters Inc., an S corporation in which she owns 40% of the stock, and earned \$120,000 of W-2 wages in 2026. She takes the standard deduction.

### Source Data {/* #source-data-1 */}

Form 1099-B from Sun Bear Securities (all covered securities, with basis reported to the IRS):

| Shares sold | Acquired | Sold | Proceeds | Basis |
|---|---|---|---:|---:|
| 200 Polar Inc. | 2/10/2026 | 8/14/2026 | \$18,000 | \$12,000 |
| 100 Panda Industries | 3/2/2026 | 11/10/2026 | \$6,000 | \$10,000 |
| 300 Grizzly Inc. | 5/1/2019 | 9/15/2026 | \$15,000 | \$27,000 |

Notes from the client file:

1. For the Panda Industries sale, the Form 1099-B also reports \$4,000 in box 1g (wash sale loss disallowed). On November 24, 2026, Avery bought 100 shares of Panda Industries in the same account for \$6,500.
2. Avery's 2025 Capital Loss Carryover Worksheet shows a carryover to 2026 of \$20,000, all long-term (short-term carryover \$0).
3. In June 2026 Avery sold for \$9,000 the fishing boat she used for weekend recreation. She bought it in 2021 for \$20,000. No Form 1099 was issued.
4. Avery keeps bees and sells honey and beeswax candles at a weekend farmers' market: \$6,000 of sales and \$9,500 of expenses in 2026 for market booth fees, travel, and new hives. It has lost money every year since she started in 2022. She has no separate bank account or business plan, keeps receipts in a box, and does it because she enjoys it.
5. Avery's Schedule K-1 (Form 1120-S) from Kodiak Outfitters reports her 40% share of an ordinary business loss, \$50,000, in box 1, and no other items or distributions. She works about 2,000 hours a year in the business.
6. Avery's stock basis at January 1, 2026 was \$20,000. In 2024 she lent the corporation \$10,000 under a written note, still outstanding. She has also personally guaranteed the corporation's \$200,000 bank line of credit.

### Draft Return {/* #draft-return-1 */}

| Draft Schedule D | Amount |
|---|---:|
| Line 1a, short-term, Form 1099-B with no adjustments (Polar and Panda) | \$2,000 |
| Line 6, short-term capital loss carryover | (\$20,000) |
| Line 7, net short-term capital loss | (\$18,000) |
| Line 8a, long-term, Form 1099-B with no adjustments (Grizzly) | (\$12,000) |
| Line 10, long-term, Form 8949, box F (fishing boat) | (\$11,000) |
| Line 14, long-term capital loss carryover | \$0 |
| Line 15, net long-term capital loss | (\$23,000) |
| Line 16, net capital loss | (\$41,000) |
| Line 21, allowable loss | (\$3,000) |

| Draft Form 1040 | Amount |
|---|---:|
| Line 1a, wages | \$120,000 |
| Line 7a, capital gain or (loss) | (\$41,000) |
| Schedule 1, line 3, business loss (Schedule C, honey and candles) | (\$3,500) |
| Schedule 1, line 5, S corporation loss (Schedule E, nonpassive) | (\$50,000) |
| **Line 11a, adjusted gross income** | **\$25,500** |
| Line 12e, standard deduction | \$16,100 |
| **Line 15, taxable income** | **\$9,400** |

### Messages Raised by the Software {/* #messages-raised-by-the-software-1 */}

| No. | Message |
|---|---|
| 1 | Form 1099-B reports a wash sale loss disallowed (box 1g, \$4,000), but the sale is included on Schedule D, line 1a with no adjustment. |
| 2 | Form 8949, Part II, box F: "Fishing boat," loss of \$11,000. No Form 1099-B or 1099-K was received for this sale. |
| 3 | Schedule D, line 6, short-term carryover (\$20,000) does not agree with the 2025 Capital Loss Carryover Worksheet (short-term \$0, long-term \$20,000). |
| 4 | Form 1040, line 7a (\$41,000 loss) does not equal Schedule D, line 21 (\$3,000 loss). |
| 5 | Schedule C, "Honey and candles," reports a net loss for the fifth year in a row. Review whether the activity is engaged in for profit. |
| 6 | Schedule E, line 28: a loss from an S corporation (\$50,000) is reported, but no basis computation (Form 7203) is attached and column (e) is not checked. |
| 7 | Schedule E, line 28: the S corporation loss is reported as nonpassive and Form 8582 was not completed. Confirm material participation. |

As before, work each message yourself before reading on.

### Solution {/* #solution-1 */}

Messages 1 to 4 all concern Schedule D, so fix them together and then look at the total.

<Picture name="shares" />

**Message 1: wash sale loss deducted.** Avery sold Panda Industries at a \$4,000 loss on November 10 and bought the same stock on November 24, within 30 days, so the loss is **disallowed** (see [Loss Limitations](./loss-limitations.md#wash-sales-1091)). Report the sale on Form 8949, Part I, box A, with code W and a \$4,000 adjustment that brings the result to zero. Because Schedule D, line 1a is only for sales with no adjustments, the Polar and Panda sales both move to Form 8949 and line 1b, which shows a \$6,000 gain. The loss is deferred, not lost: Avery's basis in the replacement shares is \$6,500 + \$4,000 = **\$10,500**, and their holding period includes the time she held the shares she sold.

**Message 2: personal-use loss deducted.** A boat used for recreation is personal-use property, and a loss on its sale is **never deductible**. The Form 8949 instructions say such a loss generally should not be reported at all, so delete the entry. (A gain would have been a taxable capital gain, and a sale reported on Form 1099-K would be entered with code L and an adjustment that brings the loss to zero.)

**Message 3: carryover entered with the wrong character.** A capital loss carryover keeps its character. The 2025 worksheet shows a \$20,000 long-term carryover, so it belongs on line 14, not line 6.

<Picture name="share-drop" />

**Message 4: net capital loss deducted beyond the limit.** The preparer typed the line 16 loss onto Form 1040, line 7a, bypassing the \$3,000 limit on line 21. With messages 1 to 3 fixed, Schedule D shows a net short-term gain of \$6,000 and a net long-term loss of \$12,000 + \$20,000 = \$32,000, a **net capital loss of \$26,000**. Avery deducts **\$3,000**, and the other \$23,000 carries to 2027, all long-term, because the short-term group ended with a gain. Line 7a goes from a \$41,000 loss to a \$3,000 loss, which **increases AGI by \$38,000**.

Now notice what messages 1 to 3 did to 2026 taxable income: nothing. Once the \$3,000 limit binds, the wash sale, the boat, and the carryover line change only what carries forward. Fixing line 7a alone would have left a 2027 carryover of \$38,000 (\$15,000 short-term and \$23,000 long-term) instead of \$23,000, all long-term. Fixing everything but the carryover line would have left the right total with \$11,000 of it labeled short-term, to be netted next year against short-term gains taxed at ordinary rates. A loss review is not finished at taxable income.

<Picture name="receipts" />

**Message 5: hobby expenses deducted.** The presumption of a profit motive needs a profit in 3 of the last 5 years, and Avery has had none. The other factors point the same way: no separate account or business plan, informal records, a salary to absorb the losses, and an activity she pursues for enjoyment (see [Loss Limitations](./loss-limitations.md#hobby-losses-183)). It is a hobby. Remove Schedule C and report the \$6,000 of sales on Schedule 1, line 8j, as income from an activity not engaged in for profit; the \$9,500 of expenses is **not deductible at all**. Removing the \$3,500 loss and adding \$6,000 of income **increases AGI by \$9,500**. Hobby income is not self-employment income, so no Schedule SE is needed. Facts showing a profit motive (a business plan, a separate account, a record of profits) would have made it a business; the message only tells you to look.

**Message 6: S corporation loss beyond basis.** Avery's basis is her **stock basis of \$20,000 plus debt basis of \$10,000** from the loan she made directly to the corporation. Her guarantee of the bank line adds nothing, because a shareholder gets debt basis only from his or her own loans to the corporation (see [S Corporation](../taxation-of-entities/s-corporation.md#losses-limited-to-stock-and-debt-basis)). She deducts **\$30,000**, which reduces her stock basis and then her debt basis to zero, and the other **\$20,000 is suspended** until she has basis again. Attach Form 7203, check column (e), and report \$30,000 in column (i) of Schedule E. AGI **increases \$20,000**. A note for next year: with debt basis at zero, a repayment of the loan before basis is restored would be taxable gain.

<Picture name="calendar" />

**Message 7: material participation.** No change. Avery works about 2,000 hours a year in the business, more than the 500 hours of the first material participation test, so the loss is nonpassive and Form 8582 is not needed. The cash she invested and the money she lent are both at risk, and \$30,000 is far below the 2026 excess business loss threshold of \$256,000 for a single filer, so the \$30,000 clears all four hurdles in [Loss Limitations](./loss-limitations.md#pass-through-losses-the-four-hurdles). TCP covers the at-risk and passive rules in more depth in [Passive Activity and At-Risk Loss Limitations](../../tcp/passive-activity-and-at-risk-loss-limitations/passive-activity-and-at-risk-loss-limitations.md). Clear the message with a note documenting her hours.

The corrections:

| Schedule D | Draft | Corrected |
|---|---:|---:|
| Line 1a, short-term with no adjustments | \$2,000 | \$0 |
| Line 1b, short-term from Form 8949, box A | \$0 | \$6,000 |
| Line 6, short-term carryover | (\$20,000) | \$0 |
| Line 7, net short-term | (\$18,000) | \$6,000 |
| Line 8a, long-term with no adjustments | (\$12,000) | (\$12,000) |
| Line 10, long-term from Form 8949, box F | (\$11,000) | \$0 |
| Line 14, long-term carryover | \$0 | (\$20,000) |
| Line 15, net long-term | (\$23,000) | (\$32,000) |
| Line 16, net capital loss | (\$41,000) | (\$26,000) |
| Line 21, allowable loss | (\$3,000) | (\$3,000) |

| Form 1040 | Draft | Change | Corrected |
|---|---:|---:|---:|
| Line 1a, wages | \$120,000 | \$0 | \$120,000 |
| Line 7a, capital gain or (loss) | (\$41,000) | \$38,000 | (\$3,000) |
| Schedule 1, line 3, business loss | (\$3,500) | \$3,500 | \$0 |
| Schedule 1, line 5, S corporation loss | (\$50,000) | \$20,000 | (\$30,000) |
| Schedule 1, line 8j, hobby income | \$0 | \$6,000 | \$6,000 |
| **Line 11a, adjusted gross income** | **\$25,500** | **\$67,500** | **\$93,000** |
| Line 12e, standard deduction | \$16,100 | \$0 | \$16,100 |
| **Line 15, taxable income** | **\$9,400** | **\$67,500** | **\$76,900** |

The corrected return also carries these amounts into 2027, and the reviewer should see that each is recorded:

| Carried to 2027 | Amount |
|---|---:|
| Capital loss carryover, all long-term | \$23,000 |
| Suspended S corporation loss (basis limit) | \$20,000 |
| Basis of the replacement Panda Industries shares | \$10,500 |
| Avery's stock and debt basis in Kodiak Outfitters | \$0 |

The \$30,000 allowed loss also gives Avery no QBI deduction for 2026 and carries forward to reduce her qualified business income in 2027.

<MultipleChoice id="MCQ-REG-00640">

Dale, who files single, has the following for 2026: a \$4,000 short-term gain from selling stock, a \$5,000 long-term loss from selling stock, and a \$9,000 long-term capital loss carryover from 2025. Dale also sold the car he drove to work and on vacations at a \$6,000 loss. What is Dale's capital loss carryover to 2027?

- [o] \$7,000, all long-term
  > The \$4,000 net short-term gain offsets part of the \$14,000 net long-term loss, leaving a \$10,000 net capital loss. Dale deducts \$3,000 and carries \$7,000 forward as long-term.
- \$7,000, of which \$2,000 is short-term
  > This treats the 2025 carryover as short-term. A carryover keeps its character, so the \$9,000 joins the long-term group, and the short-term group ends with a gain.
- \$10,000, all long-term
  > This carries forward the whole net capital loss. Dale first deducts \$3,000 of it against ordinary income in 2026.
- \$13,000, all long-term
  > This includes the \$6,000 loss on the car. A loss on personal-use property is never deductible.

Net each group first. Short-term: a \$4,000 gain. Long-term: the \$5,000 loss plus the \$9,000 long-term carryover, a \$14,000 loss. Offsetting them leaves a \$10,000 net capital loss, long-term in character because the short-term group had a gain. Dale deducts \$3,000 in 2026 and carries \$7,000 to 2027, all long-term. The car loss is a personal-use loss, which is not deductible and does not enter the netting at all.

```drawing
id: FIG-REG-01340
# Dale's long-term losses go to three places
text: A bar. Long-term losses: $14,000: $4,000 (against the short-term gain), $3,000 (deducted in 2026) and $7,000 (carried to 2027, still long-term).
stack max=14000 Long-term losses: $14,000
- (hatch) 4000 $4,000 ;; Against the short-term gain
- gray 3000 $3,000 ;; Deducted in 2026
- green 7000 __$7,000__ ;; Carried to 2027, still long-term
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00641">

Mara owns 30% of Grizzly Inc., an S corporation, and works full time in its business. At January 1, 2026, her stock basis is \$12,000. She has lent Grizzly \$8,000 under a written note and personally guaranteed its \$100,000 loan from Kodiak Bank. Her 2026 Schedule K-1 reports only a \$60,000 ordinary business loss, and her draft return deducts all of it. What amount of the loss may Mara deduct for 2026?

- \$12,000
  > This counts only stock basis. A shareholder's own loan to the S corporation gives her debt basis, which absorbs losses once stock basis is used up.
- [o] \$20,000
  > Mara's basis is her \$12,000 of stock basis plus \$8,000 of debt basis from her own loan. Her guarantee of the bank loan adds nothing.
- \$50,000
  > This adds 30% of the bank loan, as a partner would add a share of partnership liabilities. An S corporation shareholder gets debt basis only from loans she makes directly, even if she guarantees others.
- \$60,000
  > This is the draft's figure. The loss is limited to Mara's stock and debt basis, and the excess is suspended.

The first hurdle is basis: \$12,000 of stock basis plus \$8,000 of debt basis from Mara's direct loan, or \$20,000. Guaranteeing the corporation's bank loan does not create basis, because Mara has made no economic outlay unless she actually pays on the guarantee. She deducts \$20,000, which reduces her stock basis and then her debt basis to zero, and the other \$40,000 is suspended until she has basis again. She materially participates, so the loss is nonpassive, and the \$20,000 she invested and lent is at risk. The reviewer attaches Form 7203 and reports \$20,000 on Schedule E.

```drawing
id: FIG-REG-01341
# A guarantee gives Mara no room for the loss
text: A bar. Mara's share of the loss: $60,000: $12,000 (her stock), $8,000 (her loan) and $40,000 (suspended). The bank loan she guaranteed adds $0 of basis.
stack max=60000 Mara's share of the loss: $60,000
- dark 12000 $12,000 ;; Her stock
- green 8000 $8,000 ;; Her loan
- (hatch) 40000 $40,000 ;; Suspended
small The bank loan she guaranteed adds $0 of basis.
```

</MultipleChoice>

---

## When the Software Says Nothing {/* #when-the-software-says-nothing */}

Every mistake in Avery's return came with a message. In practice, some mistakes raise none, because software checks what was typed in against other things that were typed in. It cannot know what was left out.

<Picture name="horse-computer" />

A 1993 return shows how far that can go. A man in California took \$125,000 out of his IRAs and reported \$13,400 of it. The return also left out a \$64,054 gain on the sale of a home, took some deductions twice, and deducted \$11,000 for buying a horse, for which only \$393 of depreciation was allowed. He said that the return was complicated and that he had used tax software. In 2000, the [Tax Court](https://static.case.law/tc/114/html/0259-01.html) upheld a negligence penalty on the errors that he had conceded: "Tax preparation software is only as good as the information one puts into it."

The same can happen with a loss. A broker has to report a wash sale in box 1g of Form 1099-B only when the sale and the purchase are in the **same account** and are of the same security. If the client sells at one broker and buys back at another, box 1g may be blank, the software has nothing to compare, and the loss is still disallowed. So for every loss on stock, ask whether the client bought the same stock within 30 days before or after the sale, in **any** account, including an IRA or a spouse's account.

<MultipleChoice id="MCQ-REG-01467">

A preparer enters the documents that a client provided, and the tax software then checks the entries in the draft return against one another. Each of the following errors affects the return. Which of them is a diagnostic message most likely to point to?

- [o] A loss on Form 1040 larger than the loss that Schedule D allows
  > Both numbers are in the return, so the software can compare them and see that they do not match.
- Cash fees that the client earned and did not tell the preparer about
  > Nothing in the entries hints at the fees. Finding them takes questions to the client or a look at bank deposits.
- A Form 1099-INT that the client received and forgot to send along
  > The software cannot know that a form exists. Comparing the return with last year's list of payers would show the gap.
- A stock loss where the client bought the shares back at another broker
  > No entry shows the purchase, so the loss looks ordinary. The reviewer has to ask whether the client bought the stock back.

Diagnostic checks compare what was typed in with other things that were typed in. A loss on Form 1040 that is larger than the one on Schedule D is a mismatch between two entries, so it raises a message. The other three errors come from something that was never entered, and no comparison of entries can show what is missing. A return with no messages may still be wrong, so a reviewer checks it against the source documents and asks the client what is not there.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01468">

Rey's Form 1099-B from Kodiak Securities reports a \$5,000 loss on Polar Inc. shares that he sold on December 1, 2026. Box 1g, wash sale loss disallowed, is blank. On December 15, he bought the same number of Polar shares through a different broker, and he still holds them. How should a reviewer treat the loss on Rey's 2026 return?

- Allow it, because the broker reported no wash sale
  > A broker must report a wash sale only when the sale and the purchase are in the same account. A blank box does not settle the question.
- Allow it, because the new shares are in another account
  > The wash sale rule looks at what the taxpayer bought, in any account. The separate account only explains why box 1g is blank.
- Disallow it for good, with no change to any basis
  > A wash sale loss is generally deferred, not lost. The \$5,000 goes into the basis of the shares that Rey bought.
- [o] Disallow it, and add it to the basis of the new shares
  > Rey bought the same stock 14 days after the sale, so this is a wash sale, whichever broker he used.

A loss on stock is disallowed when the taxpayer buys substantially identical stock within 30 days before or after the sale, in any account. Kodiak Securities could not see the purchase at the other broker, so it left box 1g blank, and the software had nothing to compare. The reviewer reports the sale on Form 8949 with code W and a \$5,000 adjustment, and adds \$5,000 to Rey's basis in the new shares.

```drawing
id: FIG-REG-01342
# Any account counts for 30 days on each side
text: A timeline. November 1. December 1: Rey sells at a loss. December 15: He buys at another broker. December 31. A period: A purchase in here disallows the loss.
timeline 0..60 pad=80
- 0 w=300 November 1
- 30 ^ w=300 December 1 ;; Rey sells at a loss
- 44 w=320 December 15 ;; He buys at another broker
- 60 ^ w=300 December 31
- span green 0..60 A purchase in here disallows the loss
```

</MultipleChoice>

### Losses That Depend on Each Other {/* #losses-that-depend-on-each-other */}

<Picture name="clement-box" />

Some limits depend on AGI, or on a loss that another limit has already cut. Then the order of the review matters:

1. **Schedule D first.** It gives the capital loss that goes into AGI.
2. **Each pass-through loss next,** through basis, at risk, and passive activity, in that order.
3. **The rental allowance after those,** because it depends on modified AGI.
4. **The total last,** and then the list of what goes on to next year.

> **Example:** Clement, who files single, earned \$123,000 of wages in 2026. His papers show five more things:
>
> - **Stock.** On December 4, he sold 300 shares of Panda Industries, which he had bought in May, for \$24,000. They cost \$30,000. On December 18, he bought 100 shares of Panda through another broker for \$8,000. Neither Form 1099-B shows a wash sale. He also had a \$7,000 long-term gain on Bear Co. stock.
> - **His old home.** He sold it for \$240,000 and received a Form 1099-S. It had cost him \$260,000, and he had always lived there himself.
> - **A carryover.** His 2025 Capital Loss Carryover Worksheet shows \$9,000, all short-term.
> - **An orchard.** He is a limited partner in Bruin Orchards LP and does no work there. His Schedule K-1 reports a \$14,000 ordinary loss. His basis before the loss is \$8,000, all of it cash that he put in, and he has no share of the partnership's debts.
> - **A cottage.** He owns it, approves its tenants, and sets the rent. It lost \$18,000.
>
> The draft deducts \$3,000 on line 7a of Form 1040, the whole \$14,000, and the whole \$18,000, so its AGI is \$88,000.

<Picture name="clement-moves" />

**1. Schedule D.** Three of its lines are wrong, and only two of them would raise a message:

- **The wash sale.** The 100 new shares replace 100 of the 300 sold, so \$6,000 × 100 / 300 = \$2,000 of the loss is disallowed, with code W on Form 8949. The other **\$4,000** counts. The new shares' basis is \$8,000 + \$2,000 = \$10,000.
- **The home.** A loss on a personal residence is never deductible. Because a Form 1099-S was issued, the sale still goes on Form 8949, with code L and a \$20,000 adjustment that brings the result to **\$0**.
- **The carryover.** The draft has it on line 14, as long-term. It belongs on line 6, as short-term.

| Clement's Schedule D | Draft | Corrected |
|---|---:|---:|
| Panda Industries, short-term | (\$6,000) | (\$4,000) |
| Carryover, line 6, short-term | 0 | (9,000) |
| **Line 7, net short-term** | **(\$6,000)** | **(\$13,000)** |
| Bear Co., long-term | \$7,000 | \$7,000 |
| Home, long-term | (20,000) | 0 |
| Carryover, line 14, long-term | (9,000) | 0 |
| **Line 15, net long-term** | **(\$22,000)** | **\$7,000** |
| Line 16, net capital loss | (\$28,000) | (\$6,000) |
| **Line 21, allowable loss** | **(\$3,000)** | **(\$3,000)** |
| Carried to 2027 | \$3,000 short-term and \$22,000 long-term | \$3,000 short-term |

The deduction is \$3,000 either way, so nobody would find these mistakes by looking at Form 1040. They would show up in later years, when \$22,000 of losses that Clement does not have offset his gains.

```drawing
id: FIG-REG-00198
# The deduction is the same, but not what goes on to 2027
text: Two columns with the capital loss that Clement carries to 2027. The draft carries $25,000, and the corrected return carries $3,000. Line 7a is a $3,000 loss on both.
slide: reg/10.8/carry/4
columns h=330 $
- (legend) gray Capital loss carried to 2027
- The draft | 25000
- Corrected | ((3000))
text Line 7a is ($3,000) on both
```

**2. The orchard.** Basis comes first and stops \$14,000 - \$8,000 = **\$6,000** of the loss. The other \$8,000 is at risk, because it is his own cash, but he does not participate and has no passive income, so all **\$8,000** waits as a passive loss. He deducts **\$0**. Keep the two amounts apart. The \$6,000 is not on Form 8582 at all, because a loss that basis stops is not yet a passive activity deduction, and it needs new basis before the passive rules even look at it.

```drawing
id: FIG-REG-00199
# Two limits stop the orchard's loss, one after the other
text: One bar for Clement's $14,000 share of the orchard's loss, in two parts. $6,000 is over his basis, and $8,000 is within it but passive. His deduction for 2026 is $0.
slide: reg/10.8/orchard/2
stack max=14000 His share of the loss: $14,000
- (hatch) 6000 $6,000 ;; Over his basis
- gray 8000 $8,000 ;; Within it, but passive
big His deduction for 2026 is $0
```

<Picture name="clement-cottage" />

**3. The cottage.** Clement actively participates, so he may use the \$25,000 allowance. Modified AGI leaves out passive losses, but it does include the capital loss: \$123,000 - \$3,000 = \$120,000. The allowance is \$25,000 - 50% × \$20,000 = **\$15,000**, and the other **\$3,000** waits.

The draft had treated the orchard's loss as nonpassive and subtracted it first. That gave modified AGI of \$106,000 and an allowance of \$22,000, which let in the whole \$18,000. One wrong loss had let in part of another, and nobody would find that by checking the cottage's own papers. Leaving out the \$3,000 capital loss is a mistake too, in the other direction: at \$123,000, the allowance would be only \$13,500.

```drawing
id: FIG-REG-00200
# Three ways to figure Clement's allowance
text: Three columns with the rental allowance. The draft subtracted the orchard's loss first and got $22,000. From wages alone, it would be $13,500. The right amount is $15,000, from wages less the $3,000 capital loss.
slide: reg/10.8/cottage/4
columns h=330 $
- After the // orchard | 22000
- The right // way | ((15000))
- From wages // alone | 13500
```

**4. The total.**

| Clement's Form 1040 | Draft | Change | Corrected |
|---|---:|---:|---:|
| Line 1a, wages | \$123,000 | \$0 | \$123,000 |
| Line 7a, capital loss | (3,000) | 0 | (3,000) |
| Orchard, on Schedule 1, line 5 | (14,000) | 14,000 | 0 |
| Cottage, on Schedule 1, line 5 | (18,000) | 3,000 | (15,000) |
| **Line 11a, adjusted gross income** | **\$88,000** | **\$17,000** | **\$105,000** |
| Line 12e, standard deduction | (16,100) | 0 | (16,100) |
| **Line 15, taxable income** | **\$71,900** | **\$17,000** | **\$88,900** |

All of the extra \$17,000 is in the 22% bracket, so the corrections add 22% × \$17,000 = **\$3,740** of tax.

As a last check, account for every loss in the papers. Together, they come to \$6,000 + \$9,000 + \$20,000 + \$14,000 + \$18,000 = \$67,000:

| Clement's Losses | Amount | Where It Is Recorded |
|---|---:|---|
| **Used in 2026** | **\$25,000** | \$7,000 against his gain, \$3,000 on line 7a, and \$15,000 from the cottage |
| Short-term capital loss, to 2027 | 3,000 | Capital Loss Carryover Worksheet, line 8 |
| Passive losses, to 2027 | 11,000 | Form 8582: \$8,000 for the orchard and \$3,000 for the cottage |
| Loss over basis, to 2027 | 6,000 | His record of his basis in the orchard |
| Added to the basis of his new shares | 2,000 | His record of the 100 shares |
| Never deductible | 20,000 | Form 8949, with code L |
| **Total** | **\$67,000** | |

<Picture name="orchard" />

Now change one fact. Say that Clement worked 600 hours in the orchard in 2026. More than 500 hours is material participation, for a limited partner too, so the \$8,000 that clears basis is no longer passive, and he deducts it. It also lowers his modified AGI, to \$112,000. The allowance rises to \$25,000 - 50% × \$12,000 = \$19,000, and the whole \$18,000 loss on the cottage gets through. His AGI would be \$123,000 - \$3,000 - \$8,000 - \$18,000 = **\$94,000**. The \$6,000 over his basis would still wait.

<MultipleChoice id="MCQ-REG-01469">

In 2026, Bess, who files single, earns \$125,000 of wages and has a \$10,000 net capital loss on stock. Her share of the loss of a limited partnership in which she does no work is \$9,000. A condominium that she owns and rents out, approving the tenants and setting the rent, has a \$20,000 loss. She has no passive income, and both losses clear the basis and at-risk limits. What amount of the condominium's loss may Bess deduct for 2026?

- \$12,500
  > This figures the allowance from wages alone. Modified AGI also includes the \$3,000 deduction for the capital loss, which lowers it to \$122,000.
- [o] \$14,000
  > Modified AGI is \$125,000 - \$3,000 = \$122,000, so the allowance is \$25,000 - 50% × \$22,000 = \$14,000.
- \$17,500
  > This subtracts the whole \$10,000 net capital loss. Only the \$3,000 that Bess may deduct for the year reaches AGI.
- \$18,500
  > This also subtracts the \$9,000 partnership loss. That loss is passive, so it waits, and modified AGI leaves passive losses out.

Take the losses in order. The capital loss comes first, and \$3,000 of it reaches AGI. The partnership loss is passive, because Bess does no work there, and with no passive income all \$9,000 waits. The rental allowance comes last, because it depends on modified AGI: \$125,000 - \$3,000 = \$122,000, which leaves out passive losses. The \$25,000 allowance shrinks by 50% of the \$22,000 over \$100,000, to \$14,000. Bess deducts \$14,000 of the condominium's loss, and the other \$6,000 waits.

```drawing
id: FIG-REG-01343
# Bess's losses, in the order that the rules take them
text: Bars to compare. 1. Her stock: $10,000: $3,000 (deducted) and $7,000 (waits). 2. The partnership: $9,000: $9,000 (waits, with no passive income). 3. The condominium: $20,000: $14,000 (deducted, at MAGI of $122,000) and $6,000 (waits).
stack max=20000 1. Her stock: $10,000
- green 3000 $3,000 ;; Deducted
- (hatch) 7000 $7,000 ;; Waits
stack max=20000 2. The partnership: $9,000
- (hatch) 9000 $9,000 ;; Waits, with no passive income
stack max=20000 3. The condominium: $20,000
- green 14000 __$14,000__ ;; Deducted, at MAGI of $122,000
- (hatch) 6000 $6,000 ;; Waits
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01470">

A reviewer lists the 2026 losses that a client may not deduct this year, to record where each one waits. The client is a limited partner in Grizzly Partners, does no work there, and has no passive income. Which of the following is recorded on Form 8582 as a passive activity loss?

- [o] The part of the Grizzly loss within basis and at risk
  > This part clears the first two limits and is stopped by the passive activity rules, so it is a suspended passive loss.
- The part of the Grizzly loss above the client's basis
  > The basis limit stops this part first. It never reaches the passive rules, and it waits in the client's own record of basis.
- The part of a net capital loss above the \$3,000 limit
  > This carries over as a capital loss, on the Capital Loss Carryover Worksheet. The passive rules do not apply to it.
- The loss on stock bought back 10 days after the sale
  > This is a wash sale. The loss goes into the basis of the new shares and is not on a carryover form at all.

A partner's loss meets basis first, then the at-risk limit, then the passive activity rules. Only what clears the first two can be stopped by the third, so only the part of the Grizzly loss within basis and at risk goes on Form 8582. The part above basis needs new basis before the passive rules even look at it. A net capital loss over the limit and a wash sale loss have nothing to do with Form 8582.

```drawing
id: FIG-REG-01344
# Form 8582 sees only what clears the first two limits
text: Questions in order. Is the loss within basis? If no: Waits for new basis. Is it at risk? If no: Stopped by the at-risk limit. Does the client work there? If yes: Not passive. At the end: A passive loss: Form 8582.
fork
- Is the loss within basis? | No > Waits for new basis
- Is it at risk? | No > Stopped by the at-risk limit
- Does the client work there? | Yes > Not passive
- (end) A passive loss: Form 8582
```

</MultipleChoice>

---

## Review Checklist {/* #review-checklist */}

- **Match every information return to its line.** Forms W-2 to line 1a; Form 1099-INT, box 1 to Schedule B and box 8 to line 2a; Forms 1099-DIV, 1099-MISC, and 1099-B (including box 1g); and every box of each Schedule K-1, especially guaranteed payments and self-employment earnings.
- **Read the "other" lines against the source documents.** Excluded items (life insurance, gifts, physical injury damages, distributions) do not belong on Schedule 1, line 8z; taxable items with no line of their own (punitive damages, hobby income) do.
- **Look for double counting in the adjustments.** Employer HSA contributions and 401(k) deferrals are already out of box 1, and the IRA deduction depends on active participant status and MAGI.
- **Finish AGI first.** Then recompute the medical and charitable floors, the SALT cap phase-down, the Schedule 1-A phase-outs, and the overall limit for the 37% bracket, and compare itemized deductions with the standard deduction.
- **Run every loss through its limits.** Capital losses: netting, carryover character, and the \$3,000 limit. Wash sales, personal-use property, and hobbies: disallowed. Pass-through losses: basis, at risk, passive activity, and excess business loss, with Forms 7203, 6198, and 8582 where required.
- **Carry the carryforwards.** Tie last year's carryovers and suspended losses to the prior-year return, and record this year's.
- **Rerun the checks and document.** After every correction, rerun the diagnostics, and write a note for each message cleared without a change.

:::tip[Exam tips]

For each flagged item, ask two questions: which line is it on, and which line should it be on? Then trace the effect through AGI to taxable income, fixing AGI before any deduction that depends on it. Expect errors that offset each other, so a total that looks reasonable proves nothing. Expect at least one message that is correct as reported, such as a zero QBI deduction for an SSTB above the phase-in range or a nonpassive loss for an owner who works full time; the right response is an explanation, not a change. And when a loss is limited, check what carries forward as carefully as what is deducted.

:::

<MultipleChoice id="MCQ-REG-00642">

A draft 2026 return for Kim reports the following items on Schedule 1 as other income:

| Item | Amount |
|---|---:|
| Inheritance from her aunt | \$25,000 |
| Compensatory damages for a back injury in a car accident | 40,000 |
| Punitive damages in the same case (Form 1099-MISC) | 8,000 |
| Fees for playing music at weddings, an activity not engaged in for profit (expenses of \$4,500) | 3,000 |

What total amount of these items should be included in gross income?

- \$3,000
  > This excludes the punitive damages along with the compensatory damages. Punitive damages are taxable even in a physical injury case.
- \$6,500
  > This nets the \$4,500 of hobby expenses against the income. Hobby income is taxable in full, and hobby expenses are not deductible at all.
- \$8,000
  > This leaves out the wedding fees because the activity lost money. Income from an activity not engaged in for profit is included in full, whatever its expenses.
- [o] \$11,000
  > The punitive damages (\$8,000) and the fees from the hobby (\$3,000) are taxable. The inheritance and the damages for the physical injury are excluded.

Reading the "other income" lines against the source documents sorts these items. The inheritance and the compensatory damages for a physical injury are both excluded from gross income, so both come off the return. Punitive damages are taxable even when they arise from a physical injury, and income from an activity not engaged in for profit is taxable in full while its expenses are not deductible. Gross income from these items is \$8,000 + \$3,000 = \$11,000, with the hobby income moving to its own line (Schedule 1, line 8j).

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00643">

Ray and Jun file a joint 2026 return with AGI of \$150,000. The draft Schedule A deducts \$39,000: \$14,000 of unreimbursed medical expenses, entered without the AGI floor, \$15,000 of state and local taxes, and \$10,000 of home mortgage interest. The 2026 standard deduction for a joint return is \$32,200. By what amount does the reviewer's correction increase the couple's taxable income?

- \$0
  > This leaves the draft as it is. Medical expenses are deductible only to the extent they exceed 7.5% of AGI, here \$11,250.
- \$4,450
  > This is the amount by which the standard deduction exceeds the corrected itemized deductions (\$32,200 - \$27,750). The increase is measured from the draft's \$39,000 deduction.
- [o] \$6,800
  > Corrected itemized deductions are \$27,750, less than the \$32,200 standard deduction, so the couple's deduction falls from \$39,000 to \$32,200.
- \$11,250
  > This applies the floor but keeps itemizing. Corrected itemized deductions of \$27,750 are below the standard deduction, so the couple takes the \$32,200 standard deduction instead.

The medical floor is 7.5% × \$150,000 = \$11,250, so only \$14,000 - \$11,250 = \$2,750 of medical expenses is deductible, and corrected itemized deductions are \$2,750 + \$15,000 + \$10,000 = \$27,750. That is less than the \$32,200 standard deduction, so the couple stops itemizing. Their deduction falls from \$39,000 to \$32,200, and taxable income rises by \$6,800. After any change to Schedule A, compare the new total with the standard deduction before computing the effect.

```drawing
id: FIG-REG-01345
# With the medical floor, the standard deduction wins
text: Bars to compare. Draft Schedule A: $39,000: $15,000 (taxes), $10,000 (interest) and $14,000 (medical). Corrected: $27,750: $15,000 (taxes), $10,000 (interest), $2,750 (medical) and $32,200. The dashed line is the standard deduction.
stack max=46000 Draft Schedule A: $39,000
- gray 15000 $15,000 ;; Taxes
- dark 10000 $10,000 ;; Interest
- green 14000 $14,000 ;; Medical
stack max=46000 Corrected: $27,750
- gray 15000 $15,000 ;; Taxes
- dark 10000 $10,000 ;; Interest
- green 2750 $2,750 ;; Medical
- (mark) 32200 $32,200
small The dashed line is the standard deduction.
```

</MultipleChoice>

## Summary {/* #summary */}

Reviewing Form 1040 means tracing every line to its source: each information return to the line it feeds, each excluded item off the return, each adjustment counted once. AGI comes first, because the floors, caps, and phase-outs below it all depend on it. For losses, apply each limit in order and treat the carryforwards (capital losses by character, suspended pass-through losses, and replacement basis) as part of the answer.

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00644">

Sage is a general partner in Arctic Freight Partners. Her 2026 Schedule K-1 (Form 1065) reports \$50,000 of ordinary business income in box 1, \$30,000 of guaranteed payments for services in boxes 4a and 4c, and \$40,000 of cash distributions in box 19. The draft return reports only the \$50,000 on Schedule E. What total amount from the K-1 should Sage report as income on Schedule E?

- \$40,000
  > This subtracts the distributions from her income. Distributions are not deductions; they reduce Sage's basis in her partnership interest.
- \$50,000
  > This is the draft's figure, which leaves out the guaranteed payments. A guaranteed payment is ordinary income to the partner, reported on Schedule E with the box 1 amount.
- \$70,000
  > This taxes the cash Sage received, the guaranteed payments and the distributions. A partner is taxed on her share of income whether or not it is distributed.
- [o] \$80,000
  > Sage reports her \$50,000 share of ordinary business income plus her \$30,000 of guaranteed payments. The distributions are not income.

A partner is taxed on her distributive share of partnership income and on her guaranteed payments, whether or not cash changes hands: \$50,000 + \$30,000 = \$80,000 on Schedule E, which reaches Schedule 1, line 5. The \$40,000 of distributions is not income; it reduces Sage's basis in her interest. As a general partner, she also reports the \$80,000 on Schedule SE as self-employment income.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00645">

Ty and Zoe file jointly and itemize deductions. Their draft 2026 return shows AGI of \$500,000 and deducts \$40,400 of state and local taxes, the full 2026 cap, out of \$45,000 they paid, plus \$40,000 of home mortgage interest. The reviewer finds a Form 1099-MISC reporting \$30,000 of punitive damages that the draft left off. Their MAGI equals their AGI. By what amount does the correction increase the couple's taxable income?

- \$22,500
  > This subtracts the SALT reduction instead of adding it. A smaller SALT deduction raises taxable income, so the \$7,500 adds to the \$30,000.
- \$30,000
  > This stops at gross income. AGI of \$530,000 is above \$505,000, so the SALT cap shrinks, and the reviewer must recompute the deduction.
- [o] \$37,500
  > The \$30,000 raises AGI to \$530,000, which cuts the SALT cap by 30% × \$25,000 = \$7,500, so taxable income rises by \$37,500.
- \$60,400
  > This drops the SALT deduction to the \$10,000 floor. The cap shrinks by only 30% of the \$25,000 of MAGI over \$505,000, to \$32,900.

Punitive damages are taxable, so AGI rises to \$530,000. The 2026 SALT cap of \$40,400 shrinks by 30% of MAGI over \$505,000: 30% × \$25,000 = \$7,500, leaving \$32,900, still above the \$10,000 floor and below the \$45,000 the couple paid. Itemized deductions fall from \$80,400 to \$72,900, still more than the \$32,200 standard deduction, so taxable income rises by \$30,000 + \$7,500 = \$37,500. Fixing AGI first is what reveals the second change.

```drawing
id: FIG-REG-01346
# More income also shrinks the deduction for state taxes
text: A bar. State and local taxes they paid: $45,000: $32,900 (still deductible), $7,500 (lost) and $4,600. Lost: 30% of the $25,000 of MAGI over $505,000. The dotted part was over the cap already.
stack max=45000 State and local taxes they paid: $45,000
- green 32900 $32,900 ;; Still deductible
- dark 7500 __$7,500__ ;; Lost
- (hatch) 4600 $4,600
small Lost: 30% of the $25,000 of MAGI over $505,000. The dotted part was over the cap already.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00646">

Ida, who files single, inherited shares of Polar Co. from her mother, who died in June 2026, when the shares were worth \$50,000. Her mother had bought them for \$8,000. Ida sold the shares in September 2026 for \$44,000. She also had a \$2,000 short-term gain on other stock and a \$1,000 long-term capital loss carryover from 2025. What is Ida's capital loss carryover to 2027?

- \$0
  > This uses her mother's \$8,000 basis, which turns the sale into a large gain. Inherited property takes its fair market value at the date of death, \$50,000.
- \$2,000, of which \$1,000 is short-term
  > This treats the inherited shares as short-term because Ida held them for only three months. Inherited property is always long-term.
- [o] \$2,000, all long-term
  > The \$6,000 long-term loss and the \$1,000 long-term carryover exceed the \$2,000 short-term gain by \$5,000. Ida deducts \$3,000 and carries \$2,000 forward as long-term.
- \$5,000, all long-term
  > This is the net capital loss before the \$3,000 deduction. Only the part above the annual limit carries forward.

Ida's basis is the \$50,000 fair market value at her mother's death, so the sale is a \$6,000 loss, long-term because inherited property is always long-term. The long-term group is the \$6,000 loss plus the \$1,000 carryover, a \$7,000 loss, and the short-term group is a \$2,000 gain. The net capital loss is \$5,000. Ida deducts \$3,000 in 2026 and carries \$2,000 to 2027, all long-term, because the short-term group ended with a gain.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00647">

After correcting a 2026 return with several losses, a reviewer lists the items that carry into 2027. Which of the following does **not** carry forward to a later year?

- [o] Expenses of an activity not engaged in for profit
  > Expenses of a hobby are not deductible at all, so nothing is suspended or carried forward. The hobby's income is still taxed in full.
- An S corporation loss in excess of stock and debt basis
  > A loss disallowed by the basis limit is suspended and carries forward until the shareholder has basis again.
- A net capital loss above the \$3,000 annual limit
  > A net capital loss above the limit carries forward to later years and keeps its short-term or long-term character.
- A loss disallowed under the wash sale rule
  > A wash sale loss is added to the basis of the replacement shares, so it is recovered when they are sold.

A loss review is not finished at taxable income. A capital loss above the \$3,000 limit carries forward with its character, a loss suspended by the S corporation basis limit waits for new basis, and a wash sale loss moves into the basis of the replacement shares. Hobby expenses are different: an activity not engaged in for profit gets no deduction for its expenses at all, so there is nothing to carry forward.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00648">

A reviewer checks how a draft 2026 return handled four items that the software flagged. Which of the following treatments is correct as reported, so that the reviewer clears the message with a note rather than a change?

- Interest from Form 1099-INT, box 8, is reported on Schedule B as taxable
  > Box 8 is tax-exempt municipal bond interest. It moves to line 2a, outside total income.
- Employer HSA contributions shown with code W are deducted on Schedule 1
  > Employer contributions are already excluded from box 1 wages, so deducting them again counts them twice.
- [o] A CPA partner with \$700,000 of taxable income claims no QBI deduction
  > An accounting practice is a specified service trade or business, and with taxable income above the top of the phase-in range, its income gives no QBI deduction.
- A long-term capital loss carryover is entered on the short-term carryover line
  > A capital loss carryover keeps its character, so a long-term carryover belongs on the long-term line of Schedule D.

Most messages point to an error, but some flag an item that is already right. Box 8 interest belongs on line 2a, employer HSA contributions are never deducted a second time, and a long-term carryover stays long-term, so each of those needs a change. A partner in an accounting firm earns income from a specified service trade or business, and above the top of the 2026 phase-in range (\$553,500 on a joint return, and lower for other filers), that income produces no QBI deduction. The zero is correct, so the reviewer clears the message with a note explaining why.

</MultipleChoice>
