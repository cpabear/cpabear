---
uid: aud-limitations-of-controls-and-management-override
description: "Why internal control has limits, how management overrides it, and the required procedures. Free AUD chapter with practice questions."
---

# Limitations of Controls and Management Override

<Picture name="answer-keys" />

Even an excellent system of internal control can fail. People make mistakes, employees can work together to get around a control, and the managers who designed the controls can simply decide not to follow them. That last limitation, **management override**, is serious enough that auditing standards treat it as a risk of material misstatement due to fraud on every audit, with specific procedures the auditor must always perform. This chapter explains the inherent limitations of internal control and how they affect the risk of material misstatement, then turns to management override: why it is always presumed, how it typically happens, the required audit procedures, and how it shapes the audit strategy and documentation.

The governing requirements are set out in **AICPA auditing standards (GAAS)** for nonissuers and **PCAOB standards** for issuers.

---

## Inherent Limitations of Internal Control {/* #inherent-limitations-of-internal-control */}

<Picture name="sticky-notes" />

Internal control can provide only **reasonable assurance**, because every system has limitations that no amount of design can remove:

- **Faulty judgment.** People decide how controls are designed and how to respond to what they find, and their decisions can be wrong, especially under time pressure or with incomplete information.
- **Human error.** A reviewer misreads a report, an employee misunderstands an instruction, or someone is simply tired.
- **Collusion.** Two or more people acting together can defeat controls that depend on separating their duties.
- **Management override.** Managers can direct others to bypass controls that apply to everyone else.
- **Cost versus benefit.** An entity will not spend more on a control than the risk is worth, so some risks are accepted.

Two practical constraints make these limitations worse. **Small entities** often cannot separate duties fully because they have too few people. And controls designed for yesterday's business can become ineffective as **conditions change**, which is why monitoring matters.

**Example:** Panda Records, a small owner-managed company, has three people in its accounting department, too few to separate authorization, recordkeeping, and custody completely. To compensate, the owner reviews every bank reconciliation and approves all disbursements over \$500. That review reduces the risk of employee error and theft, but it cannot catch everything, and it introduces a different risk: because the owner is involved in so much, the owner is also in a position to override the controls.

<MultipleChoice id="MCQ-AUD-00315">

At Grizzly Industries, different employees order goods, record their receipt, and approve payment. While every control operates exactly as designed, a purchasing agent and a receiving clerk agree to record deliveries that never arrive from a company the agent secretly owns. Which inherent limitation of internal control does this illustrate?

- Human error
  > Human error is an unintentional mistake, such as misreading a report. This scheme was deliberate.
- Management override
  > Override is management directing others to bypass controls. Neither the purchasing agent nor the receiving clerk is part of management, and no one bypassed a control.
- [o] Collusion
  > Two people acting together defeated controls that depend on separating their duties.
- Cost versus benefit
  > The cost-benefit limitation is a decision not to adopt a control because it would cost more than the risk is worth. Grizzly has the relevant controls; two employees working together defeated them.

Segregation of duties works because committing and concealing a fraud requires people with different duties to cooperate. When they collude, every control can operate as designed and the fraud can still go undetected. Collusion is one of the inherent limitations that keep internal control from providing more than reasonable assurance, which is why auditors do not treat effective controls as a guarantee against fraud.

```drawing
id: FIG-AUD-01635
# The papers agree because two people agreed
text: A table. Orders the goods, Employee: Purchasing agent; In the scheme?: Yes. Records the receipt, Employee: Receiving clerk; In the scheme?: Yes. Approves the payment, Employee: A third person; In the scheme?: No: the papers match.
table Step | Employee | In the scheme?
- Orders the goods | Purchasing agent | __=yellow Yes__
- Records the receipt | Receiving clerk | __=yellow Yes__
- Approves the payment | A third person | No: the papers match
[phone]
table Step | Who | In on it?
- Order | Agent | __=yellow Yes__
- Receipt | Clerk | __=yellow Yes__
- Payment | A third person | No: the papers match
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00316">

Sloth Security, a small company, has two accounting employees, too few to separate authorization, recordkeeping, and custody fully. To compensate, its owner-manager reviews every bank reconciliation and approves every disbursement over \$1,000. Which of the following risks does this compensating control leave unaddressed?

- Errors in the bank reconciliations the employees prepare
  > The owner's review of every reconciliation is aimed at exactly these errors.
- Theft of cash by one of the employees acting alone
  > Reviewing the reconciliations and approving disbursements makes it hard for one employee to take cash and hide it, which is the point of the compensating control.
- Disbursements over \$1,000 made without anyone's approval
  > The owner approves every disbursement over \$1,000, so this risk is addressed directly.
- [o] Override of the controls by the owner-manager
  > The control relies on the owner, who is involved in so much that the owner is also in a position to override the controls. No control the owner performs can stop the owner.

Small entities often cannot separate duties fully, so they rely on compensating controls such as an owner's review of reconciliations and approval of disbursements. Those controls reduce the risk of employee error and theft, but they cannot catch everything, and they bring a different risk: the owner-manager who performs them is in a position to override them. That is one reason the auditor treats management override as a risk on every audit, including audits of small, owner-managed companies.

```drawing
id: FIG-AUD-01636
# The owner checks everyone, and nobody checks the owner
text: The owner-manager: Checked by nobody: First employee: Checked by the owner; Second employee: Checked by the owner.
tree
- The owner-manager ;; __=yellow Checked by nobody__
  - First employee ;; Checked by the owner
  - Second employee ;; Checked by the owner
