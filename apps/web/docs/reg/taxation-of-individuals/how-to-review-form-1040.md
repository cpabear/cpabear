---
uid: reg-how-to-review-form-1040
description: "How to review Form 1040: work a diagnostic message and find where each item belongs. Free REG chapter with practice questions."
---

# How to Review Form 1040

<Picture name="magnifier" />

Three topics in Area IV of the REG blueprint, Federal Taxation of Individuals, end with the same pair of tasks at the **Analysis** skill level: review Form 1040 and the source data behind it to determine whether the gross income, the adjusted gross income (AGI) and taxable income, or the losses reported are complete and accurate, and resolve the discrepancies that automated diagnostic and validation checks identify. A task-based simulation can hand you a stack of Forms W-2, 1099, and K-1, a draft return, and a list of software messages, and ask what is wrong. Answering takes more than knowing the rules. It takes a method for working each message and a map of where each item belongs on the return.

This chapter supplies both. It starts with how to work a diagnostic message, including what to do when an information return does not match the return. Then comes a one-page reference to where each common item goes on the 2026 Form 1040, followed by notes on the information returns behind the most common errors, from Forms 1099-R and SSA-1099 to Form W-2G, and a worked example that takes one couple's stack of forms to the return. The rules themselves are taught in [Gross Income](./gross-income.md), [Adjustments and Deductions](./adjustments-and-deductions.md), [Pass-Through Entity Reporting](./pass-through-entity-reporting.md), and [Loss Limitations](./loss-limitations.md); this chapter shows where they land on the return. [Review Exercise: Form 1040](./reviewing-form-1040.md) then puts the method and the map to work on two complete returns for tax year 2026.

## How to Work a Diagnostic Message {/* #how-to-work-a-diagnostic-message */}

<Picture name="exhibits" />

A business return is built from a trial balance. Form 1040 is built mostly from **information returns** (Forms W-2, 1099, K-1, 1098, and 5498) plus a few client records, such as a settlement agreement or last year's return. Tax software checks that assembly in two ways.

**Validation checks** test whether the return agrees with itself and with the information returns entered: each schedule's total reaches its Form 1040 line, the Forms W-2, box 1 add up to line 1a, every Form 1099 appears where its boxes belong (box 8 of Form 1099-INT on line 2a, not on Schedule B), a partner's self-employment earnings from Schedule K-1, box 14 reach Schedule SE, and required forms such as Form 8889 (HSA) or Form 7203 (S corporation loss) are attached. The IRS runs the same match: its automated underreporter program compares information returns with the returns filed, and an unmatched Form 1099 produces a notice.

**Diagnostics** are review notes that flag a likely mistake in substance: tax-exempt interest entered as taxable, a K-1 loss without a basis computation, a capital loss beyond the annual limit, a broker-reported wash sale with no adjustment, or a Schedule C that loses money year after year. Both kinds of message tell you where to look. Neither tells you the answer.

<Picture name="marked-return" />

Work every message the same way:

1. **Read the message and find the amount.** Note which line and which information return it names.
2. **Trace the amount to the source data.** Find the form and box, the settlement agreement, or the prior-year worksheet that produced it.
3. **Classify the item.** Decide whether it is included in gross income, excluded, an adjustment to income, a deduction from AGI, or a loss that is disallowed, limited, or suspended.
4. **Correct the input and rerun.** Fix the entry, recompute, and run the checks again. If the item was already right, leave it and write a short note explaining why.

On Form 1040, the order of the fixes matters. AGI drives the medical and charitable floors, the SALT cap phase-down, the IRA and Schedule 1-A phase-outs, and the overall limit for the 37% bracket, so fix gross income and the adjustments first and then review every deduction that depends on AGI. And never make a message go away without fixing its cause, by overriding a computed line, deleting an information return, or suppressing the message: an income item left off the return is still on the IRS's copy of the Form 1099.

The IRS's own corrections fall in the same places. In its 2025 fiscal year, it sent about 952,000 notices about math errors on 2024 returns, with about 1.2 million errors in them ([IRS Data Book, Table 3-9](https://www.irs.gov/pub/irs-pdf/p55b.pdf)). "Math errors" is its name for mistakes it can fix without an audit, not only bad arithmetic. About 26% were in adjusted gross or taxable income, 24% in figuring the tax, 10% in the child tax credit, and 9% in the standard or itemized deduction.

<MultipleChoice id="MCQ-REG-00593">

A 2026 joint return with AGI of about \$150,000 omits \$12,000 of taxable bank interest reported on a Form 1099-INT. The couple, who have no self-employment income, itemize medical expenses, home mortgage interest, and real property taxes well below the SALT cap. Which of the following deductions should a reviewer recompute after entering the interest?

- Home mortgage interest
  > Qualified residence interest depends on the acquisition debt and the interest paid, not on AGI, so more interest income does not change it.
- Real property taxes
  > The SALT cap phases down only for MAGI above \$505,000, and these taxes are well below the cap, so the correction does not affect them.
- Half of self-employment tax
  > Neither spouse has self-employment income, and bank interest is not self-employment income, so there is no deduction for self-employment tax to change.
- [o] Medical expenses
  > Medical expenses are deductible only above 7.5% of AGI. Adding \$12,000 to AGI raises the floor by \$900 and lowers the deduction.

A change to gross income flows through AGI to every deduction that depends on it. The medical expense deduction is the amount above 7.5% of AGI, so \$12,000 more AGI raises the floor by \$900 and lowers the deduction by up to \$900. Mortgage interest does not depend on AGI, and neither do real property taxes below the SALT cap when MAGI is under \$505,000. That is why a reviewer finishes AGI first and then rechecks every AGI-based floor and phase-out.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00594">

Ivan and Ella itemize deductions on their 2026 joint return, and their AGI is \$120,000. They paid \$6,000 of unreimbursed medical expenses during the year. The software displays a diagnostic: "Medical expenses were entered, but Schedule A, line 4 is zero." What should the reviewer do?

- Enter \$6,000 on Schedule A, line 4, over the computed amount
  > This overrides a computed line to clear the message. Medical expenses are deductible only above 7.5% of AGI, here \$9,000, so the override overstates deductions.
- [o] Leave the deduction at zero and note why it is correct
  > The \$6,000 is below the \$9,000 floor (7.5% of \$120,000), so zero is right. A message cleared without a change gets a short note explaining why.
- Suppress the message, since the computed deduction is correct
  > The deduction is right, but suppressing the message leaves no record of why. When an item is already correct, the reviewer leaves it and documents the reason.
- Move the \$6,000 to Schedule 1 as an adjustment to income
  > Medical expenses are an itemized deduction, not an adjustment to income. Moving them to Schedule 1 would understate AGI.

Working the message means tracing the amount to its source and classifying it. Medical expenses are an itemized deduction only to the extent they exceed 7.5% of AGI: 7.5% × \$120,000 = \$9,000, so the couple's \$6,000 produces no deduction, and line 4 is correctly zero. When the item is already right, the reviewer leaves it and writes a short note. Overriding a computed line, deleting an information return, or suppressing the message is never the way to clear one.

</MultipleChoice>

### Messages About Deductions {/* #messages-about-deductions */}

A message about a deduction usually has one of six causes, and each has its own answer. Knowing the list keeps a reviewer from treating every message as a number to change.

| Cause | Example | What to do |
|---|---|---|
| Counted twice | HSA money that came through the employer (box 12, code W), deducted again on Form 8889 | Deduct only what the taxpayer put in |
| Income too high | An IRA deduction for someone with a retirement plan at work | Take out the deduction, and report the contribution on Form 8606 |
| Typed over | The highest SALT cap entered by hand, for a couple whose cap has phased down | Remove the entry, so the software works out the limit from AGI |
| Over a limit | Interest on a loan larger than the mortgage limit | Deduct the share that the limit allows, after checking the loan's date |
| Missing paper | A gift of \$250 or more with no letter from the charity | Ask for the letter before the return is filed |
| Nothing wrong | Student loan interest paid, and a deduction of zero | Leave it, and write a note |

The fifth cause has a deadline. A donor must have the charity's written acknowledgment by the day the return is filed or by its due date with extensions, whichever comes first. A letter that arrives after that does not save the deduction, and a bank statement does not replace it.

