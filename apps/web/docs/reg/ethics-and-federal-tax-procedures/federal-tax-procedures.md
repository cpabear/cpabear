---
uid: reg-federal-tax-procedures
description: "IRS audits, appeals, tax courts, the statute of limitations, taxpayer penalties, and FBAR. Free REG chapter with practice questions."
---

# Federal Tax Procedures

## Introduction {/* #introduction */}

<Picture name="tax-return" />

The federal income tax runs on **self-assessment**: taxpayers compute their own tax, file a return, and pay what they owe. The IRS then checks a small share of returns through examinations. When a taxpayer disagrees with the result, the dispute moves through IRS Appeals and, if necessary, the courts. This chapter follows that path, then covers the rules that decide how exposed a return is along the way: how long the IRS has to act, when a position must be disclosed, what substantiation is enough, which penalties apply, and how much weight each source of tax law carries. It ends with the reporting rules for foreign bank accounts.

The rules for tax return preparers and the penalties imposed on them are covered in [Ethics and Responsibilities in Tax Practice](./ethics-and-responsibilities-in-tax-practice.md).

---

## The Audit Process {/* #the-audit-process */}

### How Returns Are Selected {/* #how-returns-are-selected */}

The IRS uses several methods to choose returns for examination:

| Method | Description |
|---|---|
| **Discriminant Function System (DIF) scoring** | Statistical models score each return on the likelihood of errors; higher scores are more likely to be selected |
| **Information matching** | IRS systems match W-2s, 1099s, and K-1s against filed returns to find discrepancies |
| **Related examinations** | A return may be selected because a related party, such as a business partner, is already under audit |
| **Random selection** | The National Research Program examines randomly chosen returns to measure compliance |

Information matching catches only income that a payer reports, and OBBBA cut the number of forms. A business files Form 1099-NEC or 1099-MISC only for payments to a payee of at least \$2,000 in 2026 (up from \$600, and indexed for inflation after 2026; \$2,100 in 2027), and a payment platform files Form 1099-K only for a payee with more than \$20,000 of payments and more than 200 transactions. Income below those thresholds is still taxable, so the taxpayer's own records must capture it.

<MultipleChoice id="MCQ-REG-00047">

In 2026, Ava, a freelance graphic designer, was paid \$1,800 by Bear Co., which issued no Form 1099-NEC because the payment was under the \$2,000 threshold; \$6,000 by Polar Co., which issued one; and \$900 by clients through a payment app, which issued no Form 1099-K. What amount of gross income from these payments must Ava report on her 2026 return?

- \$6,000
  > This reports only the payment shown on a Form 1099-NEC. Information returns help the IRS match income, but they do not decide what is taxable.
- \$6,900
  > This leaves out Bear's \$1,800 because no Form 1099-NEC was required. A payment below the reporting threshold is still taxable income.
- \$7,800
  > This leaves out the \$900 received through the payment app. Falling under the Form 1099-K threshold only means no form is filed; the income is still taxable.
- [o] \$8,700
  > All three payments are income for Ava's services: \$1,800 + \$6,000 + \$900, whether or not a payer filed an information return.

Information matching catches only income that a payer reports, and the reporting thresholds decide only whether a payer files a Form 1099-NEC or a payment platform files a Form 1099-K. They do not change what is taxable. Ava must report all \$1,800 + \$6,000 + \$900 = \$8,700 she earned, and her own records must capture the two payments that no information return shows.

</MultipleChoice>

### Types of Audits {/* #types-of-audits */}

<Picture name="boat-visit" />

Once the IRS selects a return for examination, the format depends on the size and complexity of the issues involved. Examinations range from a single mail request asking for a charitable receipt to an in-person visit at the taxpayer's workshop or headquarters, where a revenue agent inspects books, records, and business assets firsthand to verify whether claimed deductions are truly business-related.

| Audit Type | Description |
|---|---|
| **Correspondence audit** | Conducted entirely by mail; the IRS asks for documents supporting a specific item, such as charitable contributions |
| **Office audit** | The taxpayer brings records to a local IRS office; usually limited to a few issues |
| **Field audit** | A revenue agent examines the books and records at the taxpayer's home or place of business; the most comprehensive type |

> **Example:** Panda Industries, a mid-size manufacturer, reported unusually high cost of goods sold relative to revenue. Its DIF score flagged the return, and a revenue agent was assigned to conduct a **field audit** at Panda's offices.

<MultipleChoice id="MCQ-REG-00048">

Which of the following statements about the types of IRS audits is correct?

- A correspondence audit is conducted at the taxpayer's place of business.
  > A correspondence audit is conducted entirely by mail. The audit held at the taxpayer's home or business is a field audit.
- [o] A field audit is conducted at the taxpayer's home or place of business.
  > In a field audit, a revenue agent examines the books and records where the taxpayer lives or does business. It is the most comprehensive type of audit.
- An office audit usually covers every item on the taxpayer's return.
  > An office audit, in which the taxpayer brings records to a local IRS office, is usually limited to a few issues.
- A correspondence audit is the most comprehensive type of examination.
  > A correspondence audit asks by mail for documents supporting a specific item, such as charitable contributions. The field audit is the most comprehensive.

The IRS conducts three types of audits. A correspondence audit is handled entirely by mail and asks for support for a specific item. An office audit brings the taxpayer, with records, to a local IRS office and is usually limited to a few issues. A field audit, the most comprehensive type, sends a revenue agent to examine the books and records at the taxpayer's home or place of business.

</MultipleChoice>

### Math Error Notices {/* #math-error-notices */}

<Picture name="notice-countdown-clocks" />

Not every IRS adjustment is an audit. For a **mathematical or clerical error**, the IRS may assess the corrected tax directly and send a math error notice. The taxpayer then has 60 days to ask the IRS to abate the assessment, and if the taxpayer does, the IRS must follow the normal deficiency procedures described below. The Code lists which errors count, and leaving off a correct identification number that a credit requires, such as a child's on a child tax credit claim or a student's on an education credit claim, has long been one. OBBBA added a missing or incorrect Social Security number on a claim for the new senior, tips, and overtime deductions, and it carried the rule over to the Social Security numbers it now requires for the child tax credit (the taxpayer's own as well as the child's, from 2025) and the education credits (from 2026).

