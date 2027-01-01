---
uid: aud-risk-and-control-matrices
description: "The risk and control matrix: key controls, design and implementation, and a full order-to-cash case. Free AUD chapter with practice questions."
---

# Risk and Control Matrices

[Business Processes and Walkthroughs](./business-processes-and-walkthroughs.md) traces a process and asks what could go wrong (WCGW) at each step, and [Controls in Business Processes](./controls-in-business-processes.md) finds the controls that address it. This page puts the two together. It builds a risk and control matrix, chooses the controls to test, decides whether each control is effectively designed and placed in operation, and then works through a full case, Bear Co.'s order-to-cash process.

<Picture name="six-pages" />

The 2027 AUD blueprint tests this in Area II, Group C, Topic 3, "Business processes and the design of internal controls, including the IT environment". Its last task is at the Evaluation level, the highest on the AUD blueprint: "Conclude whether relevant automated and manual transaction-level internal controls are effectively designed and placed in operation." Expect a simulation that hands you a process narrative and walkthrough notes and asks you to decide, control by control, whether each one is effectively designed and placed in operation, and why.

---

## The Risk and Control Matrix {/* #the-risk-and-control-matrix */}

A **risk and control matrix (RCM)** pulls the work together. Each row links a WCGW and its assertion to the control that addresses it, and describes the control well enough to evaluate and test: who performs it, how often, whether it is automated or manual and preventive or detective, and what evidence it leaves. For the purchasing process of Grizzly Inc., one row would read: "Invoice paid for goods not received or at the wrong price; occurrence and accuracy; the ERP blocks payment until the PO, receiving report, and invoice agree within 2%; automated, preventive, every invoice; evidence in the system settings and block log." The conclusions on design and implementation, and later any tests of operating effectiveness, are recorded against each row. The Bear Co. case below shows a full matrix.

Two habits make a matrix useful. Every relevant assertion should have at least one control mapped to it, or a note that none exists, which is itself a finding. And each control should be described as it actually operates, not as the policy manual says. Finding the difference is what the walkthrough is for.

<MultipleChoice id="MCQ-AUD-00395">

While completing the risk and control matrix for Kodiak Corp.'s payroll process, the auditor finds that no control addresses the risk that wages earned but unpaid at month-end are not accrued. Accrued payroll is a significant account, and completeness is a relevant assertion. What should the auditor do?

- Omit the row, because the matrix lists only the controls that exist
  > Every relevant assertion should have a control mapped to it or a note that none exists. Leaving the row out would hide the gap.
- Map the monthly payroll bank reconciliation to the assertion instead
  > A bank reconciliation shows whether payments were recorded correctly, not whether unpaid wages were accrued. Mapping a control that does not address the risk misstates the design.
- [o] Note that no control addresses it and evaluate the gap as a deficiency
  > A missing necessary control is itself a finding: a deficiency in design. Control risk for the assertion stays at the maximum, and the auditor plans substantive procedures for it.
- Assess control risk below the maximum, since other payroll controls work well
  > Controls over other risks do not address the completeness of the accrual. With no control over it, control risk for that assertion is at the maximum.

A risk and control matrix links each what-could-go-wrong and its assertion to the control that addresses it. Every relevant assertion should have at least one control mapped to it, or a note that none exists, and a missing necessary control is a deficiency in design. The auditor evaluates its severity, keeps control risk for the assertion at the maximum, and designs substantive procedures, such as recalculating the accrual from the first payroll after month-end.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00396">

Kodiak Corp.'s policy manual says the controller approves every manual journal entry before it posts. In the walkthrough, the auditor learns that the ERP routes only entries over \$50,000 to the controller; smaller entries post without anyone's review. How should the auditor describe this control in the risk and control matrix?

- [o] As it actually operates, for entries over \$50,000, and evaluate the gap
  > Each control should be described as it actually operates, not as the policy manual says. The entries of \$50,000 or less that no one reviews are a gap to evaluate as a possible deficiency.
- As the policy manual states it, with the walkthrough findings in a separate memo
  > Describing the control as written would overstate its reach in the matrix, the document that the conclusions and tests are recorded against. Finding the difference between policy and practice is what the walkthrough is for.
- As covering all entries, since every large entry is approved by the controller
  > Smaller entries can add up to a material amount, and override often uses entries kept under a review threshold. The matrix must show what the control does not reach.
- Leave it out of the matrix until Kodiak brings practice in line with its policy
  > A control that exists, even with a narrower reach than documented, belongs in the matrix with an accurate description. Leaving it out would hide both the control and the gap.

A risk and control matrix links each what-could-go-wrong and its assertion to the control that addresses it, described well enough to evaluate and test: who performs it, how often, whether it is automated or manual and preventive or detective, and what evidence it leaves. Each control should be described as it actually operates. Kodiak's approval covers only entries over \$50,000, so the matrix should say so, and the auditor evaluates whether the unreviewed entries leave a risk unaddressed.

```drawing
id: FIG-AUD-01659
# Write down what the system does, not what the manual says
text: A table. Over $50,000, The manual says: Controller approves; The ERP does: Controller approves. $50,000 or less, The manual says: Controller approves; The ERP does: Nobody reviews.
table Manual entry | The manual says | The ERP does
- Over $50,000 | Controller approves | Controller approves
- $50,000 or less | Controller approves | __=yellow Nobody reviews__
[phone]
table Entry | Manual | ERP
- Over $50,000 | Approved | Approved
- $50,000 or less | Approved | __=yellow No review__
```

</MultipleChoice>

### Choosing the Controls to Test {/* #choosing-the-controls-to-test */}

<Picture name="audit" />

A matrix often shows more than one control for a risk, and one control can appear on several rows. When the auditor tests controls, it does not test everything on the matrix. PCAOB standards state the rule for an integrated audit: the auditor tests the controls that are **important to its conclusion** about whether the entity's controls sufficiently address the assessed risk of misstatement for each relevant assertion. It is not necessary to test every control related to a relevant assertion, or to test **redundant** controls, unless redundancy is itself a control objective. Auditors often call the controls they select **key controls**.

Three habits guide the choice. Prefer a control that addresses the risk directly and precisely over one that touches it only broadly, such as a review of totals against budget. Prefer a control that covers several assertions or locations at once, which makes the testing more efficient. And weigh the evidence each would need: an automated control backed by effective general IT controls may need only one test, while a manual control needs a sample across the period. In a financial statement audit the logic is the same, applied to the controls the auditor plans to rely on.

**Example:** Grizzly's matrix shows two controls over invoices paid for goods not received: the automated three-way match and a monthly review of purchases by department against budget. The match addresses each invoice directly and precisely; the budget review would catch only large, sustained overbilling. The auditor selects the match as the key control, tests it and the general IT controls behind it, and does not test the budget review.

<MultipleChoice id="MCQ-AUD-00397">

In an integrated audit of Polar Inc., an issuer, the auditor's risk and control matrix shows three controls over the occurrence of purchases: an automated three-way match, the AP supervisor's review of large payments, and a comparison of purchases with department budgets. The auditor concludes that the match, with effective general IT controls, sufficiently addresses the risk by itself. Which controls must the auditor test?

- All three, because each is mapped to the assertion in the matrix
  > PCAOB standards do not require testing every control related to an assertion. Controls that are redundant to the one the conclusion rests on need not be tested.
- [o] The match, because it is the control important to the conclusion
  > The auditor tests the controls important to its conclusion that the risk is sufficiently addressed. Here the conclusion rests on the match, so the match, along with the general IT controls that support it, is what the auditor tests.
- The two manual controls, because an automated control needs no testing
  > An automated control still needs testing, though often less of it when general IT controls are effective. Its being automated is a reason to choose it, not to skip it.
- The budget comparison, because it covers every department's purchases
  > Breadth is not precision. A comparison of totals with budget would catch only large patterns, so it is a weak basis for concluding on each invoice.

PCAOB standards direct the auditor to test the controls that are important to its conclusion about whether the entity's controls sufficiently address the assessed risk of misstatement for each relevant assertion. It is neither necessary to test all controls related to an assertion nor to test redundant controls, unless redundancy is itself a control objective. A precise automated control with effective general IT controls behind it is often the most efficient key control to test.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00398">

Honey Entertainment's auditor plans to rely on controls to reduce substantive testing of the accuracy of sales prices. The risk and control matrix maps four controls to that assertion. Which of the following should the auditor select as the key control to test?

- [o] The ERP's pricing of every order from the approved price master
  > The automated pricing control addresses the accuracy of every price directly and precisely, and with effective general IT controls it may need only one test.
- The CFO's quarterly review of gross margin by product line
  > A margin review is broad and indirect. Many pricing errors would be too small, or too scattered, to move the margin enough to be noticed.
- The controller's monthly review of total sales against budget
  > A comparison of totals with budget is the least precise of the four. It would not find individual pricing errors.
- The monthly reconciliation of the receivables subledger to the ledger
  > A wrong price flows into both the subledger and the ledger, so the reconciliation does not address price accuracy at all.

When several controls are mapped to the same assertion, the auditor selects the ones that matter to its conclusion, preferring controls that address the risk directly and precisely and that are efficient to test. The automated pricing control acts on every order at the exact price; the reviews of margin and budget operate on totals and would miss most errors; and the reconciliation does not address price accuracy at all.

</MultipleChoice>

### Worked Example: Building a Matrix Row by Row {/* #worked-example-building-a-matrix */}

<Picture name="rental-yard" />

**Kodiak Corp.**, a nonissuer with a December 31 year-end, rents out diggers, loaders, and other building machines. It has 160 of them with a carrying amount of \$9,600,000, or \$60,000 each on average. Materiality is \$200,000, so four missing machines (\$240,000) would be a material misstatement. About 100 of the machines are at customers' building sites on any day, and the rest are in Kodiak's yard. The process runs from buying a machine to getting rid of it, and the audit team builds its matrix one column at a time.

#### Turn Each Assertion Around {/* #turn-each-assertion-around */}

The quickest way to write what could go wrong is to say the opposite of what the assertion claims, in the company's own terms. An assertion can fail in more than one way. Each way gets a row of its own, because different controls may address it.

| Row | What could go wrong | Assertion |
|---|---|---|
| 1 | A machine was recorded, and it never arrived | Existence |
| 2 | A machine was sold, scrapped, or stolen, and it is still on the books | Existence |
| 3 | A machine is in use, and it is not on the books | Completeness |
| 4 | A repair is recorded as a machine, or a machine as a repair | Classification |
| 5 | A machine is depreciated over the wrong life | Accuracy (the expense) and valuation (the balance) |
| 6 | Machines are carried at more than Kodiak can recover from them | Valuation |

A complete matrix would have more rows. The cost of each purchase needs one, and if Kodiak used machines that belong to others, rights would need one too.

<Picture name="empty-spot" />

Two mistakes are common here. The first is to write a missing control as if it were the risk. "Nobody approves disposals" says that a control is missing. What could go wrong is that a machine leaves and stays on the books. Written the first way, the row can have only one answer, an approval, and a better control is easy to overlook.

