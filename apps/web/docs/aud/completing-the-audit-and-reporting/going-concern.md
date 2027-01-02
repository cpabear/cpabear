---
uid: aud-going-concern
description: "Going concern: substantial doubt, the look-ahead period, management's plans, and the audit report. Free AUD chapter with practice questions."
---

# Going Concern

<Picture name="aud/12.3/opening" />

Financial statements are normally prepared on the assumption that the entity will keep operating: it will sell its inventory in the ordinary course and pay its debts as they come due, rather than being forced to liquidate. When that assumption is in question, users need to know, and the auditor has to decide whether the doubt is real and whether the financial statements say enough about it. This chapter covers the look-ahead period (where AICPA and PCAOB standards differ), the procedures that surface going concern problems, the conditions that raise doubt, the evaluation of management's plans, and the reporting that results. AICPA auditing standards (GAAS) govern nonissuers and PCAOB standards govern issuers.

---

## Management's Evaluation and the Auditor's {/* #managements-evaluation-and-the-auditors */}

Under U.S. GAAP (ASC 205-40), **management** must evaluate whether conditions and events, considered in the aggregate, raise **substantial doubt** about the entity's ability to continue as a going concern. Substantial doubt exists when it is **probable** that the entity will be unable to meet its obligations as they become due within the look-ahead period. Management must disclose when substantial doubt exists, and also when substantial doubt was raised but its plans alleviate it.

**Example.** Koala Inc.'s statements are available to be issued on March 15. On that day it has \$900,000 of cash. It pays out \$70,000 a month more than it takes in, and it owes \$400,000 on a loan due November 15. By then \$560,000 of the cash is gone, so \$340,000 is left, \$60,000 less than it owes. Another four months bring the shortfall to \$340,000 by the next March 15. Unless something changes, Koala will probably be unable to pay what it owes within the year, which is substantial doubt.

```drawing
id: FIG-AUD-00326
# Koala's cash runs out when the loan comes due
text: A line of Koala Inc.'s cash over the year from March 15. It falls by $70,000 a month from $900,000 to $340,000 on November 15, drops to $60,000 below zero when the $400,000 loan comes due that day, and ends $340,000 below zero the next March 15.
slide: aud/12.3/cash
chart h=600 x=0..12 y=-400000..1000000:200000 $ xt="0 March 15, 4 July 15, 8 November 15, 12 March 15"
- hline gray 0
- area gray 8,0 8,-60000 12,-340000 12,0
- line dark 0,900000 8,340000 8,-60000 12,-340000
- (ring) dot dark 0,900000 at=0.55,960000 ;; $900,000
- note 4.4,700000 ;; $70,000 less a month
- arrow 9,625000 8,340000 ;; $340,000
- arrow 5.75,-265000 8,-60000 bend=0.3 ;; The loan comes due
- (ring) dot dark 12,-340000 at=8.9,-370000 ;; $340,000 short
[phone]
chart h=560 x=0..12 y=-400000..1000000:200000 $ xt="0 March, 8 Nov., 12 March"
- hline gray 0
- area gray 8,0 8,-60000 12,-340000 12,0
- line dark 0,900000 8,340000 8,-60000 12,-340000
- (ring) dot dark 0,900000 at=0.6,960000 ;; $900,000
- note 8.4,340000 ;; $340,000
text Cash falls by $70,000 a month. On November 15, a $400,000 loan comes due, and by the next March, Koala is $340,000 short.
```

<RealExample logos="wework" title="From substantial doubt to bankruptcy in three months">

<Picture name="aud/12.3/coworking" />