```

</MultipleChoice>

---

## Effect on the Risk of Material Misstatement {/* #effect-on-the-risk-of-material-misstatement */}

Limitations in internal control raise the **risk of material misstatement**, and the auditor considers that effect at two levels.

| Level | How limitations affect risk |
|---|---|
| **Financial statement level** | Pervasive weaknesses, such as management override or a weak tone at the top, can affect many accounts and assertions at once |
| **Assertion level** | Specific weaknesses, such as inadequate segregation of duties in the revenue cycle, raise the risk for particular assertions, such as occurrence of revenue |

<Picture name="boss" />

In assessing the effect, the auditor considers whether compensating controls exist, how significant the weakness is to the financial statements, how likely it is to lead to a misstatement, and whether it creates an **opportunity for fraud**. When the control environment itself is weak (for example, when management shows disregard for controls or for ethics), the auditor treats it as a pervasive risk, because a poor tone at the top undermines every other component.

**Example:** Bear Co.'s CFO alone selects the method, chooses the assumptions, and approves the final amount of the warranty liability, with no review by anyone else. The absence of oversight creates an opportunity for management to bias the estimate, so the auditor assesses a higher risk of material misstatement for the **valuation** of the warranty liability.

<MultipleChoice id="MCQ-AUD-00317">

In planning the audit of Kodiak Corp., the auditor identifies the following control weaknesses. Which of the following most likely raises the risk of material misstatement at the financial statement level rather than for specific assertions?

- [o] Senior management often ignores established controls when convenient
  > A poor tone at the top undermines every component of internal control and can affect many accounts and assertions at once, so it is a pervasive, financial statement level risk.
- The shipping clerk also prepares the sales invoices for the goods shipped
  > Inadequate segregation of duties in the revenue cycle raises the risk for particular assertions, such as the occurrence and accuracy of sales.
- No one independent of the cashier reviews the monthly bank reconciliation
  > This raises the risk for particular assertions about cash, such as existence. It is an assertion-level weakness.
- Counts at one warehouse are never compared with the perpetual records
  > This raises the risk for the existence of inventory at that location. It is specific to particular assertions.

Limitations in internal control raise the risk of material misstatement at two levels. Specific weaknesses, such as missing segregation of duties in one cycle, raise the risk for particular assertions. A weak control environment, such as management's disregard for controls, is pervasive: it undermines every other component and can affect many accounts at once, so the auditor responds at the financial statement level, for example by assigning more experienced staff, adding unpredictability, and seeking more evidence from outside sources.

```drawing
id: FIG-AUD-01637
# Three weaknesses reach one account, and one reaches them all
text: A table. Shipping clerk prepares invoices, Sales: Yes. Nobody reviews the bank reconciliation, Cash: Yes. Counts are never compared, Inventory: Yes. Management ignores controls, Sales: Yes; Cash: Yes; Inventory: Yes.
table Weakness | Sales | Cash | Inventory
- Shipping clerk prepares invoices | Yes | |
- Nobody reviews the bank reconciliation | | Yes |
- Counts are never compared | | | Yes
- Management ignores controls | __Yes__ | __Yes__ | __Yes__
[phone]
table Weakness | Sales | Cash | Goods
- Clerk ships and bills | Yes | |
- Bank reconciliation | | Yes |
- Warehouse counts | | | Yes
- Management ignores controls | __Yes__ | __Yes__ | __Yes__
```

</MultipleChoice>

---

## Management Override: A Risk in Every Audit {/* #management-override-a-risk-in-every-audit */}

**Management override** is management's ability to manipulate accounting records and prepare fraudulent financial statements by overriding controls that otherwise appear to be operating effectively. It cannot be prevented by the control system, because management sits above the system.

AICPA auditing standards (GAAS) and PCAOB standards recognize that the risk of management override is present in **every entity**. Although its level varies from entity to entity, the risk is a risk of material misstatement due to fraud and therefore a **significant risk**. Unlike the presumed fraud risk in revenue recognition, which the auditor may conclude does not apply in particular circumstances, the risk of management override cannot be set aside. Several reasons explain why the standards take this position: management controls the system and knows its weaknesses, override can happen at any time and in unpredictable ways, and the major frauds of recent decades have almost always involved it.

<Picture name="around-gate" />

Management override is different from a control deficiency. A deficiency means a control is poorly designed or not operating. Override means the control works for everyone else, and management deliberately goes around it.

**Example:** Honey Entertainment's CEO tells the controller to record a fictitious sale at year-end so the company meets analysts' expectations. The controller records it even though there is no contract, invoice, or shipment. Revenue controls work properly for every other transaction; management has simply bypassed them for this one.

<MultipleChoice id="MCQ-AUD-00318">

Bear Co. is a small nonissuer whose owner-manager has run the business for 20 years with no history of disputes with the auditor. The auditor concludes that the owner has little incentive to manipulate the financial statements, because Bear has no outside lenders or investors. Which of the following is correct about the risk of management override of controls?

- The auditor may conclude that the risk does not apply, as it may for revenue recognition
  > The presumed fraud risk in revenue recognition can be rebutted in particular circumstances. The risk of management override cannot.
- The auditor may omit journal entry testing if controls over entries are well designed
  > Override is the risk that management goes around controls that otherwise work, so well-designed controls over journal entries do not remove the need to test them.
- [o] The auditor must treat it as a significant risk and perform the required procedures
  > The risk of management override is present in every entity. Its level varies, but it is always a significant risk, and the three required procedures are performed on every audit.
- The auditor must assess control risk at the maximum for every relevant assertion
  > Override risk calls for specific procedures and skepticism, not a blanket conclusion that no control can be relied on.

AICPA auditing standards (GAAS) and PCAOB standards treat the risk of management override as present in every entity. Its level varies, but it is a risk of material misstatement due to fraud and therefore a significant risk, and the auditor always tests journal entries, reviews estimates for bias, and evaluates the business rationale for significant unusual transactions. Unlike the presumed fraud risk in revenue recognition, it cannot be set aside, however trustworthy management seems. An owner-manager who is involved in everything has, if anything, more opportunity to override controls.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00319">

Ursa Security's auditor tested the controls over revenue and journal entries during the year and found that they operated effectively, with no exceptions. Ursa's CEO has broad authority over the accounting staff. What should the auditor conclude about the risk of management override of controls?

- The risk is removed, because the relevant controls operated effectively
  > Override means going around controls that otherwise appear to operate effectively, so clean test results do not remove it. The controls work for everyone except the person who bypasses them.
- [o] The risk remains, because override goes around such controls
  > Management override is management's ability to manipulate records by overriding controls that otherwise appear to be operating effectively. The control system cannot prevent it, because management sits above the system.
- The risk is addressed by retesting the same controls at year-end
  > Retesting the controls shows again that they work for ordinary transactions. It does not show whether management went around them.
- The risk applies only to revenue, the area of presumed fraud risk
  > The presumed fraud risk in revenue recognition is a separate presumption. Override can affect any account, through entries, estimates, or unusual transactions.

Management override is different from a control deficiency. A deficiency means a control is poorly designed or not operating; override means the control works for everyone else and management deliberately goes around it. Because management controls the system and knows its weaknesses, effective controls over ordinary transactions do not remove the risk. The auditor treats it as a significant risk on every audit and performs the required procedures: testing journal entries, reviewing estimates for bias, and evaluating the business rationale for significant unusual transactions.

```drawing
id: FIG-AUD-01638
# Good controls stand on a road that the CEO need not take
text: Two arrows to the ledger. Ordinary sales pass the controls, which were tested and are effective. An entry that the CEO orders goes straight to the ledger and passes no control.
svg h=470
<picture name="ledger" x="1400" y="360" width="270" height="270" />
<text x="1400" y="424" text-anchor="middle" font-weight="500">The ledger</text>
<arrow x="0" y="40" width="1180" class="gray" text="Ordinary sales" />
<text x="24" y="186">Pass the controls: tested, effective</text>
<arrow x="0" y="250" width="1180" class="green" text="An entry that the CEO orders" />
<text x="24" y="396">Passes no control</text>
[phone]
svg h=650 w=760
<picture name="ledger" x="380" y="190" width="200" height="190" />
<text x="380" y="246" text-anchor="middle" font-weight="500">The ledger</text>
<arrow x="20" y="290" width="720" class="gray" text="Ordinary sales" />
<text x="44" y="432">Pass the controls: effective</text>
<arrow x="20" y="480" width="720" class="green" text="An entry that the CEO orders" />
<text x="44" y="622">Passes no control</text>
```

</MultipleChoice>

### Override Versus Management Intervention {/* #override-versus-management-intervention */}

Not every departure from a prescribed control is override. COSO distinguishes **management override**, the overruling of prescribed policies or procedures for an illegitimate purpose (personal gain, or making the entity's financial condition or compliance status look better than it is), from **management intervention**, a departure from prescribed policies or procedures for a legitimate purpose. Intervention is often necessary, because routine controls are built for routine transactions, and a nonrecurring or nonstandard transaction might be handled badly if the system were left to process it alone.

What separates the two is the purpose, and the way the departure is handled usually reveals it. Legitimate intervention is done in the open: the reason is documented, the action is approved by someone with the authority to approve it, and the people who should know about it are told. Override is usually concealed, comes with little or no explanation, often falls near the end of a period, and is aimed at a reported result or a personal benefit.

<Picture name="courthouse" />

**Example:** A court orders Bear Co. to pay a \$250,000 settlement within two days, but the normal disbursement cycle takes a week. The CFO approves a manual wire transfer outside the usual process, documents the court order and the reason for the exception, and reports it to the audit committee. That is intervention. Had the CFO instead told the accounting staff to leave the settlement out of the year's records and to tell no one, it would be override.

```drawing
id: FIG-AUD-00109
# The same court order, handled in two ways
text: Two ways for Bear Co.'s CFO to handle a court order to pay $250,000 in two days. Intervention: pay by a manual wire, write down the reason, and tell the audit committee. Override: leave the settlement out of the year's records, and tell the staff to say nothing.
slide: aud/5.5/line/2
buckets h=200
- ![explains-books] Intervention
  - Pays by a manual wire
  - Writes down the reason
  - Tells the audit committee
- ![covered-eyes] Override
  - Leaves the settlement // out of the records
  - Tells the staff to say nothing
