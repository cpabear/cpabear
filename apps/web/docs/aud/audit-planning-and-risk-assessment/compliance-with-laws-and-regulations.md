---
uid: aud-compliance-with-laws-and-regulations
description: "Noncompliance with laws and regulations: direct and indirect effects, procedures, and whom to tell. Free AUD chapter with practice questions."
---

# Compliance with Laws and Regulations

<Picture name="law-books" />

Every entity operates under laws: tax codes, pension rules, environmental and workplace safety regulations, anti-bribery laws, licensing requirements. Some of these laws determine amounts in the financial statements directly. Others govern how the business operates and affect the statements only when they are broken, through fines, penalties, or lawsuits. The auditor is not a lawyer and cannot be expected to spot every violation, so the standards set a different level of responsibility for each kind of law. This chapter explains the two categories, the procedures the auditor performs, what happens when noncompliance is found or suspected (including the AICPA Code's NOCLAR requirements), the auditor's communication and reporting duties, and the effect on the auditor's report. AICPA auditing standards (GAAS) govern nonissuer audits, while PCAOB standards govern issuer audits (where noncompliance is termed *illegal acts*).

---

## Two Categories of Laws and Regulations {/* #two-categories-of-laws-and-regulations */}

| Category | What It Covers | Examples | Auditor's Responsibility |
|---|---|---|---|
| **Laws with a direct effect** | Laws and regulations generally recognized to have a direct effect on the determination of material amounts and disclosures | Tax laws; pension and benefit laws (such as ERISA); laws and contract terms that determine revenue on government contracts and grants | Obtain sufficient appropriate evidence about compliance, the same responsibility as for any other material misstatement |
| **Other laws and regulations** (often called indirect-effect laws) | Laws with no direct effect on amounts, but compliance with which may be fundamental to the entity's operations, its ability to continue in business, or avoiding material penalties | Environmental rules, workplace safety (OSHA), antitrust, data privacy, anti-corruption (FCPA), operating licenses | Perform specified procedures to help identify noncompliance that may have a material effect; no requirement to design procedures to detect all of it |

**Example:** Bear Co. is a government contractor. The federal cost accounting rules in its contracts determine how it allocates costs and recognizes revenue, so they have a **direct effect**. Bear Co. is also subject to OSHA workplace safety rules. Violating them could lead to fines or lawsuits, but the rules do not determine any amount in the statements, so they are **other laws**.

A practical test: if a law tells you **how much** to record or **what** to disclose, it has a direct effect. If it governs **how the business operates**, it belongs to the other category. The size of the penalty does not matter to this test. A \$50,000 fine for pollution and a \$5 million fine for pollution both come from a law that says nothing about what to record, so both are other laws, even though the second may well be material.

```drawing
id: FIG-AUD-00096
# Bear Co. is under both kinds of law
text: Two kinds of law at Bear Co. The federal cost accounting rules in its contracts decide how it allocates costs and recognizes revenue, so they have a direct effect. The OSHA workplace safety rules decide how it runs its business, so they are other laws.
slide: aud/5.6/kinds
buckets h=190
- ![contract] A direct effect
  - Federal cost accounting rules
  - They decide the numbers
- ![builder] Other laws
  - OSHA workplace safety rules
  - They decide how Bear operates
```

PCAOB standards draw the same distinction between illegal acts with a direct and material effect and those with an indirect effect. Although the PCAOB previously proposed expanding auditor responsibilities for noncompliance, it has not adopted a replacement, so its longstanding illegal-acts framework remains the standard for issuer audits.

<MultipleChoice id="MCQ-AUD-00276">

Kodiak Corp., a nonissuer, manufactures industrial equipment. It is subject to each of the laws below, and a violation of any of them could bring fines larger than the auditor's materiality. For which of the following laws is the auditor responsible for obtaining sufficient appropriate evidence about compliance, as for any other material misstatement?

- Workplace safety rules for its factories
  > Workplace safety rules govern how Kodiak operates and affect the statements only through fines or lawsuits if they are broken. They are other laws, which call only for specified procedures and alertness.
- [o] Federal income tax law
  > Tax law determines amounts in the statements directly: income tax expense, the tax liability, and deferred taxes. Compliance with direct-effect laws is tested like any other assertion.
- Data privacy rules for its customer records
  > Privacy rules do not determine any amount or disclosure. A breach could lead to penalties, but these are other laws, with a narrower responsibility.
- Anti-bribery provisions of the FCPA
  > Anti-corruption laws are other laws. Bribery could lead to material fines, but the law does not determine how much Kodiak records, so the auditor performs the specified procedures rather than testing compliance directly.

AICPA auditing standards set two levels of responsibility. For laws generally recognized to have a direct effect on the determination of material amounts and disclosures, such as tax and pension laws, the auditor obtains sufficient appropriate evidence about compliance. For other laws, whose violation could still bring material fines, the auditor performs specified procedures (inquiry of management and those charged with governance and inspection of regulatory correspondence) and stays alert. The size of a possible fine does not change the category.

</MultipleChoice>

### Noncompliance and the Limits of an Audit {/* #noncompliance-and-the-limits-of-an-audit */}

It is **management**, with the oversight of those charged with governance, that is responsible for making sure the entity's operations comply with laws and regulations. The auditor's responsibilities for the two categories exist to support the opinion on the financial statements, not to police the entity's compliance.

AICPA auditing standards define **noncompliance** broadly: acts of omission or commission, intentional or unintentional, that are contrary to laws or regulations, including acts carried out by the entity or on its behalf by those charged with governance, management, or employees. It does not include personal misconduct unrelated to the entity's business. PCAOB standards draw the same line for illegal acts.

<Picture name="hides-letter" />

Even a well-run audit may not detect material noncompliance, for reasons the standard spells out. Many laws relate to operations, do not affect the statements, and leave no trace in the information system that produces them. Noncompliance may be concealed through collusion, forgery, deliberate failure to record transactions, management override of controls, or misrepresentations to the auditor. And whether an act is noncompliance is ultimately a legal determination. The further an act is from the events and transactions reflected in the statements, the less likely the auditor is to become aware of it or to recognize it as noncompliance.

**Example:** A plant manager at Kodiak Corp. dumps used solvent illegally to save disposal costs, and Kodiak's purchasing director is fined for evading income tax on his own rental properties. The dumping is noncompliance carried out on Kodiak's behalf, and it could bring fines against Kodiak. The director's tax evasion is personal misconduct unrelated to Kodiak's business, so it is not noncompliance by Kodiak.

```drawing
id: FIG-AUD-00097
# Who was it for?
text: Two acts by people at Kodiak Corp. The plant manager dumps used solvent to save the company money, which is noncompliance by Kodiak. The purchasing director evades tax on their own rental properties, which is personal misconduct.
slide: aud/5.6/signs/3
cards h=260
- ![dump-drums] For Kodiak ;; The dumped solvent is // noncompliance by the company
- ![wallet] For themselves ;; The director's own taxes // are personal misconduct
```

<MultipleChoice id="MCQ-AUD-00277">

During the audit of Polar Inc., a nonissuer, the auditor learns of four matters involving Polar or people connected with it. Which of the following is noncompliance with laws and regulations by Polar, as the auditing standards define the term?

- The sales director's failure to report her own gambling winnings for income tax
  > A director's personal tax return has nothing to do with Polar's business. Personal misconduct unrelated to the entity's business is not noncompliance by the entity.
- A customer's violation of import rules on goods it bought from Polar
  > The customer, not Polar, broke the import rules. Noncompliance covers acts by the entity or on its behalf, not acts of the entity's customers.
- [o] A payables clerk's unintentional late filing of Polar's sales tax returns
  > Filing Polar's returns late breaks a tax law on Polar's behalf. Noncompliance includes unintentional acts, so the clerk's lack of intent does not matter.
- Polar's misapplication of GAAP in measuring the cost of its inventory
  > Misapplying the reporting framework is an error (or, if intentional, fraud) in the financial statements. GAAP is not a law or regulation.

AICPA auditing standards treat as noncompliance acts of omission or commission, intentional or unintentional, that are contrary to laws or regulations, including acts carried out by the entity or on its behalf by those charged with governance, management, or employees. Filing Polar's sales tax returns late breaks a tax law on Polar's behalf, even though the clerk did not intend it. A director's personal tax return is personal misconduct unrelated to Polar's business, a customer's import violation is not Polar's act, and a misapplication of GAAP is a misstatement of the statements, not a breach of law.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00278">

In the audit of Bear Co., a nonissuer, which of the following instances of noncompliance would the auditor be **least** likely to detect?

- [o] A failure to keep the injury logs that workplace safety rules require
  > Safety recordkeeping rules govern operations and leave no trace in the accounting records. The further an act is from the transactions reflected in the statements, the less likely the auditor is to become aware of it.
- An underpayment of the payroll taxes withheld from employees' wages
  > Payroll tax law has a direct effect on amounts in the statements, and the auditor tests compliance as part of its procedures on payroll and the related liabilities.
- Unallowable costs charged to a federal research grant Bear received
  > Grant terms that determine revenue have a direct effect. The auditor tests whether costs charged to the grant are allowable, as it would any other material amount.
- Income tax expense computed with a tax rate other than the enacted rate
  > Tax law determines income tax expense directly, so the auditor recalculates the provision under the law and would expect to find this.

AICPA auditing standards recognize that inherent limitations weigh more heavily on detecting noncompliance than on detecting other misstatements. Many laws relate to the entity's operations, do not affect the statements, and are not captured by the information system that produces them; noncompliance may be concealed; and whether an act is noncompliance is ultimately a legal question. The further an act is from the transactions reflected in the statements, the less likely the auditor is to notice it. Payroll taxes, grant costs, and income taxes are direct-effect matters tested in the normal course of the audit. A missing injury log is not.

</MultipleChoice>

---

## Procedures the Auditor Performs {/* #procedures-the-auditor-performs */}

As part of understanding the entity, the auditor obtains a general understanding of the legal and regulatory framework that applies to the entity and its industry, and of how the entity complies with it.

<Picture name="receipts" />

For **direct-effect laws**, compliance is tested like any other assertion, as part of the procedures on the affected amounts. The auditor recalculates income tax expense and payroll withholdings under the tax law, or tests whether costs charged to a government grant are allowable under its terms. For Bear Co., the auditor would select costs billed on its government contracts and agree each one to the contract's cost accounting rules.

For **other laws**, the specified procedures are to **inquire** of management and those charged with governance about compliance and to **inspect correspondence** with licensing and regulatory authorities. Beyond that, the auditor stays alert throughout the audit, because ordinary procedures often bring noncompliance to light.

| Procedure | What It Involves |
|---|---|
| **Inquire of management and those charged with governance** | Whether the entity complies with applicable laws and whether any notices of violation have been received |
| **Inspect regulatory correspondence** | Letters and reports from regulators, taxing authorities, and licensing bodies |
| **Read minutes** | Board and audit committee discussions of legal and regulatory matters |
| **Inquire of legal counsel** | In-house or outside lawyers about litigation, claims, and regulatory matters |
| **Read significant contracts** | Compliance-related provisions such as covenants and grant requirements |
| **Obtain written representations** | Management states that it has disclosed all known or suspected noncompliance |

**Example:** Asked about compliance, Sloth Security's management discloses that a state attorney general has sent a notice alleging that the company violated data breach notification rules. The auditor must now evaluate whether the matter could lead to a material liability or a required disclosure.

<MultipleChoice id="MCQ-AUD-00279">

Panda Industries, a nonissuer, is subject to environmental regulations that do not determine any amounts in its financial statements but could lead to large fines. Besides making inquiries about compliance, which of the following procedures is the auditor required to perform to help identify noncompliance?

- Confirm with each regulator that no violations have occurred
  > No such confirmation is required. For laws without a direct effect, the auditor's responsibility is limited to specified procedures and staying alert during the audit.
- Obtain a legal opinion on Panda's compliance with each regulation
  > The auditor is not required to obtain a legal opinion on compliance. Whether an act is noncompliance is ultimately a legal determination, outside the auditor's expertise.
- Test compliance in the same way as for income tax laws
  > Income tax laws have a direct effect on amounts in the statements, so compliance with them is tested like any other assertion. Environmental rules are other laws, which carry a narrower responsibility.
- [o] Inspect correspondence with the relevant regulatory authorities
  > For other laws and regulations, AICPA auditing standards require inquiry of management and those charged with governance and inspection of any correspondence with the relevant licensing or regulatory authorities.

Environmental regulations are other laws and regulations: they do not determine amounts in the statements, but noncompliance could bring material fines. For these laws, AICPA auditing standards require two specified procedures, inquiring of management and those charged with governance about compliance and inspecting correspondence with the relevant licensing or regulatory authorities, and the auditor stays alert for noncompliance throughout the audit. It does not require procedures designed to detect all noncompliance.

</MultipleChoice>

### Indicators of Possible Noncompliance {/* #indicators-of-possible-noncompliance */}

<Picture name="finds-letter" />

Staying alert means knowing what noncompliance looks like when it surfaces in ordinary audit work. AICPA auditing standards list information that may indicate noncompliance, and PCAOB standards give a similar list for issuers. Some indicators come from outside: investigations by regulators or government departments, payments of fines or penalties, and adverse media comment. Others show up in the transactions the auditor tests:

- Payments for unspecified services, or loans to consultants, related parties, employees, or government employees
- Sales commissions or agent's fees that appear excessive compared with those the entity or its industry ordinarily pays, or with the services actually received
- Purchases at prices well above or below market
- Unusual payments in cash, purchases by cashier's checks payable to bearer, or transfers to numbered bank accounts
- Unusual transactions with companies registered in tax havens, or payments for goods or services to a country other than the one they came from
- Unauthorized or improperly recorded transactions, and an information system that fails to provide an adequate audit trail

An indicator is not proof. It is a reason to apply the steps in the next section: understand the matter and gather the information needed to evaluate its possible effect.

<Picture name="cash" />

**Example:** Testing Panda Industries' selling expenses, the auditor finds that Panda paid a consultant in a foreign country a "success fee" of 15% of a government contract, three times the 5% Panda usually pays its sales agents, and that the invoice does not describe any services. The size of the fee compared with Panda's normal rate and the missing description are indicators of possible bribery, so the auditor follows up.

```drawing
id: FIG-AUD-00098
# This fee could be a bribe
text: Two columns of what Panda Industries pays its sales agents, as a share of the contract. The usual rate is 5%. The foreign consultant received 15%, and the invoice does not describe any services.
slide: aud/5.6/signs
[left 38]
image consultant 1:1 w=440
[right]
columns h=330 max=15
- gray The usual rate | 5%
- green This consultant | 15%
```

<MultipleChoice id="MCQ-AUD-00280">

While testing the expenses of Grizzly Inc., a nonissuer, the auditor notes four payments. Which of the following payments is most likely an indicator of possible noncompliance with laws and regulations?

- A \$40,000 legal fee paid to the law firm that drafted Grizzly's new credit agreement
  > Legal fees for a documented service, drafting a credit agreement, are an ordinary business expense with nothing unusual about them.
- A \$25,000 license fee paid to the state agency that regulates Grizzly's trucks
  > A routine license fee is a normal cost of operating under regulation. Payments of fines or penalties, not license fees, would be an indicator.
- A \$60,000 sales commission at Grizzly's usual 3% rate, paid to its regular agent
  > A commission at the entity's usual rate, paid to its regular agent, is not excessive. The indicator is a fee well above what the entity or its industry ordinarily pays, or above the services received.
- [o] A \$90,000 cash payment to a consultant for unspecified services
  > Unusual payments in cash and payments to consultants for unspecified services are both indicators of possible noncompliance, such as bribery, that call for follow-up.

AICPA auditing standards list information that may indicate noncompliance, including payments for unspecified services or loans to consultants, related parties, employees, or government employees; sales commissions or agent's fees that appear excessive; unusual payments in cash; purchases at prices well above or below market; and payments of fines or penalties. A cash payment to a consultant with no description of the services has two of these features. An indicator is not proof, so the auditor obtains an understanding of the matter and further information to evaluate its possible effect.

</MultipleChoice>

---

## When Noncompliance Is Identified or Suspected {/* #when-noncompliance-is-identified-or-suspected */}

When the auditor becomes aware of possible noncompliance, the auditor:

1. **Obtains an understanding** of the nature of the act and the circumstances in which it occurred
2. **Obtains further information** to evaluate the possible effect on the financial statements: fines, penalties, damages, contingent liabilities, and required disclosures
3. **Discusses the matter with management** and, where appropriate, those charged with governance, and may suggest that the entity consult legal counsel
4. **Considers the implications** for the rest of the audit, including the risk assessment and the reliability of management's written representations
5. **Documents** the matter, the discussions, and the conclusions

If management or those charged with governance appear to be **involved** in the noncompliance, the auditor must question the integrity of management and the reliability of every representation it has made, and consider whether to withdraw from the engagement.

<MultipleChoice id="MCQ-AUD-00281">

While reading the board minutes of Kodiak Corp., a nonissuer, the auditor learns that a state agency has begun investigating whether Kodiak failed to pay overtime required by state wage laws. Management tells the auditor it believes Kodiak complied. The possible back pay and penalties could be material. What should the auditor do?

- [o] Understand the matter and gather information to evaluate its possible effect
  > When the auditor becomes aware of possible noncompliance, it obtains an understanding of the act and the circumstances, and further information to evaluate the possible effect on the statements, such as back pay, penalties, and required disclosures.
- Decide, as a legal matter, whether Kodiak violated the state wage laws
  > Whether an act is noncompliance is ultimately a legal determination, outside the auditor's expertise. The auditor may suggest that Kodiak consult legal counsel.
- Accept management's view that Kodiak complied and document the conversation
  > Management's assurance is not enough. The auditor needs further information to evaluate the possible effect on the statements.
- Withdraw from the engagement, since possible noncompliance has been identified
  > Withdrawal is considered when, for example, management is involved in the noncompliance or will not act, not as an automatic response to an investigation.

When the auditor becomes aware of possible noncompliance, it obtains an understanding of the nature of the act and the circumstances, obtains further information to evaluate the possible effect on the financial statements (back pay, penalties, contingent liabilities, and disclosures), and discusses the matter with management and, where appropriate, those charged with governance, possibly suggesting that Kodiak consult legal counsel. It also considers the implications for the rest of the audit and documents the matter. The auditor does not decide the legal question itself.

</MultipleChoice>

### The AICPA Code's NOCLAR Requirements {/* #the-aicpa-codes-noclar-requirements */}

Since June 30, 2023, the AICPA Code of Professional Conduct has included interpretations on **Responding to Noncompliance With Laws and Regulations (NOCLAR)**, under the Integrity and Objectivity Rule, for members in public practice and members in business. They reach acts and omissions, intentional or not, that break a law or regulation and are committed by the client or by people who run it or work for it. They leave out matters that are clearly inconsequential, personal misconduct that has nothing to do with the client's business, and engagements whose purpose is to look into such a matter, such as an investigation.

A member who encounters NOCLAR during an audit works through it in order:

1. **Understand it.** Learn what the act was and how it happened. The member does not have to know the law as a lawyer would, since only a court finally decides whether an act was illegal.
2. **Raise it high enough.** Discuss it with the appropriate level of management, generally **at least one level above** the people who were or may have been involved. If management itself is involved, go to those charged with governance.
3. **Advise action.** Advise them to fix the consequences, to stop an act that has not happened yet, and to disclose the matter to an authority where the law requires it or it is otherwise necessary.
4. **Judge the response.** Was it timely? Was the matter investigated, fixed, and kept from happening again? In light of the answers, decide whether withdrawing from the engagement is necessary, where the law allows it.

**Example:** The plant manager of Kodiak Chemical Inc., a nonissuer, has been dumping old solvent behind the factory instead of paying to have it taken away. The auditor first finds out what was dumped, when, and how much. The plant manager reports to the vice president of operations, so the auditor takes the matter to that vice president or someone higher, not to the plant manager alone. If the vice president knew, the auditor goes to the board of directors. The auditor does not call the state's environmental agency without Kodiak's consent, unless a law or another exception to the confidentiality rule permits it.

A critical exam distinction separates U.S. ethics rules from international rules on **external disclosure**. Unlike international ethics standards (the IESBA Code), which permit a member to disclose severe noncompliance to an outside authority in the public interest, the **AICPA Code does not override client confidentiality**. A CPA may **not** disclose client noncompliance to regulators or other outside parties without the client's consent unless disclosure is required by law, regulation, or a specific legal exception, such as **Exchange Act Section 10A** for issuers, **GAGAS or Single Audit** reporting requirements, or a validly issued **subpoena**.

The interpretation for members in business works the same way inside a company, and it asks more of directors, officers, and other senior accountants than of their staff (see [Members in Business: Disagreeing With a Supervisor](/textbooks/aud/ethics-professional-responsibilities-and-general-principles/code-of-professional-conduct#members-in-business-disagreeing-with-a-supervisor)).

NOCLAR also affects new engagements. Under AICPA auditing standards, before accepting an engagement the successor auditor must ask the predecessor auditor about any identified or suspected fraud and noncompliance with laws and regulations, and must document those inquiries.

---

## Communicating and Reporting Noncompliance {/* #communicating-and-reporting-noncompliance */}

### Inside the Entity {/* #inside-the-entity */}

<Picture name="climbs-past" />

The auditor communicates to **those charged with governance** all matters involving identified or suspected noncompliance that come to the auditor's attention, other than matters that are clearly inconsequential. Noncompliance that the auditor believes is **intentional and material** is communicated as soon as practicable. If the auditor suspects that management or those charged with governance are involved, the auditor goes to the **next higher level of authority**, such as the audit committee; if there is none, the auditor considers obtaining legal advice.

```drawing
id: FIG-AUD-00099
# Whom does the auditor tell inside the company?
text: Two questions in order. Is the matter more than clearly inconsequential? If not, the auditor does not have to report it. Are managers and the board clear of it? If not, the auditor goes to the next higher level, such as the audit committee. If both answers are yes, the auditor tells those charged with governance.
slide: aud/5.6/inside
fork
- Is it more than clearly inconsequential? | No > No need to report it
- Are managers and the board clear of it? | No > Go to the next higher level
- (end) Tell those charged with governance
```

In an issuer audit, PCAOB standards are stricter about **when**. The auditor makes sure that the audit committee is adequately informed about every illegal act that comes to its attention, unless the act is clearly inconsequential, as soon as practicable and **before the auditor's report is issued**. Under AICPA standards, that speed is required for noncompliance that the auditor believes is intentional and material.

An act can matter even when the payment is small. The auditor adds the possible fines, penalties, and damages to the amount of the act itself when judging whether it is material. Suppose that Grizzly Logistics Inc. paid an agent \$180,000, which is under materiality of \$200,000, and its lawyers expect a fine of \$500,000 to \$1,500,000. The matter is material because of the fine.

<MultipleChoice id="MCQ-AUD-00282">

During the audit of Bear Co., a nonissuer with an independent audit committee, the auditor finds evidence that Bear's CFO intentionally arranged payments to a purchasing agent at a government customer to win contracts. The payments and the possible penalties are material. Which of the following actions is most appropriate for the auditor?

- Ask the CFO to look into the payments and report back to the auditor
  > The CFO appears to be involved, so the CFO cannot be relied on to investigate or report the matter. Suspected involvement by management sends the matter to a higher level of authority.
- Report the payments directly to the government agency that was harmed
  > The auditor's duty of confidentiality ordinarily prevents reporting to outside parties. Exceptions come from law, regulation, or the type of engagement, none of which is described here.
- [o] Communicate the matter to the audit committee as soon as practicable
  > Noncompliance the auditor believes is intentional and material is communicated to those charged with governance as soon as practicable, and suspected involvement of management means going to the next higher level, such as the audit committee.
- Include the matter in the written communications issued after the audit
  > Matters involving intentional and material noncompliance are not held for routine end-of-audit communications. They are communicated as soon as practicable.

AICPA auditing standards require the auditor to communicate identified or suspected noncompliance to those charged with governance unless it is clearly inconsequential, and to do so as soon as practicable when the noncompliance appears intentional and material. When management may be involved, the auditor goes to the next higher level of authority, such as the audit committee, and considers obtaining legal advice if there is none. The auditor also reconsiders management's integrity and the reliability of its representations.

</MultipleChoice>

### Outside the Entity {/* #outside-the-entity */}

The auditor's duty of confidentiality ordinarily prevents reporting noncompliance to outside parties. Exceptions arise from law, regulation, or the type of engagement:

| Situation | Reporting Obligation |
|---|---|
| **Successor auditor inquiries** | The predecessor responds to the successor's inquiries about fraud and NOCLAR, with the client's permission |
| **Subpoena or legal proceedings** | The auditor may be compelled to provide information |
| **GAGAS and single audits** | Government auditing requirements may require reporting to the funding agency or other outside parties |
| **Issuer audits (Section 10A)** | A specific escalation process under the Securities Exchange Act, described below |

<MultipleChoice id="MCQ-AUD-00283">

The auditor of Bruin Community Foundation, a nongovernmental, not-for-profit entity, identifies material noncompliance with the terms of a federal grant and communicates it to Bruin's board. Which of the following circumstances could require the auditor to report the noncompliance to a party outside Bruin?

- Bruin's board decides not to repay the grant funds it spent improperly
  > Without a legal or regulatory requirement, the duty of confidentiality still applies. The Section 10A escalation process applies to issuers, not to a not-for-profit.
- A major donor asks the auditor whether Bruin complies with its grant terms
  > Answering a donor's question would breach confidentiality. Outside inquiries are not an exception, apart from a successor auditor's, answered with the client's permission.
- [o] The audit is a single audit performed under Government Auditing Standards
  > Government auditing requirements may require reporting noncompliance to the funding agency or other outside parties, one of the exceptions to confidentiality.
- The auditor concludes that Bruin's management acted intentionally
  > Intent affects how quickly the auditor communicates with those charged with governance, not whether it reports outside the entity.

The auditor's duty of confidentiality ordinarily prevents reporting noncompliance outside the entity. Exceptions arise from law, regulation, or the type of engagement: a predecessor responding to a successor's inquiries with the client's permission, a subpoena or legal proceedings, government audit requirements such as GAGAS and single audits, which may require reporting to the funding agency, and the Section 10A process for issuers. A donor's question, the board's inaction, and evidence of intent are none of these.

</MultipleChoice>

### Section 10A for Issuer Audits {/* #section-10a-for-issuer-audits */}

Section 10A of the Securities Exchange Act of 1934 sets out a sequence for illegal acts found in an audit of an issuer:

1. The auditor informs management and the audit committee, unless the act is clearly inconsequential.
2. If the act is material, senior management and the board fail to take timely and appropriate remedial action, and that failure is expected to lead to a modified report or the auditor's resignation, the auditor reports its conclusions directly to the **board of directors**.
3. The board must notify the **SEC within one business day** and give the auditor a copy of the notice.
4. If the auditor does not receive that copy within one business day, the auditor must furnish its report to the SEC itself (and may resign).

**Example:** In the audit of Grizzly Inc., an SEC registrant, the auditor finds that management paid bribes to foreign officials in violation of the FCPA. The auditor informs management and the audit committee. The amounts are material, and the board takes no remedial action. The auditor reports its conclusions to the board, which then has one business day to notify the SEC. When the auditor receives no copy of a notice, the auditor sends its report to the SEC the next business day.

Resigning does not end this duty. An auditor that resigns instead of waiting still has to send its report to the SEC within one business day after the board failed to give notice.

Suppose that the auditor gives its report to Grizzly's board on a Monday:

```drawing
id: FIG-AUD-00100
# Section 10A gives an issuer's board one business day
text: Three days in the audit of Grizzly Inc., an issuer. On Monday, the auditor reports to the board. By the end of Tuesday, the board has to notify the SEC and give the auditor a copy. By Wednesday, with no copy, the auditor sends its own report to the SEC.
slide: aud/5.6/clock/2
svg h=560
<picture name="audit" x="180" y="300" width="270" height="230" /><text x="180" y="350" text-anchor="middle">The auditor</text>
<picture name="board" x="790" y="300" width="270" height="230" /><text x="790" y="350" text-anchor="middle">Grizzly's board</text>
<picture name="government" x="1400" y="300" width="270" height="230" /><text x="1400" y="350" text-anchor="middle">The SEC</text>
<text class="ax" x="485" y="92" text-anchor="middle">Monday</text>
<arrow x="340" y="116" width="290" class="green" text="The report" />
<text class="ax" x="1095" y="92" text-anchor="middle">By Tuesday</text>
<arrow x="950" y="116" width="290" class="green" text="A notice" />
<arrow x="340" y="216" width="290" class="gray" way="back" text="A copy" />
<text class="ax" x="180" y="424">No copy by the end of Tuesday?</text>
<arrow x="180" y="446" width="1220" class="green" text="By Wednesday, the auditor sends the report itself" />
[phone]
timeline 0..3 pad=0
- 0.5 ^ Monday ;; The auditor reports to the board
- 1.5 ^ By Tuesday ;; The board notifies the SEC and gives the auditor a copy
- 2.5 ^ By Wednesday ;; No copy? The auditor sends the report to the SEC itself
```

<RealExample logos="kpmg" title="An auditor's letter under Section 10A">

<Picture name="envelope" />

Letters like this are rare. On February 2, 2004, KPMG, the auditor of Lancer, a small public company that sold drink equipment, [wrote to its board](https://www.sec.gov/Archives/edgar/data/0000768162/000110465904003308/a04-2131_1ex99d1.htm) under Section 10A. It said that likely illegal acts had come to its attention, that their effect on the statements would be material, and that Lancer "has not taken timely and appropriate remedial actions." It resigned in the same letter and reminded Lancer that it had one business day to notify the SEC. Lancer's audit committee [said that it did so the next day](https://www.sec.gov/Archives/edgar/data/0000768162/000110465904003308/a04-2131_1ex99d3.htm), and the company said that its accounting was appropriate. The letter was KPMG's conclusion, not a court's.

</RealExample>

<MultipleChoice id="MCQ-AUD-00284">

On Monday, the auditor of Panda Industries, an issuer, reports an unremedied material illegal act to the board under Section 10A of the Securities Exchange Act. By the end of Tuesday, no copy of a board notice to the SEC has arrived. What must the auditor do?

- [o] Furnish a copy of its report to the SEC within one business day
  > The board had one business day after receiving the report to notify the SEC and send the auditor a copy. When no copy arrives, the auditor must furnish its report to the SEC itself no later than one business day later.
- Notify the PCAOB of the illegal act within one business day
  > Section 10A runs the escalation to the SEC, not the PCAOB. The PCAOB oversees the auditor, but it is not the body the auditor reports the client's illegal act to.
- Report its conclusions to the audit committee again and wait for a response
  > The auditor has already gone beyond the audit committee to the full board. Once the board fails to notify the SEC on time, the next step is the auditor's own report to the SEC.
- Resign from the engagement, with no further duty to notify the SEC
  > The auditor may resign, but resigning does not end its duty. A resigning auditor must still furnish its report to the SEC within one business day.

Section 10A sets a sequence for illegal acts found in an audit of an issuer. The auditor informs management and the audit committee. If the act is material, remedial action is not taken, and that failure is expected to lead to a modified report or the auditor's resignation, the auditor reports directly to the board. The board must notify the SEC within one business day and give the auditor a copy. If the auditor receives no copy, it must furnish its report to the SEC within one business day after that failure, whether or not it also resigns.

</MultipleChoice>

---

## Effect on the Auditor's Report {/* #effect-on-the-auditors-report */}

| Situation | Effect on the Opinion |
|---|---|
| Noncompliance is properly recorded and disclosed | **Unmodified** opinion |
| Material misstatement from noncompliance (for example, an unrecorded liability for fines) and management will not correct it | **Qualified** or **adverse** opinion |
| The auditor cannot obtain enough evidence to evaluate whether noncompliance occurred or its effect | **Qualified** opinion or **disclaimer** (scope limitation) |
| Noncompliance raises substantial doubt about going concern (for example, loss of an operating license) | A separate going concern section in the report (an explanatory paragraph under PCAOB standards) |

<MultipleChoice id="MCQ-AUD-00285">

Management of Grizzly Inc., a nonissuer, will not let the auditor speak with the lawyers handling a possible export control violation. No other evidence is available about whether the violation occurred or its penalties, which could be material. Which opinion is appropriate?

- An unmodified opinion, because no violation has been proven
  > A violation need not be proven to affect the report. Without evidence about whether it occurred or what it would cost, the auditor cannot conclude that the statements are fairly presented.
- [o] A qualified opinion or a disclaimer of opinion
  > Management has kept the auditor from obtaining evidence to evaluate whether noncompliance occurred or its effect. That scope limitation leads to a qualified opinion, or a disclaimer if the possible effects are pervasive.
- A qualified opinion or an adverse opinion
  > These respond to a material misstatement the auditor has identified, such as an unrecorded liability for fines. Here the auditor cannot tell whether there is a misstatement.
- An unmodified opinion with an emphasis-of-matter paragraph
  > An emphasis-of-matter paragraph draws attention to a matter that is properly presented and disclosed. It cannot make up for evidence the auditor could not obtain.

The effect of noncompliance on the report depends on what the auditor knows. If the noncompliance is properly recorded and disclosed, the opinion is unmodified; if it causes a material misstatement that management will not correct, the opinion is qualified or adverse. Here management has prevented the auditor from obtaining evidence about whether noncompliance occurred or its effect, a scope limitation, so the opinion is qualified or disclaimed, depending on whether the possible effects are pervasive. A refusal like this also calls management's integrity into question.

</MultipleChoice>

### Evaluating the Accounting for Fines and Penalties {/* #evaluating-the-accounting-for-fines-and-penalties */}

Before deciding on the opinion, the auditor has to know whether the statements reflect the noncompliance properly, and that is an accounting question. A possible fine, penalty, or damages award is a **loss contingency**, so the auditor compares management's accounting with what U.S. GAAP requires:

| Likelihood of the loss | Required accounting |
|---|---|
| **Probable**, and the amount can be reasonably estimated | Accrue the best estimate within the range, or the **minimum** of the range if no amount is a better estimate than another; disclose any reasonably possible loss above the accrual |
| **Probable**, but the amount cannot be reasonably estimated | Disclose it, with an estimate of the possible loss or range, or a statement that no estimate can be made |
| **Reasonably possible** | Disclose it the same way, without accruing |
| **Remote** | No accrual or disclosure required |

<Picture name="dirty-water" />

The difference between what management recorded or disclosed and what U.S. GAAP requires is a misstatement, and an omitted disclosure counts as much as a missing accrual. If management will not correct a material misstatement, the opinion is qualified or adverse, as the table above shows.

**Example:** A state environmental agency has cited Bear Co. for discharges from its plant. Bear's lawyers say a fine is probable and will fall between \$300,000 and \$900,000, with no amount in the range more likely than another. Bear has recorded nothing. U.S. GAAP requires an accrual of the minimum, \$300,000, and disclosure that the fine could be up to \$600,000 more, so Bear's liability is understated by \$300,000.

```drawing
id: FIG-AUD-00101
# Bear records the low end and discloses the rest
text: A bar of Bear Co.'s possible fine, up to $900,000. The first $300,000 is the minimum of the range, which Bear records as a liability. The other $600,000 is a possible further loss, which Bear discloses in the notes.
slide: aud/5.6/fine/2
stack max=900000
- green 300000 $300,000 ;; Record it now
- (hatch) 600000 Up to $600,000 more ;; Disclose it in the notes
```

<RealExample logos="walmart" title="From an investigation to a liability">

This is how a law without a direct effect reaches the statements. Walmart was investigated for years over payments abroad and the U.S. law against bribing foreign officials. In November 2017, it said that it could now "[reasonably estimate a probable loss](https://stock.walmart.com/sec-filings/all-sec-filings/content/0000104169-17-000075/0000104169-17-000075.pdf)," and it recorded a liability of \$283 million. In June 2019, it settled for [a little more than \$282 million](https://www.sec.gov/news/press-release/2019-102).

</RealExample>

<MultipleChoice id="MCQ-AUD-00286">

Kodiak Corp.'s legal counsel estimates a probable penalty at between \$200,000 and \$700,000, with \$450,000 the most likely amount. At December 31, Year 2, Kodiak has accrued \$200,000, and overall materiality is \$180,000. By what amount is the accrued liability for the penalty understated?

- \$0
  > Accruing the minimum is right only when no amount in the range is a better estimate than another. Counsel has a best estimate, \$450,000.
- [o] \$250,000
  > When a loss is probable and one amount in the range is the best estimate, that amount is accrued: \$450,000 - \$200,000 already accrued = \$250,000.
- \$450,000
  > This is the full best estimate. Kodiak has already accrued \$200,000, so the understatement is the difference.
- \$500,000
  > This accrues the top of the range (\$700,000 - \$200,000). U.S. GAAP accrues the best estimate, not the maximum.

A probable penalty that can be reasonably estimated is accrued under U.S. GAAP at the best estimate within the range, or at the minimum only if no amount is a better estimate than another. Counsel's best estimate is \$450,000 and Kodiak has accrued \$200,000, so the liability is understated by \$450,000 - \$200,000 = \$250,000, which exceeds overall materiality of \$180,000. Kodiak must also disclose the reasonably possible loss above the accrual, up to \$250,000 more. If Kodiak will not correct the misstatement, the auditor considers a qualified or adverse opinion.

```drawing
id: FIG-AUD-01038
# What Kodiak accrued, what it owes, and what it discloses
text: A bar. The penalty, up to the top of counsel's range: $200,000 (accrued), $250,000 (missing, up to the best estimate) and $250,000 (disclose).
stack max=700000 The penalty, up to the top of counsel's range
- gray 200000 $200,000 ;; Accrued
- green 250000 __$250,000__ ;; Missing, up to the best estimate
- (hatch) 250000 $250,000 ;; Disclose
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00287">

Panda Industries, a nonissuer, is being investigated for violating state wage laws. Panda's legal counsel concludes that a fine of about \$500,000 is reasonably possible but not probable. Panda has neither accrued nor disclosed the matter and refuses to add a disclosure. The auditor concludes that the omission is material but not pervasive. Which of the following opinions should the auditor express?

- An unmodified opinion, because a reasonably possible fine is not accrued
  > Not accruing is right, but a reasonably possible loss must still be disclosed. The missing disclosure is a misstatement.
- An unmodified opinion with an emphasis-of-matter paragraph on the fine
  > An emphasis-of-matter paragraph draws attention to a matter already properly presented or disclosed. It cannot stand in for a disclosure that management left out.
- A disclaimer of opinion, because the outcome of the investigation is uncertain
  > A disclaimer responds to an inability to obtain sufficient appropriate evidence whose possible effects are pervasive. Here the auditor has the evidence and has found a misstatement.
- [o] A qualified opinion, because the required disclosure is omitted
  > A reasonably possible fine must be disclosed. Its omission is a material misstatement that management will not correct, and because it is not pervasive, the opinion is qualified.

Under U.S. GAAP, a loss contingency that is reasonably possible is not accrued but must be disclosed, with an estimate of the possible loss or range or a statement that no estimate can be made. Panda's omission is therefore a misstatement, and the auditor has the evidence to evaluate it. Because management will not correct a material misstatement whose effects are not pervasive, the opinion is qualified. An emphasis-of-matter paragraph applies only to matters already properly disclosed, and a disclaimer responds to a lack of evidence, not to an uncertainty the auditor can evaluate.

```drawing
id: FIG-AUD-01039
# How Panda's missing note leads to a qualified opinion
text: Questions in order. Is there enough evidence to judge it? If no: Qualified or disclaimer. Is the required disclosure missing? If no: Unmodified. Is the omission material? If no: Unmodified. Is it also pervasive? If yes: Adverse. At the end: Qualified.
fork
- Is there enough evidence to judge it? | No > Qualified or disclaimer
- Is the required disclosure missing? | No > Unmodified
- Is the omission material? | No > Unmodified
- Is it also pervasive? | Yes > Adverse
- (end) Qualified
```

</MultipleChoice>

---

## Related Procedures {/* #related-procedures */}

<Picture name="lawyer" />

Two other parts of the audit often surface noncompliance. The **letter of audit inquiry to the client's lawyers**, which the auditor sends and the lawyer answers directly to the auditor, corroborates management's information about litigation, claims, and assessments; it is covered in [Litigation, Claims, and Assessments](../auditing-specific-accounts-and-transactions/litigation-claims-and-assessments.md). And noncompliance can threaten an entity's survival. When Cub Entertainment's state liquor commission moves to revoke the license that its concert venues depend on, the auditor must evaluate whether there is substantial doubt about Cub's ability to continue as a going concern, as described in the [Going Concern](../completing-the-audit-and-reporting/going-concern.md) chapter.

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| **Direct-effect laws** | Same responsibility as for other material misstatements |
| **Other laws** | Inquiry of management and governance, inspection of regulatory correspondence, and alertness |
| **Identified noncompliance** | Understand it, evaluate the effect, discuss with management, consider integrity and representations |
| **NOCLAR** | AICPA Code requires understanding and internal escalation but does not override client confidentiality; AICPA standards require successor inquiries about fraud and NOCLAR |
| **Communication** | To those charged with governance unless clearly inconsequential; next higher level if management is involved |
| **Section 10A** | Auditor reports to the board; board notifies the SEC within one business day; otherwise the auditor does |
| **PCAOB** | PCAOB illegal-acts standards apply to issuer audits |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00288">

During the audit of Kodiak Corp., a nonissuer, the auditor asks management for written representations about laws and regulations. Which of the following representations is the auditor required to request?

- [o] That it has disclosed all known or suspected noncompliance to the auditor
  > AICPA auditing standards have the auditor request a written representation that all known or suspected noncompliance whose effects should be considered in preparing the statements has been disclosed to the auditor.
- That Kodiak has complied with all laws and regulations that apply to it
  > Representations are about what management knows. The standard asks management to confirm that it has disclosed known or suspected noncompliance, not to guarantee compliance with every law.
- That Kodiak's lawyers have found no violations of law during the year
  > Lawyers' views come from the letter of audit inquiry, which the lawyer answers directly to the auditor. Management cannot represent on the lawyers' behalf.
- That the auditor has tested Kodiak's compliance with every law that applies to it
  > Written representations concern management's own responsibilities and knowledge. And the auditor tests compliance only with direct-effect laws, not every law.

Among its procedures for laws and regulations, the auditor obtains written representations: AICPA auditing standards have the auditor ask management, and where appropriate those charged with governance, to state in writing that all known or suspected noncompliance whose effects should be considered in preparing the statements has been disclosed to the auditor. Representations support, but do not replace, the other procedures: inquiry, inspection of regulatory correspondence, reading minutes and contracts, and the letter of audit inquiry to the client's lawyers.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00289">

Grizzly Inc., a nonissuer, asks Honeycomb & Hollow LLP to replace its auditor. As the auditing standards require, before accepting the engagement Honeycomb asks the predecessor auditor about any identified or suspected fraud and noncompliance with laws and regulations at Grizzly. What must happen before the predecessor answers?

- Honeycomb must first accept the engagement and sign the engagement letter
  > AICPA auditing standards require the inquiries before the successor accepts the engagement, so that what it learns can affect the decision to accept.
- [o] Grizzly must give the predecessor permission to respond
  > The predecessor's duty of confidentiality still applies. It responds to the successor's inquiries once the client gives permission.
- The predecessor must first report any noncompliance to the relevant regulator
  > Confidentiality ordinarily prevents reporting noncompliance outside the entity, and a successor's inquiry creates no duty to go to a regulator.
- Honeycomb must sign a letter limiting its use of the predecessor's working papers
  > A letter like that may be requested when a successor reviews the predecessor's working papers after accepting. It is not a condition for answering the required inquiries.

Under AICPA auditing standards, a successor must ask the predecessor about identified or suspected fraud and noncompliance with laws and regulations before accepting the engagement, and must document the inquiries. The predecessor's duty of confidentiality means it answers once the client gives permission; the successor's inquiries are one of the recognized ways information about noncompliance leaves the entity. If Grizzly refused permission, Honeycomb would consider what the refusal means for accepting the engagement.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00290">

Sloth Security, a nonissuer with no audit committee, is owned and managed by its founder, its only director. The auditor finds evidence that the founder intentionally underreported a material amount of sales tax to the state. Which of the following actions should the auditor consider?

- Reporting the matter directly to the state's taxing authority
  > The auditor's duty of confidentiality ordinarily prevents reporting to outside parties. No law, regulation, or type of engagement described here creates an exception.
- Communicating the matter to Sloth's CFO instead of the founder
  > The CFO reports to the founder. When management may be involved, the auditor goes to a higher level of authority, not a lower one.
- [o] Obtaining legal advice on how to proceed
  > When the auditor suspects that those at the top are involved and there is no higher level of authority, the auditor considers obtaining legal advice.
- Holding the matter for the written communications after the audit
  > Noncompliance the auditor believes is intentional and material is communicated as soon as practicable, not held until the end of the audit.

AICPA auditing standards require the auditor to communicate noncompliance to those charged with governance, as soon as practicable when it appears intentional and material. When the auditor suspects that management or those charged with governance are involved, it goes to the next higher level of authority, such as an audit committee. Sloth has none: its founder is both management and the whole board, so the auditor considers obtaining legal advice. Confidentiality still rules out reporting to outside parties unless law, regulation, or the type of engagement requires it, and the auditor reconsiders management's integrity and its representations.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00291">

The auditor of Polar Inc., an issuer, informs management and the audit committee of material illegal payments by sales staff. Senior management and the board take timely and appropriate remedial action, and the financial statements properly reflect the matter. What further step does Section 10A of the Securities Exchange Act require?

- Report its conclusions directly to Polar's full board of directors
  > Reporting to the board is required only if senior management and the board fail to take timely and appropriate remedial action and that failure is expected to lead to a modified report or the auditor's resignation.
- Furnish a report on the illegal act to the SEC within one business day
  > The auditor reports to the SEC only after reporting to the board and receiving no copy of the board's notice to the SEC. That sequence never starts here.
- Resign from the engagement and explain the reasons to the SEC
  > Resignation is a possible consequence when remedial action is not taken. Polar's timely remedial action removes the reason for it.
- [o] No step beyond informing management and the audit committee
  > Section 10A escalates beyond informing management and the audit committee only when remedial action is not taken. Here it was, so no report to the board or the SEC is required.

Section 10A begins with informing management and the audit committee of an illegal act unless it is clearly inconsequential. The auditor reports directly to the board only if the act is material, senior management and the board fail to take timely and appropriate remedial action, and that failure is expected to lead to a modified report or the auditor's resignation. Polar took remedial action, so the escalation to the board, and from there to the SEC, does not start. The auditor still evaluates the effect on the statements, which here properly reflect the matter.

```drawing
id: FIG-AUD-01040
# Polar's remedy stops the process at the second question
text: Questions in order. Is the illegal act material? If no: Stop. Is it left without a remedy? If no: Stop, Polar took action in time. Would that change the report or make the auditor resign? If no: Stop. At the end: Report to the board.
fork
- Is the illegal act material? | No > Stop
- Is it left without a remedy? | No > __Stop__ ;; Polar took action in time
- Would that change the report or make the auditor resign? | No > Stop
- (end) Report to the board
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00292">

A state commission moves to revoke the liquor license that Cub Entertainment, a nonissuer, depends on. The auditor concludes that there is substantial doubt about Cub's ability to continue as a going concern, and Cub's notes describe the matter adequately. What should the auditor's report include?

- A qualified opinion, because the license may be revoked after year-end
  > A qualified opinion responds to a material misstatement or a scope limitation. The statements, including the disclosures about the license, are fairly presented.
- [o] An unmodified opinion with a separate going concern section
  > When noncompliance raises substantial doubt about going concern and the disclosures are adequate, the opinion is unmodified, and the report adds a separate section on the substantial doubt.
- An unmodified opinion with an emphasis-of-matter paragraph on the license
  > Substantial doubt about going concern calls for a separate going concern section with its own heading, not an emphasis-of-matter paragraph, which the auditor adds at its discretion.
- A disclaimer of opinion, because the outcome of the matter is uncertain
  > A disclaimer responds to an inability to obtain sufficient appropriate evidence whose possible effects are pervasive. An adequately disclosed uncertainty does not prevent the auditor from forming an opinion.

Noncompliance can threaten an entity's survival, as when a regulator moves to revoke a license the business depends on. The auditor evaluates whether there is substantial doubt about going concern. When there is, and the notes disclose the matter adequately, the statements are fairly presented, so the opinion is unmodified and the report adds a separate going concern section. A material misstatement would call for a qualified or adverse opinion, and a scope limitation for a qualified opinion or disclaimer; neither is present here.

</MultipleChoice>