The 60 days matter. A taxpayer who lets them pass owes the tax, and since no notice of deficiency comes, there is no case to bring in the Tax Court. What is left is to pay and then claim a refund. Yet in 2021, the IRS left the deadline out of about 6.5 million math error notices, according to the [National Taxpayer Advocate](https://www.taxpayeradvocate.irs.gov/wp-content/uploads/2022/01/ARC21_PurpleBook_03_ImproveAssmtCollect_11.pdf). A 2025 federal law now requires each math error notice to explain the error in plain language and state the abatement deadline. It applies to notices sent after November 25, 2026, so it becomes eligible for testing in the third quarter of 2027.

<MultipleChoice id="MCQ-REG-00049">

Priya's child tax credit claim gives an incorrect Social Security number for her son, who qualifies. The IRS treats this as a math error, assesses \$2,200 of additional tax, and sends a math error notice. Which of the following should Priya do to contest the assessment without first paying the tax?

- Petition the Tax Court within 90 days after the math error notice
  > A math error notice is not a statutory notice of deficiency, so it does not open the Tax Court. Priya first needs the IRS to switch to the deficiency procedures.
- Request an Appeals conference within 30 days of the notice
  > The 30-day window for Appeals comes with a 30-day letter after an examination. A math error is assessed directly, without an examination.
- Wait for the IRS to send her a statutory notice of deficiency
  > For a math error, the IRS may assess without a notice of deficiency. Unless Priya asks for abatement, no such notice will come, and the IRS may collect.
- [o] Ask the IRS to abate the assessment within 60 days of the notice
  > A timely request for abatement makes the IRS abate the assessment and follow the normal deficiency procedures, which lead to a notice of deficiency and the Tax Court.

For a mathematical or clerical error, the IRS may assess the corrected tax directly and send a math error notice instead of a notice of deficiency. A missing or incorrect Social Security number on a child tax credit claim is treated as a math error. The taxpayer has 60 days to ask the IRS to abate the assessment, and if she does, the IRS must follow the normal deficiency procedures. Priya's route to the Tax Court without paying first therefore starts with a timely abatement request.

```drawing
id: FIG-REG-00736
# Priya has to ask before the Tax Court opens to her
text: A timeline. Math error notice: $2,200 is assessed. 60 days later: Last day to ask for abatement. Notice of deficiency: The normal route starts. 90 days later. A period: Ask the IRS. A period: Tax Court.
timeline 0..10
- 0.6 w=300 Math error notice ;; $2,200 is assessed
- 3.6 w=300 __60 days later__ ;; Last day to ask for abatement
- 6.4 w=330 Notice of deficiency ;; The normal route starts
- 9.4 w=300 90 days later
- span green 0.6..3.6 Ask the IRS
- span gray 6.4..9.4 Tax Court
```

</MultipleChoice>

---

## Appeals {/* #appeals */}

A taxpayer who disagrees with an examiner's proposed changes can contest them within the IRS before going to court.

```mermaid
%% FIG-REG-00017
flowchart TD
    A["Audit Completed, IRS Proposes Adjustments"] --> B[30-Day Letter Issued]
    B --> C{Taxpayer Responds Within 30 Days?}
    C -->|Yes, Requests Appeal| D[IRS Appeals Conference]
    C -->|No Response or Disagreement| E["90-Day Letter Issued: Notice of Deficiency"]
    D --> F{Settlement Reached?}
    F -->|Yes| G[Case Closed, Taxpayer Pays Agreed Amount]
    F -->|No| E
    E --> H{Taxpayer Petitions Tax Court Within 90 Days?}
    H -->|Yes| I[U.S. Tax Court Proceeding]
    H -->|No, 90 Days Expire| J[Assessment Becomes Final, IRS Collects]
```

The **30-day letter** tells the taxpayer about the proposed changes and the right to appeal. It is an administrative step, not a statutory notice. If the taxpayer agrees with the proposed adjustments instead of appealing, signing **Form 870** (Waiver of Restrictions on Assessment and Collection of Deficiency in Tax) lets the IRS assess the agreed tax immediately without issuing a 90-day letter; doing so gives up access to the Tax Court for that agreed amount, and if the IRS does not issue a bill within **30 days** after Form 870 is filed, interest stops running until notice and demand is made.

<Picture name="appeals-talk" />

An **Appeals conference** is an informal meeting with an Appeals Officer. The Independent Office of Appeals is separate from the examination function and may settle a case based on the **hazards of litigation**, meaning its estimate of how likely the IRS is to win in court.

Here is how both choices work out for Sam, a bicycle designer. On June 1, 2027, he gets a 30-day letter, in which an agent proposes \$24,000 of additional tax.

- **He goes to Appeals.** The Appeals Officer thinks that the IRS would win in court about half the time, so the two sides might settle for \$12,000. The agent, who has to apply the rule as the IRS reads it, could not offer that.
- **He agrees instead.** Sam files Form 870 on June 15, so the IRS has until July 15 to send the bill. It makes the bill on August 22, and no interest runs from July 15 to August 22. If the bill had come by July 15, there would be no break in the interest.

```drawing
id: FIG-REG-01396
# The bill came late, so interest stopped
text: Sam files Form 870 on June 15. The IRS has 30 days to make its bill, until July 15, and makes it on August 22. No interest runs from July 15 to August 22.
slide: reg/1.10/agree/3
timeline 0..80 pad=70
- 0 w=300 June 15 ;; Sam files // Form 870
- 30 w=300 July 15 ;; The 30 days // are over
- 68 w=300 August 22 ;; The bill // is made
- span green 30..68 __No interest__
```

The **90-day letter**, or **statutory notice of deficiency**, is legally required before the IRS can assess additional income tax. The taxpayer has **90 days** (150 days if the notice is addressed to a taxpayer outside the United States) to file a petition with the U.S. Tax Court. If no petition is filed, the deficiency is assessed and the IRS may begin collection. The IRS cannot extend this period. A taxpayer who lets it pass can still litigate, but generally only by paying the tax and suing for a refund in a district court or the Court of Federal Claims. (The federal courts of appeals are split on whether the Tax Court may ever excuse a late petition for reasons of fairness, so treat the deadline as firm.)

<MultipleChoice id="MCQ-REG-00050">

Kodiak Corp., which is located in the United States, received a 30-day letter proposing \$70,000 of additional income tax and did not respond. The IRS then mailed Kodiak a statutory notice of deficiency, and Kodiak let 90 days pass without filing a petition. Kodiak still believes the deficiency is wrong. Which of the following is now true?

- [o] The IRS may assess the tax, and Kodiak can litigate only by paying and suing for a refund.
  > With no petition filed within 90 days, the deficiency is assessed and the IRS may collect. The district courts and the Court of Federal Claims remain open, but only for a refund suit after Kodiak pays.
- The IRS may not assess the tax unless Kodiak signs an agreement to the deficiency.
  > Signing an agreement would let the IRS assess sooner, but it is not required. Once 90 days pass without a petition, the IRS may assess on its own.
- The IRS may not assess the tax until it issues a second notice after an Appeals conference.
  > One statutory notice of deficiency is all the Code requires before assessment. An Appeals conference is optional, and Kodiak passed up the offer in the 30-day letter.
- Kodiak may still request an Appeals conference, which keeps the IRS from assessing the tax.
  > The chance to settle with Appeals before assessment came with the 30-day letter. Nothing Kodiak asks for now stops the assessment that follows the lapsed 90-day period.

The 30-day letter is an administrative offer to go to Appeals. The statutory notice of deficiency is the legal step that must come before assessment, and it gives the taxpayer 90 days (150 days if addressed to a taxpayer outside the United States) to petition the Tax Court, the only forum that hears a case before the tax is paid. When that period passes without a petition, the IRS assesses the deficiency and may collect it. Kodiak can still litigate, but generally only by paying the \$70,000, filing a refund claim, and suing for a refund in a district court or the Court of Federal Claims.

```drawing
id: FIG-REG-00737
# Kodiak let two chances go, and has one left
text: A timeline. 30-day letter. Notice of deficiency. 90 days later: The IRS may assess. A period: Appeals: missed. A period: Tax Court: missed. A period: Pay $70,000 and sue.
timeline 0..10
- 0.6 w=300 30-day letter
- 3.4 w=330 Notice of deficiency
- 6.6 w=330 90 days later ;; The IRS may assess
- span gray 0.6..3.4 Appeals: missed
- span gray 3.4..6.6 Tax Court: missed
- span green 6.6..10 __Pay $70,000__ and sue
```

</MultipleChoice>

---

## The Federal Judicial Process {/* #the-federal-judicial-process */}

### Trial Courts {/* #trial-courts */}

<Picture name="three-courts-fork" />

A taxpayer who takes an income tax dispute to court stands at a three-way fork. One path leads directly to the **U.S. Tax Court** before paying the disputed tax, provided the taxpayer files a petition within 90 days of the statutory notice of deficiency. The other two paths require paying the tax first and suing for a refund, either in a **U.S. District Court** (the only trial forum with a jury) or in the **U.S. Court of Federal Claims**.

| Court | Pay the Tax First? | Jury Trial? | Key Features |
|---|---|---|---|
| **U.S. Tax Court** | **No** | **No** | Judges specialize in tax; the most common forum; petition due within 90 days of the notice of deficiency |
| **U.S. District Court** | **Yes** (pay, then sue for a refund) | **Yes**, the only forum with a jury | General jurisdiction; follows the law of its circuit |
| **U.S. Court of Federal Claims** | **Yes** (pay, then sue for a refund) | **No** | Sits in Washington, D.C.; appeals go to the Federal Circuit |

Not having to pay first decides the matter for most people. In fiscal year 2024, 97% of all federal tax cases were in the Tax Court, and in about 9 of every 10 cases brought there, the taxpayers represented themselves, according to the [National Taxpayer Advocate](https://taxpayeradvocate.irs.gov/wp-content/uploads/2024/12/ARC24_MostLitigatedIssues.pdf).

<Picture name="too-late" />

A refund suit has deadlines of its own. The taxpayer first files a claim for refund with the IRS, and may sue once the IRS denies the claim or **6 months** pass without a decision. The suit must be filed within **2 years** after the IRS mails its notice denying the claim.

Say that Grizzly Inc. pays a disputed \$80,000 because it wants a jury.

- **The claim:** Grizzly files its claim for refund on February 1, 2027. It cannot skip this step and go straight to court.
- **If the IRS never answers:** Grizzly can sue once six months have passed, after August 1, 2027.
- **If the IRS says no:** the IRS mails its denial on May 10, 2027. Grizzly does not have to wait any longer, and the last day to sue is **May 10, 2029**.

For disputes of **\$50,000 or less** for a year, the taxpayer may elect the Tax Court's **small tax case** procedure. It is informal, but neither the taxpayer nor the IRS can appeal the decision.

:::tip[Exam Tip]

The **Tax Court** is the only forum where the taxpayer does **not** have to pay the disputed tax before trial. If a question asks where a taxpayer can litigate without prepaying, the answer is the Tax Court.

:::

<MultipleChoice id="MCQ-REG-00051">

Panda Industries receives a statutory notice of deficiency proposing \$80,000 of additional income tax for the current year. Panda believes the IRS is wrong and wants a jury to decide the dispute. In which of the following forums can Panda have its case heard by a jury?

- [o] U.S. District Court, after paying the tax and suing for a refund
  > The district court is the only tax forum with a jury. It hears tax cases as refund suits, so Panda must pay the deficiency first.
- U.S. Tax Court, without paying the deficiency first
  > Panda could litigate in the Tax Court without prepaying, but Tax Court judges decide cases without a jury.
- U.S. Court of Federal Claims, after paying the tax and suing for a refund
  > The Court of Federal Claims is also a refund forum that requires prepayment, but it has no jury.
- U.S. Tax Court, under its small tax case procedure
  > The small tax case procedure is limited to disputes of \$50,000 or less for a year, and like every Tax Court case, it is decided without a jury.

Of the three trial courts, only the U.S. District Court offers a jury trial. Like the Court of Federal Claims, it hears tax disputes only as refund suits, so Panda must pay the \$80,000, file a claim for refund with the IRS, and then sue for the refund. The Tax Court is the one forum that does not require prepayment, but it has no jury.

```drawing
id: FIG-REG-00738
# A jury sits in only one of the three courts
text: A table. Tax Court, Pay the $80,000 first?: No; Jury?: No. District Court, Pay the $80,000 first?: Yes; Jury?: Yes. Court of Federal Claims, Pay the $80,000 first?: Yes; Jury?: No.
table Court | Pay the $80,000 first? | Jury?
- Tax Court | No | No
- District Court | Yes | __Yes__
- Court of Federal Claims | Yes | No
```

</MultipleChoice>

### Appellate Courts {/* #appellate-courts */}

Appeals from the Tax Court and the district courts go to the **U.S. Court of Appeals** for the taxpayer's circuit. Appeals from the Court of Federal Claims go to the Court of Appeals for the **Federal Circuit**. The **U.S. Supreme Court** hears tax cases only when it grants a **writ of certiorari**, which it does for very few tax cases each term.

```drawing
id: FIG-REG-00018
# Where an appeal goes
text: Appeals from the Tax Court and the district courts go to the Court of Appeals for the taxpayer's circuit. Appeals from the Court of Federal Claims go to the Federal Circuit. Above both is the Supreme Court, which takes very few tax cases.
slide: reg/1.7/courts/4
tree
- Supreme Court ;; Takes very few tax cases
  - Court of Appeals, // taxpayer's circuit
    - Tax Court
    - District Court
  - Court of Appeals, // Federal Circuit
    - Court of Federal Claims
```

> **Example:** Priya, a sole proprietor, receives a notice of deficiency for \$45,000. She disagrees but cannot afford to pay first. Her best option is to petition the **Tax Court** within 90 days.

<MultipleChoice id="MCQ-REG-00052">

Grizzly Inc., whose principal office is in a state within the Ninth Circuit, paid a disputed income tax deficiency, sued for a refund in the U.S. Court of Federal Claims, and lost. To which of the following courts may Grizzly appeal the decision?

- [o] The U.S. Court of Appeals for the Federal Circuit
  > Appeals from the Court of Federal Claims go to the Court of Appeals for the Federal Circuit, wherever the taxpayer is located.
- The U.S. Court of Appeals for the Ninth Circuit
  > Appeals go to the taxpayer's regional circuit only from the Tax Court and the district courts. The Court of Federal Claims has its own appellate court.
- The U.S. Court of Appeals for the D.C. Circuit, where the court sits
  > The Court of Federal Claims sits in Washington, D.C., but its appeals go to the Federal Circuit, not the D.C. Circuit.
- The U.S. Supreme Court, which must hear the appeal
  > The Supreme Court hears tax cases only when it grants a writ of certiorari, which it does for very few cases. It is not the court that hears the first appeal.

Appeals from the Tax Court and the district courts go to the U.S. Court of Appeals for the taxpayer's circuit. Appeals from the Court of Federal Claims go to the Court of Appeals for the Federal Circuit. Grizzly lost in the Court of Federal Claims, so its appeal goes to the Federal Circuit even though it is located in the Ninth Circuit. Review by the Supreme Court would come only later, and only if the Court granted certiorari.

</MultipleChoice>

---

## Statute of Limitations {/* #statute-of-limitations */}

The IRS has a limited time to assess additional tax, and the taxpayer has a limited time to claim a refund.

| Situation | Assessment Period |
|---|---|
| **General rule** | **3 years** after the later of the return's due date or the date it was filed (a return filed early is treated as filed on the due date) |
| **Omission of more than 25% of gross income** | **6 years** |
| **Fraudulent return, or no return filed** | **No limit** |
| **Agreement to extend** | The taxpayer and the IRS may agree in writing (**Form 872**) to extend the assessment period |

Once tax is assessed, the IRS generally has **10 years** to collect it.

A **refund claim** must be filed within **3 years** of the date the return was filed or **2 years** of the date the tax was paid, whichever is later. The early-return rule applies here too: a return filed before its original due date is treated as filed on the due date for measuring the 3-year refund period. A claim that relies on the 2-year rule can recover only the tax paid in the 2 years before the claim, and a taxpayer who **never filed a return** for that year is limited to the 2-year-from-payment lookback. For bad debts and worthless securities, the period is 7 years.

> **Example:** Bear Co. files its calendar-year 2025 return on March 1, 2026, before its April 15, 2026 due date. The return is treated as filed on April 15, 2026, so the IRS generally has until April 15, 2029 to assess more tax. If Bear Co. left out more than 25% of its gross income, the period runs to April 15, 2032.

```drawing
id: FIG-REG-00019
# How long the IRS has for Bear Co.'s return
text: Bear Co. files on March 1, 2026, but the clock starts on the due date, April 15, 2026. The 3 years end on April 15, 2029. If more than 25% of the gross income was left out, 6 years end on April 15, 2032.
slide: reg/1.8/clock/3
timeline 0..6 pad=90
- 0 w=300 April 15, 2026 ;; The clock starts
- 3 w=300 April 15, 2029
- 6 w=300 April 15, 2032
- span green 0..3 __3 years__
- span gray row=2 0..6 6 years, if over 25% was left out
```

<Picture name="two-partners" />

A fraudulent return has no such date, and telling the truth later does not create one. Two partners in an electrical business filed false returns for 1965 through 1969. In 1971, they filed honest amended returns and paid the tax. When the IRS billed them for fraud penalties in 1977, they said that the 3 years had run out. In 1984, the Supreme Court [ruled for the IRS](https://static.case.law/us/464/html/0386-01.html): the first returns were false, so there was no time limit. A taxpayer who never filed is better off here, because an honest return, however late, does start the 3 years.

When a federally declared disaster strikes, the IRS may **postpone** filing and payment deadlines for affected taxpayers by up to one year. Under a 2025 federal law, it may now do the same, at a governor's request, for a qualifying disaster declared by a state.

<RealExample logos="microsoft" title="Years in IRS Appeals and written statute extensions">

Large corporate audits often stay open for more than a decade because the taxpayer signs written agreements extending the assessment period while the examination and administrative appeal continue. During the IRS's audit of Microsoft's 2004 through 2006 returns, Microsoft signed repeated written extensions of the statute of limitations (for example, agreeing in February 2014 to move the deadline from June 30, 2014, to December 31, 2014). In October 2023, the IRS proposed \$28.9 billion of additional tax covering Microsoft's 2004 through 2013 returns, and Microsoft took the dispute to IRS Appeals, warning that the Appeals process "will take several years to complete"; three years later, the case was still in Appeals.

</RealExample>

<MultipleChoice id="MCQ-REG-00053">

Polar Co., a calendar-year C corporation, filed its 2026 income tax return, due April 15, 2027, on March 10, 2027. The return reported gross income of \$800,000 and, without fraud, omitted another \$240,000. Polar did not extend the assessment period. By what date must the IRS assess any additional tax for 2026?

- March 10, 2030
  > This counts 3 years from the day Polar filed. An early return is treated as filed on its due date, and the size of the omission brings in the 6-year period.
- April 15, 2030
  > This is the general 3-year period, correctly measured from the due date. But the omitted \$240,000 is 30% of the \$800,000 reported, more than 25%, so the period is 6 years.
- March 10, 2033
  > This applies the 6-year period but counts it from the actual filing date. A return filed early is treated as filed on the due date.
- [o] April 15, 2033
  > The omission exceeds 25% of the gross income reported, so the IRS has 6 years, measured from April 15, 2027, because a return filed early is treated as filed on its due date.

The general assessment period is 3 years after the later of the due date or the filing date, and a return filed early is treated as filed on the due date. When a return omits more than 25% of the gross income stated on it, the period is 6 years. Polar omitted \$240,000 ÷ \$800,000 = 30%, so the IRS has until April 15, 2033. The period would have no limit only if the return were fraudulent or no return were filed.

```drawing
id: FIG-REG-00740
# The clock starts on the due date, and runs 6 years
text: A timeline. March 10, 2027: Filed early. April 15, 2027: The due date. April 15, 2030. April 15, 2033: Last day to assess. A period: 6 years, because 30% of gross income was left out.
timeline 0..10
- 0.6 ^ w=330 March 10, 2027 ;; Filed early
- 1.4 w=330 April 15, 2027 ;; The due date
- 5.2 w=330 April 15, 2030
- 9 w=330 __April 15, 2033__ ;; Last day to assess
- span green 1.4..9 6 years, because 30% of gross income was left out
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00054">

Polar Co., a calendar-year C corporation, filed its 2026 income tax return on extension on September 15, 2027. On March 1, 2029, after an IRS examination, it paid \$30,000 of additional 2026 tax. What is the last day on which Polar can file a claim for refund of the \$30,000?

- April 15, 2030
  > This counts 3 years from the original due date. Only a return filed early is treated as filed on the due date; Polar's return counts from September 15, 2027, and the 2-year rule gives even more time.
- September 15, 2030
  > This is 3 years from the date the return was filed. A refund claim may also be filed within 2 years after the tax was paid, whichever is later.
- October 15, 2030
  > This counts 3 years from the extended due date. The 3-year period runs from the date the return was actually filed, and here the 2-year rule ends later in any case.
- [o] March 1, 2031
  > Two years after the March 1, 2029, payment is later than 3 years after the September 15, 2027, filing, so the later date controls.

A refund claim must be filed within 3 years from the time the return was filed or 2 years from the time the tax was paid, whichever is later. Polar filed on September 15, 2027, so the 3-year period ends September 15, 2030. It paid the \$30,000 on March 1, 2029, so the 2-year period ends March 1, 2031, the later date. A claim filed after the 3-year period can recover only tax paid within the 2 years before the claim, which covers the \$30,000.

```drawing
id: FIG-REG-00741
# The clock that ends later is the one that counts
text: A timeline. September 15, 2027: Return filed. March 1, 2029: $30,000 paid. September 15, 2030. March 1, 2031. A period: 3 years from filing. A period: 2 years from payment.
timeline 0..3.6 pad=90
- 0 w=300 September 15, 2027 ;; Return filed
- 1.46 w=300 March 1, 2029 ;; $30,000 paid
- 3 ^ w=300 September 15, 2030
- 3.46 w=300 __March 1, 2031__
- span row=1 gray 0..3 3 years from filing
- span row=2 green 1.46..3.46 2 years from payment
```

</MultipleChoice>

### Measuring an Omission of Gross Income {/* #measuring-an-omission-of-gross-income */}

The 6-year period applies when a return omits more than 25% of the **gross income stated in the return**. Two rules decide what goes into that comparison.

<Picture name="register" />

First, for a trade or business, gross income here means **gross receipts**: the amounts received or accrued from selling goods or services, **before subtracting cost of goods sold**. That is not the usual meaning of gross income, which for a seller of goods is sales less cost of sales. Using gross receipts makes the base larger, so a business must leave out more before the 6-year period applies.

Second, an amount the return leaves out of gross income does not count as omitted if the return, or a statement attached to it, **discloses** the item in a way adequate to tell the IRS its nature and amount. A taxpayer who describes a receipt on the return and explains why it treated the receipt as nontaxable keeps the 3-year period, even if the IRS later decides that the receipt was taxable.

> **Example:** Panda Industries reports sales of \$2,000,000, cost of goods sold of \$1,400,000, and interest income of \$40,000. For this test, its gross income stated in the return is \$2,000,000 + \$40,000 = \$2,040,000, and 25% of that is \$510,000. Panda left out \$300,000 of sales, so the general 3-year period applies. Measured against gross profit plus interest, \$640,000, the same omission would be about 47%, but that is the wrong base.

```drawing
id: FIG-REG-00020
# Panda's omission is under the 25% line
text: Panda left out $300,000. The 6-year period would apply only above $510,000, which is 25% of the $2,040,000 of gross income stated in its return.
slide: reg/1.8/base/2
stack max=640 Panda's omitted sales
- green 300 $300,000 ;; Left out
- (mark) 510 25% is $510,000
```

<MultipleChoice id="MCQ-REG-00055">

Kodiak Corp., a retailer, filed its 2026 income tax return on its due date, April 15, 2027, reporting only sales of \$1,600,000 and cost of goods sold of \$1,100,000. Without fraud, it omitted another \$360,000 of sales, and it did not extend the assessment period. How long after the due date does the IRS have to assess additional tax for 2026?

- [o] 3 years
  > For a business, the 25% test uses gross receipts before cost of goods sold. \$360,000 is 22.5% of the \$1,600,000 of sales reported, which is not more than 25%.
- 6 years
  > This compares the omission with gross profit of \$500,000, which gives 72%. For a trade or business, gross income stated in the return means gross receipts, before cost of goods sold.
- 7 years
  > Seven years is the period for refund claims involving bad debts and worthless securities. It does not apply to assessments.
- No time limit
  > The assessment period is unlimited only for a fraudulent return or when no return is filed. Kodiak filed, and the omission was not fraudulent.

The 6-year period applies when a return omits more than 25% of the gross income stated in it, and for a trade or business, gross income for this test means gross receipts before cost of goods sold. Kodiak's stated gross income is its \$1,600,000 of sales, and \$360,000 ÷ \$1,600,000 = 22.5%. The omission does not exceed 25%, so the general 3-year period applies, and the IRS has until April 15, 2030.

```drawing
id: FIG-REG-00742
# Measured against sales, the omission is under 25%
text: A table. Sales, before cost of goods sold, Stated on the return: $1,600,000; $360,000 is: 22.5%. Profit, after it: not the test, Stated on the return: $500,000; $360,000 is: 72%.
table Gross income means | Stated on the return | $360,000 is
- Sales, before cost of goods sold | $1,600,000 | __22.5%__
- Profit, after it: not the test | $500,000 | 72%
[phone]
table Gross income | On the return | $360,000 is
- Sales: the test | $1,600,000 | __22.5%__
- Profit: not the test | $500,000 | 72%
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00056">

Bear Co.'s 2026 income tax return, filed on its April 15, 2027, due date, reported gross income of \$400,000. It left out a \$150,000 lawsuit settlement payment but described it, with its amount, in an attached statement explaining why it was not taxable. The IRS disagrees. Bear neither acted fraudulently nor extended the assessment period. Which of the following is correct?

- The IRS has 6 years, because the payment is more than 25% of the gross income reported
  > This counts the settlement as omitted. An amount disclosed on the return in a way adequate to tell the IRS its nature and amount is left out of the 25% test.
- The IRS has 6 years, but only to assess the tax on the settlement payment
  > The 6-year period does not apply here, because the payment was disclosed. When the 6-year period does apply, it covers the whole return, not only the omitted item.
- The IRS has no time limit, because Bear knew the IRS might disagree with its position
  > An unlimited period applies to fraudulent returns and to years with no return. Taking a disclosed position the IRS may challenge is the opposite of concealment.
- [o] The IRS has 3 years, because the disclosed payment does not count as omitted
  > Bear described the settlement and its amount in a statement attached to the return, so the payment is not counted as omitted, and the general 3-year period applies.

The \$150,000 is 37.5% of the \$400,000 of gross income reported, so it would bring in the 6-year period if it counted as omitted. But an amount left out of gross income is not taken into account if the return, or a statement attached to it, discloses the item in a manner adequate to tell the IRS its nature and amount. Bear's statement did that, so the general 3-year period applies, and the IRS has until April 15, 2030, to assess the additional tax.

```drawing
id: FIG-REG-00743
# An item that the return explains is not left out
text: Questions in order. Is $150,000 over 25% of $400,000? If no: 3 years. Is the return silent about it? If no: Bear explained it: 3 years. At the end: 6 years.
fork
- Is $150,000 over 25% of $400,000? | No > 3 years
- Is the return silent about it? | No > __Bear explained it: 3 years__
- (end) 6 years
```

</MultipleChoice>

---

## Substantiation and Disclosure {/* #substantiation-and-disclosure */}

### Standards for Return Positions {/* #standards-for-return-positions */}

<Picture name="greta-ladder" />

Every uncertain position on a return sits on a ladder of confidence, climbing from not frivolous up to reasonable basis, substantial authority, and more likely than not. The percentages in the table below are rules of thumb used to compare the rungs; they do not appear in the regulations. The higher the rung a position reaches, the more protection it gives against penalties for both the taxpayer and the preparer.

| Standard | Rough Likelihood of Being Sustained | What It Does |
|---|---|---|
| **Not frivolous** | Above 5%-10% | The floor. A frivolous position cannot be saved by disclosure and can draw a separate penalty |
| **Reasonable basis** | About 20% | Enough for a **disclosed** position: the taxpayer avoids the substantial understatement penalty and the preparer avoids the unreasonable position penalty |
| **Substantial authority** | About 40% | Needed for an **undisclosed** position, by both taxpayer and preparer |
| **More likely than not** | More than 50% | Needed by the preparer for **tax shelters** and **reportable transactions**, where disclosure does not help. A taxpayer gets no reduction for a tax shelter item, and needs this belief for the [reasonable cause](#reasonable-cause-and-good-faith) defense on a reportable transaction or a corporation's tax shelter item |

Substantial authority is an **objective** test. It asks whether the weight of the authorities supporting the position is substantial compared with the weight of those against it. Only certain sources count, as described under [authoritative hierarchy](#authoritative-hierarchy) below.

A professional's opinion is not one of them, and the support has to be there when the return is filed. Long-Term Capital, a hedge fund firm with two winners of the Nobel Prize in economics among its founders, claimed a loss of \$106 million on its 1997 return, on stock that it had sold for about \$1 million. It said that it had relied on a tax opinion, but the written opinion was dated more than nine months after the return was due. In 2004, a federal court [threw out the loss and upheld a 40% penalty](https://static.case.law/f-supp-2d/330/html/0122-01.html) for a gross valuation misstatement. The firm, it wrote, "has not and cannot cite authority, much less substantial authority." An opinion can still matter in another way: relying in good faith on good advice, received in time, can be [reasonable cause](#reasonable-cause-and-good-faith).

### Disclosing a Position {/* #disclosing-a-position */}

<Picture name="form" />

A taxpayer discloses an uncertain position on **Form 8275**, or on **Form 8275-R** if the position is contrary to a Treasury regulation. Disclosure lowers the standard the position must meet from substantial authority to reasonable basis. It does **not** protect a position with no reasonable basis, a tax shelter position, or an item the taxpayer failed to substantiate or keep records for.

```drawing
id: FIG-REG-00021
# When does a position need disclosure?
text: Two questions about an uncertain position. Does it have a reasonable basis, about a 20% chance? If not, disclosure does not help. Does it have substantial authority, about a 40% chance? If not, it has to be disclosed on Form 8275. If so, there is no need to disclose it.
slide: reg/2.1/line/2
fork
- Is there a reasonable basis? ;; About 20% | No > Disclosure does not help
- Is there substantial authority? ;; About 40% | No > __Disclose it__ on Form 8275
- (end) No need to disclose it
```

Some disclosure is required whatever the position's strength. A taxpayer who participates in a **reportable transaction**, such as a listed transaction the IRS has identified as a tax avoidance scheme, must disclose it on **Form 8886**, and failing to do so draws a separate reportable-transaction penalty. Disclosure also sets the rate if the position fails. The penalty on an understatement from a listed transaction, or from another reportable transaction with a significant purpose of avoiding tax, is **20%** if the transaction was disclosed and **30%** if it was not.

Say that Panda Industries is unsure about five items on its return, each large enough to make its understatement substantial. What it should do, and what it risks, depends on how strong each one is.

| Item, and the Tax at Stake | What Panda Does | Penalty If the IRS Wins |
|---|---|---|
| A repair deducted in one year, about 45% likely to stand: \$21,000 | Claims it, with no disclosure, because it has substantial authority | None |
| A credit that a Treasury regulation denies, about 25% likely: \$25,000 | Claims it and files Form 8275-R | None, but \$5,000 if it says nothing |
| Travel with no records: \$10,500 | Leaves it out, because disclosure does not help | \$2,100 |
| The owner's own boat trip, under 5% likely: \$8,400 | Leaves it out | \$1,680 |
| A loss from a listed tax shelter, about 45% likely: \$25,200 | Needs a better than 50% chance, and reports it on Form 8886 in any case | \$5,040, or \$7,560 and a separate penalty if it does not report it |

Now say that Panda's owner had the boat company write "office rent" on the bill. That is no longer a weak position. It is **fraud**, and the penalty on the \$8,400 becomes 75%, or \$6,300.

<MultipleChoice id="MCQ-REG-00057">

Grizzly Inc. is preparing its current-year return and plans to disclose several positions on Form 8275, hoping to avoid the substantial understatement penalty if the IRS later disallows them. Disclosure can protect which of the following positions?

- A tax shelter item that has substantial authority but is not more likely than not to be sustained
  > Neither substantial authority nor disclosure keeps a tax shelter item out of the understatement. A corporation such as Grizzly can avoid the penalty on one only through the reasonable cause defense, which needs at least a reasonable belief that the position is more likely than not to be sustained.
- A deduction for travel costs that Grizzly cannot substantiate with records
  > Disclosure does not protect an item the taxpayer failed to substantiate or keep adequate records for.
- A position that is not frivolous but has no reasonable basis
  > Disclosure lowers the standard to reasonable basis, not below it. A position without a reasonable basis stays exposed to the penalty, disclosed or not.
- [o] A position that has a reasonable basis but lacks substantial authority
  > An undisclosed position needs substantial authority, but an adequately disclosed one needs only a reasonable basis, which this position has.

For the substantial understatement penalty, an item is left out of the understatement if it has substantial authority, or if it is adequately disclosed and has a reasonable basis. Disclosure therefore protects a position that clears the reasonable basis standard but falls short of substantial authority. It does not help a position with no reasonable basis, a tax shelter item (for which neither substantial authority nor disclosure reduces the understatement), or an item the taxpayer cannot substantiate.

```drawing
id: FIG-REG-00744
# Disclosure saves only the position in the middle
text: A table. Substantial authority, Not disclosed: No penalty; Disclosed: No penalty. Only a reasonable basis, Not disclosed: Penalty; Disclosed: No penalty. Neither, Not disclosed: Penalty; Disclosed: Penalty.
table The position has | Not disclosed | Disclosed
- Substantial authority | No penalty | No penalty
- Only a reasonable basis | Penalty | __No penalty__
- Neither | Penalty | Penalty
```

</MultipleChoice>

### Substantiation {/* #substantiation */}

<Picture name="marta-trip" />

The taxpayer bears the burden of proving the income, deductions, and credits on a return, so adequate records are essential. Under the ***Cohan* rule** (from [*Cohan v. Commissioner*](https://static.case.law/f2d/39/html/0540-01.html), 1930), when a taxpayer proves an ordinary business expense was incurred but lacks exact records, a court may allow a reasonable estimate, bearing heavily against the taxpayer. George M. Cohan, a Broadway producer, had deducted about \$55,000 of travel and entertainment over some two and a half years, with no records at all, and the court said that zero was the wrong answer. Cohan's own expenses would fail today. Congress overrode *Cohan* for high-abuse categories, barring estimates for **travel, business gifts, and listed property** (such as passenger automobiles), and entertainment is now generally not deductible at all. Some items carry specific record requirements:

| Item | What Is Required |
|---|---|
| **Travel, business gifts, and listed property** | Adequate contemporaneous records or sufficient evidence of the amount, the time and place, the business purpose, and (for gifts) the business relationship. *Cohan* estimates are not allowed |
| **Receipts for business expenses** | Documentary evidence, such as a receipt, for any lodging cost (whatever the amount) and for any other travel or business expense of **\$75 or more** |
| **All cash charitable contributions (even under \$250)** | A **bank record** (canceled check, bank statement, or credit-card statement) or a **written communication from the charity** showing the charity's name, date, and amount |
| **Cash or property contributions of \$250 or more** | A contemporaneous written acknowledgment from the charity (a bank record alone is not enough) |
| **Noncash contributions over \$5,000** | A qualified appraisal, in most cases (**publicly traded stock is exempt**, because market quotes establish fair value) |

> **Example:** Kodiak Partners deducts \$9,000 of client travel. Its employees kept hotel bills and airline receipts but no record of whom they met or why. Because the strict substantiation rules require the business purpose to be documented (and prohibit *Cohan* estimates for travel), the substantiation is not sufficient, and the deduction can be disallowed even though the trips really happened.

<MultipleChoice id="MCQ-REG-00058">

Taylor, a sole proprietor, wants to deduct four items for the current year, and the only evidence she has for each is the record described. Which of the following is adequately substantiated?

- A \$150 hotel bill for a business trip, recorded in a log kept at the time but with no receipt
  > Lodging always needs documentary evidence, such as the hotel's itemized bill, whatever the amount. A log entry alone is not enough.
- A \$400 cash gift to her church, supported only by her bank statement
  > A contribution of \$250 or more needs a contemporaneous written acknowledgment from the charity. A bank record does not satisfy that rule.
- [o] A \$60 taxi fare on a business trip, logged at the time with its date, place, and purpose
  > Travel needs adequate records of the amount, time, place, and business purpose, which the log provides. A receipt is required only for lodging and for other expenses of \$75 or more.
- Business mileage on her car for the year, estimated at year-end from memory
  > Listed property such as a car falls under the strict substantiation rules, which do not allow estimates. Taylor needs records made at or near the time of each trip.

The Code's strict substantiation rules require adequate records or sufficient evidence for travel, gifts, and listed property: the amount, the time and place, and the business purpose, recorded at or near the time, with no estimates allowed. Documentary evidence, such as a receipt, is also needed for any lodging and for any other expense of \$75 or more. Charitable gifts of \$250 or more need the charity's contemporaneous written acknowledgment. Only the taxi fare, under \$75 and recorded in a contemporaneous log, meets its rule.

</MultipleChoice>

#### When the Burden of Proof Shifts to the IRS {/* #when-the-burden-of-proof-shifts-to-the-irs */}

<Picture name="filing-cabinet" />

The taxpayer's burden of proof is the general rule, with a narrow statutory exception. In a court proceeding, the burden of proof on a **factual issue** shifts to the IRS if the taxpayer introduces **credible evidence** on that issue and meets three conditions:

1. The taxpayer complied with the substantiation requirements for the item.
2. The taxpayer kept all the records the Code requires and **cooperated** with the IRS's reasonable requests for witnesses, information, documents, meetings, and interviews.
3. A corporation, partnership, or trust has a **net worth of no more than \$7 million**. Individuals face no net worth limit.

Two related rules also favor taxpayers. If the IRS reconstructs an individual's income solely from statistical information about unrelated taxpayers, the IRS bears the burden of proof on that item. And in a court proceeding over an individual's penalty, the IRS bears the burden of production: it must first come forward with evidence that the penalty applies, after which the taxpayer must prove any defense, such as reasonable cause.

> **Example:** The IRS disallows \$40,000 of wages that Kodiak Partners, with a net worth of \$3 million, deducted for its office staff, claiming the wages were never paid. Kodiak kept its payroll records and canceled checks, answered every IRS request during the examination, and offers the records in the Tax Court. The burden of proving that the wages were not paid shifts to the IRS.

<MultipleChoice id="MCQ-REG-00059">

In the Tax Court, Grizzly Inc., a corporation with a net worth of \$5 million, introduces credible evidence that it paid \$90,000 of consulting fees. It kept all the records the Code requires but refused the IRS's reasonable request to interview its controller. Which of the following is correct about the burden of proof on that issue?

- The burden shifts to the IRS, because Grizzly introduced credible evidence
  > Credible evidence is necessary but not enough. The taxpayer must also substantiate, keep the required records, cooperate with reasonable IRS requests, and, for a corporation, meet the net worth limit.
- The burden shifts to the IRS, because Grizzly's net worth is under \$7 million
  > The net worth limit is only one of the conditions. Grizzly meets it but fails the cooperation requirement.
- [o] The burden stays with Grizzly, because it refused a reasonable IRS request
  > The burden shifts only if the taxpayer cooperated with the IRS's reasonable requests for witnesses, information, documents, meetings, and interviews. Grizzly refused the interview.
- The burden stays with Grizzly, because a corporation can never shift the burden
  > A corporation can shift the burden if its net worth is no more than \$7 million and it meets the other conditions.

Under the Code's burden-shifting rules, the burden of proof on a factual issue shifts to the IRS only if the taxpayer introduces credible evidence, complied with the substantiation requirements, kept the required records, and cooperated with the IRS's reasonable requests, and, for a corporation, partnership, or trust, has a net worth of no more than \$7 million. Grizzly meets every condition except cooperation: it refused a reasonable request to interview its controller. The burden of proving that the fees were paid therefore stays with Grizzly.

```drawing
id: FIG-REG-00746
# One refusal keeps the burden on Grizzly
text: Questions in order. Credible evidence, with the records kept? If no: Grizzly has the burden. Is its net worth $7 million or less? If no: Grizzly has the burden. Did it cooperate with the IRS? If no: Grizzly has the burden. At the end: The IRS has the burden.
fork
- Credible evidence, with the records kept? | No > Grizzly has the burden
- Is its net worth $7 million or less? | No > Grizzly has the burden
- Did it cooperate with the IRS? | No > __Grizzly has the burden__
- (end) The IRS has the burden
```

</MultipleChoice>

### Reasonable Cause and Good Faith {/* #reasonable-cause-and-good-faith */}

<Picture name="client-visit" />

A taxpayer can avoid the accuracy-related penalty by showing **reasonable cause** for the underpayment **and** that the taxpayer acted in **good faith**. The defense does **not** save a taxpayer from the fraud penalty in practice, because fraud is the opposite of good faith. The IRS looks at the taxpayer's efforts to find the correct tax, the complexity of the issue, and whether the taxpayer reasonably relied on advice from a competent tax professional. The defense is the only way out for a tax shelter item, which gets no reduction for substantial authority or disclosure. For a corporation's tax shelter item, or any reportable transaction, it requires at least substantial authority and a reasonable belief that the position is more likely than not to be sustained, and a reportable transaction must also have been adequately disclosed.

<RealExample logos="exelon" title="$87 million in penalties despite tax opinions">

Having a professional's written opinion does not guarantee a reasonable cause defense if relying on it was unreasonable. After selling a group of power plants in 1999 for \$4.8 billion, Exelon entered into complex sale-leaseback transactions designed to defer tax on the gain and obtained tax opinions supporting them. In [*Exelon Corp. v. Commissioner*](https://static.case.law/f3d/906/html/0513-01.html) (2018), a federal appeals court upheld roughly \$87 million in accuracy-related penalties, concluding that Exelon "knew or should have known" the opinions were flawed, so relying on them did not establish reasonable cause and good faith.

</RealExample>

<MultipleChoice id="MCQ-REG-00060">

Each of the following taxpayers has an underpayment of income tax that the IRS has determined. Which of them is most likely to avoid a penalty by showing reasonable cause and good faith?

- Ava, who relied on advice from a coworker with no tax training
  > Reliance on advice helps only when it is reasonable, which generally means advice from a competent tax professional. A coworker with no tax training is not one.
- Ben, who left off income he knew about in the hope it would go unnoticed
  > Omitting known income in the hope of escaping notice is the opposite of good faith. Ben made no effort to find the correct tax.
- [o] Cy, who followed a competent CPA's advice after giving the CPA all the facts
  > Reasonable reliance on advice from a competent tax professional who had all the relevant facts is a leading example of reasonable cause and good faith.
- Dee, whose underpayment was proved to be fraudulent but who says she meant well
  > The defense does not work against the fraud penalty in practice, because fraud is the opposite of good faith. Dee's claim that she meant well cannot overcome the proof of fraud.

A taxpayer avoids the accuracy-related penalty by showing reasonable cause for the underpayment and that it acted in good faith. The IRS considers the taxpayer's efforts to find the correct tax, the complexity of the issue, and whether the taxpayer reasonably relied on a competent tax professional. Cy gave a competent CPA all the facts and followed the advice, so Cy has the strongest defense. Reliance on an untrained coworker is not reasonable, knowingly omitting income is not good faith, and a proven fraud rules out good faith.

</MultipleChoice>

---

## Taxpayer Penalties {/* #taxpayer-penalties */}

### Filing and Payment Penalties {/* #filing-and-payment-penalties */}

| Penalty | Rate | Details |
|---|---|---|
| **Failure to file** | **5% per month** or partial month of the unpaid tax, up to **25%** | A return more than 60 days late owes at least the lesser of an indexed minimum (\$535 for returns due in 2027 and \$555 for returns due in 2028) or 100% of the tax due |
| **Fraudulent failure to file** | **15% per month** or partial month of the unpaid tax, up to **75%** | Triples both the monthly rate and the maximum cap when the failure to file is fraudulent |
| **Failure to pay** | **0.5% per month** or partial month of the unpaid tax, up to **25%** | Rises to 1% per month after the IRS issues a notice of intent to levy; drops to 0.25% for an individual paying under an installment agreement on a timely filed return |

When both the regular failure-to-file and failure-to-pay penalties apply in the same month, the failure-to-file penalty is reduced by the failure-to-pay penalty, so the combined rate for that month is **5%** (4.5% failure to file plus 0.5% failure to pay), not 5.5%. Because the failure-to-file penalty accrues at 4.5% during those first 5 overlapping months (reaching 22.5% instead of 25%), while the failure-to-pay penalty continues at 0.5% per month for up to 50 months (25%), the **combined ceiling for both penalties is 47.5%** (22.5% + 25%), not 50%. The two penalties do not look at the same amount. The failure-to-file penalty is a percentage of the tax that was **unpaid on the due date**, so a payment after that date does not lower it. The failure-to-pay penalty is a percentage of what is **still unpaid at the start of each month**, so a **partial payment** lowers it for the months that begin afterward.

> **Example:** Bear Co. files its return 3 months late without paying the \$100,000 tax due. The failure-to-pay penalty is 0.5% × 3 × \$100,000 = \$1,500. The failure-to-file penalty is (5% - 0.5%) × 3 × \$100,000 = \$13,500. The total is **\$15,000**, not \$16,500.

```drawing
id: FIG-REG-00022
# Each month costs $5,000, not $5,500
text: Bear Co.'s two penalties for each of the 3 months are $500 for paying late and $4,500 for filing late, or $5,000 a month and $15,000 in all.
slide: reg/2.3/file/3
columns h=380 $ stacked
- (legend) green Paying late, 0.5%
- (legend) gray Filing late, 4.5%
- Month 1 | 500 | 4500
- Month 2 | 500 | 4500
- Month 3 | 500 | 4500
[phone]
stack max=5000 Each of the 3 months: $5,000
- gray 4500 $4,500 ;; Filing late, 4.5%
- green 500 $500 ;; Paying late, 0.5%
```

<Picture name="holt" />

A payment after the due date saves surprisingly little while the return is still out. Say that Rosa's return shows \$45,000 of tax, and \$25,000 was withheld, so \$20,000 was unpaid on April 15. She did not ask for an extension. She pays \$8,000 on June 1, files on July 20, and pays the last \$12,000 on September 10.

- **Paying late, 5 months:** April 15 to September 10 is 4 months and 26 days, and part of a month counts as a whole one. The \$8,000 came after the second month had started, so months 1 and 2 cost 0.5% × \$20,000 = \$100 each, and months 3 to 5 cost 0.5% × \$12,000 = \$60 each. That is **\$380**.
- **Filing late, 4 months:** April 15 to July 20 is 3 months and 5 days, so 5% × 4 × \$20,000 = \$4,000. Take off the failure-to-pay penalty for the same 4 months, \$100 + \$100 + \$60 + \$60 = \$320, and **\$3,680** is left. Month 5 is not taken off, because by then her return was in.
- **Both:** \$380 + \$3,680 = **\$4,060**.

Without the \$8,000 payment, the two penalties would be \$500 + \$3,600 = \$4,100, so it saved Rosa only \$40 of penalties (and some interest). Filing on April 15 would have saved \$3,680, even if she had sent no money with the return.

The IRS's own numbers show the same thing. In its fiscal year 2025, it [charged individuals, estates, and trusts](https://www.irs.gov/pub/irs-pdf/p55b.pdf) 24.3 million penalties for paying income tax late, about \$12.1 billion in all, and 4.0 million for filing late, about \$6.5 billion. That is an average of about \$500 for paying late and \$1,600 for filing late.

<Picture name="missed-date" />

Reasonable cause can excuse a late return, such as a fire or a storm that destroyed the records, or a serious illness. Leaving the job to somebody else does not count. The executor of an estate hired a lawyer to file the estate tax return, the lawyer's office left the due date off its calendar, and the return went in about three months late. In 1985, the Supreme Court [let the penalty stand](https://static.case.law/us/469/html/0241-01.html). The same penalty and the same defense apply to income tax returns. Relying on a professional's advice about what the law says is another matter, and can be reasonable cause.

<MultipleChoice id="MCQ-REG-00061">

Priya, a calendar-year individual, did not request an extension and filed her current-year return 3 months and 10 days after its due date. The return showed total tax of \$50,000, of which \$10,000 had been withheld from her wages, and she paid the \$40,000 balance when she filed. Her late filing was not due to reasonable cause. What is the total of Priya's failure-to-file and failure-to-pay penalties?

- \$6,000
  > This counts only 3 months (5% × 3 × \$40,000). A partial month counts as a full month, so both penalties run for 4 months.
- [o] \$8,000
  > The failure-to-pay penalty is 0.5% × 4 × \$40,000 = \$800, and the failure-to-file penalty, reduced by it, is 4.5% × 4 × \$40,000 = \$7,200.
- \$8,800
  > This adds the full 5% failure-to-file rate to the 0.5% failure-to-pay rate. In a month when both apply, the failure-to-file penalty is reduced by the failure-to-pay penalty.
- \$10,000
  > This applies the penalties to the \$50,000 total tax. Withheld tax counts as paid by the due date, so the penalties apply only to the \$40,000 that was unpaid.

Both penalties are based on the tax not paid by the due date, \$40,000, and both run for 4 months, because the partial fourth month counts in full. The failure-to-pay penalty is 0.5% × 4 × \$40,000 = \$800. The failure-to-file penalty is 5% a month, reduced by the failure-to-pay penalty for the same months: (5% - 0.5%) × 4 × \$40,000 = \$7,200. The total is \$8,000, or a combined 5% a month. The minimum penalty for a return more than 60 days late does not matter here, because the computed penalty is far larger.

```drawing
id: FIG-REG-00748
# Ten days into a fourth month cost a whole month
text: A bar. 5% of $40,000 for each month: $8,000: $2,000 (month 1), $2,000 (month 2), $2,000 (month 3) and $2,000 (10 more days).
stack max=8000 5% of $40,000 for each month: $8,000
- gray 2000 $2,000 ;; Month 1
- gray 2000 $2,000 ;; Month 2
- gray 2000 $2,000 ;; Month 3
- green 2000 $2,000 ;; 10 more days
```

</MultipleChoice>

#### Extensions and the Failure-to-Pay Penalty {/* #extensions-and-the-failure-to-pay-penalty */}

An extension of time to **file** is not an extension of time to **pay**. An individual who files Form 4868 gets 6 more months to file, so no failure-to-file penalty applies if the return is filed by the extended due date. But tax still unpaid after the original due date accrues interest, and the failure-to-pay penalty runs on it from the original due date until it is paid.

<Picture name="nadia" />

The regulations soften this for an individual with an automatic extension. **Reasonable cause is presumed** for the extension period, so no failure-to-pay penalty applies for it, if both of these are true:

1. The tax paid by the original due date, through withholding, estimated payments, and any payment sent with the extension request, is at least **90%** of the tax shown on the return.
2. The balance due is paid with the return, filed by the extended due date.

A corporation with an automatic extension gets a similar presumption if the tax it paid by the original due date is at least 90% of the tax shown on its return and it pays the balance by the extended due date. Either way, interest still runs on the unpaid balance from the original due date.

> **Example:** Ava's return shows \$40,000 of tax. She had \$37,000 withheld, extends her return, and files it with the \$3,000 balance on August 1. She paid 92.5% by April 15, so no failure-to-pay penalty applies, but she owes interest on \$3,000 from April 15 to August 1.

```drawing
id: FIG-REG-00023
# Ava paid more than 90% in time
text: Of Ava's $40,000 of tax, $37,000 was paid by April 15, which is past the 90% line at $36,000. The last $3,000 came with the return on August 1.
slide: reg/2.3/extend/3
stack max=40000 Ava's tax
- gray 37000 $37,000 ;; Withheld, so paid by April 15
- green 3000 $3,000 ;; August 1
- (mark) 36000 90%
```

<MultipleChoice id="MCQ-REG-00062">

Morgan, a calendar-year individual, obtained an automatic extension to file her current-year return. The return shows total tax of \$50,000. Her employer withheld \$42,000, and she made no other payments by April 15. She filed the return and paid the \$8,000 balance on July 10, before the extended due date. What is Morgan's failure-to-pay penalty?

- \$0
  > An extension to file does not extend the time to pay, and the presumption of reasonable cause requires at least 90% of the tax paid by April 15. Morgan paid only 84%.
- [o] \$120
  > Morgan paid \$42,000 ÷ \$50,000 = 84% by April 15, short of 90%, so the penalty runs on the \$8,000 for 3 months, counting the partial month: 0.5% × 3 × \$8,000.
- \$750
  > This applies the 0.5% rate to the full \$50,000 of tax. Withheld tax counts as paid on time, so the penalty applies only to the \$8,000 balance.
- \$1,200
  > This applies the 5% monthly rate for filing late. Morgan filed within her extension, so only the failure-to-pay penalty applies.

The extension let Morgan file by October 15 without a failure-to-file penalty, but it did not extend the time to pay. Reasonable cause for late payment is presumed only if at least 90% of the tax was paid by the original due date and the balance is paid with a timely extended return. Morgan paid \$42,000 of \$50,000, or 84%, so the presumption does not apply. The \$8,000 balance was unpaid from April 15 to July 10, 2 months and 25 days, which counts as 3 months: 0.5% × 3 × \$8,000 = \$120.

</MultipleChoice>

### Accuracy-Related Penalties {/* #accuracy-related-penalties-6662 */}

The accuracy-related penalty is **20% of the underpayment** attributable to any of the following:

| Ground | Trigger |
|---|---|
| **Negligence or disregard of rules** | Failure to make a reasonable attempt to comply, including failure to keep adequate books and records |
| **Substantial understatement** | For individuals, the understatement exceeds the greater of 10% of the correct tax or \$5,000 (5% instead of 10% for a taxpayer who claims the QBI deduction). For most C corporations, it exceeds the lesser of (1) 10% of the correct tax (or \$10,000, if greater) or (2) \$10,000,000 |
| **Substantial valuation misstatement** | The value or adjusted basis claimed for property is **150% or more** of the correct amount. The rate doubles to **40%** for a **gross** valuation misstatement (200% or more). Neither rate applies unless the year's underpayment from valuation misstatements exceeds **\$5,000**, or \$10,000 for most C corporations |
| **Overstated charitable deduction for non-itemizers** | Any overstatement of the deduction for cash gifts by a taxpayer who takes the standard deduction (available from 2026). The rate is **50%** |

<Picture name="hal" />

Once an understatement is substantial, the 20% penalty applies to the whole underpayment it causes, not just to the part above the threshold. Items that have substantial authority, or that were adequately disclosed and have a reasonable basis, are left out of the understatement first (never a tax shelter item).

Negligence has no threshold, so a careless mistake can cost 20% even when the understatement is not substantial.

Say that Hal, a house painter who does not claim the QBI deduction, owes \$80,000 of tax for the year and reports \$60,000. The threshold is \$8,000, 10% of the correct tax, and the understatement of \$20,000 is well over it. The penalty is 20% of the whole \$20,000, or \$4,000.

```drawing
id: FIG-REG-00024
# The 20% is on all of it, not on the part over the line
text: The right penalty is 20% of Hal's whole $20,000 understatement, which is $4,000. Taking 20% of only the $12,000 above the $8,000 threshold gives $2,400, which is wrong.
slide: reg/2.4/large/2
stack max=20000 Right
- green 20000 $20,000 ;; 20% is __$4,000__
stack max=20000 Wrong
- (hatch) 8000 $8,000 ;; The threshold
- gray 12000 $12,000 ;; 20% is $2,400
```

<Picture name="canoe-machine" />

A return can have both rates on it, but every dollar of the underpayment gets only one. Say that Kodiak Canoes Inc. filed and paid on time, and the IRS then raises its tax from \$164,000 to \$200,000, for three mistakes:

- **A machine costs \$20,000 of tax.** The company paid \$50,000 for it, and the return used \$150,000, so the basis claimed is 300% of the right one.
- **A new roof costs \$10,000.** It was deducted as a repair.
- **The cost to end a lease costs \$6,000.** That item was disclosed on Form 8275 and had a reasonable basis.

The lease comes out first, which leaves an understatement of \$30,000. The threshold is the lesser of \$20,000, which is 10% of the correct tax, or \$10,000,000, so the understatement is substantial.

| Mistake | Tax | Rate | Penalty |
|---|---:|---:|---:|
| The machine, a gross valuation misstatement | \$20,000 | 40% | \$8,000 |
| The roof, part of a substantial understatement | 10,000 | 20% | 2,000 |
| The lease, disclosed | 6,000 | None | 0 |
| **Total** | **\$36,000** | | **\$10,000** |

The machine's \$20,000 is more than the \$10,000 that a valuation misstatement needs for most C corporations, and no 20% is added to its 40%. If a tax adviser who knew all the facts had told the company that the roof was a repair, the \$2,000 could go away for [reasonable cause](#reasonable-cause-and-good-faith). That would not help with the machine, whose price nobody checked.

<MultipleChoice id="MCQ-REG-00063">

Taylor, a single taxpayer who claims the qualified business income (QBI) deduction, filed her current-year return showing tax of \$54,000. An IRS examination later determined that her correct tax was \$60,000. Her adjusted gross income was \$310,000. No part of the understatement was disclosed, had substantial authority, or came from a tax shelter, and Taylor was not negligent. What amount, if any, is Taylor's accuracy-related penalty?

- \$0
  > This applies the usual 10% test: 10% of \$60,000 is \$6,000, which a \$6,000 understatement does not exceed. A taxpayer who claims the QBI deduction uses 5% instead.
- \$200
  > This takes 20% of only the \$1,000 by which the understatement exceeds the \$5,000 threshold. Once the understatement is substantial, the penalty applies to all of it.
- [o] \$1,200
  > With the QBI deduction, the threshold is the greater of 5% × \$60,000 = \$3,000 or \$5,000. The \$6,000 understatement exceeds \$5,000, so the penalty is 20% × \$6,000.
- \$4,500
  > This applies the 75% civil fraud rate. Nothing suggests fraud, and the accuracy-related penalty is 20%.

The understatement is \$60,000 - \$54,000 = \$6,000. For an individual, it is substantial if it exceeds the greater of 10% of the correct tax or \$5,000, but a taxpayer who claims the QBI deduction substitutes 5% for 10%. Taylor's threshold is the greater of \$3,000 or \$5,000, so \$5,000, and her \$6,000 understatement exceeds it. The penalty is 20% × \$6,000 = \$1,200. Without the QBI deduction, her threshold would have been \$6,000, and no penalty would apply. Her AGI does not enter the test.

```drawing
id: FIG-REG-00750
# The QBI deduction lowers the line that $6,000 has to cross
text: A table. Share of the correct tax, Yes, as Taylor does: 5%: $3,000; No: 10%: $6,000. But at least, Yes, as Taylor does: $5,000; No: $5,000. The line, Yes, as Taylor does: $5,000; No: $6,000. Penalty of 20%, Yes, as Taylor does: $1,200; No: $0.
table Claims the QBI deduction? | Yes, as Taylor does | No
- Share of the correct tax | 5%: $3,000 | 10%: $6,000
- But at least | $5,000 | $5,000
- The line | __$5,000__ | $6,000
- (total) Penalty of 20% | $1,200 | $0
[phone]
table QBI deduction? | Yes | No
- 5% or 10% of the tax | $3,000 | $6,000
- But at least | $5,000 | $5,000
- The line | __$5,000__ | $6,000
- (total) Penalty | $1,200 | $0
```

</MultipleChoice>

### Fraud {/* #fraud */}

| Type | Penalty | Burden of Proof |
|---|---|---|
| **Civil fraud** | **75%** of the underpayment attributable to fraud | The IRS must prove fraud by **clear and convincing evidence** |
| **Criminal tax evasion** | A felony punishable by fines and up to **5 years** in prison | The government must prove guilt **beyond a reasonable doubt** |

The civil fraud penalty and the accuracy-related penalty cannot apply to the same part of an underpayment. Once fraud is established for an amount, the 75% civil fraud penalty replaces the 20% accuracy-related penalty for that amount. If the IRS proves that any part of an underpayment is due to fraud, the **entire** underpayment is treated as due to fraud, except any part the taxpayer proves, by a preponderance of the evidence, is not. The accuracy-related penalty can still apply to that remaining part.

What separates fraud from a careless mistake is the intent to evade tax, and false papers are strong evidence of it. In the 1980s, the owners of a group of New York hotels charged the costs of their own country house to their businesses. Four pieces of jade art that cost \$500,000 were billed as antique furniture, and part of the cost of a stereo system as a security system for an office building. One of the owners was convicted of tax evasion, and in 1991 a federal appeals court [affirmed the convictions](https://static.case.law/f2d/941/html/0071-01.html).

Fraud penalties are rare. In its fiscal year 2025, the IRS [charged individuals, estates, and trusts](https://www.irs.gov/pub/irs-pdf/p55b.pdf) 440,718 accuracy penalties on their income tax, about \$1.5 billion in all, and 1,410 fraud penalties, about \$99 million. But they are large. A telecom entrepreneur pleaded guilty to tax evasion, and the IRS then asked for \$184 million of tax and \$138 million of fraud penalties, which is 75%. In 2012, a federal appeals court said that the guilty plea [settled the question of fraud](https://static.case.law/f3d/698/html/0160-01.html) for the two years that it covered.

<Picture name="ticker" />

The two burdens of proof also mean that a person can be cleared of the crime and still owe the penalty. Charles Mitchell, the chairman of the National City Company, claimed a loss of about \$2.9 million for 1929 on bank stock that he said he had sold to his wife. He was tried for tax evasion and found not guilty. The IRS charged him the civil fraud penalty anyway, which was 50% at the time, and in 1938 the Supreme Court [said that it could](https://static.case.law/us/303/html/0391-01.html).

<MultipleChoice id="MCQ-REG-00064">

The IRS determines that Derek underpaid his current-year income tax by \$100,000. It proves by clear and convincing evidence that \$60,000 of the underpayment is due to fraud. Derek proves by a preponderance of the evidence that the other \$40,000 is not due to fraud, but that part resulted from his negligence. What is the total of Derek's civil fraud and accuracy-related penalties?

- \$45,000
  > This is only the 75% civil fraud penalty on \$60,000. The \$40,000 that Derek showed was not fraudulent still draws the 20% negligence penalty.
- [o] \$53,000
  > The fraud penalty is 75% × \$60,000 = \$45,000, and the negligence penalty on the rest is 20% × \$40,000 = \$8,000.
- \$65,000
  > This adds a 20% penalty on the whole \$100,000, \$20,000, to the \$45,000 fraud penalty. The two penalties cannot apply to the same part of an underpayment.
- \$75,000
  > This applies 75% to the entire underpayment. That would be right if Derek had not proved that \$40,000 of it was not due to fraud.

Once the IRS proves fraud by clear and convincing evidence, the whole underpayment is treated as due to fraud except the part the taxpayer proves is not. Derek rebutted the presumption for \$40,000, so the 75% civil fraud penalty applies to \$60,000: \$45,000. The remaining \$40,000 resulted from negligence, so the 20% accuracy-related penalty applies to it: \$8,000. The total is \$53,000. The two penalties never apply to the same dollars.

```drawing
id: FIG-REG-00751
# Each dollar gets one penalty, never both
text: Bars to compare. The underpayment: $100,000: $60,000 (fraud) and $40,000 (negligence). The penalties: $53,000: $45,000 (75%) and $8,000 (20%).
stack max=100000 The underpayment: $100,000
- gray 60000 $60,000 ;; Fraud
- green 40000 $40,000 ;; Negligence
stack max=100000 The penalties: $53,000
- gray 45000 $45,000 ;; 75%
- green 8000 $8,000 ;; 20%
```

</MultipleChoice>

### Other Taxpayer Penalties {/* #other-taxpayer-penalties */}

| Penalty | Description |
|---|---|
| **Underpaid estimated tax** | Computed like interest on each underpaid installment for the period it was underpaid |
| **Excessive refund claim** | **20%** of the excessive amount of a refund or credit claim, unless the taxpayer shows reasonable cause. OBBBA extended it to employment tax refund claims such as Employee Retention Credit claims |
| **Frivolous return** | **\$5,000** for a return or submission based on a frivolous position or meant to delay tax administration |
| **Disallowed credits after reckless or fraudulent claims** | A taxpayer whose earned income credit, child tax credit, or American Opportunity credit is denied for reckless or intentional disregard of the rules may not claim it for **2 years**; for fraud, the ban is **10 years** |

<MultipleChoice id="MCQ-REG-00065">

Polar Co. files an amended income tax return claiming a refund of \$80,000. The IRS allows \$30,000 of the claim and disallows the rest. Polar cannot show reasonable cause for the disallowed part, and the IRS does not assert an accuracy-related or fraud penalty against Polar. What is Polar's penalty for an excessive refund claim?

- \$6,000
  > This takes 20% of the \$30,000 the IRS allowed. The penalty applies to the excessive amount, the part of the claim that was not allowable.
- [o] \$10,000
  > The excessive amount is the \$80,000 claimed less the \$30,000 allowed, and the penalty is 20% × \$50,000.
- \$16,000
  > This takes 20% of the entire \$80,000 claim. The \$30,000 the IRS allowed was a proper claim and is not penalized.
- \$37,500
  > This applies the 75% civil fraud rate to the \$50,000. The excessive refund claim penalty is 20%, and nothing suggests fraud.

The Internal Revenue Code imposes a penalty of 20% of the excessive amount of a claim for refund or credit, unless the taxpayer shows reasonable cause. The excessive amount is the part of the claim that exceeds the amount allowable: \$80,000 - \$30,000 = \$50,000. Polar has no reasonable cause, so its penalty is 20% × \$50,000 = \$10,000.

</MultipleChoice>

### Interest on Underpayments and Refunds {/* #interest-on-underpayments-and-refunds */}

Interest is not a penalty. It compensates the government for money it was owed and did not have, or the taxpayer for money the government held too long, so **reasonable cause does not excuse it**. The IRS may abate interest only in narrow cases, such as an unreasonable error or delay by an IRS employee in performing a ministerial or managerial act.

**Underpayments.** Interest runs from the **original due date** of the return, determined without regard to any extension, until the tax is paid. The rate is the federal short-term rate plus 3 percentage points, reset each quarter and compounded daily. Large corporate underpayments carry a higher rate.

**Overpayments.** The IRS generally pays interest on a refund, but not if it issues the refund within **45 days** after the later of the return's due date (determined without extensions) or the date the return was filed. A return that claims a refund after the due date therefore earns no interest if the IRS pays within 45 days after the return is filed.

> **Example:** Polar Co. files its calendar-year 2026 return on March 1, 2027, claiming a \$12,000 refund of overpaid estimated tax. The 45 days run from April 15, 2027, the later of the due date and the filing date, so a refund issued by May 30, 2027, carries no interest. If the refund comes later than that, the free days are gone: interest runs from April 15, 2027, when the tax was overpaid, and not from May 30.

<RealExample logos="coca-cola" title="Tax Court first, then $6 billion to stop interest">

Because interest compounds daily from the original due date while a case moves through court, waiting to pay can more than double the bill. In 2015, the IRS sent Coca-Cola a statutory notice of deficiency for about \$3.3 billion covering its 2007 through 2009 returns, and Coca-Cola petitioned the Tax Court without paying first. After the Tax Court largely sided with the IRS and finalized the 2007 through 2009 tax liability at \$2.7 billion in 2024, accrued interest had grown past \$3.3 billion. Coca-Cola paid roughly \$6 billion before pursuing its appeal so that daily interest would stop running while the dispute continued.

</RealExample>

<MultipleChoice id="MCQ-REG-00066">

Casey obtained an automatic extension for her current-year return and filed it on October 1, paying a \$5,000 balance due. She had paid 95% of her tax by April 15 through withholding and an estimated payment. Which of the following is correct about the \$5,000 balance?

- She owes neither a penalty nor interest, because she had reasonable cause
  > Reasonable cause can excuse a penalty but never interest, which compensates the government for the use of the money.
- [o] She owes no penalty, but she owes interest from April 15 to October 1
  > Paying 95% by April 15 and the rest with a timely extended return makes reasonable cause presumed for the penalty, but interest runs from the original due date until payment.
- She owes the failure-to-pay penalty and interest from April 15 to October 1
  > The failure-to-pay penalty does not apply. An individual with an extension who paid at least 90% of the tax by April 15, and the rest with the return, is presumed to have reasonable cause.
- She owes no penalty and no interest, because she filed before the extended due date
  > An extension of time to file is not an extension of time to pay. Interest runs from the original due date.

Interest on an underpayment runs from the original due date of the return, without regard to extensions, until the tax is paid, and reasonable cause does not excuse it. The failure-to-pay penalty is different: because Casey paid at least 90% of her tax by April 15 and paid the balance with a return filed within the extension, reasonable cause is presumed and no penalty applies. She owes interest on the \$5,000 from April 15 to October 1.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00067">

Grizzly Inc., a calendar-year corporation, obtained an extension and filed its 2026 income tax return on September 15, 2027. The return claims a \$20,000 refund of overpaid estimated tax. The IRS issues the refund on October 25, 2027. Which of the following is correct about interest on the refund?

- Interest runs from April 15, 2027, the original due date, to the refund date
  > This overlooks the 45-day rule. Because the return was filed after the due date, the 45 days run from the filing date, and the IRS paid within them.
- Interest runs from September 15, 2027, the filing date, to the refund date
  > A refund issued within 45 days after the later of the due date or the filing date carries no interest at all.
- Interest runs from October 15, 2027, the extended due date, to the refund date
  > The 45-day rule uses the due date determined without extensions, or the filing date if later. The extended due date does not enter the rule.
- [o] None, because the refund came within 45 days after Grizzly filed
  > The later of April 15, 2027, and the September 15, 2027, filing date is September 15, and the refund was issued 40 days later.

The IRS pays no interest on an overpayment refunded within 45 days after the later of the return's due date (determined without extensions) or the date the return was filed. Grizzly's due date without extensions was April 15, 2027, and it filed on September 15, 2027, the later date. Forty-five days after September 15 is October 30, and the IRS refunded the \$20,000 on October 25, so no interest is owed.

```drawing
id: FIG-REG-00754
# The IRS sent the refund with 5 days to spare
text: A timeline. September 15: Grizzly files. October 25: The refund is issued. October 30: Interest would start. A period: 45 days without interest. The 45 days run from the filing date, since it is later than the April 15 due date.
timeline 0..50 pad=60
- 0 w=330 September 15 ;; Grizzly files
- 40 ^ w=330 __October 25__ ;; The refund is issued
- 45 w=330 October 30 ;; Interest would start
- span green 0..45 45 days without interest
small The 45 days run from the filing date, since it is later than the April 15 due date.
```

</MultipleChoice>

---

## Authoritative Hierarchy {/* #authoritative-hierarchy */}

Not every source of tax law carries the same weight. **Primary authority** comes from the three branches of government; **secondary authority**, such as treatises, journal articles, and tax services, explains the law but is not law.

| Source | Examples | Weight |
|---|---|---|
| **Statutory** | The Constitution, the Internal Revenue Code, tax treaties | Highest. The Code controls over any regulation or ruling that conflicts with it |
| **Administrative** | Treasury regulations (final, temporary, proposed), revenue rulings, revenue procedures, private letter rulings, notices | Final and temporary regulations carry the same binding, authoritative weight while in force (temporary regulations are issued concurrently with proposed regulations without prior notice-and-comment and expire within 3 years). Proposed regulations do not bind anyone. Revenue rulings and procedures bind the IRS and can be relied on by any taxpayer with the same facts. A private letter ruling binds the IRS only for the taxpayer who requested it |
| **Judicial** | Supreme Court, Courts of Appeals, Tax Court, district courts, Court of Federal Claims | A Supreme Court decision binds every court. A Court of Appeals decision binds the trial courts in its circuit, and the Tax Court follows the law of the circuit to which a case would be appealed |

<Picture name="kitchen-move" />

The last row matters most when two courts of appeals disagree. Here is a made-up example, rulings and all. Two hotel companies, Sun Bear Inc. in Miami and Black Bear Inc. in Denver, each move a kitchen. The court of appeals for Miami has ruled that a company can deduct such a cost in one year, and the one for Denver that it has to be spread over many years. Under the *Golsen* rule, from a [1970 Tax Court case](https://static.case.law/tc/54/html/0742-01.html), the Tax Court gives each hotel the answer of its own circuit, so it decides the same question in two ways.

The rule takes its name from Jack Golsen, who deducted \$12,441 of interest for 1962 on loans against a life insurance plan. Two courts of appeals had already ruled on such plans. The Fifth Circuit had allowed the deduction, and the Tenth Circuit had not. Golsen's appeal would go to the Tenth Circuit, so the Tax Court said that it had to follow that court, and he lost.

```drawing
id: FIG-REG-00025
# The Tax Court follows each hotel's circuit
text: A made-up example. Sun Bear Inc. is in Miami, where the court of appeals allows the deduction in one year, so the Tax Court does too. Black Bear Inc. is in Denver, where the court of appeals spreads the cost over many years, so the Tax Court spreads it.
slide: reg/2.6/split/2
buckets h=210
- ![beach-hotel] Sun Bear Inc., Miami
  - Its circuit: deduct it in one year
  - The Tax Court: __deduct it in one year__
- ![mountain-hotel] Black Bear Inc., Denver
  - Its circuit: spread it out
  - The Tax Court: __spread it out__
```

With rulings, what matters is who asked. Say that Sun Bear writes to the IRS before it files, and the IRS answers in a **private letter ruling** that it may deduct the kitchen in one year. Black Bear finds a copy, and its facts are the same. It cannot rely on the letter, which binds the IRS only for Sun Bear, but the letter still counts as authority when Black Bear weighs whether it has substantial authority. If the IRS had published the same answer as a **revenue ruling**, Black Bear could have relied on it. A revenue ruling gives way in turn to a final regulation that says otherwise, but not to a proposed one, which binds nobody.

How courts treat Treasury regulations changed in 2024. In [***Loper Bright Enterprises v. Raimondo***](https://www.supremecourt.gov/opinions/23pdf/22-451_7m58.pdf), the Supreme Court overruled the *Chevron* doctrine. Courts no longer defer to an agency's reasonable reading of an ambiguous statute; they decide for themselves what the statute means. Regulations remain highly persuasive, and courts still respect them where Congress expressly gave Treasury the authority to fill in details. But do not describe *Chevron* deference as current law.

<RealExample logos="fedex, 3m" title="Regulations struck down when the Code says otherwise">

After *Loper Bright*, federal appeals courts have invalidated Treasury regulations that conflict with the Internal Revenue Code.

In [*3M Co. v. Commissioner*](https://ecf.ca8.uscourts.gov/opndir/25/10/233772P.pdf) (2025), the Eighth Circuit rejected a regulation that let the IRS tax 3M on about \$23.7 million of royalties that Brazilian law barred its subsidiary from paying, opening its opinion with three words: "Statutes trump regulations."

In [*FedEx Corp. v. United States*](https://www.opn.ca6.uscourts.gov/opinions.pdf/26a0317p-06.pdf) (December 2026), the Sixth Circuit invalidated a regulation denying FedEx a credit for certain foreign taxes, ordering a refund of more than \$84.5 million and emphasizing that "our job as judges is to apply the law, not make policy."

</RealExample>

<Picture name="law-scale" />

For the **substantial authority** test, the regulations list what counts: the Code and other statutes; proposed, temporary, and final regulations; revenue rulings and revenue procedures; tax treaties and Treasury's explanations of them; court cases; congressional committee reports and the Joint Committee on Taxation's General Explanation (the "Blue Book"); private letter rulings and technical advice memoranda; and IRS notices, announcements, and press releases. Conclusions in treatises, journal articles, legal opinions, and opinions of other tax professionals are **not** authority, no matter how well reasoned.

<MultipleChoice id="MCQ-REG-00068">

Bear Co. wants to know whether an undisclosed position on its current-year return has substantial authority. Which of the following may Bear take into account as authority in making that judgment?

- [o] A private letter ruling the IRS issued to another taxpayer
  > A private letter ruling binds the IRS only for the taxpayer that requested it, but the regulations list private letter rulings among the authorities that count toward substantial authority.
- A leading tax treatise whose author concludes the position is correct
  > Treatises are secondary sources. The authorities a treatise cites can count, but its own conclusions do not, however well reasoned.
- A legal opinion from Bear's own tax counsel supporting the position
  > Opinions of tax professionals, including the taxpayer's own counsel, are not authority. Reliance on such advice may matter for a reasonable cause defense instead.
- A tax journal article by a former IRS official endorsing the position
  > Journal articles are not authority, whoever writes them. Only the sources the regulations list count.

Substantial authority is an objective test that weighs the authorities for a position against those against it. The regulations list what counts: the Code and other statutes; final, temporary, and proposed regulations; revenue rulings and procedures; treaties; court cases; committee reports and the Blue Book; private letter rulings and technical advice memoranda; and IRS notices, announcements, and press releases. Treatises, articles, and professional opinions are not on the list. A private letter ruling issued to another taxpayer cannot be cited as precedent and does not bind the IRS for Bear, but it still counts in the substantial authority analysis.

</MultipleChoice>

### Weighing Tax Court Decisions {/* #weighing-tax-court-decisions */}

The Tax Court issues its decisions in three forms, and they do not carry the same weight:

| Form | When It Is Used | Weight as Precedent |
|---|---|---|
| **Regular opinion** | Generally a case involving a new or important point of law, as the chief judge decides | The most weight; published by the government in the Tax Court's official reports |
| **Memorandum opinion** | The case applies settled law to its own facts | May be cited, but carries less weight than a regular opinion |
| **Summary opinion** | A small tax case, a dispute of \$50,000 or less for a year | **Not precedent** for any other case, and cannot be appealed |

The IRS also says how it will respond when it loses. After an adverse decision, it may announce **acquiescence**, meaning it accepts the conclusion and will follow it in cases with the same controlling facts, or **nonacquiescence**, meaning it disagrees and will not follow the decision for other taxpayers. A nonacquiescence does not take away the decision's weight as authority, but a taxpayer relying on it should expect the IRS to challenge the same position on audit.

> **Example:** Kodiak Partners finds two Tax Court decisions supporting its position: a regular opinion and a summary opinion in a small tax case. Only the regular opinion is precedent for Kodiak's case, and Kodiak should check whether the IRS has announced acquiescence or nonacquiescence in it.

<MultipleChoice id="MCQ-REG-00069">

While researching a position for Polar Co., its CPA finds four court decisions that support the position. Which of the following may **not** be treated as precedent for Polar's case?

- A Court of Appeals decision from the circuit where Polar is located
  > A decision of the Court of Appeals for the taxpayer's circuit is binding precedent on the trial courts in that circuit.
- A memorandum opinion of the Tax Court applying settled law
  > A memorandum opinion carries less weight than a regular opinion, but it may still be cited as precedent.
- [o] A summary opinion issued in a Tax Court small tax case
  > The Code provides that a decision in a small tax case is not treated as precedent for any other case, and it cannot be appealed.
- A regular Tax Court opinion in which the IRS has nonacquiesced
  > A nonacquiescence means the IRS will keep challenging the issue, but the decision remains precedent and authority.

The Tax Court issues regular opinions on new or important points of law, memorandum opinions that apply settled law to the facts, and summary opinions in small tax cases. Regular opinions carry the most weight, and memorandum opinions less, but both may be cited. A summary opinion in a small tax case is not precedent for any other case and cannot be appealed. A Court of Appeals decision binds the trial courts in its circuit, and an IRS nonacquiescence does not change a decision's status as authority.

</MultipleChoice>

---

## Reporting Foreign Accounts (FBAR) {/* #reporting-foreign-accounts-fbar */}

<Picture name="passport" />

A U.S. person (a citizen, resident, or domestic entity) with a financial interest in, or signature authority over, **foreign financial accounts** must file a **Report of Foreign Bank and Financial Accounts (FBAR)**, FinCEN Form 114, if the **aggregate** value of those accounts exceeds **\$10,000** at any time during the calendar year.

- The FBAR is filed electronically with the **Financial Crimes Enforcement Network (FinCEN)**, not with the tax return, although the IRS enforces it.
- It is due **April 15**, with an automatic extension to **October 15**.
- The \$10,000 threshold applies to the total of all foreign accounts, not to each account.
- Under FinCEN's current position, a foreign account that holds **only virtual currency** is not reportable on the FBAR. FinCEN has said it intends to propose changing this.

> **Example:** Priya, a U.S. citizen, has two bank accounts in India with peak balances of \$7,000 and \$5,000. Neither account alone exceeds \$10,000, but the aggregate of \$12,000 does, so Priya must file an FBAR.

| Violation | Penalty |
|---|---|
| **Non-willful** | Up to \$10,000 per violation (adjusted for inflation). The Supreme Court held in 2023 that the penalty applies per report, not per account. No penalty applies if the violation was due to **reasonable cause** and the account balance was properly reported, a defense that a willful violation does not have |
| **Willful** | The greater of \$100,000 (adjusted for inflation) or 50% of the account balance at the time of the violation |
| **Criminal** | Fines and imprisonment for willful violations |

:::info[Real-world example: Bittner v. United States (2023)]

Alexandru Bittner non-willfully filed five annual FBARs late covering 272 foreign bank accounts. The IRS treated each omitted account as a separate violation and assessed \$2.72 million in penalties. The Supreme Court [disagreed](https://www.supremecourt.gov/opinions/22pdf/21-1195_h3ci.pdf), holding that a non-willful violation is the failure to file a timely, accurate annual report rather than each individual account, reducing Bittner's penalty to \$50,000 (\$10,000 per report).

:::

<RealExample logos="ty" title="A foreign account that was not reported">

<Picture name="mountain-safe" />

A willful violation can cost far more than the tax. Ty Warner, who created Beanie Babies, hid money in a Swiss bank and evaded \$5.6 million of U.S. tax. Warner pleaded guilty to tax evasion, paid back the tax, and [paid a separate penalty of \$53.6 million](https://static.case.law/f3d/792/html/0847-01.html) for not reporting the account. That was half of its highest balance in 2008, and almost ten times the tax.

</RealExample>

The FBAR is separate from **Form 8938**, which certain taxpayers attach to their income tax return to report specified foreign financial assets above higher thresholds. A taxpayer may have to file both.

:::warning

The FBAR is frequently tested. Remember two points: the threshold is based on the **aggregate** of all foreign accounts, and the report goes to **FinCEN**, not to the IRS with the return.

:::

<MultipleChoice id="MCQ-REG-00070">

Derek, a U.S. citizen, has two savings accounts at banks in Canada. During the current year, the highest balance in one account was \$7,000 and in the other \$6,000. At December 31, the balances were \$3,000 and \$4,000. Which of the following statements about Derek's FBAR obligation is correct?

- He need not file, because neither account exceeded \$10,000.
  > The threshold applies to the total of all foreign accounts, not to each account. Together the accounts reached \$13,000.
- He need not file, because his year-end total was under \$10,000.
  > The test is whether the aggregate value exceeded \$10,000 at any time during the year, not the balance at year-end.
- [o] He must file FinCEN Form 114 electronically with FinCEN.
  > The maximum values of his foreign accounts total \$13,000, more than \$10,000, so he must file the FBAR, which goes electronically to FinCEN.
- He must file FinCEN Form 114 with his Form 1040.
  > The FBAR is filed separately with FinCEN, not with the income tax return. Form 8938 is the form attached to the return.

A U.S. person with a financial interest in foreign financial accounts must file an FBAR when the aggregate value of those accounts exceeds \$10,000 at any time during the calendar year. Derek adds the maximum value of each account, \$7,000 + \$6,000 = \$13,000, so he must file, even though no single account and neither year-end balance exceeded \$10,000. He files FinCEN Form 114 electronically with FinCEN by April 15, with an automatic extension to October 15.

```drawing
id: FIG-REG-00757
# The highest balances count, added together
text: Bars to compare. Highest in the year: $13,000: $7,000, $6,000 and $10,000. At December 31: $7,000: $3,000 and $4,000.
stack max=13000 Highest in the year: $13,000
- green 7000 $7,000
- green 6000 $6,000
- (mark) 10000 $10,000
stack max=13000 At December 31: $7,000
- gray 3000 $3,000
- gray 4000 $4,000
```

</MultipleChoice>

### Financial Interest and Signature Authority {/* #financial-interest-and-signature-authority */}

The FBAR reaches more than the accounts a person owns outright. A U.S. person counts every foreign financial account in which the person has either of two connections:

- **Financial interest.** The person is the owner of record or holds legal title, even for someone else's benefit, or an agent or nominee holds the account for the person. A person also has a financial interest in the accounts of a corporation in which the person owns, directly or indirectly, **more than 50%** of the vote or value, and of a partnership in which the person owns more than 50% of the profits or capital.
- **Signature authority.** The person can control the disposition of money or other assets in the account by direct communication with the financial institution, alone or together with someone else. An employee with signature authority over an employer's foreign account must file even though the employee owns none of it. Exceptions cover officers and employees of certain banks, other regulated financial institutions, and publicly traded companies.

<Picture name="ledger" />

A person who must file also keeps records of each account, including its name, number, institution, type, and maximum value during the year, for **5 years**.

> **Example:** Taylor is the controller of Bear Co., a privately held U.S. corporation, and can sign checks on Bear's bank account in Mexico, whose balance peaked at \$45,000. She owns no Bear stock. Bear must file an FBAR because it owns the account, and Taylor must file one too because of her signature authority.

<MultipleChoice id="MCQ-REG-00071">

Each of the following U.S. citizens has a connection to a foreign financial account whose value exceeded \$10,000 during the current year, and none has any other foreign account. Which of them must file an FBAR?

- [o] Jordan, who owns 60% of a U.S. corporation that holds the account and cannot sign on it
  > An owner of more than 50% of the vote or value of a corporation has a financial interest in the corporation's foreign accounts, whether or not the owner can sign on them.
- Kai, who owns 40% of a U.S. corporation that holds the account and cannot sign on it
  > An owner of 50% or less of a corporation has no financial interest in its accounts, and Kai has no signature authority either.
- Lee, whose wife holds the account in her own name alone and has given him no authority over it
  > A spouse's separately owned account is not the other spouse's. Lee is not the owner of record, owns nothing through an entity, and cannot sign on the account.
- Morgan, whose only foreign account holds nothing but virtual currency
  > Under FinCEN's current position, a foreign account that holds only virtual currency is not reportable on the FBAR.

A U.S. person counts every foreign financial account in which the person has a financial interest or signature authority. A financial interest includes the accounts of a corporation in which the person owns, directly or indirectly, more than 50% of the vote or value. Jordan owns 60% of the corporation, so its account counts for Jordan, and because its value exceeded \$10,000, Jordan must file even without signature authority. Kai's 40% interest is not enough, Lee has no interest in his wife's separate account, and an account holding only virtual currency is not currently reportable.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Rule |
|---|---|
| Audits | Correspondence (mail), office (IRS office), and field (taxpayer's location); math error notices give 60 days to request abatement |
| Appeals and notices | 30-day letter invites an Appeals conference (hazards-of-litigation settlements; Form 870 waives assessment restrictions); 90-day letter (150 days abroad) is required before assessing an income tax deficiency |
| Trial courts | Tax Court (no prepayment, no jury; small tax cases up to \$50,000 are final and non-precedential); District Court (pay first, jury available); Court of Federal Claims (pay first, no jury, appeals to Federal Circuit) |
| Statute of limitations | Assessment: 3 years (later of due date or filing), 6 years (more than 25% gross income omission), no limit (fraud or no return), or extended by Form 872; refunds: later of 3 years from filing (early returns count from due date) or 2 years from payment (non-filers limited to 2 years) |
| Return positions | Undisclosed: substantial authority (~40%); disclosed on Form 8275: reasonable basis (~20%), not available for tax shelters; tax shelters require substantial authority plus reasonable belief of more likely than not (more than 50%) |
| Substantiation | Taxpayers bear the burden of proof; *Cohan* estimation barred for travel, business gifts, and listed property; all cash charity gifts need bank/charity record, gifts of \$250 or more need contemporaneous written acknowledgment, noncash gifts over \$5,000 need qualified appraisal (publicly traded stock exempt) |
| Late penalties | FTF: 5%/month (max 25%; fraudulent FTF 15%/month, max 75%; over-60-day minimum); FTP: 0.5%/month (max 25%; 0.25% installment plan, 1% after levy notice); FTF on the tax unpaid at the due date, FTP on what is still unpaid each month; FTF reduced to 4.5% when both run (combined ceiling 47.5%); extension extends filing, not payment |
| Accuracy, fraud, and interest | Accuracy-related: 20% (40% gross valuation; 30% for a listed or other tax-avoidance transaction that was not disclosed); civil fraud: 75% (clear and convincing evidence, no overlap on same dollars); erroneous refund claim: 20%; frivolous return: \$5,000; interest compounds daily from original due date (reasonable cause never excuses interest; IRS gets 45 days interest-free on refunds) |
| Authoritative hierarchy | Code, Constitution, and treaties sit above final and temporary regulations (equal binding weight while temporary regs are in force, up to 3 years), then revenue rulings and procedures, then private letter rulings (bind IRS only for requester, count toward substantial authority); *Golsen* rule governs Tax Court circuit splits; *Loper Bright* (2024) overruled *Chevron* |
| FBAR (FinCEN Form 114) | Aggregate foreign accounts over \$10,000 at any time during year; due April 15 (automatic extension to October 15) to FinCEN; financial interest (over 50% entity ownership) or signature authority; 5-year recordkeeping; non-willful penalty up to \$10,000 per report (*Bittner*), willful penalty greater of \$100,000 or 50% of balance |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00072">

After an examination, Polar Co. receives a 30-day letter proposing \$120,000 of additional income tax, and it asks for a conference with the IRS Independent Office of Appeals. Which of the following is correct?

- Appeals is part of the examination function that proposed the adjustments
  > The Independent Office of Appeals is separate from the examination function.
- [o] Appeals may settle the case based on its view of the hazards of litigation
  > Appeals may settle a case based on its estimate of how likely the IRS is to win in court.
- Polar must go through Appeals before it may petition the Tax Court
  > Appeals is optional. A taxpayer who does not settle, or never asks for a conference, receives a notice of deficiency and may petition the Tax Court within 90 days.
- The 30-day letter is the statutory notice that lets Polar petition the Tax Court
  > The 30-day letter is an administrative step. The statutory notice of deficiency, the 90-day letter, is what opens the Tax Court.

The 30-day letter tells the taxpayer about the proposed changes and the right to appeal; it is an administrative step, not a statutory notice. The Independent Office of Appeals is separate from the examination function and may settle a case based on the hazards of litigation. Going to Appeals is optional: if Polar does not settle, or never asks for a conference, the IRS issues a statutory notice of deficiency, and Polar may petition the Tax Court within 90 days.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00073">

Taylor receives a statutory notice of deficiency for \$35,000 of current-year income tax. Within 90 days she petitions the U.S. Tax Court and elects the small tax case procedure. The Tax Court decides against her. Which of the following is correct?

- She may appeal to the U.S. district court for the district where she lives
  > District courts are trial courts. They do not hear appeals from the Tax Court, and a small tax case decision cannot be appealed at all.
- She may appeal to the U.S. Court of Appeals for her circuit
  > A regular Tax Court decision is appealed to the taxpayer's circuit, but electing the small tax case procedure gave up that right.
- She may appeal to the Court of Appeals for the Federal Circuit
  > The Federal Circuit hears appeals from the Court of Federal Claims, not the Tax Court, and this decision cannot be appealed anywhere.
- [o] She may not appeal, because small tax case decisions are final
  > The small tax case procedure, available for disputes of \$50,000 or less for a year, is informal, and its decisions cannot be appealed.

A taxpayer with a dispute of \$50,000 or less for a year may elect the Tax Court's small tax case procedure. It is informal, but its decisions cannot be appealed. Had Taylor used the regular procedure, she could have appealed to the U.S. Court of Appeals for her circuit. The Federal Circuit hears appeals from the Court of Federal Claims, and district courts are trial courts, not appellate courts.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00074">

Bear Co. filed its 2019 income tax return on time in 2020. The return was fraudulent and understated its tax by \$40,000, all of it due to fraud. In 2027, the IRS discovers the fraud and can prove it by clear and convincing evidence. What is the total of the tax and the civil fraud penalty that the IRS may now assess for 2019?

- \$0
  > This applies the 3-year or 6-year assessment period, both of which have run. For a fraudulent return, there is no time limit.
- \$40,000
  > This assesses the tax but not the civil fraud penalty. The penalty, 75% of the underpayment due to fraud, may also be assessed at any time.
- \$48,000
  > This adds the 20% accuracy-related penalty. Once fraud is proved, the 75% civil fraud penalty applies to the fraudulent underpayment instead.
- [o] \$70,000
  > With no time limit for a fraudulent return, the IRS may assess the \$40,000 of tax plus a civil fraud penalty of 75% × \$40,000 = \$30,000.

The assessment period has no limit when a return is fraudulent, so the passing of the 3-year and 6-year periods does not protect Bear. Once the IRS proves fraud by clear and convincing evidence, the civil fraud penalty is 75% of the underpayment attributable to fraud: 75% × \$40,000 = \$30,000, and the accuracy-related penalty cannot apply to the same dollars. The IRS may assess \$40,000 + \$30,000 = \$70,000, plus interest.

```drawing
id: FIG-REG-00761
# For a fraudulent return, the time never runs out
text: A timeline. 2020: Bear files. 2023: 3 years. 2026: 6 years. 2027: Fraud found. A period: No time limit. The $40,000 of tax and 75% of it, $30,000, come to $70,000.
timeline 0..8 pad=60
- 0 w=300 2020 ;; Bear files
- 3 w=300 2023 ;; 3 years
- 6 w=300 2026 ;; 6 years
- 7 w=300 __2027__ ;; Fraud found
- span green 0..8 No time limit
small The $40,000 of tax and 75% of it, $30,000, come to $70,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00075">

Casey, a single taxpayer who does not claim the qualified business income deduction, reported tax of \$80,000 on her current-year return. An IRS examination determines that her correct tax is \$100,000. Of the \$20,000 understatement, \$6,000 comes from a position that had substantial authority, and the rest from positions that had neither substantial authority nor disclosure. None of the understatement involves a tax shelter, and Casey was not negligent. What is her accuracy-related penalty?

- \$800
  > This applies 20% only to the \$4,000 by which the \$14,000 understatement exceeds the \$10,000 threshold. Once the understatement is substantial, the penalty applies to all of it.
- \$1,200
  > This penalizes the \$6,000 that had substantial authority. That is the part removed from the understatement; the penalty reaches the \$14,000 that lacked it.
- [o] \$2,800
  > Removing the \$6,000 with substantial authority leaves a \$14,000 understatement, which exceeds the greater of 10% × \$100,000 or \$5,000. The penalty is 20% × \$14,000.
- \$4,000
  > This applies 20% to the whole \$20,000. Items with substantial authority are removed from the understatement before it is tested and penalized.

Items with substantial authority, and adequately disclosed items with a reasonable basis, are removed from the understatement first: \$20,000 - \$6,000 = \$14,000. For an individual who does not claim the QBI deduction, an understatement is substantial if it exceeds the greater of 10% of the correct tax (\$10,000) or \$5,000. \$14,000 exceeds \$10,000, so the 20% penalty applies to the whole \$14,000, which is \$2,800. Casey was not negligent, so no penalty applies to the \$6,000.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00076">

Lee donated a painting to an art museum, a qualified charity, and wants to deduct its \$8,000 fair value on her current-year return. She has the museum's contemporaneous written acknowledgment of the gift and an auction catalog listing similar paintings at \$7,000 to \$9,000, but no other evidence. Which of the following is correct about her substantiation?

- [o] It is not adequate, because she has no qualified appraisal
  > A noncash contribution of more than \$5,000 generally needs a qualified appraisal, and an auction catalog is not one.
- It is adequate, because she has the charity's written acknowledgment
  > A contemporaneous written acknowledgment is required for gifts of \$250 or more, but a noncash gift over \$5,000 also generally needs a qualified appraisal.
- It is adequate, because the auction catalog supports the \$8,000 value
  > Prices of similar works may support a value, but they do not replace the qualified appraisal that a noncash gift over \$5,000 generally requires.
- It is not adequate, because a gift of \$250 or more needs a canceled check
  > A canceled check documents a cash gift, and even then a gift of \$250 or more needs the charity's written acknowledgment. What Lee lacks is a qualified appraisal.

Charitable contributions of \$250 or more need a contemporaneous written acknowledgment from the charity, and Lee has one. A noncash contribution of more than \$5,000 also generally needs a qualified appraisal. An auction catalog listing similar works is not an appraisal, so Lee's \$8,000 deduction is not adequately substantiated.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00077">

Derek earned \$70,000 of wages as an employee in the current year. He files a return reporting no wages and attaches Form 8275 explaining his view that wages are not income, a position the IRS has identified as frivolous. Which of the following is correct?

- His disclosure on Form 8275 protects him from any penalty
  > Disclosure lowers the standard a position must meet to reasonable basis. It cannot save a frivolous position, which falls below even that.
- [o] He is subject to the \$5,000 frivolous return penalty despite the disclosure
  > A return based on a frivolous position draws a \$5,000 penalty, and disclosing the position does not help.
- He is subject only to the 20% accuracy-related penalty, because he disclosed the position
  > Disclosure does not protect a position with no reasonable basis, and a frivolous return also draws the separate \$5,000 frivolous return penalty.
- He is subject to a penalty only if the IRS proves fraud by clear and convincing evidence
  > Clear and convincing evidence is the IRS's burden for the civil fraud penalty. The frivolous return penalty does not require proof of fraud.

A frivolous position sits below the bottom rung of the ladder of return positions. Disclosure on Form 8275 lowers the standard a position must meet to reasonable basis, but it cannot save a position that lacks one, and it cannot save a frivolous one. A return based on a frivolous position, such as the claim that wages are not income, draws a \$5,000 frivolous return penalty. Derek may also face the accuracy-related penalty on his underpayment, because his disclosed position has no reasonable basis.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00078">

Grizzly Inc. is litigating a deficiency that turns on a final Treasury regulation interpreting an ambiguous provision of the Internal Revenue Code. Congress did not expressly authorize Treasury to define the term at issue. How should the court decide what the provision means?

- It must defer to the regulation if Treasury's reading of the statute is reasonable
  > This was the *Chevron* doctrine, which the Supreme Court overruled in *Loper Bright Enterprises v. Raimondo* in 2024.
- It must follow the regulation, because final regulations bind every court
  > Final regulations carry the highest weight among administrative sources alongside temporary regulations while in force, and courts respect them, but they do not bind a court on what a statute means.
- [o] It decides for itself what the statute means, without deferring to Treasury
  > Since *Loper Bright*, courts decide the meaning of an ambiguous statute themselves. The regulation may persuade the court, but the court does not defer to it.
- It must follow any revenue ruling on the issue rather than the regulation
  > Revenue rulings carry less weight than regulations, and they do not bind courts.

In *Loper Bright Enterprises v. Raimondo* (2024), the Supreme Court overruled the *Chevron* doctrine. Courts no longer defer to an agency's reasonable reading of an ambiguous statute; they decide for themselves what the statute means. Treasury regulations remain highly persuasive, and courts still respect them where Congress expressly gave Treasury the authority to fill in details, but Congress gave no such authority here. The Code controls over any regulation or ruling that conflicts with it.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00079">

Alex, a U.S. citizen, non-willfully failed to file an FBAR for the current year. The report would have listed five foreign bank accounts, each with a maximum value of \$30,000 during the year. Ignoring inflation adjustments, what is the maximum non-willful FBAR penalty Alex faces for the year?

- [o] \$10,000
  > The non-willful penalty is up to \$10,000 per violation, and the Supreme Court held in 2023 that a violation is the failure to file a report, not each account on it.
- \$50,000
  > This charges \$10,000 for each of the five accounts. The non-willful penalty applies per report, not per account.
- \$75,000
  > This takes 50% of the \$150,000 total of the balances, part of the formula for the willful penalty. Alex's failure was not willful.
- \$100,000
  > This is the floor of the willful penalty, the greater of \$100,000 or 50% of the balance. Alex's failure was not willful.

A non-willful failure to file an FBAR carries a penalty of up to \$10,000 per violation, adjusted for inflation, and in 2023 the Supreme Court held that the penalty applies per report, not per account. Alex failed to file one report, so the maximum is \$10,000, however many accounts it would have listed. The willful penalty, the greater of \$100,000 or 50% of the account balance, does not apply.

```drawing
id: FIG-REG-00766
# One missing report is one violation
text: Bars to compare. One penalty for each report: $10,000. Not one for each account: $10,000, $10,000, $10,000, $10,000 and $10,000.
stack max=50000 One penalty for each report
- green 10000 __$10,000__
stack max=50000 Not one for each account
- gray 10000 $10,000
- gray 10000 $10,000
- gray 10000 $10,000
- gray 10000 $10,000
- gray 10000 $10,000
```

</MultipleChoice>