The last one is easy to get wrong, because a zero beside an amount that was really paid looks like a mistake. For 2026, the deduction for student loan interest shrinks as MAGI goes from \$85,000 to \$100,000, or from \$175,000 to \$205,000 on a joint return, and is gone above that ([Rev. Proc. 2025-32](https://www.irs.gov/pub/irs-drop/rp-25-32.pdf)). For a couple with more income, zero is the right answer.

> **Example:** Ingrid and Tobias file jointly for 2026. Their draft shows total income of \$567,000, adjustments of \$15,000, and itemized deductions of \$106,465, for taxable income of \$445,535. The reviewer fixes AGI first:
>
> 1. **HSA:** the draft deducts \$8,000, but \$6,000 of it is in box 12 with code W. The deduction is **\$2,000**.
> 2. **IRA:** the draft deducts \$7,000 for Tobias, who has a plan at work. At their income, the deduction is **zero**.
> 3. **AGI:** \$567,000 - \$2,000 = **\$565,000**.
>
> Then come the deductions that depend on AGI, and the others:
>
> 1. **State and local taxes:** they paid \$45,000. The cap is \$40,400 - 30% × (\$565,000 - \$505,000) = **\$22,400**, not the \$40,400 that someone typed in.
> 2. **Mortgage interest:** on a \$1,000,000 loan from 2021, they paid \$56,000. Three-quarters of it counts (\$750,000 ÷ \$1,000,000), or **\$42,000**.
> 3. **Gifts:** \$12,825 of gifts, less 0.5% of AGI (\$2,825), is **\$10,000**, now that the letter for one of them is in the file.
>
> Itemized deductions are \$74,400, and taxable income is \$565,000 - \$74,400 = **\$490,600**. That is \$45,065 more than the draft. Had the reviewer worked out the SALT cap from the draft's AGI of \$552,000, it would have been \$26,300, which is why AGI comes first.

```drawing
id: FIG-REG-01417
# Each fix raises the income that is taxed
text: Taxable income starts at $445,535 on the draft. Taking out $6,000 of HSA money that was counted twice, $7,000 for the IRA, $18,000 of state and local taxes over the cap, $14,000 of mortgage interest over the limit, and $65 of gifts brings it to $490,600.
bridge h=420 min=430000 max=495000 $
- (start) Draft | 445535
- HSA | +6000
- IRA | +7000
- State and // local taxes | +18000
- Mortgage // interest | +14000
- Gifts | +65
- (total) Correct | 490600
[phone]
table | Taxable income
- Draft | $445,535
- HSA | 6,000
- IRA | 7,000
- State and local taxes | 18,000
- Mortgage interest | 14,000
- Gifts | 65
- (total) Correct | $490,600
```

### Information Returns That Do Not Match {/* #information-returns-that-do-not-match */}

<Picture name="two-savers" />

Many messages come from a mismatch between the return and an information return. Three situations come up again and again, and each has a set way to handle it.

- **The form is wrong.** The taxpayer asks the payer for a corrected form, marked "CORRECTED." If it does not arrive in time, report the correct amount and document the difference in the file. Leaving the form off the return guarantees a mismatch notice.
- **The income belongs to someone else.** A taxpayer who receives income as a **nominee**, such as interest on a joint account funded by a relative, reports the full amount from the form on Schedule B, subtracts the other person's share on a separate line labeled "Nominee Distribution," and gives the real owner a Form 1099 (unless the owner is the taxpayer's spouse). The return then agrees with the IRS's copy of the form and shows why only part of it is taxed.
- **There is no form.** Income is taxable whether or not anyone reports it: cash tips, payments below a reporting threshold, digital assets received for services or as staking rewards, and hobby sales. A missing Form 1099 is never a reason to leave income off.

The nominee's entries are the least familiar of the three. Suppose that a Form 1099-INT in the taxpayer's name reports \$1,000 of interest, and \$600 of it belongs to a brother who shares the account. Schedule B starts with the whole \$1,000, so that it matches the form, and then takes the \$600 back out.

```drawing
id: FIG-REG-00189
# Schedule B shows the whole form, then the share that is taxed
text: Three lines of Schedule B. Interest on the form is $1,000. A line labeled Nominee Distribution subtracts $600. The taxpayer is taxed on the other $400.
slide: reg/10.6/mismatch/2
doc Schedule B ;; Interest
- Interest on the form | $1,000
- Nominee Distribution | (600)
- (total) Taxable interest | $400
```

<MultipleChoice id="MCQ-REG-00595">

Gus and his sister own a joint savings account at Kodiak Bank. Gus's 2026 Form 1099-INT, issued under his Social Security number, reports \$2,400 of interest on the account, but \$1,800 of it was earned on money his sister deposited. The draft return reports all \$2,400 as taxable interest. How should the reviewer have Gus report the interest?

- [o] Report \$2,400 on Schedule B and subtract \$1,800 as nominee interest
  > Gus lists the full \$2,400 shown on the form and then subtracts the \$1,800 that belongs to his sister, so Schedule B agrees with the form and he is taxed on \$600.
- Report \$600 on Schedule B and leave the Form 1099-INT off the return
  > The \$600 is the right taxable amount, but leaving the form off creates a mismatch with the IRS's copy. The nominee procedure reports the full amount and then subtracts the sister's share.
- Report \$2,400 on Schedule B with no adjustment for his sister's share
  > This taxes Gus on interest earned on his sister's money. Income from property is taxed to its owner, so the sister's \$1,800 comes off as nominee interest.
- Report \$2,400 on Schedule B and deduct \$1,800 as an adjustment to income
  > No adjustment to income exists for interest that belongs to someone else. The nominee amount is subtracted on Schedule B itself, before taxable interest reaches line 2b.

Income from property is taxed to the owner of the property, so Gus owes tax only on the \$600 earned on his own money. Because the bank reported all \$2,400 under his number, he lists the full amount on Schedule B, subtracts \$1,800 on a line labeled "Nominee Distribution," and carries \$600 to line 2b. He should also give his sister a Form 1099-INT for the \$1,800, so that she reports it on her own return.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00596">

Nico's draft 2026 return reports only the \$52,000 of wages on his Form W-2. His records show that he also received \$1,800 of cash tips that he did not report to his employer, \$250 of staking rewards on a digital asset, for which no information return was issued, and a \$3,000 birthday gift from his grandmother. What should Nico's gross income be?

- \$52,000
  > This is the draft's figure, which includes only income reported on an information return. Income is taxable whether or not anyone reports it.
- \$53,800
  > This leaves out the staking rewards, as if digital assets were taxed only when sold. Staking rewards are ordinary income at their fair market value when received.
- [o] \$54,050
  > Gross income includes the wages, the cash tips, and the staking rewards, none of which needs a form to be taxable. The gift is excluded.
- \$57,050
  > This includes the gift from his grandmother. Gifts are excluded from gross income.

A missing Form 1099 is never a reason to leave income off the return. Cash tips are compensation whether or not they were reported to the employer, and staking rewards are ordinary income when received, even though no Form 1099-DA reports them. Gross income is \$52,000 + \$1,800 + \$250 = \$54,050. The gift is excluded, so it does not appear on the return at all.

</MultipleChoice>

#### Early Withdrawal Penalties {/* #early-withdrawal-penalties */}

<Picture name="coin-jar" />

A Form 1099-INT can report a cost along with the income. When a depositor cashes in a certificate of deposit before it matures, the bank keeps part of the interest as a penalty. It reports the full interest in box 1 and the penalty in box 2. The two go on different lines: the whole box 1 amount goes on Schedule B, so the return agrees with the form, and the penalty is an adjustment to income on Schedule 1. Because it is an adjustment, the penalty is deductible whether or not the taxpayer itemizes, and it is deductible in full even when it exceeds the interest. A draft that reports only the net interest usually reaches the right AGI, but its Schedule B does not match the IRS's copy of the form.

> **Example:** Kodiak Bank's Form 1099-INT for Ines shows \$1,500 of interest in box 1 and a \$400 early withdrawal penalty in box 2. She reports \$1,500 on Schedule B and deducts \$400 on Schedule 1. Her AGI includes \$1,100 from the account either way, but only this way does the return match the form.

<MultipleChoice id="MCQ-REG-00597">

Early in 2026, Pat cashed in a five-year certificate of deposit at Kodiak Bank. The bank's Form 1099-INT reports \$900 of interest in box 1 and a \$1,200 early withdrawal penalty in box 2. Pat takes the standard deduction. The draft return reports neither amount, because the penalty exceeds the interest. How should the reviewer correct the return?

- Report \$900 on Schedule B and deduct \$900 on Schedule 1
  > This limits the penalty to the interest. The penalty is deductible in full, even when it is more than the interest the account earned.
- Report \$900 on Schedule B and deduct \$1,200 on Schedule A
  > The penalty is an adjustment to income on Schedule 1, not an itemized deduction, so Pat deducts it even though she takes the standard deduction.
- [o] Report \$900 on Schedule B and deduct \$1,200 on Schedule 1
  > The full box 1 interest goes on Schedule B so that the return matches the form, and the whole box 2 penalty is an adjustment to income.
- Leave both off the return, since the penalty exceeds the interest
  > This is the draft's treatment. Leaving the form off creates a mismatch with the IRS's copy, and it gives up the \$300 by which the penalty exceeds the interest.

The interest and the penalty go on separate lines: the \$900 in box 1 on Schedule B, and the \$1,200 in box 2 as an adjustment to income on Schedule 1, which Pat can take whether or not she itemizes. The correction lowers her AGI by \$300, the amount the draft gave up, and Schedule B now agrees with the IRS's copy of the form.

```drawing
id: FIG-REG-01309
# The two amounts land on two lines
text: A table. Interest, Schedule B, Draft: $0; Corrected: $900. Penalty, Schedule 1, Draft: 0; Corrected: (1,200). Change in AGI, Draft: $0; Corrected: ($300).
table Pat's return | Draft | Corrected
- Interest, Schedule B | $0 | $900
- Penalty, Schedule 1 | 0 | (1,200)
- (total) Change in AGI | $0 | __($300)__
[phone]
table Pat's return | Draft | Corrected
- Interest | $0 | $900
- Penalty | 0 | (1,200)
- (total) AGI | $0 | __($300)__
```

</MultipleChoice>

#### A Form the Taxpayer Disputes {/* #a-form-the-taxpayer-disputes */}

<Picture name="house-painter" />

An information return is evidence, and it can be wrong. In 1991, a federal appeals court heard the case of a house painter in El Paso, [Portillo v. Commissioner](https://static.case.law/f2d/932/html/1128-01.html). The painter had reported \$10,800 from one contractor for 1984, and the contractor's Form 1099 said \$35,305. The painter agreed that \$3,125 had been missed, which brought the total to \$13,925, exactly the checks that the contractor could show. The contractor said that the other \$21,380 had been paid in cash, with nothing to prove it. The IRS taxed the painter on the whole gap because of the form, and the court held that the form alone was not enough: the IRS's notice "lacks any 'ligaments of fact.'"

```drawing
id: FIG-REG-00190
# What could the contractor prove?
text: A bar of the $35,305 on the contractor's form, in three parts. The painter had reported $10,800, and had missed $3,125 more, both paid by check. The other $21,380 was said to be cash, and nothing showed it.
slide: reg/10.7/painter/2
stack max=35305 The contractor's Form 1099: $35,305
- gray 10800 $10,800 ;; Reported
- green 3125 $3,125 ;; Missed
- (hatch) 21380 $21,380 ;; "Cash," with no records
[phone]
stack max=35305 The contractor's Form 1099: $35,305
- gray 13925 $13,925 ;; Paid by check
- (hatch) 21380 $21,380 ;; "Cash," with no records
```

Congress has since written a rule of its own. When a taxpayer reasonably disputes a form in court and has cooperated fully with the IRS, the IRS must bring "reasonable and probative information" beyond the form itself ([the Internal Revenue Code](https://www.law.cornell.edu/uscode/text/26/6201)).

Neither rule makes it safe to ignore a form. The painter still owed tax on the \$3,125, and lost a deduction for \$7,462 of supplies because there were no receipts. When a form is wrong, the taxpayer takes four steps:

1. **Ask the payer for a corrected form,** in writing, and keep a copy of the request.
2. **Report the right amount,** whether or not the corrected form has come.
3. **Explain the difference on the return** where there is a place to do it. On Schedule C, when the Forms 1099-NEC add up to more than the gross receipts on line 1, the taxpayer attaches a statement that explains why ([Instructions for Schedule C](https://www.irs.gov/pub/irs-pdf/i1040sc.pdf)).
4. **Keep the proof,** such as invoices, bank deposits, and the letter to the payer.

<MultipleChoice id="MCQ-REG-01483">

Tess, a self-employed translator, was paid \$18,000 by Polar Co. in 2026 and nothing by anyone else. Polar's Form 1099-NEC says \$28,000. Polar agrees that the form is wrong, but no corrected form has come by the time Tess files. How should she report the income on Schedule C?

- Gross receipts of \$28,000, with a \$10,000 expense for the difference
  > This matches the form and reaches the right profit, but Tess never paid a \$10,000 expense. A return cannot claim a deduction for something that did not happen.
- Gross receipts of \$28,000, with a refund claim once the corrected form comes
  > This pays income tax and self-employment tax on \$10,000 that Tess never earned. She reports what she was paid, whether or not the corrected form has come.
- [o] Gross receipts of \$18,000, with a statement that explains the difference
  > Tess reports what she earned. Because the form shows more than her gross receipts, she attaches a statement that says why.
- Gross receipts of \$18,000, with an explanation only if the IRS asks for one
  > The amount is right, but the IRS has a form for \$28,000. When the Forms 1099-NEC come to more than the gross receipts, the statement goes with the return.

A form that is wrong does not change what the taxpayer earned. Tess asks Polar in writing for a corrected form and keeps a copy of the request. She reports the right amount, \$18,000, on Schedule C, line 1. The Forms 1099-NEC add up to more than line 1, so she attaches a statement that explains why. And she keeps the proof, such as her invoices, her bank deposits, and Polar's answer.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01484">

In a case before the Tax Court, Hal reasonably disputes \$15,000 of income that a payer reported on a Form 1099-MISC. Hal has cooperated fully with the IRS, whose only evidence so far is the form. Under the Internal Revenue Code, what must the IRS produce about the \$15,000?

- [o] Reasonable and probative information in addition to the form
  > When a taxpayer reasonably disputes an information return in court and has cooperated fully, the IRS cannot rest on the form alone.
- Nothing more, because a form that was filed is presumed correct
  > An information return is evidence, not proof. A reasonable dispute from a taxpayer who has cooperated puts a burden of producing more on the IRS.
- Clear and convincing evidence that Hal received the money
  > That is the standard that the IRS must meet to prove civil fraud. Here it only has to bring reasonable and probative information beyond the form.
- The payer's own return, showing a deduction for the payment
  > The payer's records could help the IRS, but the Code does not ask for any one document. It asks for reasonable and probative information.

A payer can make a mistake, or report a payment that it never made, and a taxpayer can hardly prove that something did not happen. So the Code gives the IRS a burden of producing evidence. It has two conditions: the taxpayer reasonably disputes the income in court, and has cooperated fully with the IRS, which includes giving it access to witnesses and documents on time. The rule helps only a taxpayer who answers the form. It is not a reason to leave one off a return.

</MultipleChoice>

#### The IRS's Match and the CP2000 {/* #the-irs-match-and-the-cp2000 */}

<Picture name="form-wall" />

The IRS receives a copy of almost every form in the stack. In its 2025 fiscal year, it received about 4.5 billion information returns. Its Automated Underreporter Program, which matches them with people's returns, closed about 987,000 cases in which it had sent a notice, and assessed about \$5.9 billion more in tax and interest ([IRS Data Book, Table 3-8](https://www.irs.gov/pub/irs-pdf/p55b.pdf)).

What people get wrong depends a good deal on what the IRS can see. For tax years 2014 to 2016, it estimates that about 1% of wages were misreported, since they come with a Form W-2 and withholding. For income with substantial reporting but no withholding, the figure was 6%, and for income with little or no reporting, such as a sole proprietor's, it was 55% ([IRS Publication 5869](https://www.irs.gov/pub/irs-pdf/p5869.pdf)).

```drawing
id: FIG-REG-00191
# Less reporting, more mistakes
text: Three columns with the share of income that people misreported, by the IRS's estimates for tax years 2014 to 2016. Wages, with a Form W-2 and withholding, 1%. Income with substantial reporting but no withholding, 6%. Income with little or no reporting, 55%.
slide: reg/10.7/none/2
columns h=360 %
- gray Wages, // with a W-2 | 1%
- gray A form, but // no withholding | 6%
- green Little or // no reporting | 55%
small Share of income misreported, tax years 2014 to 2016 (IRS estimates)
```

So a reviewer first ties every form to the return, and then asks about the income that came with no form.

When a return and a form differ, the IRS usually sends a [**CP2000**](https://www.irs.gov/individuals/understanding-your-cp2000-series-notice). It lists what the return said, what the payer reported, and the change in tax that would follow. It is a proposal, not a bill. The answer depends on who is right ([Topic 652](https://www.irs.gov/taxtopics/tc652)):

| The taxpayer | What to send |
|---|---|
| Agrees | The signed response form. No amended return is needed if nothing else changes. |
| Agrees with part, or disagrees | The response form, a signed statement that says why, and copies (never originals) of the papers that prove it |
| Has other income, credits, or expenses to report | Form 1040-X as well, with "CP2000" written on top |

<Picture name="letter" />

The answer is due within 30 days of the notice's date, or 60 days for a taxpayer outside the United States, and the IRS may give more time to someone who asks for it. On a joint return, both spouses sign. A taxpayer who does not answer gets a statutory notice of deficiency by certified mail, which gives 90 days to petition the Tax Court, and then a bill. And a taxpayer who agrees should look at other years too. If the same form was missed before, amend those returns.

```drawing
id: FIG-REG-00192
# What happens to a CP2000 with no answer
text: A line in time. The CP2000 comes, and an answer is due 30 days after its date. With no answer, a statutory notice of deficiency comes by certified mail, and the taxpayer has 90 days from then to petition the Tax Court.
slide: reg/10.7/letter/3
timeline pad=0 0..12
- year gray 0..7.2 The CP2000
- year gray 7.2..12
- 3 30 days ;; The answer is due
- 7.2 A notice of deficiency ;; By certified mail
- 10.8 90 days ;; To petition // the Tax Court
```

The best answer to a CP2000 is a return that never draws one, because it accounts for every form where the IRS will look for it:

| If the form | The return |
|---|---|
| Includes somebody else's interest or dividends | Shows the whole amount on Schedule B, then subtracts the other person's share as a nominee distribution |
| Is a Form 1099-R for a rollover | Shows the whole distribution on line 4a or 5a, the taxable part on line 4b or 5b, and a check in the Rollover box |
| Shows no basis, or the wrong one | Shows the sale on Form 8949 at the full proceeds, with the right basis or an adjustment |
| Has too much nonemployee compensation | Has a statement that explains the difference from Schedule C, line 1 |

Leaving an item off because no tax is due on it invites the notice. The broker's form shows what a sale brought in, and only the return can show what the shares cost.

<MultipleChoice id="MCQ-REG-01485">

Remy, who files single, receives a CP2000 notice. It proposes \$620 more tax for 2025, because Remy's return left out \$2,600 of interest that a bank reported on a Form 1099-INT. Remy agrees with the notice and has nothing else to change for 2025. What should Remy do?

- File an amended return for 2025, and pay the tax with it
  > An amended return is needed only when there is something more to report, such as other income, credits, or expenses. Remy has nothing else to change.
- Report the \$2,600 as interest on the 2026 return
  > The interest is income of 2025, the year in which it was paid. Reporting it a year later does not answer the notice or correct 2025.
- Petition the Tax Court within 90 days of the notice
  > A CP2000 is only a proposal. The right to petition comes with a notice of deficiency, and Remy does not dispute the tax anyway.
- [o] Sign the response form, and send it back to the IRS
  > A taxpayer who agrees signs and returns the response form. No amended return is needed when nothing else changes.

A CP2000 proposes a change because an information return does not match the taxpayer's return. It is not a bill. A taxpayer who agrees with all of it signs the response form and sends it back by the date in the notice, generally 30 days after the notice's date. One who disagrees, in whole or in part, sends the form with a signed statement and copies of the proof. An amended return, with "CP2000" written on top, is for a taxpayer with other items to report. Remy should also check other years for the same bank's interest.

```drawing
id: FIG-REG-01310
# Two questions decide how to answer a CP2000
text: Questions in order. Does Remy agree with all of it? If no: A signed statement and proof. Is anything else on the return wrong? If yes: An amended return. At the end: Sign the form and send it back.
fork
- Does Remy agree with all of it? | No > A signed statement and proof
- Is anything else on the return wrong? | Yes > An amended return
- (end) Sign the form and send it back
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01486">

The IRS sends Gwen, who lives in Ohio, a CP2000 notice that proposes more income tax for 2024. She thinks that the notice is wrong, but she does not answer it. What will the IRS send her next?

- A bill for the tax, which Gwen has to pay before she can dispute it
  > The CP2000 is a proposal. For tax proposed this way, the IRS first has to give Gwen a chance to go to the Tax Court without paying.
- [o] A notice of deficiency, with 90 days to petition the Tax Court
  > When a CP2000 goes unanswered, the IRS sends a statutory notice of deficiency by certified mail. The bill comes only if Gwen does not petition in time.
- A math error notice, with 60 days to ask the IRS to take it back
  > That notice is for arithmetic and clerical errors, which the IRS may correct directly. Income that does not match a payer's form is not one of them.
- A notice of a tax lien on her property for the proposed amount
  > A lien arises only after the tax has been assessed, billed, and not paid. Nothing has been assessed yet.

A CP2000 asks for an answer, generally within 30 days of its date. With no answer, the IRS sends a statutory notice of deficiency by certified mail. It gives a taxpayer in the United States 90 days to petition the Tax Court without paying first. If she does nothing then either, the IRS assesses the tax and sends a bill. Gwen would have done better to answer: to disagree, she returns the response form with a signed statement and copies of the papers that show why the notice is wrong.

</MultipleChoice>

## Where Items Go on the 2026 Form 1040 {/* #where-items-go-on-the-2026-form-1040 */}

The line numbers below follow the 2026 forms: the final Form 1040 and Schedules 1, 1-A, B, E, and SE, and the IRS's 2026 drafts of Schedules A and D and Form 8949. The IRS renumbers lines from time to time, so on the exam, use the form excerpt you are given.

| Item | Treatment | Where on the 2026 return |
|---|---|---|
| Wages (Form W-2, box 1) | Included | Line 1a |
| Taxable interest (Form 1099-INT, box 1) | Included | Schedule B; line 2b |
| Municipal bond interest (Form 1099-INT, box 8) | Excluded, but reported | Line 2a |
| Dividends (Form 1099-DIV, boxes 1a and 1b) | Included | Schedule B; lines 3b and 3a |
| Capital gain distributions (Form 1099-DIV, box 2a) | Included, long-term | Schedule D, line 13, or line 7a |
| Sales of stock and other capital assets | Included; net loss limited | Form 8949; Schedule D; line 7a |
| Sole proprietorship profit or loss | Included | Schedule C; Schedule 1, line 3 |
| Partnership and S corporation income or loss, guaranteed payments | Included; losses limited | Schedule E; Schedule 1, line 5 |
| Hobby income | Included; expenses not deductible | Schedule 1, line 8j |
| Punitive damages, other income with no line of its own | Included | Schedule 1, line 8z |
| Gifts, inheritances, life insurance paid at death, physical injury damages | Excluded | Not reported |
| HSA contributions the taxpayer made | Adjustment | Form 8889; Schedule 1, line 13 |
| Half of self-employment tax; self-employed health insurance | Adjustment | Schedule 1, lines 15 and 17 |
| Traditional IRA contributions | Adjustment, if deductible | Schedule 1, line 20; nondeductible part on Form 8606 |
| Medical, state and local taxes, home mortgage interest, charitable gifts | Itemized deductions | Schedule A; line 12e |
| Cash gifts to charity by a non-itemizer | Deduction from AGI | Line 12f |
| Tips, overtime, car loan interest, senior deduction | Deduction from AGI | Schedule 1-A; line 13a |
| QBI deduction | Deduction from AGI | Form 8995 or 8995-A; line 13b |

Form 1040 totals income on line 9, subtracts the adjustments from Schedule 1 (line 10) to reach **AGI** on line 11a, and subtracts the deductions on lines 12e through 13b (totaled on line 14) to reach **taxable income** on line 15.

```drawing
id: FIG-REG-00193
# The lines that hold the return together
text: Five steps in the order of the form: total income on line 9, adjustments on line 10, AGI on line 11a, deductions on line 14, and taxable income on line 15.
slide: reg/10.6/plan
svg w=1800 h=428
<trail y="270" stops="150, 525, 900, 1275, 1650" />
<g><picture name="w2" x="150" y="210" width="200" height="180" /><text x="150" y="358" text-anchor="middle">Total income</text><text class="ax" x="150" y="408" text-anchor="middle">Line 9</text></g>
<g><picture name="form" x="525" y="210" width="200" height="180" /><text x="525" y="358" text-anchor="middle">Less adjustments</text><text class="ax" x="525" y="408" text-anchor="middle">Line 10</text></g>
<g><picture name="scale" x="900" y="210" width="200" height="180" /><text x="900" y="358" text-anchor="middle">AGI</text><text class="ax" x="900" y="408" text-anchor="middle">Line 11a</text></g>
<g><picture name="receipts" x="1275" y="210" width="200" height="180" /><text x="1275" y="358" text-anchor="middle">Less deductions</text><text class="ax" x="1275" y="408" text-anchor="middle">Line 14</text></g>
<g><picture name="tax-return" x="1650" y="210" width="200" height="180" /><text x="1650" y="358" text-anchor="middle">Taxable income</text><text class="ax" x="1650" y="408" text-anchor="middle">Line 15</text></g>
[phone]
svg h=900
<g><picture name="w2" x="90" y="150" width="170" height="145" /><text x="230" y="78">Total income</text><text class="ax" x="230" y="126">Line 9</text></g>
<g><picture name="form" x="90" y="332" width="170" height="145" /><text x="230" y="260">Less adjustments</text><text class="ax" x="230" y="308">Line 10</text></g>
<g><picture name="scale" x="90" y="514" width="170" height="145" /><text x="230" y="442">AGI</text><text class="ax" x="230" y="490">Line 11a</text></g>
<g><picture name="receipts" x="90" y="696" width="170" height="145" /><text x="230" y="624">Less deductions</text><text class="ax" x="230" y="672">Line 14</text></g>
<g><picture name="tax-return" x="90" y="878" width="170" height="145" /><text x="230" y="806">Taxable income</text><text class="ax" x="230" y="854">Line 15</text></g>
```

The One Big Beautiful Bill Act (OBBBA) shows up on several forms. **Schedule 1-A, Additional Deductions**, has a part for each temporary deduction (qualified tips, qualified overtime, car loan interest, and the enhanced deduction for seniors), each with its own MAGI phase-out. On **Schedule A**, line 5e applies the 2026 SALT cap and its phase-down, line 13 takes charitable gifts after the 0.5%-of-AGI floor, and line 18 tests for the overall limit in the 37% bracket. And the 2026 Form 1040 adds line 12f for the non-itemizer charitable deduction and swaps the Schedule 1-A and QBI lines (13a and 13b) from their 2025 order, so read line descriptions rather than memorizing numbers.

<MultipleChoice id="MCQ-REG-00598">

A taxpayer received each of the following in 2026. Which of them is excluded from gross income but must still be reported on Form 1040?

- A cash gift from a parent
  > Gifts are excluded from gross income and are not reported on the recipient's Form 1040. A large gift may require the donor to file a gift tax return.
- Life insurance proceeds paid at death
  > Life insurance proceeds paid because of the insured's death are excluded from gross income and do not appear on Form 1040. Only a taxable part, such as interest on proceeds paid in installments, is reported.
- Damages received for a broken leg
  > Compensatory damages for a physical injury are excluded from gross income and are not reported on Form 1040.
- [o] Interest on bonds issued by a city
  > Municipal bond interest is excluded from federal income tax, but it is reported on its own line, outside total income, because it counts in provisional income for taxing Social Security benefits.

All four items are excluded from gross income. Only tax-exempt interest is still reported: the amount in box 8 of Form 1099-INT goes on line 2a, which is not part of total income. It is reported because it counts in provisional income when Social Security benefits are taxed. Gifts, life insurance paid at death, and physical injury damages are not reported at all, so a reviewer who finds one of them on Schedule 1 should take it off.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00599">

Which of the following deductions reduces taxable income but not AGI on a 2026 Form 1040?

- The deduction for half of self-employment tax
  > Half of self-employment tax is an adjustment on Schedule 1, so it is subtracted in reaching AGI.
- [o] The deduction for qualified overtime compensation
  > The overtime deduction is claimed on Schedule 1-A and subtracted after AGI, on line 13a, so it lowers taxable income without changing AGI.
- The deduction for HSA contributions the taxpayer made
  > HSA contributions the taxpayer makes are an adjustment on Schedule 1, figured on Form 8889, so they reduce AGI.
- The deduction for self-employed health insurance
  > Self-employed health insurance is an adjustment on Schedule 1, so it reduces AGI.

Form 1040 subtracts the Schedule 1 adjustments to reach AGI, and then the deductions on lines 12e through 13b to reach taxable income. The four OBBBA deductions on Schedule 1-A (qualified tips, qualified overtime, car loan interest, and the senior deduction) are in the second group, like the QBI deduction. A reviewer who finds one of them entered as a Schedule 1 adjustment should move it, because otherwise AGI, which drives the medical floor, the SALT phase-down, and the other AGI-based limits, is understated.

</MultipleChoice>

### Retirement Distributions and Social Security Benefits {/* #retirement-distributions-and-social-security-benefits */}

<Picture name="ira-shares" />

Two more information returns feed the income lines. **Form 1099-R** reports distributions from pensions, 401(k) plans, and IRAs: the gross distribution in box 1, the taxable amount in box 2a (which the payer may leave undetermined), federal tax withheld in box 4, and a distribution code in box 7. Form 1040 shows each gross distribution and its taxable part on separate lines, so the reviewer's job is to decide the taxable part from the facts, not to copy box 1. Three checks catch most errors:

- **Rollovers.** A direct rollover (code G) to a traditional IRA or another employer plan is not taxable. When an employer plan pays an eligible rollover distribution to the participant instead, it must withhold 20%, and only the amount the participant deposits in an IRA or another plan within 60 days escapes tax. To roll over the whole distribution, the participant must make up the withheld amount from other funds; any part not rolled over is taxable.
- **Early distributions.** Code 1 means the participant was under 59½ and the payer knows of no exception. The taxable amount not rolled over also bears the 10% additional tax unless an exception applies, such as separation from an employer's service in or after the year the employee turns 55 (for an employer plan, not an IRA), disability, or a series of substantially equal periodic payments.
- **Basis.** Nondeductible IRA contributions tracked on Form 8606 come out tax free in proportion to the value of all of the taxpayer's traditional, SEP, and SIMPLE IRAs, so a taxpayer with basis owes tax on less than the gross distribution.

A rollover from one IRA to another has one more limit. When the owner receives the money and puts it back within 60 days, that can be done only **once in any 12 months**, counting all of the owner's IRAs together. A second distribution in that time is taxable, even if it is put back on time. The limit does not cover money that goes straight from one IRA custodian to the other, a rollover from or to an employer plan, or a conversion to a Roth IRA.

The count covers all of a person's IRAs because of a case that the Tax Court decided in 2014, [*Bobrow v. Commissioner*](https://www.journalofaccountancy.com/issues/2014/may/rollover-contribution-ira/). The taxpayer took \$65,064 from one IRA in April 2008 and \$65,064 from a second one in June, and repaid each. An IRS publication had read the limit as one rollover for each IRA. The court read the law as one rollover for each taxpayer, so the June distribution could not be rolled over. The [IRS](https://www.irs.gov/pub/irs-drop/a-14-15.pdf) applied that reading to distributions from January 1, 2015.

**Form SSA-1099** reports Social Security benefits in box 5. The taxable part comes from the provisional income computation in [Gross Income](./gross-income.md#retirement-income-and-social-security), and because provisional income includes tax-exempt interest, an error on line 2a can change taxable benefits too.

<MultipleChoice id="MCQ-REG-00600">

In June 2026, Ana, age 52, leaves her job at Polar Inc. and takes a distribution of her \$50,000 401(k) balance, in which she has no basis. The plan withholds 20% for federal income tax and pays her \$40,000, which she deposits in a traditional IRA in July. Her Form 1099-R shows code 1 in box 7. What amount of the distribution must Ana include in gross income, and what is her 10% additional tax on early distributions, respectively?

- \$0; \$0
  > This treats the whole distribution as rolled over. Only the \$40,000 Ana deposited within 60 days escapes tax; the \$10,000 withheld was not rolled over.
- \$10,000; \$0
  > This includes the right amount but misses the additional tax. Ana is under 59½ and left her job before the year she turns 55, so no exception applies.
- [o] \$10,000; \$1,000
  > The \$10,000 withheld and not rolled over is taxable, and because Ana is 52 and no exception applies, it also bears a 10% additional tax of \$1,000.
- \$50,000; \$5,000
  > This ignores the rollover. The \$40,000 deposited in an IRA within 60 days is neither taxable nor subject to the additional tax.

A distribution paid to the participant rather than rolled over directly is subject to 20% withholding, and only the amount deposited in an IRA or another plan within 60 days is excluded. Ana rolled over \$40,000, so the \$10,000 withheld is taxable because she did not make it up from other funds. She is under 59½, and the exception for leaving an employer applies only to a separation in or after the year the employee turns 55, so the \$10,000 also bears the 10% additional tax of \$1,000. The \$10,000 withheld is credited against her 2026 tax as a payment.

```drawing
id: FIG-REG-01311
# The $10,000 withheld never reached the IRA
text: A bar. Ana's distribution: $50,000: $40,000 (in her IRA by July: not taxed) and $10,000 (income, plus 10%).
stack max=50000 Ana's distribution: $50,000
- gray 40000 $40,000 ;; In her IRA by July: not taxed
- green 10000 __$10,000__ ;; Income, plus 10%
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00601">

Olga, who is 70 and files single, has \$20,000 of taxable pension income, \$2,000 of taxable interest, and \$16,000 of Social Security benefits for 2026, and no adjustments to income. A Form 1099-INT also reports \$5,000 of municipal bond interest in box 8, which the draft return left off line 2a. The draft reports \$2,500 of taxable Social Security benefits. After the reviewer enters the municipal bond interest, what is the taxable amount of Olga's Social Security benefits?

- \$2,500
  > This is the draft's figure, computed without the municipal bond interest. Tax-exempt interest is excluded from gross income but counts in provisional income.
- \$5,000
  > This applies the formula for provisional income between the base amounts (50% of the excess over \$25,000). Olga's provisional income is above \$34,000, so the 85% formula applies.
- [o] \$5,350
  > Provisional income is \$35,000, so the taxable amount is the lesser of 85% of the benefits (\$13,600) or 85% × \$1,000 plus \$4,500.
- \$13,600
  > This is 85% of the benefits, the most that can ever be taxable. The taxable amount is the lesser of that cap or the amount the formula gives.

Provisional income is AGI before the benefits (\$22,000), plus tax-exempt interest (\$5,000), plus half of the benefits (\$8,000), or \$35,000, above the \$34,000 second base amount for a single filer. The taxable amount is the lesser of 85% × \$16,000 = \$13,600 or 85% × (\$35,000 - \$34,000) plus the smaller of \$8,000 or \$4,500, which is \$850 + \$4,500 = \$5,350. Entering \$5,000 of interest that is itself tax-exempt raises gross income by \$2,850 through the benefits, which is why a reviewer checks line 2a even though it is outside total income.

```drawing
id: FIG-REG-01312
# City bond interest pulls more of her benefits into tax
text: Bars to compare. Draft: provisional income of $30,000: $25,000 and $5,000 (50%: $2,500). With the bonds: provisional income of $35,000: $25,000 and $9,000 (50%: $4,500). The last $1,000 is over $34,000 and counts at 85%: $4,500 + $850 = $5,350.
stack max=35000 Draft: provisional income of $30,000
- gray 25000 $25,000
- dark 5000 $5,000 ;; 50%: $2,500
stack max=35000 With the bonds: provisional income of $35,000
- gray 25000 $25,000
- dark 9000 $9,000 ;; 50%: $4,500
- green 1000
small The last $1,000 is over $34,000 and counts at 85%: $4,500 + $850 = $5,350.
```

</MultipleChoice>

#### Qualified Charitable Distributions {/* #qualified-charitable-distributions */}

<Picture name="check" />

An IRA owner who is 70½ or older can have the IRA's custodian pay part of a distribution straight to a charity. This **qualified charitable distribution** (QCD) is excluded from gross income, up to \$100,000 a year (indexed for inflation since 2024), and it counts toward the owner's required minimum distribution for the year. The price of the exclusion is that the gift is not also deductible as a charitable contribution. Even for an owner who itemizes, the exclusion is usually worth more than the deduction, because it keeps AGI lower, and AGI drives the medical and charitable floors and the taxation of Social Security benefits.

A transfer qualifies only if it meets every condition. It must come from an IRA, not a 401(k) or other employer plan. It must go directly from the custodian to the charity, not through the owner's hands. And the charity must be a public charity, not a donor-advised fund, a supporting organization, or most private foundations. The custodian reports the whole distribution on Form 1099-R, often with all of it shown as taxable, so the return reports the gross distribution, leaves the QCD out of the taxable amount, and checks the "QCD" box on line 4c.

> **Example:** Ruth, age 78, must take a \$20,000 required minimum distribution from her IRA in 2026. She has the custodian send \$5,000 directly to her church and the rest to her. Her Form 1099-R reports a \$20,000 distribution. She reports \$20,000 as the gross distribution and \$15,000 as the taxable amount, and she does not deduct the \$5,000 on Schedule A.

<MultipleChoice id="MCQ-REG-00602">

Vera, age 74, itemizes deductions. To meet her \$18,000 required minimum distribution for 2026 from a traditional IRA with no basis, she has the custodian send \$7,000 directly to Polar University, a public charity, and pay her \$11,000. The draft return reports the \$18,000 in box 2a of Form 1099-R as taxable and deducts the \$7,000 on Schedule A. What should the return report as the taxable IRA distribution and as the charitable deduction for the \$7,000, respectively?

- [o] \$11,000; \$0
  > The \$7,000 sent directly to the charity is a qualified charitable distribution. It is excluded from income, so it cannot also be deducted.
- \$11,000; \$7,000
  > This excludes the QCD and also deducts it. An amount excluded as a QCD is not deductible as a charitable contribution.
- \$18,000; \$0
  > This denies the deduction but misses the exclusion. A transfer straight from an IRA to a public charity by an owner 70½ or older is excluded from gross income.
- \$18,000; \$7,000
  > This is the draft's treatment. The QCD exclusion is not optional: the \$7,000 is left out of income, and no deduction is allowed for it.

Vera is over 70½, and the \$7,000 went directly from her IRA to a public charity, so it is a qualified charitable distribution. It is excluded from gross income and counts toward her \$18,000 required minimum distribution. The return reports \$18,000 as the gross distribution and \$11,000 as the taxable amount, with the "QCD" box checked, and Schedule A drops the \$7,000. Her AGI falls by \$7,000, which also lowers her medical and charitable floors.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00603">

Which of the following 2026 transfers is a qualified charitable distribution?

- Ann, age 68, has her IRA custodian send \$5,000 directly to her church
  > A qualified charitable distribution is available only to an IRA owner who is 70½ or older on the date of the transfer. Ann is 68.
- [o] Dot, age 75, has her IRA custodian send \$5,000 directly to her church
  > Dot is over 70½, the money comes from an IRA, and the custodian pays it directly to a public charity, so every condition is met.
- Bob, age 75, withdraws \$5,000 from his IRA and writes a check to his church
  > The money passed through Bob's hands. Only a transfer made directly from the custodian to the charity qualifies, so his withdrawal is taxable, and the gift may be deductible on Schedule A.
- Cyd, age 75, has her 401(k) plan send \$5,000 directly to her church
  > A qualified charitable distribution must come from an IRA. A distribution from a 401(k) or other employer plan does not qualify.

A qualified charitable distribution must meet each condition: the owner is 70½ or older on the date of the transfer, the money comes from an IRA, and the custodian pays it directly to a qualifying public charity. Ann is too young, Bob received the money himself, and Cyd's came from a 401(k) plan. Only Dot's \$5,000 is excluded from her income and counts toward her required minimum distribution.

```drawing
id: FIG-REG-01313
# Each gift but Dot's misses one condition
text: Questions in order. Is the giver 70½ or older? If no: Ann is 68. Does the money come from an IRA? If no: Cyd's is from a 401(k). Does the custodian pay the church itself? If no: Bob took the money first. At the end: Dot: excluded from her income.
fork
- Is the giver 70½ or older? | No > Ann is 68
- Does the money come from an IRA? | No > Cyd's is from a 401(k)
- Does the custodian pay the church itself? | No > Bob took the money first
- (end) Dot: excluded from her income
```

</MultipleChoice>

#### Pensions With After-Tax Contributions {/* #pensions-with-after-tax-contributions */}

<Picture name="money-back" />

A pension from a qualified employer plan is taxable except for the employee's own after-tax contributions, and those come back a little at a time, not all at once. Under the **Simplified Method**, which applies to most annuities paid from qualified plans, the tax-free part of each monthly payment is the employee's after-tax contributions divided by a number of expected payments set by his or her age on the annuity starting date. For an annuity paid over one life, the numbers are:

| Age when payments begin | Number of payments |
|---|---:|
| 55 or younger | 360 |
| 56 to 60 | 310 |
| 61 to 65 | 260 |
| 66 to 70 | 210 |
| 71 or older | 160 |

A joint and survivor annuity uses a second table based on the two annuitants' combined ages. The tax-free amount stays the same each month, even if the pension later rises, until the whole investment has been recovered; after that, every payment is fully taxable.

Form 1099-R shows the employee's total after-tax contributions in box 9b. The payer may figure the taxable amount itself, or it may leave box 2a blank and check "taxable amount not determined" in box 2b. A draft that copies box 1 to the taxable line in that case taxes the retiree's own after-tax money a second time.

> **Example:** Roy retires from Polar Inc. at 62 and receives his first \$2,000 monthly pension payment in January 2026. He contributed \$52,000 after tax. His tax-free amount is \$52,000 ÷ 260 = \$200 a month, so of his \$24,000 of 2026 payments, \$2,400 is tax free and \$21,600 is taxable.

<MultipleChoice id="MCQ-REG-00604">

Fay retired from Kodiak Corp. at age 67 and, on April 1, 2026, received the first of nine 2026 payments of a \$3,000 monthly pension for her life. Her Form 1099-R reports \$27,000 in box 1 and \$63,000 of after-tax contributions in box 9b and leaves box 2a blank, with "taxable amount not determined" checked. The draft return reports \$27,000 as taxable. The Simplified Method table gives 210 expected payments for ages 66 to 70. What is the taxable amount of Fay's 2026 pension?

- \$0
  > This recovers all of Fay's after-tax contributions before any payment is taxed. Under the Simplified Method, the contributions come back in equal monthly amounts over the expected number of payments.
- \$23,400
  > This excludes a full year of the monthly tax-free amount (12 × \$300). Fay received only nine payments in 2026, so she excludes \$300 from each of the nine.
- [o] \$24,300
  > Fay was 67 when payments began, so her tax-free amount is \$63,000 ÷ 210 = \$300 a month, and \$2,700 of her nine payments is excluded.
- \$27,000
  > This is the draft's figure, which copies box 1 because the payer did not determine the taxable amount. Part of each payment returns Fay's after-tax contributions.

Fay was 67 on her annuity starting date, so the table gives 210 expected payments for a single-life annuity, and her tax-free amount is \$63,000 ÷ 210 = \$300 a month. She received nine payments in 2026, so \$2,700 is excluded and \$27,000 - \$2,700 = \$24,300 is taxable. She will exclude \$300 a month until all \$63,000 has been recovered. The return reports \$27,000 as the gross pension and \$24,300 as the taxable amount.

</MultipleChoice>

#### Loans From an Employer Plan {/* #loans-from-an-employer-plan */}

<Picture name="cash" />

Many 401(k) plans let participants borrow from their own accounts. A loan within the statutory limits, generally no more than the lesser of \$50,000 or the greater of half the vested balance or \$10,000, and repaid in level installments within five years, is not a distribution when it is made. It can become one in two ways, and Form 1099-R reports each with its own code in box 7, even though the participant receives no cash.

If the participant stops paying and does not catch up by the end of the plan's cure period, the unpaid balance is a **deemed distribution**, reported with code L. It is taxable, it bears the 10% additional tax if the participant is under 59½ and no exception applies, and it cannot be rolled over.

If instead the participant leaves the job, or the plan ends, with the loan unpaid, the plan subtracts the balance from the account. This **loan offset** is an actual distribution, so it can be rolled over, and because it was triggered by leaving the job or the end of the plan, it is a qualified plan loan offset, reported with code M. The participant has until the due date of the return for the year of the offset, including extensions, rather than the usual 60 days, to deposit an equal amount of other money in an IRA or another plan. Whatever is not rolled over is taxable, with the same 10% additional tax.

A draft that leaves either form off the return because no check arrived understates income.

<MultipleChoice id="MCQ-REG-00605">

Kara, now age 45, borrowed \$20,000 within the legal limits from her 401(k) account at Polar Inc. in 2024. In 2026, while still employed there, she stopped making payments, and when the cure period ended, the plan treated the \$12,000 unpaid balance as a deemed distribution. Her Form 1099-R reports \$12,000 in boxes 1 and 2a, with codes L and 1 in box 7, but the draft return omits it. What amount must Kara include in gross income, and what is her 10% additional tax, respectively?

- \$0; \$0
  > This is the draft's treatment. A deemed distribution is taxable even though no cash changes hands.
- \$12,000; \$0
  > This includes the right amount but misses the additional tax. A deemed distribution is treated as a distribution for the 10% additional tax, and Kara is 45 with no exception.
- [o] \$12,000; \$1,200
  > The \$12,000 unpaid balance is a deemed distribution, taxable and subject to the 10% additional tax because Kara is under 59½ and no exception applies.
- \$20,000; \$2,000
  > This uses the original loan amount. Only the \$12,000 balance that was unpaid when the cure period ended is a deemed distribution.

When Kara missed her payments and did not catch up by the end of the cure period, the \$12,000 unpaid balance became a deemed distribution. It is included in gross income, and because she is 45 and code 1 shows no known exception, it bears a 10% additional tax of \$1,200. A deemed distribution cannot be rolled over, so nothing she deposits in an IRA changes the result.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00606">

When Dan, age 50, leaves his job at Kodiak Corp. in March 2026, the 401(k) plan offsets his unpaid \$15,000 loan against his \$60,000 balance and pays the other \$45,000 directly to his IRA. By when must Dan deposit \$15,000 of his own savings in his IRA to avoid tax on the offset?

- Within 60 days after the plan offsets the unpaid loan
  > Sixty days is the deadline for most rollovers. A qualified plan loan offset may be rolled over until the due date of the return, including extensions.
- By December 31, 2026, the end of the year of the offset
  > No rollover deadline is tied to the end of the calendar year. The time to roll over a loan offset runs to the due date of the return for the year of the offset.
- Within five years after the date the loan was first made
  > Five years is the usual limit on a plan loan's term, not a rollover deadline. Once the loan is offset, the rollover deadline is set by the return's due date.
- [o] By the due date of his 2026 return, including extensions
  > The plan offset the loan because Dan left his job, so it is a qualified plan loan offset, which may be rolled over until the due date of his 2026 return, including extensions.

A loan offset is an actual distribution, so it can be rolled over, and an offset triggered by leaving the job or the end of the plan is a qualified plan loan offset. Dan has until the due date of his 2026 return, including extensions, to deposit \$15,000 of other money in his IRA: April 15, 2027, or October 15, 2027, if he extends. Whatever he does not roll over is taxable in 2026 and, because he is 50 and left his job before the year he turns 55, also bears the 10% additional tax. The \$45,000 direct rollover is not taxable.

```drawing
id: FIG-REG-01314
# Dan has far longer than 60 days
text: A timeline. March 2026: Dan leaves, and the loan is offset. 60 days: For most rollovers. April 15, 2027: His return is due. October 15, 2027: If he extends. A period: Time to deposit $15,000. A period: With an extension.
timeline 0..20 pad=40
- 1 w=300 March 2026 ;; Dan leaves, and the loan is offset
- 3 ^ w=300 60 days ;; For most rollovers
- 13.5 w=300 April 15, 2027 ;; His return is due
- 19.5 w=300 October 15, 2027 ;; If he extends
- span green 1..13.5 Time to deposit $15,000
- span gray 13.5..19.5 With an extension
```

</MultipleChoice>

#### Medicare Premiums and Tax Withheld From Benefits {/* #medicare-premiums-and-tax-withheld-from-benefits */}

<Picture name="hospital" />

Form SSA-1099 reports Social Security benefits before anything is withheld from them. Box 3 is the total paid during the year, including the Medicare premiums deducted from the monthly payments and any federal income tax withheld at the retiree's request, which box 6 also shows. Box 4 subtracts benefits the retiree repaid, and box 5, the net benefits, is the amount that enters the taxable benefits computation.

A draft built from the retiree's bank deposits goes wrong in three places. It understates the benefits, and with them provisional income and the taxable part. It leaves out the Medicare premiums, which are medical insurance premiums: a retiree who itemizes adds them to medical expenses on Schedule A, subject to the 7.5%-of-AGI floor. And it leaves out the tax withheld, which is a payment credited against the year's tax, just like withholding from wages.

> **Example:** Sol's monthly benefit is \$2,000, so his Form SSA-1099 shows \$24,000 in boxes 3 and 5. Social Security deducted \$200 a month for Medicare premiums, so his bank received only \$21,600. The return uses \$24,000 in the taxable benefits computation, and the \$2,400 of premiums is a medical expense.

<MultipleChoice id="MCQ-REG-00607">

Edna, age 68 and single, had \$21,000 of Social Security benefits deposited in her bank in 2026, the amount the draft return uses as her benefits. Her Form SSA-1099 shows \$4,200 of Medicare premiums deducted and, in box 6, \$1,800 of federal income tax withheld. She repaid no benefits and has \$30,000 of taxable pension income. What amount of net benefits should the return use in figuring the taxable part of Edna's Social Security?

- \$21,000
  > This is the draft's figure, the amount deposited in her bank. The premiums and the tax withheld were paid out of her benefits, so they are part of the benefits.
- \$22,800
  > This adds back the tax withheld but not the Medicare premiums. Premiums deducted from the monthly payments are part of the benefits paid.
- \$25,200
  > This adds back the Medicare premiums but not the tax withheld. Tax withheld from benefits is part of what was paid to her, just as with wages.
- [o] \$27,000
  > Box 3 includes both amounts withheld: \$21,000 + \$4,200 + \$1,800. With no repayments, box 5 is the same \$27,000.

Box 3 of Form SSA-1099 is the total paid before anything was withheld: the \$21,000 deposited, the \$4,200 of Medicare premiums, and the \$1,800 of federal income tax, or \$27,000. Edna repaid nothing, so box 5 is also \$27,000, and that is the amount that enters provisional income with her \$30,000 of pension income. The \$4,200 of premiums is a medical expense if she itemizes, and the \$1,800 is a payment credited against her 2026 tax.

```drawing
id: FIG-REG-01315
# Edna's benefits are more than her bank shows
text: A bar. Box 5 of her form: $27,000: $21,000 (reached her bank), $4,200 (Medicare) and $1,800 (tax).
stack max=27000 Box 5 of her form: $27,000
- gray 21000 $21,000 ;; Reached her bank
- green 4200 $4,200 ;; Medicare
- green 1800 $1,800 ;; Tax
```

</MultipleChoice>

### Nondeductible IRA Contributions and Form 8606 {/* #nondeductible-ira-contributions-and-form-8606 */}

A taxpayer who makes nondeductible contributions to a traditional IRA has **basis**, tracked from year to year on Form 8606. Basis does not come out first. Every distribution from a traditional IRA is partly a tax-free return of basis and partly taxable, in the ratio of total basis to the combined value of **all** of the taxpayer's traditional, SEP, and SIMPLE IRAs, wherever they are held:

$$
\text{Nontaxable part} = \text{Distribution} \times \frac{\text{Total basis}}{\text{Year-end value of all IRAs} + \text{Distributions during the year}}
$$

The year's distributions (and any conversions to a Roth IRA) are added back because they left the accounts before year-end. Two review errors are common: copying a box 2a amount that the payer left undetermined or showed as the whole distribution, and computing the ratio with only the account that paid the distribution. Roth IRAs follow a different rule: contributions come out first, tax free.

<MultipleChoice id="MCQ-REG-00608">

Tess, age 62, has \$15,000 of basis from nondeductible contributions to her traditional IRA at Kodiak Bank. In 2026 she withdraws \$20,000 from that IRA. At December 31, 2026, the Kodiak Bank IRA is worth \$30,000, and a rollover IRA she holds at Sun Bear Securities, funded entirely with pretax 401(k) money, is worth \$100,000. She made no other distributions or conversions. The draft return reports the full \$20,000 as taxable. What is the taxable amount of Tess's distribution?

- \$5,000
  > This recovers all of the basis first. That ordering applies to Roth IRAs; a traditional IRA distribution carries basis only in proportion to the value of all of the taxpayer's IRAs.
- \$14,000
  > This uses only the Kodiak Bank IRA in the ratio (\$15,000 ÷ \$50,000). All of Tess's traditional IRAs, including the rollover IRA, are treated as one account.
- \$17,692
  > This divides the basis by the year-end value alone (\$15,000 ÷ \$130,000). The \$20,000 distributed during the year is added back to the denominator.
- [o] \$18,000
  > The nontaxable part is \$20,000 × \$15,000 ÷ \$150,000 = \$2,000, so \$18,000 of the distribution is taxable.

All of Tess's traditional IRAs are combined: \$30,000 + \$100,000 at year-end, plus the \$20,000 distributed, is \$150,000. Her \$15,000 of basis is 10% of that, so 10% of the distribution, \$2,000, is a tax-free return of basis, and \$18,000 is taxable. She is over 59½, so no additional tax applies, and Form 8606 carries her remaining \$13,000 of basis to 2027.

```drawing
id: FIG-REG-01316
# The withdrawal is 10% basis, like all her IRAs together
text: Bars to compare. All her IRAs and the withdrawal: $150,000: $15,000 (basis) and $135,000 (never taxed yet). What she withdrew: $20,000: $2,000 (basis) and $18,000 (income).
stack max=150000 All her IRAs and the withdrawal: $150,000
- green 15000 $15,000 ;; Basis
- gray 135000 $135,000 ;; Never taxed yet
stack max=20000 What she withdrew: $20,000
- green 2000 $2,000 ;; Basis
- gray 18000 __$18,000__ ;; Income
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00609">

Rae, age 45, opened a Roth IRA in 2015 and has made \$20,000 of regular contributions to it. She has made no conversions and taken no earlier distributions. In 2026, when the account is worth \$32,000, she withdraws \$26,000 to buy a boat. She is not disabled. The draft return reports the whole \$26,000 as taxable. What is the taxable amount of Rae's distribution?

- [o] \$6,000
  > Roth IRA contributions come out first, tax free. The first \$20,000 is a return of Rae's contributions, and only the other \$6,000, from earnings, is taxable.
- \$9,750
  > This applies the pro rata rule for traditional IRAs, taxing 37.5% of the withdrawal. A Roth IRA distribution recovers all contributions first.
- \$12,000
  > This takes all of the account's earnings out first. For a Roth IRA, contributions come out first, and earnings only after them.
- \$26,000
  > This is the draft's figure. A Roth IRA distribution that is not qualified is taxable only to the extent it exceeds the owner's contributions.

Rae is under 59½ and not disabled, so the distribution is not qualified, and the ordering rules matter. Unlike a traditional IRA, a Roth IRA returns contributions first: the first \$20,000 is tax free, and the remaining \$6,000 comes from earnings and is taxable. Because she is under 59½, the \$6,000 also bears the 10% additional tax of \$600. Form 8606 shows the computation.

```drawing
id: FIG-REG-01317
# A Roth IRA gives back contributions first
text: Bars to compare. In the account: $32,000: $20,000 (what Rae put in) and $12,000 (earnings). What she takes out: $26,000: $20,000 (tax free) and $6,000 (income, plus 10%).
stack max=32000 In the account: $32,000
- gray 20000 $20,000 ;; What Rae put in
- green 12000 $12,000 ;; Earnings
stack max=32000 What she takes out: $26,000
- gray 20000 $20,000 ;; Tax free
- green 6000 __$6,000__ ;; Income, plus 10%
```

</MultipleChoice>

#### Roth Conversions {/* #roth-conversions */}

<Picture name="piggybank" />

A **Roth conversion** moves money from a traditional IRA to a Roth IRA. It is taxed like a distribution from the traditional IRA: the converted amount is taxable except for its share of basis, figured with the same pro rata ratio as above, in which the conversion is added to the year-end value of all of the taxpayer's traditional, SEP, and SIMPLE IRAs. Two things set it apart from an ordinary early distribution. The 10% additional tax does not apply to a conversion, whatever the owner's age, and Form 1099-R shows code 2 for an owner under 59½ to say so. And a conversion is final: since 2018, it can no longer be recharacterized back to a traditional IRA.

The pro rata ratio is what trips up a "backdoor" Roth, in which a taxpayer whose income is too high for a Roth contribution makes a nondeductible contribution to a traditional IRA and then converts it. If the taxpayer has no other traditional IRA money, the conversion is mostly basis and nearly tax free. If he or she also has a pretax rollover IRA, most of the conversion is taxable, because the basis is spread over every IRA.

> **Example:** Kim, age 45, has no IRAs until she makes a \$7,500 nondeductible contribution to a traditional IRA. By the time she converts it, the account has grown to \$7,600, and she converts all of it. Her ratio is \$7,500 of basis to \$7,600, so \$7,500 of the conversion is tax free and only the \$100 of earnings is taxable, with no additional tax.

<MultipleChoice id="MCQ-REG-00610">

In 2026, Jon, age 40, made a \$7,500 nondeductible contribution to a new traditional IRA and converted that IRA's \$7,500 balance to a Roth IRA a week later. He also has a rollover IRA, funded entirely with pretax 401(k) money, worth \$142,500 at December 31, 2026. He made no other contributions, distributions, or conversions. His Form 1099-R reports the \$7,500 conversion with code 2. What are the taxable amount of the conversion and Jon's additional tax on it, respectively?

- \$0; \$0
  > This treats the conversion as all basis, as it would be if Jon had no other IRA. The basis is spread over all of his traditional IRAs, including the pretax rollover IRA.
- [o] \$7,125; \$0
  > Basis is 5% of all of Jon's IRA money (\$7,500 ÷ \$150,000), so \$375 of the conversion is tax free and \$7,125 is taxable. No additional tax applies to a conversion.
- \$7,125; \$713
  > This applies the 10% additional tax. A conversion to a Roth IRA is not subject to the additional tax, even before 59½.
- \$7,500; \$0
  > This ignores Jon's basis. His nondeductible contribution gives him \$7,500 of basis, and part of it is allocated to the conversion.

Jon's \$7,500 of basis is spread over all of his traditional IRAs: the year-end value, \$142,500, plus the \$7,500 converted, or \$150,000. Basis is 5% of that, so \$375 of the conversion is a tax-free return of basis, and \$7,125 is taxable. Code 2 on the Form 1099-R reflects that the 10% additional tax does not apply to a conversion. The remaining \$7,125 of basis stays with his rollover IRA and carries forward on Form 8606.

```drawing
id: FIG-REG-01318
# The old rollover IRA spoils a tax-free conversion
text: A table. His basis, The new IRA alone: $7,500; All of his IRAs: $7,500. Total in the IRAs, The new IRA alone: 7,500; All of his IRAs: 150,000. Share that is basis, The new IRA alone: 100%; All of his IRAs: 5%. Taxable, The new IRA alone: $0; All of his IRAs: $7,125. The law looks at all of them together.
table Jon's conversion | The new IRA alone | All of his IRAs
- His basis | $7,500 | $7,500
- Total in the IRAs | 7,500 | 150,000
- Share that is basis | 100% | 5%
- (total) Taxable | $0 | __$7,125__
small The law looks at all of them together.
[phone]
table Conversion | New IRA | All IRAs
- His basis | $7,500 | $7,500
- Total in them | 7,500 | 150,000
- Basis share | 100% | 5%
- (total) Taxable | $0 | __$7,125__
small The law looks at all of them together.
```

</MultipleChoice>

### Wages on Form W-2 {/* #wages-on-form-w-2 */}

<Picture name="ferelith" />

Line 1a takes box 1 of each Form W-2, and box 1 is already net of the pay that is excluded from income tax: elective deferrals to a 401(k) or 403(b) plan (box 12, code D or E), employer HSA contributions (code W), and pretax health premiums. Boxes 3 and 5, Social Security and Medicare wages, are often higher, because elective deferrals are still subject to payroll taxes. The other box 12 codes need the same care. Code C, the taxable cost of group-term life coverage over \$50,000, is already included in box 1. Code DD, the cost of employer-sponsored health coverage, is reported for information only and is never taxable. A draft that uses box 5, or adds box 12 amounts to box 1, overstates wages.

Suppose that a Form W-2 shows \$90,000 in box 1, \$100,000 in box 5, and \$10,000 in box 12 with code D. The deferral is the whole difference between the two boxes, and line 1a takes the \$90,000.

```drawing
id: FIG-REG-00194
# Box 1 leaves out the 401(k) deferral
text: A bar of the $100,000 of Medicare wages in box 5, in two parts. The first $90,000 is box 1, which goes on line 1a. The other $10,000 was deferred into a 401(k), so income tax does not apply to it yet.
slide: reg/10.6/wages/2
stack max=100000 Box 5, Medicare wages: $100,000
- green 90000 $90,000 ;; Box 1, for line 1a
- (hatch) 10000 $10,000 ;; 401(k)
```

<MultipleChoice id="MCQ-REG-00611">

Quinn's 2026 Form W-2 from Bear Co. shows the following:

| Box | Amount |
|---|---:|
| Box 1, wages, tips, other compensation | \$84,000 |
| Box 3, Social Security wages | 100,000 |
| Box 5, Medicare wages and tips | 100,000 |
| Box 12, code C, cost of group-term life insurance over \$50,000 | 300 |
| Box 12, code D, elective deferrals to a 401(k) plan | 16,000 |
| Box 12, code DD, cost of employer-sponsored health coverage | 9,000 |

The draft return reports \$100,300 of wages on line 1a. What amount should Quinn report on line 1a?

- [o] \$84,000
  > Line 1a is box 1. The 401(k) deferrals are already excluded from it, and the group-term life insurance cost is already included.
- \$84,300
  > This adds the code C amount to box 1. The taxable cost of group-term life coverage over \$50,000 is already part of box 1.
- \$93,000
  > This adds the code DD amount. The cost of employer-sponsored health coverage is reported for information only and is not income.
- \$100,000
  > This uses Medicare wages from box 5, which include the \$16,000 of 401(k) deferrals. Elective deferrals are excluded from income tax wages but not from payroll taxes.

Box 1 shows the wages subject to income tax, and it already reflects the exclusions and inclusions the employer handles: the \$16,000 of 401(k) deferrals is out, and the \$300 of group-term life coverage is in. The draft's \$100,300 is box 5 plus code C, which taxes the deferrals and counts the life insurance twice. Line 1a should be \$84,000, a \$16,300 decrease.

</MultipleChoice>

#### Roth Deferrals and Excess Deferrals {/* #roth-deferrals-and-excess-deferrals */}

Not every deferral is excluded from box 1. Designated Roth contributions to a 401(k) or 403(b) plan, reported in box 12 with code AA or BB, come out of after-tax pay, so they stay in box 1. A draft that subtracts them, as if they were traditional deferrals under code D or E, understates wages.

The limit on elective deferrals (\$24,500 for 2026, more for catch-up contributions at age 50 or older) applies to the employee, not to each employer, and traditional and Roth deferrals share it. Each employer checks only its own plan, so an employee who changes jobs during the year can defer too much without any Form W-2 showing an error. The reviewer adds up the deferrals on all of the Forms W-2, and any excess of traditional deferrals over the limit is added to wages for the year of the deferral. If the plan pays the excess back, with its earnings, by April 15 of the next year, the excess is not taxed again, and the earnings are taxed when paid out. If it is left in the plan, the excess is taxed a second time when it is eventually distributed.

> **Example:** Dee, age 40, works for Bear Co. from January through June 2026 and for Panda Industries from July through December. Her Forms W-2 show traditional 401(k) deferrals (code D) of \$15,000 and \$13,000, or \$28,000 in all. Her limit is \$24,500, so the \$3,500 excess is added to her 2026 wages. She has the Panda plan return the \$3,500 and its earnings by April 15, 2027, so the excess is not taxed again.

<MultipleChoice id="MCQ-REG-00612">

Cal's 2026 Form W-2 from Polar Inc. shows the following:

| Box | Amount |
|---|---:|
| Box 1, wages, tips, other compensation | \$94,000 |
| Box 3, Social Security wages | 100,000 |
| Box 5, Medicare wages and tips | 100,000 |
| Box 12, code D, traditional 401(k) deferrals | 6,000 |
| Box 12, code AA, Roth 401(k) deferrals | 10,000 |

Cal worked only for Polar Inc. during 2026. The draft return reports \$84,000 of wages on line 1a. What amount should Cal report on line 1a?

- \$84,000
  > This is the draft's figure, which subtracts the Roth deferrals from box 1. Roth deferrals come out of after-tax pay, so they are already included in box 1 and stay in wages.
- \$88,000
  > This subtracts the traditional deferrals from box 1 again. Box 1 already excludes the \$6,000 reported with code D.
- [o] \$94,000
  > Line 1a is box 1, which already excludes the \$6,000 of traditional deferrals and includes the \$10,000 of Roth deferrals.
- \$100,000
  > This uses Medicare wages from box 5, which include the traditional deferrals. They are subject to payroll taxes but excluded from income tax wages.

Box 1 already treats both kinds of deferral correctly: the \$6,000 of traditional deferrals is excluded, and the \$10,000 of Roth deferrals is included, because Roth contributions come from after-tax pay. Line 1a is box 1, \$94,000. Boxes 3 and 5 show \$100,000 because both kinds of deferral are subject to payroll taxes. The draft understated wages by the \$10,000 of Roth deferrals, and Cal's \$16,000 of total deferrals is within the 2026 limit.

```drawing
id: FIG-REG-01319
# Only the traditional deferral stays out of box 1
text: A bar. Box 5, Medicare wages: $100,000: $84,000 (not deferred), $10,000 (Roth) and $6,000. Box 1 is the first two parts, $94,000. The dotted part is the traditional deferral.
stack max=100000 Box 5, Medicare wages: $100,000
- gray 84000 $84,000 ;; Not deferred
- green 10000 $10,000 ;; Roth
- (hatch) 6000 $6,000
small Box 1 is the first two parts, $94,000. The dotted part is the traditional deferral.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00613">

In 2026, Eli, age 38, worked for Grizzly Inc. and then for Polar Co. His Forms W-2 show box 1 wages of \$50,000 and \$70,000 and traditional 401(k) deferrals of \$10,000 and \$17,000, respectively. The 2026 limit on elective deferrals is \$24,500, and neither plan returns any excess by April 15, 2027. The draft return reports \$120,000 of wages. What amount of wages should Eli report for 2026?

- \$120,000
  > This is the draft's figure, the total of box 1. Each employer applied the limit only to its own plan, so neither box 1 reflects the excess of Eli's combined deferrals over the limit.
- [o] \$122,500
  > Eli's deferrals total \$27,000, which exceeds the \$24,500 limit by \$2,500. The excess is added to his wages for 2026.
- \$137,000
  > This treats all of the Polar Co. deferrals as excess. Only the amount by which the combined deferrals exceed the \$24,500 limit, \$2,500, is taxable.
- \$147,000
  > This adds back all of the deferrals. Deferrals within the \$24,500 limit stay excluded from income.

The limit on elective deferrals applies to Eli, not to each plan. His deferrals total \$10,000 + \$17,000 = \$27,000, which is \$2,500 over the \$24,500 limit, so wages are \$50,000 + \$70,000 + \$2,500 = \$122,500. Because the excess is not returned to him by April 15, 2027, it stays in the plan and will be taxed again when it is distributed.

```drawing
id: FIG-REG-01320
# Each plan is under the limit, and Eli is over it
text: A bar. His deferrals: $27,000: $10,000 (Grizzly's plan), $14,500 (Polar's plan), $2,500 and $24,500. Polar's plan took in $17,000. The part over the limit is added to his wages.
stack max=27000 His deferrals: $27,000
- gray 10000 $10,000 ;; Grizzly's plan
- dark 14500 $14,500 ;; Polar's plan
- green 2500 __$2,500__
- (mark) 24500 $24,500
small Polar's plan took in $17,000. The part over the limit is added to his wages.
```

</MultipleChoice>

### Dividends on Form 1099-DIV {/* #dividends-on-form-1099-div */}

Each box of Form 1099-DIV has its own place. Box 1a, total ordinary dividends, goes on line 3b, and box 1b, the qualified part of box 1a, on line 3a; box 1b is part of box 1a, never an addition to it. Box 2a, capital gain distributions from a mutual fund, is long-term capital gain. Box 3, nondividend distributions, is a return of capital: it is not income, but it reduces the basis of the shares, and any amount beyond basis is capital gain. Box 5, section 199A dividends from real estate investment trusts, is part of box 1a and qualifies for the QBI deduction. Box 12, exempt-interest dividends from a municipal bond fund, goes on line 2a with other tax-exempt interest.

<MultipleChoice id="MCQ-REG-00614">

Pia's 2026 Form 1099-DIV from Sun Bear Securities shows the following:

| Box | Amount |
|---|---:|
| 1a, total ordinary dividends | \$5,000 |
| 1b, qualified dividends | 3,500 |
| 2a, total capital gain distributions | 1,200 |
| 3, nondividend distributions | 800 |
| 12, exempt-interest dividends | 600 |

Pia's basis in the shares is more than \$10,000. The draft return reports \$8,500 of ordinary dividends on line 3b. What total amount from this form should be included in Pia's gross income?

- [o] \$6,200
  > Gross income includes the \$5,000 of ordinary dividends in box 1a, which already contains the \$3,500 of qualified dividends, and the \$1,200 of capital gain distributions.
- \$6,800
  > This adds the exempt-interest dividends. They are tax-exempt interest passed through by a municipal bond fund, reported on line 2a but excluded from gross income.
- \$7,000
  > This adds the nondividend distribution. It is a return of capital that reduces Pia's basis, and it is not income while her basis exceeds it.
- \$9,700
  > This adds box 1b to box 1a, as the draft did. Qualified dividends are part of total ordinary dividends, so adding them counts \$3,500 twice.

Box 1a, \$5,000, goes on line 3b, with the \$3,500 from box 1b on line 3a to show how much of it is taxed at capital gain rates. Box 2a adds \$1,200 of long-term capital gain. The \$800 in box 3 reduces Pia's basis instead of being taxed, and the \$600 in box 12 is reported on line 2a but excluded. Gross income from the form is \$5,000 + \$1,200 = \$6,200.

```drawing
id: FIG-REG-01321
# What each box adds to Pia's income
text: Bars to compare. Counts: $6,200: $3,500 (box 1b, already in 1a), $1,500 (rest of box 1a) and $1,200 (box 2a). Does not count: $1,400: $800 (box 3) and $600 (box 12).
stack max=6200 Counts: $6,200
- dark 3500 $3,500 ;; Box 1b, already in 1a
- dark 1500 $1,500 ;; Rest of box 1a
- green 1200 $1,200 ;; Box 2a
stack max=6200 Does not count: $1,400
- (hatch) 800 $800 ;; Box 3
- (hatch) 600 $600 ;; Box 12
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00615">

Ned's 2026 Form 1099-DIV from Sun Bear Securities reports \$2,000 of total ordinary dividends in box 1a, of which \$1,500 is qualified dividends in box 1b, and a \$3,000 nondividend distribution in box 3. Before the distribution, Ned's basis in the shares, which he has held for six years, was \$1,800. The draft return reports \$5,000 of ordinary dividends. What total amount from this form should be included in Ned's gross income?

- \$2,000
  > This treats the whole nondividend distribution as a return of capital. It reduces basis only to zero, and the \$1,200 beyond Ned's basis is capital gain.
- [o] \$3,200
  > Ned includes the \$2,000 of ordinary dividends and the \$1,200 of the nondividend distribution that exceeds his \$1,800 basis.
- \$4,700
  > This adds box 1b to box 1a. Qualified dividends are part of total ordinary dividends, so adding them counts \$1,500 twice.
- \$5,000
  > This is the draft's figure, which taxes the nondividend distribution as a dividend. It is a return of capital up to Ned's basis.

Box 1a, \$2,000, goes on line 3b, with the \$1,500 from box 1b on line 3a. The \$3,000 in box 3 is a return of capital: the first \$1,800 reduces Ned's basis to zero, and the other \$1,200 is long-term capital gain, because he has held the shares for more than a year. Gross income from the form is \$2,000 + \$1,200 = \$3,200, and Ned's basis in the shares is now zero.

```drawing
id: FIG-REG-01322
# Once the basis is gone, the rest is gain
text: Bars to compare. The nondividend distribution: $3,000: $1,800 (uses up his basis) and $1,200 (long-term gain). The ordinary dividends: $2,000: $2,000 (income).
stack max=3000 The nondividend distribution: $3,000
- gray 1800 $1,800 ;; Uses up his basis
- green 1200 __$1,200__ ;; Long-term gain
stack max=3000 The ordinary dividends: $2,000
- green 2000 $2,000 ;; Income
```

</MultipleChoice>

### Sales Reported on Form 1099-B {/* #sales-reported-on-form-1099-b */}

Form 1099-B reports the proceeds of each sale and, for a covered security (generally stock acquired in 2011 or later), the basis as well. Basis is where reviews find errors. For a noncovered security the broker may leave the basis blank, and a draft that treats the blank as zero taxes the whole proceeds. A broker also may not know the basis rules that apply to the taxpayer: inherited shares take their fair market value at the date of death and are always long-term, and gifted shares generally take the donor's basis and holding period. The taxpayer reports each sale on Form 8949 with the correct basis and, when the broker reported a wrong basis to the IRS, an adjustment (code B) that explains the difference.

<MultipleChoice id="MCQ-REG-00616">

Lena inherited Polar Co. stock from her uncle, who had bought it in 2009 for \$12,000 and died on March 3, 2026, when it was worth \$40,000. She sold the stock on August 20, 2026, for \$43,000. The broker's Form 1099-B leaves the basis of the noncovered shares blank, and the draft return reports a \$43,000 short-term capital gain. What gain should Lena report, and what is its holding period, respectively?

- [o] \$3,000; long-term
  > Inherited shares take a basis equal to their \$40,000 value at death, and inherited property is long-term whatever the actual holding period.
- \$3,000; short-term
  > This uses the right basis but measures Lena's holding period from her uncle's death. Property acquired from a decedent is treated as held more than one year.
- \$31,000; long-term
  > This uses the uncle's \$12,000 cost. Inherited property takes a basis equal to its fair market value at the date of death, not the decedent's basis.
- \$43,000; short-term
  > This is the draft's figure, which treats the blank basis as zero. A noncovered security still has a basis, and the taxpayer must supply it.

Lena's basis is the \$40,000 fair market value at her uncle's death, so her gain is \$43,000 - \$40,000 = \$3,000. The gain is long-term automatically, even though she held the shares for less than six months. Because the broker did not report a basis, Lena reports the sale on Form 8949 as a long-term sale with basis not reported to the IRS (box E), entering the \$40,000 basis herself. The correction cuts the draft's gain by \$40,000 and changes its character.

```drawing
id: FIG-REG-01323
# The uncle's gain is never taxed
text: A bar. The price of the stock: $43,000: $12,000 (what he paid), $28,000 (rise in his lifetime) and $3,000 (gain). The first two parts make Lena's basis, $40,000. The last is her gain.
stack max=43000 The price of the stock: $43,000
- gray 12000 $12,000 ;; What he paid
- dark 28000 $28,000 ;; Rise in his lifetime
- green 3000 __$3,000__ ;; Gain
small The first two parts make Lena's basis, $40,000. The last is her gain.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00617">

In June 2026, Bea's mother gave her Grizzly Inc. stock worth \$14,000 that the mother had bought in 2009 for \$10,000. No gift tax was paid. Bea sold the stock in August 2026 for \$16,000. The broker's Form 1099-B leaves the basis of the noncovered shares blank, and the draft return reports a \$16,000 short-term gain. What gain should Bea report, and what is its holding period, respectively?

- \$2,000; long-term
  > This uses the \$14,000 value at the date of the gift as basis, which is the rule for inherited property. A gift recipient generally takes the donor's basis.
- \$6,000; short-term
  > This uses the right basis but measures the holding period from the gift. When Bea takes her mother's basis, her mother's holding period tacks on.
- [o] \$6,000; long-term
  > Bea takes her mother's \$10,000 basis and her mother's holding period, which began in 2009.
- \$16,000; short-term
  > This is the draft's figure, which treats the blank basis as zero. A noncovered security still has a basis, and the taxpayer must supply it.

Gifted shares generally take the donor's basis and holding period. The shares were worth more than the mother's basis at the date of the gift, so no special loss rule applies: Bea's basis is \$10,000, her gain is \$16,000 - \$10,000 = \$6,000, and it is long-term because the holding period runs from 2009. She reports the sale on Form 8949 as a long-term sale with basis not reported to the IRS, entering the \$10,000 basis herself. The correction cuts the draft's gain by \$10,000 and changes its character.

```drawing
id: FIG-REG-01324
# Bea is taxed on her mother's gain too
text: A bar. The price of the stock: $16,000: $10,000 (her mother's basis), $4,000 (rise before the gift) and $2,000 (after it).
stack max=16000 The price of the stock: $16,000
- gray 10000 $10,000 ;; Her mother's basis
- green 4000 $4,000 ;; Rise before the gift
- green 2000 $2,000 ;; After it
```

</MultipleChoice>

#### Shares From Employee Stock Options {/* #shares-from-employee-stock-options */}

<Picture name="option-shares" />

When an employee exercises a nonqualified stock option, the bargain element (the stock's value at exercise minus the price paid) is compensation. The employer includes it in box 1 of Form W-2 and also reports it in box 12 with code V. The employee's basis in the shares is the price paid plus that income, which equals the shares' value at exercise, and the holding period starts the day after the exercise, not at the grant.

The broker's Form 1099-B does not reflect this. For shares from options granted since 2014, brokers report only the price the employee paid as basis, even though the shares are covered securities. A draft that copies the broker's basis taxes the bargain element twice, once as wages and again as capital gain. The taxpayer reports the sale on Form 8949 with the basis the broker reported, code B, and an adjustment that reduces the gain by the compensation already taxed.

> **Example:** In 2026, Lou exercises an option to buy 500 shares of Grizzly Inc. at \$20 a share when the stock is worth \$50. His Form W-2 includes the \$15,000 bargain element in box 1 and in box 12 with code V. His basis is \$25,000: the \$10,000 he paid plus \$15,000 of income. If he sells the shares four months later for \$27,000, his gain is \$2,000, short-term, even though the Form 1099-B shows a basis of \$10,000.

```drawing
id: FIG-REG-00195
# Only the last $2,000 is new income
text: A bar of the $27,000 that Lou gets for the shares, in three parts. He paid $10,000, the only basis that the broker reports. Another $15,000 was already taxed as pay. The last $2,000 is his gain.
slide: reg/10.6/gain/3
stack max=27000 Sale price: $27,000
- gray 10000 $10,000 ;; He paid
- dark 15000 $15,000 ;; Already taxed as pay
- green 2000 $2,000 ;; Gain
```

<MultipleChoice id="MCQ-REG-00618">

In January 2026, Mia exercised an option granted by Polar Co. in 2023, buying 1,000 shares at \$10 a share when they were worth \$25 a share. Her Form W-2 includes \$15,000 in box 1, shown with code V in box 12. In September 2026, she sold the shares for \$28,000. The broker's Form 1099-B reports a \$10,000 basis, and the draft return reports an \$18,000 gain. What gain should Mia report, and what is its holding period, respectively?

- \$3,000; long-term
  > This measures the holding period from the 2023 grant. The holding period of shares bought with an option starts when the option is exercised.
- [o] \$3,000; short-term
  > Mia's basis is the \$10,000 she paid plus the \$15,000 taxed as wages, so her gain is \$3,000, and she held the shares only from January to September.
- \$13,000; short-term
  > This uses only the \$15,000 of compensation as basis. Basis is the \$10,000 Mia paid plus the \$15,000 taxed as wages.
- \$18,000; short-term
  > This is the draft's figure, which uses the broker's basis. The \$15,000 bargain element was already taxed as wages, so it is part of Mia's basis.

The \$15,000 bargain element was taxed as wages when Mia exercised the option, so it becomes part of her basis: \$10,000 paid + \$15,000 = \$25,000, the shares' value at exercise. Her gain is \$28,000 - \$25,000 = \$3,000, short-term because she held the shares from January to September 2026. She reports the sale on Form 8949 with the \$10,000 basis the broker reported, code B, and a \$15,000 adjustment that reduces the gain. The draft taxed the bargain element twice.

</MultipleChoice>

#### Reinvested Dividends {/* #reinvested-dividends */}

<Picture name="coins" />

Many investors have a mutual fund reinvest their dividends and capital gain distributions in more shares. Each reinvestment is a purchase. The distribution is taxed in the year it is paid, as Form 1099-DIV reports, and the shares it buys take a basis equal to the amount reinvested and a holding period that starts on the reinvestment date. So when the investor sells, basis is the original investment plus every distribution that was reinvested. Distributions taken in cash are taxed the same way but buy nothing, so they add nothing to basis.

Mutual fund shares bought before 2012 are generally noncovered securities, so the Form 1099-B may show no basis, and the client's own records often show only the first check. A draft that uses that figure taxes every reinvested distribution a second time, once when it was paid and again as part of the gain. And when the whole position is sold, any shares bought with distributions reinvested within the year before the sale are short-term.

> **Example:** In 2008, Wynn invested \$20,000 in the Polar Growth Fund, and over the years he reinvested \$9,000 of distributions, all taxed when paid and none in the year before the sale. In 2026 he sells all of his shares for \$41,000. His basis is \$29,000, so his long-term gain is \$12,000, not the \$21,000 a draft using his original investment would report.

<MultipleChoice id="MCQ-REG-00619">

In 2010, Hank invested \$30,000 in the Kodiak Value Fund. Until 2020, he reinvested all \$14,000 of its distributions, \$9,000 of dividends and \$5,000 of capital gain distributions. Since then, he has taken \$6,000 of distributions in cash. All were taxed when paid. In November 2026, Hank sells all his shares for \$62,000. Form 1099-B shows no basis, and the draft return reports a \$32,000 long-term gain. What long-term capital gain should Hank report?

- \$12,000
  > This adds the \$6,000 of cash distributions to basis too. A distribution taken in cash buys no shares, so it adds nothing to basis.
- [o] \$18,000
  > Hank's basis is his \$30,000 investment plus the \$14,000 of distributions he reinvested, so his gain is \$62,000 - \$44,000.
- \$23,000
  > This adds only the reinvested dividends to basis. Reinvested capital gain distributions also bought shares, so they are part of basis too.
- \$32,000
  > This is the draft's figure, which uses only the original investment as basis. It taxes the \$14,000 of reinvested distributions a second time.

Each reinvested distribution was taxed when paid and bought shares with a basis equal to the amount reinvested, so Hank's basis is \$30,000 + \$14,000 = \$44,000. The \$6,000 taken in cash was also taxed, but it bought nothing, so it does not affect basis. His gain is \$62,000 - \$44,000 = \$18,000, all long-term, because his last reinvestment was years before the sale. He reports the sale on Form 8949 as long-term with basis not reported to the IRS, entering the \$44,000 basis himself.

```drawing
id: FIG-REG-01325
# The reinvested money was already taxed
text: A bar. The price of the shares: $62,000: $30,000 (what Hank invested), $14,000 (reinvested) and $18,000 (gain). The $6,000 that he took in cash bought no shares, so it is not in the bar.
stack max=62000 The price of the shares: $62,000
- gray 30000 $30,000 ;; What Hank invested
- dark 14000 $14,000 ;; Reinvested
- green 18000 __$18,000__ ;; Gain
small The $6,000 that he took in cash bought no shares, so it is not in the bar.
```

</MultipleChoice>

#### Home Sales on Form 1099-S {/* #home-sales-on-form-1099-s */}

The closing agent reports the sale of a home on Form 1099-S, which shows the gross proceeds and little else, so the reviewer works out the gain from the closing statement and the taxpayer's records. The amount realized is the gross proceeds less selling expenses, such as the broker's commission and the seller's closing costs. The adjusted basis is the purchase price plus the buyer's closing costs and the cost of improvements. Gain on a principal residence is excluded up to \$250,000, or \$500,000 on a joint return, if the taxpayer owned and lived in the home as a main home for at least 2 of the 5 years before the sale and has not used the exclusion in the past 2 years. Gain above the exclusion is long-term capital gain if the home was owned more than a year, reported on Form 8949 and Schedule D. A taxpayer who received a Form 1099-S reports the sale on Form 8949 even when all of the gain is excluded, so that the return accounts for the form. A loss on a personal residence is not deductible.

> **Example:** Jo, who files single, sells the home she has lived in for 15 years. The Form 1099-S shows \$600,000 of gross proceeds, and she paid \$36,000 of commissions and closing costs. She bought the home for \$200,000 and spent \$40,000 on a new roof and a deck. Her gain is \$600,000 - \$36,000 - \$240,000 = \$324,000, and after the \$250,000 exclusion, \$74,000 is long-term capital gain.

<MultipleChoice id="MCQ-REG-00620">

Ron and Sue file jointly. In 2026 they sell the home they have owned and lived in since 2014. The Form 1099-S reports gross proceeds of \$900,000, and they paid \$50,000 of commissions and closing costs. They bought the home for \$250,000 and later spent \$60,000 to add a kitchen. Neither has excluded gain on another home. The draft return does not report the sale. What amount of taxable gain should Ron and Sue report?

- [o] \$40,000
  > The gain is \$850,000 amount realized less \$310,000 of adjusted basis, or \$540,000, and \$40,000 of it exceeds the \$500,000 joint exclusion.
- \$90,000
  > This leaves out the selling expenses. The commissions and closing costs reduce the amount realized, so the gross proceeds on Form 1099-S are not the amount realized.
- \$100,000
  > This leaves the kitchen out of basis. The cost of an improvement is added to the home's basis.
- \$290,000
  > This uses the \$250,000 exclusion for a single filer. On a joint return where both spouses meet the use test, the exclusion is \$500,000.

The amount realized is \$900,000 - \$50,000 = \$850,000, and the adjusted basis is \$250,000 + \$60,000 = \$310,000, so the gain is \$540,000. Both spouses meet the ownership and use tests, so they exclude \$500,000 and report \$40,000 of long-term capital gain on Form 8949 and Schedule D. Because they received a Form 1099-S, the sale belongs on the return in any case.

```drawing
id: FIG-REG-01326
# What is left of $900,000 to tax
text: A running total: Price, $900,000; selling costs, minus $50,000; bought for, minus $250,000; kitchen, minus $60,000; excluded, minus $500,000; taxable, $40,000.
bridge h=400 $
- (start) Price | 900000
- Selling // costs | -50000
- Bought // for | -250000
- Kitchen | -60000
- Excluded | -500000
- (total) Taxable | 40000
[phone]
table | Amount
- Price | $900,000
- Selling costs | (50,000)
- Bought for | (250,000)
- Kitchen | (60,000)
- Excluded | (500,000)
- (total) Taxable | $40,000
```

</MultipleChoice>

### Nonemployee Compensation on Form 1099-NEC {/* #nonemployee-compensation-on-form-1099-nec */}

<Picture name="invoice" />

Form 1099-NEC reports fees paid to someone who is not an employee. When the work is a trade or business, carried on regularly for profit, the fees belong on Schedule C with the expenses of earning them, and the net profit is subject to self-employment tax on Schedule SE, half of which is then an adjustment to income. Schedule 1, line 8z is for income that has no line of its own and does not come from a business. A draft that enters business fees there skips the expenses, the self-employment tax, and the deduction for half of it, so the correction usually lowers AGI while it raises the total tax.

<MultipleChoice id="MCQ-REG-00621">

Sky, who files single, earns \$50,000 of wages and receives a 2026 Form 1099-NEC reporting \$30,000 of fees for consulting work she does regularly as a side business. She has \$4,000 of ordinary and necessary expenses for the business. The draft return reports the \$30,000 on Schedule 1, line 8z, as other income, with no Schedule C or Schedule SE. By what amount does Sky's AGI decrease when the reviewer corrects the return?

- \$0
  > This assumes moving the fees to another line leaves AGI unchanged. On Schedule C, the expenses become deductible, and half of the new self-employment tax is an adjustment to income.
- \$1,837
  > This counts only the deduction for half of self-employment tax. The \$4,000 of business expenses also reduces AGI once the fees are reported on Schedule C.
- \$4,000
  > This deducts the business expenses but leaves out the adjustment for half of the \$3,674 of self-employment tax.
- [o] \$5,837
  > Net profit is \$26,000, \$4,000 less than the \$30,000 the draft reported, and half of the \$3,674 of self-employment tax adds a \$1,837 adjustment.

The fees are business income, so they move to Schedule C, where the \$4,000 of expenses reduces them to \$26,000 of net profit. Self-employment tax is \$26,000 × 92.35% × 15.3% = \$3,674 (her \$50,000 of wages leave plenty of the Social Security wage base), and half of it, \$1,837, is an adjustment on Schedule 1. AGI falls by \$4,000 + \$1,837 = \$5,837. The business may also bring a QBI deduction below AGI, but with \$3,674 of self-employment tax now due, Sky's total tax still rises.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00622">

In 2026, a local business paid Tia, a full-time high school teacher, \$1,500 to judge an art contest, her first and only job of this kind, and issued her a Form 1099-NEC. The draft return reports the \$1,500 on Schedule C, with self-employment tax on Schedule SE. Where should the fee be reported?

- On Schedule C, with self-employment tax
  > This is the draft's treatment. Schedule C is for a trade or business carried on regularly for profit, and a single paid task is not one.
- On Schedule 1, line 8j, as hobby income
  > Line 8j is for an activity not engaged in for profit. Tia judged the contest to be paid, so this is not a hobby.
- On Form 1040, line 1a, as wages
  > Tia is not the business's employee, and no Form W-2 was issued. Line 1a is for wages.
- [o] On Schedule 1, line 8z, as other income
  > The fee is taxable, but it does not come from a business and has no line of its own, so it belongs on line 8z, with no self-employment tax.

Form 1099-NEC tells the reviewer that the fee was paid to someone who is not an employee, not that it is business income. Fees belong on Schedule C only when the work is a trade or business, carried on regularly for profit. A one-time task is not, so the \$1,500 is other income on Schedule 1, line 8z. Removing Schedule C and Schedule SE also removes the self-employment tax and the adjustment for half of it.

</MultipleChoice>

#### Rents and Royalties on Form 1099-MISC {/* #rents-and-royalties-on-form-1099-misc */}

Form 1099-MISC reports rents in box 1 and royalties in box 2, and like fees on Form 1099-NEC, they go where the activity behind them belongs. Rent from real estate, and royalties from oil, gas, and mineral interests, copyrights, and patents that the taxpayer holds as an investment, go on Schedule E, Part I, which reaches Schedule 1, line 5. The expenses of the property, including depletion on a mineral interest, are deducted there, and Schedule E income is not subject to self-employment tax.

Two situations move the income to Schedule C, where it bears self-employment tax. Royalties that a self-employed writer, artist, or inventor earns on his or her own work come from the trade or business that created the work. And rent from property where the owner provides substantial services for the occupants' convenience, such as daily cleaning and meals at a bed and breakfast, is business income rather than rent. So the reviewer asks who created the work behind a royalty and what a rent pays for, not just which box the amount appears in.

> **Example:** Ben writes songs for a living. His Forms 1099-MISC report \$30,000 of royalties on his songs and \$6,000 of royalties from a gas well on farmland he inherited. The song royalties go on Schedule C with his songwriting expenses and bear self-employment tax. The gas royalties go on Schedule E and do not.

<MultipleChoice id="MCQ-REG-00623">

Nell writes novels full time. Box 2 of her 2026 Forms 1099-MISC reports royalties of \$40,000 from Kodiak Press for her books and \$5,000 from an oil company for a well on land she inherited. She has no expenses for either, no other self-employment income, and \$3,000 of interest. The draft return reports all \$45,000 of royalties on Schedule E, with no self-employment tax. The self-employment tax rate is 15.3%. What amount of self-employment tax should Nell's return show?

- \$0
  > This is the draft's treatment, which treats every royalty as investment income. Royalties a writer earns on her own books come from her trade or business.
- [o] \$5,652
  > The \$40,000 of book royalties is self-employment income: \$40,000 × 92.35% × 15.3% = \$5,652. The oil royalties come from an investment and bear no self-employment tax.
- \$6,120
  > This applies 15.3% to the full \$40,000. Self-employment tax is figured on 92.35% of net earnings from self-employment.
- \$6,358
  > This includes the \$5,000 of oil royalties. Royalties from a mineral interest held as an investment belong on Schedule E and are not self-employment income.

Royalties on Nell's own novels come from her trade or business as a writer, so they move to Schedule C and are net earnings from self-employment: \$40,000 × 92.35% = \$36,940, and \$36,940 × 15.3% = \$5,652. The royalties from the inherited oil well come from property she holds as an investment, so they stay on Schedule E and bear no self-employment tax. The interest is investment income on Schedule B. Half of the self-employment tax, \$2,826, is an adjustment to income on Schedule 1.

```drawing
id: FIG-REG-01327
# Her own novels are work, and the well is not
text: A bar. Nell's royalties: $45,000: $40,000 (her novels: Schedule C, with self-employment tax) and $5,000 (the well). The well is an investment, so it goes on Schedule E.
stack max=45000 Nell's royalties: $45,000
- green 40000 $40,000 ;; Her novels: Schedule C, with self-employment tax
- gray 5000 $5,000 ;; The well
small The well is an investment, so it goes on Schedule E.
```

</MultipleChoice>

### Unemployment and Tax Refunds on Form 1099-G {/* #unemployment-and-tax-refunds-on-form-1099-g */}

Form 1099-G reports payments from a government. Box 1, unemployment compensation, is fully taxable on Schedule 1. Box 2, a refund of state or local income tax, is taxable only under the tax benefit rule (see [Gross Income](./gross-income.md#the-tax-benefit-rule)): not at all if the taxpayer took the standard deduction in the year the tax was paid, and only to the extent the earlier deduction reduced tax if he or she itemized. Box 4, federal income tax withheld, is a payment credited against the tax; the amount in box 1 already includes it. So before entering box 2, the reviewer needs last year's return.

<MultipleChoice id="MCQ-REG-00624">

Hal's 2026 Form 1099-G reports \$6,000 of unemployment compensation in box 1, a \$900 refund of 2025 state income tax in box 2, and \$600 of federal income tax withheld in box 4. Hal took the standard deduction on his 2025 return. The draft return includes \$7,500 of income from this form. What amount from this form should be included in Hal's 2026 gross income?

- [o] \$6,000
  > Only the unemployment compensation is income. The refund is excluded under the tax benefit rule, and the tax withheld is part of the box 1 amount.
- \$6,600
  > This adds the tax withheld in box 4. It was withheld from the \$6,000 paid, so it is not extra income; Hal claims it as a payment against his tax.
- \$6,900
  > This includes the state tax refund. Hal took the standard deduction for 2025, so the state tax never reduced his federal tax, and its refund is not income.
- \$7,500
  > This is the draft's figure, which treats every amount on the form as income. Only box 1 is income here.

Unemployment compensation is fully taxable, so the \$6,000 in box 1 is income. A state income tax refund is income only to the extent the tax deducted in the earlier year reduced federal tax, and Hal took the standard deduction for 2025, so none of the \$900 is taxable. The \$600 in box 4 was withheld from the \$6,000 and goes on the return as a payment. Gross income from the form is \$6,000, and the draft overstates it by \$1,500.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00625">

Ivy's 2026 Form 1099-G reports \$4,000 of unemployment compensation in box 1 and a \$1,800 refund of 2025 state income tax in box 2. On her 2025 return, Ivy, who files single, itemized deductions of \$17,000, including \$9,000 of state and local taxes, when her standard deduction would have been \$15,750. The draft return includes \$5,800 from this form. What amount from this form should be included in Ivy's 2026 gross income?

- \$4,000
  > This excludes the whole refund, as if Ivy had taken the standard deduction. She itemized, and her deduction gave her a \$1,250 benefit over the standard deduction.
- \$4,550
  > This includes the \$550 of the refund that gave Ivy no tax benefit (\$1,800 - \$1,250). That is the excluded part; the \$1,250 that did reduce her tax is the included part.
- [o] \$5,250
  > Ivy includes the \$4,000 of unemployment compensation and \$1,250 of the refund, the lesser of the refund or the excess of her 2025 itemized deductions over her standard deduction.
- \$5,800
  > This is the draft's figure, which includes the whole refund. Only the part of the refund that reversed a deduction that reduced her tax is income.

Unemployment compensation is fully taxable, so the \$4,000 in box 1 is income. Under the tax benefit rule, the \$1,800 refund is income only to the extent the 2025 deduction reduced tax: the lesser of the refund or the \$17,000 - \$15,750 = \$1,250 by which her itemized deductions exceeded the standard deduction. Her \$9,000 of taxes was far below the SALT cap, so the cap does not matter. Gross income from the form is \$4,000 + \$1,250 = \$5,250.

```drawing
id: FIG-REG-01328
# Only part of the refund had saved Ivy any tax
text: Bars to compare. How far itemizing beat the standard deduction: $1,250. The refund: $1,800: $1,250 (income) and $550 (not income).
stack max=1800 How far itemizing beat the standard deduction
- green 1250 $1,250
stack max=1800 The refund: $1,800
- green 1250 __$1,250__ ;; Income
- (hatch) 550 $550 ;; Not income
```

</MultipleChoice>

### HSA Distributions on Form 1099-SA {/* #hsa-distributions-on-form-1099-sa */}

Form 1099-SA reports the total distributed from an HSA, without saying what it paid for. On Form 8889, the taxpayer excludes the part used for qualified medical expenses of the account holder, his or her spouse, or dependents. The rest is included in gross income on Schedule 1, and it also bears a **20% additional tax** unless the account holder is 65 or older, disabled, or has died. The reviewer's job is to match the receipts to the distribution.

<MultipleChoice id="MCQ-REG-00626">

Rosa, age 50, receives a 2026 Form 1099-SA reporting \$5,000 of distributions from her HSA. She used \$3,200 of it to pay medical bills for herself and her son, who is her dependent, and \$1,800 for a family vacation. She is not disabled. The draft return reports nothing from the form. What amount should Rosa include in gross income, and what is her additional tax on the distribution, respectively?

- \$0; \$0
  > This is the draft's treatment. HSA distributions are excluded only to the extent they pay qualified medical expenses, and the \$1,800 spent on the vacation did not.
- \$1,800; \$0
  > This includes the right amount but misses the additional tax. A nonmedical HSA distribution before age 65 bears a 20% additional tax unless the account holder is disabled or has died.
- \$1,800; \$180
  > This applies the 10% rate for early distributions from an IRA. The additional tax on a nonmedical HSA distribution is 20%.
- [o] \$1,800; \$360
  > The \$3,200 spent on medical care for Rosa and her dependent son is excluded. The \$1,800 is income and, because Rosa is under 65 and not disabled, bears a 20% additional tax.

Form 8889 sorts the \$5,000: \$3,200 paid qualified medical expenses of Rosa and her dependent and is excluded, and \$1,800 is included in gross income. Because Rosa is 50 and not disabled, the \$1,800 also bears the 20% additional tax, \$360, reported on Schedule 2. Once she turns 65, a nonmedical distribution is still taxed as income, but without the additional tax.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00627">

Ted, age 67, receives a 2026 Form 1099-SA reporting \$6,000 of distributions from his HSA. He used \$2,500 to pay his wife's dental bills and \$3,500 to replace the roof on their home. He is not disabled. The draft return reports nothing from the form. What amount should Ted include in gross income, and what is his additional tax on the distribution, respectively?

- \$0; \$0
  > This is the draft's treatment, as if every HSA distribution after 65 were tax free. At 65 the additional tax ends, but a nonmedical distribution is still income.
- [o] \$3,500; \$0
  > The \$2,500 for his wife's dental care is excluded. The \$3,500 spent on the roof is income, but Ted is over 65, so it bears no additional tax.
- \$3,500; \$700
  > This applies the 20% additional tax. It does not apply once the account holder is 65 or older.
- \$6,000; \$0
  > This treats the wife's dental bills as nonqualified. HSA distributions are excluded when they pay the medical expenses of the account holder's spouse.

Form 8889 sorts the \$6,000: the \$2,500 that paid qualified medical expenses of Ted's spouse is excluded, and the \$3,500 used for the roof is included in gross income on Schedule 1. Because Ted is 65 or older, the nonmedical part does not bear the 20% additional tax, so the correction adds \$3,500 of income and no additional tax.

</MultipleChoice>

### Gambling Winnings on Form W-2G {/* #gambling-winnings-on-form-w-2g */}

Form W-2G reports gambling winnings above set thresholds, but all gambling winnings are income whether or not a form was issued. Winnings go on Schedule 1 in full. Losses are never netted against them there: they are an itemized deduction on Schedule A, limited to the year's winnings, and starting in 2026 only 90% of losses count (see [Adjustments and Deductions](./adjustments-and-deductions.md#gambling-losses)). A taxpayer who takes the standard deduction gets no deduction for gambling losses at all. A draft that nets losses against winnings understates AGI and can give a taxpayer who does not itemize a deduction the law does not allow.

<MultipleChoice id="MCQ-REG-00628">

Abe and Lin, who file jointly, have \$12,000 of slot machine winnings, reported on Form W-2G, and \$10,000 of gambling losses in 2026. Their other itemized deductions total \$18,000, and the standard deduction for a joint return is \$32,200. The draft return reports \$2,000 of net gambling income on Schedule 1 and takes the standard deduction. What amount of gambling winnings should be included in gross income, and what deduction for gambling losses should the return claim, respectively?

- \$2,000; \$0
  > This is the draft's treatment, which nets the losses against the winnings. Winnings are included in full, and losses can be deducted only on Schedule A.
- [o] \$12,000; \$0
  > All \$12,000 of winnings is income. Itemizing would give only \$18,000 + \$9,000 = \$27,000, less than the \$32,200 standard deduction, so the losses produce no deduction.
- \$12,000; \$9,000
  > This allows 90% of the losses without comparing itemized deductions with the standard deduction. The couple is better off with the \$32,200 standard deduction, which leaves no deduction for the losses.
- \$12,000; \$10,000
  > This deducts all of the losses, the rule before 2026. Even then, itemized deductions of \$28,000 would fall short of the \$32,200 standard deduction.

Gambling winnings are gross income in full, so Schedule 1 should show \$12,000. Losses are deductible only as an itemized deduction, at 90% starting in 2026 and limited to winnings: 90% × \$10,000 = \$9,000. Even with them, itemized deductions would be \$27,000, below the \$32,200 standard deduction, so the couple takes the standard deduction and gets no benefit from the losses. Correcting the draft raises AGI and taxable income by \$10,000.

```drawing
id: FIG-REG-01329
# Even with the losses, itemizing falls short
text: Bars to compare. The couple's itemized deductions: $27,000: $18,000 (other deductions) and $9,000 (90% of the losses). Their standard deduction: $32,200.
stack max=32200 The couple's itemized deductions: $27,000
- gray 18000 $18,000 ;; Other deductions
- green 9000 $9,000 ;; 90% of the losses
- (hatch) 5200
stack max=32200 Their standard deduction
- dark 32200 $32,200
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00629">

Cora, who files single, itemizes deductions for 2026. A Form W-2G reports \$8,000 of lottery winnings, and her records show \$12,000 of gambling losses for the year. Her other itemized deductions total \$30,000, and the 2026 standard deduction for a single filer is \$16,100. The draft return deducts \$12,000 of gambling losses on Schedule A. What deduction for gambling losses should the return claim?

- \$7,200
  > This applies the 90% to the winnings. The 90% applies to the losses, and the result is then limited to the winnings.
- [o] \$8,000
  > Ninety percent of the losses is \$10,800, but the deduction cannot exceed the \$8,000 of winnings.
- \$10,800
  > This takes 90% of the losses but skips the limit. Gambling losses are deductible only up to the year's winnings.
- \$12,000
  > This is the draft's figure, which deducts every dollar of losses. Starting in 2026 only 90% of losses count, and the deduction cannot exceed winnings.

Gambling losses are an itemized deduction, and starting in 2026 only 90% of them count: 90% × \$12,000 = \$10,800. The deduction is then limited to the year's winnings, \$8,000, and the excess cannot be carried to another year. With \$30,000 of other itemized deductions, Cora still itemizes, so the correction lowers her deduction by \$4,000 and raises taxable income by the same amount.

```drawing
id: FIG-REG-01330
# Two cuts come off Cora's losses
text: A running total: Losses, $12,000; 10% that never counts, minus $1,200; over her winnings, minus $2,800; deducted, $8,000.
bridge h=380 $
- (start) Losses | 12000
- 10% that // never counts | -1200
- Over her // winnings | -2800
- (total) Deducted | 8000
[phone]
table | Amount
- Losses | $12,000
- 10% that never counts | (1,200)
- Over her winnings | (2,800)
- (total) Deducted | $8,000
```

</MultipleChoice>

### Worked Example: One Couple's Stack of Forms {/* #worked-example-one-couples-stack-of-forms */}

Astrid and Linus file a joint return for 2026. Astrid works for Polar Inc., and Linus has a small piano-tuning business. Linus made the first draft himself and entered every amount he found on their forms as income. The draft shows \$243,850 of total income on line 9.

| Form, from | Boxes |
|---|---|
| Form W-2, Polar Inc. | Box 1, \$74,000; box 12, code DD, \$14,200 |
| Form 1099-INT, Kodiak Bank | Box 1, \$420 |
| Form 1099-DIV, Sun Bear Securities | Box 1a, \$1,900; box 1b, \$1,500 |
| Form 1099-R, Linus's old employer's plan | Box 1, \$62,000; box 2a, \$0; box 7, code G |
| Form 1099-G, their state | Box 2, \$780 refund of 2025 income tax |
| Form 1099-NEC, a music school | \$41,000 |
| Form 1099-B, Sun Bear Securities | Grizzly Inc. shares, proceeds \$38,000; Panda Growth Fund, proceeds \$31,000; no basis for either |

<Picture name="couple" />

Their notes add what the forms do not say:

- They took the standard deduction in 2025.
- The music school paid Linus \$4,100, and his invoices and bank deposits agree. Somebody at the school typed one zero too many.
- Linus also earned \$850 from neighbors, in cash, and spent \$950 on tools and travel.
- Astrid inherited the Grizzly shares from an aunt, who had bought them in 1995 and died in February 2026, when they were worth \$36,500. Astrid sold them in June.
- The couple bought the fund in 2000 for \$20,000. Through 2011, it reinvested \$6,400 of distributions, all taxed when they were paid, and since then it has paid them in cash.

#### Boxes That Only Look Like Income {/* #boxes-that-only-look-like-income */}

Three of the couple's amounts go on the return just as the forms show them: \$74,000 of wages on line 1a, \$420 of interest on line 2b, and \$1,900 of dividends on line 3b. Four others were never new income, for four different reasons.

- **The health coverage,** \$14,200 in box 12 with code DD, is there for information only. It goes nowhere on the return.
- **The qualified dividends,** \$1,500 in box 1b, are already part of the \$1,900 in box 1a. They go on line 3a, where they get the lower rates, and are not added to income again.
- **The 401(k) money,** \$62,000, went straight from the old plan to an IRA. The return shows \$62,000 on line 5a, \$0 on line 5b, and a check in the Rollover box on line 5c.
- **The state refund,** \$780, gives back a tax that they never deducted, because they took the standard deduction in 2025. None of it is income.

<MultipleChoice id="MCQ-REG-01487">

In 2026, the 401(k) plan of Kai's old employer sent his whole \$45,000 balance straight to his traditional IRA. His Form 1099-R shows \$45,000 in box 1, \$0 in box 2a, and code G in box 7. How should Kai's Form 1040 show the transfer?

- Not at all, because a rollover to an IRA is not taxable income
  > The transfer adds nothing to income, but the IRS has a copy of the form. A distribution that is missing from the return invites a notice.
- As an IRA distribution of \$45,000, none of it taxable
  > An IRA received the money, but the employer's plan paid it. The line depends on where a distribution comes from, not on where it goes.
- As a pension distribution of \$45,000, all of it taxable
  > This copies box 1 into income. Code G marks a direct rollover, and one from a 401(k) plan to a traditional IRA is not taxable.
- [o] As a pension distribution of \$45,000, none of it taxable
  > The gross amount and the taxable amount go on separate lines, so the return accounts for the whole form and taxes nothing.

Code G is a direct rollover, and moving money from a 401(k) plan to a traditional IRA is not taxable. It still goes on the return. The distribution came from an employer's plan, so it belongs with pensions and annuities: \$45,000 as the gross amount on line 5a, \$0 as the taxable amount on line 5b, and a check in the Rollover box. That way the return agrees with the IRS's copy of the form and shows why nothing is taxed.

```drawing
id: FIG-REG-01331
# What Kai's Form 1040 shows
text: Three entries under pensions and annuities on Form 1040. Line 5a, the gross amount, is $45,000. Line 5b, the taxable amount, is $0. The Rollover box is checked.
doc Form 1040 ;; Pensions and annuities
- Line 5a, gross amount | $45,000
- Line 5b, taxable amount | __$0__
- Box checked | Rollover
```

</MultipleChoice>

#### A Wrong Form, and No Form {/* #a-wrong-form-and-no-form */}

<Picture name="piano-tuner" />

Linus asks the school for a corrected form and reports what he earned. The \$850 from neighbors came with no form, and it is income all the same. For payments made in 2026, a business generally files a Form 1099-NEC or 1099-MISC only when it pays someone \$2,000 or more in the year, up from \$600 ([the Internal Revenue Code](https://www.law.cornell.edu/uscode/text/26/6041)). The \$2,000 is adjusted for inflation for payments made after 2026. And a neighbor who pays for a personal service files nothing at all. So more income than before comes with no form.

| Schedule C | Draft | Corrected |
|---|---:|---:|
| Gross receipts, line 1 | \$41,000 | \$4,950 |
| Expenses | (950) | (950) |
| **Net profit, to Schedule 1, line 3** | **\$40,050** | **\$4,000** |

The corrected line 1 is \$4,100 + \$850. It is less than the \$41,000 on the school's form, so unless a corrected form comes in time, Linus attaches a statement that explains the difference.

<MultipleChoice id="MCQ-REG-01488">

In 2026, Kit, a self-employed gardener, is paid \$1,700 by Polar Co. for work at its office, \$2,600 by Grizzly Inc. for work at its warehouse, and \$3,000 by a family for work in the garden of their home, all by check. The 2026 reporting threshold for Form 1099-NEC is \$2,000. What are Kit's gross receipts for the year, and how much of them should Forms 1099-NEC report, respectively?

- \$2,600; \$2,600
  > This counts only income that comes with a form. All of Kit's pay is income, whether or not anyone reports it.
- \$5,600; \$5,600
  > This leaves out the \$1,700, as if pay below the threshold were not income, and expects a form from the family. The threshold decides who files a form, not what Kit reports.
- [o] \$7,300; \$2,600
  > All three payments are income. Only Grizzly files a form: Polar paid less than \$2,000, and the family paid for personal work, not in a business.
- \$7,300; \$5,600
  > The gross receipts are right, but the family does not file a form. Only a payer in a trade or business reports what it pays for services.

Kit reports all of the pay on Schedule C, line 1: \$1,700 + \$2,600 + \$3,000 = \$7,300. The forms will show less. A business files a Form 1099-NEC when its payments for the year reach the threshold, \$2,000 for 2026, so Grizzly files and Polar does not. The family paid more than \$2,000, but for its own garden rather than a business, so it files nothing. The gap between the forms and the income is why a reviewer asks what a client was paid without a form.

```drawing
id: FIG-REG-01332
# Only one of three customers sends a form
text: A bar. Kit's gross receipts: $7,300: $1,700 (polar: under $2,000), $2,600 (Grizzly files a form) and $3,000 (a family: not a business).
stack max=7300 Kit's gross receipts: $7,300
- gray 1700 $1,700 ;; Polar: under $2,000
- green 2600 __$2,600__ ;; Grizzly files a form
- gray 3000 $3,000 ;; A family: not a business
```

</MultipleChoice>

#### Two Sales With No Basis {/* #two-sales-with-no-basis */}

The broker left both basis boxes blank, and the draft used \$0 for one and the first check for the other.

- **The inherited shares** take their value at the aunt's death. The gain is \$38,000 - \$36,500 = **\$1,500**. It is long-term although Astrid held the shares for only four months, so the sale goes in Part II of Form 8949, with "INHERITED" in column (b) in place of a date. The \$36,500 is not what anyone paid, so they attach a short explanation of it, as the [Instructions for Form 8949](https://www.irs.gov/pub/irs-pdf/i8949.pdf) ask when basis is not the actual cost.
- **The fund** takes what they paid plus every distribution that was reinvested: \$20,000 + \$6,400 = \$26,400. The gain is \$31,000 - \$26,400 = **\$4,600**, also long-term.

```drawing
id: FIG-REG-00196
# How Form 8949 shows the inherited shares
text: One line of Form 8949, Part II, for long-term sales. Column (a), Grizzly Inc. shares. Column (b), the word INHERITED in place of a date. Column (d), proceeds of $38,000. Column (e), basis of $36,500. Column (h), a gain of $1,500.
slide: reg/10.7/basis/3
doc Form 8949, Part II ;; Long-term, with box E checked
- Column (a), property | Grizzly Inc. shares
- Column (b), date acquired | __INHERITED__
- Column (d), proceeds | $38,000
- Column (e), basis | 36,500
- (total) Column (h), gain | $1,500
```

<Picture name="old-shares" />

Because the broker reported no basis to the IRS, there is nothing to adjust. The right basis goes in column (e), and box E at the top of Part II tells the IRS that the form had none. If the broker had reported a wrong basis to the IRS, they would leave it in column (e) and correct it in column (g), with code B in column (f). Line 7a is \$1,500 + \$4,600 = \$6,100, not the draft's \$49,000.

<MultipleChoice id="MCQ-REG-01489">

Zoe exercised a stock option and later sold the shares for \$25,000. The broker's Form 1099-B, which the IRS received too, shows a basis of \$12,000, the price that she paid. Her correct basis is \$20,000, because another \$8,000 was taxed as wages. How should Zoe show the sale on Form 8949?

- [o] With a basis of \$12,000 and an \$8,000 adjustment
  > When the broker has reported a wrong basis to the IRS, the return shows that basis and corrects it in the adjustment column, with a code that says why.
- With a basis of \$20,000 and no adjustment or code
  > The gain is right, but the basis no longer agrees with the form that the IRS has. This is how to show a sale when the broker reported no basis.
- With proceeds of \$17,000 and a basis of \$12,000
  > This takes the \$8,000 off the proceeds. The gain is right, but the broker's form says \$25,000, and it is the basis that is wrong.
- With a basis of \$12,000, and \$8,000 deducted on Schedule 1
  > The \$8,000 is part of what the shares cost Zoe, so it reduces her capital gain. It is not an adjustment to income.

Which columns to use depends on what the broker told the IRS. If it reported a wrong basis, the taxpayer leaves that basis in place, enters the correction in the adjustment column, and gives code B, which says that the basis on the form is wrong: \$25,000 - \$12,000 - \$8,000 = \$5,000 of gain. If it reported no basis, there is nothing to correct, and the taxpayer enters the right one directly. Either way, the return starts from the figures that the IRS already has and shows how the gain follows from them.

```drawing
id: FIG-REG-01333
# The line starts from the basis that the IRS has
text: A line of Form 8949 with code B, which says that the basis on the form is wrong. Proceeds of $25,000, less the $12,000 basis that the broker reported, less an $8,000 adjustment for what was already taxed as wages, leave a gain of $5,000.
doc Form 8949 ;; Code B: the basis on the form is wrong
- Proceeds | $25,000
- Basis, as the broker reported it | (12,000)
- Adjustment, already taxed as wages | __(8,000)__
- (total) Gain | $5,000
```

</MultipleChoice>

#### From the Draft to Line 9 {/* #from-the-draft-to-line-9 */}

| Line | Draft | Corrected |
|---|---:|---:|
| 1a, wages | \$88,200 | \$74,000 |
| 2b, taxable interest | 420 | 420 |
| 3b, ordinary dividends | 3,400 | 1,900 |
| 5b, taxable pensions | 62,000 | 0 |
| 7a, capital gain | 49,000 | 6,100 |
| 8, from Schedule 1: state refund | 780 | 0 |
| 8, from Schedule 1: business income | 40,050 | 4,000 |
| **9, total income** | **\$243,850** | **\$86,420** |

One more line changes because of these. The \$4,000 of net profit bears \$565 of self-employment tax on Schedule SE (\$4,000 × 92.35% × 15.3%), and half of it, \$283, is an adjustment to income. So AGI is \$86,137.

<MultipleChoice id="MCQ-REG-01490">

A draft 2026 Form 1040 shows total income of \$140,000. The reviewer traces four amounts to their sources and finds everything else right.

| Source | Amount | In the draft |
|---|---:|---|
| Form W-2, box 12, code DD | \$12,000 | Added to box 1 wages |
| Form 1099-DIV, box 1b | 1,800 | Added to box 1a dividends |
| Form 1099-R, code G, 401(k) to traditional IRA | 30,000 | Taxed in full |
| Fees from a side business with no expenses, no form | 2,500 | Left off |

What total income should the corrected return show?

- \$96,200
  > This makes the first three corrections but still leaves the \$2,500 of fees off. Income is reported whether or not a form came with it.
- [o] \$98,700
  > The health coverage, the qualified dividends, and the rollover were never extra income, and the fees are: \$140,000 - \$12,000 - \$1,800 - \$30,000 + \$2,500.
- \$100,500
  > This leaves the \$1,800 of qualified dividends in twice. Box 1b is the part of box 1a that gets the lower rates, not an addition to it.
- \$110,700
  > This leaves the \$12,000 in wages. Code DD is the cost of employer-sponsored health coverage, shown for information only.

Each amount is sorted by what it is, not by the fact that a form shows it. Code DD is for information only. Qualified dividends are already inside ordinary dividends. A direct rollover from a 401(k) plan to a traditional IRA is reported but not taxed. Those three come out, \$43,800 in all. The fees go in, although nobody sent a form. Total income is \$140,000 - \$43,800 + \$2,500 = \$98,700. Profit from a side business also brings self-employment tax, and half of that tax reduces AGI, not total income.

```drawing
id: FIG-REG-01334
# Three amounts come out, and one goes in
text: A running total: Draft, $140,000; health plan cost, minus $12,000; dividends counted twice, minus $1,800; direct rollover, minus $30,000; side business, plus $2,500; corrected, $98,700.
bridge h=400 min=80000 $
- (start) Draft | 140000
- Health plan // cost | -12000
- Dividends // counted twice | -1800
- Direct // rollover | -30000
- Side // business | +2500
- (total) Corrected | 98700
small The columns start at $80,000.
[phone]
table | Amount
- Draft | $140,000
- Health plan cost | (12,000)
- Dividends counted twice | (1,800)
- Direct rollover | (30,000)
- Side business | 2,500
- (total) Corrected | $98,700
```

</MultipleChoice>

#### If a Sale Is Left Off {/* #if-a-sale-is-left-off */}

Suppose that Astrid had left the Grizzly shares off the return, because an inheritance is not taxed. She is right about the inheritance and wrong about the sale. The IRS has the broker's form, which shows \$38,000 of proceeds and no basis, so a CP2000 may count the whole \$38,000 as income. The couple should not agree, and should not ignore it either. They answer within 30 days that they disagree with the amount, both sign, and they send copies of the papers that show what the shares were worth when the aunt died. The right change is the \$1,500 gain. On a return that had shown the sale on Form 8949, there would have been nothing to ask about.

<MultipleChoice id="MCQ-REG-01491">

Ivy inherited shares worth \$21,000 at her uncle's death and sold them for \$24,000. She left the sale off her return. The broker's form showed no basis, and a CP2000 notice now counts the whole \$24,000 as income. Which of the following is Ivy's best answer to the notice?

- Agree with it, because the sale should have been on the return
  > The sale did belong on the return, but only its gain is income. Agreeing would tax Ivy on the \$21,000 that she inherited.
- Disagree with it, because an inheritance is not taxed
  > The inheritance is not taxed, but the sale that followed is. The \$3,000 by which the price beat the shares' value at death is a taxable gain.
- [o] Disagree with the amount, and prove the \$21,000 value
  > Inherited shares take their value at death as basis. Copies of the papers that show it bring the change down to a \$3,000 long-term gain.
- Leave it unanswered, and report the gain next year
  > The gain belongs to the year of the sale. A notice with no answer leads to a notice of deficiency for tax on the whole \$24,000.

The IRS sees what the broker reported, \$24,000 of proceeds and no basis, and it cannot know what the shares were worth when Ivy's uncle died. She can show it. Her basis is \$21,000, so the right change is a gain of \$24,000 - \$21,000 = \$3,000, long-term because the shares were inherited. She sends the response form by its due date, generally 30 days after the notice's date, with a signed statement and copies of the proof. Reporting the sale on Form 8949 in the first place would have answered the question before the IRS asked it.

</MultipleChoice>

---

## Summary {/* #summary */}

Reviewing Form 1040 means tracing every line to its source: each information return to the line it feeds, each excluded item off the return, each adjustment counted once. Work every message the same way, from the amount to its source document to the item's classification, and correct the input rather than silencing the message. AGI comes first, because the floors, caps, and phase-outs below it all depend on it.

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00630">

In March 2027, while reviewing Bo's 2026 return, a reviewer finds that Kodiak Bank's Form 1099-INT reports \$4,200 of interest on Bo's savings account. The bank's year-end statement shows that the account earned only \$420, and the bank agrees that it keyed the amount wrong, but its corrected form has not arrived, and Bo wants to file by the April 15 due date. How should the reviewer handle the interest?

- Report \$4,200 now and amend the return when the corrected form arrives
  > This reports \$3,780 of interest that Bo never earned. When a form is wrong and the correction is late, the return reports the correct amount, not the form's.
- Leave the Form 1099-INT off the return until the corrected form arrives
  > This omits the \$420 that Bo did earn and guarantees a mismatch with the IRS's copy of the form. Income is reported whether or not the form is right.
- Report \$4,200 and subtract \$3,780 on Schedule B as a nominee distribution
  > The nominee procedure is for income that belongs to someone else. Here no one earned the \$3,780; the form is simply wrong.
- [o] Report \$420 and document the bank's error in the file
  > When a corrected form does not arrive in time, the return reports the correct amount, and the file keeps the bank's statement and a note explaining the difference.

When an information return is wrong, the taxpayer asks the payer for a corrected form, marked "CORRECTED." If it does not arrive in time, the return reports the correct amount, here \$420 on Schedule B, and the reviewer documents the difference in the file, so that a later mismatch notice can be answered with the bank's statement and its acknowledgment of the error. The nominee procedure does not fit, because the \$3,780 is no one's income.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00631">

In 2026, Gil, age 74 and single, receives \$20,000 of taxable pension income, \$20,000 of Social Security benefits, and a \$10,000 required minimum distribution from a traditional IRA with no basis, of which the custodian sends \$4,000 directly to his church, a public charity. He has no tax-exempt interest or adjustments to income. The draft return taxes the full \$10,000. After the reviewer corrects the IRA distribution, what is the taxable amount of Gil's Social Security benefits?

- \$5,500
  > This applies the 50% formula for provisional income between the base amounts. Gil's provisional income of \$36,000 is above \$34,000, so the 85% formula applies.
- [o] \$6,200
  > Without the QCD, provisional income is \$36,000, so the taxable amount is the lesser of \$17,000 or 85% × \$2,000 plus \$4,500.
- \$9,600
  > This is the draft's computation, which counts the \$4,000 sent to the church in provisional income. A qualified charitable distribution is excluded from gross income, so it is left out of provisional income too.
- \$17,000
  > This is 85% of the benefits, the most that can ever be taxable. The taxable amount is the lesser of that cap or the amount the formula gives.

The \$4,000 sent directly from Gil's IRA to his church is a qualified charitable distribution, so his taxable IRA distribution is \$6,000, and his AGI before benefits is \$20,000 + \$6,000 = \$26,000. Provisional income adds half of the benefits: \$26,000 + \$10,000 = \$36,000, above the \$34,000 second base amount for a single filer. The taxable amount is the lesser of 85% × \$20,000 = \$17,000 or 85% × (\$36,000 - \$34,000) + \$4,500 = \$6,200. The QCD lowers AGI by \$4,000 directly and by \$3,400 more through the benefits.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00632">

Wes, age 70, files single and itemizes deductions. His 2026 Form SSA-1099 shows \$4,200 of Medicare premiums deducted from his benefits, which the draft return left out of both his benefits and his medical expenses. He also paid \$7,000 of other unreimbursed medical expenses. Correcting his Social Security benefits raises his AGI from \$57,000 to \$60,000. The draft Schedule A deducts \$2,725 of medical expenses: \$7,000 less 7.5% of \$57,000. What medical expense deduction should Schedule A show?

- \$2,725
  > This is the draft's figure, which leaves out the Medicare premiums. Premiums deducted from Social Security benefits are medical insurance premiums, deductible as medical expenses.
- [o] \$6,700
  > Medical expenses are \$7,000 + \$4,200 = \$11,200, and the floor is 7.5% of the corrected AGI of \$60,000, or \$4,500.
- \$6,925
  > This adds the premiums but keeps the floor at 7.5% of the draft's \$57,000 AGI. The floor is figured on AGI after the correction, \$60,000.
- \$11,200
  > This deducts all of the medical expenses. Only the part above 7.5% of AGI is deductible.

The \$4,200 of Medicare premiums withheld from Wes's benefits is part of his benefits and also a medical expense, so his medical expenses are \$7,000 + \$4,200 = \$11,200. Because AGI must be fixed before any deduction that depends on it, the floor is 7.5% × \$60,000 = \$4,500, and the deduction is \$11,200 - \$4,500 = \$6,700.

```drawing
id: FIG-REG-01335
# Medical expenses and AGI were both too low
text: Bars to compare. Draft: $7,000 of medical expenses: $4,275 (7.5% of $57,000) and $2,725 (deducted). Corrected: $11,200, with the premiums: $4,500 (7.5% of $60,000) and $6,700 (deducted).
stack max=11200 Draft: $7,000 of medical expenses
- gray 4275 $4,275 ;; 7.5% of $57,000
- green 2725 $2,725 ;; Deducted
stack max=11200 Corrected: $11,200, with the premiums
- gray 4500 $4,500 ;; 7.5% of $60,000
- green 6700 __$6,700__ ;; Deducted
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00633">

In February 2026, Tom paid Grizzly Inc. \$12,000 to exercise a nonqualified stock option for shares worth \$27,000. The \$100,000 in box 1 of his Form W-2 includes the \$15,000 bargain element, which is also in box 12 with code V. In October 2026, he sold the shares for \$30,000, and the broker's Form 1099-B reports a \$12,000 basis. The draft return reports wages of \$115,000 and an \$18,000 short-term capital gain. What amounts should Tom report as wages and as short-term capital gain, respectively?

- [o] \$100,000; \$3,000
  > Box 1 already includes the \$15,000 bargain element, and Tom's basis is the shares' \$27,000 value at exercise, so his gain is \$3,000.
- \$100,000; \$18,000
  > This fixes the wages but keeps the broker's basis. The \$15,000 taxed as wages is part of Tom's basis, so a \$12,000 basis taxes it again.
- \$115,000; \$3,000
  > This corrects the basis but adds the code V amount to box 1. The bargain element is already in box 1; code V only identifies it.
- \$115,000; \$18,000
  > This is the draft's treatment, which taxes the \$15,000 bargain element three times: twice in wages and again in the gain.

Code V identifies the part of box 1 that came from exercising nonqualified stock options; it is not an addition to box 1, so line 1a is \$100,000. Because the bargain element is taxed as wages, Tom's basis is \$12,000 + \$15,000 = \$27,000, and his gain is \$30,000 - \$27,000 = \$3,000, short-term because he held the shares from February to October. He reports the sale on Form 8949 with the broker's \$12,000 basis, code B, and a \$15,000 adjustment. Together the two corrections reduce gross income by \$30,000.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00634">

Mo bought shares of Panda Industries in 2009 for \$10,000. In March 2026, he received \$1,500 of ordinary dividends (Form 1099-DIV, box 1a) and a \$2,000 nondividend distribution (box 3). In October 2026, he sold the shares for \$15,000, and Form 1099-B leaves their basis blank. The draft return reports \$3,500 of ordinary dividends and a \$15,000 long-term capital gain. What should Mo report as ordinary dividends and as long-term capital gain, respectively?

- [o] \$1,500; \$7,000
  > Only box 1a is a dividend. The \$2,000 return of capital reduced Mo's basis to \$8,000, so his gain is \$15,000 - \$8,000.
- \$1,500; \$15,000
  > This fixes the dividends but treats the blank basis as zero. A noncovered security still has a basis, here \$10,000 less the \$2,000 return of capital.
- \$3,500; \$5,000
  > This taxes the nondividend distribution as a dividend and leaves basis at \$10,000. Box 3 is a return of capital that reduces basis, not a dividend.
- \$3,500; \$7,000
  > This reduces basis for the nondividend distribution but also taxes it as a dividend, which counts the same \$2,000 twice.

Box 1a, \$1,500, is the only dividend. Box 3 is a return of capital: it is not income, but it reduces Mo's basis from \$10,000 to \$8,000. When he sells, his gain is \$15,000 - \$8,000 = \$7,000, long-term because he has held the shares since 2009, and he enters the \$8,000 basis himself on Form 8949 as a long-term sale with basis not reported to the IRS. Mo reports \$8,500 of income in all, \$10,000 less than the draft.

```drawing
id: FIG-REG-01336
# The $2,000 is not taxed in March, but in October
text: A bar. The price of the shares: $15,000: $8,000 (basis that is left), $2,000 (box 3) and $5,000 (rise since 2009). The gain is the last two parts, $7,000.
stack max=15000 The price of the shares: $15,000
- gray 8000 $8,000 ;; Basis that is left
- dark 2000 $2,000 ;; Box 3
- green 5000 $5,000 ;; Rise since 2009
small The gain is the last two parts, $7,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00635">

Which of the following belongs on Schedule C, where it is subject to self-employment tax, rather than on Schedule E?

- Rent from a duplex whose tenants each sign a one-year lease
  > Rent from real estate, with no services beyond those that come with renting the space, goes on Schedule E and is not self-employment income.
- Royalties from an oil well on farmland the taxpayer inherited
  > Royalties from a mineral interest held as an investment go on Schedule E, where depletion is deducted, and are not subject to self-employment tax.
- Royalties on a patent the taxpayer bought from its inventor
  > Royalties on a patent held as an investment go on Schedule E. Only royalties that an inventor earns on his or her own work come from a trade or business.
- [o] Room charges at a bed and breakfast that serves daily meals
  > An owner who provides substantial services for the guests' convenience, such as meals and daily cleaning, runs a lodging business, so the income goes on Schedule C.

Schedule E is for rents and royalties from property the taxpayer holds as an investment, and that income is not subject to self-employment tax. Income moves to Schedule C when it comes from a trade or business: royalties a writer, artist, or inventor earns on his or her own work, or rent from property where the owner provides substantial services for the occupants' convenience. A bed and breakfast that serves meals provides those services, so its room charges go on Schedule C and bear self-employment tax.

```drawing
id: FIG-REG-01337
# The same kind of income can go on either schedule
text: A table. Royalties, Schedule C: a business: On a novel you wrote; Schedule E: an investment: On an oil well you inherited. Rent, Schedule C: a business: Rooms with daily meals; Schedule E: an investment: A duplex on one-year leases. Self-employment tax, Schedule C: a business: Yes; Schedule E: an investment: No.
table | Schedule C: a business | Schedule E: an investment
- Royalties | On a novel you wrote | On an oil well you inherited
- Rent | __Rooms with daily meals__ | A duplex on one-year leases
- Self-employment tax | Yes | No
[phone]
buckets
- Schedule C: a business
  - Royalties on a novel you wrote
  - __Rooms with daily meals__
- Schedule E: an investment
  - Royalties on a well you inherited
  - A duplex on one-year leases
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00636">

Rex, age 50 and single, itemizes deductions and has 2026 AGI of \$60,000. He paid \$12,000 of qualified medical expenses, \$5,000 with HSA distributions reported on Form 1099-SA and \$7,000 from his checking account. The draft return excludes the \$5,000 on Form 8889 and deducts \$7,500 of medical expenses (\$12,000 less the 7.5% floor). What amount of the HSA distributions should be included in Rex's gross income, and what medical expense deduction should Schedule A show, respectively?

- [o] \$0; \$2,500
  > The distributions paid qualified medical expenses, so they are excluded, and only the \$7,000 paid from other funds counts on Schedule A: \$7,000 - \$4,500.
- \$0; \$7,500
  > This is the draft's treatment. Expenses paid with a tax-free HSA distribution cannot also be deducted, so the \$5,000 comes off Schedule A.
- \$5,000; \$2,500
  > This includes distributions that paid qualified medical expenses. They are excluded on Form 8889; what Rex loses is the deduction for the same expenses.
- \$5,000; \$7,500
  > This treats the distributions as taxable so that the expenses become deductible. The exclusion is not elective: a distribution that pays qualified medical expenses is excluded, and those expenses are not deductible.

An HSA distribution that pays qualified medical expenses is excluded from gross income, and the same expenses cannot also be deducted on Schedule A. Only the \$7,000 Rex paid from his checking account counts, and the floor is 7.5% × \$60,000 = \$4,500, so the deduction is \$2,500. The correction lowers itemized deductions by \$5,000, so the reviewer then compares the new total with the \$16,100 standard deduction.

```drawing
id: FIG-REG-01338
# A bill that the HSA paid is not deducted again
text: A bar. Rex's medical expenses: $12,000: $5,000 (paid by the HSA), $4,500 (7.5% of AGI) and $2,500 (deducted).
stack max=12000 Rex's medical expenses: $12,000
- (hatch) 5000 $5,000 ;; Paid by the HSA
- gray 4500 $4,500 ;; 7.5% of AGI
- green 2500 __$2,500__ ;; Deducted
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00637">

Pam's 2026 Form 1099-G reports \$9,000 of unemployment compensation in box 1 and \$900 of federal income tax withheld in box 4, and her Form W-2G reports \$6,000 of slot machine winnings, against which she had \$4,000 of gambling losses. In a lawsuit over a dog bite, she received \$10,000 of compensatory damages for her injuries and \$5,000 of punitive damages. What total amount from these items should be included in Pam's gross income?

- \$15,000
  > This excludes the punitive damages along with the compensatory damages. Only damages received on account of a physical injury are excluded; punitive damages are taxable even in a physical injury case.
- \$16,000
  > This nets the gambling losses against the winnings. Winnings are included in full, and losses are deductible only as an itemized deduction.
- \$19,100
  > This reports the unemployment compensation net of the tax withheld. Box 1 is the full amount paid, and the \$900 in box 4 is a payment against her tax.
- [o] \$20,000
  > Gross income includes the full unemployment compensation, the full gambling winnings, and the punitive damages. Only the compensatory damages are excluded.

Unemployment compensation is taxable in full, so the \$9,000 in box 1 is income, and the \$900 withheld is credited as a payment. The \$6,000 of gambling winnings goes on Schedule 1 in full; the \$4,000 of losses can only be an itemized deduction, at 90% and limited to winnings. The \$10,000 of compensatory damages for the dog bite is excluded as physical-injury damages, but the \$5,000 of punitive damages is taxable. Gross income is \$9,000 + \$6,000 + \$5,000 = \$20,000.

</MultipleChoice>
