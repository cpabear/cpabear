---
uid: aud-fraud-risk
description: "Fraud risk: the fraud triangle, fraudulent reporting, misappropriation, revenue, and management override. Free AUD chapter with practice questions."
---

# Fraud Risk

<Picture name="fake-receipt" />

Fraud is what separates a misstatement that someone intended from one that happened by mistake, and that difference changes how the auditor must work. Management and those charged with governance are primarily responsible for preventing and detecting fraud. The auditor's responsibility is to plan and perform the audit to obtain **reasonable assurance** that the financial statements are free of material misstatement, **whether caused by fraud or error**. This chapter defines the two kinds of fraud that matter to an audit, explains the fraud triangle, walks through the auditor's required steps, lists common fraud risk factors, and covers the two fraud risks presumed in every audit: revenue recognition and management override of controls. Both AICPA auditing standards (GAAS) for nonissuers and PCAOB standards for issuers establish similar fraud responsibilities, with a few important differences for public companies.

---

## What Fraud Is {/* #what-fraud-is */}

**Fraud** is an intentional act by one or more individuals among management, those charged with governance, employees, or third parties, involving the use of deception that results in a misstatement in the financial statements being audited. **Intent** is what distinguishes fraud from **error**. The auditor does not make legal determinations of whether fraud occurred; the auditor's concern is fraud that causes a material misstatement.

<Picture name="covered-eyes" />

Fraud is harder to detect than error because it is concealed, sometimes through forged documents or collusion among several people. Fraud by management is harder to detect than fraud by employees, because management can override controls and direct others. That is why even a well-planned audit carries a higher risk of missing a material fraud than a material error, and why the standards require a specific, skeptical approach.

<MultipleChoice id="MCQ-AUD-00256">

Why is an auditor less likely to detect a material misstatement caused by fraud committed by management than one caused by fraud committed by employees?

- Management fraud usually involves amounts too small to be material
  > Management fraud tends to involve large amounts and to misstate the statements directly. Size is not what makes it hard to detect.
- [o] Management can override controls and direct others to help conceal it
  > Management's position lets it override controls that otherwise appear effective and direct employees, which makes its fraud easier to conceal than an employee's.
- The auditor's responsibility extends only to fraud committed by employees
  > The auditor seeks reasonable assurance that the statements are free of material misstatement whether caused by fraud or error, whoever commits it.
- Management fraud rarely involves forged documents or collusion with others
  > Forgery and collusion are ways of concealing fraud, and management is well placed to use them. If they were rare, management fraud would be easier to detect, not harder.

Fraud is harder to detect than error because it is concealed, sometimes through forged documents or collusion. Fraud by management is harder to detect than fraud by employees, because management can override controls that otherwise appear effective and can direct others to record or hide transactions. That is why even a well-planned audit carries a higher risk of missing a material fraud than a material error, and why auditing standards require a skeptical approach and treat management override as a fraud risk in every audit.

</MultipleChoice>

---

## Two Types of Fraud {/* #two-types-of-fraud */}

### Fraudulent Financial Reporting {/* #fraudulent-financial-reporting */}

**Fraudulent financial reporting** is an intentional misstatement or omission designed to deceive users of the financial statements. It is usually committed by **management** and may involve:

- Manipulating, falsifying, or altering accounting records or supporting documents
- Misrepresenting or intentionally omitting events, transactions, or other significant information
- Intentionally misapplying accounting principles for amounts, classification, presentation, or disclosure

**Example:** Polar Inc.'s CFO tells the accounting staff to record fictitious sales in the last week of the year so that earnings meet analysts' expectations.

### Misappropriation of Assets {/* #misappropriation-of-assets */}

<Picture name="kept-money" />

**Misappropriation of assets** is theft or misuse of the entity's assets. It can be committed by **employees at any level** and is often accompanied by false records to hide the loss. Examples include embezzling cash receipts, stealing inventory, paying fictitious vendors, and using company assets for personal purposes.

**Example:** A warehouse supervisor at Grizzly Inc. diverts finished goods to a personal storage unit, sells them, and adjusts the inventory records to hide the shortages.

Fraudulent financial reporting usually involves management and misstates the statements directly, typically by overstating revenue or assets or understating liabilities and expenses. Misappropriation is usually committed by employees and is often immaterial, though it can be material when amounts are large or the concealment distorts the records.

```drawing
id: FIG-AUD-00090
# One misstates the books, and the other is theft
text: Two frauds side by side. At Polar Inc., the CFO has fictitious sales recorded so that earnings meet expectations, which is fraudulent financial reporting. At Grizzly Inc., a warehouse supervisor takes finished goods and changes the inventory records, which is misappropriation of assets.
slide: aud/5.4/kinds
buckets h=270
- ![pumps-profit] Fraudulent financial reporting
  - Polar's CFO adds sales // that never happened
  - Usually by management
- ![forklift] Misappropriation of assets
  - Grizzly's supervisor takes goods // and changes the inventory records
  - By employees at any level
```

<MultipleChoice id="MCQ-AUD-00257">

In planning the audit of Panda Industries, the auditor considers four ways a fraud could occur. Which of the following is misappropriation of assets?

- [o] A purchasing manager approves invoices from a shell company she secretly owns
  > Paying a sham vendor diverts Panda's cash to the manager. It is theft of the entity's assets, hidden by false records.
- The controller records January sales in December so Panda meets a loan covenant
  > Recording next period's sales early is improper cutoff designed to mislead the lender. It misstates the statements but takes nothing from Panda.
- The CFO leaves a pending lawsuit out of the notes to avoid alarming investors
  > Intentionally omitting significant information is fraudulent financial reporting, aimed at the users of the statements.
- Management keeps obsolete inventory at cost to avoid recording a write-down
  > Intentionally misapplying accounting principles to overstate assets is fraudulent financial reporting.

Fraudulent financial reporting is an intentional misstatement or omission designed to deceive users: manipulating records, omitting significant information, or misapplying accounting principles, usually by management. Misappropriation of assets is theft or misuse of the entity's assets, which employees at any level can commit and which is often hidden by false records. A manager approving payments to her own shell company takes cash from Panda; the other three misstate the statements without taking anything.

</MultipleChoice>

---

## The Fraud Triangle {/* #the-fraud-triangle */}

The **fraud triangle** describes three conditions that are generally present when fraud occurs. Auditing standards organize fraud risk factors around them.

| Condition | What It Means | Examples |
|---|---|---|
| **Incentive or pressure** | A reason to commit fraud | Earnings targets, bonuses tied to results, debt covenants, analyst expectations, personal debts |
| **Opportunity** | Circumstances that allow fraud to be committed | Weak or absent controls, poor segregation of duties, ineffective oversight, complex structures, management able to override controls |
| **Attitude or rationalization** | A mindset that lets the person justify the act | "I'm only borrowing it." "The company owes me." "Everyone does it." |

**Example:** An accounts payable clerk at Sloth Security sets up a fictitious vendor and pays its invoices. The **opportunity** exists because the same person can create vendors and approve payments. The **pressure** is mounting personal credit card debt. The **rationalization** is "I've been underpaid for years, so this is what the company owes me."