WeWork, which rents out shared offices and was [valued at \$47 billion in 2019](https://www.nbcnews.com/business/business-news/wework-bankruptcy-chapter-11-rcna123943), reached this point in 2023. Its [results for the second quarter](https://www.wework.com/ideas/newsroom-landing-page/wework-reports-second-quarter-2023-results) showed a loss of \$397 million and \$205 million of cash. Its Form 10-Q, filed on August 8, said that "substantial doubt exists about the Company's ability to continue as a going concern." Three months later, on November 6, it [filed for bankruptcy](https://www.pbs.org/newshour/nation/wework-files-for-bankruptcy-in-stunning-turn-for-company-once-valued-at-nearly-50-billion).

</RealExample>

The **auditor** evaluates whether substantial doubt exists and whether the disclosures are adequate. For nonissuers, the auditor considers going concern during risk assessment (including whether management has made a preliminary evaluation), evaluates management's evaluation, and stays alert to new conditions throughout the audit. For issuers, PCAOB standards base the evaluation on the procedures performed for other audit objectives; the auditor does not need to design procedures solely to look for going concern problems. In both cases the auditor is not predicting the future. The auditor is judging whether the evidence available up to the report date points to probable trouble within the look-ahead period.

<MultipleChoice id="MCQ-AUD-00831">

Honeycomb & Hollow LLP audits Grizzly Industries, an issuer, under PCAOB standards. Grizzly has been profitable for ten years and has no debt maturing in the next two years. Which of the following statements about the going concern evaluation in this audit is correct?

- [o] The auditor's evaluation rests on procedures performed for other objectives
  > PCAOB standards base the auditor's evaluation on the procedures performed for other audit objectives. The auditor need not design procedures solely to look for going concern problems.
- The auditor must design procedures solely to search for going concern problems
  > PCAOB standards do not require such procedures for issuers. The evaluation draws on evidence from procedures performed for other audit objectives.
- Grizzly's management need not evaluate going concern, since the auditor does
  > ASC 205-40 requires management itself to evaluate whether substantial doubt exists. The auditor evaluates whether substantial doubt exists and whether the disclosures are adequate; it does not replace management's evaluation.
- Substantial doubt exists if it is reasonably possible Grizzly cannot pay its debts
  > The threshold is probable, not reasonably possible: substantial doubt exists when it is probable that the entity will be unable to meet its obligations as they become due within the look-ahead period.

Under ASC 205-40, management evaluates whether conditions and events, considered in the aggregate, raise substantial doubt, which exists when it is probable that the entity will be unable to meet its obligations as they become due within the look-ahead period. The auditor then evaluates whether substantial doubt exists and whether the disclosures are adequate. For an issuer, PCAOB standards base that evaluation on procedures performed for other audit objectives and do not require procedures designed solely to find going concern problems. For a nonissuer, AICPA auditing standards (GAAS) have the auditor consider going concern during risk assessment, evaluate management's evaluation, and stay alert throughout the audit.

</MultipleChoice>

### What Management Must Disclose {/* #what-management-must-disclose */}

<Picture name="aud/12.3/notes" />

ASC 205-40 also sets out what the notes must say once conditions raise substantial doubt, and the content depends on whether management's plans resolve it. In both cases the notes give users enough to understand three things: the **principal conditions or events** that raised substantial doubt, before considering management's plans; **management's evaluation** of how significant those conditions are to the entity's ability to meet its obligations; and **management's plans**.

When the plans **alleviate** the doubt, the notes describe the plans that alleviated it, and they do not say that substantial doubt exists, because after the plans it does not. When the plans **do not alleviate** the doubt, the notes must also include a statement that there is substantial doubt about the entity's ability to continue as a going concern within one year after the date the financial statements are issued (or available to be issued), and they describe the plans intended to mitigate the conditions. The auditor evaluates these disclosures in either case, because inadequate disclosure is a departure from GAAP.

<Picture name="aud/12.3/bank" />

**Example.** Panda Industries, a nonissuer, lost its largest customer and has a \$5,000,000 loan due in eight months. Before the statements are issued, a bank signs a commitment to refinance the loan over five years, and management concludes that the refinancing alleviates substantial doubt. Panda's notes describe the lost customer and the maturing loan, management's evaluation of their significance, and the refinancing. They do not state that substantial doubt exists. Had there been no commitment and no other workable plan, the notes would also have had to state that there is substantial doubt about Panda's ability to continue as a going concern within one year after the date the statements are issued.

```drawing
id: FIG-AUD-00327
# What Panda's notes say, with the bank's commitment and without it
text: A table under U.S. GAAP. With the refinancing or without it, Panda's notes describe the lost customer and the maturing loan, how significant they are, and management's plans. Only without a commitment, when the doubt remains, do they state that there is substantial doubt.
slide: aud/12.3/notes/2
table Panda's notes cover | Doubt alleviated | Doubt remains
- The lost customer and the loan | Yes | Yes
- How significant they are | Yes | Yes
- Management's plans | Yes | Yes
- A statement of substantial doubt | No | __Yes__
```

<MultipleChoice id="MCQ-AUD-00832">

Recurring losses and a \$4,000,000 loan maturing in six months raise substantial doubt about Cub Entertainment's ability to continue as a going concern. Management concludes that the owner's new \$5,000,000 equity investment alleviates the doubt. What must the notes include?

- A statement that substantial doubt exists about Cub's ability to continue
  > That statement is required only when management's plans do not alleviate the doubt. Here they do, so the notes do not say that substantial doubt exists.
- The auditor's conclusion about whether substantial doubt exists
  > The notes are management's disclosures. The auditor's conclusion belongs in the auditor's report, not in the financial statements.
- No going concern disclosure, because management's plans alleviated the doubt
  > Alleviating the doubt does not remove the disclosure requirement. ASC 205-40 requires disclosure once conditions raise substantial doubt, whether or not the plans alleviate it.
- [o] The conditions that raised the doubt and the plans that alleviated it
  > When the plans alleviate substantial doubt, the notes describe the principal conditions that raised it, management's evaluation of their significance, and the plans that alleviated it.

Under ASC 205-40, once conditions raise substantial doubt, disclosure is required whether or not management's plans alleviate it. When the plans alleviate the doubt, as Cub's new equity does, the notes describe the principal conditions that raised substantial doubt (the recurring losses and the maturing loan), management's evaluation of their significance, and the plans that alleviated the doubt. Only when the doubt is not alleviated must the notes also state that there is substantial doubt about the entity's ability to continue as a going concern within one year after the date the statements are issued or available to be issued.

</MultipleChoice>

---

## The Look-Ahead Period {/* #the-look-ahead-period */}

The two standard setters look ahead from different starting points.

| Framework or standard | Look-ahead period |
|---|---|
| **Nonissuer under U.S. GAAP** (AICPA auditing standards, applying ASC 205-40) | **One year after the date the financial statements are issued** (or available to be issued) |
| **Issuer** (PCAOB standards) | A reasonable period, **not to exceed one year beyond the date of the financial statements** being audited (the balance sheet date) |
| **Governmental entity** (GASB) | **Twelve months beyond the financial statement date**, plus information already known about conditions shortly after that period |

AICPA auditing standards (GAAS) look to the period the financial reporting framework requires. If the framework sets no period, GAAS uses one year after the date the financial statements are issued or available to be issued.

**Example.** For a December 31, Year 1 year-end with financial statements issued on March 15, Year 2, a nonissuer's evaluation under U.S. GAAP runs through **March 15, Year 3**. An issuer's evaluation under PCAOB standards runs through **December 31, Year 2**. (Management of an issuer still applies the GAAP period in its own evaluation and disclosures, and the auditor evaluates whether those disclosures are adequate.)

```drawing
id: FIG-AUD-00328
# One year, but from which day?
text: A timeline from late Year 1 to early Year 3. A nonissuer's evaluation under AICPA standards and U.S. GAAP runs one year from the issue date, March 15, Year 2, to March 15, Year 3. An issuer's auditor under PCAOB standards looks no further than one year from the balance sheet date, December 31, Year 2. Under the GASB, a government also looks to December 31, Year 2, plus what is already known about shortly after.
slide: aud/12.3/window
timeline -1.6..15.8 pad=0 down=88
- year gray -1.6..0 Year 1
- year gray 0..12 Year 2
- year gray 12..15.8 Year 3
- -0.01 w=230 December 31 ;; Balance sheet
- 2.5 w=230 March 15 ;; Issued
- 11.99 w=230 December 31
- 14.5 w=230 March 15
- span green 2.5..14.5 Nonissuer: one year from issue (AICPA, U.S. GAAP)
- span gray row=2 0..12 Issuer's auditor: up to a year from the balance sheet (PCAOB)
- span gray row=3 0..12 Government: 12 months, and a little beyond (GASB)
```

<MultipleChoice id="MCQ-AUD-00833">

The auditor's report on the December 31, Year 1, financial statements of Grizzly Industries, an issuer, is dated February 28, Year 2, and the statements are issued on March 10, Year 2. Under PCAOB standards, through what date, at most, does the going concern look-ahead period extend?

- February 28, Year 2
  > This is the report date, when the auditor stops gathering evidence. The look-ahead period reaches up to a year into the future, well past the report date.
- [o] December 31, Year 2
  > PCAOB standards use a reasonable period not to exceed one year beyond the date of the financial statements being audited: December 31, Year 1, plus one year.
- February 28, Year 3
  > This counts one year from the report date. Neither the PCAOB nor the AICPA measures the look-ahead period from the report date.
- March 10, Year 3
  > This is one year after the statements are issued, the period ASC 205-40 sets for management and GAAS applies to a nonissuer's auditor. Grizzly is an issuer, so its auditor's evaluation uses the PCAOB period.

The two auditing standards look ahead from different starting points. For a nonissuer under U.S. GAAP, AICPA auditing standards (GAAS) use the framework's period, one year after the date the financial statements are issued or available to be issued, which with these dates would run to March 10, Year 3. For an issuer, PCAOB standards use a reasonable period not to exceed one year beyond the date of the financial statements, so Grizzly's auditor looks ahead to December 31, Year 2, at most. Grizzly's management still applies the GAAP period in its own evaluation and disclosures, and the auditor evaluates whether those disclosures are adequate.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00834">

Bear City follows GASB standards. The auditor's report on its June 30, Year 1, financial statements is dated November 30, Year 1, and the statements are issued on December 15, Year 1. Through what date does the look-ahead period for going concern generally extend?

- December 15, Year 1
  > This is the date the statements are issued, which ends the period for evaluating subsequent events. The going concern evaluation looks ahead well beyond it.
- [o] June 30, Year 2
  > GASB standards look ahead twelve months beyond the financial statement date, June 30, Year 1, and also take into account information already known about conditions shortly after that period.
- November 30, Year 2
  > This counts one year from the report date. No standard measures the look-ahead period from the date of the auditor's report.
- December 15, Year 2
  > This is one year after the statements are issued, the period ASC 205-40 sets for nongovernmental entities under U.S. GAAP. A government follows the GASB's period.

AICPA auditing standards (GAAS) use the look-ahead period that the applicable financial reporting framework sets. For a nongovernmental entity under U.S. GAAP, that is one year after the date the financial statements are issued or available to be issued; for an issuer's auditor under PCAOB standards, it is a reasonable period not exceeding one year beyond the balance sheet date. GASB standards use twelve months beyond the financial statement date, plus information currently known about conditions shortly after that period, so Bear City's evaluation looks ahead to June 30, Year 2.

```drawing
id: FIG-AUD-01304
# A government's year starts at the balance sheet date
text: A timeline. Bear City's look-ahead period runs from June 30, Year 1, the date of the statements, to June 30, Year 2. A company under U.S. GAAP would instead look from the issue date, December 15, Year 1, to December 15, Year 2.
timeline 0..19 pad=40
- 0 w=300 June 30, Year 1 ;; The statements
- 5.5 w=260 December 15 ;; Issued
- 12 w=300 __June 30, Year 2__
- 17.5 w=260 December 15
- span green 0..12 Bear City
- span gray row=2 5.5..17.5 A company under U.S. GAAP
```

</MultipleChoice>

### When Management's Evaluation Falls Short {/* #when-managements-evaluation-falls-short */}

<Picture name="aud/12.3/telescope" />

For a nonissuer, the auditor's evaluation covers the same period as management's, the period the framework requires. Sometimes management's own evaluation does not reach that far, often because it looked ahead twelve months from the balance sheet date out of habit, and sometimes management has not evaluated going concern at all. AICPA auditing standards (GAAS) tell the auditor what to do. If management's evaluation covers less than the required period, the auditor requests that management extend it to the full period. If conditions or events have been identified and management has not yet made an evaluation, the auditor requests that management make one. Either way, the evaluation stays management's: the auditor evaluates it but does not prepare it.

If management is unwilling to make or extend its evaluation when the auditor requests it, the auditor considers the implications for the report. Without management's evaluation, the auditor may be unable to obtain sufficient appropriate evidence about going concern. That is a scope limitation, which leads to a qualified opinion if the possible effects are material but not pervasive, or a disclaimer of opinion if they are pervasive.

**Example.** Sloth Security, a nonissuer, has a December 31, Year 1, year-end, and its statements will be available to be issued on March 20, Year 2. Management's evaluation runs only through December 31, Year 2. The auditor asks management to extend it through March 20, Year 3, one year after the date the statements are available to be issued, which is the period ASC 205-40 requires. If management declined, the auditor would weigh whether it could still obtain sufficient appropriate evidence for its opinion.

<MultipleChoice id="MCQ-AUD-00835">

Kodiak Partners, a nonissuer, will have its December 31, Year 1, financial statements available to be issued on March 15, Year 2. Management's going concern evaluation looks ahead only through December 31, Year 2. What should the auditor do?

- [o] Request that management extend its evaluation through March 15, Year 3
  > For a nonissuer under U.S. GAAP, the evaluation covers one year after the date the statements are available to be issued. When management's evaluation is shorter, the auditor asks management to extend it.
- Accept it, because it covers one year beyond the balance sheet date
  > One year beyond the balance sheet date is the PCAOB limit for an issuer's auditor. Kodiak is a nonissuer, and ASC 205-40 requires one year after the statements are issued or available to be issued.
- Express a qualified opinion, because the evaluation period is too short
  > A short evaluation period calls first for a request to extend it. The auditor considers the effect on the report only if management is unwilling to make the extension.
- Extend the evaluation through March 15, Year 3, using the auditor's own forecast
  > The evaluation is management's responsibility. The auditor asks management to extend it rather than preparing it for management.

AICPA auditing standards (GAAS) have the auditor's evaluation cover the same period as management's, the period the framework requires. Under ASC 205-40, that is one year after the date the financial statements are issued or available to be issued, here March 15, Year 3. Management's evaluation stops at December 31, Year 2, so the auditor requests that management extend it. Only if management is unwilling does the auditor consider the implications for the report.

```drawing
id: FIG-AUD-01305
# Management stops two and a half months too soon
text: A timeline. March 15: Available to be issued. December 31. March 15. A period: Management's evaluation. A period: Missing.
timeline 0..17 pad=0
- year gray 0..12 Year 2
- year gray 12..17 Year 3
- 2.5 w=300 March 15 ;; Available to be issued
- 12 w=260 December 31
- 14.5 w=260 March 15
- span gray 2.5..12 Management's evaluation
- span green 12..14.5 __=yellow Missing__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00836">

Management of Panda Industries refuses to evaluate whether recurring losses and a covenant violation raise substantial doubt about its ability to continue as a going concern. The auditor cannot obtain sufficient appropriate evidence, and the possible effects are pervasive. What should the auditor's report express?

- An unmodified opinion with a going concern section
  > A going concern section accompanies an unmodified opinion when the auditor concludes that substantial doubt exists and the disclosure is adequate. Here the auditor lacks the evidence to reach any conclusion.
- [o] A disclaimer of opinion, because of a pervasive scope limitation
  > Management's refusal leaves the auditor without sufficient appropriate evidence about going concern. A scope limitation whose possible effects are pervasive calls for a disclaimer.
- A qualified opinion, because the possible effects are material
  > A qualified opinion fits a scope limitation whose possible effects are material but not pervasive. The auditor judged these effects to be pervasive.
- An adverse opinion, because management refused the auditor's request
  > An adverse opinion responds to misstatements that are material and pervasive. A refusal to provide an evaluation limits the evidence; it is not a misstatement.

If management is unwilling to make or extend its evaluation when the auditor requests it, the auditor considers the implications for the report. Here the refusal leaves the auditor without sufficient appropriate evidence about going concern, a scope limitation. Because the possible effects are pervasive, the auditor disclaims an opinion; if they were material but not pervasive, it would qualify the opinion.

</MultipleChoice>

---

## Procedures That Surface Going Concern Problems {/* #procedures-that-surface-going-concern-problems */}

<Picture name="aud/12.3/trend" />

Going concern problems usually show up through work the auditor is already doing:

- **Analytical procedures** that reveal recurring losses, falling margins, or deteriorating liquidity ratios
- **Review of subsequent events**, such as a lost customer or a missed payment in January
- **Review of debt agreements** for defaults, covenant violations, and maturities within the coming year
- **Reading minutes** of the board and its committees
- **Inquiry of the entity's lawyers** about litigation that could produce a judgment the entity cannot pay
- **Confirmation** of arrangements with related or third parties to provide or maintain financial support

**Example.** While auditing Polar Inc., the engagement team notes three consecutive years of net losses, negative working capital, and a technical default on a bank loan. Together these conditions trigger a full going concern evaluation.

<MultipleChoice id="MCQ-AUD-00837">

Honeycomb & Hollow LLP is auditing Panda Industries, a nonissuer. Which of the following procedures would most likely bring to light conditions that raise substantial doubt about Panda's ability to continue as a going concern?

- Observing the year-end physical count of inventory
  > Observing the count gives evidence about the existence and condition of inventory. It is not aimed at whether Panda can meet its obligations.
- Testing controls over the approval of cash disbursements
  > Tests of controls address whether disbursements are properly authorized, not whether Panda faces financial difficulty.
- Vouching recorded equipment additions to vendor invoices
  > Vouching additions tests the existence and cost of equipment. It says little about Panda's ability to pay its debts.
- [o] Reviewing debt agreements for covenant violations
  > Debt agreements reveal defaults, covenant violations, and maturities within the coming year, which are among the most common signs of going concern problems.

Going concern problems usually surface through procedures the auditor performs for other purposes: analytical procedures that reveal recurring losses or weak liquidity, the review of subsequent events, the review of debt agreements for defaults, covenant violations, and coming maturities, reading minutes, inquiries of the entity's lawyers, and confirmation of financial support arrangements. Reviewing debt agreements goes straight to whether Panda can meet its obligations as they come due. The other three procedures address specific assertions about inventory, disbursements, and equipment.

</MultipleChoice>

---

## Conditions and Events That May Raise Substantial Doubt {/* #conditions-and-events-that-may-raise-substantial-doubt */}

The blueprint asks candidates to identify the factors that may indicate substantial doubt. They fall into a few groups:

- **Negative trends**: recurring operating losses, working capital deficiencies, negative cash flows from operations, adverse key financial ratios
- **Other signs of financial difficulty**: default on loans or similar agreements, dividends in arrears, denial of usual trade credit by suppliers, the need to restructure debt or sell substantial assets to raise cash
- **Internal matters**: work stoppages or other labor difficulties, dependence on the success of one project, uneconomic long-term commitments, the need to significantly revise operations
- **External matters**: legal proceedings or new legislation that could threaten operations, loss of a key franchise, license, or patent, loss of a principal customer or supplier, an uninsured or underinsured catastrophe

:::tip[Exam Tip]

No single condition automatically means substantial doubt exists. The auditor considers conditions and events **in the aggregate**, and then considers management's plans to deal with them.

:::

<MultipleChoice id="MCQ-AUD-00838">

During the audit of Polar Inc., a nonissuer, the auditor notes each of the following conditions. Which of the following conditions would most likely raise a question about Polar's ability to continue as a going concern?

- Polar paid its annual dividend in stock rather than in cash
  > A stock dividend creates no obligation that Polar must pay, and companies issue them for many reasons. On its own it is not a sign of financial difficulty.
- Polar has significant related party sales that are properly disclosed
  > Related party transactions call for identification and disclosure, but properly disclosed ones do not suggest that Polar cannot meet its obligations.
- Polar postponed a research project until next year to save cash
  > Postponing a discretionary project changes the timing of spending. It is not among the conditions that indicate financial difficulty, and cutting or delaying spending can even be part of a plan to mitigate such conditions.
- [o] Polar's major suppliers now require it to pay cash on delivery
  > Denial of usual trade credit by suppliers is a recognized sign of financial difficulty: the suppliers doubt that Polar can pay, and paying cash on delivery drains its liquidity further.

Conditions and events that may raise substantial doubt include negative trends (recurring losses, working capital deficiencies, negative operating cash flows), other signs of financial difficulty (loan defaults, dividends in arrears, denial of usual trade credit by suppliers, the need to restructure debt or sell substantial assets), internal matters such as labor problems, and external matters such as the loss of a principal customer or a key license. A supplier's demand for cash on delivery belongs to the second group. The other three do not signal that Polar may be unable to meet its obligations as they come due.

</MultipleChoice>

---

## Evaluating Management's Plans {/* #evaluating-managements-plans */}

When conditions raise substantial doubt, the auditor evaluates management's plans to mitigate them. Under ASC 205-40 and AICPA auditing standards (GAAS), the plans **alleviate** substantial doubt only if it is probable that they will be effectively implemented **and** probable that, once implemented, they will mitigate the conditions within the look-ahead period.

| Management's plan | What the auditor examines |
|---|---|
| **Borrow or refinance** | Is there a commitment from a lender, and is the borrower likely to meet its conditions? |
| **Restructure debt** | Has the creditor agreed? Are the revised terms ones the entity can meet? |
| **Sell assets** | Are the assets marketable, are there restrictions on selling them, and will the proceeds be enough? |
| **Issue equity** | Are investors identified and committed, or is the offering still hypothetical? |
| **Cut or delay spending** | Is the plan realistic, and can the entity still operate afterward? |

<Picture name="aud/12.3/plan" />

A plan is probable only when the people who have to decide on it have done so. When the decision is the entity's own, such as putting off a project, GAAP generally asks that management, or others with the authority, have approved the plan before the statements are issued (or available to be issued). When the decision belongs to somebody else, such as a lender, a buyer, or an investor, the auditor looks for that party's signed commitment, and for any conditions in it that the entity may not meet. An asset that is pledged as collateral is a common trap: the entity cannot sell it unless the lender agrees.

A plan must also work in time. Money that arrives after the look-ahead period ends, or after the day when a loan has to be repaid, does not mitigate the conditions.

When the plans depend on forecasts, the auditor evaluates the significant assumptions behind them, above all the ones that could change the conclusion, and compares last year's forecast with what happened. The auditor also obtains **written representations** from management about its plans and their feasibility, and communicates the going concern findings to those charged with governance.

**Example.** Grizzly Industries faces negative cash flows and a line of credit that matures in four months. Management's plan is to "explore strategic alternatives." No buyer, lender, or investor has been identified and no agreements exist, so it is not probable that the plan will be effectively implemented. The plan does not alleviate substantial doubt.

```drawing
id: FIG-AUD-00329
# Grizzly's plan fails the first test
text: Two questions about management's plan. Is it probable that the plan will be carried out? Grizzly has no buyer, lender, or investor, so the answer is no, and the doubt remains. If the answer were yes, the second question is whether the plan probably fixes the problem within the period. Only two yes answers alleviate the doubt.
slide: aud/12.3/plans
fork
- (no) Will it probably be carried out? ;; No buyer, lender, or investor | No > The doubt remains
- Will it probably be enough? | No > The doubt remains
- (end) The doubt is alleviated
```

<RealExample logos="kodak" title="Plans that were not in the company's control">

A plan can fail this test although management believes in it. At the end of June 2025, Kodak had \$155 million of cash. It planned to pay down its debt with surplus money from its pension plan, and to extend or refinance the rest. Its [second-quarter results](https://www.kodak.com/en/company/press-release/q2-2025-financial-results/), released in August, said that these plans "are not solely within Kodak's control" and so were not probable under U.S. GAAP, and that substantial doubt existed. By November, Kodak [reported](https://www.kodak.com/en/company/press-release/q3-2025-financial-results/) that the problem was fully resolved. Substantial doubt is not a prediction that the company will fail.

</RealExample>

<MultipleChoice id="MCQ-AUD-00839">

Recurring losses and a \$3,000,000 bank loan due in five months, which Cub Entertainment cannot repay from operations, raise substantial doubt about its ability to continue as a going concern. Which of the following plans would most likely alleviate the doubt?

- Explore a sale of the company to buyers that management has not yet identified
  > With no buyer identified and no agreement, it is not probable that the plan will be carried out within the look-ahead period, so it cannot alleviate the doubt.
- Sell a warehouse that the bank holds as collateral and has barred Cub from selling
  > An asset the entity is not free to sell cannot be counted on to raise cash. The restriction makes it improbable that the plan can be carried out.
- [o] Refinance the loan under a signed five-year commitment whose conditions Cub meets
  > A lender's signed commitment, with conditions Cub already satisfies, makes it probable both that the plan will be implemented and that it will remove the near-term maturity.
- Issue new shares to investors whom management has not yet approached
  > An equity offering with no identified or committed investors is still hypothetical. It is not probable that it will be implemented in time.

Management's plans alleviate substantial doubt only if it is probable that they will be effectively implemented and probable that, once implemented, they will mitigate the conditions within the look-ahead period (for a nonissuer under U.S. GAAP, one year after the date the financial statements are issued or available to be issued). The auditor looks for commitments rather than intentions: a signed lending commitment whose conditions the entity meets, a buyer under contract, committed investors. Plans that depend on parties not yet found, or on assets the entity cannot sell, do not meet the test. Even when the plans alleviate the doubt, the auditor still evaluates the disclosures GAAP requires about the conditions and the plans.

```drawing
id: FIG-AUD-01306
# The signed commitment moves the loan out of the danger zone
text: A timeline. Today. Old due date: $3,000,000. New due date: In about five years. A period: Look-ahead.
timeline 0..64 pad=40
- 0 w=200 Today
- 5 ^ w=420 Old due date ;; $3,000,000
- 60 w=300 New due date ;; In about five years
- span green 0..14 Look-ahead
```

</MultipleChoice>

### Support from an Owner or Parent {/* #support-from-an-owner-or-parent */}

<Picture name="aud/12.3/owner" />

Many plans rest on a promise from someone else: a parent company that will cover a subsidiary's shortfalls, an owner-manager who will lend the business cash, or another party that will guarantee its debts. Such a promise mitigates the conditions only if the supporter both **intends** to provide the support and is **able** to provide it, so the auditor looks for evidence of each. Evidence of intent is usually a written commitment from the supporting party, such as a signed support letter, whose terms the auditor may confirm with the supporter directly. AICPA standards ask for this evidence in writing, so a promise that the supporter will not put on paper does not count. Evidence of ability comes from the supporter's own financial position: its financial statements, its cash and other liquid resources, and the other demands on them. A letter from a parent that is itself in financial difficulty shows intent but not ability. Management's written representations about the support add to this evidence but cannot replace it. The test is the same as for any other plan: it must be probable that the support will be provided and probable that it will mitigate the conditions within the look-ahead period.

<Picture name="going-concern-lifeline" />

**Example.** Cub Entertainment's owner-manager signs a letter promising to fund Cub's operating shortfalls, which management projects at about \$600,000 over the look-ahead period. Her personal financial statement shows \$2,000,000 of marketable securities that are not pledged for any other debt. The letter shows intent and the securities show ability, so the support can count toward alleviating the doubt. If her assets were illiquid real estate already pledged against other loans, the letter alone would not be enough.

```drawing
id: FIG-AUD-00330
# The owner's promise has to pass two tests
text: Two questions about the owner's support for Cub Entertainment. Does the owner intend to pay? The signed letter shows it. Is the owner able to pay? The owner has $2,000,000 of securities that are not pledged, against shortfalls of $600,000. A no to either question means that the support does not count.
slide: aud/12.3/lift/2
fork
- Does the owner intend to pay? ;; A signed letter | No > It does not count
- Is the owner able to pay? ;; $2,000,000 not pledged, $600,000 needed | No > It does not count
- (end) The support counts
```

<MultipleChoice id="MCQ-AUD-00840">

A \$2,000,000 loan due in seven months raises substantial doubt about Panda Industries' ability to continue as a going concern. Its parent, Bear Co., commits in a signed letter to provide the cash, but Bear has \$300,000 of cash, negative working capital, and a default on its credit line. Does the letter alleviate the doubt?

- Yes, because Bear's board has committed to the support in writing
  > A written commitment shows intent, but the plan also requires evidence that Bear is able to provide the support. Bear's own statements point the other way.
- Yes, if Panda's management confirms the support in its representations
  > Management's representations add to other evidence but cannot replace evidence of Bear's ability to pay, which here is lacking.
- [o] No, because the evidence does not show that Bear can provide it
  > Support from a parent alleviates doubt only if it is probable that the parent will provide it. Bear's negative working capital, its default, and its \$300,000 of cash make that improbable for a \$2,000,000 repayment.
- No, because support from a related party cannot be considered
  > Support from a parent or an owner can alleviate doubt. The auditor evaluates it like any other plan, with evidence of both the supporter's intent and its ability.

Management's plans alleviate substantial doubt only if it is probable that they will be effectively implemented and probable that they will mitigate the conditions within the look-ahead period. A plan that depends on support from a parent requires evidence of both the parent's intent and its ability to provide the support. Bear's signed letter establishes intent, but its negative working capital, its default on its own credit line, and its \$300,000 of cash do not support an ability to provide \$2,000,000 within seven months. The doubt is not alleviated.

```drawing
id: FIG-AUD-01307
# A promise of $2,000,000 from a parent with $300,000
text: Bars to compare. What Panda needs in seven months: $2,000,000. What Bear has: $300,000 (cash) and No source (its credit line is in default).
stack max=2000000 What Panda needs in seven months
- gray 2000000 $2,000,000
stack max=2000000 What Bear has
- green 300000 $300,000 ;; Cash
- (hatch) 1700000 __=yellow No source__ ;; Its credit line is in default
```

</MultipleChoice>

### Adding Up Several Plans {/* #adding-up-several-plans */}

<Picture name="delivery-truck" />

Management often has more than one plan, and no single plan may be enough. The auditor asks first which of the plans will probably be carried out, and then whether those plans together get the entity through the whole look-ahead period.

**Example.** Polar Transit Co., a nonissuer, has \$600,000 of cash on March 10, Year 3, the day its statements are available to be issued. It loses \$75,000 a month, and a \$1,000,000 loan comes due on September 10. By March 10, Year 4, it would be \$600,000 - \$900,000 - \$1,000,000 = \$1,300,000 short, so there is substantial doubt before its plans. Management has five of them:

| Plan | Evidence | Does it count? | Amount |
|---|---|---|---:|
| Replace the loan with a four-year loan | Signed by the bank, whose conditions are met | Yes | \$1,000,000 |
| Sell a warehouse for \$400,000 | Pledged to the bank, which has not agreed to a sale | No | |
| Issue shares for \$500,000 | No investor has been asked | No | |
| Put off a new office, \$10,000 a month | Approved by the board, and the trucks keep running | Yes | \$120,000 |
| Owner pays \$250,000 by November 10 | A signed letter, and \$700,000 of shares not pledged to anyone | Yes | \$250,000 |
| **Total that counts** | | | **\$1,370,000** |

The plans that count bring in \$1,370,000 against a gap of \$1,300,000, so \$70,000 is left at the end of the period, and cash never falls below zero on the way. The plans alleviate the doubt, although the new loan alone would not have: it passes the first test, and leaves the company \$300,000 short.

```drawing
id: FIG-AUD-01731
# The plans carry Polar Transit Co. through the year
text: A line chart of Polar Transit Co.'s cash from March 10, Year 3, to March 10, Year 4. Without the plans, cash falls from $600,000 to $150,000 on September 10, drops to $850,000 below zero when the loan is repaid, and ends $1,300,000 below zero. With the plans that count, it falls to $80,000 on November 10, rises to $330,000 when the owner pays $250,000, and ends at $70,000.
slide: aud/12.10/owner/4
chart h=560 x=0..12 y=-1500000..900000:300000 $ xt="0 March 10, 6 September 10, 12 March 10"
- hline gray 0
- line gray 0,600000 6,150000 6,-850000 12,-1300000 at=8.2,-650000 ;; Without the plans
- line green 0,600000 8,80000 8,330000 12,70000
- arrow 8.8,620000 8,345000 ;; The owner pays $250,000
- dot green 12,70000 at=10.2,-180000 ;; $70,000 left
[phone]
chart h=520 x=0..12 y=-1500000..900000:600000 $ xt="0 March, 6 Sept., 12 March"
- hline gray 0
- line gray 0,600000 6,150000 6,-850000 12,-1300000
- line green 0,600000 8,80000 8,330000 12,70000
- dot green 12,70000 at=7.2,-350000 ;; $70,000 left
text Green is the cash with the plans that count. Gray is without them: $1,300,000 short.
```

A conclusion with so little to spare depends on the forecast. If fuel cost \$10,000 a month more than management assumes, the plans would fall \$120,000 - \$70,000 = \$50,000 short, and the doubt would remain. So the auditor looks for evidence about the price of fuel, such as a contract at a fixed price, more closely than at an assumption that could not change the answer.

---

## Reporting {/* #reporting */}

### When Substantial Doubt Remains and Disclosure Is Adequate {/* #when-substantial-doubt-remains-and-disclosure-is-adequate */}

<Picture name="aud/12.3/clear" />

The opinion is **not modified**. The auditor adds language that draws attention to the uncertainty and must use the terms **"substantial doubt"** and **"going concern."** The auditor should not use conditional language, such as saying the entity "may" be unable to continue if financing is not obtained.

- **Nonissuers (AICPA auditing standards / GAAS):** the report includes a **separate section** with the heading "Substantial Doubt About the Entity's Ability to Continue as a Going Concern" (the AICPA illustration says "Company's" in place of "Entity's"). In the AICPA illustrations it follows the Basis for Opinion section. It refers to the note that describes the conditions and management's plans and states that the opinion is not modified.
- **Issuers (PCAOB standards):** the report includes an **explanatory paragraph**, with an appropriate title, immediately following the opinion paragraph. The PCAOB's example says the conditions "raise substantial doubt about its ability to continue as a going concern" and, unlike the AICPA version, has no closing sentence saying the opinion is not modified.

**Example language** for Sloth Security, a nonissuer (adapted from the AICPA illustration):

> *Substantial Doubt About the Company's Ability to Continue as a Going Concern*
>
> *The accompanying financial statements have been prepared assuming that the Company will continue as a going concern. As discussed in Note 12 to the financial statements, the Company has suffered recurring losses from operations, has a net capital deficiency, and has stated that substantial doubt exists about the Company's ability to continue as a going concern. Management's evaluation of the events and conditions and management's plans regarding these matters are also described in Note 12. The financial statements do not include any adjustments that might result from the outcome of this uncertainty. Our opinion is not modified with respect to this matter.*

<MultipleChoice id="MCQ-AUD-00841">

Sloth Security, a nonissuer, has recurring losses and is in default on a bank loan. After evaluating management's plans, the auditor concludes that substantial doubt about Sloth's ability to continue as a going concern remains and that Sloth's note on the matter is adequate. The auditor has no other reason to modify the opinion. How should the auditor report?

- A qualified opinion, with the doubt described in the basis for opinion
  > Substantial doubt that is adequately disclosed is neither a misstatement nor a scope limitation, so it does not modify the opinion.
- An unmodified opinion with an emphasis-of-matter paragraph on the doubt
  > That was the form under earlier AICPA standards. Under current AICPA auditing standards (GAAS), substantial doubt is reported in its own section, not in an emphasis-of-matter paragraph.
- [o] An unmodified opinion with a separate section on the substantial doubt
  > AICPA auditing standards (GAAS) call for a section headed "Substantial Doubt About the Entity's Ability to Continue as a Going Concern" that uses both terms, refers to the note, and states that the opinion is not modified.
- An unmodified opinion with a section saying Sloth may be unable to continue
  > The section must not use conditional language such as "may be unable to continue." It states that the conditions raise substantial doubt about the entity's ability to continue as a going concern.

When substantial doubt remains and the disclosure is adequate, the opinion is unmodified, and the nonissuer report adds a separate going concern section. The section must use the terms "substantial doubt" and "going concern," may not use conditional language, refers to the note describing the conditions and management's plans, and states that the opinion is not modified. An issuer's report under PCAOB standards uses an explanatory paragraph instead. The opinion changes only if the disclosure is inadequate, the going concern basis is inappropriate, or the auditor cannot obtain enough evidence.

</MultipleChoice>

### Other Outcomes {/* #other-outcomes */}

| Situation | Effect on the report |
|---|---|
| Substantial doubt remains; disclosure adequate | Unmodified opinion with a going concern section (nonissuer) or explanatory paragraph (issuer) |
| Substantial doubt remains; disclosure **inadequate** | Qualified or adverse opinion, because the inadequate disclosure is a departure from GAAP |
| Substantial doubt **alleviated** by management's plans | No going concern section or paragraph, but the auditor still evaluates the disclosure GAAP requires about the conditions and the plans, and may add an emphasis-of-matter paragraph about them |
| Statements use the going concern basis, but the auditor judges that basis **inappropriate** | Adverse opinion |
| Auditor cannot obtain enough evidence to evaluate going concern | Scope limitation: qualified opinion or disclaimer |
| Several significant uncertainties together (rare) | The auditor may disclaim an opinion instead of adding a going concern section (both AICPA and PCAOB standards allow this) |
| Liquidation is imminent and the statements use the **liquidation basis** | Going concern language does not apply; the auditor reports on the liquidation basis statements, typically with an emphasis-of-matter paragraph about the basis |

One more rule appears on the exam. If substantial doubt existed last year and has been removed this year, the going concern section in last year's report is **not repeated** when the prior-year statements are presented with the current year's.

:::warning[Common Trap]

A going concern section or paragraph does **not** turn an unmodified opinion into a qualified one. The opinion is modified only if the disclosure is inadequate (qualified or adverse), the going concern basis itself is inappropriate (adverse), or the auditor cannot obtain enough evidence (qualified or disclaimer).

:::

<MultipleChoice id="MCQ-AUD-00842">

The Year 1 audit report of Bear Co., a nonissuer, included a going concern section. Bear has since refinanced its debt, and substantial doubt no longer exists. How should the Year 2 report, with unmodified opinions on both years, treat that section?

- [o] Omit it, because the substantial doubt has since been removed
  > When substantial doubt that existed at the prior report date has been removed in the current period, the going concern section in the prior-year report is not repeated.
- Repeat it, because the Year 1 statements are presented again
  > Presenting the Year 1 statements again does not carry the earlier section forward. The auditor updates its report on Year 1 in light of what it now knows, and the doubt no longer exists.
- Replace it with an other-matter paragraph on the earlier doubt
  > An other-matter paragraph is required when the updated opinion on a prior period differs from the original. The opinion on Year 1 was unmodified then and is unmodified now.
- Repeat it, adding a statement that the doubt has since been removed
  > The standards call for dropping the section, not repeating it with an update. Repeating it would draw attention to a doubt that no longer exists.

A going concern section draws attention to a doubt that exists at the report date. In comparative statements the auditor updates its report on the prior year, so if the substantial doubt reported last year has been removed in the current period, the Year 1 going concern section is not repeated in the Year 2 report. The opinion on Year 1 does not change, because a going concern section never modified it, so no other-matter paragraph is needed either.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00843">

The auditor concludes that substantial doubt about Kodiak Partners' ability to continue as a going concern remains, but management refuses to disclose it. Liquidation is not imminent, and the effect is material but not pervasive. What opinion should the auditor express?

- An unmodified opinion with a going concern section
  > A going concern section accompanies an unmodified opinion only when the disclosure is adequate. Here it is not.
- An adverse opinion, because the going concern basis is inappropriate
  > The going concern basis is still appropriate, since liquidation is not imminent. The problem is the disclosure, and its effect is material but not pervasive.
- [o] A qualified opinion, because the disclosure is inadequate
  > Inadequate disclosure of substantial doubt is a departure from GAAP. Because its effect is material but not pervasive, the opinion is qualified.
- A disclaimer of opinion, because the outcome is uncertain
  > A disclaimer responds to an inability to obtain sufficient appropriate evidence. The auditor has the evidence it needs; the problem is the inadequate disclosure.

When substantial doubt remains, the opinion depends on the disclosure. If the disclosure is adequate, the opinion is unmodified and the report adds a going concern section (nonissuer) or an explanatory paragraph (issuer). If it is inadequate, as here, the statements depart from GAAP, and the auditor expresses a qualified or adverse opinion depending on pervasiveness; an effect that is material but not pervasive calls for a qualified opinion. An adverse opinion for an inappropriate basis applies only when the going concern basis itself should not have been used, and a disclaimer answers a scope limitation.

```drawing
id: FIG-AUD-01308
# Kodiak fails only the last question
text: Questions in order. Is the going concern basis right? If no: Adverse opinion. Is there enough evidence? If no: Qualified opinion or disclaimer. Does the doubt remain? If no: No going concern section. Is it disclosed? (Management refuses). If no: Qualified, or adverse if pervasive. At the end: Unmodified, with the section.
fork
- Is the going concern basis right? | No > Adverse opinion
- Is there enough evidence? | No > Qualified opinion or disclaimer
- Does the doubt remain? | No > No going concern section
- Is it disclosed? ;; Management refuses | No > __Qualified__, or adverse if pervasive
- (end) Unmodified, with the section
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key point |
|---|---|
| **Substantial doubt threshold** | Probable that the entity will be unable to meet its obligations as they come due within the look-ahead period |
| **Look-ahead period** | Nonissuer (U.S. GAAP / GAAS): one year after statements are issued or available to be issued; Issuer auditor (PCAOB): up to one year beyond the balance sheet date; Government (GASB): twelve months beyond the financial statement date plus known conditions shortly after |
| **Procedures** | Drawn largely from work already performed: analytical procedures, debt agreement review, subsequent events review, board minutes, legal inquiry, and confirming financial support |
| **Management's plans** | Alleviate doubt only if it is probable both that the plans will be effectively implemented and that they will mitigate the conditions within the look-ahead period |
| **Owner or parent support** | Requires evidence of both **intent** (written commitment) and **ability** (supporter's financial resources) |
| **Disclosures (ASC 205-40)** | Required whenever conditions raise substantial doubt; if doubt remains, notes must also state that substantial doubt exists |
| **Reporting: doubt remains, disclosure adequate** | Unmodified opinion plus a separate going concern section (nonissuer) or explanatory paragraph following the opinion (issuer); must use "substantial doubt" and "going concern" without conditional language |
| **Reporting: other outcomes** | Inadequate disclosure leads to qualified or adverse opinion; inappropriate going concern basis leads to adverse opinion; scope limitation leads to qualified opinion or disclaimer; removed prior-year doubt is not repeated in comparative reports |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00844">

The auditor of Bear Co. learns that its largest customer has ended its contract, a major supplier now requires cash on delivery, and cash flows from operations were negative for a second year. Which of the following should the auditor do next?

- Add a going concern section, because the conditions raise substantial doubt
  > A going concern section comes only after the auditor has evaluated management's plans and concluded that substantial doubt remains. That evaluation has not happened yet.
- [o] Consider the conditions together, then evaluate management's plans
  > The auditor considers conditions and events in the aggregate. If together they raise substantial doubt, the auditor evaluates management's plans to deal with them before reaching a conclusion.
- Conclude that no doubt exists, since no single condition is decisive
  > No single condition settles the matter, which is why the auditor considers them in the aggregate. Taken together, these conditions may well raise substantial doubt.
- Express a qualified opinion, because the conditions are material
  > Conditions that raise doubt are not misstatements or scope limitations, so they do not by themselves modify the opinion.

Reading minutes and performing analytical procedures are among the procedures that bring going concern problems to light. The loss of a principal customer, a supplier's denial of usual trade credit, and negative operating cash flows are each conditions that may raise substantial doubt, and the auditor considers them in the aggregate rather than one at a time. If together they raise substantial doubt, the auditor evaluates management's plans before deciding whether the doubt is alleviated and how to report.

```drawing
id: FIG-AUD-01309
# The three conditions are weighed together
text: Questions in order. Do they raise substantial doubt together? (Customer, supplier, and cash flows). If no: No substantial doubt. Do management's plans fall short? If no: The doubt is alleviated. At the end: The doubt remains.
fork
- Do they raise substantial doubt together? ;; Customer, supplier, and cash flows | No > No substantial doubt
- Do management's plans fall short? | No > The doubt is alleviated
- (end) The doubt remains
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00845">

Sloth Security, a nonissuer, will have its December 31, Year 1, financial statements available to be issued on March 15, Year 2. A loan raised substantial doubt about its ability to continue as a going concern. The lender has signed an extension to January 31, Year 3, when Sloth still expects to be unable to repay the loan. Does the extension alleviate the doubt?

- [o] No, because the new maturity falls within the look-ahead period
  > For a nonissuer under U.S. GAAP, the look-ahead period runs to March 15, Year 3, one year after the statements are available to be issued. A maturity of January 31, Year 3, that Sloth cannot meet falls inside it.
- Yes, because the new maturity is more than one year after the balance sheet date
  > One year beyond the balance sheet date is the PCAOB limit for an issuer's auditor. Sloth is a nonissuer, so the period runs one year after the statements are available to be issued.
- Yes, because the lender has signed the extension and Sloth meets its conditions
  > The signed agreement makes it probable that the plan will be implemented, but the plan must also mitigate the conditions within the look-ahead period. It does not.
- No, because a debt extension can never alleviate substantial doubt
  > An extension can alleviate doubt when it moves the obligation beyond the look-ahead period or otherwise lets the entity meet its obligations within it. This one does neither.

Management's plans alleviate substantial doubt only if it is probable that they will be effectively implemented and probable that, once implemented, they will mitigate the conditions within the look-ahead period. For a nonissuer under U.S. GAAP, that period runs one year after the date the statements are available to be issued: March 15, Year 3. The signed extension will be implemented, but it only moves the maturity to January 31, Year 3, still inside the period, and Sloth cannot repay the loan then. So the plan does not mitigate the conditions within the look-ahead period, and substantial doubt remains.

```drawing
id: FIG-AUD-01310
# The extension is real, but not long enough
text: A timeline. March 15, Year 2: Available to be issued. January 31, Year 3: New due date. March 15, Year 3: The period ends. A period: Look-ahead period.
timeline 2.5..15 pad=60
- 2.5 w=300 March 15, Year 2 ;; Available to be issued
- 13 ^ w=360 __=yellow January 31, Year 3__ ;; New due date
- 14.5 w=300 March 15, Year 3 ;; The period ends
- span green 2.5..14.5 Look-ahead period
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00846">

Management's plan to alleviate substantial doubt about Cub Entertainment's ability to continue as a going concern relies on a forecast that two new theaters will raise ticket sales 25% next year. Industry sales grow about 3% a year. What should the auditor do with the forecast?

- Accept it, because forecasts are management's responsibility
  > Preparing the forecast is management's responsibility, but the auditor must still evaluate it before relying on it to conclude that the plans alleviate the doubt.
- Rely on management's written representation that the forecast is achievable
  > Written representations about the plans are required, but they support other evidence rather than replace it. They cannot substitute for evaluating the forecast.
- Express an opinion in the report on whether it is achievable
  > The auditor's report on the financial statements gives no opinion on whether a forecast will be achieved. The forecast is evidence the auditor evaluates.
- [o] Evaluate the significant assumptions on which the forecast is based
  > When management's plans depend on a forecast, the auditor evaluates the significant assumptions behind it, such as a 25% rise in sales in an industry growing about 3% a year.

When management's plans depend on prospective financial information such as a cash flow forecast, the auditor evaluates the significant assumptions behind it. Here that means asking whether a 25% rise in ticket sales is supportable when the industry grows about 3% a year, and whether the two new theaters will open in time. The auditor also obtains written representations from management about its plans and their feasibility, but those supplement the evaluation rather than replace it, and the report on the statements gives no opinion on the forecast.

```drawing
id: FIG-AUD-01311
# Two new theaters have to explain most of the growth
text: Bars to compare. Growth in the industry's sales: 3%. Cub's forecast for ticket sales: 3% and 22 points more (can the two theaters bring this in?).
stack max=25 Growth in the industry's sales
- gray 3 3%
stack max=25 Cub's forecast for ticket sales
- gray 3 3%
- green 22 __22 points more__ ;; Can the two theaters bring this in?
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00847">

The auditor concludes that a binding contract to sell an idle factory alleviates the substantial doubt raised by the loss of the principal customer of Polar Inc., a nonissuer. Polar's notes describe the lost customer, management's evaluation, and the sale. How should the auditor report?

- An unmodified opinion with a going concern section on the lost customer
  > A going concern section is required only when substantial doubt remains after the auditor evaluates management's plans. Here the plans alleviate it.
- [o] An unmodified opinion, with no going concern section required
  > When the plans alleviate the doubt and the notes give the required disclosures, the opinion is unmodified and no going concern section is required.
- A qualified opinion, because the notes describe conditions that raised doubt
  > Disclosing conditions that raised substantial doubt is what GAAP requires. Adequate disclosure is not a departure from GAAP and does not modify the opinion.
- An unmodified opinion with an other-matter paragraph about the plans
  > An other-matter paragraph addresses matters that are not presented or disclosed in the statements. Polar's plans are disclosed in its notes.

When management's plans alleviate substantial doubt, the report includes no going concern section. The auditor still evaluates whether the notes give the disclosures ASC 205-40 requires: the principal conditions that raised substantial doubt, management's evaluation of their significance, and the plans that alleviated it. Polar's notes do, so the opinion is unmodified. The auditor may add an emphasis-of-matter paragraph to draw attention to the disclosure, but it is not required.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00848">

After Grizzly Industries, an issuer, defaulted on its senior notes, its auditor concludes that substantial doubt about its ability to continue as a going concern remains. Grizzly's disclosure is adequate. How should the auditor's report address the substantial doubt?

- [o] In an explanatory paragraph immediately following the opinion paragraph
  > PCAOB standards call for an explanatory paragraph, with an appropriate title, immediately following the opinion paragraph, using the terms "substantial doubt" and "going concern."
- In a section after the basis for opinion, stating the opinion is not modified
  > That is the AICPA form under GAAS for a nonissuer. The PCAOB's explanatory paragraph follows the opinion paragraph and has no sentence saying the opinion is not modified.
- In a qualified opinion paragraph that describes the default
  > Substantial doubt that is adequately disclosed is neither a misstatement nor a scope limitation, so it does not modify the opinion.
- In a critical audit matter section, in place of any explanatory paragraph
  > Communicating a critical audit matter never substitutes for required explanatory language. The going concern paragraph is required regardless.

For an issuer, PCAOB standards require an explanatory paragraph, with an appropriate title, immediately following the opinion paragraph. It uses the terms "substantial doubt" and "going concern," avoids conditional language, and, unlike the AICPA version, has no closing sentence saying that the opinion is not modified. Adequately disclosed substantial doubt does not modify the opinion, and a critical audit matter never takes the place of required explanatory language.

```drawing
id: FIG-AUD-01312
# The same doubt, in two kinds of report
text: A table. Where, Issuer, like Grizzly: Right after the opinion paragraph; Nonissuer: A section of its own. Says "substantial doubt" and "going concern", Issuer, like Grizzly: Yes; Nonissuer: Yes. Says that the opinion is not modified, Issuer, like Grizzly: No; Nonissuer: Yes.
table | Issuer, like Grizzly | Nonissuer
- Where | __Right after the opinion paragraph__ | A section of its own
- Says "substantial doubt" and "going concern" | Yes | Yes
- Says that the opinion is not modified | No | Yes
[phone]
table | Issuer | Nonissuer
- Where | Right after the opinion paragraph | A section of its own
- Says "substantial doubt" | Yes | Yes
- Says "not modified" | __No__ | Yes
```

</MultipleChoice>