The second is to write a step of the process as if it were a control. "A clerk enters each purchase in the register" is how the work gets done, and the clerk can enter it wrong. The SEC wrote its guidance on internal control for the management of public companies, so it does not apply to Kodiak, but its definition fits any company: a control is "a specific set of policies, procedures, and activities designed to meet an objective" ([Release No. 33-8810](https://www.sec.gov/rules/interp/2007/33-8810.pdf), 2007). Ask what the step would stop or find. If the answer is nothing, it is not a control.

<MultipleChoice id="MCQ-AUD-02157">

The auditor of Ursa Security is writing a row of the payroll risk and control matrix for the occurrence of wages expense. Which of the following best states what could go wrong?

- No one approves the names of new employees before they are first paid
  > This says that a control is missing, not what would be wrong in the records. Written this way, the row has room for only one answer, an approval, and a better control is easy to overlook.
- [o] Wages are recorded for people who do not work for Ursa
  > Occurrence claims that the recorded wages were earned by Ursa's employees. The opposite of that claim is wages recorded for people who are not its employees.
- Wages earned in the last week of the year are never recorded
  > This is a real misstatement, but it is the opposite of what completeness claims. It gets a row of its own, because different controls address it.
- The auditor's tests do not find an error in the recorded wages
  > This describes detection risk, which belongs to the audit. A matrix starts from what could go wrong in Ursa's own process.

An assertion is a claim, so the quickest way to write what could go wrong is to say its opposite in the company's own terms. Occurrence claims that the wages recorded were really earned by employees, and the opposite is pay recorded for people who do not work there. That is not the only way in which occurrence can fail: pay for hours that nobody worked is another, and it gets its own row. A missing control is not a risk. It belongs in the control column, as the finding that nothing addresses the risk.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02158">

The auditor of Polar Inc. is listing the controls in its purchasing process. Which of the following is a step of the process rather than a control?

- [o] A clerk enters each vendor invoice in the payables system
  > Entering invoices is how the work gets done, and the clerk can enter one wrong. The step by itself would neither stop an error nor find one.
- The system rejects an invoice number that the same vendor already used
  > This stops one invoice from being entered, and paid, twice. It is an automated, preventive control.
- A supervisor agrees each day's entries to the invoices received that day
  > This finds an invoice that was entered wrong or left out. It is a manual, detective control over the clerk's entries.
- The system lets only the vendor master team add a new vendor
  > A limit on access stops everyone else from adding a false vendor. It is a preventive control, even though nobody signs anything.

A control is a policy, procedure, or activity designed to meet an objective, such as paying each invoice only once. To tell a control from a step of the process, ask what it would stop or find. The clerk's entry would stop nothing and find nothing, so it is only a step, and one where an error can start. Listing it as a control would make the risk of a wrong entry look covered. The supervisor's comparison is what addresses that risk.

</MultipleChoice>

#### Give Each Risk Its Controls {/* #give-each-risk-its-controls */}

The team walks through one purchase, one repair, and one sale, and fills in the rest of each row. Kodiak's fixed asset register lists every machine with its cost, its life, and the number of the tag on it.

| Row | Control | Kind | Evidence |
|---|---|---|---|
| 1 | **P1.** The system adds a machine to the register only with an approved order and the number of the tag put on it at delivery | Automated, preventive, each purchase | The setting; the order and tag number |
| 2 | **P2.** Before a machine leaves for good, the yard manager fills out a form, and accounting takes it off the register | Manual, preventive, each disposal | The signed form |
| 1, 2, 3 | **P3.** The count: each June and December, the office manager looks for every machine on the register, and looks up in the register every machine that turns up | Manual, detective, twice a year | The signed count sheets, with each difference and how it was settled |
| 4 | **P4.** The assistant controller reads a system list of purchases and repairs over \$5,000 and corrects any in the wrong account | Manual, uses a system list, detective, monthly | The list, with notes and initials |
| 5 | **P5.** The system takes each life from a table by type of machine (10 years for a digger, 8 for a loader, 12 for a trailer), which only the controller can change | Automated, preventive, monthly | The table; the list of who can change it |
| 6 | None | | |

One control can answer several rows. The count goes in two directions. From the register to the machines, it finds one that is recorded and not there (rows 1 and 2, existence). From the machines to the register, it finds one that is there and not recorded (row 3, completeness).

```drawing
id: FIG-AUD-00139
# The count goes both ways
text: The fixed asset register on the left and the machines on the right. From the register to the machines, the count asks whether each machine is there, which answers rows 1 and 2, for existence. From the machines to the register, it asks whether each one is on the register, which answers row 3, for completeness.
slide: aud/6.14/count/2
svg h=470
<picture name="plan" x="170" y="380" width="230" height="230" />
<text x="170" y="444" text-anchor="middle" font-weight="500">Register</text>
<picture name="excavator" x="1390" y="380" width="260" height="260" />
<text x="1390" y="444" text-anchor="middle" font-weight="500">Machines</text>
<arrow x="350" y="40" width="850" class="green" text="Is it there?" />
<text x="374" y="186">Rows 1 and 2: existence</text>
<arrow x="350" y="250" width="850" class="gray" way="back" text="Is it on the register?" />
<text x="400" y="396">Row 3: completeness</text>
[phone]
svg h=690 w=760
<picture name="plan" x="140" y="220" width="210" height="210" />
<text x="140" y="280" text-anchor="middle" font-weight="500">Register</text>
<picture name="excavator" x="610" y="220" width="220" height="220" />
<text x="610" y="280" text-anchor="middle" font-weight="500">Machines</text>
<arrow x="20" y="330" width="720" class="green" text="Is it there?" />
<text x="44" y="472">Rows 1 and 2: existence</text>
<arrow x="20" y="520" width="720" class="gray" way="back" text="Is it on the register?" />
<text x="70" y="662">Row 3: completeness</text>
```

<Picture name="tag-on" />

The kinds tell the team where each control could fail. P1 and P5 rest on the system's settings, so they need effective general IT controls. P2 rests on somebody remembering a form, and a yard manager who took a machine would not fill one out for it. P4 is only as good as the list: a purchase that the list leaves out is never read. And a detective control has to come in time. Kodiak's December count does, because any difference can be corrected before the statements are issued.

<MultipleChoice id="MCQ-AUD-02159">

Twice a year, an accountant at Cub Entertainment takes the list of recorded stage props, looks for each one in the warehouse, and corrects any difference. Cub has no other control over its props. Which of the following risks does the count leave without a control?

- A prop was sold, and it is still recorded
  > The accountant looks for this prop and does not find it, so the count addresses the risk. It is an error of existence.
- A prop was recorded when it was ordered, and it was never delivered
  > The prop is on the list and not in the warehouse, so the count finds this too. Existence can fail in more than one way, and one control may address several of them.
- A prop was stolen, and it is still recorded
  > A stolen prop is also on the list and not in the warehouse, so the count comes up short and the record is corrected.
- [o] A prop is in the warehouse, and it was never recorded
  > The accountant starts from the list, so nothing leads to a prop that the list leaves out. That is a completeness risk, and it needs a control that works in the other direction.

A count answers only the risks that lie in its direction. Going from the records to the goods asks whether each recorded item is there, which addresses existence, however the item came to be missing. Going from the goods to the records asks whether each item is recorded, which addresses completeness. Cub's accountant works in the first direction only, so one count answers three of these rows and leaves the fourth empty. Looking up in the list every prop that turns up in the warehouse would fill it.

</MultipleChoice>

#### Describe the Control as It Works {/* #describe-the-control-as-it-works */}

"Equipment is counted regularly" is too thin to evaluate or test. A useful description answers the questions that a test will ask:

| Question | P3, the count |
|---|---|
| Who? | The office manager, who neither runs the yard nor keeps the register |
| What? | Finds every machine on the register by its tag, then looks up every tag that turns up. For a machine out on rental, the customer sends a photo of the tag |
| When? | June and December. The policy manual says every three months, and the count sheets show two a year |
| What if something differs? | It goes to the controller, who has it corrected within the month |
| What does it leave behind? | Signed sheets, with every difference and what was done |

The manual's version would have been wrong, so the matrix says twice a year. The June count also shows what the control is worth. It found one loader on the register that had been sold in April, for which nobody had filled out the form. And it found one \$4,000 trailer in the yard that was not on the register. It had been recorded as a repair, and it was too small for the \$5,000 list. The first is evidence about P2 as well: a control that depends on memory missed one.

<MultipleChoice id="MCQ-AUD-02160">

Warehouse staff at Sloth Security must report each customer return, so that accounting issues a credit. Each month, an accountant compares the goods returned with the credits issued. The latest comparison finds two returns that no one reported, and accounting issues the credits. Which of the following do the results show about the two controls?

- [o] The comparison worked, and the reports of returns did not work as designed
  > The comparison found both returns, which is its job. Each needed finding because no one had reported it, so the results are also evidence that the reports failed twice.
- Neither control worked, because two customers had to wait for their credits
  > A detective control finds an error after it has happened. The comparison found both returns and led to the credits, so it did what it was designed to do.
- Both controls worked, because both customers received their credits in the end
  > The credits came from the comparison. The reports were supposed to get each credit issued without it, and for two returns they did not.
- The comparison worked, and it gives no evidence about the reports of returns
  > What a detective control finds says something about the control that should have kept the error out. The auditor should not set that evidence aside because it came from a different control.

Controls over one risk often work in layers. The report is meant to get every return credited, and the comparison is meant to find one that was not. When the comparison finds two, it shows that it works, and it shows that the reports were not made as designed in two cases. In the matrix, the auditor records the second fact against the reporting control as well. A control that depends on someone remembering to report has now missed two returns, so the auditor would give it less weight than the comparison.

```drawing
id: FIG-AUD-01660
# The second net caught what the first one let through
text: Questions in order. Did the staff report the return? If yes: Credited at once. Did the comparison find it? If no: Never credited. At the end: Credited late, like these two.
fork
- Did the staff report the return? | Yes > Credited at once
- Did the comparison find it? | No > Never credited
- (end) Credited late, like these two
```

</MultipleChoice>

#### An Empty Box Is a Finding {/* #an-empty-box-is-a-finding */}

<Picture name="idle-digger" />

Nothing addresses row 6. The team writes "none" and does not fill the box with a control that is only near it. The count shows that a digger exists. It says nothing about what the digger can still earn.

A missing necessary control is a deficiency in design. Control risk there is at the maximum, and the team does its own work: it asks which machines have been idle, looks at how often each type was rented, and considers whether management should have [tested them for impairment](../auditing-specific-accounts-and-transactions/auditing-property-plant-and-equipment.md#impairment-cutoff-and-disclosure). It also evaluates how severe the deficiency is, like any other.

<MultipleChoice id="MCQ-AUD-02161">

The auditor of Grizzly Inc. needs a control to set beside one risk in the matrix: inventory is carried at more than its net realizable value. Which of the following controls addresses that risk?

- A count of the goods in every warehouse at the end of each quarter
  > The count shows that the goods exist and how many there are. It says nothing about what they can be sold for.
- The system's match of each vendor invoice with its order and receipt
  > The match supports the cost that was recorded when the goods were bought. A cost can be right and still be more than the goods will now bring in.
- [o] A quarterly review of unit costs against current selling prices
  > The risk is that the goods will sell for less than they are carried at, and this review compares those two amounts. It is the only one of the four that addresses valuation at the lower amount.
- A monthly reconciliation of the inventory records to the general ledger
  > The same cost is in both records, so they agree whether or not the goods can be sold for that much.

A control belongs in a row only if it addresses that row's risk. The other three controls are all sound, and all are over inventory, which makes it tempting to put one of them in the box. But they address existence, the accuracy of the cost, and the agreement of two records. If Grizzly had only those three, the auditor would write that no control addresses the risk, evaluate the missing control as a deficiency, and test the valuation of the inventory with procedures of its own.

</MultipleChoice>

#### The Control That Only Seems to Fit {/* #the-control-that-only-seems-to-fit */}

Kodiak's controller points out one more control. **P6:** each month, an accountant reconciles the register to the general ledger, and the controller reviews and signs it. It looks like an answer to rows 1, 2, and 3, and it is an answer to none of them. A digger that was stolen is still in the register and still in the ledger, so the two agree. A trailer recorded as a repair is in neither the register nor the ledger's equipment account, so they agree again.

It needs a row of its own: **row 7, the register and the ledger disagree** (completeness and accuracy). And that row matters more than it seems to. The count ties the machines to the register, but the balance sheet comes from the ledger. Without the reconciliation, a perfect count proves nothing about the number in the financial statements.

```drawing
id: FIG-AUD-00140
# From the machines to the balance sheet takes two controls
text: The machines, the register, and the ledger in a row. The count ties the machines to the register, and the reconciliation ties the register to the ledger, where the balance sheet gets its number.
slide: aud/6.14/seven/3
svg h=370
<picture name="excavator" x="170" y="290" width="240" height="240" /><text x="170" y="350" text-anchor="middle">Machines</text>
<picture name="plan" x="790" y="290" width="210" height="210" /><text x="790" y="350" text-anchor="middle">Register</text>
<picture name="ledger" x="1410" y="290" width="230" height="230" /><text x="1410" y="350" text-anchor="middle">Ledger</text>
<arrow x="310" y="140" width="350" class="green" text="The count" />
<arrow x="920" y="140" width="350" class="green" text="Reconciliation" />
[phone]
svg h=390 w=760
<picture name="excavator" x="110" y="190" width="190" height="190" /><text x="110" y="250" text-anchor="middle">Machines</text>
<picture name="plan" x="380" y="190" width="170" height="170" /><text x="380" y="250" text-anchor="middle">Register</text>
<picture name="ledger" x="650" y="190" width="190" height="190" /><text x="650" y="250" text-anchor="middle">Ledger</text>
<arrow x="20" y="290" width="350" class="green" text="The count" />
<arrow x="390" y="290" width="350" class="green" text="Reconciliation" />
```

<MultipleChoice id="MCQ-AUD-02162">

Every quarter, employees from outside the warehouse count all of Koala Co.'s inventory, and the perpetual records are corrected to agree. Which of the following additional controls does Koala most need for the inventory on its balance sheet to reflect the count?

- Access to the perpetual records limited to the inventory accountant
  > This protects the records from changes between counts. They can be perfectly right and still differ from the ledger.
- A second count of the same goods by a different group of employees
  > A second count makes the first more reliable. It ties the goods to the perpetual records again, and neither count reaches the ledger.
- Approval of each purchase order before it goes to the vendor
  > This addresses purchases that nobody authorized. It does not carry the counted quantities into the financial statements.
- [o] Reconciliation of the perpetual records to the general ledger
  > The balance sheet comes from the ledger. The count makes the perpetual records right, and the reconciliation shows that the ledger agrees with them.

It takes two links to get from the goods to the balance sheet. The count ties the goods to the perpetual records. The reconciliation ties the perpetual records to the general ledger, where the financial statements get their amounts. Without the second link, an entry made only in the ledger, or a correction made only in the perpetual records, would leave the balance sheet wrong however careful the count was. The reverse holds too: a reconciliation with no count would show only that two records agree.

</MultipleChoice>

#### Choose the Rows to Test {/* #choose-the-rows-to-test */}

Kodiak is a nonissuer, nobody has asked for an opinion on its internal control, and substantive procedures alone could give enough evidence here. So the team tests only the controls that it plans to rely on. For each, it asks what the test would save.

| Control | Test it? | Why |
|---|---|---|
| P1, purchases | No | The count answers the same risk, and the team can examine the papers for the year's 20 purchases itself |
| P2, disposal form | No | It is redundant to the count, which does not depend on anyone's memory |
| P3, the count | **Yes** | It is direct, it covers three rows, and finding all 160 machines, most of them at building sites, would take the team far longer |
| P4, repairs list | No | The team can read the large items in the repair account itself |
| P5, table of lives | **Yes** | With effective general IT controls, one test may be enough |
| P6, reconciliation | **Yes** | The count reaches only as far as the register |

<Picture name="tag-check" />

Before it tests the three, the team evaluates their design and checks that they are in place. The count happens only twice a year, so the team can test all of it: watch the December count, look for some of the machines again itself, and read June's sheets to see that each difference was settled.

A control that is not tested stays on the matrix. The team doesn't rely on it, so that risk gets its evidence from substantive procedures. Passing the tests makes the substantive work smaller. It never removes it for a material balance ([Substantive Procedures](../audit-evidence-and-procedures/substantive-procedures.md)).

**If Kodiak were an issuer** in an integrated audit, the choice would be narrower. The auditor must test the controls that are important to its conclusion for each relevant assertion, so P4 would be tested too, as the control over classification. P1 and P2 would still be redundant to the count. And the empty row could decide the opinion: a missing control is a deficiency, and if there is a reasonable possibility that it lets a material misstatement through, it is a material weakness.

The controls would not all need the same evidence, either. Under PCAOB standards, the evidence depends on the **risk associated with the control**: the risk that it might not be effective and, if it isn't, that a material weakness would result. The factors include the size and nature of the misstatements it addresses, past errors in the account, how much the control depends on other controls, how complex it is and how much judgment it takes, the competence of the person who performs it, and whether a person or the system does. The count covers a \$9,600,000 balance, depends on people, and found two errors in June, so it would need more evidence than the table of lives.

<MultipleChoice id="MCQ-AUD-02163">

Honey Entertainment is a nonissuer. Its auditor finds the approval of equipment purchases effectively designed and implemented but decides not to test its operation, because examining the year's 14 purchases takes less time. What should the auditor do about the approval and the risk it addresses?

- Take the approval off the matrix, which lists only the controls to be tested
  > The matrix links every risk to the control that addresses it. Whether the auditor tests a control is a later decision, and the control stays in its row either way.
- Examine only some of the purchases, because the approval is effectively designed
  > Good design is not evidence that the control operated. Without a test of its operation, the auditor cannot use the approval to reduce the substantive work.
- Report a deficiency, because the approval has not been shown to operate
  > Choosing not to test a control is a decision about the audit. It says nothing bad about the control, and a deficiency needs a flaw in its design or its operation.
- [o] Keep the approval on the matrix, and get the evidence from the purchases
  > Without reliance, the evidence about this risk comes from substantive procedures, here the examination of all 14 purchases. The approval stays in its row with the conclusion on its design and implementation.

In an audit of financial statements alone, the auditor tests the operation of the controls that it plans to rely on, and of those it must test because substantive procedures alone are not enough. Neither applies here, so the auditor may choose whichever takes less work. A control that is not tested stays on the matrix, control risk stays at the maximum, and substantive procedures give the evidence. In an integrated audit, the choice would be narrower, because the auditor must test the controls that are important to its conclusion for each relevant assertion.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02164">

In an integrated audit of Bear Co., an issuer, the auditor has selected four controls to test. General IT controls are effective. For which of the following controls should the auditor obtain the most evidence of operating effectiveness?

- The system's calculation of straight-line depreciation on office equipment
  > The system does this simple calculation the same way each time. With effective general IT controls, one test may be enough.
- [o] The controller's quarterly review of a large loss allowance misstated last year
  > The allowance is large and had an error last year, and the review rests on one person's judgment about an estimate. Each of these raises the risk associated with the control.
- The system's rejection of sales orders that have no valid customer number
  > This is automated and leaves nothing to judgment, so it is not likely to fail while general IT controls are effective.
- A clerk's weekly agreement of hours paid to the time sheets that supervisors approved
  > This control is manual, so it needs a sample of weeks. But it is a simple comparison that takes little judgment, and nothing says that payroll has been misstated before.

Under PCAOB standards, the evidence that the auditor needs for a control depends on the risk associated with it: the risk that the control might not be effective and, if it is not, that a material weakness would result. The factors include the nature and size of the misstatements that the control addresses, past errors in the account, how much judgment the control takes, the competence of the person who performs it, and whether a person or the system does. A review of a large estimate that was wrong last year is high on nearly all of them.

</MultipleChoice>

---

## Design and Implementation Versus Operating Effectiveness {/* #design-and-implementation-versus-operating-effectiveness */}

As covered in [Business Processes and Walkthroughs](./business-processes-and-walkthroughs.md#what-a-walkthrough-can-and-cannot-show) and [Tests of Controls](../audit-evidence-and-procedures/tests-of-controls.md), evaluating **design and implementation** (required on every audit for identified controls, typically on one transaction) supports the risk assessment while leaving control risk at the maximum. Testing **operating effectiveness** across the period of reliance is a separate step required when the auditor plans to rely on controls, when substantive procedures alone cannot provide sufficient appropriate evidence (such as high-volume electronic processing with no paper trail), or in an integrated audit.

Design and implementation come first. Under AICPA auditing standards (GAAS), there is little point in assessing the implementation of a control that is not designed effectively, and no benefit in testing a control that is not designed or implemented effectively.

```drawing
id: FIG-AUD-00141
# Ask about the design first
text: Two questions in order. Would the control work if everybody followed it? If not, it is a design deficiency. Is somebody really using it? If not, it is not implemented. A yes to both means that it is effectively designed and implemented, and only then can a test of its operation help.
slide: aud/6.8/first
fork
- Would it work, if everybody followed it? | No > Design deficiency
- Is somebody really using it? | No > Not implemented
- (end) Effectively designed and implemented
```

<RealExample logos="equifax" title="A control that was turned on, and stopped working">

A cybersecurity breach rather than a financial reporting failure shows why being in place is not the same as operating effectively all year. Before its 2017 data breach, Equifax had a tool designed to inspect network traffic for signs of an attack, and the tool was installed and turned on. According to a [U.S. Government Accountability Office report](https://www.gao.gov/products/gao-18-559), however, a digital certificate that the tool needed had expired about 10 months before the breach, and "the expired certificate prevented that tool from performing its intended function" of detecting malicious traffic. That is a deficiency in operation: a properly designed control that did not keep operating as designed.

</RealExample>

<MultipleChoice id="MCQ-AUD-00399">

In September, the auditor of Panda Industries, a nonissuer, observes the controller review one month's bank reconciliation and concludes that the review is effectively designed and implemented. The auditor performs no other procedures on the review. How may the auditor use this conclusion?

- To assess control risk for cash below the maximum for the year
  > Assessing control risk below the maximum requires evidence that the control operated effectively throughout the period of reliance, which takes a test of controls across the period.
- To reduce the substantive procedures on cash at year-end
  > Reducing substantive work depends on relying on the control, which requires a test of its operating effectiveness, not only of its design and implementation.
- To support the operating effectiveness of the review through December
  > A manual control observed once in September says nothing about the other months. Rolling forward requires tests of the later period.
- [o] To inform the risk assessment, with control risk at the maximum
  > Design and implementation support the risk assessment and the design of further procedures. Without tests of operating effectiveness, control risk stays at the maximum.

Design and implementation answer whether a control could prevent or detect a material misstatement and whether it is in use. They support the risk assessment and the design of further procedures, but not reliance: control risk stays at the maximum until the auditor tests operating effectiveness across the period of reliance. For a manual control such as a monthly review, that means testing a sample of months.

```drawing
id: FIG-AUD-01661
# One month seen, and eleven still unknown
text: Twelve small calendars, one for each month. September is the only one in color, since the auditor saw the review of that month alone. The other eleven are gray.
svg h=190 w=1640
<many picture="calendar" count="12" across="12" x="0" y="0" size="116" step="138" green="9 9" />
<text x="1162" y="176" text-anchor="middle">Review seen</text>
[phone]
svg h=330 w=820
<many picture="calendar" count="12" across="6" x="0" y="0" size="110" step="138" green="9 9" />
<text x="0" y="316">In color: the review that was seen</text>
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00400">

Cub Entertainment sells tickets online. Millions of low-value sales each year are initiated, recorded, and processed entirely by its IT systems, with no paper documents. Cub's auditor concludes that substantive procedures alone cannot provide sufficient appropriate evidence about the occurrence and completeness of these sales. What should the auditor do?

- Evaluate the design and implementation of the controls, with control risk at the maximum
  > Design and implementation support the risk assessment, but not reliance. When substantive procedures alone are not enough, the auditor needs evidence that the controls operated effectively.
- Increase the sample sizes for tests of details until the evidence is sufficient
  > The problem is not the size of the sample but the nature of the evidence: with no paper trail, larger samples of system records still depend on the system having processed them correctly.
- Modify the opinion, because the evidence cannot be obtained through substantive procedures
  > The auditor can still obtain sufficient appropriate evidence by testing the controls. A scope limitation arises only if no procedures can provide it.
- [o] Test the operating effectiveness of the controls over the processing of sales
  > When substantive procedures alone cannot provide sufficient appropriate evidence, the auditor must test the operating effectiveness of the relevant controls, whether or not it would prefer a substantive approach.

Testing operating effectiveness is required when the auditor plans to rely on controls, when substantive procedures alone cannot provide sufficient appropriate evidence, and in an integrated audit. High-volume sales processed electronically with no paper trail are the usual example of the second case: the evidence of occurrence and completeness exists only in the system, so the auditor tests the controls over that processing, including the general IT controls behind them, throughout the period.

</MultipleChoice>

---

## Concluding on Design and Implementation {/* #concluding-on-design-and-implementation */}

### Is the Control Effectively Designed? {/* #is-the-control-effectively-designed */}

<Picture name="gate-locked" />

A control is effectively designed if, operated as prescribed by people with the necessary authority and competence, it can prevent, or detect and correct, a material misstatement in the assertion it addresses, alone or with other controls. Work through seven questions:

1. **Risk.** Does it address a specific WCGW and assertion, or does it only sound relevant?
2. **Coverage.** Does it reach every customer, location, transaction type, and system, including unusual transactions?
3. **Precision.** Would it catch a misstatement that matters? A review that investigates only variances over \$500,000 will not reliably find a \$300,000 error.
4. **Timing.** Does it operate early and often enough for errors to be corrected before they reach the statements?
5. **Performer.** Is the control assigned to someone independent of the work it checks? A control performed by someone with incompatible duties is not effectively designed. (Whether the person who actually performs it has the necessary authority and competence is a question of operation, as described below.)
6. **Information.** Is the information it uses complete and accurate? For an automated control, do ITGCs protect its logic and settings?
7. **Follow-up.** Are exceptions investigated and resolved, with evidence that they were?

A "no" to any of these is a **design deficiency**: a necessary control is missing, or an existing control would not meet its objective even if it operated exactly as designed.

<RealExample logos="macys" title="A control that one employee could get around">

In 2024, Macy's found that one employee, who no longer works there, had made false accounting entries for almost three years and had hidden about \$151 million of delivery expenses. The company [reported a material weakness](https://www.sec.gov/Archives/edgar/data/794367/000162828024050691/n-20241211.htm) and said that "the design of the controls did not consider the potential for employee circumvention of these controls." With a design like that, everyone else can do their part perfectly and the false entry still gets through.

</RealExample>

<MultipleChoice id="MCQ-AUD-00401">

Kodiak Corp.'s ERP blocks payment of any invoice that does not agree with a purchase order and a receiving report, but it skips services, about 35% of purchases. In the walkthrough, it blocked a mismatched inventory invoice. What should the auditor conclude about the match?

- Effectively designed, because it blocked the mismatched invoice in the walkthrough
  > Seeing the match work on an inventory invoice shows that it is implemented for those invoices. It does not show that the design reaches every purchase.
- [o] Not effectively designed, because it misses a significant class of purchases
  > A control must cover every transaction type the risk affects. Even operating perfectly, the match leaves 35% of purchases paid with no check that the services were received or approved.
- Effectively designed, but not implemented for purchases of services
  > The ERP works exactly as configured for services: it skips them. The problem is the configuration, a gap in design, not a failure to use the control.
- Not effectively designed, because automated controls need a manual review
  > Automated controls can be effectively designed on their own. The weakness here is what the control leaves out.

A control is effectively designed only if, operated as prescribed, it can prevent or detect a material misstatement in the assertion it addresses. One test of design is coverage: does the control reach every transaction type, location, and system the risk affects? A match that skips services leaves the occurrence and accuracy of a third of purchases unaddressed, so it is a design deficiency even though it works on the invoices it checks. The auditor would look for another control over service purchases, such as approval of each service invoice by the manager who ordered the service.

```drawing
id: FIG-AUD-01662
# The match never sees a third of the purchases
text: A bar. Kodiak's purchases: 65% (goods: matched before payment) and 35% (services: never matched).
stack max=100 Kodiak's purchases
- gray 65 65% ;; Goods: matched before payment
- green 35 35% ;; Services: __=yellow never matched__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00402">

Sloth Security's ERP pays any vendor invoice priced within 15% of the purchase order without review. An independent buyer resolves the rest within two days. Sloth buys about \$40 million of goods a year, and materiality is \$300,000. On which design question is the match most clearly deficient?

- Coverage
  > The match applies to every vendor invoice, so it reaches all purchases. Its weakness is what it lets through, not what it skips.
- Follow-up
  > Exceptions go to an independent buyer who investigates and resolves each one promptly, so follow-up is sound.
- [o] Precision
  > A 15% tolerance could let overbilling of up to \$6 million a year (15% of \$40 million) through without review, many times materiality. A control must be precise enough to catch a misstatement that matters.
- Timing
  > The match runs before each invoice is paid, and exceptions are cleared within two days, early enough for errors to be corrected.

A control is effectively designed if, operated as prescribed, it can prevent, or detect and correct, a material misstatement. One of the design questions is precision: would the control catch a misstatement that matters? Sloth's match covers every invoice, runs before payment, and has sound follow-up, but its 15% tolerance could let price differences of up to 15% of \$40 million, or \$6 million, pass without review, against materiality of \$300,000. A much tighter tolerance would make the match far more precise.

</MultipleChoice>

### Has It Been Placed in Operation? {/* #has-it-been-placed-in-operation */}

<Picture name="careless" />

A control is implemented, or placed in operation, if it exists and the entity is using it. The auditor corroborates inquiry with at least one other procedure applied to a current transaction: inspecting the evidence of performance, observing the control, or reperforming it. Watch for the gap between paper and practice. A policy manual or job description shows that a control was designed, not that anyone performs it. Even signatures can mislead, because a reviewer who initials a reconciliation without reading it leaves the same mark as one who reads every line; probing questions about how the work is done expose the difference.

<RealExample logos="unitedhealth-group" title="A policy that one portal did not follow">

A case about security rather than financial reporting shows how far apart the two can be. In February 2024, criminals used a stolen login to get into a remote access system at Change Healthcare, which handles medical claims, and nine days later they locked its systems with ransomware. Its parent, UnitedHealth, told the Senate that year that its [policy called for](https://www.finance.senate.gov/imo/media/doc/responses_for_questions_for_the_record_to_andrew_witty.pdf) multi-factor authentication, a second step at sign-in, but that "[the portal did not have](https://www.finance.senate.gov/imo/media/doc/0501_witty_testimony.pdf) multi-factor authentication." Reading the policy would not have shown that. Watching someone sign in would have.

</RealExample>

<MultipleChoice id="MCQ-AUD-00403">

Polar Inc., a nonissuer, requires its controller to approve every manual journal entry over \$25,000 in the ERP system before it posts. Polar's policy manual describes the control, and the controller says she reviews the support for each entry before approving it. Which of the following additional procedures would best allow Polar's auditor to conclude that the control has been implemented?

- Asking the assistant controller whether the controller approves the entries
  > This is more inquiry. Asking a second person does not corroborate the first, and inquiry alone never establishes that a control is implemented.
- Obtaining management's written representation that the controller approved every entry
  > A written representation is a form of inquiry, not corroborating evidence. Representations complement other evidence; they never substitute for it.
- [o] Inspecting a recent entry over \$25,000 for the controller's approval before posting
  > Inspecting evidence of performance on a current transaction corroborates the inquiry and shows that the control exists and is being used, which is what implementation means.
- Rereading the policy manual to confirm that the \$25,000 threshold is appropriate
  > The manual shows how the control was designed, not that anyone performs it. Judging the threshold is part of evaluating design, not implementation.

AICPA auditing standards (GAAS) require the auditor to determine whether each identified control has been implemented by performing procedures in addition to inquiry. One current transaction is usually enough: inspecting evidence that the control was performed, observing it, or reperforming it, as in a walkthrough. That shows the control is in place; it does not show that it operated effectively all year, which takes a test of controls across the period.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00404">

At Panda Industries, a dock supervisor compares each outgoing load with its bill of lading before the truck is allowed to leave. The comparison leaves no signature or other record. Which of the following procedures would best allow Panda's auditor to determine that the control has been implemented?

- Asking the dock supervisor to describe how she compares each load
  > This is inquiry alone, which never establishes that a control is implemented.
- [o] Observing the supervisor compare a current load with its bill of lading
  > When a control leaves no documentary evidence, the auditor corroborates inquiry by observing the control performed on a current transaction. That shows the control exists and is being used.
- Inspecting a sample of bills of lading for the supervisor's initials
  > The comparison leaves no initials or other record, so there is nothing to inspect, and unmarked bills of lading would show nothing either way.
- Reading the job description that assigns the comparison to the supervisor
  > A job description shows that the control was designed, not that anyone performs it.

A control is implemented, or placed in operation, if it exists and the entity is using it. The auditor corroborates inquiry with at least one other procedure applied to a current transaction: inspecting evidence of performance, observing the control, or reperforming it. A control that leaves no record cannot be inspected, so observation is the natural procedure. One observation shows implementation, not that the comparison happened for every load all year; that would take a test of operating effectiveness.

```drawing
id: FIG-AUD-01663
# What a control leaves behind decides how to look at it
text: What does the control leave?: A signature: Inspect it; A system setting: Try to get past it; Nothing at all: Watch it happen.
tree
- What does the control leave?
  - A signature ;; Inspect it
  - A system setting ;; Try to get past it
  - Nothing at all ;; __Watch it happen__
```

</MultipleChoice>

### Documenting the Conclusion {/* #documenting-the-conclusion */}

<Picture name="notes" />

AICPA auditing standards (GAAS) require the auditor to document its evaluation of design and its determination of implementation for each identified control. A good conclusion names the control and the risk and assertion it addresses, states the procedures and documents examined, gives the result and the conclusion on design and on implementation, and says what it means for the audit plan. For control C4 in the Bear Co. case below:

> C4. The ERP creates each invoice from a confirmed shipment, at shipped quantities and sales-order prices, dated with the ship date (occurrence, accuracy, cutoff). We inspected the invoicing configuration and agreed invoice INV-301562 to shipment SH-90417 and sales order SO-48213. Effectively designed and implemented. Automated; if the ERP general IT controls are tested and effective, this procedure also supports operating effectiveness for the year.

<MultipleChoice id="MCQ-AUD-00405">

A senior's workpaper on one of Polar Inc.'s controls reads in full: "Bank reconciliation not prepared or differences not resolved (existence and completeness of cash). The controller reviews and signs the monthly bank reconciliations. Effectively designed and implemented." Which of the following is the workpaper most clearly missing?

- [o] The procedures performed and the items examined
  > Without the procedures and the specific reconciliation examined, an experienced auditor could not tell what was done or what supports the conclusion.
- A conclusion on operating effectiveness throughout the year
  > Design and implementation are separate from operating effectiveness. A conclusion on operation is needed only if the auditor tests the control to rely on it.
- Management's written representation that the control operated
  > A representation is not required for each control and would not support the conclusion. What is missing is the auditor's own evidence.
- The names of all employees with access to the bank accounts
  > Access to the accounts may matter when evaluating segregation of duties, but a list of names is not what the conclusion lacks.

AICPA auditing standards (GAAS) require the auditor to document its evaluation of design and its determination of implementation for each identified control, with enough detail for an experienced auditor to understand the procedures, the evidence, and the conclusions. A good conclusion names the control and the risk and assertion it addresses, states the procedures performed and the documents examined (for example, the September reconciliation and the controller's dated signature), and gives the result and its effect on the audit plan.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00406">

The auditor of Ursa Security, a nonissuer, identified 14 controls: 4 over significant risks, 3 over journal entries, 5 the auditor plans to test for operating effectiveness, and 2 chosen on the auditor's own judgment. For how many must the auditor document its evaluation of design and implementation?

- 5
  > This limits the documentation to the controls the auditor will rely on. Design and implementation are evaluated, and documented, for every identified control, relied on or not.
- 7
  > This counts only the controls over significant risks and journal entries, which AICPA auditing standards (GAAS) require the auditor to identify in every audit. Once a control is identified for any reason, its evaluation is documented.
- 12
  > This leaves out the controls identified on the auditor's judgment. They are identified controls too, so the same requirement applies.
- [o] 14
  > AICPA auditing standards (GAAS) require the auditor to document its evaluation of design and its determination of implementation for each identified control.

AICPA auditing standards (GAAS) require the auditor to identify controls over significant risks, controls over journal entries, controls whose operating effectiveness it plans to test, and others it judges appropriate, and then to evaluate the design of each and determine whether it has been implemented. The documentation requirement follows the same list: the evaluation and the determination are documented for each identified control, here all 14, in enough detail for an experienced auditor to understand the procedures performed and the conclusions reached.

```drawing
id: FIG-AUD-01664
# The write-up covers all 14, not only the 5 to be tested
text: A bar. Identified controls: 4 (significant risks), 3 (journal entries), 5 (to be tested) and 2 (the auditor's judgment).
stack max=14 Identified controls
- gray 4 4 ;; Significant risks
- gray 3 3 ;; Journal entries
- green 5 5 ;; To be tested
- gray 2 2 ;; The auditor's judgment
```

</MultipleChoice>

### When the Answer Is No {/* #when-the-answer-is-no */}

A design gap is a **deficiency in design**. A **deficiency in operation** is a properly designed control that does not operate as designed, or one performed by someone who lacks the authority or competence to perform it effectively.

```drawing
id: FIG-AUD-00142
# One gate is badly designed, and the other is not used
text: Two gates. The first is locked, and there is a hole in the wall beside it: a deficiency in design, which stays however well people use the gate. The second is a good gate that nobody closes: a deficiency in operation.
slide: aud/6.8/hook/2
cards h=250
- ![gate-gap] Deficiency in design ;; A locked gate, with a hole in the wall beside it
- ![open-gate] Deficiency in operation ;; A good gate, and nobody closes it
```

<Picture name="clear" />

Either way, the auditor:

1. **Does not rely on or test the control.** Control risk for the affected assertions is at the maximum (see [Risk Assessment Procedures](../audit-planning-and-risk-assessment/risk-assessment-procedures.md#control-risk)).
2. **Looks for other controls** that address the same risk, and evaluates their design and implementation.
3. **Changes the nature, timing, and extent of substantive procedures**: more persuasive procedures, at or near year-end, over larger samples or whole populations, aimed at the points where the process breaks.
4. **Considers fraud**, since a missing segregation of duties or an unreviewed override is an opportunity.
5. **Evaluates severity**, alone and in combination with other deficiencies affecting the same assertions, and communicates significant deficiencies and material weaknesses in writing to those charged with governance ([Misstatements and Internal Control Deficiencies](../completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies.md#evaluating-severity)).

In an integrated audit of an issuer, PCAOB standards also require tests of operating effectiveness for controls over all relevant assertions, and a material weakness that exists at year-end leads to an adverse opinion on internal control over financial reporting. A control that management fixes before year-end can support that opinion if it operates long enough to be tested, but the financial statement audit still has to deal with the months when it was missing ([Reporting on Internal Control](../completing-the-audit-and-reporting/reporting-on-internal-control.md#the-top-down-risk-based-approach)).

<MultipleChoice id="MCQ-AUD-00407">

During walkthroughs at Sloth Security, the auditor makes the following findings. Which of the following findings is a deficiency in design rather than a deficiency in operation?

- The warehouse manager skipped the monthly comparison of counts to records in two months
  > The comparison is properly designed; it was not performed as designed in two months. That is a deficiency in operation.
- [o] The cash receipts clerk also reconciles the bank account, and no one reviews it
  > Even performed perfectly, a reconciliation by the person who records the receipts is not independent: the clerk could hide a diversion of cash in it. The control would not meet its objective as designed.
- The sales manager approves credit memos by initialing them without reading the support
  > Approval of credit memos is a sound design. Signing without reviewing means the control is not operating as designed, a deficiency in operation.
- The ERP's duplicate-invoice check was switched off for a week during a system upgrade
  > The check is properly designed but did not operate for a week. That is a deficiency in operation, and the auditor would look at the invoices processed that week.

A deficiency in design exists when a necessary control is missing or an existing control would not meet its objective even if it operated exactly as designed. A deficiency in operation exists when a properly designed control does not operate as designed, or when the person performing it lacks the authority or competence to do it effectively. Giving a reconciliation to someone with incompatible duties fails the design test, so the clerk's reconciliation is a design deficiency whatever the quality of the work.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00408">

The auditor of Polar Inc., an issuer, finds a material weakness in revenue controls from January through July. Tests show that a replacement control operated effectively from August 1 through December 31, the year-end. What opinion on internal control over financial reporting should the auditor most likely express?

- An adverse opinion, because the weakness existed for seven months of the year
  > The opinion on internal control speaks as of year-end. A weakness corrected and tested before December 31 does not exist at the date the opinion covers.
- A qualified opinion, limited to the months in which the weakness existed
  > PCAOB standards do not provide for a qualified opinion because of a material weakness, and this weakness no longer exists at year-end anyway.
- [o] An unqualified opinion, because the opinion is as of December 31
  > The opinion on internal control over financial reporting is as of the end of the year. A replacement control that operated long enough to be tested supports it, although the financial statement audit must still deal with January through July.
- A disclaimer of opinion, because the controls in effect early in the year cannot be tested
  > The auditor does not need to test controls that were replaced before year-end to give an opinion as of December 31, so there is no scope limitation.

In an integrated audit, a material weakness that exists at year-end leads to an adverse opinion on internal control over financial reporting. Because that opinion is as of December 31, a control that management fixes before year-end can support an unqualified opinion if it operates long enough to be tested. The financial statement audit is a different matter: control risk for revenue stays at the maximum for January through July, and the auditor designs substantive procedures that cover those months.

```drawing
id: FIG-AUD-01665
# Seven bad months, and a clean December 31
text: A timeline. January 1. August 1: New control. December 31: The opinion is as of this day. A period: Material weakness: no reliance. A period: Tested, effective.
timeline 0..12 pad=40
- 0 w=300 January 1
- 7 w=420 August 1 ;; New control
- 12 w=420 December 31 ;; __The opinion is as of this day__
- span gray 0..7 Material weakness: no reliance
- span green 7..12 Tested, effective
```

</MultipleChoice>

---

## Case: Bear Co. Order to Cash {/* #case-bear-co-order-to-cash */}

<Picture name="camp-gear" />

**Bear Co.**, an outdoor gear manufacturer, is a nonissuer audited by **Honeycomb & Hollow LLP** for the year ending December 31, Year 2. It sells to about 600 retailers on credit. Revenue for January through October was \$66,000,000, and overall materiality is \$400,000. Revenue (occurrence, completeness, accuracy, cutoff) and receivables (existence, valuation) are significant, and revenue recognition is a presumed fraud risk ([Fraud Risk](../audit-planning-and-risk-assessment/fraud-risk.md#revenue-recognition-a-presumed-fraud-risk)). Bear Co. uses a packaged ERP system for orders, billing, receivables, and the general ledger, and a separate warehouse management system (WMS) for shipping.

### The Client's Process Narrative {/* #the-clients-process-narrative */}

Bear Co.'s process documentation says, in summary:

1. **Order entry.** Customer service clerks enter customer orders in the ERP at prices from the price master file, which only the pricing manager can change.
2. **Credit.** For customers in the "New" credit class (their first 12 months), the ERP holds any order that would take the balance over the credit limit until the credit manager releases or rejects it. She reviews established customers' limits once a year.
3. **Customer records and credits.** So customers get answers in one call, clerks update customer records, including billing addresses and the credit limits the credit manager sets. Clerks also issue credit memos for returns and disputes; those over \$2,500 need the sales manager's approval in the ERP.
4. **Shipping and billing.** The warehouse records each shipment in the WMS. A nightly interface sends shipments to the ERP, which invoices them at shipped quantities and order prices, dated with the ship date (terms are FOB shipping point), and posts the invoices.
5. **Unbilled shipments.** Each morning the ERP emails the billing supervisor a report of WMS shipments with no matching invoice. The supervisor clears each item and initials the report in a review log.
6. **Cash receipts.** The ERP matches lockbox payments to invoices. (Cash receipts controls have their own matrix.)
7. **Month-end close.** A staff accountant reconciles the receivables subledger to the general ledger, and the controller reviews and signs it. Manual journal entries to revenue need the controller's approval in the ERP. The revenue disaggregation note comes from the ERP's sales-by-product-line report.

```mermaid
%% FIG-AUD-00143
flowchart TD
    A[/Customer<br/>purchase order/] --> B[Clerk enters<br/>sales order]
    M[(Price and<br/>customer master)] --> B
    B --> C{"Credit check<br/>(New class only)"}
    C -- Over limit --> D[Credit manager<br/>releases or rejects]
    C -- Passed or<br/>not checked --> E[Warehouse ships;<br/>WMS records it]
    D --> E
    E -- Nightly<br/>interface --> F[ERP creates invoice<br/>from shipment]
    F -.-> R[/Shipments not<br/>invoiced report/]
    F --> G[(AR subledger<br/>and GL)]
    CM[Clerk posts<br/>credit memo] --> G
    G --> H[Cash receipts<br/>matched to invoices]
    H --> K[Month-end close:<br/>reconciliation, entries]
    K --> L(Financial statements<br/>and disclosures)
```

<MultipleChoice id="MCQ-AUD-00409">

Control of Ursa Security's goods passes to customers at shipment (FOB shipping point). Its ERP creates each invoice from a confirmed shipment record and dates it with the ship date. Which assertion about revenue does using the ship date most directly address?

- Classification
  > Classification concerns whether a sale is recorded in the proper account. The invoice date decides the period, not the account.
- Completeness
  > Completeness is addressed by controls that make sure every shipment is invoiced, such as a review of a report of shipments with no matching invoice.
- [o] Cutoff
  > Under FOB shipping point terms, control passes at shipment, so a sale belongs in the period in which the goods ship. Dating the invoice with the ship date records it in that period.
- Occurrence
  > Occurrence is addressed by creating invoices only from confirmed shipments, so that every recorded sale happened. The date determines when it is recorded.

Each feature of an automated invoicing control maps to an assertion. Invoicing only confirmed shipments addresses occurrence, billing shipped quantities at sales order prices addresses accuracy, and dating each invoice with the ship date addresses cutoff. Under FOB shipping point terms the sale belongs in the period the goods leave the warehouse, so a shipment on December 31 must be recorded as a December sale, whenever the invoice reaches the ledger.

```drawing
id: FIG-AUD-01666
# The ship date keeps a December sale in December
text: A timeline around year-end. The goods leave the warehouse on December 31, and the invoice reaches the ledger in January. The invoice carries the ship date, so the sale is recorded in December.
timeline -4..4 pad=0
- year gray -4..0 December
- year gray 0..4 January
- -0.25 w=420 December 31 ;; Goods leave: __the sale's date__
- 2.2 w=420 Days later ;; The invoice reaches the ledger
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00410">

At Grizzly Inc., customer service clerks enter sales orders. So that customers get answers in one call, the clerks also update customers' credit limits in the ERP when the credit manager emails an instruction, and no one compares the changes with her instructions. Which incompatible functions does the clerks' role combine?

- Custody of assets and recordkeeping
  > The clerks handle neither cash nor goods. Custody combined with recordkeeping is the classic theft risk, but it is not what this role combines.
- [o] Authorization and recordkeeping
  > A credit limit is authorization data: it decides which orders may be accepted. Clerks who can set limits and also enter orders can, in effect, authorize their own transactions.
- Authorization and custody of assets
  > The clerks do not handle the goods or the cash collected, so custody is not part of their role.
- None, since both duties are recordkeeping
  > Updating a credit limit looks like data entry, but the limit is what authorizes sales on credit. With no comparison to the credit manager's instructions, the clerks effectively hold that authority.

Segregation of duties separates authorization, recordkeeping, and custody of assets. Master data such as credit limits, prices, and vendor bank accounts carries authorization: whoever can change it decides which transactions the system accepts. Grizzly's clerks could raise a limit to push through an order the credit manager would refuse, so the role breaks the separation of authorization and recordkeeping. Restricting limit changes to the credit department, or having someone independent compare the change log with approved instructions, would fix the design.

</MultipleChoice>

### Walkthrough Notes: Sales Order SO-48213 {/* #walkthrough-notes-sales-order-so-48213 */}

On November 12, Year 2, a senior on the engagement team walked one October sale through the process with the people who perform each step: an order from **Sun Bear Sporting**, a customer for seven years, in the "Established" credit class.

```drawing
id: FIG-AUD-00144
# Sun Bear ordered 200 bags, and was billed for the 190 that shipped
text: Four papers for one order. The order of October 5 is for 120 tents and 200 sleeping bags, $35,000. The shipment of October 8 has 120 tents and 190 bags. The invoice of October 8 bills those for $34,360, and the payment of November 6 is for $34,360.
slide: aud/6.7/cash/3
svg h=310
<g><rect x="4" y="4" width="382" height="300" rx="8" fill="none" stroke="var(--line)" stroke-width="4" /><text x="32" y="62" font-weight="500">Order</text><text x="32" y="108" class="ax">October 5</text><text x="32" y="176">120 tents</text><rect x="20" y="189" width="350" height="50" rx="4" fill="var(--tint)" /><text x="32" y="226">200 sleeping bags</text><text x="32" y="276" font-weight="500">$35,000</text></g>
<g><rect x="434" y="4" width="382" height="300" rx="8" fill="none" stroke="var(--line)" stroke-width="4" /><text x="462" y="62" font-weight="500">Shipment</text><text x="462" y="108" class="ax">October 8</text><text x="462" y="176">120 tents</text><rect x="450" y="189" width="350" height="50" rx="4" fill="var(--tint)" /><text x="462" y="226">190 sleeping bags</text></g>
<g><rect x="864" y="4" width="382" height="300" rx="8" fill="none" stroke="var(--line)" stroke-width="4" /><text x="892" y="62" font-weight="500">Invoice</text><text x="892" y="108" class="ax">October 8</text><text x="892" y="176">120 tents</text><rect x="880" y="189" width="350" height="50" rx="4" fill="var(--tint)" /><text x="892" y="226">190 sleeping bags</text><text x="892" y="276" font-weight="500">$34,360</text></g>
<g><rect x="1294" y="4" width="382" height="300" rx="8" fill="none" stroke="var(--line)" stroke-width="4" /><text x="1322" y="62" font-weight="500">Payment</text><text x="1322" y="108" class="ax">November 6</text><text x="1322" y="176" font-weight="500">$34,360</text></g>
<path d="M390 154L428 154M413.5 145.1L428 154L413.5 162.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M820 154L858 154M843.5 145.1L858 154L843.5 162.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M1250 154L1288 154M1273.5 145.1L1288 154L1273.5 162.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
[phone]
svg h=636 w=760
<g><rect x="4" y="4" width="364" height="300" rx="8" fill="none" stroke="var(--line)" stroke-width="4" /><text x="32" y="62" font-weight="500">Order</text><text x="32" y="108" class="ax">October 5</text><text x="32" y="176">120 tents</text><rect x="20" y="189" width="332" height="50" rx="4" fill="var(--tint)" /><text x="32" y="226">200 sleeping bags</text><text x="32" y="276" font-weight="500">$35,000</text></g>
<g><rect x="392" y="4" width="364" height="300" rx="8" fill="none" stroke="var(--line)" stroke-width="4" /><text x="420" y="62" font-weight="500">Shipment</text><text x="420" y="108" class="ax">October 8</text><text x="420" y="176">120 tents</text><rect x="408" y="189" width="332" height="50" rx="4" fill="var(--tint)" /><text x="420" y="226">190 sleeping bags</text></g>
<g><rect x="4" y="330" width="364" height="300" rx="8" fill="none" stroke="var(--line)" stroke-width="4" /><text x="32" y="388" font-weight="500">Invoice</text><text x="32" y="434" class="ax">October 8</text><text x="32" y="502">120 tents</text><rect x="20" y="515" width="332" height="50" rx="4" fill="var(--tint)" /><text x="32" y="552">190 sleeping bags</text><text x="32" y="602" font-weight="500">$34,360</text></g>
<g><rect x="392" y="330" width="364" height="300" rx="8" fill="none" stroke="var(--line)" stroke-width="4" /><text x="420" y="388" font-weight="500">Payment</text><text x="420" y="434" class="ax">November 6</text><text x="420" y="502" font-weight="500">$34,360</text></g>
```

1. **Order.** Inspected purchase order SB-7731 (October 5) for 120 tents at \$185 (\$22,200) and 200 sleeping bags at \$64 (\$12,800), a total of \$35,000, and agreed it to sales order SO-48213 (October 6) and the prices to the price master. Asked a clerk to change the price on a new order before saving it; the field was locked. Inspected the ERP roles: only the pricing manager can change the price master.
2. **Credit.** Sun Bear's limit is \$150,000. Its open balance on October 6 was \$128,400, so the order raised its exposure to \$163,400, \$13,400 over the limit, yet the order was not held. Asked the credit manager what stops an established customer from exceeding its limit: nothing in the system, she said; she looks at the aging monthly and resets limits yearly. Inspected the ERP setting: the credit check is active for the "New" class only. Established customers made up \$61,750,000 of the \$66,000,000 of sales (93.6%).
3. **Customer records and credits.** Inspected the ERP role held by all customer service clerks: it allows maintaining customer master records (credit limits, billing addresses, terms) and creating credit memos that post without approval up to \$2,500. The change log shows a clerk raised Sun Bear's limit from \$120,000 to \$150,000 in March, supported by the credit manager's email. No one reviews the change log. Clerks issued 1,140 credit memos totaling \$1,236,000 from January through October; 1,052 of them, totaling \$842,300, were \$2,500 or less and posted without approval.
4. **Shipment and invoice.** Inspected WMS shipment SH-90417 and bill of lading BOL-77105 (October 8): 120 tents and 190 sleeping bags, with 10 bags backordered. Agreed them to invoice INV-301562 (October 8) for \$34,360: 120 × \$185 = \$22,200 plus 190 × \$64 = \$12,160, billed at the shipped quantity and the order prices. The other 10 bags shipped October 20 on invoice INV-301977 for \$640. Inspected the posting:

```journal
Oct 8, Year 2
Dr. Accounts Receivable[a] 34,360
Cr. Sales Revenue[r] 34,360
```

5. **Unbilled shipments.** Asked for the October 8 shipments-not-invoiced report with the supervisor's initials. The review log's last entry is August 21, the former billing supervisor's last day. The report still goes each morning to her old email address, which no one reads, and her replacement (who started September 14) did not know it existed. It has gone unreviewed for 59 weekdays (August 24 through November 12). Ran the report as of November 12:

| Days since shipment | Shipments | Amount |
|---|---:|---:|
| 0-30 | 15 | \$63,550 |
| 31-60 | 19 | \$88,100 |
| Over 60 | 12 | \$60,800 |
| **Total** | **46** | **\$212,450** |

6. **Cash.** Inspected the lockbox file: Sun Bear paid \$34,360 on November 6, and the ERP matched it to INV-301562 automatically.
7. **Close and reporting.** Inspected the October receivables reconciliation: no difference; prepared November 4, signed by the controller November 7. Inspected the three October manual entries to revenue; each shows the controller's approval before posting. Traced the revenue account to net sales in the financial statement mapping, and the invoice to the sales-by-product-line report behind the disaggregation note; the report's October total agreed to the general ledger.

<MultipleChoice id="MCQ-AUD-00411">

Polar Inc.'s ERP is designed to invoice shipments at the quantity shipped and the sales order price. A sales order lists 150 jackets at \$90 and 80 helmets at \$45; the customer's purchase order shows an outdated \$40 for helmets. The warehouse ships the jackets and 60 helmets and backorders 20. What amount should the invoice show?

- \$13,500
  > This bills only the jackets, as if a partly shipped line waited for the backorder. The control bills each shipment at the quantity actually shipped, including the 60 helmets.
- \$15,900
  > This prices the helmets at \$40 from the customer's purchase order. The control uses the sales order price, \$45.
- [o] \$16,200
  > The invoice bills the quantities shipped at the sales order prices: 150 × \$90 = \$13,500 plus 60 × \$45 = \$2,700.
- \$17,100
  > This bills all 80 helmets ordered. The 20 on backorder have not shipped, so billing them now would record a sale that has not occurred.

Reperforming an invoice in a walkthrough shows whether an automated billing control works as designed. Polar's control should bill the quantities that left the warehouse at the prices on the sales order: 150 × \$90 = \$13,500 for the jackets and 60 × \$45 = \$2,700 for the helmets, or \$16,200. The 20 backordered helmets are billed on a separate invoice when they ship. Billing shipped quantities addresses occurrence and accuracy, and billing at sales order prices addresses accuracy.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00412">

Kodiak Corp.'s ERP requires the sales manager's approval only for credit memos over \$1,000. From January through September, 810 of 900 credit memos, or \$450,000 of \$1,000,000, were \$1,000 or less. Every larger one was approved. Materiality is \$300,000. What should the auditor conclude about the approval control?

- [o] It is not effectively designed, since unapproved credits exceed materiality
  > Credits that need no approval have already reached \$450,000, one and a half times materiality, in nine months. Even operating exactly as configured, the control leaves a material amount of credits unauthorized.
- It is effectively designed, because each unapproved credit memo is immaterial
  > Small items add up. Whether a control is precise enough is judged against what it could let through in total, not one credit memo at a time.
- It is effectively designed but has not operated as designed during the year
  > The ERP enforces the threshold exactly as configured, and every credit memo over \$1,000 was approved. The weakness is the design, not a failure to operate.
- It has not been implemented, because most credit memos were never approved
  > The approval step exists and is used for every credit memo over \$1,000, so it is implemented. Implementing a deficient design does not cure it.

A control is effectively designed only if, operated as prescribed, it can prevent or detect a material misstatement. Kodiak's threshold leaves 810 of 900 credit memos (90%) and \$450,000 of \$1,000,000 (45%) approved by no one, and \$450,000 is 1.5 times materiality of \$300,000. That is a design deficiency affecting the occurrence and accuracy of credit memos, and so of net revenue, with an opportunity for fraud through a stream of small credits. Control risk stays at the maximum, and the auditor analyzes credit memos by clerk, customer, and amount, looking for clusters just under \$1,000.

</MultipleChoice>

### Risk and Control Matrix {/* #risk-and-control-matrix */}

| Ref | What could go wrong | Assertions | Control as documented |
|---|---|---|---|
| C1 | Orders billed at wrong prices | Accuracy | The ERP prices orders from the price master; clerks cannot change prices |
| C2 | Sales to customers who cannot pay | Valuation | The ERP holds New-class customers' orders over the limit for the credit manager |
| C3 | Unauthorized changes to customer records or unauthorized credits | Occurrence and accuracy (credit memos); valuation (receivables) | Clerks maintain customer records on the credit manager's instructions; credits over \$2,500 need sales manager approval |
| C4 | Billing for goods not shipped, at wrong quantities, or in the wrong period | Occurrence, accuracy, cutoff | The ERP invoices only confirmed shipments, at shipped quantities, dated at shipment |
| C5 | Shipments never billed | Completeness, cutoff | The billing supervisor reviews the daily shipments-not-invoiced report and clears every item |
| C6 | Subledger and ledger disagree | Completeness, accuracy | Monthly receivables reconciliation, reviewed by the controller |
| C7 | Unauthorized or wrong manual entries to revenue | Occurrence, accuracy, cutoff | The controller approves manual revenue entries in the ERP before they post |

| Ref | Automated or manual | Preventive or detective | Frequency | Evidence |
|---|---|---|---|---|
| C1 | Automated | Preventive | Each order | Configuration and roles |
| C2 | Automated, manual release | Preventive | Each order | Setting; release log |
| C3 | Manual, ERP workflow | Preventive | As needed | Change log; approvals |
| C4 | Automated | Preventive | Each shipment | Configuration; invoices agree to shipments |
| C5 | Manual, uses an ERP report | Detective | Daily | Initialed report in the log |
| C6 | Manual | Detective | Monthly | Signed reconciliation |
| C7 | Manual, ERP workflow | Preventive | Each entry | Approval record |

Before reading on, decide for each control whether it is effectively designed and whether it is placed in operation.

<MultipleChoice id="MCQ-AUD-00413">

Honey Entertainment's ERP prices each sales order from a price master file, and customer service clerks cannot change the price on an order. Only the pricing manager can update the price master. Which evidence would the auditor most likely examine to evaluate the design and implementation of this control?

- The pricing manager's signature on each month's sales invoice register
  > The control is automated and leaves no signature. A signed register would be evidence of a different, manual control.
- [o] The ERP's pricing setup and the roles allowed to change prices
  > An automated control's evidence is in the system: the configuration that prices orders from the master file and the user roles that limit who can change prices, together with a test entry in the walkthrough.
- Written statements from the clerks that they do not change prices
  > Written statements are a form of inquiry. They do not show that the system actually prevents price changes.
- The controller's monthly review of gross margin by product line
  > A margin review is a separate, less precise detective control. It is not evidence about how the ERP sets prices.

The evidence an auditor examines depends on the kind of control. A manual control often leaves a signature, initials, or a log; an automated control's evidence is in the system, in its configuration and its user roles, and can be confirmed in a walkthrough by trying a transaction the control should stop, such as a price change on a new order. Because an automated control is only as reliable as the general IT controls that protect its settings, the auditor also considers who can change the price master and the configuration.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00414">

Each month at Panda Industries, a staff accountant reconciles the accounts receivable subledger to the general ledger control account, and the controller reviews and signs the reconciliation. Which of the following errors would this control most likely detect?

- A shipment that the interface never sent to the ERP for invoicing
  > A shipment that was never invoiced is in neither the subledger nor the ledger, so the two still agree.
- An invoice billed to a customer at an outdated price
  > The wrong price flows into both the subledger and the ledger, so the reconciliation shows no difference.
- [o] A batch of invoices posted to the subledger but not to the ledger
  > A reconciliation finds differences between two records of the same balance. Invoices that reached the subledger but not the ledger create exactly such a difference.
- A sale approved for a customer that had exceeded its credit limit
  > The sale is recorded in both records at the same amount. Whether the customer can pay is a valuation question that credit controls address.

A subledger-to-ledger reconciliation compares two records of the same balance, so it detects errors that make them disagree, such as a batch posted to one and not the other or a manual entry to the control account with no subledger detail. It cannot detect errors that reach both records the same way, such as a wrong price, or transactions that reach neither, such as an unbilled shipment. That is why a sound order-to-cash process pairs it with controls over pricing, credit, and the completeness of billing.

```drawing
id: FIG-AUD-01667
# The reconciliation sees only what makes two records differ
text: A table. Batch posted to one, Subledger: Has it; Ledger: Lacks it; Do they agree?: No: found. Wrong price, Subledger: Wrong; Ledger: Wrong; Do they agree?: Yes. Unbilled shipment, Subledger: Lacks it; Ledger: Lacks it; Do they agree?: Yes.
table Error | Subledger | Ledger | Do they agree?
- Batch posted to one | Has it | Lacks it | __No: found__
- Wrong price | Wrong | Wrong | Yes
- Unbilled shipment | Lacks it | Lacks it | Yes
[phone]
table Error | Sub- // ledger | Ledger | Agree?
- Batch posted once | Yes | No | __No__
- Wrong price | Wrong | Wrong | Yes
- Not billed | No | No | Yes
```

</MultipleChoice>

### Solution {/* #solution */}

| Ref | Effectively designed? | Placed in operation? | Conclusion |
|---|---|---|---|
| C1 | Yes | Yes | Effectively designed and implemented |
| C2 | No | Yes, as designed | Design deficiency |
| C3 | No | Yes, as designed | Design deficiency |
| C4 | Yes | Yes | Effectively designed and implemented |
| C5 | Yes | No, not since August 21 | Deficiency in operation |
| C6 | Yes | Yes | Effectively designed and implemented |
| C7 | Yes | Yes | Effectively designed and implemented |

<Picture name="price-locked" />

**C1 and C4: automated pricing and invoicing.** Both address their risks directly, cover every order and shipment, and leave no room for a clerk's judgment, so they are effectively designed. The walkthrough saw both work on a current transaction (the locked price field, and an invoice for the 190 bags shipped rather than the 200 ordered), so they are placed in operation. Their reliability for the rest of the year depends on the ERP's general IT controls, especially over who can change the price master and the invoicing setup. If those ITGCs are tested and effective, the walkthrough can also serve as the test of operating effectiveness of these automated controls, and the team can reduce its testing of invoice prices and quantities. Note C4's limit: it can bill only shipments that reach the ERP.

**C2: credit check, a design gap.** The check works as configured, so it is implemented, but implementing a deficient design does not help. It covers only New-class customers, 6.4% of sales; even operating perfectly, it leaves 93.6% of sales unchecked, as the walkthrough order showed by going \$13,400 over its limit without a hold. The monthly look at the aging is no substitute: it comes after the goods ship and does not compare balances with limits. Sales to customers who cannot pay affect the **valuation** of receivables and the allowance (and, since GAAP revenue recognition rules require collection to be probable for a contract to exist, can raise occurrence questions). For the data, the credit limits in the master file go unused for most customers, so no one knows who is over the limit. Response: control risk at the maximum for valuation; at year-end, compare every customer's balance with its limit using data analytics (after agreeing the limits to the credit manager's approvals, because of C3), examine cash received after year-end from over-limit and past-due customers, and expand the work on the [allowance](../auditing-specific-accounts-and-transactions/auditing-receivables-and-revenue.md#the-allowance-for-credit-losses).

```drawing
id: FIG-AUD-00145
# The credit check sees 6.4% of sales
text: Sales for January through October were $66,000,000. Only the $4,250,000 to new customers went through the credit check. The other $61,750,000, to established customers, did not.
slide: aud/6.7/credit/2
stack max=66 New customers
- green 4.25 $4,250,000 ;; Checked
stack max=66 Established customers
- (hatch) 61.75 $61,750,000 ;; __=yellow Not checked__
```

<Picture name="customer-cards" />

**C3: customer records and credit memos, a design gap.** The clerks' role combines recording transactions (orders and credits) with control over the data that authorizes them (credit limits) and over where each customer's statement goes (billing addresses), and no one reviews the change log. That breaks the separation of authorization and recordkeeping ([Segregation of Duties](./coso-framework.md#segregation-of-duties)). Small credits are approved by no one: 92.3% of credit memos by count and 68.1% by amount, \$842,300 so far, more than twice materiality. A clerk could raise a limit to push through an order the credit manager would refuse, or give a cooperating customer a stream of small credits and change its billing address so its statements never show them. The role works as designed, so it is implemented; the design is the problem. It affects the occurrence and accuracy of credit memos (and so of net revenue) and the valuation of receivables, with a fraud risk on top, and it makes the customer master file (which feeds the credit check, customer statements, and the auditor's own confirmations) unreliable as a record of what was authorized. Response: control risk at the maximum; analyze all credit memos by clerk, customer, and amount, looking for clusters just under \$2,500 and credits after year-end; vouch a sample to return receipts and dispute files; review the change log for address or limit changes followed by credits; and verify [confirmation](../auditing-specific-accounts-and-transactions/auditing-receivables-and-revenue.md#confirming-receivables) addresses independently of the master file.

```drawing
id: FIG-AUD-00146
# The credits that nobody approved are more than twice materiality
text: Credit memos from January through October came to $1,236,000. The sales manager approved 88 of them, for $393,700. Nobody approved the other 1,052, for $842,300. Overall materiality is $400,000.
slide: aud/6.8/bad/2
stack max=1236000 Credit memos, January through October
- gray 393700 $393,700 ;; Approved: 88 memos
- dark 842300 $842,300 ;; Nobody approved: 1,052 memos
stack max=1236000 Overall materiality
- green 400000 $400,000
```

<Picture name="old-inbox" />

**C5: unbilled shipments review, an implementation failure.** The design is sound: a daily comparison of every WMS shipment with the ERP's invoices, reviewed by someone outside the warehouse, with every item cleared, would catch shipments lost in the interface (provided the report itself is complete and accurate, which the team would test before relying on it). But it has not been placed in operation since August 21, and 46 shipments totaling \$212,450, 53.1% of materiality, are unbilled, 31 of them (\$148,900) for more than 30 days. This deficiency in operation affects the **completeness** and **cutoff** of revenue and receivables, and the monthly reconciliation (C6) cannot catch it, because an unbilled sale is in neither the subledger nor the ledger. The potential misstatement is larger than what was found: Bear Co. ships about \$304,000 on an average weekday (76% of materiality), so an interface failure in late December could understate revenue materially. Response: ask management to bill the 46 shipments and assign the review; at year-end, match the full year's WMS shipments to ERP invoices with data analytics (after testing the completeness of the WMS data), expand [cutoff](../auditing-specific-accounts-and-transactions/auditing-receivables-and-revenue.md#cutoff) testing, and accumulate any shipments still unbilled as misstatements. Even if the review resumes in November, it cannot be relied on for the year.

```drawing
id: FIG-AUD-00147
# Nobody has read the report since August 21
text: A timeline of the report on shipments with no invoice. It was last initialed on August 21, the day the old billing supervisor left, and it still goes to an address that nobody reads. The new supervisor, who started on September 14, did not know about it. By the walkthrough on November 12, 46 shipments for $212,450 were not billed.
slide: aud/6.7/report/3
timeline -24..104
- span green -24..20 Reviewed each morning
- span gray 20..103 Sent to an address that nobody reads
- 20 w=260 August 21 ;; The last initials
- 44 w=260 September 14 ;; A new supervisor starts
- 103 w=360 November 12 ;; 46 shipments for $212,450 not billed
```

<Picture name="signs-report" />

**C6 and C7: reconciliation and journal entry approval.** Both are effectively designed and were seen operating on October items; C7 is one of the journal entry controls AICPA auditing standards (GAAS) require the auditor to evaluate in every audit. Because both are manual and the team saw one month, reliance would require testing a sample of months and entries.

**Severity and communication.** The deficiencies are evaluated alone and in combination, since C2 and C3 both affect the valuation of receivables and C3 also undermines C2. The final evaluation waits for the year-end results, but the facts already point well beyond minor deficiencies: C5 has let \$212,450 of revenue go unrecorded and could let a material amount through near year-end, and C3 leaves more than twice materiality in credits unapproved, with an opportunity for fraud. Significant deficiencies and material weaknesses are communicated in writing to those charged with governance ([Communicating Deficiencies](../completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies.md#communicating-deficiencies)). Were Bear Co. an issuer in an integrated audit, the team would also test operating effectiveness over all relevant assertions, and C2, C3, and C5 would count against the opinion on internal control unless fixed and tested before December 31.

<MultipleChoice id="MCQ-AUD-00415">

Cub Entertainment's warehouse system sends each day's shipments to the ERP in a nightly interface, and the ERP invoices them and posts the invoices to the receivables subledger and the general ledger. In March, the interface failed on two nights, and those shipments were never invoiced. Which of the following controls would most likely detect the problem?

- The monthly reconciliation of the receivables subledger to the general ledger
  > An unbilled shipment is in neither the subledger nor the ledger, so the two still agree. The reconciliation cannot find a sale that was never recorded.
- The controller's approval of manual journal entries to revenue before posting
  > This control addresses entries that someone makes, not transactions that never reach the system.
- The ERP's automatic matching of customer payments to open invoices
  > Customers rarely pay invoices they never received, and payment matching works only on invoices that exist.
- [o] A daily review of a report of shipments that have no matching invoice
  > Comparing every shipment in the warehouse system with the ERP's invoices finds shipments lost in the interface, which addresses the completeness of revenue and receivables.

A completeness risk needs a control that starts from the population that should have been recorded. A report of shipments with no matching invoice compares the warehouse system, where every shipment is recorded, with the ERP's invoices, so a failed interface shows up as unmatched shipments. Controls that work only on recorded data, such as a subledger-to-ledger reconciliation, cannot detect transactions that never reached the ledger.

```drawing
id: FIG-AUD-01668
# The shipment is missing from both records that agree
text: A timeline. Warehouse system: Has the shipment. Invoices: Nothing. Subledger: Nothing. Ledger: Nothing. A period: The report looks here. A period: Reconciliation.
timeline 0..3 pad=150
- 0 w=330 Warehouse system ;; Has the shipment
- 1 w=330 Invoices ;; Nothing
- 2 w=330 Subledger ;; Nothing
- 3 w=330 Ledger ;; Nothing
- span green 0..1 __The report looks here__
- span gray 2..3 Reconciliation
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00416">

At Kodiak Corp., customer service clerks can change customers' billing addresses in the ERP and can issue credit memos of up to \$2,000 without approval, and no one reviews the change log. The auditor plans to confirm accounts receivable at year-end. Which of the following procedures is most important in carrying out the confirmations?

- [o] Verifying addresses independently of the customer master file
  > Clerks who can change billing addresses could redirect a confirmation to a cooperating party, so the auditor checks addresses against independent sources, such as the customer's website or other public records.
- Sending the confirmations to the addresses in Kodiak's customer master file
  > The master file is exactly what the clerks can change without review, so its addresses cannot be trusted for this purpose.
- Using negative confirmations, which customers return only when they disagree
  > Negative confirmations give less persuasive evidence and suit only low-risk balances. A clerk-altered address would also mean the customer never sees the request.
- Having Kodiak's clerks mail the confirmations and collect the customers' replies
  > The auditor must keep control of confirmation requests and replies. Letting the clerks handle them would give the people who could conceal a misstatement the chance to intercept them.

When clerks can both change customer records and issue credits, a clerk could give a cooperating customer a stream of small credits and change its billing address so that its statements never show them. The same weakness makes the customer master file unreliable as a source of confirmation addresses. The auditor responds by verifying addresses independently of the master file and keeping control of the requests and replies, alongside an analysis of credit memos by clerk, customer, and amount.

```drawing
id: FIG-AUD-01669
# A changed address can bring back a friendly answer
text: A timeline. A clerk: Changes the customer's address. The auditor: Mails the request to it. The clerk's helper: Says that all is well.
timeline 0..2 pad=200
- 0 w=420 A clerk ;; Changes the customer's address
- 1 w=420 The auditor ;; Mails the request to it
- 2 w=420 The clerk's helper ;; __=yellow Says that all is well__
```

</MultipleChoice>

### From Seven Controls to Five Assertions {/* #from-seven-controls-to-five-assertions */}

Four of Bear Co.'s seven controls are effectively designed and in place, which sounds like a passing grade. But the audit plan is not built on controls. It is built on assertions. So the last step turns the matrix sideways: for each assertion, which controls address it, which of those failed, and what is left?

| Assertion | Controls that hold | Failed | Control risk | What the team does |
|---|---|---|---|---|
| Occurrence of sales (and so existence of the receivables) | C4, C7 | None | Below the maximum, if tests show that C4 and C7 operated effectively | Vouch a smaller sample of invoices to shipping documents |
| Accuracy of sales | C1, C4, C6, C7 | None | Below the maximum, on the same condition | Check prices and quantities on fewer invoices |
| Completeness of sales | C6, which cannot see an unbilled shipment | C5 | Maximum | Match every shipment of the year to an invoice |
| Cutoff of sales | C4 and C7, which cover only what gets recorded | C5 | Maximum | Examine more shipments just before and just after December 31 |
| Valuation of receivables | None | C2, C3 | Maximum | Compare balances with limits, look at cash received after year-end, and do more work on the allowance |
| Occurrence and accuracy of credit memos | None | C3 | Maximum | Analyze every credit memo, and vouch a sample |

<Picture name="every-box" />

The table shows three things that a control-by-control list hides:

- **A good control does not cancel a gap beside it.** C6 is well designed and addresses completeness, and completeness is still at the maximum, because C6 works only on sales that were recorded.
- **"Effective in design" is only permission to test.** The team can assess control risk below the maximum for occurrence and accuracy only after it tests whether C1, C4, C6, and C7 operated effectively. Occurrence of revenue is a presumed fraud risk, so the tests of C4 and C7, which address it, belong to this year's audit ([Tests of Controls](../audit-evidence-and-procedures/tests-of-controls.md)), and the team still performs substantive procedures that respond to that risk.
- **The gaps push in different directions.** C2 can leave receivables too high, because the allowance may be too small. C5 leaves sales and receivables too low, because shipments are not billed. C3 can do either: a credit that nobody earned makes net sales too low, and one that is held back until January makes them too high. The team can't assume that the errors cancel out, so it plans for each.

<MultipleChoice id="MCQ-AUD-02165">

Panda Industries has two control deficiencies. Some completed repair jobs are never billed, and credits given to customers in December may not be recorded until January. What is the possible effect of each on accounts receivable at December 31, respectively?

- Overstated; overstated
  > An unbilled job leaves a sale and a receivable out of the records, so receivables are too low, not too high.
- Overstated; understated
  > This reverses the two effects. A job that is not billed adds nothing to receivables, and a credit that is not recorded fails to reduce them.
- [o] Understated; overstated
  > Panda has earned the right to payment for an unbilled job and shows no receivable. A December credit that waits until January leaves the customer's balance too high at year-end.
- Understated; understated
  > The first effect is right. But recording a credit is what lowers a receivable, so a credit left out makes the balance too high.

Deficiencies over one account can push it in opposite directions. Jobs that are never billed understate revenue and receivables, an error of completeness. Credits recorded a month late overstate net revenue and receivables at year-end, an error of cutoff. The auditor cannot assume that the two cancel out: nobody knows the size of either one, and a net difference of zero would still hide two misstatements. So the audit plan answers each, by matching completed jobs to invoices and by examining the credits recorded after year-end.

</MultipleChoice>

### Reading the Small Credit Memos {/* #reading-the-small-credit-memos */}

The response to C3 is to analyze the credit memos, and the team starts with the 1,052 that nobody approved. The first cut is by size:

| Size of the credit memo | Number | Amount |
|---|---:|---:|
| \$500 or less | 480 | \$140,900 |
| \$500.01 to \$1,000 | 300 | 210,000 |
| \$1,000.01 to \$1,500 | 110 | 132,000 |
| \$1,500.01 to \$2,000 | 42 | 71,400 |
| \$2,000.01 to \$2,500 | 120 | 288,000 |
| **Total** | **1,052** | **\$842,300** |

Small returns are common and large ones are rare, so the team would expect each group to be smaller than the one before. The first four are. The last is not: 120 credit memos sit just under the \$2,500 limit. They average \$2,400 and total \$288,000, which is 72% of materiality.

```drawing
id: FIG-AUD-00148
# 120 credits sit just under the limit
text: The number of credit memos that nobody approved, January through October, by size. There are 480 of $500 or less, 300 from there to $1,000, 110 from there to $1,500, 42 from there to $2,000, and then 120 from there to $2,500, the limit for a credit with no approval.
slide: aud/6.15/credits/2
columns h=400
- Up to // $500 | 480
- $501 to // $1,000 | 300
- $1,001 to // $1,500 | 110
- $1,501 to // $2,000 | 42
- green $2,001 to // $2,500 | 120
small Number of credits with no approval, January through October
[phone]
stack max=480 $500 or less
- gray 480 480
stack max=480 $501 to $1,000
- gray 300 300
stack max=480 $1,001 to $1,500
- gray 110 110
stack max=480 $1,501 to $2,000
- gray 42 42
stack max=480 $2,001 to $2,500
- green 120 120
small Number of credits with no approval, January through October
```

<Picture name="slip-split" />

That is a pattern, not proof. A clerk may be stealing with a customer's help, or may be splitting a \$4,800 credit in two so that a customer doesn't have to wait for the sales manager. Either way, someone would be steering around the approval. Or there may be an ordinary reason, such as a product that sells for about that much. So the team looks closer at the 120:

1. **Who?** Sort them by the clerk who entered them, and by customer.
2. **When?** Look for two credits to the same customer on the same day, and for credits entered just after year-end.
3. **What for?** Agree each one to a return receipt or a dispute file.
4. **What else changed?** Look in the change log for a new billing address or a higher limit for the same customer.

<MultipleChoice id="MCQ-AUD-02166">

Kodiak Partners requires a manager's approval for any refund over \$500. The auditor sorts the year's unapproved refunds by size:

| Size of the refund | Number |
|---|---:|
| \$100 or less | 640 |
| \$100.01 to \$200 | 350 |
| \$200.01 to \$300 | 140 |
| \$300.01 to \$400 | 60 |
| \$400.01 to \$500 | 190 |

Which of the following should the auditor do next?

- Accept the refunds, because none of them was large enough to need approval
  > Following the policy is not the question. The jump just under the limit suggests that someone may be keeping refunds small so that no manager sees them.
- [o] Sort the 190 largest by clerk and customer, and agree them to support
  > The last group breaks a steady decline, right under the approval limit. Looking at who entered the refunds, who received them, and what supports them will show whether there is an ordinary reason.
- Report the 190 largest to the board as fraud by the clerks who entered them
  > A pattern is a reason to look closer, not proof. The refunds could be for a product that sells for about that amount.
- Concentrate on the 640 smallest, because they are the largest group
  > Many small refunds are what the auditor would expect. The number that needs explaining is the one that breaks the pattern.

Small refunds are common and large ones are rare, so each group should be smaller than the one before it. The first four are, from 640 down to 60. Then the group just under the \$500 limit jumps to 190. Someone may be issuing false refunds, or splitting a large refund in two so that a customer does not have to wait for a manager, or there may be a harmless reason. The auditor sorts the group by clerk, customer, and date, and agrees each refund to a return or a complaint before drawing any conclusion.

</MultipleChoice>

### How Large Could It Get? {/* #how-large-could-it-get */}

Severity depends on what could get past a control, not only on what did ([Evaluating Severity](../completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies.md#evaluating-severity)). C5 is the clearest example. The 46 unbilled shipments come to \$212,450, or 53.1% of materiality, and it would be easy to call that immaterial and stop. But Bear Co. ships about \$304,000 on an average weekday. If the nightly interface failed on just two nights late in December, \$608,000 of sales would be missing, 152% of materiality, and nobody would be reading the report that shows it.

```drawing
id: FIG-AUD-00149
# Judge what could get past a control, not only what did
text: Three amounts. The 46 shipments that were found unbilled came to $212,450. Overall materiality is $400,000. If the interface failed on two nights late in December, $608,000 of sales would be missing.
slide: aud/6.15/report/3
stack max=608000 Found by November 12: 46 shipments
- green 212450 $212,450
stack max=608000 Overall materiality
- gray 400000 $400,000
stack max=608000 If two nights fail late in December
- dark 608000 $608,000
```

<Picture name="raised-bar" />

Then the team looks at the gaps together. C2 and C3 both affect the valuation of receivables, so they are evaluated as a combination: most customers' balances are never compared with their limits, and the clerks can change the limits. If somebody raised Sun Bear's limit to \$200,000, the \$163,400 that it owes with its October order would look fine. That is why the team agrees the limits to the credit manager's approvals before it compares anything with them.

<MultipleChoice id="MCQ-AUD-02167">

Cub Entertainment's ticket sales average \$150,000 a day and reach the ledger in a nightly transfer. No one reviews the log of failed transfers. One failure in March left out \$60,000. Materiality is \$350,000. What should the auditor compare with materiality in judging the deficiency's severity?

- The \$60,000 that the failure in March left out of the ledger
  > This is what did get past the control. Severity depends on what could, and several failures on average nights would leave out far more.
- The \$60,000 averaged over all of the nightly transfers in the year
  > Averaging makes the deficiency look tiny and answers no question about it. Transfers fail whole, not by a few dollars each night.
- [o] The sales that several unnoticed failures could leave out of the ledger
  > With nobody reading the log, failures could go on without being noticed. Three average nights would leave out 3 × \$150,000 = \$450,000, which is more than materiality.
- Nothing, because the error in March was found and has since been corrected
  > Correcting an error does not repair the control. The next failure would go unnoticed too, so the deficiency is still there to be judged.

Severity rests on two questions: how likely it is that the deficiency lets a misstatement through, and how large that misstatement could be. Neither is answered by the amount that happened to be found. At Cub, a transfer has already failed once, nobody reads the log that would show it, and three average nights of lost sales would come to \$450,000 against materiality of \$350,000. The \$60,000 matters in another way: it was a misstatement, and Cub had to correct it.

</MultipleChoice>

### Writing Up a Control That Fails {/* #writing-up-a-control-that-fails */}

The conclusion on a control that fails has the same parts as one on a control that works ([Documenting the Conclusion](#documenting-the-conclusion)), and it ends with what the audit will do about it:

> C2. The ERP holds an order that takes a customer over its credit limit, for customers in the New class only (valuation of receivables). We inspected the credit setting and followed sales order SO-48213, which took Sun Bear Sporting \$13,400 over its limit and was not held. Implemented, and not effectively designed: 93.6% of sales from January through October were to customers that the check does not cover. No other control compares balances with limits. Control risk for valuation is at the maximum. At year-end, we will agree the limits to the credit manager's approvals and compare every balance with its limit.

> C5. The billing supervisor reviews a daily report of shipments with no invoice and clears each item (completeness and cutoff of revenue). We inspected the review log, asked the supervisor about the report, and ran it as of November 12: 46 shipments, \$212,450. Effectively designed, and not in operation since August 21. The monthly reconciliation cannot detect an unbilled shipment. Control risk for completeness and cutoff is at the maximum. We will match all of the year's shipments to invoices.

Each one says which of the two questions failed, whether another control covers the risk, and what changes in the audit.

<MultipleChoice id="MCQ-AUD-02168">

A workpaper for Grizzly Inc. reads: "HR compares each payroll with its list of employees (occurrence of wages). We inspected the file and asked the HR manager: no comparison since May. Effectively designed, not in operation. No other control covers the risk." Which of the following should the auditor add?

- [o] The assessed control risk and the planned substantive response
  > The conclusion stops at the control. A reader also has to learn what changes in the audit: control risk at the maximum for the occurrence of wages, and the work that will answer the risk.
- The sample size for testing the comparisons made through May
  > The auditor plans a sample only for a control that it will rely on. This one stopped in May, and the workpaper has to say what will take its place.
- A written representation from HR that it will resume the comparisons
  > A promise about the future gives no evidence about this year's wages, and it is not part of the auditor's conclusion.
- Nothing, because both questions about the control have been answered
  > Design and implementation are answered. What the answers mean for the audit is not, and next year's team, or a reviewer, could not tell whether anything was done about them.

A conclusion on a control that fails has the same parts as one on a control that works: the control with its risk and assertion, the procedures and documents examined, the conclusion on design and on implementation, and the effect on the audit plan. Grizzly's workpaper has the first three, and it says that no other control covers the risk. The last part might read: "Control risk for the occurrence of wages is at the maximum. We will compare everyone paid during the year with HR's records of employees."

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key point |
|---|---|
| **Risk and control matrix (RCM)** | Links each what-could-go-wrong and relevant assertion to the control as it actually operates; every relevant assertion gets a control or an explicit "none" finding |
| **Choosing key controls** | Test controls important to the conclusion (direct, precise, multi-assertion, or automated with effective ITGCs); redundant controls need not be tested unless redundancy is an objective |
| **Evidence and risk of the control** | Under PCAOB standards, the evidence needed for a control rises with the risk that it could fail and cause a material weakness (size, past errors, judgment, manual vs. automated) |
| **Evaluating design and implementation** | Evaluate design first (risk, coverage, precision, timing, performer, information, follow-up), then confirm implementation beyond inquiry; a "no" on either is a deficiency |
| **Deficiencies and audit response** | Distinguish deficiencies in design from deficiencies in operation (including an unqualified performer); keep control risk at the maximum for failed assertions, look for compensating controls, adjust substantive procedures, and evaluate severity alone and in combination |
| **Documenting the conclusion** | Record the control, risk and assertion, procedures and items examined, design and implementation conclusions, and the resulting effect on the audit plan |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-AUD-00004 */} **Polar Inc.**'s controller reviews monthly revenue by region against budget and investigates any variance over \$500,000. Materiality is \$300,000. Is this control effectively designed to detect material misstatements of revenue? Why?

2. {/* #PRB-AUD-00005 */} At **Sloth Security**, every change to a vendor's bank account must be approved in the ERP by the AP manager, who cannot make changes herself and approves only after calling the vendor at the phone number on file. The auditor inspected the most recent change, which showed her approval and callback note before the change took effect, and watched a pending change stay inactive until approved. Is the control effectively designed and implemented? What does the conclusion not tell the auditor?

3. {/* #PRB-AUD-00006 */} **Cub Entertainment**'s documented control requires the warehouse manager to compare monthly counts of high-value items with the perpetual records and sign the count sheets. The last three months' sheets are signed. Asked how she does it, the manager says the stock clerk, who also maintains the perpetual records, counts and prepares the sheets, and she signs without checking. Is the control effectively designed and placed in operation?

4. {/* #PRB-AUD-00007 */} In the Bear Co. case, management reconfigures the credit check on December 1 so that it covers every customer. Can the auditor conclude that C2 is effectively designed and implemented, and rely on it for the valuation of receivables at December 31?

:::tip[Answers]

1. **No.** The threshold is above materiality, so a misstatement of \$300,000 to \$500,000 in a region need not trigger any investigation, and a budget is an imprecise expectation anyway. The review is not precise enough to address an assertion-level risk, though it may still be useful entity-level monitoring.

2. **Yes, on both counts.** The control is preventive, covers every change because the system enforces it, uses an approver who cannot make changes, and includes a callback that would expose a fraudulent request. Inspection and observation of current items show it is implemented. The conclusion does not show that the control **operated effectively throughout the year**: it is a manual approval, so reliance requires testing a sample of changes across the period, and it rests on ITGCs that keep anyone from bypassing the workflow.

3. **The documented design is reasonable, but the control is not placed in operation.** The comparison is meant to be an independent check of the records against the goods. In practice the person who keeps the records does the counting and the manager's signature is not a review, so the control is not performed as designed (a deficiency in operation). The signatures suggested it worked; the probing question exposed the gap. Control risk for inventory existence goes to the maximum, and the auditor does more substantive work at the year-end count.

4. **Not on its own.** The auditor can evaluate the new setting's design and implementation, for example by inspecting it and walking an established customer's over-limit order through, and relying on it would also take a test of its operation in December. But a check that started on December 1 does nothing about balances customers had already run up, including amounts past due from earlier in the year. And the design stays weak while clerks can change the limits it checks against (C3): a check against a limit the clerk can raise is not independent. Control risk for valuation stays at the maximum, and the planned substantive work on the balances and the allowance goes ahead.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00420">

A CPA firm performs an integrated audit of Polar Inc., an issuer. For Panda Industries, a nonissuer, it plans a fully substantive audit, which can provide sufficient evidence for every assertion. What must the firm evaluate or test for the controls over revenue at Polar and at Panda, respectively?

- Design and implementation only; design and implementation only
  > This understates the integrated audit. PCAOB standards require the auditor to test the operating effectiveness of the controls important to its conclusion for each relevant assertion.
- Design and implementation only; design and operating effectiveness of key controls
  > This reverses the two audits. Testing operating effectiveness is required in the integrated audit, not in a fully substantive nonissuer audit.
- [o] Design and operating effectiveness of key controls; design and implementation only
  > In the integrated audit, the auditor tests the design and operating effectiveness of the controls important to its conclusion for each relevant assertion. In Panda's audit, the auditor evaluates the design and implementation of the identified controls and need not test their operation.
- Design and operating effectiveness of key controls; design and operating effectiveness of key controls
  > This applies the integrated audit's requirement to Panda. A nonissuer auditor tests operating effectiveness only when relying on controls or when substantive procedures alone are not enough.

This question combines the standards on walkthroughs, the choice of key controls, and the line between design and implementation and operating effectiveness. In every audit, the auditor evaluates the design and implementation of the controls it identifies. Testing operating effectiveness is required when the auditor relies on controls, when substantive procedures alone are not enough, and in an integrated audit, where PCAOB standards call for tests of the controls important to the conclusion on each relevant assertion.

```drawing
id: FIG-AUD-01670
# The issuer's audit asks one question more
text: A table. Could the control work?, Polar, issuer: Yes; Panda, nonissuer: Yes. Is it in use?, Polar, issuer: Yes; Panda, nonissuer: Yes. Did it work, as tested?, Polar, issuer: Yes, key controls; Panda, nonissuer: Not needed. What the firm has to find out about the controls over revenue.
table | Polar, issuer | Panda, nonissuer
- Could the control work? | Yes | Yes
- Is it in use? | Yes | Yes
- Did it work, as tested? | __Yes, key controls__ | Not needed
small What the firm has to find out about the controls over revenue
[phone]
table Must it ask? | Polar | Panda
- Could it work? | Yes | Yes
- Is it in use? | Yes | Yes
- Did it work? | __Yes__ | No
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02169">

The auditor of Ursa Security, a nonissuer, plans to rely on one control over the risk that someone who does not work there is added to the payroll. Walkthroughs of four controls show:

| Control | Walkthrough |
|---|---|
| HR approves each new employee, or the system will not pay | In use; a new name was held until HR approved it |
| The payroll clerk reviews a list of the employees she added | In use every week |
| Supervisors review the names on each payroll for their staff | Not done since March |
| The CFO compares total wages with budget | In use every month |

Which of the following should the auditor select to test?

- [o] HR's approval of each new employee
  > It acts on each new name before any pay goes out, someone outside payroll performs it, and it is in use. It is the only one of the four that is well designed for this risk and in place.
- The payroll clerk's review of additions
  > The clerk checks her own work, so she would not report a name that she added falsely. Being performed every week does not make up for that.
- The supervisors' review of their own staff
  > The design is good, but nobody has done the review since March. A control that is not in operation cannot be relied on.
- The CFO's comparison of total wages
  > One added name would hardly move the total. The comparison is too broad to address this risk.

This question combines the choice of a key control with the two questions about each control. A control is worth testing only if it could address the risk when it works as designed, and only if the company is using it. The clerk's review fails on design, because the reviewer is not independent. The CFO's comparison is not precise enough. The supervisors' review is well designed and not in operation. That leaves HR's approval, which is also direct: it stops each name, one at a time. The auditor would then test its operation, with the general IT controls that keep anyone from getting around it.

```drawing
id: FIG-AUD-01671
# Three controls drop out before any is tested
text: Questions in order. Is the reviewer independent? If no: The clerk's review of her own list. Could it spot one false name? If no: The CFO's comparison with budget. Is it still in use? If no: The supervisors' review. At the end: HR's approval: test this one.
fork
- Is the reviewer independent? | No > The clerk's review of her own list
- Could it spot one false name? | No > The CFO's comparison with budget
- Is it still in use? | No > The supervisors' review
- (end) HR's approval: test this one
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00421">

Kodiak Corp.'s nightly interface from its warehouse system to its ERP logs any shipment it rejects. The billing supervisor, who is independent of shipping, corrects every logged item about three weeks after each month's books close, in the following month. On which design question is this control weakest?

- Coverage
  > The log captures every rejected shipment, and the supervisor reviews all of them, so the control reaches the whole population.
- Performer
  > The supervisor is independent of shipping, so she is not checking her own work.
- [o] Timing
  > Corrections arrive after each month is closed, so shipments rejected in late December would be missing from the year-end statements, misstating the completeness and cutoff of revenue and receivables.
- Follow-up
  > Every rejected record is investigated and corrected, so follow-up is sound. The problem is when that happens.

This question combines hand-offs between systems with the design questions. An interface is a hand-off, where transactions can be lost, so a review of its error log is a sensible control. But a control is effectively designed only if it operates early and often enough for errors to be corrected before they reach the statements. Kodiak's review covers every rejected record and is performed by an independent supervisor, but it runs too late: errors from the last weeks of the year are corrected only in the next year.

```drawing
id: FIG-AUD-01672
# December's errors are fixed after the year is closed
text: A timeline around year-end. Shipments are rejected in late December, Year 1's books close, and the supervisor corrects the errors about three weeks later, in January.
timeline -3..5 pad=40
- -1.5 w=300 Late December ;; Shipments rejected
- 0 ^ w=300 Books close
- 3 w=420 Three weeks later ;; __=yellow Corrected, too late__
- span gray -1.5..3 The sales are missing
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02170">

The CFO of Sloth Security investigates any monthly expense variance over \$900,000. Materiality is \$300,000. The auditor has not yet found out whether the CFO performs the review every month. What should the auditor do next about this control?

- Inspect several months of reviews, and consider the threshold afterward
  > This takes the questions in the wrong order. However many reviews were done, a \$500,000 misstatement would not have been investigated in any of them.
- Test the review across the year, and rely on it if no month was missed
  > Flawless performance cannot repair the design. The test would show only that the CFO kept passing over differences that matter.
- [o] Conclude that the design is deficient, and look for another control
  > The threshold is three times materiality, so a material misstatement could pass every review. That is enough to conclude on the design, and the auditor turns to other controls over the same risk.
- Ask the CFO to confirm in writing that every month was reviewed
  > This is inquiry, which could not show that the control is implemented. And whether the review was done does not matter until it could do its job.

This question combines the design questions with the order in which the auditor asks them. Precision asks whether a control would catch a misstatement that matters, and a threshold of \$900,000 against materiality of \$300,000 answers no. Design comes first: there is little point in finding out whether a control that is not effectively designed is in use, and no benefit in testing its operation. The auditor concludes that the design is deficient, looks for another control over the risk, and evaluates that one's design and implementation.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00422">

Panda Industries' monthly review of slow-moving inventory is properly designed. Since a staff change, a new clerk with no training in inventory valuation signs the review each month but cannot judge which items are obsolete. How should the auditor classify the finding?

- [o] A deficiency in operation, because the performer lacks the needed competence
  > A deficiency in operation includes a properly designed control performed by someone who lacks the authority or competence to perform it effectively.
- A deficiency in design, because the control assigns the review to the wrong person
  > The design is sound: the review is assigned to a reviewer who is expected to judge obsolescence. The problem is who actually performs it.
- No deficiency, because the review is signed each month as designed
  > A signature shows that someone looked at the review, not that the review was effective. A performer who cannot judge obsolescence leaves the control ineffective.
- No deficiency, because obsolescence is tested substantively at year-end
  > Substantive procedures respond to the deficiency; they do not remove it. The control itself does not operate effectively.

AICPA auditing standards (GAAS) distinguish two kinds of deficiency. A deficiency in design exists when a necessary control is missing or an existing control would not meet its objective even if it operated as designed. A deficiency in operation exists when a properly designed control does not operate as designed, or when the person performing it lacks the authority or competence to perform it effectively. Panda's review is well designed but is performed by someone who cannot do it, so it is a deficiency in operation, and control risk for the valuation of inventory stays at the maximum.

```drawing
id: FIG-AUD-01673
# The review is right, and the reviewer is not
text: Questions in order. Is there a control? If no: Deficiency in design. Would it work if done as designed? If no: Deficiency in design. Can the clerk do it as designed? If no: Deficiency in operation. At the end: No deficiency.
fork
- Is there a control? | No > Deficiency in design
- Would it work if done as designed? | No > Deficiency in design
- Can the clerk do it as designed? | No > __Deficiency in operation__
- (end) No deficiency
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02171">

In an integrated audit of Grizzly Inc., an issuer, the auditor planned to test the system's block on duplicate payments and not the payables manager's monthly review for duplicates, which seemed redundant. The block turns out to skip wire payments, half of the total. What should the auditor do next?

- Test the block on the other payments, and extend the result to wires
  > The block does not act on wires at all, so no test of it says anything about them. The gap is in the design.
- [o] Evaluate the manager's review, and test it if its design covers wires
  > The review is no longer redundant. If it is well designed for wires, it becomes important to the conclusion about duplicate payments, and the auditor must test it.
- Leave the review untested, because it was judged redundant in planning
  > The review was redundant only while the block seemed to cover every payment. The choice of controls to test changes when the facts behind it do.
- Conclude that a material weakness exists, because a key control is deficient
  > This skips a step. Another control may cover the gap, so the auditor looks for one before judging how severe the deficiency is.

This question combines the choice of controls to test with the response to a design that falls short. In an integrated audit, the auditor tests the controls that are important to its conclusion for each relevant assertion, and it need not test redundant ones. A control is redundant only in relation to another that already addresses the risk. Once the block is found to skip wires, half of the payments have no other control over duplicates, so the auditor evaluates the design and implementation of the manager's review and tests its operation. If the review does not cover wires either, the auditor evaluates how severe the gap is.

```drawing
id: FIG-AUD-01674
# The second review looked redundant, until the wires
text: A bar. Payments to vendors, by amount: Half (the system blocks duplicates) and Half (wires: only the manager's review).
stack max=100 Payments to vendors, by amount
- gray 50 Half ;; The system blocks duplicates
- green 50 Half ;; Wires: __only the manager's review__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02172">

Koala Co.'s system pays a vendor's invoice only if its price agrees with the purchase order. Buyers can change the price on an order after it is placed, and no one reviews the changes. What should the auditor conclude about the price match as a control over the accuracy of purchases?

- Effectively designed, because it checks every invoice from every vendor
  > Coverage is only one of the design questions. The match compares each invoice with an order, and a buyer can change the order to agree with a price that is too high.
- Effectively designed, because access to the orders is a separate deficiency
  > The two cannot be judged apart. The match is only as good as the prices that it reads, so open access to them weakens the match itself.
- Not implemented, because buyers are able to get wrong prices past the match
  > The match is in use and works as the system is set up. Implementing a control does not cure a weak design.
- [o] Not effectively designed, because the prices it uses are not protected
  > A control has to use reliable information. Here a buyer can change the price that the invoice is compared with, so the match stops only what the buyers let it stop.

This question combines the design questions with segregation of duties, and it asks for two weaknesses to be read together. The match scores well on coverage and timing: it reaches every invoice, before the payment. It fails on information, because the prices on the orders can be changed by the people who deal with the vendors, and no one would notice. Locking an order once it is placed, or having someone independent agree each change to the vendor's quote, would repair the design.

```drawing
id: FIG-AUD-01675
# The match agrees with a price that was moved
text: A timeline. Order placed: At the agreed price. Buyer changes the price: Nobody reviews it. Invoice comes: The prices agree.
timeline 0..2 pad=200
- 0 w=420 Order placed ;; At the agreed price
- 1 w=420 Buyer changes the price ;; Nobody reviews it
- 2 w=420 Invoice comes ;; __=yellow The prices agree__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00423">

Bear Co. uses one system for its warehouse and another for billing, and a daily report lists the shipments that have no invoice. Nobody has reviewed the report since August. Which of the following year-end procedures most directly addresses the risk that this control was meant to cover?

- Vouching a sample of recorded sales invoices to shipping documents
  > Vouching from invoices to shipments tests whether recorded sales occurred. It starts from the recorded population, so it cannot find shipments that were never billed.
- [o] Matching the year's warehouse shipments to sales invoices with data analytics
  > The risk is unbilled shipments, a completeness and cutoff risk. Starting from every shipment in the warehouse system and looking for a matching invoice tests in the right direction and covers the whole population.
- Confirming a sample of receivables balances with customers
  > A confirmation asks customers about the balances Bear recorded. An unbilled shipment is not in any recorded balance, so customers are unlikely to report it.
- Testing the controller's monthly receivables reconciliations for the last quarter of the year
  > An unbilled sale is in neither the subledger nor the ledger, so the two agree and the reconciliation cannot detect it.

The report was designed to catch shipments that never reach the billing system, and with nobody reviewing it, control risk for the completeness and cutoff of sales is at the maximum. The substantive response must start from the population that should have been recorded, the warehouse system's shipments (after testing the completeness of that data), and look for a matching invoice for each. Procedures that start from recorded sales or balances cannot find what was never recorded.

</MultipleChoice>