```drawing
id: FIG-AUD-00091
# The three sides of the fraud triangle at Sloth Security
text: A triangle with a side for each condition. Pressure: the clerk's credit card debt. Opportunity: the clerk can create vendors and approve payments. Rationalization: the clerk feels underpaid. The opportunity side is green, because it is the one that controls can change.
slide: aud/5.4/chance
svg h=600
<path d="M840 50L580 460H1100" stroke="var(--text)" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none" />
<path d="M840 50L1100 460" stroke="var(--green)" stroke-width="16" stroke-linecap="round" fill="none" />
<text x="640" y="200" text-anchor="end" font-weight="500">Pressure</text><text class="ax" x="640" y="250" text-anchor="end">Mounting credit card debt</text>
<text x="1040" y="200" font-weight="500">Opportunity</text><text class="ax" x="1040" y="250">The same clerk creates vendors</text><text class="ax" x="1040" y="296">and approves the payments</text>
<text x="840" y="534" text-anchor="middle" font-weight="500">Rationalization</text><text class="ax" x="840" y="584" text-anchor="middle">"I've been underpaid for years"</text>
[phone]
svg h=760
<path d="M380 30L180 340H580" stroke="var(--text)" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none" />
<path d="M380 30L580 340" stroke="var(--green)" stroke-width="16" stroke-linecap="round" fill="none" />
<text x="230" y="170" text-anchor="end" font-weight="500">Pressure</text><text x="530" y="170" font-weight="500">Opportunity</text><text x="380" y="400" text-anchor="middle" font-weight="500">Rationalization</text>
<text class="ax" x="0" y="500">Pressure: mounting credit card debt</text>
<text class="ax" x="0" y="570">Opportunity: the same clerk creates</text><text class="ax" x="0" y="616">vendors and approves the payments</text>
<text class="ax" x="0" y="686">Rationalization: "I've been</text><text class="ax" x="0" y="732">underpaid for years"</text>
```

Internal controls act mainly on **opportunity**. Strong controls reduce it, but they cannot remove pressure or rationalization, and management can override controls. That is why management override is treated as a fraud risk in every audit.

<RealExample logos="koss" title="A limit on invoices that wire transfers got around">

<Picture name="stamp" />