```

<MultipleChoice id="MCQ-AUD-00320">

Which of the following actions by Kodiak Corp.'s management is management intervention rather than management override?

- The CFO has December repair invoices held until January so the year meets its profit target
  > Delaying expenses to reach a profit target serves an illegitimate purpose, a better-looking presentation of results. That is override.
- The CEO approves an unusual payment to a company owned by the CEO's spouse and tells no one
  > A concealed payment that benefits the CEO's own family is override for personal gain.
- [o] The CFO approves an urgent payment outside the usual cycle and documents why for the board
  > Departing from a prescribed procedure for a legitimate purpose, openly, with the reason documented and reported, is management intervention.
- The controller lengthens useful lives at year-end at the CEO's request, giving no reason
  > An unexplained change in an estimate at year-end, at the CEO's request, has the marks of override aimed at reported results.

COSO distinguishes management override, the overruling of prescribed policies or procedures for illegitimate purposes such as personal gain or a better-looking presentation of results, from management intervention, a departure for legitimate purposes, often to handle a nonrecurring or nonstandard transaction the routine controls were not built for. The purpose is what separates them, and the handling usually reveals it: intervention is documented and disclosed to the people who should know, while override is concealed and aimed at a result.

</MultipleChoice>

---

## How Management Override Happens {/* #how-management-override-happens */}

The standards identify three common methods, and each corresponds to one of the required procedures described in the next section.

```drawing
id: FIG-AUD-00110
# Each method has its own required test
text: Three methods of override and the test for each, the same for a nonissuer and an issuer. For inappropriate journal entries, test journal entries and other adjustments. For biased estimates, review estimates for bias. For significant unusual transactions, evaluate the business rationale.
slide: aud/5.5/every/2
cards h=220
- ![ledger] Inappropriate journal entries ;; Test entries and other adjustments
- ![tilted-scale] Biased estimates ;; Review the estimates for bias
- ![handshake] Significant unusual transactions ;; Evaluate the business rationale
```

### Inappropriate Journal Entries {/* #inappropriate-journal-entries */}

Management may record fictitious or unsupported journal entries, often near the end of a reporting period, to inflate revenue, capitalize costs that should be expenses, or understate liabilities. Such entries are often made outside the normal process, by people who do not usually make entries, or with little explanation.

**Example:** At the CFO's direction, a Grizzly Industries accountant records a \$2.4 million entry on December 31, debiting accounts receivable and crediting revenue. The entry has no invoice, customer order, or shipping record behind it. Its only purpose is to reach the annual revenue target.

<RealExample logos="adm" title="Rebates inside the company, to reach a target">

Adjustments that start from a target also happen inside a company. Archer-Daniels-Midland (ADM) had told investors that its Nutrition business would grow fast, and some managers' bonuses depended on it. In January 2026, the [SEC found](https://www.sec.gov/files/litigation/admin/2026/33-11403.pdf) that when Nutrition was about to miss, executives had ADM's other businesses give it rebates and lower prices, some on sales already on the books, "to arrive at a pre-determined financial objective." ADM reported that Nutrition's operating profit grew 20% in 2021. Without the adjustment, it would have been 17%. The changes moved profit between ADM's own businesses and did not change its total. ADM settled without admitting or denying the findings.

</RealExample>

<MultipleChoice id="MCQ-AUD-00321">

On December 31, Year 2, at the CFO's direction, a Grizzly Industries accountant records the following entry with no explanation. The \$800,000 had been charged to repairs and maintenance expense during the year for routine repairs.

```journal
Dec 31, Year 2
Dr. Equipment[a] 800,000
Cr. Repairs and Maintenance Expense[x] 800,000
```

Ignore depreciation and income taxes. What is the effect of the entry on Grizzly's Year 2 net income and its total assets at December 31, Year 2, respectively?

- No effect; overstated
  > This treats the entry as a balance sheet reclassification. Crediting repairs expense removes \$800,000 of expense, which raises net income.
- Overstated; no effect
  > The debit to equipment adds \$800,000 to assets. The entry changes both statements, not just income.
- [o] Overstated; overstated
  > Routine repairs are expenses. Moving them to equipment removes \$800,000 of expense, overstating net income, and adds \$800,000 to equipment, overstating total assets.
- Understated; overstated
  > This reverses the effect of the credit. A credit to an expense account reduces expense, so net income goes up, not down.

Management may record unsupported journal entries near the end of a period to inflate revenue, capitalize costs that should be expenses, or understate liabilities. Grizzly's entry capitalizes \$800,000 of routine repairs, so Year 2 net income and total assets are each overstated by \$800,000. The entry has the marks of override: it was made at year-end, at the CFO's direction, with no explanation, outside the normal flow of transactions.

</MultipleChoice>

### Biased Accounting Estimates {/* #biased-accounting-estimates */}

Estimates require judgment, and judgment can be bent toward a desired result.

| Estimate | How bias may appear |
|---|---|
| **Allowance for credit losses** | Understating the allowance to overstate receivables and income |
| **Warranty liability** | Understating expected claims |
| **Useful lives of assets** | Choosing long lives to reduce depreciation |
| **Fair value measurements** | Selecting favorable assumptions or models |
| **Inventory obsolescence** | Delaying write-downs of slow-moving goods |

Bias often shows up as a pattern rather than in a single estimate. Each estimate may fall within a reasonable range, yet together they all lean the same way.

**Example:** For three years, Polar Inc.'s controller has chosen useful lives at the top of the acceptable range for every new asset class. Each choice is defensible on its own, but the consistent direction, always toward lower expense, suggests possible management bias.

```drawing
id: FIG-AUD-00111
# Every choice is reasonable, and all of them lean one way
text: Three rows, one for each year. Each shows the acceptable range of useful lives for that year's new assets, from short to long, with Polar's choice at the long end every time. A longer life means less depreciation each year.
svg h=454 w=1600
<text x="300" y="36">Shorter life</text><text class="ax" x="300" y="84">More expense each year</text><text x="1500" y="36" text-anchor="end">Longer life</text><text class="ax" x="1500" y="84" text-anchor="end">Less expense each year</text>
<text x="0" y="172" font-weight="500">Year 1</text><rect x="300" y="138" width="1200" height="44" rx="22" fill="var(--track)" /><circle cx="1470" cy="160" r="22" fill="var(--green)" />
<text x="0" y="272" font-weight="500">Year 2</text><rect x="300" y="238" width="1200" height="44" rx="22" fill="var(--track)" /><circle cx="1470" cy="260" r="22" fill="var(--green)" />
<text x="0" y="372" font-weight="500">Year 3</text><rect x="300" y="338" width="1200" height="44" rx="22" fill="var(--track)" /><circle cx="1470" cy="360" r="22" fill="var(--green)" />
<text class="ax" x="300" y="442">The range that is acceptable</text><text x="1500" y="442" text-anchor="end">What Polar chose</text>
[phone]
svg h=454
<text x="150" y="36">Shorter life</text><text class="ax" x="150" y="84">More expense</text><text x="800" y="36" text-anchor="end">Longer life</text><text class="ax" x="800" y="84" text-anchor="end">Less expense</text>
<text x="0" y="172" font-weight="500">Year 1</text><rect x="150" y="138" width="650" height="44" rx="22" fill="var(--track)" /><circle cx="770" cy="160" r="22" fill="var(--green)" />
<text x="0" y="272" font-weight="500">Year 2</text><rect x="150" y="238" width="650" height="44" rx="22" fill="var(--track)" /><circle cx="770" cy="260" r="22" fill="var(--green)" />
<text x="0" y="372" font-weight="500">Year 3</text><rect x="150" y="338" width="650" height="44" rx="22" fill="var(--track)" /><circle cx="770" cy="360" r="22" fill="var(--green)" />
<text class="ax" x="150" y="442">Acceptable range</text><text x="800" y="442" text-anchor="end">Polar's choice</text>
```

<MultipleChoice id="MCQ-AUD-00322">

Each of Polar Inc.'s significant estimates falls within the auditor's reasonable range. The allowance for credit losses, the warranty liability, and the inventory write-down are near the low end, and equipment useful lives are near the long end. What should the auditor conclude?

- The estimates raise no concern, because each one is within a reasonable range
  > Bias often shows up as a pattern rather than in any single estimate. Judging each estimate alone misses the fact that all of them lean the same way.
- Each estimate is misstated by its distance from the midpoint of its range
  > An estimate within the auditor's range is not misstated just because it differs from the midpoint. The concern here is the direction the estimates share.
- The statements are materially misstated, so the opinion must be qualified
  > Indicators of possible bias are not misstatements in themselves. They call for more skepticism and a reevaluation of the estimates taken as a whole, not an automatic modification.
- [o] The estimates may show management bias, since all of them raise income
  > Each choice is defensible on its own, but every one moves toward lower expense and higher income. That consistent direction is an indicator of possible management bias.

Bias often shows up as a pattern rather than in a single estimate: each estimate may fall within a reasonable range, yet together they all lean the same way. Polar's low allowance, low warranty liability, long useful lives, and small inventory write-down all increase income. The auditor evaluates whether the judgments taken together indicate possible management bias and, if they do, reevaluates the estimates taken as a whole, considers the effect on the risk assessment, and applies more skepticism to the evidence supporting them.

```drawing
id: FIG-AUD-01639
# Four estimates in range, all on the side that raises income
text: Four rows, one for each estimate, with its acceptable range from the end that lowers income to the end that raises it. Polar's choices for the allowance for credit losses, the warranty liability, the inventory write-down, and equipment useful lives are all near the end that raises income.
svg h=510 w=1640
<text class="ax" x="620" y="40">Lowers income</text><text class="ax" x="1620" y="40" text-anchor="end">Raises income</text>
<text x="0" y="122">Allowance for credit losses</text><rect x="620" y="88" width="1000" height="44" rx="22" fill="var(--track)" /><circle cx="1510" cy="110" r="22" fill="var(--green)" />
<text x="0" y="222">Warranty liability</text><rect x="620" y="188" width="1000" height="44" rx="22" fill="var(--track)" /><circle cx="1540" cy="210" r="22" fill="var(--green)" />
<text x="0" y="322">Inventory write-down</text><rect x="620" y="288" width="1000" height="44" rx="22" fill="var(--track)" /><circle cx="1500" cy="310" r="22" fill="var(--green)" />
<text x="0" y="422">Equipment useful lives</text><rect x="620" y="388" width="1000" height="44" rx="22" fill="var(--track)" /><circle cx="1530" cy="410" r="22" fill="var(--green)" />
<text class="ax" x="620" y="496">The reasonable range</text><text x="1620" y="496" text-anchor="end">Polar's estimates</text>
[phone]
svg h=650
<text class="ax" x="0" y="36">Lowers income</text><text class="ax" x="800" y="36" text-anchor="end">Raises income</text>
<text x="0" y="110">Allowance for credit losses</text><rect x="0" y="130" width="800" height="40" rx="20" fill="var(--track)" /><circle cx="710" cy="150" r="20" fill="var(--green)" />
<text x="0" y="240">Warranty liability</text><rect x="0" y="260" width="800" height="40" rx="20" fill="var(--track)" /><circle cx="735" cy="280" r="20" fill="var(--green)" />
<text x="0" y="370">Inventory write-down</text><rect x="0" y="390" width="800" height="40" rx="20" fill="var(--track)" /><circle cx="700" cy="410" r="20" fill="var(--green)" />
<text x="0" y="500">Equipment useful lives</text><rect x="0" y="520" width="800" height="40" rx="20" fill="var(--track)" /><circle cx="725" cy="540" r="20" fill="var(--green)" />
<text class="ax" x="0" y="632">Reasonable range</text><text x="800" y="632" text-anchor="end">Polar's estimates</text>
```

</MultipleChoice>

### Significant Unusual Transactions {/* #significant-unusual-transactions */}

<Picture name="empty-front" />

Management may enter into transactions outside the normal course of business, or otherwise unusual, that achieve a reporting result or hide the substance of what happened. Warning signs include an overly complex structure, little discussion with the board, more attention to the accounting result than to the economics, and counterparties that are related parties or have little substance.

**Example:** In December, Ursa Security sells its headquarters building to an entity controlled by the CEO's brother-in-law, at a price well above market value. The sale produces a large gain that offsets the year's operating losses, and there is no apparent business reason for it.

<MultipleChoice id="MCQ-AUD-00323">

In the last week of Year 2, Kodiak Corp. sells a parcel of land for \$6 million and records a gain that turns a loss for the year into a small profit. Which of the following facts most strongly suggests that the sale may have been arranged to achieve a reporting result?

- The land had been held for eight years and was not used in operations
  > Selling idle land is an ordinary reason for a sale. Nothing about the holding period suggests the transaction lacks substance.
- [o] The buyer was formed in December and is controlled by the CFO's brother
  > A related party with little substance as the counterparty is a classic warning sign, especially when the transaction produces exactly the result management needed.
- The buyer paid the full price in cash when the sale closed
  > Full payment in cash supports the substance of the sale. Seller financing to a buyer with no resources would be more worrying.
- The board approved the sale after discussing it and reviewing an independent appraisal
  > Board discussion and an independent appraisal are signs of a transaction with a business purpose. Little discussion with the board would be the warning sign.

Significant unusual transactions are outside the normal course of business or otherwise unusual, and management may use them to achieve a reporting result or hide what happened. Warning signs include an overly complex structure, little discussion with the board, more attention to the accounting result than to the economics, and counterparties that are related parties or have little substance. A newly formed buyer controlled by the CFO's brother, in a year-end sale that rescues the year's results, calls for the auditor to evaluate the business rationale closely.

</MultipleChoice>

### Other Override Techniques {/* #other-override-techniques */}

The three methods above are the ones the required procedures target, but AICPA auditing standards (GAAS) list other techniques management can use to override controls. Management can **omit, advance, or delay** the recognition of transactions and events that occurred during the period, for example by keeping the books open after year-end so that January shipments are recorded as December sales, or by holding December vendor invoices until January. It can **conceal or fail to disclose** facts that affect the amounts recorded, such as a side agreement that lets a customer return goods it cannot resell. And it can enter into complex transactions structured to misrepresent the entity's financial position or performance, or alter the records and terms of significant and unusual transactions.

<Picture name="side-letter" />

Each technique calls for a response aimed at it. Timing manipulation is tested through cutoff procedures: comparing the shipping dates of sales recorded in the last days of the year with the dates they were recorded, reviewing returns and credit memos issued after year-end, and examining payments made after year-end for liabilities that belonged in the old year. Side agreements are hard to find in the entity's own records, because keeping them out of the records is the point. So the auditor goes outside the entity, confirming the relevant terms of significant sales directly with customers, including the absence of side agreements, and asks people outside accounting, such as sales staff, about unusual terms.

**Example:** At the CFO's direction, Grizzly Industries' payables clerk holds \$90,000 of invoices for repairs performed in December, Year 2, and records them as Year 3 expenses. Year 2 pretax income is overstated by \$90,000 and Year 3 pretax income is understated by the same amount. The error reverses over the two years, but each year's financial statements are misstated.

<MultipleChoice id="MCQ-AUD-00324">

Polar Inc. records goods shipped from January 1 through January 8, Year 3, as Year 2 sales of \$500,000 and Year 2 cost of goods sold of \$350,000. Its usual gross margin is 32%. Ignoring income taxes, by what amount is Year 2 pretax income overstated?

- \$0
  > The misstatement reverses in Year 3, when the sales should have been recorded, but Year 2 income is still overstated. Each year's statements must be right on their own.
- [o] \$150,000
  > Year 2 includes \$500,000 of revenue and \$350,000 of cost of goods sold that belong to Year 3, so pretax income is overstated by the \$150,000 gross profit on those sales.
- \$160,000
  > This applies Polar's usual 32% margin to the sales. The actual cost of these goods was recorded, so the overstatement is their actual gross profit.
- \$500,000
  > This counts the revenue but ignores the \$350,000 cost of goods sold that was also moved into Year 2.

Keeping the books open after year-end advances the next year's sales into the current year, one of the override techniques auditing standards describe. Year 2 revenue is overstated by \$500,000 and Year 2 cost of goods sold by \$350,000, so Year 2 pretax income is overstated by \$500,000 - \$350,000 = \$150,000, and Year 3 pretax income is understated by the same amount. Cutoff tests that compare shipping dates with recording dates for sales near year-end are the usual way to detect it.

```drawing
id: FIG-AUD-01640
# Eight days of Year 3 profit land in Year 2
text: A timeline across two years. The goods ship from January 1 to January 8, Year 3, but their sales of $500,000 and cost of $350,000 are recorded in Year 2, which makes its pretax income $150,000 too high.
timeline -12..20 pad=0
- year gray -12..0 Year 2
- year gray 0..20 Year 3
- -6 w=420 Recorded here ;; __=yellow $150,000 too high__
- 4 w=300 Shipped here ;; $150,000 too low
- span green 0..8 January 1 to 8
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00325">

Bear Co. recorded large sales to three distributors in the last week of Year 2. Bear's sales staff were under pressure to meet an annual target, and the auditor suspects that management may have given the distributors unrecorded rights to return any goods they do not resell. Which of the following procedures would best address this risk?

- Asking the CFO whether Bear has made any side agreements
  > A side agreement made at management's direction would not be disclosed by management. Inquiry of management alone cannot address the risk.
- Recalculating the prices and extensions on the sales invoices
  > Recalculation tests the arithmetic of the invoices. A side agreement changes the terms of the sale, not its arithmetic.
- Vouching the recorded sales to signed sales orders, invoices, and shipping documents
  > Bear's own documents show the sale as recorded. A side agreement is kept out of them, which is why it is hard to find inside the entity.
- [o] Confirming the terms with the distributors, including any side agreements
  > Side agreements are concealed from the entity's records, so the auditor goes to the other party. Confirming the relevant terms of the sales, including the absence of side agreements, tests whether undisclosed terms exist.

Concealing facts that affect recorded amounts, such as a side agreement that grants a right of return, is one of the techniques management can use to override controls. Because the point of a side agreement is that it stays out of the entity's records, procedures inside Bear will not find it. The auditor confirms the relevant terms directly with the customers, including the absence of side agreements, and can also review returns and credit memos issued after year-end and ask sales staff about unusual terms.