A control also has to cover every way out. Koss makes headphones in Milwaukee. From fiscal 2005 to December 2009, a senior accounting officer stole more than \$30 million from it, used the money to pay personal credit card bills, and had false entries put in the books to hide the theft. According to the [SEC](https://www.sec.gov/files/litigation/complaints/2011/comp22138.pdf), the CEO was supposed to approve every invoice of \$5,000 or more, but the officer paid with wire transfers and cashier's checks, which were not invoices, so the rule never saw them. The officer [pleaded guilty](https://www.sec.gov/litigation/litreleases/lr-22138) in 2010, and Koss restated two fiscal years and three quarters of a third. The theft grew until it was found, by the company's own count:

```drawing
id: FIG-AUD-00092
# The theft at Koss kept growing
text: Three columns of what was stolen from Koss, by the company's own count. $5.1 million in fiscal 2008, $8.5 million in fiscal 2009, and $10.3 million from July to December 2009.
slide: aud/5.4/hook/3
[left 34]
image headphones 1:1 w=420
[right]
columns h=380 $
- gray Fiscal 2008 | $5.1 million
- gray Fiscal 2009 | $8.5 million
- green July to // December 2009 | $10.3 million
```

</RealExample>

<MultipleChoice id="MCQ-AUD-00258">

In planning the audit of Grizzly Inc., the auditor considers four fraud risk factors. Which of the following indicates an opportunity to commit fraudulent financial reporting?

- Senior management's bonuses depend on meeting an aggressive earnings target
  > A bonus tied to earnings gives management a reason to misstate results. It is an incentive or pressure, not an opportunity.
- [o] One executive dominates management without effective board oversight
  > Domination of management by one person without effective oversight lets that person override controls and direct others, which is an opportunity to commit fraud.
- Management frequently disputes the auditor's accounting positions
  > Frequent disputes with the auditor reveal management's attitude toward financial reporting. It is an attitude or rationalization factor.
- Many companies in Grizzly's industry are failing as demand declines
  > A declining industry threatens the entity's financial stability and creates pressure to misstate results. It does not make a fraud easier to commit or conceal.

The fraud triangle has three conditions. Incentives and pressures give a reason to commit fraud (bonus targets, a declining industry). Opportunities are circumstances that allow it (weak controls, ineffective oversight, management dominated by one person). Attitudes and rationalizations let people justify it (disregard for controls, frequent disputes with the auditor). Internal control acts mainly on opportunity, and ineffective oversight of a dominant executive removes one of its most important checks.

</MultipleChoice>

---

## The Auditor's Required Steps {/* #the-auditors-required-steps */}

### 1. Maintain Professional Skepticism {/* #1-maintain-professional-skepticism */}

The auditor approaches the audit with a questioning mind, recognizing that a material misstatement due to fraud could exist **regardless of past experience** with the honesty and integrity of management. An audit rarely involves the authentication of documents, and the auditor is **neither trained as nor expected to be an expert in document authentication**. Unless the auditor has reason to believe otherwise, records and documents may be accepted as genuine. However, if conditions identified during the audit suggest a document is not authentic or has been altered, the auditor investigates further (for example, by confirming directly with the third party or using a specialist).

### 2. Discuss Fraud Risks as a Team {/* #2-discuss-fraud-risks-as-a-team */}

The engagement partner and key members of the engagement team hold a **discussion** (often called brainstorming) about how and where the entity's financial statements could be materially misstated due to fraud, including how management could commit and conceal fraudulent financial reporting and how assets could be misappropriated. The discussion sets aside any belief that management is honest.

### 3. Gather Information to Identify Fraud Risks {/* #3-gather-information-to-identify-fraud-risks */}

As part of risk assessment, the auditor:

- **Inquires of management** about its assessment of fraud risk, its process for identifying and responding to fraud risks, and any known, suspected, or alleged fraud
- **Inquires of those charged with governance** about their oversight of that process and whether they know of any fraud, and also inquires of internal audit and others within the entity
- Evaluates **unusual or unexpected relationships** found in analytical procedures, especially those involving revenue
- Considers **fraud risk factors** and other information obtained during the audit

**Example:** Office supplies at Sloth Security cost \$120,000 last year and \$210,000 this year, for the same people in the same office. Nobody at Sloth can explain the extra \$90,000. That does not prove anything, but it is an unexpected relationship, and one explanation is a supplier that does not exist. The auditor identifies fictitious suppliers as a fraud risk and plans a test that would find one.

### 4. Identify and Assess Fraud Risks {/* #4-identify-and-assess-fraud-risks */}

The auditor identifies the risks of material misstatement due to fraud at the financial statement level and the assertion level. Assessed fraud risks are treated as **significant risks**, so the auditor must evaluate the design and implementation of the entity's related controls.

<MultipleChoice id="MCQ-AUD-00259">

The auditor of Kodiak Corp., a nonissuer, identifies a risk of material misstatement due to fraud: Kodiak's sales manager could record fictitious sales near year-end to meet a bonus target. The auditor plans a substantive approach for revenue and does not plan to rely on Kodiak's controls. What must the auditor do about Kodiak's controls that address this risk?

- Nothing, because the auditor does not plan to rely on the controls
  > Even with a substantive approach, an assessed fraud risk is a significant risk, and the auditor must evaluate the related controls' design and implementation.
- Test their operating effectiveness, because the risk involves fraud
  > Tests of operating effectiveness are required only when the auditor plans to rely on controls or substantive procedures alone are not enough. A fraud risk calls for evaluating design and implementation.
- Report them to those charged with governance as a significant deficiency
  > Identifying a fraud risk does not mean the controls are deficient. Deficiencies are evaluated if the auditor finds them.
- [o] Evaluate their design and determine whether they have been implemented
  > Assessed fraud risks are treated as significant risks, so the auditor evaluates the design of the related controls and whether they have been implemented, whatever it plans for testing them.

Auditing standards treat assessed risks of material misstatement due to fraud as significant risks. For each one, the auditor evaluates the design of the entity's related controls and determines whether they have been implemented, as part of its risk assessment, even under a substantive approach. Testing operating effectiveness is a separate decision, required only if the auditor plans to rely on the controls or substantive procedures alone cannot provide sufficient evidence.

</MultipleChoice>

### 5. Respond to the Assessed Risks {/* #5-respond-to-the-assessed-risks */}

<Picture name="surprise-count" />

Responses work at two levels:

- **Overall responses**: assigning more experienced staff and closer supervision, evaluating whether management's choice of accounting policies (especially for subjective measurements and complex transactions) suggests fraudulent reporting, and building **unpredictability** into the audit (testing accounts or locations not normally tested, changing the timing, using different sampling methods)
- **Assertion-level responses**: changing the nature, timing, and extent of procedures, for example confirming contract terms with customers in addition to balances, or counting inventory at year-end at locations chosen without notice

<MultipleChoice id="MCQ-AUD-00260">

Panda Industries has twelve warehouses. In prior audits, the auditor observed inventory counts at the same four largest warehouses each year, always with several weeks' notice. In response to an assessed risk of fraud, the auditor wants to build an element of unpredictability into this year's audit. Which of the following responses would best achieve that?

- Assigning staff with more inventory experience to the four large warehouses
  > More experienced staff is an appropriate overall response to fraud risk, but sending them to the same sites with the same notice changes nothing that management could anticipate.
- Doubling the number of test counts made at each of the four large warehouses
  > More test counts increase the extent of a familiar procedure at familiar locations. Management would still know exactly where the auditor will be and when.
- Scheduling the observations at the four large warehouses on the usual dates
  > Repeating last year's locations and timing is the opposite of unpredictability. Anyone planning to conceal a shortage would know where to move inventory.
- [o] Observing counts, without advance notice, at warehouses not visited before
  > Testing locations not normally tested, without telling management in advance, is a textbook way to make the audit harder to anticipate and to defeat concealment.

Auditing standards require the auditor to incorporate an element of unpredictability in selecting the nature, timing, and extent of procedures, because people who commit fraud often know what auditors usually do. Examples include testing accounts or locations not normally tested, changing the timing of procedures, using different sampling methods, and performing procedures without advance notice. Assigning more experienced staff and increasing test counts are useful responses, but neither makes the audit less predictable.

</MultipleChoice>

#### Responding to the Risk of Misappropriation {/* #responding-to-the-risk-of-misappropriation */}

When the assessed fraud risk is misappropriation of assets, the responses aim at the assets at risk and at the records used to hide their loss. Common procedures under auditing standards include counting cash or securities at or near year-end; confirming account activity, including credit memos and sales returns, directly with customers; analyzing recoveries of written-off accounts; analyzing inventory shortages by location or product type; reviewing the level and propriety of senior management's expense reports; and reviewing the authorization and carrying value of loans to senior management and related parties. Computer searches are common for schemes that create fake payees: matching the vendor list against the employee list for shared addresses or phone numbers, and searching payroll records for duplicate addresses, identification numbers, or bank accounts.

<Picture name="dale-prints" />

The response should fit the scheme the auditor is worried about. A risk that a clerk is diverting customer payments and covering the loss with false credit memos calls for confirming credits with customers, not for observing inventory.

**Example:** The auditor of Sloth Security assesses a risk that someone in purchasing has set up a fictitious vendor. It matches the addresses and bank accounts in the vendor master file against the employee master file and finds a vendor whose remittance address is an accounts payable clerk's home. It then pulls every invoice from that vendor. There are 18 of them, at \$5,000 each, or \$90,000: exactly the increase in office supplies that nobody could explain. Counting the supplies in the storeroom would never have found this, because the bills themselves looked ordinary.

```drawing
id: FIG-AUD-00093
# The same address is on both of Sloth's lists
text: Two of Sloth Security's lists. In the vendor list, Evergreen Supply is at 12 Elm Lane. In the employee list, so is an accounts payable clerk.
slide: aud/5.4/match/2
[left 48]
doc Vendor master file ;; Who Sloth pays
- Otter Freight | 4 Dock Road
- (hl) Evergreen Supply | 12 Elm Lane
- Lynx Paint | 9 Harbor Road
[right]
doc Employee master file ;; Who works at Sloth
- Payroll manager | 7 Hill Street
- Warehouse worker | 31 Oak Lane
- (hl) Payables clerk | 12 Elm Lane
```

<MultipleChoice id="MCQ-AUD-00261">

The auditor of Polar Inc., a nonissuer, assesses a risk that a payroll clerk, who can add employees to the payroll system, has added fictitious employees and diverted their pay to accounts he controls. Which of the following procedures best responds to this risk?

- Recomputing gross pay for a sample of employees listed in the payroll register
  > A fictitious employee's pay is computed correctly from the rate the clerk entered. Recomputation tests accuracy, not whether the employees exist.
- Confirming year-end accrued wages with the payroll processing company
  > The processor pays whoever is in the payroll file, fictitious employees included, so its confirmation would agree with Polar's records.
- Comparing total payroll expense with the prior year and with the budget
  > A few fictitious employees among many would barely move total payroll, so a comparison at this level is unlikely to reveal them.
- [o] Searching payroll records for employees who share bank accounts or addresses
  > Pay diverted to accounts the clerk controls leaves duplicate bank accounts or addresses in the payroll records, which a computer search can find.

Responses to a misappropriation risk aim at the assets at risk and the records used to hide the loss. For fictitious employees, auditing standards highlight a computer search of payroll records for duplicate addresses, identification numbers, or bank accounts. A fictitious employee's pay is computed and processed like anyone else's, so recomputing pay, confirming with the payroll processor, and comparing totals with last year or the budget would not reveal it.

</MultipleChoice>

### 6. Evaluate the Evidence {/* #6-evaluate-the-evidence */}

The auditor considers whether analytical procedures performed near the end of the audit indicate a previously unrecognized fraud risk. When a misstatement is found, the auditor considers whether it may be **intentional**. If it may be, the auditor evaluates the implications, especially for management's integrity and the reliability of its representations, because a fraud is unlikely to be an isolated event. If a fraud or suspected fraud raises doubts about whether the auditor can continue the audit (for example, because management will not take appropriate action), the auditor considers its legal and professional responsibilities, including whether to withdraw from the engagement.

<MultipleChoice id="MCQ-AUD-00262">

Near the end of the audit of Bear Co., a nonissuer, the auditor finds that Bear's controller recorded the same \$15,000 accrual reversal twice, overstating income. Overall materiality is \$400,000. Asked about it, the controller first denies making the second entry, then admits recording it to reach a bonus threshold. What should the auditor do?

- Record the \$15,000 on the summary of uncorrected misstatements and take no other action
  > Accumulating the misstatement is necessary but not enough. A misstatement that may be intentional calls for evaluating its implications, whatever its size.
- Withdraw from the engagement at once, because the controller committed fraud
  > The auditor considers withdrawal when a fraud raises doubts about whether the audit can continue, for example because management will not act. It is not the automatic response to a fraud found.
- [o] Evaluate the implications for management's integrity and its representations
  > A fraud is unlikely to be an isolated event. When a misstatement may be intentional, the auditor evaluates its implications, especially for management's integrity and the reliability of its representations.
- Disregard the misstatement, because it is less than 4% of overall materiality
  > Size is not the test. An intentional misstatement by a member of management matters for what it says about management, even when it is immaterial.

When the auditor finds a misstatement, it considers whether the misstatement may be intentional. Here it is: the controller recorded the entry to reach a bonus and first denied it. Because a fraud is unlikely to be an isolated event, the auditor evaluates the implications for management's integrity and the reliability of its representations, which may lead it to reassess the fraud risks and change its procedures, however small the amount (\$15,000 ÷ \$400,000 = 3.75% of materiality). Fraud involving management is also communicated to those charged with governance, and withdrawal is considered only if the fraud raises doubts about whether the audit can continue.

</MultipleChoice>

### 7. Communicate {/* #7-communicate */}

<Picture name="board" />

If the auditor has identified fraud, or has information indicating that fraud may exist, the auditor brings it to the attention of the **appropriate level of management** on a timely basis. Fraud involving management, employees with significant roles in internal control, or anyone else when the fraud causes a material misstatement is communicated to **those charged with governance**. Reporting outside the entity is ordinarily prevented by confidentiality, unless a legal or regulatory requirement, a subpoena, a successor auditor's inquiries, or government audit requirements call for it.

**Example:** The clerk at Sloth Security took \$90,000, and materiality for the audit is \$500,000. The size does not settle who has to know. The auditor tells the appropriate level of management, as it would for any fraud. Because the clerk approves payments, which is a significant role in internal control, it tells those charged with governance as well. It also asks what else the clerk had access to, since a fraud is unlikely to be an isolated event.

<MultipleChoice id="MCQ-AUD-00263">

During the audit of Polar Inc., a nonissuer, the auditor discovers that a warehouse clerk stole inventory costing \$3,000 and altered the perpetual records to hide it. The clerk has no significant role in Polar's internal control, and overall materiality is \$400,000. Which of the following is the auditor required to do?

- [o] Communicate the theft on a timely basis to an appropriate level of management
  > Any identified fraud, whatever its size, is brought to the attention of an appropriate level of management on a timely basis, so that those primarily responsible for preventing and detecting fraud can act.
- Communicate the theft to those charged with governance, as for every fraud found
  > Communication to those charged with governance is required for fraud involving management, employees with significant roles in internal control, or anyone else when the fraud causes a material misstatement. A clerk's immaterial theft meets none of these.
- Report the theft to law enforcement, because the clerk committed a crime
  > The auditor's duty of confidentiality ordinarily prevents reporting to outside parties, and deciding whether a crime occurred is a legal determination, not the auditor's.
- Take no further action, because the theft is clearly immaterial to the statements
  > Immaterial fraud still has to be communicated to management. It also says something about the controls over inventory, which the auditor considers in its evaluation.

Under AICPA auditing standards, when the auditor identifies fraud or has information indicating that fraud may exist, it communicates the matter on a timely basis to an appropriate level of management, usually at least one level above the people involved. Fraud involving management, employees with significant roles in internal control, or others when the fraud causes a material misstatement must also go to those charged with governance. The auditor may agree with those charged with governance to report smaller matters as well, but the standard does not require it here.

```drawing
id: FIG-AUD-01036
# When a fraud has to go above management
text: Questions in order. Is a manager involved? If yes: Tell those charged with governance. Does the person have a significant role in controls? If yes: Tell those charged with governance. Is the misstatement material? ($3,000, against $400,000). If yes: Tell those charged with governance. At the end: Tell management, a level up.
fork
- Is a manager involved? | Yes > Tell those charged with governance
- Does the person have a significant role in controls? | Yes > Tell those charged with governance
- Is the misstatement material? ;; $3,000, against $400,000 | Yes > Tell those charged with governance
- (end) Tell management, a level up
```

</MultipleChoice>

### 8. Document Fraud Considerations {/* #8-document-fraud-considerations */}

Auditing standards require specific documentation of the auditor's consideration of fraud so that an experienced auditor can trace every risk and response:

- **Engagement team discussion:** how and when the fraud brainstorming discussion took place, the participating team members, and the significant decisions reached regarding how and where the statements could be misstated due to fraud
- **Identified fraud risks and responses:** the identified and assessed risks of material misstatement due to fraud at the financial statement and assertion levels, and the linkage between those risks and the overall and assertion-level audit responses
- **Rebuttal of the revenue recognition presumption:** if the auditor concludes that the presumed risk of fraud in revenue recognition does not apply to the engagement, the specific reasons supporting that conclusion
- **Management override procedures:** the results of the procedures performed to address the risk of management override of controls (journal entry testing, retrospective review of accounting estimates for bias, and evaluation of significant unusual transactions)
- **Communications and other conditions:** any fraud communications made to management, those charged with governance, regulators, or others, as well as any other fraud risk factors or unusual analytical relationships that led to additional audit work

---

## Fraud Risk Factors {/* #fraud-risk-factors */}

**Fraud risk factors** are events or conditions that indicate an incentive or pressure to commit fraud, provide an opportunity to commit it, or suggest an attitude or rationalization that justifies it. A risk factor does not mean fraud has occurred, but the auditor must consider each one.

| Category | Examples |
|---|---|
| **Financial pressure** | Declining profitability or cash flow; compensation heavily tied to aggressive targets; pressure to meet debt covenants |
| **Complex or unusual transactions** | Significant transactions near year-end; significant related party transactions outside the normal course of business |
| **Governance weaknesses** | Management dominated by one person or a small group; ineffective board or audit committee oversight |
| **Accounting warning signs** | Large or unusual journal entries at period end; recurring significant adjustments; aggressive estimates |
| **Attitude** | Excessive interest in the stock price; disregard for controls or regulators; frequent disputes with the auditor |
| **Employee behavior** | Living beyond one's means; refusing to take vacation; guarding duties from others |
| **Documentation** | Missing or altered documents; unexplained reconciling items; excessive credits or voids |

**Example:** At Bear Co., the CEO personally approves all journal entries over \$10,000 with no one reviewing his approvals, and several large nonroutine entries were recorded in the last week of the year. The concentration of authority and the unusual year-end entries raise the assessed risk of fraudulent financial reporting.

<MultipleChoice id="MCQ-AUD-00264">

In planning the audit of Polar Inc., the auditor notes the four conditions below. Which of them most likely indicates a risk of misappropriation of assets?

- [o] A cashier who refuses vacation and guards her duties from others
  > Refusing vacation and keeping others away from one's work are behaviors of employees hiding a theft that someone else doing the job would discover.
- Executive bonuses that depend heavily on meeting an aggressive earnings target
  > Compensation tied to aggressive targets is a financial pressure on management, a risk factor for fraudulent financial reporting.
- Significant related party transactions outside the normal course of business
  > Complex or unusual transactions, such as significant related party transactions, are risk factors for fraudulent financial reporting.
- Management's excessive interest in maintaining or increasing the stock price
  > Excessive interest in the stock price is an attitude risk factor for fraudulent financial reporting by management.

Fraud risk factors are events or conditions that indicate an incentive or pressure, an opportunity, or an attitude or rationalization. They do not mean that fraud has occurred, but the auditor considers each one. Financial pressure on management, complex or unusual transactions, and attitudes such as excessive interest in the stock price point to fraudulent financial reporting. Employee behaviors such as living beyond one's means, refusing to take vacation, and guarding duties from others point to misappropriation, because the employee may be hiding a theft that a substitute would discover.

</MultipleChoice>

### Opportunities for Misappropriation {/* #opportunities-for-misappropriation */}

<Picture name="register" />

Most of the risk factors in the table above point to fraudulent financial reporting. Misappropriation has its own opportunity factors, and auditing standards describe two kinds.

The first is the **assets themselves**. The more easily an asset can be carried off and turned into cash, the more susceptible it is to theft. Large amounts of cash on hand or processed; inventory items that are small in size, high in value, or in high demand; easily convertible assets such as bearer bonds, diamonds, or computer chips; and fixed assets that are small, marketable, or lack observable identification of ownership all invite theft.

The second is **weak control over those assets**: inadequate segregation of duties or independent checks; inadequate oversight of senior management's expenditures, such as travel and other reimbursements; inadequate supervision of employees responsible for assets, for example at remote locations; inadequate screening of job applicants who will have access to assets; inadequate recordkeeping and physical safeguards; reconciliations that are incomplete or late; and no mandatory vacations for employees who perform key control functions. Vacations matter because a person who is hiding a theft often cannot afford to be away: whoever does the job in the meantime may find it.

**Example:** Grizzly Inc. stores steel beams in an open yard at its main plant. At a remote plant that its manager seldom visits, it keeps boxes of programmable controllers, each worth \$2,000 and small enough to fit in a backpack, in an unlocked supply room. The auditor assesses a higher risk of misappropriation for the controllers than for the beams, because both the asset and the controls over it invite theft.

```drawing
id: FIG-AUD-00094
# Which one would a thief take?
text: Two of Grizzly's assets. Steel beams in the open yard are heavy and hard to carry off. Controllers in an unlocked room at a remote plant are worth $2,000 each and fit in a backpack, so their risk of theft is higher.
slide: aud/5.4/chance/3
buckets h=280
- ![steel-beams] Steel beams at the main plant
  - Heavy, and hard to carry off
- ![small-controllers] Controllers at a remote plant
  - $2,000 each, in a backpack
  - Unlocked room, few visits
  - __Higher risk of theft__
```

A thief has two jobs: to take something, and to hide it. The taking is often quick and leaves little behind, but the hiding leaves a mark in the records, and that is where a test can find it.

| Scheme | How it is hidden | A test that can find it |
|---|---|---|
| **Skimming**: a cashier keeps the cash from a sale | The sale is never recorded, so the register and the books agree | Compare the goods that left the shelf with the sales in the register |
| **Stolen customer payment** | A false credit memo lowers what the customer owes | Confirm the **credits** with the customer, not only the balance |
| **Ghost employee**: pay goes to somebody who does not work there | The name sits in a large payroll total | Look for one bank account under two names, and compare payroll with the human resources files |
| **Fictitious vendor**: bills come from a business that does not exist | Each bill is just under the amount that needs a second approval | Match the vendor list with the employee list, and look for a receiving report behind each bill |
| **Stolen goods** | The books still show the goods | Count, and compare shortages by location and by kind of product |

**Worked example:** Kodiak Hardware Co. started the year with saws and bought more, so its small store had 240 saws to sell. At year-end, 50 are on the shelf, so 190 left the store. The register shows sales of 165. The other 25 saws, at \$60 each, are \$1,500 of sales that nobody recorded, or saws that somebody took. Recalculating the register's total would never show it, because the register is right about everything that went into it.

**Worked example:** A clerk at Kodiak steals a \$4,000 check from a customer and then records a false return of goods for \$4,000, so that the customer owes nothing. If the auditor asks the customer to confirm the balance, the customer agrees that it is zero, and the books look right. If the auditor asks the customer to confirm the \$4,000 credit, the customer says that it never returned anything.

<MultipleChoice id="MCQ-AUD-00265">

In planning the audit of Panda Industries, the auditor considers which of Panda's assets are most susceptible to misappropriation. Each of the four is material to Panda's balance sheet. Which of the following is most susceptible?

- Steel coils weighing 20 tons each, stored in an open yard
  > Bulky, heavy items are hard to remove unnoticed and hard to sell. Their size works against theft, even without a fence.
- Delivery vans painted with Panda's name and fitted with GPS trackers
  > Fixed assets that carry observable identification of ownership, and can be tracked, are less susceptible than small, unmarked, marketable items.
- [o] Boxes of computer chips, each small, valuable, and easy to resell
  > Inventory that is small in size, high in value, and in high demand, and easily convertible assets such as computer chips, are the most susceptible to misappropriation.
- A warehouse building that Panda owns and leases to a tenant
  > A building cannot be carried off, and its ownership is a matter of public record. It offers little opportunity for misappropriation.

Assets are more susceptible to misappropriation when they are easy to take and easy to turn into cash: large amounts of cash; inventory that is small, valuable, or in high demand; easily convertible assets such as computer chips; and fixed assets that are small, marketable, or lack observable identification of ownership. The materiality of each balance does not change how easily it can be stolen. Computer chips combine every one of these features, while heavy coils, marked and tracked vans, and a building offer little opportunity.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00266">

In planning the audit of Bear Co., the auditor identifies the four conditions below. Which of the following most directly gives someone an opportunity to misappropriate Bear's assets?

- A cashier at one of Bear's stores is known to have large gambling debts
  > Personal debts create a pressure, a reason to steal. They do not give the cashier a way to do it.
- [o] The CFO's travel expenses are reimbursed without anyone reviewing them
  > Inadequate oversight of senior management's expenditures, such as travel and other reimbursements, is one of the control weaknesses that give an opportunity to misappropriate assets.
- A warehouse clerk often complains that Bear underpays its hourly staff
  > A belief that the company underpays its staff is a rationalization, the attitude side of the fraud triangle, not an opportunity.
- Customers mail their payments to a bank lockbox rather than to Bear's office
  > A bank lockbox keeps customer payments away from employees. It reduces the opportunity to steal receipts rather than creating one.

The fraud triangle separates incentives or pressures (the cashier's debts), opportunities, and attitudes or rationalizations (the clerk's complaints). For misappropriation, opportunities come from susceptible assets and from weak control over them, including inadequate oversight of senior management's expenditures such as travel and other reimbursements. Unreviewed reimbursements let the CFO charge personal costs to Bear without anyone noticing. A lockbox is a control that removes an opportunity.

</MultipleChoice>

---

## Revenue Recognition: A Presumed Fraud Risk {/* #revenue-recognition-a-presumed-fraud-risk */}

<Picture name="commission-win" />

The auditor must **presume** that there are risks of fraud in revenue recognition and evaluate which types of revenue, revenue transactions, or assertions give rise to them. Revenue earns this presumption because it is usually the largest line item, it often involves judgments about timing and measurement, management is under pressure to meet revenue targets, and it is easy to manipulate through:

- Fictitious sales
- Premature recognition, before the performance obligation is satisfied
- Channel stuffing (pushing customers to take goods early)
- Improper cutoff (recording next period's sales this period)
- Bill-and-hold arrangements without substance
- Side agreements that change the terms of a sale

The presumption is **rebuttable**, but only when the auditor concludes it does not apply to the engagement (for example, a single type of simple rental revenue). The auditor must document the reasons.

**Example:** Cub Entertainment earns revenue from film licensing, theatrical distribution, and merchandise, each with different recognition patterns. The auditor identifies fraud risks in the timing of licensing revenue and in year-end merchandise cutoff. The responses include reading license agreements to check when control passes, testing merchandise sales on either side of year-end, and comparing revenue by stream with industry trends.

<MultipleChoice id="MCQ-AUD-00267">

Bear Co. earns all of its revenue from one type of transaction: monthly rent under simple, fixed-price leases of storage units, with no variable payments. After considering the facts, the auditor concludes that the presumed risk of fraud in revenue recognition does not apply to Bear. What must the auditor do?

- Treat revenue as a significant risk anyway, because the presumption cannot be rebutted
  > The revenue recognition presumption is rebuttable. It is the risk of management override that can never be set aside.
- Also conclude that management override is not a fraud risk for the engagement
  > Management override is a fraud risk in every audit and cannot be rebutted, whatever the auditor concludes about revenue.
- [o] Document the reasons for concluding that the presumption does not apply
  > When the auditor concludes that the presumed fraud risk in revenue recognition does not apply, the audit documentation must include the reasons for that conclusion.
- Obtain the approval of those charged with governance for the conclusion
  > The conclusion is the auditor's professional judgment. No approval from those charged with governance is required.

Auditing standards require the auditor to presume a risk of fraud in revenue recognition and to evaluate which types of revenue, revenue transactions, or assertions give rise to it. The presumption can be overcome, as it may be for a single stream of simple rental revenue, but the auditor must document the reasons. The risk of management override is different: it is present in every audit, and the procedures that respond to it are always required.

</MultipleChoice>

### Analytical Procedures That Point to Revenue Fraud {/* #analytical-procedures-that-point-to-revenue-fraud */}

<Picture name="hidden-note" />

Step 3 above requires the auditor to evaluate unusual or unexpected relationships found in analytical procedures, especially those involving revenue. Auditing standards highlight two examples. Comparing the sales volume implied by recorded revenue with the entity's **production capacity** can expose fictitious sales, because an entity cannot sell more units than it could make or buy. And a **trend analysis of revenue and sales returns by month**, shortly before and after year-end, can reveal undisclosed side agreements that let customers return goods, which, if known, would preclude recognizing the revenue: a spike in December sales followed by a wave of January returns is the classic pattern.

Revenue and receivables move together in the same way. Fictitious or premature sales are usually recorded on account and never collected, so receivables grow faster than revenue and **days sales outstanding** (receivables ÷ revenue × 365) climbs.

**Example:** Polar Inc.'s revenue rose 5%, from \$40,000,000 to \$42,000,000, while its year-end receivables rose from \$4,000,000 to \$7,000,000. Days sales outstanding rose from \$4,000,000 ÷ \$40,000,000 × 365 = 36.5 days to \$7,000,000 ÷ \$42,000,000 × 365 = 60.8 days, although Polar's credit terms and customers did not change. The auditor treats the change as a possible sign of fictitious or premature sales and responds, for example by confirming balances and terms with customers and testing sales recorded near year-end.

```drawing
id: FIG-AUD-00095
# Polar's receivables grew 15 times as fast as its revenue
text: Two columns. Polar's revenue grew 5%, from $40,000,000 to $42,000,000. Its receivables grew 75%, from $4,000,000 to $7,000,000.
columns h=400 max=75
- gray Revenue | 5%
- green Receivables | 75%
```

<MultipleChoice id="MCQ-AUD-00268">

Panda Industries can make at most 500,000 units a year. For Year 2, it recorded revenue of \$66,000,000 at an average price of \$120 per unit, and finished goods inventory rose from 20,000 to 30,000 units. By what amount does recorded revenue exceed the most that Panda could have earned?

- \$4,800,000
  > This reverses the inventory change: it subtracts beginning inventory and adds ending inventory, giving 510,000 units available instead of 490,000.
- \$6,000,000
  > This compares recorded units with production capacity alone and ignores the inventory change. Units that went into ending inventory could not also have been sold.
- [o] \$7,200,000
  > Recorded revenue implies 550,000 units sold, but at most 20,000 + 500,000 - 30,000 = 490,000 units were available to sell, an excess of 60,000 units × \$120.
- \$9,600,000
  > This subtracts ending inventory but leaves out the 20,000 units on hand at the start of the year, which were also available to sell.

Comparing the sales volume implied by recorded revenue with production capacity is one of the analytical procedures auditing standards cite for detecting fictitious sales. Recorded revenue of \$66,000,000 at \$120 per unit implies 550,000 units sold. The most Panda could have sold is beginning inventory plus maximum production less ending inventory: 20,000 + 500,000 - 30,000 = 490,000 units. The 60,000-unit excess × \$120 = \$7,200,000 of revenue that Panda could not have earned, a strong sign of fictitious sales.

```drawing
id: FIG-AUD-01037
# Panda recorded more sales than it had units to sell
text: Bars to compare. The most that Panda could have sold: 490,000 units (20,000 on hand, plus 500,000 made, less 30,000 left). What its recorded revenue implies: 490,000 units and 60,000 ($7,200,000).
stack max=550000 The most that Panda could have sold
- gray 490000 490,000 units ;; 20,000 on hand, plus 500,000 made, less 30,000 left
stack max=550000 What its recorded revenue implies
- gray 490000 490,000 units
- green 60000 __60,000__ ;; $7,200,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00269">

Kodiak Corp.'s business is not seasonal, but sales in December, the last month of its year, were 60% higher than in any other month, and January returns of December shipments were five times the normal level. Which of the following does this most likely indicate?

- [o] Side agreements allowing customers to return December shipments
  > A trend analysis of sales and returns by month around year-end can reveal undisclosed side agreements giving customers a right of return, which, if known, would preclude recognizing the revenue.
- Strong seasonal demand for Kodiak's products during the holiday season
  > Kodiak's business is not seasonal, and genuine holiday sales would not come back at five times the normal rate in January.
- Weak credit controls over December sales to new and risky customers
  > Weak credit controls would show up as uncollected receivables and write-offs, not as goods coming back.
- Revenue understated by December shipments recorded in January
  > Recording December shipments in January would lower December sales, the opposite of the spike the auditor sees.

Auditing standards give a trend analysis of revenue and sales returns by month, shortly before and after year-end, as an example of an analytical procedure that can reveal undisclosed side agreements with customers to return goods. A December spike in sales in a business that is not seasonal, followed by unusually heavy January returns of December shipments, fits that pattern: goods were pushed to customers who could send them back, and the revenue should not have been recognized. The auditor responds, for example by confirming sales terms, including any rights of return, with customers.

</MultipleChoice>

#### Channel Stuffing, Side Agreements, and Made-Up Sales {/* #channel-stuffing-side-agreements-and-made-up-sales */}

<Picture name="channel-stuffing-crates" />

**Channel stuffing** means pushing customers, usually distributors, to take more goods before year-end than they can soon sell, often for a lower price or more time to pay. If the sale is final and the customer has to pay, it can still be revenue, but it comes out of next year's sales. If the customer may send the goods back, the company records only what it does not expect to get back. A **side agreement** that gives such a right, in an email or a letter that nobody shows to the accountants, therefore changes the accounting, while the order, the shipping documents, and the invoice all agree. So for large sales near year-end, the auditor confirms the **terms** with the customer, and asks about side agreements, rather than confirming the balance alone.

**Example:** Polar Inc., from the example above, makes valves that sell for \$100 each, and customers need about as many in every month. Its revenue was \$3,300,000 a month until December, when it was \$5,700,000. The auditor looks for what is behind the extra \$2,400,000:

- **A stuffed channel.** Ridge Supply Co., a wholesaler, usually buys 2,000 valves a month. In December it took 12,000. An email from Polar's head of sales lets it send back whatever it does not sell, and in January all 10,000 extra valves came back: 10,000 × \$100 = **\$1,000,000** that was not revenue.
- **Valves that never existed.** Polar had 26,000 valves on January 1 and 20,000 on December 31, and it can make 400,000 a year, so it sold 406,000 at most. Its revenue implies 420,000. The other 14,000 × \$100 = **\$1,400,000** is fictitious, with no orders and no shipping documents behind it.
- **What is left.** \$42,000,000 - \$1,000,000 - \$1,400,000 = **\$39,600,000**, which is less than last year's \$40,000,000.

```drawing
id: FIG-AUD-01726
# What made December so big
text: Two bars. November's revenue was $3,300,000. December's was $5,700,000: the same $3,300,000, plus $1,000,000 of valves that came back in January, plus $1,400,000 of valves that never existed.
slide: aud/10.8/capacity
stack max=5700000 November: $3,300,000
- gray 3300000 $3,300,000
stack max=5700000 December: $5,700,000
- gray 3300000 $3,300,000
- dark 1000000 $1,000,000 ;; Came back
- green 1400000 $1,400,000 ;; Never existed
```

**Gross margin** gives made-up sales away too. Nothing leaves the warehouse for a fictitious sale, so there is often no cost to record: revenue goes up, and cost of goods sold does not. Polar's gross margin is normally 40%. The \$1,400,000 takes its gross profit from \$16,240,000 on revenue of \$40,600,000 to \$17,640,000 on \$42,000,000, and its margin from 40% to 42%. A margin that rises with no change in prices, costs, or the mix of products needs an explanation.

---

## Management Override: A Fraud Risk in Every Audit {/* #management-override-a-fraud-risk-in-every-audit */}

<Picture name="boss" />

Management can override controls that otherwise appear effective. Because that risk exists in **every** entity, it is a significant risk that **cannot be rebutted**. Whatever the auditor's assessment of other risks, the auditor must:

1. **Test the appropriateness of journal entries** recorded in the general ledger and other adjustments made in preparing the statements, with a focus on entries made at the end of the period
2. **Review accounting estimates for bias**, including a retrospective review of the prior year's significant estimates to see how they turned out
3. **Evaluate the business rationale** for significant transactions that are outside the normal course of business or otherwise unusual

For journal entries, the auditor first understands the entity's financial reporting process and its controls over entries, then selects entries with the characteristics of fraud: entries to unusual or seldom-used accounts, entries by people who do not normally make entries, entries at the end of the period or after closing with little or no explanation, and entries in round numbers. The [Limitations of Controls and Management Override](../internal-control/limitations-of-controls-and-management-override.md) chapter walks through all three procedures with examples.

:::danger[Common Exam Trap]

Revenue recognition is a **rebuttable** presumption; management override is **not**. The three override procedures (journal entries, estimates, and unusual transactions) are required in every audit, regardless of the assessed risk.

:::

<MultipleChoice id="MCQ-AUD-00270">

In responding to the risk of management override at Grizzly Inc., the auditor reviews the journal entries recorded during the year to select entries for testing. Which of the following entries would the auditor most likely select?

- The monthly depreciation entries generated automatically by the fixed asset system
  > Automated, recurring entries produced by a system follow a set routine. They lack the characteristics of entries used to override controls, such as manual timing, unusual accounts, and missing support.
- The biweekly payroll entries interfaced from the payroll system, net of withholdings
  > Interfaced routine entries are processed by the system in the normal course of business. Payroll fraud is a misappropriation risk addressed elsewhere, not a sign of an override entry.
- [o] A \$750,000 post-closing entry by the CFO to a seldom-used account, unexplained
  > The entry has several fraud characteristics: it was made after closing, it is in round numbers, it uses a seldom-used account, and it has no explanation. It was also recorded by the CFO rather than by the staff who normally post entries, another sign the auditor looks for.
- The monthly utility accrual prepared by a staff accountant and reversed the next month
  > A recurring accrual prepared by the person who normally makes it, and reversed on schedule, is a routine entry with little sign of manipulation.

Auditing standards require the auditor to test the appropriateness of journal entries and other adjustments in every audit, focusing on the end of the period. Entries with fraud characteristics include entries to unrelated, unusual, or seldom-used accounts; entries made by people who do not normally make entries; entries recorded at the end of the period or after closing with little or no explanation; and entries in round numbers. Routine, system-generated entries carry the lowest risk of being used to override controls.

</MultipleChoice>

---

## PCAOB vs. AICPA Differences for Fraud {/* #pcaob-vs-aicpa-differences-for-fraud */}

The core fraud framework is the same for issuers and nonissuers (professional skepticism, brainstorming, the revenue presumption, and the three management override procedures), but two differences stand out on the exam for public company audits:

| Area | AICPA (Nonissuers) | PCAOB and SOX (Issuers) |
|---|---|---|
| **Substantive response to fraud risks** | Tests of details are required when the response to a significant risk (including a fraud risk) is substantive procedures only; if controls are also tested, substantive analytical procedures may suffice in some cases | **Tests of details are always required** for every fraud risk (and every significant risk), even when the auditor also tests and relies on controls; substantive analytical procedures alone are never sufficient |
| **Management fraud disclosures to the auditor and audit committee** | Management provides written representations on fraud at the end of the audit | **SOX Section 302** requires the CEO and CFO to certify in every quarterly and annual filing that they have disclosed **any fraud, whether or not material**, involving management or other employees with a significant role in ICFR to both the external auditors and the audit committee |

In addition, when a material illegal act (including securities fraud) goes unremedied in an issuer audit, **Exchange Act Section 10A** requires a strict escalation to the full board of directors and potentially to the SEC within one business day (covered in [Compliance with Laws and Regulations](./compliance-with-laws-and-regulations.md#section-10a-for-issuer-audits)).

---

## Looking Ahead: Revised AICPA Fraud Standard {/* #looking-ahead-sas-151 */}

<Picture name="law-books" />

The AICPA's Auditing Standards Board has approved a revised auditing standard on fraud, *The Auditor's Responsibilities Relating to Fraud in an Audit of Financial Statements*, which will replace the current AICPA fraud standard. It adds a stronger fraud focus to risk assessment, requires the auditor to understand the entity's whistleblower or fraud-reporting program, and expands the responses and communications required when fraud is identified or suspected, while keeping the revenue recognition presumption. It is effective for periods ending on or after December 15, 2028, so it is not expected to be tested before 2029; the exam continues to test the current AICPA auditing standards as described in this chapter.

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| **Fraud vs. error** | Intent is the difference; fraud is harder to detect because it is concealed; auditors are not experts in document authentication |
| **Fraudulent financial reporting** | Intentional misstatement, usually by management |
| **Misappropriation of assets** | Theft or misuse of assets, by employees at any level |
| **Fraud triangle** | Incentive or pressure, opportunity, attitude or rationalization |
| **Auditor's responsibility** | Reasonable (not absolute) assurance; skepticism; team discussion; fraud risks are significant risks |
| **Revenue recognition** | Presumed fraud risk; rebuttable with documented reasons |
| **Management override** | Present in every audit; not rebuttable; journal entries, estimates, unusual transactions |
| **Documentation** | Team discussion, fraud risks and responses, revenue rebuttal reasons, override results, and fraud communications |
| **PCAOB and SOX** | Tests of details always required for fraud risks (no analytics alone); SOX 302 requires management to disclose any fraud by management or significant ICFR staff |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00271">

Which of the following misstatements in the financial statements of Kodiak Corp. results from error rather than fraud?

- A clerk records fictitious invoices from a vendor he secretly controls and keeps the payments
  > Paying invoices to a vendor he controls is a deliberate theft of Kodiak's cash: misappropriation of assets, hidden by false records.
- [o] An accountant misreads a contract and recognizes revenue before control has passed
  > Misreading a contract is unintentional. Intent is what distinguishes fraud from error, so this misstatement, however large, is an error.
- The CFO delays recording a known loss so that Kodiak meets a loan covenant
  > Deliberately delaying a known loss to meet a covenant is an intentional misstatement designed to deceive users: fraudulent financial reporting.
- The controller omits a guarantee from the notes to avoid alarming lenders
  > Intentionally omitting significant information from the notes is fraudulent financial reporting, even though no amount in the statements changes.

Fraud is an intentional act involving deception that results in a misstatement; intent is what separates it from error. Fraudulent financial reporting includes intentionally misstating amounts and intentionally omitting significant information, and misappropriation of assets is theft, often hidden by false records. An accountant who misreads a contract makes an error. The auditor's responsibility covers both: reasonable assurance that the statements are free of material misstatement, whether caused by fraud or error.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00272">

In the engagement team's discussion of fraud risks, a senior says that Polar Inc.'s CFO has always been honest, so the team need not discuss fraudulent financial reporting by management. How should the engagement partner respond?

- Agree, and limit the discussion to how employees could misappropriate assets
  > Management fraud is harder to detect than employee fraud, and the discussion must cover how management could commit and conceal fraudulent financial reporting.
- Agree, but document the senior's long experience with Polar's management
  > Past experience is not a basis for skipping part of the discussion, and documenting it does not satisfy the requirement to consider how management could commit fraud.
- Invite the CFO to join the discussion so the team can hear management's view
  > The discussion is held within the engagement team. Discussing with the CFO how management could commit and conceal fraud would defeat its purpose and make the audit predictable.
- [o] Have the team set aside beliefs about the CFO's honesty in the discussion
  > The discussion sets aside any belief that management is honest, and professional skepticism recognizes that fraud could exist regardless of past experience with management's honesty and integrity.

The engagement partner and key team members discuss how and where the statements could be materially misstated due to fraud, including how management could commit and conceal fraudulent financial reporting. The discussion sets aside any belief that management is honest, and professional skepticism recognizes that a material misstatement due to fraud could exist regardless of past experience with management's honesty and integrity. Good experience with the CFO does not remove the need to consider management fraud, which is harder to detect than employee fraud.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00273">

The auditor of Cub Entertainment, a nonissuer, has identified risks of material misstatement due to fraud. Which of the following is an overall response to those risks rather than an assertion-level response?

- [o] Assigning staff with more experience and providing closer supervision
  > Assigning more experienced staff and supervising them more closely responds to fraud risk across the audit, not to one assertion, so it is an overall response.
- Confirming the terms of film licensing contracts directly with the licensees
  > Confirming contract terms with the other parties changes the nature of the procedures on licensing revenue, an assertion-level response.
- Testing merchandise sales recorded on either side of year-end
  > Testing sales on either side of year-end targets the cutoff of merchandise revenue, an assertion-level response.
- Counting merchandise inventory at year-end at locations chosen without notice
  > Counting inventory at year-end at locations chosen without notice changes the timing and nature of the procedures for one account, an assertion-level response.

Fraud responses work at two levels. Overall responses affect the whole audit: assigning more experienced staff and closer supervision, evaluating whether management's choice of accounting policies suggests fraudulent reporting, and building unpredictability into the audit. Assertion-level responses change the nature, timing, and extent of procedures for particular accounts and assertions, such as confirming contract terms, testing cutoff, or counting inventory at year-end at locations chosen without notice.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00274">

During the audit of Grizzly Inc., a nonissuer with an audit committee, the auditor discovers that Grizzly's sales manager, a member of management, has charged \$9,000 of personal travel to the company over the year. Overall materiality is \$350,000, and Grizzly's controls over expense reports otherwise appear effective. To whom must the auditor communicate the matter?

- Only an appropriate level of management, because the amount is immaterial
  > Size matters only for fraud by people outside management and outside significant control roles. Fraud involving management goes to those charged with governance whatever the amount.
- [o] Those charged with governance, in addition to management
  > Fraud involving management must be communicated to those charged with governance, even when the amount is immaterial, as well as to an appropriate level of management.
- The relevant taxing authority, because personal costs were deducted
  > The auditor's duty of confidentiality ordinarily prevents reporting to outside parties, and no legal or regulatory requirement described here creates an exception.
- The sales manager alone, so that he can repay the company before year-end
  > Fraud is communicated to an appropriate level of management, usually at least one level above the people involved, not only to the person who committed it.

When the auditor identifies fraud, it communicates the matter on a timely basis to an appropriate level of management, usually at least one level above the people involved. Fraud involving management, employees with significant roles in internal control, or others when it causes a material misstatement must also be communicated to those charged with governance. The sales manager is part of management, so the \$9,000, about 2.6% of overall materiality, goes to Grizzly's audit committee. It is misappropriation of assets by management, and the auditor also evaluates what it says about management's integrity and its representations.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00275">

Honeycomb & Hollow LLP has assessed the risk of material misstatement in the accounting estimates of Bear Co., a nonissuer, as low, and it plans to rely on Bear's controls over them. Which of the following procedures must Honeycomb still perform, regardless of that assessment?

- Engaging a specialist to develop an independent estimate of each one
  > A specialist may help with a complex estimate, but auditing standards do not require one. The override procedure on estimates is a review for bias.
- Testing every manual journal entry recorded during the year
  > Journal entry testing is required, but the auditor selects entries with fraud characteristics, focusing on the end of the period. It need not test every manual entry.
- Documenting why the risk of management override does not apply to Bear
  > The risk of management override is present in every audit and cannot be rebutted, so there is no basis for concluding that it does not apply.
- [o] Reviewing how the prior year's significant estimates turned out
  > A retrospective review of the prior year's significant estimates is part of reviewing estimates for bias, one of the three procedures that respond to management override in every audit.

Management override is a fraud risk in every audit and cannot be rebutted. Whatever its other assessments, the auditor tests journal entries and other adjustments, focusing on the end of the period; reviews accounting estimates for bias, including a retrospective review of how the prior year's significant estimates turned out; and evaluates the business rationale for significant unusual transactions. A low assessed risk for Bear's estimates and effective controls do not remove these procedures.

</MultipleChoice>