</MultipleChoice>

---

## Required Audit Procedures {/* #required-audit-procedures */}

Because the risk of management override exists on every audit, AICPA auditing standards (GAAS) and PCAOB standards require the auditor to perform three procedures on every engagement, whatever the auditor's assessment of other fraud risks.

### 1. Test the Appropriateness of Journal Entries and Other Adjustments {/* #1-test-the-appropriateness-of-journal-entries-and-other-adjustments */}

<Picture name="books-close" />

The auditor:

- obtains an understanding of the financial reporting process and the controls over journal entries and other adjustments;
- asks people involved in the financial reporting process about inappropriate or unusual activity in processing entries;
- selects journal entries and other adjustments made **at the end of the reporting period** for testing; and
- considers the need to test entries and adjustments made **throughout the period**.

The auditor looks for characteristics associated with fraudulent entries: entries to unusual or seldom-used accounts, entries made by people who do not normally make them, entries recorded at the end of the period or after closing with little or no explanation, entries with round numbers or consistent ending digits, and entries with no account number.

**Example:** Bear Co.'s auditor obtains the complete population of the year's journal entries and uses data analytics to flag entries posted on weekends, entries posted directly by the CFO, entries to revenue in the last week of December, and round-dollar entries over \$100,000. The team traces each flagged entry to supporting documentation and asks the people who made them to explain their purpose.

One entry can trip every filter at once. Suppose that on Sunday, December 28, Year 2, Bear's CFO posts an entry for \$250,000 that debits accounts receivable and credits revenue, and leaves the explanation blank. An entry like that is the first one to ask about.

Any one clue can be innocent. Accountants often post entries after closing, and some honest entries are round. Several clues on one entry are the reason to stop, ask for what is behind it, and then ask who gained from it.

**Example:** Cub Entertainment, which runs movie theaters, closed its books on January 5, Year 2. Its auditor finds an entry dated December 31, Year 1, that was posted on January 9 at 11:42 p.m. It credits \$1,652,400 to other revenue, an account with no other activity all year, and its explanation is blank. The accountant who posted it makes entries every day, and the amount is not round, so those two filters alone would have missed it. Cub has no contract, no invoice, and no cash receipt for the entry, and the accountant says that the vice president of sales asked for it. Without the entry, Cub earned \$3,400,000. With it, profit is \$5,052,400, just past the \$5,000,000 at which the managers earn a bonus. The entry is unsupported, and the auditor now has a likely reason for it.

```drawing
id: FIG-AUD-00112
# This entry trips all four of the auditor's filters
text: One of Bear Co.'s journal entries, a debit to accounts receivable and a credit to revenue. It was posted on Sunday, December 28, so on a weekend and in the last week of December. The CFO posted it. The amount is $250,000, a round number over $100,000. The explanation is blank.
slide: aud/5.5/clues
[left 50]
doc Journal entry ;; Bear Co., Year 2
- Posted | Sunday, December 28
- Posted by | The CFO
- Debit | Accounts receivable
- Credit | Revenue
- Amount | $250,000
- Explanation | Blank
[right]
list ticks
- Posted on a weekend
- Posted by the CFO
- To revenue, in the last // week of December
- Round, and over $100,000
```

:::tip[Exam Tip]

Journal entry testing works best when management cannot predict it. Varying the selection criteria from year to year, or adding tests management would not expect, is part of incorporating **unpredictability** into the audit.

:::

<RealExample logos="healthsouth" title="Why small entries need testing too">

<Picture name="fake-equipment" />

HealthSouth, which ran surgery and rehabilitation centers, shows what a predictable test invites. In a [complaint filed in March 2003](https://www.sec.gov/litigation/complaints/comphealths.htm), the SEC alleged that the company had overstated its earnings by at least \$1.4 billion since 1999, with made-up journal entries. Many of them, it said, put fake property and equipment on the books of one center after another, in a different amount at each. The people who made the entries allegedly knew that the auditors asked only about additions above a certain dollar amount, and were "careful not to exceed the threshold." An auditor who also tests some small entries, and changes the selection from year to year, leaves no such safe place. The company has long been under other management and is now called Encompass Health.

</RealExample>

<MultipleChoice id="MCQ-AUD-00326">

Using data analytics on all of Grizzly Industries' journal entries for the year, the auditor flags entries for follow-up. Which of the following entries has the most characteristics associated with fraudulent entries?

- Monthly depreciation posted automatically by the fixed asset system
  > Recurring, system-generated entries from a subledger follow the normal process and are the least likely to be used for override.
- A month-end payroll accrual posted by the payroll accountant
  > A routine accrual made by the person who normally makes it, through the normal process, has none of the warning signs.
- A reversing entry posted on the first day of the year for a prior-year accrual
  > Reversals of routine accruals are expected at the start of a period and are made through the normal process.
- [o] A round-dollar entry by the CFO, who rarely posts entries, after closing
  > The entry is in a round amount, made after the close, by someone who does not normally make entries. Each is a characteristic associated with fraudulent entries.

To respond to the risk of management override, the auditor tests journal entries and other adjustments, focusing on the end of the period and considering entries throughout it. Characteristics associated with fraudulent entries include entries to unrelated, unusual, or seldom-used accounts; entries by people who do not normally make entries; entries recorded at the end of the period or after closing with little or no explanation; round numbers or consistent ending digits; and entries with no account number. The CFO's entry shows three of these at once.

</MultipleChoice>

#### Finding Every Entry and Adjustment {/* #finding-every-entry-and-adjustment */}

Journal entry testing can find an inappropriate entry only if the entry is in the population the auditor selects from, and management that wants to hide an entry has every reason to keep it out of the listing the auditor receives. So before selecting entries, the auditor obtains evidence that the population is **complete**. The listing is information produced by the entity, and a common test is a roll-forward: for each account, the auditor starts with the opening balance, adds the activity in the listing, and agrees the result to the closing balance in the trial balance. An account that does not roll forward means that entries are missing from the listing, or that the listing contains entries that never posted.

The population is also wider than the general ledger. Auditing standards require the auditor to test journal entries recorded in the general ledger **and other adjustments** made in preparing the financial statements, including entries posted directly to financial statement drafts. Consolidating entries, eliminations, reclassifications, and top-side adjustments often live in a spreadsheet or a consolidation system rather than in the ledger. They are made late, by senior people, with little review, which is the profile of the entries that override produces.

**Example:** Polar Inc.'s auditor rolls the year's journal entry listing forward from the opening trial balance and finds that the activity in the revenue account falls \$410,000 short of the change in its balance. The IT department explains that one batch of manual entries was left out of the export. The auditor obtains the missing batch and adds it to the population before running its selection criteria.

```drawing
id: FIG-AUD-00113
# The listing does not explain the whole change
text: Two bars for Polar's revenue account. The first is how much the balance changed during the year. The second is what the entries on the list add up to, which is $410,000 less, because one batch of manual entries was left out.
slide: aud/5.5/all/2
stack max=4000000 How much the balance changed in the year
- gray 4000000 All of the entries
stack max=4000000 What the listing adds up to
- green 3590000 The entries on the list
- (hatch) 410000 $410,000 ;; A missing batch
```

<MultipleChoice id="MCQ-AUD-00327">

Before running its selection criteria on Grizzly Industries' journal entries for the year, the auditor wants evidence that the listing of entries exported by Grizzly's IT department is complete. Which of the following procedures provides the best evidence?

- Asking the IT manager to confirm in writing that the export is complete
  > A written statement from the entity is a representation, not a test of the listing. Management that wanted to hide entries would also control the export.
- Vouching a sample of entries in the listing to their supporting documents
  > Vouching starts from entries in the listing, so it cannot find entries that were left out of it.
- [o] Rolling opening balances forward with the listing to the trial balance
  > If each account's opening balance plus the activity in the listing equals its closing balance in the trial balance, the listing accounts for all of each account's net activity. Entries left out of it would show up as a difference, unless they exactly offset each other, as an entry and its reversal do.
- Comparing the number of entries with the prior year's listing
  > A similar count in both years says little. A missing batch could easily hide in normal year-to-year variation.

Journal entry testing can find an inappropriate entry only if the entry is in the population the auditor selects from. The listing is information produced by the entity, so the auditor obtains evidence that it is complete, typically by rolling each account's opening balance forward with the activity in the listing and agreeing the result to the closing trial balance. Differences point to entries missing from the listing, which the auditor obtains before making its selections. Adjustments made outside the general ledger must be gathered as well.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00328">

Kodiak Corp., a nonissuer, prepares its consolidated financial statements in a spreadsheet. After its subsidiaries' general ledgers are closed, the CFO records a \$1.1 million reclassification and two consolidating adjustments directly in the spreadsheet. None of these entries appears in any general ledger. How should the auditor treat them in testing journal entries and other adjustments?

- Exclude them, because the test covers only general ledger entries
  > The test also covers other adjustments made in preparing the financial statements, including entries posted directly to financial statement drafts.
- [o] Include them as other adjustments made in preparing the statements
  > AICPA auditing standards (GAAS) require testing journal entries in the general ledger and other adjustments made in preparing the financial statements, so consolidating entries and top-side adjustments are part of the population.
- Include only the reclassification, since it is the only one over \$1 million
  > No dollar threshold keeps an adjustment out of the population. The auditor gathers every entry and adjustment and then applies its selection criteria.
- Exclude them, unless the engagement is an integrated audit
  > The requirement applies to every audit under AICPA auditing standards (GAAS), not just integrated audits of issuers.

The population for journal entry testing is wider than the general ledger. Consolidating entries, eliminations, reclassifications, and top-side adjustments recorded only in a consolidation spreadsheet are other adjustments made in preparing the financial statements, and AICPA auditing standards (GAAS) specifically include entries posted directly to financial statement drafts. These adjustments are often made late, by senior people, with little review, which is the profile of the entries override produces, so the auditor includes all of them.

```drawing
id: FIG-AUD-01641
# The CFO's three entries come after the ledgers close
text: A timeline. Ledgers close. The CFO adds three in the spreadsheet. Statements. A period: Entries in the ledgers. A period: Other adjustments: test these too.
timeline 0..3 pad=40
- 1 w=300 Ledgers close
- 2 w=420 The CFO adds three // in the spreadsheet
- 3 w=300 Statements
- span gray 0..1 Entries in the ledgers
- span green 1..3 __Other adjustments: test these too__
```

</MultipleChoice>

### 2. Review Accounting Estimates for Bias {/* #2-review-accounting-estimates-for-bias */}

<Picture name="telescope" />

The auditor evaluates whether the judgments and decisions management made in developing significant estimates indicate possible bias, even if each estimate is individually reasonable. If they do, the auditor reevaluates the estimates taken as a whole. The auditor also performs a **retrospective review**, comparing the judgments and assumptions behind significant estimates in the prior year's financial statements with how things actually turned out.

The retrospective review is not a second look at last year's audit. An estimate made with the information available at the time can turn out differently without having been wrong, so a single difference does not mean the prior-year statements were misstated. What the review looks for is a pattern, such as estimates that consistently turn out too low, that suggests management is shading its current estimates as well.

The direction is what matters. An estimate of refunds, returns, or warranty claims that is too low makes profit look better, and so does an allowance for credit losses that is too low. No fake entry is needed, which is why testing journal entries does not take the place of this review.

**Example:** Grizzly Industries' auditor reviews the warranty liability for the past four years. Actual warranty costs exceeded management's estimate every year, by an average of 18%. The consistent shortfall suggests a bias toward understating the liability and overstating income, so the auditor raises the assessed risk for the valuation of the warranty liability and expands substantive testing.

<MultipleChoice id="MCQ-AUD-00329">

As part of its audit of Polar Inc.'s Year 2 financial statements, the auditor compares the warranty liability Polar reported at December 31, Year 1, with the warranty claims Polar actually paid during Year 2. What is the main purpose of this procedure?

- [o] To identify whether management's estimates show a pattern of bias
  > The retrospective review shows how management's past estimates turned out, which can reveal a tendency to understate or overstate them and so a risk of bias in the current estimates.
- To decide whether the Year 1 financial statements must be restated
  > A difference between an estimate and its outcome does not by itself mean the prior-year statements were misstated. The review is not meant to question judgments made with the information available at the time.
- To test the operating effectiveness of controls over the estimate
  > Comparing an estimate with its outcome does not show whether a control operated throughout the period. Tests of controls examine how the control itself was performed.
- To replace substantive testing of the Year 2 warranty liability
  > The review informs the auditor's assessment of risk and its response, but the current-year estimate still needs its own substantive procedures.

Auditing standards require a retrospective review of the judgments and assumptions behind significant estimates in the prior year's financial statements as one of the three procedures that respond to the risk of management override. Estimates that turn out consistently too low, or consistently too high, suggest management bias, which calls for more skepticism and more evidence about the current estimates. The review is not intended to call into question the prior year's judgments, which were based on the information available then.

```drawing
id: FIG-AUD-01642
# Year 2's claims show how good the Year 1 estimate was
text: A timeline. December 31, Year 1: Warranty estimate. December 31, Year 2: A new estimate: any bias? A period: Claims really paid.
timeline 0..12 pad=40
- 0 w=420 December 31, Year 1 ;; Warranty estimate
- 12 w=420 December 31, Year 2 ;; __A new estimate: any bias?__
- span green 0..12 Claims really paid
```

</MultipleChoice>

### 3. Evaluate the Business Rationale for Significant Unusual Transactions {/* #3-evaluate-the-business-rationale-for-significant-unusual-transactions */}

<Picture name="review-talk" />

For significant transactions outside the normal course of business or that otherwise seem unusual, the auditor evaluates whether the business rationale (or its absence) suggests that the transactions were entered into to engage in fraudulent financial reporting or to conceal misappropriation of assets. The auditor considers whether the terms are consistent with arm's-length dealing and whether related parties or entities with little substance are involved.

**Example:** In the last month of the year, Honey Entertainment records \$5 million of revenue from a consulting contract with a newly formed customer. The customer has no employees and shares an office address with Honey Entertainment's chief operating officer. The auditor concludes that the transaction lacks economic substance and appears designed to inflate revenue, evaluates the effect on the financial statements, and communicates the matter to those charged with governance.

:::warning

These three procedures are **required on every audit**. The auditor cannot skip them because management has always seemed trustworthy or because other fraud risks were assessed as low.

:::

<MultipleChoice id="MCQ-AUD-00330">

In December, Honey Entertainment records \$5 million of revenue from a consulting contract with a newly formed customer. The customer has no employees and shares an office address with Honey's chief operating officer. After evaluating the transaction, the auditor concludes that it has no apparent business rationale and appears designed to inflate revenue. What should the auditor do?

- Accept the revenue, because Honey has a signed contract and an invoice
  > Documents can be created for a transaction that lacks substance. A signed contract does not answer the auditor's conclusion that the transaction appears designed to inflate revenue.
- [o] Evaluate the effect and tell those charged with governance
  > When the business rationale, or its absence, suggests fraudulent financial reporting, the auditor evaluates the effect on the financial statements and communicates the matter to those charged with governance.
- Rely on management's written representation that the contract is genuine
  > A representation cannot substitute for evidence, and it would come from the management whose transaction is in question.
- Withdraw from the engagement without performing further procedures
  > Withdrawal may become appropriate in rare cases, but the auditor first evaluates the effect on the statements and communicates with those charged with governance.

For significant transactions outside the normal course of business, the auditor evaluates whether the business rationale, or its absence, suggests that they were entered into to engage in fraudulent financial reporting or to conceal misappropriation of assets, considering whether the terms are arm's-length and whether related parties or entities with little substance are involved. Honey's contract fails on every count, so the auditor evaluates the effect on the financial statements and communicates the matter to those charged with governance.

</MultipleChoice>

#### Procedures for Significant Unusual Transactions {/* #procedures-for-significant-unusual-transactions */}

Evaluating the business rationale takes more than asking management for it. PCAOB standards spell out the procedures, and the same work supports the evaluation under AICPA auditing standards (GAAS). The auditor reads the underlying documentation, such as contracts and board minutes, and evaluates whether the terms are consistent with management's explanations and the other evidence. It determines whether the transaction was **authorized and approved** in accordance with the entity's established policies and procedures. And when the entity depends on the other party to pay a significant receivable, honor a guarantee, or perform under a loan commitment or supply arrangement, it evaluates that party's **financial capability**. A sale to a buyer that has no way to pay except with money from the seller, or by reselling the asset it bought, may have no economic substance at all.

**Example:** In December, Panda Industries sells a warehouse with a carrying amount of \$2.5 million for \$4 million, receiving \$200,000 in cash and a \$3.8 million note. The buyer was formed in November and has no other assets. Panda's auditor reads the sale agreement and the board minutes and finds that the board never approved the sale, although Panda's policy requires board approval for any sale of property over \$1 million. The buyer's financial information shows that it could pay the note only by reselling the warehouse. The auditor questions whether the sale, and its \$1.5 million gain, has substance, and raises the matter with those charged with governance.

```drawing
id: FIG-AUD-00114
# Panda's gain rests on a note that the buyer may not pay
text: Two bars of the $4 million price. Panda gets $200,000 in cash and a $3.8 million note from a buyer with no other assets. In its books, the price covers the carrying amount of $2.5 million and leaves a gain of $1.5 million.
slide: aud/5.5/deal/2
svg h=560 w=1640
<text x="0" y="36" font-weight="500">What Panda gets</text>
<bar x="0" y="64" width="78" class="green" /><bar x="96" y="64" width="1544" class="hatch" />
<text x="0" y="188">$200,000</text><text class="ax" x="0" y="236">Cash</text>
<text x="1640" y="188" text-anchor="end">$3.8 million</text><text class="ax" x="1640" y="236" text-anchor="end">A note, from a buyer with no other assets</text>
<text x="0" y="350" font-weight="500">What Panda records</text>
<bar x="0" y="378" width="1014" class="gray" /><bar x="1032" y="378" width="608" class="green" />
<text x="0" y="502">$2.5 million</text><text class="ax" x="0" y="550">The warehouse's carrying amount</text>
<text x="1640" y="502" text-anchor="end">$1.5 million</text><text class="ax" x="1640" y="550" text-anchor="end">Gain</text>
[phone]
stack max=4000000 What Panda gets
- green 200000 $200,000 ;; Cash
- (hatch) 3800000 $3.8 million ;; A note, from a buyer with no other assets
stack max=4000000 What Panda records
- gray 2500000 $2.5 million ;; The warehouse's carrying amount
- green 1500000 $1.5 million ;; Gain
```

<MultipleChoice id="MCQ-AUD-00331">

Ursa Security sells an office building with a carrying amount of \$3 million for \$5 million: \$250,000 in cash and a note from a month-old buyer with no other assets. Which procedure would best help the auditor evaluate whether the sale has economic substance?

- [o] Evaluating the buyer's ability to pay the note
  > The note is 95% of the price. A buyer with no other assets may be able to pay only if the building's value holds or Ursa supplies the money, so the buyer's financial capability goes to the heart of whether the sale is real.
- Confirming the note's balance with the buyer at year-end
  > A confirmation shows that the buyer acknowledges the debt. It says nothing about whether the buyer can pay it.
- Recomputing the gain from the sale price and the carrying amount
  > Recomputing the \$2 million gain tests its arithmetic, not whether the transaction behind it has substance.
- Inspecting the recorded deed that transfers title to the buyer
  > The deed shows the legal form of the sale. A transaction can transfer title and still lack economic substance.

For a significant unusual transaction, the auditor evaluates whether the business rationale, or its absence, suggests fraudulent financial reporting. That means reading the underlying documents and comparing their terms with management's explanations, determining whether the transaction was authorized and approved under the entity's policies, and, when the entity depends on the other party to pay a receivable or honor another obligation, evaluating that party's financial capability. Ursa's sale is financed almost entirely by a \$4.75 million note from a new buyer with no other assets, so the buyer's ability to pay is the key question.

```drawing
id: FIG-AUD-01643
# Most of the price is a promise from a month-old buyer
text: A bar. The $5 million price: $4.75 million note (worth something only if the buyer can pay) and $250,000 (cash).
stack max=5000000 The $5 million price
- (hatch) 4750000 $4.75 million note ;; __=yellow Worth something only if the buyer can pay__
- green 250000 $250,000 ;; Cash
```

</MultipleChoice>

---

## Effect on the Overall Audit Strategy {/* #effect-on-the-overall-audit-strategy */}

<Picture name="search" />

The three required procedures are a floor, not a ceiling. When the risk of override is higher than usual, for example because of new management, intense pressure to meet targets, or weak oversight by the board, the auditor adjusts the **nature, timing, and extent** of procedures.

The auditor changes the **nature** of procedures by relying more on evidence from independent outside sources, such as confirmations, and by building in unpredictability, for example by testing locations or accounts management would not expect. The auditor changes the **timing** by performing more work at or near year-end, when override is most likely, and by performing some procedures without advance notice. And the auditor changes the **extent** by testing larger samples and widening journal entry testing to more accounts, locations, or periods. If controls are vulnerable to override, the auditor may also rely less on them and take a more substantive approach.

**Example:** Bear Co. hired a new CEO and CFO this year, and the board has set aggressive growth targets. The auditor judges the risk of override to be elevated. The team increases journal entry testing from 25 entries to 60, moves substantive testing of receivables from interim to year-end, sends confirmations to more customers, and develops independent estimates for every significant estimate instead of only the riskiest ones.

<MultipleChoice id="MCQ-AUD-00332">

Bear Co. hired a new CEO and CFO this year, and its board has set aggressive growth targets. The auditor judges the risk of management override to be elevated and plans several changes to the audit. Which of the following changes the nature of the auditor's procedures?

- Selecting 60 journal entries for testing instead of 25
  > Testing more items changes the extent of a procedure, not its nature.
- [o] Confirming the terms of large year-end sales directly with customers
  > Obtaining evidence from independent outside sources about the terms of the sales, rather than relying on the client's records, changes the nature of the procedures and makes them more persuasive.
- Performing receivables procedures at year-end instead of at an interim date
  > Moving work closer to year-end changes the timing of procedures.
- Sending confirmations to more customers than in the prior year
  > Sending more confirmations changes the extent of the procedure. Changing the nature means changing the type of procedure or the source of evidence.

When the risk of override is higher than usual, the auditor adjusts the nature, timing, and extent of procedures. Nature is the type of procedure and the source of evidence: relying more on independent outside sources such as confirmations, and building in unpredictability. Timing is when the work is done, such as at or near year-end. Extent is how much is done, such as larger samples or more journal entries tested.

</MultipleChoice>

---

## Documenting the Response {/* #documenting-the-response */}

The auditor documents the fraud risk assessment and the response to it, including:

- the significant decisions reached in the engagement team's discussion of fraud risks;
- the identified and assessed risks of material misstatement due to fraud, including management override, at the financial statement and assertion levels;
- the overall responses and the specific procedures performed, linked to the assessed risks;
- the results of those procedures, including the journal entry selection criteria, the estimates reviewed for bias, and the unusual transactions evaluated; and
- communications about fraud with management, those charged with governance, and others.

**Example:** Bear Co.'s audit file includes a memo describing the risk of management override and the team's response, the data analytics report showing the journal entry selection criteria and results, a schedule comparing last year's five largest estimates with actual outcomes, and an evaluation of the three significant unusual transactions identified during the year.

<MultipleChoice id="MCQ-AUD-00333">

Bear Co.'s audit file includes a memo describing the risk of management override, the data analytics report showing the journal entry selection criteria and results, and a schedule comparing the prior year's largest estimates with actual outcomes. Which of the following must the auditor also document about fraud?

- [o] The significant decisions from the team's discussion of fraud
  > The auditor documents the significant decisions reached in the engagement team's discussion of fraud risks, along with the assessed risks, the responses, the results, and communications about fraud.
- A list of every journal entry posted during the year, with its support
  > The auditor documents its selection criteria and the results of testing the selected entries, not every entry in the population with its support.
- Management's written assertion on the effectiveness of internal control
  > A written assertion on internal control belongs to an integrated audit or an examination of internal control, not to the required fraud documentation.
- A signed code of conduct for every employee in the accounting department
  > Codes of conduct are part of the entity's control environment. The auditor may consider them, but collecting them is not a documentation requirement.

The auditor documents the fraud risk assessment and the response to it: the significant decisions reached in the engagement team's discussion of fraud risks; the identified and assessed risks of material misstatement due to fraud, including management override, at the financial statement and assertion levels; the overall responses and the specific procedures performed, linked to those risks; the results, including the journal entry selection criteria, the estimates reviewed for bias, and the unusual transactions evaluated; and communications about fraud with management, those charged with governance, and others.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key takeaway |
|---|---|
| **Inherent limitations** | Faulty judgment, human error, collusion, management override, and cost versus benefit |
| **Effect on risk** | Limitations raise the risk of material misstatement at the financial statement level (pervasive weaknesses) and the assertion level (specific weaknesses) |
| **Management override** | Present in every entity; a fraud risk and a significant risk on every audit; cannot be set aside |
| **Methods of override** | Inappropriate journal entries, biased estimates, and significant unusual transactions |
| **Required procedures** | Test journal entries and adjustments, review estimates for bias (including a retrospective review), and evaluate the business rationale for significant unusual transactions |
| **Strategy** | Heightened override risk changes the nature, timing, and extent of procedures |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00334">

Honey Entertainment's management decides not to have a second employee count the cash at each concession stand every evening. The control would cost about \$200,000 a year, while cash shortages average \$15,000 a year. Which inherent limitation of internal control does this decision illustrate?

- Collusion among employees
  > Collusion is two or more people working together to defeat a control. No one has defeated a control here; management chose not to adopt one.
- Faulty judgment
  > Faulty judgment is a wrong decision, for example one made under time pressure or with incomplete information. Management's decision is a reasoned trade-off, and the numbers support it.
- Management override
  > Override is management bypassing a control that exists. Management has simply decided not to adopt this one.
- [o] Cost versus benefit
  > An entity will not spend more on a control than the risk is worth. Spending \$200,000 a year to prevent \$15,000 of shortages would not make sense, so management accepts the risk.

Internal control provides only reasonable assurance, partly because an entity weighs the cost of a control against the risk it addresses. Honey would spend about \$200,000 a year to address shortages that average \$15,000, so it accepts the shortages. The auditor keeps such choices in mind: where an entity has decided not to control a risk, there is no control for the auditor to rely on.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00335">

Grizzly Industries' new CEO tells managers to skip controls that "slow down sales" and overrules the controller. The auditor concludes that the risk of material misstatement is higher at the financial statement level. Which of the following responses is directed at that level?

- [o] Assigning more experienced staff and supervising them more closely
  > Responses to risks at the financial statement level affect the whole audit. More experienced staff and closer supervision raise the quality of every procedure the team performs.
- Increasing the sample of sales invoices vouched to shipping documents
  > This responds to the risk that recorded sales did not occur, a risk for a particular assertion.
- Performing cutoff tests on sales recorded in the last week of the year
  > Cutoff testing addresses an assertion-level risk for revenue. It does not respond to a weakness that can affect every account.
- Recalculating depreciation on the year's equipment additions
  > Recalculation addresses the accuracy of one expense. A weak control environment calls for responses that cover the whole audit.

Limitations in internal control raise the risk of material misstatement at two levels. A weak control environment, such as a CEO who disregards controls, is pervasive: it undermines every other component and can affect many accounts at once. The auditor responds at the financial statement level with overall responses, such as assigning more experienced staff, increasing supervision, and adding unpredictability, alongside assertion-level procedures for specific risks.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00336">

In testing the appropriateness of journal entries and other adjustments for Bear Co., a nonissuer, which of the following is the auditor required to do?

- Test every manual entry above performance materiality
  > AICPA auditing standards (GAAS) set no dollar threshold and do not require testing every entry above any amount. The auditor chooses selection criteria based on the characteristics of fraudulent entries.
- Test a sample of entries from every month of the year in every audit
  > The auditor must consider the need to test entries made throughout the period, but testing every month is not required on every audit.
- [o] Select entries and adjustments made at the end of the period
  > Override often happens at the end of a period, so AICPA auditing standards (GAAS) require the auditor to select entries and other adjustments made at the end of the reporting period.
- Have the CFO approve in writing each entry the auditor selects
  > Management's approval adds nothing to the auditor's evidence, and the CFO may be the person overriding controls.

AICPA auditing standards (GAAS) require the auditor to understand the financial reporting process and the controls over journal entries, to ask people involved in financial reporting about inappropriate or unusual activity, to select entries and other adjustments made at the end of the reporting period, and to consider the need to test entries made throughout the period. The auditor then looks for the characteristics associated with fraudulent entries, such as round amounts, unusual accounts, and entries by people who do not normally make them.

```drawing
id: FIG-AUD-01644
# The end of the period is a must, and the rest a judgment
text: A timeline. January 1. December 31: Must select entries here. A period: Consider whether these need testing.
timeline 0..12 pad=40
- 0 w=300 January 1
- 12 w=520 December 31 ;; __Must select entries here__
- span gray 0..11.5 Consider whether these need testing
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00337">

In auditing Kodiak Corp.'s Year 3 financial statements, the auditor compares Kodiak's inventory obsolescence reserves at the end of each of the prior three years with the write-downs that followed. Every year, the write-downs exceeded the reserve, by 20% to 25%. Kodiak developed its Year 3 reserve with the same assumptions. How should the auditor respond?

- Require Kodiak to restate the prior years for the shortfalls
  > Shortfalls against estimates made with the information available at the time do not by themselves mean the prior statements were misstated. The review looks for a pattern, not prior-year errors.
- Accept the Year 3 reserve, because each past estimate was reasonable when made
  > Each estimate may have been within a reasonable range, but estimates that fall short year after year are an indicator of management bias that the auditor cannot ignore.
- Increase the Year 3 reserve by 25% and treat the difference as a misstatement
  > A pattern of bias is an indicator, not a measure of misstatement. The auditor obtains evidence about the current reserve before concluding whether it is misstated.
- [o] Assess a higher risk for the reserve's valuation and expand substantive work
  > The retrospective review revealed a consistent shortfall, which suggests a bias toward understating the reserve. The auditor raises the assessed risk for valuation and obtains more persuasive evidence about the Year 3 reserve.

The retrospective review compares the judgments behind prior-year estimates with how things turned out. A single difference proves nothing, but reserves that fall short year after year, always in the same direction, suggest bias. Kodiak used the same assumptions for Year 3, so the auditor assesses a higher risk of material misstatement for the valuation of the reserve and responds with more substantive work, such as developing an independent estimate, while applying more skepticism to management's assumptions.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00338">

Polar Inc.'s auditor assesses the risk of management override as normal: management is long-tenured, the board is active, and there are no unusual pressures to meet targets. Which of the following must the auditor still perform?

- [o] Evaluating the business rationale for significant unusual transactions
  > This is one of the three procedures required on every audit, whatever the assessed level of override risk, along with testing journal entries and reviewing estimates for bias.
- Moving receivables testing from an interim date to year-end
  > Changing the timing of procedures is a response the auditor adds when the risk of override is elevated. It is not required when the risk is normal.
- Testing more journal entries than last year, at more of Polar's locations
  > Expanding the extent of testing is a response to heightened override risk, not a requirement on every audit.
- Engaging a forensic specialist to review the year's journal entries
  > Nothing in the standards requires a forensic specialist on every audit. The auditor decides whether one is needed based on the assessed risks.

The three procedures that respond to management override (testing journal entries and other adjustments, reviewing estimates for bias, including a retrospective review, and evaluating the business rationale for significant unusual transactions) are required on every audit, however low the auditor judges the risk. They are a floor, not a ceiling: when the risk is higher than usual, the auditor also changes the nature, timing, and extent of procedures, for example by moving work to year-end and testing more entries.

</MultipleChoice>
