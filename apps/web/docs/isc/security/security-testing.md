---
uid: isc-security-testing
description: "Security awareness training, vulnerability scans, penetration tests, and SOC 2 security controls. Free ISC chapter with practice questions."
---

# Security Testing

<Picture name="soc-trust-boundary" />

A security policy on paper proves little. The question for a CPA is whether the controls it describes are suitably designed and actually work. **Security testing**, in the blueprint's sense, is the work a CPA does to answer that question: understanding how an entity builds security awareness, walking through its security procedures, documenting what testing finds, and detecting deficiencies against the Trust Services Criteria in a SOC 2® engagement.

This chapter takes those tasks in turn: evaluating a security awareness training program, writing up findings for a security assessment report, and performing walkthroughs of IT security procedures. It then shows how a CPA uses the entity's own vulnerability scans and penetration tests as evidence, and ends with evaluating security controls in a SOC 2® engagement. The tasks are tested at the Application and Analysis levels, so expect scenarios that ask what procedure to perform or how to classify a finding.

---

## Security Awareness Training Programs {/* #security-awareness-training-programs */}

People are the target of most social engineering attacks, so a **security awareness training program** is one of the main ways an entity reduces human risk. It teaches personnel about threats, explains the entity's policies, and models the behavior expected of them. In SOC 2® terms, it is part of how the entity communicates information to support internal control.

### What an Effective Program Includes {/* #what-an-effective-program-includes */}

| Element | Description |
|---|---|
| **Content** | Phishing recognition, password practices, data handling, physical security, incident reporting, acceptable use |
| **Delivery** | Online courses, live sessions, videos, short refreshers, newsletters |
| **Frequency** | Training at onboarding plus regular refreshers (at least annually, more often for high-risk roles) |
| **Role-specific content** | Extra training for higher-risk roles, such as finance staff who can send wire transfers |
| **Participation tracking** | Records of who completed which training and when, and test scores |
| **Phishing simulations** | Fake phishing emails that test whether people recognize and report them |
| **Metrics** | Completion rates, simulation click rates, reporting rates, and trends over time |

<MultipleChoice id="MCQ-ISC-00506">

Panda Industries gives new hires a security awareness course and accounts payable staff a module on payment fraud, records completions and quiz scores, and reports the click rate in its quarterly phishing simulations to management. Employees hired three years ago have had no training since their first week. Which element of an effective program is missing?

- Participation tracking of who completed which training
  > Panda records each person's completions and quiz scores, so participation is tracked.
- [o] Regular refresher training after onboarding
  > Training at onboarding should be followed by refreshers at least annually, and more often for high-risk roles. Employees hired three years ago have had none since their first week.
- Role-specific content for higher-risk roles
  > Accounts payable staff, the role that can change vendor bank details, get an extra module on payment fraud.
- Phishing simulations with metrics reported to management
  > Panda runs a simulation every quarter and reports the click rate, so it has both.

An effective program trains people at onboarding and then regularly, at least annually and more often for high-risk roles, because threats change and people forget. Panda has the other elements: role-specific content for accounts payable, records of completions and scores, and quarterly simulations with a metric reported to management. What it lacks is frequency. Once the first-week course is done, nothing brings employees back, so long-serving staff never see current tactics. Panda should add an annual refresher for everyone.

</MultipleChoice>

### Procedures to Understand and Evaluate the Program {/* #procedures-to-understand-and-evaluate-the-program */}

<Picture name="zero-trust-keycard" />

To understand how the entity communicates security knowledge, and whether the program works, the CPA can:

1. **Inspect the training materials** to see whether they match the entity's policies and address current threats.
2. **Inspect completion records** to see whether everyone required (including contractors) finished on time.
3. **Analyze phishing simulation results** and their trend; falling click rates and rising reporting rates suggest the program is working.
4. **Interview personnel** to gauge what they actually know.
5. **Observe behavior**, such as locked screens, badge use, and clean desks, to see whether practice matches training.

<MultipleChoice id="MCQ-ISC-00507">

Illini Entertainment requires every employee to complete security awareness training each year and runs a phishing simulation every quarter. Management asks a CPA whether the program is actually changing how employees respond to phishing emails. Which procedure would provide the most relevant evidence?

- Inspecting the training materials for coverage of current phishing tactics
  > The materials show whether the content is relevant and current, which matters, but not whether employees act differently after taking the training.
- Inspecting completion records for the most recent annual training cycle
  > Completion records show participation. Employees can finish every module and still click on a phishing link.
- [o] Analyzing the trend in simulation click rates and reporting rates
  > The simulations measure what employees actually do with a phishing email. Click rates that fall and reporting rates that rise over successive quarters are direct evidence that behavior is changing.
- Reading the security awareness policy and the annual training schedule
  > The policy and schedule show how the program is designed to work. They say nothing about how employees behave.

Each procedure answers a different question. Inspecting materials tests content, completion records test participation, and the policy shows design. Only the simulation results measure behavior, and the trend matters more than any single result: a program that works shows fewer clicks and more reports over time. A flat or rising click rate would point to stale content, missing role-specific training, or no follow-up with repeat clickers.

</MultipleChoice>

### Common Deficiencies {/* #common-deficiencies */}

| Deficiency | Why It Matters |
|---|---|
| Not all personnel complete training | Untrained people are easier targets for social engineering |
| Content is not updated | People do not recognize new tactics, such as convincing AI-generated phishing |
| One-size-fits-all content | Role-specific risks, such as payment fraud aimed at finance staff, go unaddressed |
| No follow-up on repeated simulation failures | Repeat clickers keep putting the entity at risk |
| No tracking of completion or results | The entity cannot show that the program operates |

**Example:** **Bear Co.** holds annual security training but runs no phishing simulations. During a SOC 2® examination, the service auditor finds that 15% of employees did not complete the most recent training cycle. The incomplete training is an operating deviation from Bear Co.'s own training requirement. The absence of any way to test whether employees can spot phishing is a weakness in the program's design that the auditor would evaluate as well.

<MultipleChoice id="MCQ-ISC-00508">

All Grizzly Inc. employees finished the same online security course this year, and the click rate in its quarterly phishing simulations fell from 18% to 4%. Two accounts payable clerks paid fake invoices after emails posing as a supplier announced new bank details. Which training deficiency do these facts most likely point to?

- [o] No role-specific content for staff who make payments
  > The general course and simulations are working for staff overall, but the loss came from payment fraud aimed at finance staff, a role-specific risk that one-size-fits-all content leaves unaddressed.
- Not all personnel complete the required training
  > Every employee finished the course this year, so incomplete training does not explain the loss.
- Phishing simulation results are not tracked over time
  > Grizzly can report its click rate for each quarter, so results are tracked, and the trend is improving.
- Repeat clickers in simulations get no follow-up
  > Nothing suggests the clerks clicked on simulations, and the fraud did not rely on a link or attachment. It asked them to change payment details, which needs a different defense.

A training program can look healthy on its overall metrics and still miss the risks of particular roles. Finance staff who can change vendor bank details or send payments face business email compromise and fake invoice schemes that a general course covers only briefly. Effective programs add role-specific training for higher-risk roles, here including the procedure of calling the vendor back at a number already on file before changing payment details.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00509">

In a SOC 2® Type 2 examination, the service auditor finds that 9 of 60 sampled Kodiak Corp. employees missed the required annual security training and that Kodiak has no phishing simulations or other test of whether employees recognize phishing. How should the auditor classify the missed training and the lack of any test, respectively?

- Design deficiency; design deficiency
  > The annual training requirement is suitably designed. Employees who skipped it failed to follow the rule; the rule itself is not the problem.
- Design deficiency; operating deviation
  > This reverses the two. A requirement that some employees skipped is a failure in operation, and a program with no means of testing employees has a gap in its design.
- Operating deviation; operating deviation
  > No simulation control exists that could have failed to operate. When a needed element is missing altogether, the problem is design.
- [o] Operating deviation; design deficiency
  > The training requirement is suitable but was not followed for 9 employees, an operating deviation. Having no way to test whether employees recognize phishing is a weakness in the program's design.

Ask of each finding whether the program would work if everyone did what it requires. Kodiak's annual training requirement would, so the 9 employees who missed it (15% of the sample) are operating deviations from a suitable design. No amount of faithful training, though, tells Kodiak whether employees can actually spot a phishing email, so a program without simulations or another test cannot measure behavior. That missing element is a design weakness the auditor evaluates along with the deviations.

</MultipleChoice>

### Testing Completion Against the HR Roster {/* #testing-completion-against-the-hr-roster */}

<Picture name="torn-report" />

A completion report from the training system can show 98% completion and still overstate how well the program reaches people, because it covers only the people enrolled in the system. A new hire whom HR never enrolled, or a contractor brought in by a department manager, is not late on the report; he or she is not on it at all.

So before relying on a completion rate, the CPA tests the population. The CPA obtains an independent list of everyone the policy requires to be trained, usually HR's roster of active employees plus the list of contractors kept by procurement or vendor management, and compares it name by name with the training system's enrollment. Anyone on the required list who is not enrolled has not completed the training, and anyone enrolled who has left the entity drops out of the count. The completion rate is then the number who completed the training divided by the number required to complete it, not by the number enrolled.

**Example:** **Polar Inc.**'s training system reports that 285 of 300 enrolled people completed this year's course, or 95%. HR's roster shows 310 active employees, and the policy also covers 20 contractors on procurement's list. All 300 enrolled people are current employees. Measured against the 330 people required to be trained, completion is 285 ÷ 330, or about 86%, and 30 people, including every contractor, were never enrolled at all.

```drawing
# Training system report (95%) vs. full required population (86%) at Polar Inc.
text: Two aligned horizontal bars on the same 330-person scale comparing Polar Inc.'s training system report against the full population required by policy. The top bar shows the training system's 300 enrolled users: 285 completed (95% reported) and 15 enrolled late, while 30 required people never appear on the report. The bottom bar reconciles against HR's 310 active employees plus procurement's 20 contractors (330 required): 285 completed (86% actual), leaving 45 non-completers made up of 15 enrolled late, 10 unenrolled employees, and 20 unenrolled contractors.
svg h=548
<text x="0" y="34" font-weight="500">Training system report (enrolled users only)</text>
<text class="ax sm" x="1200" y="34" text-anchor="middle">300 enrolled</text>
<path d="M1200 50V366" stroke="var(--text)" stroke-width="4" stroke-dasharray="8 8" />
<bar x="0" y="64" width="1140" height="58" class="gray" />
<bar x="1146" y="64" width="52" height="58" class="dark" />
<bar x="1208" y="64" width="112" height="58" class="hatch" />
<text x="1352" y="104" font-weight="500">95% reported</text>
<text class="ax sm" x="1352" y="142">(285 ÷ 300)</text>
<text class="ax sm" x="0" y="162">285 completed</text>
<text class="ax sm" x="1320" y="162" text-anchor="end">30 invisible (never enrolled)</text>
<text x="0" y="242" font-weight="500">Independent reconciliation (HR roster + contractors)</text>
<bar x="0" y="272" width="1140" height="58" class="green" />
<bar x="1146" y="272" width="52" height="58" class="dark" />
<bar x="1208" y="272" width="36" height="58" class="gray" />
<bar x="1250" y="272" width="70" height="58" class="dark" />
<text x="1352" y="312" font-weight="500" fill="var(--green-text)">86% actual</text>
<text class="ax sm" x="1352" y="350">(285 ÷ 330)</text>
<rect x="0" y="402" width="1676" height="138" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="32" y="454" font-weight="500">Reconciling the 45 non-completers (330 required - 285 completed):</text>
<text class="ax sm" x="32" y="506">15 enrolled late  +  10 active HR employees never enrolled  +  20 procurement contractors never enrolled  =  45</text>
[phone]
svg h=740 w=760
<text class="sm" x="4" y="34" font-weight="500">Training report: 285 ÷ 300 = 95%</text>
<path d="M604 52V352" stroke="var(--text)" stroke-width="3" stroke-dasharray="8 8" />
<bar x="4" y="64" width="570" height="48" class="gray" />
<bar x="578" y="64" width="24" height="48" class="dark" />
<bar x="610" y="64" width="56" height="48" class="hatch" />
<text class="ax sm" x="4" y="150">30 required people never appear here</text>
<text class="sm" x="4" y="226" font-weight="500" fill="var(--green-text)">Full population: 285 ÷ 330 = 86%</text>
<bar x="4" y="256" width="570" height="48" class="green" />
<bar x="578" y="256" width="24" height="48" class="dark" />
<bar x="610" y="256" width="18" height="48" class="gray" />
<bar x="632" y="256" width="34" height="48" class="dark" />
<text class="ax sm" x="380" y="390" text-anchor="middle">Dashed line: 300 enrolled vs. 330 required</text>
<rect x="4" y="432" width="752" height="296" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="484" font-weight="500">45 people did not complete:</text>
<text class="sm" x="28" y="544">15 enrolled users who did not finish</text>
<text class="sm" x="28" y="596">10 active HR employees never enrolled</text>
<text class="sm" x="28" y="648">20 contractors on procurement list</text>
<text class="sm" x="28" y="704" fill="var(--green-text)" font-weight="500">Test population before trusting the rate</text>
```

<MultipleChoice id="MCQ-ISC-00510">

Kodiak Corp.'s policy requires all employees and contractors to complete annual security training. Its training system reports that 441 of 460 enrolled users, or about 96%, completed it. A CPA finds that HR's roster lists 480 active employees, including all 460 enrolled users, and that vendor management lists 40 contractors, none of them enrolled. How many of the people the policy requires to be trained did not complete the training?

- 19
  > This relies on the training system's own population: 460 enrolled less 441 completions. It misses everyone who was never enrolled.
- 39
  > This compares the completions with HR's 480 employees but leaves out the 40 contractors, whom the policy also covers.
- 60
  > This counts only the people never enrolled (20 employees and 40 contractors) and forgets the 19 enrolled users who did not finish.
- [o] 79
  > The policy covers 480 employees and 40 contractors, or 520 people, and 441 completed the course, so 79 did not.

The training system's report covers only enrolled users, so the CPA tests the population against independent lists. The policy covers 480 + 40 = 520 people. Of the 480 employees, 460 are enrolled and 20 are not, and none of the 40 contractors is enrolled. Non-completers are the 19 enrolled users who did not finish (460 - 441), plus the 20 employees and 40 contractors never enrolled: 19 + 20 + 40 = 79, which equals 520 - 441. Actual completion is 441 ÷ 520, or about 85%, not the 96% the system reports.

</MultipleChoice>

---

## Security Assessment Reports {/* #security-assessment-reports */}

A **security assessment report** documents the issues, findings, and recommendations that come out of testing security controls. The blueprint asks you to provide input into one, so know its structure and how to write up a finding.

| Section | Purpose |
|---|---|
| **Executive summary** | A short overview of scope, approach, and key findings for management |
| **Scope and objectives** | The systems, controls, and criteria evaluated |
| **Findings** | Each issue observed, linked to the control or criterion it relates to |
| **Risk rating** | The severity of each finding, based on impact and likelihood |
| **Recommendations** | Suggested actions to fix each issue |

Each finding should answer five questions, a structure that will be familiar from internal audit:

| Element | Question | Example |
|---|---|---|
| **Condition** | What did we find? | "3 of 25 sampled quarterly access reviews were not completed on time" |
| **Criteria** | What should have happened? | "Policy requires each access review to be completed within 30 days after quarter-end" |
| **Cause** | Why did it happen? | "The review tool sends no reminders to department managers" |
| **Effect** | What is the risk? | "Inappropriate access may go unnoticed, increasing the risk of unauthorized activity" |
| **Recommendation** | What should be done? | "Add automated reminders and escalate overdue reviews to the CISO" |

Organizations rate severity with their own scales. A typical scheme rates a finding **critical** when a key control is missing or wholly ineffective and the risk is immediate, **high** when a significant weakness could lead to serious harm if exploited, **medium** when a control works only partly, and **low** for minor improvements. Each rating usually carries an expected remediation timeline.

**Example:** Testing at **Polar Inc.** finds that its intrusion detection system has not received new threat signatures in six months. The write-up reads: *Condition:* IDS signatures are six months out of date. *Criteria:* Policy requires monthly signature updates. *Cause:* The administrator responsible left the company and the task was never reassigned. *Effect:* The IDS may miss attacks that use recently discovered techniques. *Rating:* High. *Recommendation:* Assign the task to a role rather than a person, and automate signature updates with alerts on failure.

<MultipleChoice id="MCQ-ISC-00511">

A CPA's draft finding states that 4 of 25 sampled former Bear Co. employees kept access to its customer database for more than 30 days, that policy requires removal within one business day, and that HR does not notify IT of departures. It adds, "Former employees could read or export customer data after they leave, increasing the risk of data theft." Which element of the finding does this last sentence state?

- Cause
  > The cause explains why the problem happened. In this finding, that is HR's failure to notify IT when employees leave.
- Condition
  > The condition is what the CPA found: 4 of 25 former employees kept access for more than 30 days.
- Criteria
  > The criteria are what should have happened: policy requires access to be removed within one business day.
- [o] Effect
  > The sentence describes the risk that results from the condition, what could go wrong because access stayed open, so it states the effect.

A finding in a security assessment report answers five questions: what was found (condition), what should have happened (criteria), why it happened (cause), what the risk is (effect), and what should be done (recommendation). The quoted sentence states the risk, so it is the effect. The finding would go on to a recommendation, such as an automated workflow that sends each departure from HR to IT, and a risk rating.

</MultipleChoice>

### Writing Recommendations {/* #writing-recommendations */}

<Picture name="test-center" />

A recommendation should fix the **cause** of a finding, not just its condition. Correcting the instances found, such as removing four former employees' access, clears the condition for now, but if the cause is left in place, the same finding turns up at the next test. A useful recommendation names a specific action, suggests who should own it, fits the risk rating, and, where possible, replaces a step that depends on someone remembering with one the system enforces or monitors. In the Polar Inc. example above, "update the signatures" fixes the condition; "assign the task to a role and automate updates with alerts on failure" fixes the cause.

Management decides what to do. Its response to each finding (the action it will take, who owns it, and a target date) is usually recorded beside the finding, and open items are tracked until they are fixed or the risk is formally accepted.

```drawing
# Five-part security finding: recommendations must fix the cause
text: Five structured parts of Polar Inc.'s outdated IDS signatures finding. 1. Criteria (what should happen): policy requires monthly signature updates. 2. Condition (what was found): signatures are six months out of date. 3. Cause (why it happened): the responsible administrator left and the task was never reassigned. 4. Effect (what is the risk): the IDS may miss recent attacks (High rating). 5. Recommendation (what should be done): assign the task to a role and automate updates with failure alerts. A green feedback arrow connects Recommendation back to Cause, emphasizing that updating signatures once clears the condition, while fixing the cause prevents repeat findings.
svg h=586
<rect x="4" y="4" width="1140" height="98" rx="10" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="32" y="48" font-weight="500">1. Criteria</text>
<text class="ax sm" x="32" y="84">What should happen</text>
<text class="sm" x="410" y="64">Policy requires monthly IDS signature updates</text>
<rect x="4" y="122" width="1140" height="98" rx="10" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="32" y="166" font-weight="500">2. Condition</text>
<text class="ax sm" x="32" y="202">What was found</text>
<text class="sm" x="410" y="182">IDS signatures are six months out of date</text>
<rect x="4" y="240" width="1140" height="98" rx="10" fill="var(--building)" stroke="var(--text)" stroke-width="3" />
<text x="32" y="284" font-weight="500">3. Cause</text>
<text class="ax sm" x="32" y="320">Why it happened</text>
<text class="sm" x="410" y="300" font-weight="500">Responsible admin left; task never reassigned</text>
<rect x="4" y="358" width="1140" height="98" rx="10" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="32" y="402" font-weight="500">4. Effect</text>
<text class="ax sm" x="32" y="438">What is the risk</text>
<text class="sm" x="410" y="418">IDS may miss recent attacks (High rating)</text>
<rect x="4" y="476" width="1140" height="102" rx="10" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="32" y="520" font-weight="500">5. Recommendation</text>
<text class="sm" x="32" y="558" fill="var(--on-tint)">What should be done</text>
<text class="sm" x="410" y="538" font-weight="500">Assign to a role; automate updates with alerts</text>
<path d="M1152 526H1194V289H1154M1168 277L1154 289L1168 301" fill="none" stroke="var(--green)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
<rect x="1224" y="220" width="452" height="358" rx="14" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="1252" y="276" font-weight="500">Fix the cause, not</text>
<text x="1252" y="322" font-weight="500">only the condition</text>
<text class="sm" x="1252" y="388" fill="var(--on-tint)">Updating signatures once</text>
<text class="sm" x="1252" y="428" fill="var(--on-tint)">clears the condition.</text>
<text class="sm" x="1252" y="492" font-weight="500">Role ownership + alerts</text>
<text class="sm" x="1252" y="532" font-weight="500">stops it from repeating.</text>
[phone]
svg h=980 w=760
<rect x="4" y="4" width="752" height="146" rx="10" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="52" font-weight="500">1. Criteria (what should happen)</text>
<text class="ax sm" x="28" y="102">Policy requires monthly IDS updates</text>
<rect x="4" y="168" width="752" height="146" rx="10" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="216" font-weight="500">2. Condition (what was found)</text>
<text class="ax sm" x="28" y="266">IDS signatures are 6 months out of date</text>
<rect x="4" y="332" width="752" height="146" rx="10" fill="var(--building)" stroke="var(--text)" stroke-width="3" />
<text x="28" y="380" font-weight="500">3. Cause (why it happened)</text>
<text class="sm" x="28" y="430">Admin left; task was never reassigned</text>
<rect x="4" y="496" width="752" height="146" rx="10" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="544" font-weight="500">4. Effect (what is the risk)</text>
<text class="ax sm" x="28" y="594">IDS may miss recent attacks (High rating)</text>
<rect x="4" y="660" width="752" height="162" rx="10" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="28" y="708" font-weight="500">5. Recommendation (fixes the cause)</text>
<text class="sm" x="28" y="756" fill="var(--on-tint)">Assign to a role and automate updates</text>
<text class="sm" x="28" y="796" fill="var(--on-tint)">with alerts when an update fails</text>
<rect x="4" y="844" width="752" height="128" rx="10" fill="var(--track)" />
<text class="sm" x="28" y="894" font-weight="500">Retest after the fix goes live</text>
<text class="ax sm" x="28" y="938">Verify the cause is fixed before closing</text>
```

<MultipleChoice id="MCQ-ISC-00512">

A CPA finds that 6 of 25 sampled firewall rule changes at Panda Industries lacked the security manager's required approval. Network engineers can change rules directly in the firewall, which is not connected to the ticketing system for approvals, so they must remember to seek approval. Which recommendation best addresses the cause of the finding?

- Have the security manager review and approve the six changes after the fact
  > Reviewing the six changes deals with the condition, the changes already made. Engineers could still skip approval on the next change.
- Send the network engineers a reminder of the approval requirement
  > A reminder still leaves approval to memory, which is the cause. It may help for a while, but nothing would stop the next unapproved change.
- [o] Allow rule changes only through a workflow that requires prior approval
  > The cause is that engineers can change rules with no check that approval was obtained. A workflow that will not apply a change until it is approved removes that cause.
- Raise the finding's risk rating from high to critical
  > The risk rating tells management how urgent the finding is. Changing it does nothing about why changes go unapproved.

A finding's recommendation should address its cause. Here the condition (unapproved changes) arises because the firewall lets engineers change rules freely and approval depends on memory. Approving the six changes after the fact clears the condition only for now, and a reminder or a higher rating leaves the cause in place. Restricting changes to an approval workflow, ideally with the engineers' direct access removed, turns a step people must remember into one the system enforces.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00513">

A CPA's security assessment report rates as medium a finding that the laptops of Grizzly Inc.'s sales team are not encrypted. Management will not encrypt them this year because the team will switch to tablets next year, and the CIO formally accepts the risk in writing. How should the finding be handled?

- [o] Record management's response and treat the risk as accepted
  > Management decides what to do. Its response is recorded beside the finding, and once management formally accepts the risk, the finding no longer needs to be tracked as an open item.
- Remove it from the report, since management will not act on it
  > The finding stays in the report. Management's decision is recorded beside it, not in place of it.
- Keep it open until the laptops have been encrypted
  > Open items are tracked until they are fixed or the risk is formally accepted. The CIO's written acceptance resolves the finding without the fix.
- Lower its rating to low to match management's decision not to act
  > The rating reflects the finding's impact and likelihood. Deciding not to act does not make the risk any smaller.

A recommendation is the CPA's advice, and management decides what to do with it. Management's response to each finding (the action it will take, who owns it, and a target date, or a decision to accept the risk) is usually recorded beside the finding, and open items are tracked until they are fixed or the risk is formally accepted. Grizzly's CIO accepted the risk in writing, so the finding stays in the report with that response and is no longer tracked as open. Its medium rating still describes the risk.

</MultipleChoice>

### Rating Findings by Likelihood and Impact {/* #rating-findings-by-likelihood-and-impact */}

A risk rating combines two judgments: how likely the weakness is to be exploited or to cause harm, and how much harm would follow if it were. Many organizations score each on a scale of 1 to 5, multiply the two scores, and map the product to a rating band; others plot the two on a grid, often called a heat map. Either way, the rating follows the organization's own scale, which the report should state.

<Picture name="data-center" />

Likelihood depends on the facts around the weakness, including other controls. A weakness on a system that anyone on the internet can reach is more likely to be exploited than the same weakness on an isolated internal system, and a compensating control, such as monitoring that would catch misuse quickly, lowers likelihood too. Impact depends on what is at stake: the data, systems, and processes the weakness exposes. Because a rating measures risk, the same condition can carry different ratings in different places.

**Example:** **Bear Co.** scores likelihood and impact from 1 to 5 and rates a product of 1 to 4 as low, 5 to 9 as medium, 10 to 16 as high, and 20 to 25 as critical. Default passwords on a payroll server that can be reached from the internet score 4 for likelihood and 5 for impact, a product of 20: critical. The same default passwords on an isolated lab server holding test data score 2 and 2, a product of 4: low.

```drawing
# Likelihood vs. impact risk matrix: same weakness, two very different ratings
text: A 5-by-5 risk rating grid for Bear Co. multiplying likelihood (1 to 5 across the horizontal axis) by impact (1 to 5 up the vertical axis). Products of 1 to 4 are Low, 5 to 9 are Medium, 10 to 16 are High, and 20 to 25 are Critical (shaded green). Two findings with the same weakness (default passwords) plot in opposite corners: an isolated lab server with test data scores 2 times 2 equals 4 (Low), whereas an internet-facing payroll server scores 4 times 5 equals 20 (Critical).
svg h=596
<text x="16" y="256" font-weight="500">Impact</text>
<text class="ax sm" x="194" y="84" text-anchor="end">5</text>
<text class="ax sm" x="194" y="176" text-anchor="end">4</text>
<text class="ax sm" x="194" y="268" text-anchor="end">3</text>
<text class="ax sm" x="194" y="360" text-anchor="end">2</text>
<text class="ax sm" x="194" y="452" text-anchor="end">1</text>
<rect x="216" y="24" width="166" height="92" fill="var(--track)" stroke="var(--line)" stroke-width="2" />
<text class="ax sm" x="299" y="82" text-anchor="middle">5</text>
<rect x="382" y="24" width="166" height="92" fill="var(--building)" stroke="var(--line)" stroke-width="2" />
<text class="sm" x="465" y="82" text-anchor="middle">10</text>
<rect x="548" y="24" width="166" height="92" fill="var(--building)" stroke="var(--line)" stroke-width="2" />
<text class="sm" x="631" y="82" text-anchor="middle">15</text>
<rect x="714" y="24" width="166" height="92" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="797" y="82" text-anchor="middle" font-weight="600" fill="var(--on-tint)">20</text>
<rect x="880" y="24" width="166" height="92" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text class="sm" x="963" y="82" text-anchor="middle" fill="var(--on-tint)">25</text>
<rect x="216" y="116" width="166" height="92" fill="var(--page)" stroke="var(--line)" stroke-width="2" />
<text class="ax sm" x="299" y="174" text-anchor="middle">4</text>
<rect x="382" y="116" width="166" height="92" fill="var(--track)" stroke="var(--line)" stroke-width="2" />
<text class="ax sm" x="465" y="174" text-anchor="middle">8</text>
<rect x="548" y="116" width="166" height="92" fill="var(--building)" stroke="var(--line)" stroke-width="2" />
<text class="sm" x="631" y="174" text-anchor="middle">12</text>
<rect x="714" y="116" width="166" height="92" fill="var(--building)" stroke="var(--line)" stroke-width="2" />
<text class="sm" x="797" y="174" text-anchor="middle">16</text>
<rect x="880" y="116" width="166" height="92" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text class="sm" x="963" y="174" text-anchor="middle" fill="var(--on-tint)">20</text>
<rect x="216" y="208" width="166" height="92" fill="var(--page)" stroke="var(--line)" stroke-width="2" />
<text class="ax sm" x="299" y="266" text-anchor="middle">3</text>
<rect x="382" y="208" width="166" height="92" fill="var(--track)" stroke="var(--line)" stroke-width="2" />
<text class="ax sm" x="465" y="266" text-anchor="middle">6</text>
<rect x="548" y="208" width="166" height="92" fill="var(--track)" stroke="var(--line)" stroke-width="2" />
<text class="ax sm" x="631" y="266" text-anchor="middle">9</text>
<rect x="714" y="208" width="166" height="92" fill="var(--building)" stroke="var(--line)" stroke-width="2" />
<text class="sm" x="797" y="266" text-anchor="middle">12</text>
<rect x="880" y="208" width="166" height="92" fill="var(--building)" stroke="var(--line)" stroke-width="2" />
<text class="sm" x="963" y="266" text-anchor="middle">15</text>
<rect x="216" y="300" width="166" height="92" fill="var(--page)" stroke="var(--line)" stroke-width="2" />
<text class="ax sm" x="299" y="358" text-anchor="middle">2</text>
<rect x="382" y="300" width="166" height="92" fill="var(--page)" stroke="var(--text)" stroke-width="4" />
<text x="465" y="358" text-anchor="middle" font-weight="600">4</text>
<rect x="548" y="300" width="166" height="92" fill="var(--track)" stroke="var(--line)" stroke-width="2" />
<text class="ax sm" x="631" y="358" text-anchor="middle">6</text>
<rect x="714" y="300" width="166" height="92" fill="var(--track)" stroke="var(--line)" stroke-width="2" />
<text class="ax sm" x="797" y="358" text-anchor="middle">8</text>
<rect x="880" y="300" width="166" height="92" fill="var(--building)" stroke="var(--line)" stroke-width="2" />
<text class="sm" x="963" y="358" text-anchor="middle">10</text>
<rect x="216" y="392" width="166" height="92" fill="var(--page)" stroke="var(--line)" stroke-width="2" />
<text class="ax sm" x="299" y="450" text-anchor="middle">1</text>
<rect x="382" y="392" width="166" height="92" fill="var(--page)" stroke="var(--line)" stroke-width="2" />
<text class="ax sm" x="465" y="450" text-anchor="middle">2</text>
<rect x="548" y="392" width="166" height="92" fill="var(--page)" stroke="var(--line)" stroke-width="2" />
<text class="ax sm" x="631" y="450" text-anchor="middle">3</text>
<rect x="714" y="392" width="166" height="92" fill="var(--page)" stroke="var(--line)" stroke-width="2" />
<text class="ax sm" x="797" y="450" text-anchor="middle">4</text>
<rect x="880" y="392" width="166" height="92" fill="var(--track)" stroke="var(--line)" stroke-width="2" />
<text class="ax sm" x="963" y="450" text-anchor="middle">5</text>
<text class="ax sm" x="299" y="532" text-anchor="middle">1</text>
<text class="ax sm" x="465" y="532" text-anchor="middle">2</text>
<text class="ax sm" x="631" y="532" text-anchor="middle">3</text>
<text class="ax sm" x="797" y="532" text-anchor="middle">4</text>
<text class="ax sm" x="963" y="532" text-anchor="middle">5</text>
<text x="631" y="580" text-anchor="middle" font-weight="500">Likelihood</text>
<rect x="1098" y="24" width="578" height="218" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="1126" y="70" font-weight="500">Bear Co.'s rating bands</text>
<rect x="1126" y="96" width="32" height="24" rx="4" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text class="sm" x="1174" y="120" font-weight="500">20-25: Critical</text>
<rect x="1126" y="140" width="32" height="24" rx="4" fill="var(--building)" stroke="var(--line)" stroke-width="2" />
<text class="sm" x="1174" y="164">10-16: High</text>
<rect x="1126" y="184" width="32" height="24" rx="4" fill="var(--track)" stroke="var(--line)" stroke-width="2" />
<text class="ax sm" x="1174" y="208">5-9: Medium  |  1-4: Low (white)</text>
<rect x="1098" y="266" width="578" height="218" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="1126" y="314" font-weight="500">Default passwords compared</text>
<text class="sm" x="1126" y="366" font-weight="500" fill="var(--on-tint)">Payroll (internet): 4 × 5 = 20</text>
<text class="ax sm" x="1126" y="404">Critical: exposed + sensitive data</text>
<text class="sm" x="1126" y="454" font-weight="500">Lab (isolated): 2 × 2 = 4 (Low)</text>
[phone]
svg h=860 w=760
<text class="ax sm" x="4" y="218" font-weight="500">Imp</text>
<text class="ax sm" x="96" y="64" text-anchor="end">5</text>
<text class="ax sm" x="96" y="144" text-anchor="end">4</text>
<text class="ax sm" x="96" y="224" text-anchor="end">3</text>
<text class="ax sm" x="96" y="304" text-anchor="end">2</text>
<text class="ax sm" x="96" y="384" text-anchor="end">1</text>
<rect x="116" y="12" width="126" height="80" fill="var(--track)" stroke="var(--line)" stroke-width="2" /><text class="ax sm" x="179" y="64" text-anchor="middle">5</text>
<rect x="242" y="12" width="126" height="80" fill="var(--building)" stroke="var(--line)" stroke-width="2" /><text class="sm" x="305" y="64" text-anchor="middle">10</text>
<rect x="368" y="12" width="126" height="80" fill="var(--building)" stroke="var(--line)" stroke-width="2" /><text class="sm" x="431" y="64" text-anchor="middle">15</text>
<rect x="494" y="12" width="126" height="80" fill="var(--tint)" stroke="var(--green)" stroke-width="4" /><text class="sm" x="557" y="64" text-anchor="middle" font-weight="600" fill="var(--on-tint)">20</text>
<rect x="620" y="12" width="126" height="80" fill="var(--tint)" stroke="var(--green)" stroke-width="3" /><text class="sm" x="683" y="64" text-anchor="middle" fill="var(--on-tint)">25</text>
<rect x="116" y="92" width="126" height="80" fill="var(--page)" stroke="var(--line)" stroke-width="2" /><text class="ax sm" x="179" y="144" text-anchor="middle">4</text>
<rect x="242" y="92" width="126" height="80" fill="var(--track)" stroke="var(--line)" stroke-width="2" /><text class="ax sm" x="305" y="144" text-anchor="middle">8</text>
<rect x="368" y="92" width="126" height="80" fill="var(--building)" stroke="var(--line)" stroke-width="2" /><text class="sm" x="431" y="144" text-anchor="middle">12</text>
<rect x="494" y="92" width="126" height="80" fill="var(--building)" stroke="var(--line)" stroke-width="2" /><text class="sm" x="557" y="144" text-anchor="middle">16</text>
<rect x="620" y="92" width="126" height="80" fill="var(--tint)" stroke="var(--green)" stroke-width="3" /><text class="sm" x="683" y="144" text-anchor="middle" fill="var(--on-tint)">20</text>
<rect x="116" y="172" width="126" height="80" fill="var(--page)" stroke="var(--line)" stroke-width="2" /><text class="ax sm" x="179" y="224" text-anchor="middle">3</text>
<rect x="242" y="172" width="126" height="80" fill="var(--track)" stroke="var(--line)" stroke-width="2" /><text class="ax sm" x="305" y="224" text-anchor="middle">6</text>
<rect x="368" y="172" width="126" height="80" fill="var(--track)" stroke="var(--line)" stroke-width="2" /><text class="ax sm" x="431" y="224" text-anchor="middle">9</text>
<rect x="494" y="172" width="126" height="80" fill="var(--building)" stroke="var(--line)" stroke-width="2" /><text class="sm" x="557" y="224" text-anchor="middle">12</text>
<rect x="620" y="172" width="126" height="80" fill="var(--building)" stroke="var(--line)" stroke-width="2" /><text class="sm" x="683" y="224" text-anchor="middle">15</text>
<rect x="116" y="252" width="126" height="80" fill="var(--page)" stroke="var(--line)" stroke-width="2" /><text class="ax sm" x="179" y="304" text-anchor="middle">2</text>
<rect x="242" y="252" width="126" height="80" fill="var(--page)" stroke="var(--text)" stroke-width="4" /><text class="sm" x="305" y="304" text-anchor="middle" font-weight="600">4</text>
<rect x="368" y="252" width="126" height="80" fill="var(--track)" stroke="var(--line)" stroke-width="2" /><text class="ax sm" x="431" y="304" text-anchor="middle">6</text>
<rect x="494" y="252" width="126" height="80" fill="var(--track)" stroke="var(--line)" stroke-width="2" /><text class="ax sm" x="557" y="304" text-anchor="middle">8</text>
<rect x="620" y="252" width="126" height="80" fill="var(--building)" stroke="var(--line)" stroke-width="2" /><text class="sm" x="683" y="304" text-anchor="middle">10</text>
<rect x="116" y="332" width="126" height="80" fill="var(--page)" stroke="var(--line)" stroke-width="2" /><text class="ax sm" x="179" y="384" text-anchor="middle">1</text>
<rect x="242" y="332" width="126" height="80" fill="var(--page)" stroke="var(--line)" stroke-width="2" /><text class="ax sm" x="305" y="384" text-anchor="middle">2</text>
<rect x="368" y="332" width="126" height="80" fill="var(--page)" stroke="var(--line)" stroke-width="2" /><text class="ax sm" x="431" y="384" text-anchor="middle">3</text>
<rect x="494" y="332" width="126" height="80" fill="var(--page)" stroke="var(--line)" stroke-width="2" /><text class="ax sm" x="557" y="384" text-anchor="middle">4</text>
<rect x="620" y="332" width="126" height="80" fill="var(--track)" stroke="var(--line)" stroke-width="2" /><text class="ax sm" x="683" y="384" text-anchor="middle">5</text>
<text class="ax sm" x="179" y="456" text-anchor="middle">1</text>
<text class="ax sm" x="305" y="456" text-anchor="middle">2</text>
<text class="ax sm" x="431" y="456" text-anchor="middle">3</text>
<text class="ax sm" x="557" y="456" text-anchor="middle">4</text>
<text class="ax sm" x="683" y="456" text-anchor="middle">5</text>
<text class="sm" x="431" y="500" text-anchor="middle" font-weight="500">Likelihood (1 to 5)</text>
<rect x="4" y="530" width="752" height="122" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text class="sm" x="28" y="578" font-weight="500">Bands: 1-4 Low  |  5-9 Medium</text>
<text class="sm" x="28" y="624" font-weight="500">10-16 High  |  20-25 Critical (green)</text>
<rect x="4" y="672" width="752" height="178" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text class="sm" x="28" y="720" font-weight="500">Payroll server (internet): 4 × 5 = 20</text>
<text class="sm" x="28" y="762" fill="var(--on-tint)">Critical rating</text>
<text class="sm" x="28" y="818" font-weight="500">Lab server (isolated): 2 × 2 = 4 (Low)</text>
```

<MultipleChoice id="MCQ-ISC-00514">

Grizzly Inc. rates a finding by multiplying its likelihood and impact, each scored from 1 to 5: 1 to 4 is low, 5 to 9 medium, 10 to 16 high, and 20 to 25 critical. For a file server that cannot be reached from the internet and has gone a year without security patches, a CPA scores likelihood at 3 and impact at 4. What rating should the finding carry?

- Low
  > This averages the two scores, 3.5, and maps the average to the bands. Grizzly's scale multiplies the scores.
- Medium
  > This adds the scores, 3 + 4 = 7. Grizzly's scale multiplies them.
- [o] High
  > The product of likelihood and impact is 3 × 4 = 12, which falls in Grizzly's 10-to-16 band for high.
- Critical
  > A year without patches can sound like a key control wholly missing, but the report applies Grizzly's own scale, and a product of 12 is not in the critical band.

A risk rating combines likelihood and impact on the organization's own scale. Grizzly multiplies the two scores: 3 × 4 = 12, which is high. The likelihood score already reflects the fact that the server cannot be reached from the internet; the same unpatched server open to the internet would score higher for likelihood and could rate critical.

</MultipleChoice>

### Following Up on Findings {/* #following-up-on-findings */}

<Picture name="staff-class" />

A finding stays open until there is evidence that it has been fixed. Management's statement that the problem is solved, or a ticket marked closed, is where follow-up starts, not where it ends. Whoever tracks findings, often internal audit or the security team, obtains evidence that the fix works before closing the item, usually by retesting: rescanning a system, inspecting a changed configuration, or testing instances of a control.

The retest looks at what happened after the fix, and at enough instances to show the fixed control operating. Correcting the four former employees' accounts found in the original test shows only that those accounts are gone. Testing departures that occurred after a new workflow from HR to IT went live shows whether the cause has been fixed. A control that operates quarterly cannot be retested until at least one quarter has passed under the new process.

When a retest fails, the finding stays open, with a note that the earlier fix did not work. A finding that turns up again in a later assessment is usually reported as a repeat finding and escalated, because it suggests that management's earlier response did not address the cause.

**Example:** **Kingfisher Industries** reports that it fixed a finding about unapproved firewall changes by routing every change through an approval workflow on July 1. Its internal auditors select 15 changes made after July 1, find an approval recorded before each, and close the finding.

<MultipleChoice id="MCQ-ISC-00515">

A CPA found that 12 of Panda Industries' 40 servers lacked critical security patches because administrators installed patches by hand when they had time. Management patched the 12 servers in August and, in September, deployed a tool that patches every server automatically. In a December follow-up, which evidence would best support closing the finding?

- [o] Scans showing patches released since September applied to all 40
  > Retesting what happened after the fix shows whether the cause, patching that depended on administrators' time, has been fixed. Later patches applied on time across every server are that evidence.
- Confirmation that the 12 servers now have the missing patches
  > Patching the 12 servers corrects the condition the report found. It does not show that patches released since September have been applied without anyone's effort.
- Management's written statement that the new tool is working
  > Management's statement is where follow-up starts. Closing a finding takes evidence that the fix works.
- The tool vendor's documentation of its automatic patching features
  > Documentation shows what the tool can do, not that Panda set it up to cover every server or that it has actually applied patches.

A finding is closed on evidence, not on management's word. The finding's cause was manual patching, so the evidence that matters is how patching has worked since the automated tool went live: scans of all 40 servers showing that patches released after September were applied within the policy's deadlines. Fixing the 12 servers cleared the original condition only, and the vendor's documentation and management's statement show intent, not operation.

</MultipleChoice>

---

## Walkthroughs of IT Security Procedures {/* #walkthroughs-of-it-security-procedures */}

<Picture name="search" />

A **walkthrough** follows a procedure from start to finish to see how the entity actually performs it, then compares what was observed with what the documented policy requires. The steps are:

1. **Select the procedure** to evaluate, such as terminating a user's access.
2. **Read the documentation**: the written policy, procedure, or standard.
3. **Observe or trace** the procedure being performed, or inspect evidence that it was performed for a specific instance.
4. **Ask questions** of the people who perform it.
5. **Compare** the observed practice with the documented requirement.
6. **Document** any differences.

The blueprint names IT risk management, human resources, and training and education as examples of procedures to walk through. Access reviews and incident response are common choices as well:

| Area | Procedure | What to Look For |
|---|---|---|
| **IT risk management** | Risk assessments and the risk register | Assessments performed as often as required; a register that reflects current threats |
| **Human resources** | Background checks, onboarding, termination | Checks completed before access is granted; access removed on time when people leave |
| **Access reviews** | Periodic review of user access | Managers actually reviewing and acting on the lists, not just signing them |
| **Training and education** | Security awareness training | Training content and frequency matching the policy |
| **Incident response** | Detection, escalation, communication | Team members describing their roles the way the plan does |

A difference between practice and policy can mean that people are not following the procedure, that the policy is out of date, or that training is inadequate. Each possibility leads to a different recommendation, so ask why the difference exists.

**Example:** **Bear Co.**'s policy says no new hire may receive system access until the background check is complete. In a walkthrough, the auditor finds that three recent hires were given ERP access before their checks came back. The observed practice does not match the policy, so the auditor documents a deviation.

:::warning

A walkthrough shows how a procedure works and whether a control has been implemented, and it can reveal design problems. It does not show that a control operated effectively throughout a period. That takes testing a sample of instances across the period.

:::

<MultipleChoice id="MCQ-ISC-00516">

In a SOC 2® Type 2 examination covering January 1 through December 31, Year 1, the service auditor's walkthrough traces one March departure at Kingfisher Industries from HR's notice to the IT ticket. Access was removed the same day, as required. What additional evidence is needed to conclude that the control operated effectively throughout Year 1?

- [o] Tests of a sample of departures from across the year
  > Operating effectiveness over a period requires evidence about instances spread across the period. A sample of departures from January through December supplies it.
- A second walkthrough of the same March departure
  > Tracing the same instance again adds nothing about how the control worked in the other eleven months.
- A written representation from management that the control operated
  > Management's representations support other evidence but cannot replace it. They do not show that the control actually operated.
- Inquiry of the IT staff who remove access for employees who leave
  > Inquiry alone is not enough to conclude on operating effectiveness. It has to be combined with procedures such as inspection of evidence across the period.

A walkthrough confirms the auditor's understanding of a procedure, shows that the control has been implemented, and can reveal design problems. But it covers one instance. To conclude that a control operated effectively throughout a Type 2 period, the auditor tests a sample of instances drawn from across the whole period and evaluates any deviations it finds.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00517">

Bear Co.'s change management policy, last updated four years ago, requires a change advisory board to approve every production change. A CPA's walkthrough finds engineers instead approving one another's changes in the code repository, as the CIO approved in writing two years ago. What does this difference most likely indicate, and what should the CPA recommend, respectively?

- Staff are not following the procedure; require board approval again
  > Skipping a procedure that is still required would point to enforcement. Here management approved the new process, so the engineers are following the current one.
- [o] The policy is out of date; update it to the approved process
  > The CIO approved the switch to peer approval two years ago, but no one updated the written policy. The practice is authorized; the document is stale.
- Training is inadequate; retrain the engineers on the written policy
  > Retraining would teach the engineers a process that management has replaced. Inadequate training fits people who do not know a requirement that still applies.
- The difference is immaterial; document nothing about it
  > A walkthrough documents every difference between practice and policy. An out-of-date policy misleads anyone who relies on it, so the difference is worth reporting.

A difference between practice and policy has three usual explanations: people are not following the procedure, the policy is out of date, or training is inadequate. Each leads to a different recommendation, so the CPA asks why the difference exists. Here management authorized the new process in writing and the engineers follow it, so the written policy is what is wrong. The CPA documents the difference and recommends updating the policy to describe approval in the repository, and can then evaluate whether that process is adequate in its own right.

</MultipleChoice>

### Walking Through IT Risk Management {/* #walking-through-it-risk-management */}

<Picture name="cicd-release-gate" />

An IT risk management policy usually requires four things: a risk assessment on a set schedule (often annually) and also whenever a significant change occurs, such as a new system, a major new vendor, or an acquisition; a rating of each risk for likelihood and impact; an owner and a response for each risk (mitigate, transfer, avoid, or accept), with acceptance of the most serious risks approved at a stated level of management; and a risk register kept current and reported to management or the board.

A walkthrough of this process starts from something that should have set it in motion. The CPA picks a recent significant change and traces it: was it assessed, rated, given an owner and a response, approved at the right level, and recorded in the register? An annual assessment completed on schedule can still miss the point if a major system that went live since then never reached the register. The same approach works for the other areas the blueprint names: trace one new hire from offer to first system access for human resources, and one person's training record against the policy's deadline for training and education.

<MultipleChoice id="MCQ-ISC-00518">

Bear Co.'s IT risk management policy requires an annual risk assessment, a separate assessment before any new system that processes customer data goes live, and the CIO's approval to accept any risk rated high. In a walkthrough of the process, which of the following observations should a CPA document as a difference between practice and policy?

- The annual risk assessment was completed in January, as scheduled
  > The policy requires an annual assessment, and it was done on schedule.
- [o] A new customer portal went live in June without a separate risk assessment
  > The portal processes customer data, so the policy required an assessment before it went live. None was done, so practice differs from policy.
- A risk rated medium was accepted by its system owner without the CIO's approval
  > The policy requires the CIO's approval only for risks rated high. Acceptance of a medium risk by the system owner is consistent with it.
- Each of the three high risks accepted during the year has the CIO's approval
  > The CIO approved every accepted high risk, as the policy requires.

A walkthrough compares what the entity actually does with what its documented policy requires. Here the annual cycle ran on time and acceptances followed the approval rule, but the trigger for a separate assessment, a new system that processes customer data, was missed. The CPA documents the difference and asks why it happened: the project team may not have known the requirement, the policy may be out of date, or no step in the launch process may call for the assessment. Each cause leads to a different recommendation.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00519">

Polar Inc.'s IT risk management policy requires an annual risk assessment and a separate assessment whenever Polar adds a major vendor or acquires a business. A CPA plans a walkthrough to learn whether the process actually responds to significant changes. Polar completed its annual assessment in March and acquired Kodiak Corp. in August. Which of the following procedures best serves that purpose?

- Inspect the March annual assessment for the CIO's sign-off
  > The annual assessment shows that the scheduled cycle ran. It was finished before the acquisition, so it says nothing about how the process responds to change.
- Ask the CIO how the policy's triggers for reassessment work
  > Inquiry describes how the process is supposed to work but does not show that it operated for an actual change.
- [o] Trace the acquisition through assessment to the register
  > A walkthrough of risk management starts from an event that should have set the process in motion. Tracing the acquisition shows whether it was assessed, rated, given owners and responses, approved, and recorded in the risk register.
- Read the policy to confirm it names acquisitions as a trigger
  > The policy shows what should happen. A walkthrough compares that with what actually happened for a specific instance.

To walk through IT risk management, the CPA picks a recent significant change and traces it: was it assessed, rated for likelihood and impact, given an owner and a response, approved at the right level, and recorded in the register? An annual assessment completed on schedule can still miss the point if a major change since then never reached the register. The Kodiak acquisition is exactly the kind of event the policy says should start a new assessment, so it is the instance to trace.

</MultipleChoice>

### Choosing Where to Start a Trace {/* #choosing-where-to-start-a-trace */}

<Picture name="cloud-desk" />

Where a trace starts decides what it can find. A procedure has a beginning, the event that should set it off, and an end, the record it should produce, and the CPA can follow an instance in either direction.

To learn whether every event that should set off the procedure did, start from an independent record of those events and follow each one forward. To test whether people who leave lose their access, start from HR's list of departures and look for each person's account in the system. Starting from IT's tickets for removed access would show only removals that happened: a departure that never reached IT has no ticket, so it can never be selected.

To learn whether everything in the system is supported, start from the system and work back. To find access that should not exist, start from the system's list of active accounts and match each to a current employee or contractor with an approved request. This finds what the forward direction cannot: accounts set up outside the normal process, accounts for contractors HR never knew about, and test or vendor accounts that no one owns.

**Example:** A CPA walking through **Grizzly Inc.**'s access procedures selects a departure from HR's list and finds the account disabled the next day, as policy requires. She then selects five accounts from the general ledger system's list of active users and finds one belonging to a consultant whose engagement ended four months ago. The consultant was never in the HR system, so no departure notice was ever sent.

```drawing
# Where a trace starts decides which access gap it can find
text: Two opposite tracing paths between independent records (HR departure lists and approved access requests) on the left and the system's active user accounts on the right. Tracing forward from HR departures to the system catches departed employees whose accounts were not removed on time, including departures IT never received a ticket for. Tracing backward from active system accounts to HR and approved requests catches unauthorized, orphan, and unlisted consultant accounts that no HR record ever mentioned.
svg h=480
<rect x="4" y="12" width="424" height="456" rx="14" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<icon name="clipboard-check" x="216" y="54" size="60" />
<text x="216" y="164" text-anchor="middle" font-weight="500">Independent records</text>
<text class="ax sm" x="216" y="230" text-anchor="middle">HR departure list</text>
<text class="ax sm" x="216" y="286" text-anchor="middle">Approved access</text>
<text class="ax sm" x="216" y="328" text-anchor="middle">requests</text>
<text class="ax sm" x="216" y="394" text-anchor="middle">Procurement roster</text>
<rect x="1252" y="12" width="424" height="456" rx="14" fill="var(--building)" stroke="var(--line)" stroke-width="3" />
<icon name="users" x="1464" y="54" size="60" />
<text x="1464" y="164" text-anchor="middle" font-weight="500">System active users</text>
<text class="ax sm" x="1464" y="230" text-anchor="middle">ERP and GL user list</text>
<text class="ax sm" x="1464" y="286" text-anchor="middle">Active VPN and</text>
<text class="ax sm" x="1464" y="328" text-anchor="middle">cloud accounts</text>
<text class="ax sm" x="1464" y="394" text-anchor="middle">Service accounts</text>
<arrow x="456" y="42" width="768" height="82" class="green" text="Trace forward: HR to system" />
<text class="sm" x="840" y="168" text-anchor="middle" font-weight="500">Catches unremoved departures</text>
<text class="ax sm" x="840" y="208" text-anchor="middle">Even when IT never got a ticket</text>
<arrow x="456" y="264" width="768" height="82" class="gray" way="back" text="Trace backward: system to HR" />
<text class="sm" x="840" y="390" text-anchor="middle" font-weight="500">Catches orphan and consultant accounts</text>
<text class="ax sm" x="840" y="430" text-anchor="middle">Accounts created outside HR or unowned</text>
[phone]
svg h=680 w=760
<rect x="4" y="8" width="752" height="316" rx="14" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="28" y="60" font-weight="500">Trace forward: HR list to system</text>
<arrow x="28" y="88" width="704" height="72" class="green" text="Start from HR departures" />
<text class="sm" x="28" y="212" font-weight="500">Tests completeness of removal</text>
<text class="sm" x="28" y="256" fill="var(--on-tint)">Catches departed employees whose access</text>
<text class="sm" x="28" y="294" fill="var(--on-tint)">stayed open when IT never got a ticket</text>
<rect x="4" y="352" width="752" height="316" rx="14" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="404" font-weight="500">Trace backward: system to HR</text>
<arrow x="28" y="432" width="704" height="72" class="gray" way="back" text="Start from active system accounts" />
<text class="sm" x="28" y="556" font-weight="500">Tests validity of active accounts</text>
<text class="ax sm" x="28" y="600">Catches orphan accounts and former</text>
<text class="ax sm" x="28" y="638">consultants never entered in HR</text>
```

<MultipleChoice id="MCQ-ISC-00520">

Bear Co.'s policy requires IT to disable a departing employee's access within one business day after the employee's last day. A CPA wants to select instances that will show whether the procedure catches every departure, including any that IT never heard about. Which of the following populations should the CPA select from?

- IT's tickets for access removed during the year
  > Tickets exist only for removals IT was asked to make. A departure that never reached IT has no ticket, so it could never be selected.
- [o] HR's list of employees who left during the year
  > Starting from an independent record of departures and following each forward to the system shows whether every departure led to removal on time, including any IT never heard about.
- The system's list of currently active user accounts
  > Matching active accounts to current staff finds departed employees whose access is still open today, but it cannot show whether access already removed was removed within one business day.
- The access policy and IT's written procedures
  > The documents state what should happen. A trace follows actual instances to see what did happen.

To test whether a procedure responds to every event that should set it off, the CPA starts from an independent record of those events and follows each forward. HR's list of departures is that record, so it reveals departures that IT never processed as well as removals that came late. IT's own tickets can show only the removals IT was asked to make.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00521">

A CPA walking through Polar Inc.'s access procedures wants to learn whether its accounting system has accounts that no current, authorized person owns, such as accounts for consultants who were never entered in the HR system. Which of the following procedures is best suited to finding them?

- [o] Select active accounts and match each to a current person with an approved request
  > Starting from the system and working back finds accounts with no current owner or no approval, including those created outside the normal process.
- Select departures from HR's list and check that each person's account was disabled
  > This follows HR's records forward, so it can reach only people HR knows about. A consultant who was never in the HR system could never be selected.
- Select approved access requests and check that each account was set up as approved
  > This confirms that approved requests were carried out. An account set up without a request has no request to select.
- Ask the system administrator whether any accounts lack a current owner
  > Inquiry tells the CPA what the administrator believes. It does not examine the accounts themselves.

The direction of a trace decides what it can find. Following independent records forward, such as HR's departures or approved requests, tests whether each recorded event was handled, but it can never reach an account that no record mentions. To find accounts that should not exist, the CPA starts from the system's list of active accounts and works back to a current, authorized person for each.

</MultipleChoice>

---

## Using Vulnerability Scans and Penetration Tests {/* #using-vulnerability-scans-and-penetration-tests */}

<Picture name="firewall-shield-wall" />

The entity's own technical testing is evidence too. As the [Mitigation](./mitigation.md) chapter explains, a **vulnerability scan** is an automated, frequent check for known weaknesses, and a **penetration test** is a periodic attempt by skilled testers to exploit weaknesses the way a real attacker would. Penetration tests are described by how much the testers know at the start:

| Type | What the Testers Know | What It Simulates |
|---|---|---|
| **Black-box** | Nothing beyond what is public | An outside attacker starting from scratch |
| **Gray-box** | Some information, such as a user account or a network diagram | An attacker with a foothold, or an insider with limited access |
| **White-box** | Full information, including system designs and source code | A thorough review of the design and code |

The Trust Services Criteria point to both kinds of testing. A point of focus for CC7.1 has the entity run vulnerability scans periodically and after significant changes and fix what they find on a timely basis, and a point of focus for CC4.1 names penetration testing as one kind of separate evaluation. A CPA usually does not run these tests. Instead, the CPA inspects the scan and test reports and asks four questions. Did the tests cover the systems within the scope of the engagement? Were they performed as often as policy requires? Were the testers qualified and, for penetration tests, independent of the people who run the systems? Were the findings tracked and fixed, or formally accepted as a risk, within the deadlines the policy sets?

**Example:** **Polar Inc.**'s policy requires monthly vulnerability scans and remediation of critical findings within 15 days. The service auditor inspects the scan reports and finds that two monthly scans were skipped during a tool migration and that one critical finding stayed open for 60 days with no documented risk acceptance. Both are operating deviations: the policy is suitably designed, but it did not operate as described.

```drawing
# Vulnerability scan vs. penetration test, and what testers know at the start
text: Top row compares vulnerability scanning (automated, non-intrusive, frequent such as weekly or monthly, lists known weaknesses under CC7.1) with penetration testing (skilled independent testers, intrusive exploitation, periodic such as annually, separate evaluation under CC4.1). Middle row shows the three penetration test knowledge levels: Black-box (public information only, simulating an outsider from scratch), Gray-box (partial information such as a user account or network diagram, simulating an insider or attacker with a foothold), and White-box (full system designs and source code, supporting a thorough review). Bottom bar lists the four questions a CPA asks when evaluating reports: scope, frequency, tester qualifications and independence, and timely remediation or formal risk acceptance.
svg h=594
<rect x="4" y="4" width="816" height="206" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="36" y="56" font-weight="500">Vulnerability scan (CC7.1)</text>
<text class="ax sm" x="36" y="106">Automated, non-intrusive; runs weekly or monthly</text>
<text class="sm" x="36" y="158">Lists known flaws without exploiting them</text>
<rect x="860" y="4" width="816" height="206" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="892" y="56" font-weight="500">Penetration test (CC4.1 separate evaluation)</text>
<text class="sm" x="892" y="106" fill="var(--on-tint)">Skilled independent testers; periodic (often annual)</text>
<text class="sm" x="892" y="158">Exploits weaknesses to prove real attack impact</text>
<text class="ax sm" x="4" y="256" font-weight="500">Penetration test knowledge levels</text>
<rect x="4" y="278" width="540" height="196" rx="12" fill="var(--building)" stroke="var(--line)" stroke-width="3" />
<text x="32" y="330" font-weight="500">Black-box</text>
<text class="ax sm" x="32" y="378">Public information only</text>
<text class="sm" x="32" y="432">Simulates an outside attacker</text>
<rect x="570" y="278" width="540" height="196" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="598" y="330" font-weight="500">Gray-box</text>
<text class="ax sm" x="598" y="378">User account or diagram</text>
<text class="sm" x="598" y="432">Simulates insider or foothold</text>
<rect x="1136" y="278" width="540" height="196" rx="12" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text x="1164" y="330" font-weight="500">White-box</text>
<text class="ax sm" x="1164" y="378">Full designs and source code</text>
<text class="sm" x="1164" y="432">Thorough design / code review</text>
<rect x="4" y="502" width="1672" height="84" rx="10" fill="var(--track)" />
<text class="sm" x="32" y="555"><tspan font-weight="500">CPA checks:</tspan> 1. Scope covered | 2. Frequency met | 3. Qualified, independent testers | 4. Timely fixes</text>
[phone]
svg h=1090 w=760
<rect x="4" y="4" width="752" height="176" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="54" font-weight="500">Vulnerability scan (CC7.1)</text>
<text class="ax sm" x="28" y="102">Automated, non-intrusive, frequent</text>
<text class="sm" x="28" y="148">Lists known flaws without exploiting them</text>
<rect x="4" y="200" width="752" height="176" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="28" y="250" font-weight="500">Penetration test (CC4.1)</text>
<text class="sm" x="28" y="298" fill="var(--on-tint)">Skilled independent testers, periodic</text>
<text class="sm" x="28" y="344">Exploits weaknesses like a real attacker</text>
<text class="ax sm" x="4" y="426" font-weight="500">Penetration test knowledge levels</text>
<rect x="4" y="446" width="752" height="130" rx="10" fill="var(--building)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="494" font-weight="500">Black-box: public info only</text>
<text class="ax sm" x="28" y="542">Simulates an outsider starting from scratch</text>
<rect x="4" y="594" width="752" height="130" rx="10" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="642" font-weight="500">Gray-box: partial info (account, diagram)</text>
<text class="ax sm" x="28" y="690">Simulates an insider or attacker foothold</text>
<rect x="4" y="742" width="752" height="130" rx="10" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="790" font-weight="500">White-box: full designs and source code</text>
<text class="ax sm" x="28" y="838">Thorough review of architecture and code</text>
<rect x="4" y="896" width="752" height="186" rx="10" fill="var(--track)" />
<text class="sm" x="28" y="944" font-weight="500">Four CPA report checks:</text>
<text class="ax sm" x="28" y="990">1. In-scope systems  2. Policy frequency</text>
<text class="ax sm" x="28" y="1036">3. Independent testers  4. Timely fixes</text>
```

<MultipleChoice id="MCQ-ISC-00522">

Polar Inc.'s policy requires an annual penetration test of the systems within the scope of its SOC 2® examination, with high-risk findings fixed within 30 days. The service auditor inspects the latest test report. Which of the following facts about the test should most concern the auditor?

- [o] It was performed by the network engineers who administer the systems tested
  > Penetration testers should be independent of the people who run the systems. Engineers testing their own work have a conflict of interest and the same blind spots that let weaknesses in, so the test is weak evidence.
- It was performed by an outside firm that received a network diagram in advance
  > Giving testers some information is a gray-box test, a legitimate approach that simulates an attacker with a foothold. It does not undermine the test.
- It found two high-risk weaknesses, both fixed within the 30 days the policy allows
  > Finding weaknesses is the point of a penetration test. Fixing them within the policy's deadline shows the remediation process working.
- It was performed in November, eleven months after the prior year's test
  > Eleven months after the prior test is within the annual frequency the policy requires.

When a CPA uses an entity's penetration test as evidence, the CPA asks four questions: did the test cover the in-scope systems, was it performed as often as policy requires, were the testers qualified and independent of the people who run the systems, and were the findings tracked and fixed, or formally accepted, on time? Only the use of the systems' own engineers fails one of those questions.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00523">

Panda Industries hires an outside firm to learn whether an employee with ordinary access could reach payroll data without authorization. The testers get a standard user account and a network diagram, but no source code or system designs, and try to exploit any weaknesses they find. Which type of test is this?

- Black-box penetration test
  > In a black-box test, the testers start with nothing beyond public information, simulating an outsider. These testers received an account and a diagram.
- [o] Gray-box penetration test
  > Testers who receive some information, such as a user account or a network diagram, run a gray-box test, which simulates an insider with limited access or an attacker with a foothold.
- Vulnerability scan
  > A vulnerability scan is an automated check that lists known weaknesses without trying to exploit them. These testers are trying to exploit weaknesses as an attacker would.
- White-box penetration test
  > A white-box test gives testers full information, including source code and system designs. Panda withheld both.

Penetration tests are classified by what the testers know at the start. Black-box testers know only what is public, gray-box testers get some information, and white-box testers get everything, including designs and source code. Because Panda wants to know what an employee with ordinary access could do, giving the testers a standard account is the point: the gray-box test simulates exactly that insider.

</MultipleChoice>

### Testing Remediation Deadlines {/* #testing-remediation-deadlines */}

<Picture name="checklist" />

When a policy sets deadlines for fixing scan findings, the CPA tests them from the entity's records. For each finding in the population or sample, the CPA measures the time from the scan that first reported it to the evidence that it was fixed, and compares that with the deadline for the finding's severity.

Three details decide most cases. First, the evidence of a fix is a rescan that no longer reports the finding, not a ticket marked closed; a finding that still appears in scans after its ticket was closed has not been fixed, and the clock keeps running. Second, a finding still open at the end of the period is a deviation if it is already past its deadline, and not one if its deadline has not yet arrived. Third, a finding whose risk was formally accepted under the policy before its deadline is not a deviation, because the policy allows that outcome, but an acceptance signed after the deadline does not cure the late finding.

**Example:** **Kodiak Corp.**'s policy requires critical findings to be fixed within 15 days. Of its four critical findings for the year, one was confirmed fixed by a rescan after 9 days, one after 22 days, one was still open at year-end 30 days after it was first reported, with no risk acceptance, and one was formally accepted by the CIO on day 10. The CPA reports two deviations: the finding fixed in 22 days and the finding still open past its deadline.

```drawing
# Testing Kodiak Corp.'s critical findings against its 15-day remediation SLA
text: Horizontal timeline bars measuring four critical findings from first scan against Kodiak Corp.'s 15-day policy deadline. Finding 1 had a clean rescan in 9 days (compliant). Finding 2 received written CIO risk acceptance on day 10, before the deadline (compliant). Finding 3 had a clean rescan in 22 days (operating deviation). Finding 4 was still open at year-end after 30 days with no acceptance (operating deviation). A note below lists typical severity SLA bands (Critical 7 to 15 days, High 30 days, Medium 90 days, Low scheduled) and stresses that only a clean rescan or timely written acceptance stops the clock.
svg h=606
<text class="ax sm" x="470" y="34">0 days</text>
<text x="890" y="34" text-anchor="middle" font-weight="500">15-day critical SLA</text>
<text class="ax sm" x="1310" y="34" text-anchor="middle">30 days</text>
<path d="M470 54V450" stroke="var(--line)" stroke-width="3" />
<path d="M890 50V456" stroke="var(--text)" stroke-width="4" stroke-dasharray="10 10" stroke-linecap="round" />
<text x="0" y="96" font-weight="500">Finding 1</text>
<text class="ax sm" x="0" y="134">Clean rescan</text>
<bar x="470" y="72" width="252" height="58" class="green" />
<text class="sm" x="742" y="112" font-weight="500">9 d</text>
<text class="sm" x="1390" y="112" fill="var(--green-text)" font-weight="500">Compliant</text>
<text x="0" y="196" font-weight="500">Finding 2</text>
<text class="ax sm" x="0" y="234">CIO risk acceptance</text>
<bar x="470" y="172" width="280" height="58" class="green" />
<text class="sm" x="770" y="212" font-weight="500">10 d</text>
<text class="sm" x="1390" y="212" fill="var(--green-text)" font-weight="500">Compliant</text>
<text x="0" y="296" font-weight="500">Finding 3</text>
<text class="ax sm" x="0" y="334">Clean rescan (late)</text>
<bar x="470" y="272" width="616" height="58" class="dark" />
<text class="sm" x="1106" y="312" font-weight="500">22 d</text>
<text class="sm" x="1390" y="312" fill="var(--red)" font-weight="500">Deviation</text>
<text x="0" y="396" font-weight="500">Finding 4</text>
<text class="ax sm" x="0" y="434">Open at year-end</text>
<bar x="470" y="372" width="840" height="58" class="hatch" />
<text class="sm" x="1330" y="412" font-weight="500">30 d</text>
<text class="sm" x="1428" y="412" fill="var(--red)" font-weight="500">Deviation</text>
<rect x="0" y="482" width="1676" height="116" rx="10" fill="var(--track)" />
<text class="sm" x="28" y="528"><tspan font-weight="500">Typical policy SLAs:</tspan> Critical 7-15 days | High 30 days | Medium 90 days | Low scheduled</text>
<text class="sm" x="28" y="572" font-weight="500">Clock stops only at a clean rescan or timely written risk acceptance (not a closed ticket).</text>
[phone]
svg h=740 w=760
<text x="290" y="32" text-anchor="middle" font-weight="500">15-day SLA</text>
<path d="M20 48V566" stroke="var(--line)" stroke-width="3" />
<path d="M290 44V570" stroke="var(--text)" stroke-width="4" stroke-dasharray="10 10" stroke-linecap="round" />
<text class="sm clear" x="20" y="88" font-weight="500">1. Clean rescan (9 days: compliant)</text>
<bar x="20" y="106" width="162" height="44" class="green" />
<text class="sm clear" x="20" y="210" font-weight="500">2. CIO acceptance (10 days: compliant)</text>
<bar x="20" y="228" width="180" height="44" class="green" />
<text class="sm clear" x="20" y="332" font-weight="500">3. Late rescan (22 days: deviation)</text>
<bar x="20" y="350" width="396" height="44" class="dark" />
<text class="sm clear" x="20" y="454" font-weight="500">4. Open at year-end (30 days: deviation)</text>
<bar x="20" y="472" width="540" height="44" class="hatch" />
<rect x="4" y="596" width="752" height="136" rx="10" fill="var(--track)" />
<text class="sm" x="24" y="644" font-weight="500">Typical SLAs: Crit 7-15d, High 30d, Med 90d</text>
<text class="ax sm" x="24" y="694">Only a clean rescan or timely risk acceptance</text>
<text class="ax sm" x="24" y="724">stops the clock (not a closed ticket alone)</text>
```

<MultipleChoice id="MCQ-ISC-00524">

Polar Inc.'s policy requires critical scan findings to be fixed within 15 days after the scan that first reports them. Polar confirms each fix with a rescan. In Polar's SOC 2® Type 2 examination covering Year 1, the service auditor examines the six critical findings of the year:

| Finding | First reported | What the records show |
|---|---|---|
| 1 | March 3 | Clean rescan on March 14 |
| 2 | May 10 | Clean rescan on May 31 |
| 3 | July 7 | Ticket closed July 15; rescans on July 21 and August 4 still report it; clean rescan on August 18 |
| 4 | August 11 | Ticket closed August 20; rescan on September 1 still reports it; clean rescan on September 15 |
| 5 | November 20 | Still open at December 31 |
| 6 | December 22 | Still open at December 31 |

How many operating deviations should the service auditor report?

- 2
  > This accepts the closed tickets for findings 3 and 4 as evidence of a fix. Rescans kept reporting both findings, so they were fixed only when a rescan came back clean, after 42 and 35 days.
- 3
  > This counts only the findings that were eventually fixed late and leaves out finding 5, which was still open at year-end, 41 days after it was reported.
- [o] 4
  > Findings 2 (21 days), 3 (42 days), 4 (35 days), and 5 (open for 41 days at year-end) all exceeded 15 days. Finding 1 was fixed in 11 days, and finding 6 had been open only 9 days at year-end.
- 5
  > This treats every finding open at year-end as a deviation. Finding 6 had been open only 9 days, so its deadline had not yet arrived.

The service auditor measures each finding from the scan that first reported it to the clean rescan, and compares the result with 15 days. Finding 1 took 11 days and finding 2 took 21. For findings 3 and 4, the closed tickets do not count, because later rescans still reported the vulnerabilities; they were fixed in 42 and 35 days. At year-end, finding 5 had been open 41 days, past its deadline, and finding 6 only 9 days, within it. The deviations are findings 2, 3, 4, and 5.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00525">

Grizzly Inc. requires high-risk scan findings to be fixed within 30 days unless the CISO accepts the risk in writing within that time. A finding first reported on April 1 is still open on May 20, when the CISO signs an acceptance after the SOC 2® service auditor asks about it. How should the auditor treat the finding?

- As no deviation, because the CISO formally accepted the risk
  > A formal acceptance cures an open finding only if it is made within the time the policy allows. This one came 49 days after the finding was reported.
- [o] As a deviation, because the acceptance came after the deadline
  > The policy allowed 30 days to fix the finding or accept the risk. Neither happened by May 1, so the control did not operate as designed, and a later acceptance does not change that.
- As no deviation, because a finding is late only once it is fixed
  > A finding still open past its deadline is a deviation whether or not it is ever fixed. Otherwise the most neglected findings would never count.
- As a design deficiency, because the policy permits risk acceptance
  > Letting management accept a risk in writing is a normal feature of remediation policies, not a flaw in their design.

Grizzly's control is that each high-risk finding is fixed, or its risk formally accepted, within 30 days. The deadline for this finding was May 1. On that date the finding was neither fixed nor accepted, so the control did not operate as designed: an operating deviation. The CISO's acceptance on May 20 decides how the risk is handled from then on, but it does not undo the missed deadline.

</MultipleChoice>

---

## Evaluating Security Controls in a SOC 2® Engagement {/* #evaluating-security-controls-in-a-soc-2-engagement */}

<Picture name="audit" />

In a SOC 2® engagement, the service auditor evaluates whether the service organization's controls achieve its **service commitments and system requirements** related to security, using the **Trust Services Criteria**. The criteria for security are the **common criteria**, numbered CC1 through CC9, which apply in every SOC 2® engagement whatever other categories are included.

| Series | Topic | What It Covers |
|---|---|---|
| **CC1** | Control environment | Integrity and ethics, board oversight, structure and authority, competence, accountability |
| **CC2** | Communication and information | Quality information, internal communication (including how to report problems), external communication |
| **CC3** | Risk assessment | Objectives, risk identification and analysis, fraud risk, assessing changes |
| **CC4** | Monitoring activities | Ongoing and separate evaluations, communicating deficiencies |
| **CC5** | Control activities | Selecting control activities, general controls over technology, policies and procedures |
| **CC6** | Logical and physical access | Access security, granting and removing access, physical access, disposal of data, protection against outside threats, encryption in transit, malware prevention |
| **CC7** | System operations | Detecting vulnerabilities and anomalies, evaluating security events, responding to and recovering from incidents |
| **CC8** | Change management | Authorizing, designing, testing, approving, and implementing changes |
| **CC9** | Risk mitigation | Mitigating business disruption risk, managing vendors and business partners |

CC1 through CC5 restate COSO's 17 internal control principles. CC6 through CC9 are **supplemental criteria** that add security-specific detail; the [Planning and Performing SOC Engagements](../soc-engagements/planning-and-performing-soc-engagements.md) chapter explains this structure.

<MultipleChoice id="MCQ-ISC-00526">

Polar Inc.'s SOC 2® examination addresses only the security category. The service auditor learns that when Polar retires laptops and server drives that held customer data, it puts them in the office's ordinary trash without wiping or destroying them. Under which of the following series of the common criteria should the service auditor evaluate this finding?

- CC2, communication and information
  > CC2 covers the quality of information and how it is communicated inside and outside the entity. Discarding readable drives is not a communication failure.
- CC5, control activities and policies
  > CC5 restates COSO's principles on selecting control activities and setting policies in general. The disposal of data is addressed specifically in the supplemental access criteria.
- [o] CC6, logical and physical access
  > CC6 covers access security, including the disposal of data: protections over physical assets may end only after the data on them can no longer be read or recovered.
- CC7, system operations and incident response
  > CC7 covers detecting vulnerabilities and anomalies and responding to security incidents. Discarding unwiped drives is a failure to protect data at disposal, not a failure to detect.

The common criteria apply in every SOC 2® engagement. CC1 through CC5 restate COSO's 17 principles, and CC6 through CC9 add security-specific detail. CC6 covers logical and physical access, including granting and removing access, physical access, and the disposal of data (CC6.5). Throwing away drives that can still be read leaves customer data open to anyone who searches the trash.

</MultipleChoice>

### Design Deficiencies and Operating Deviations {/* #design-deficiencies-and-operating-deviations */}

<Picture name="keys" />

Each finding against these criteria is either a **design deficiency**, where a needed control is missing or would not meet the criterion even if performed perfectly (a password policy that allows 4-character passwords, or no test environment, so changes reach production untested under CC8.1), or an **operating deviation**, where a suitably designed control was not performed as designed during the period (a quarterly access review skipped during staff turnover, or a monitoring tool left offline for three weeks under CC7.2). [Evaluating SOC 2® Controls](../soc-engagements/evaluating-soc-2-controls.md) explains how to tell them apart, how a deviation is investigated, and how the result reaches the report, and its [security case](../soc-engagements/soc-2-control-cases.md#case-3-security) follows late removals of access under CC6.2 from the sample to a qualified opinion.

<MultipleChoice id="MCQ-ISC-00527">

In Bear Co.'s SOC 2® Type 2 examination covering security, the service auditor reports four findings. Which one is an operating deviation rather than a design deficiency?

- Vulnerability scans cover Bear's servers but not its network devices
  > The scanning procedure leaves part of the population out. Performed perfectly, it would still never scan the network devices, so the design is deficient.
- No control reviews a user's access when the user changes jobs
  > A needed control is missing altogether, so there is nothing to deviate from. A missing control is a design deficiency.
- Bear's password policy, configured as described, allows 4-character passwords
  > The rule itself is too weak. Enforced perfectly, a 4-character minimum would still not protect accounts, so this is a design deficiency.
- [o] The log monitoring tool was switched off for three weeks during an upgrade
  > Log monitoring is a suitably designed control that simply did not operate for three weeks. A control turned off for part of the period is an operating deviation.

Ask whether the control would meet the criterion if it worked perfectly every time. A procedure that covers only part of the population, a missing control, and a rule too weak to do its job all fail that test: they are design deficiencies. A suitably designed control that was skipped, performed late, or switched off for a time is an operating deviation, and the service auditor investigates its cause and evaluates whether the criterion was still met.

</MultipleChoice>

### Matching Findings to the CC6 Criteria {/* #matching-findings-to-the-cc6-criteria */}

The service auditor evaluates each finding against the specific criterion it affects, not just the series, because the conclusion that matters is whether each criterion was met. Most security findings land in the CC6 series, which has eight criteria:

| Criterion | What It Addresses | A Finding It Would Cover |
|---|---|---|
| **CC6.1** | Logical access security software, infrastructure, and architecture | Staff share one account, so the system cannot tell who signed in |
| **CC6.2** | Registering and authorizing users before issuing credentials, and removing credentials when access is no longer authorized | Accounts created without an approved request |
| **CC6.3** | Authorizing, changing, and removing access based on roles and responsibilities, with least privilege and segregation of duties | A transferred employee keeps the access of her old job |
| **CC6.4** | Restricting physical access to facilities and protected information assets | Data center badges that still work for former staff |
| **CC6.5** | Ending protections over physical assets only after the data on them can no longer be read or recovered | Drives thrown away without being wiped |
| **CC6.6** | Protecting against threats from outside the system's boundaries | A firewall rule that lets anyone on the internet reach a database |
| **CC6.7** | Restricting the transmission, movement, and removal of information, and protecting it along the way | Customer files sent over the internet unencrypted, or copied to unencrypted USB drives |
| **CC6.8** | Preventing or detecting unauthorized or malicious software | Laptops without anti-malware software, or users free to install any program |

<Picture name="system-setup" />

Neighboring criteria are easy to confuse. CC6.2 asks whether each user should have credentials at all, while CC6.3 asks what each user's access allows. CC6.1 covers the access architecture inside the system, while CC6.6 covers the boundary with the outside world and CC6.7 covers information on its way out.

<MultipleChoice id="MCQ-ISC-00528">

Bear Co. provides payroll services. In Bear's SOC 2® Type 2 examination covering security, the service auditor learns that Bear's support staff send payroll reports to client companies as unencrypted email attachments over the internet. Bear's firewall, sign-in controls, and anti-malware software all operate as described. Under which of the following criteria should the service auditor evaluate this finding?

- CC6.1
  > CC6.1 covers the logical access architecture that protects information inside the system, such as how users sign in. The weakness here arises when data leaves the system.
- CC6.5
  > CC6.5 covers disposing of physical assets only after their data can no longer be read or recovered. Nothing is being disposed of here.
- CC6.6
  > CC6.6 covers protection against threats from outside the system's boundaries, such as firewall rules. Bear's firewall works; the problem is data sent out unprotected.
- [o] CC6.7
  > CC6.7 covers restricting the transmission, movement, and removal of information and protecting it while it moves, which includes encrypting data sent over the internet.

The service auditor maps each finding to the specific criterion it affects. Payroll reports sent over the internet as unencrypted attachments are information in transmission without protection, which CC6.7 addresses. The facts that Bear's firewall, sign-in controls, and anti-malware software work rule out the neighboring criteria for those controls (CC6.6, CC6.1, and CC6.8).

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| Security awareness training | Evaluate content, frequency, role-specific coverage, tracking, simulations, and metrics |
| Security assessment reports | Write each finding as condition, criteria, cause, effect, and recommendation, with a risk rating; recommend a fix for the cause, not just the condition |
| Walkthroughs | Compare observed practice with documented policy, tracing a recent instance such as a significant change through IT risk management; a walkthrough alone does not prove operating effectiveness |
| Scans and penetration tests | Inspect the entity's reports for scope, frequency, tester qualifications and independence, and timely remediation of findings |
| SOC 2® security | Common criteria CC1-CC9; classify each finding as a design deficiency or an operating deviation (see [Evaluating SOC 2® Controls](../soc-engagements/evaluating-soc-2-controls.md)) |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-ISC-00059 */} **Kingfisher Industries** runs quarterly phishing simulations. For a year, the click rate has stayed at 22%, even though employees who click must complete extra training. Management asks the CPA to evaluate the program. What should the CPA look into, and what might the CPA recommend?

2. {/* #PRB-ISC-00060 */} **Illini Entertainment** is in a SOC 2® Type 2 examination. Its policy says department managers review user access every quarter. Of 25 sampled reviews, 6 were completed 45 days late and 2 have no evidence of being done at all. How should the auditor classify these findings?

3. {/* #PRB-ISC-00061 */} A new IT security manager at **Bear Co.** walks through the employee termination process. Policy requires system access to be removed within 24 hours of termination. HR notifies IT by ordinary email; there is no workflow, no tracking, and no check that access was actually removed. What kind of deficiency is this, and why?

:::tip[Answers]

1. A flat 22% click rate means the program is **not changing behavior**. The CPA should look at whether the content is relevant and current, whether training matches the kinds of phishing being simulated, whether repeat clickers get escalating follow-up, and whether high-risk roles get targeted training. Recommendations could include role-based content, escalation for repeat clickers, varied simulation difficulty, real examples from the entity's own industry, and measuring the reporting rate as well as the click rate.

2. All 8 are **operating deviations**: the control (quarterly manager reviews) is suitably designed, but it did not operate as designed for these instances. The 2 reviews with no evidence are more serious, since there is no sign the control operated at all. The auditor documents the exceptions (8 of 25, or 32%), investigates their cause, and evaluates whether the deviations mean the related criteria, such as CC6.2 and CC6.3 on granting, changing, and removing access, were not met.

3. A **design deficiency**. Even if HR sent every email and IT read every one, the process has no mechanism to make removal happen within 24 hours, no tracking to keep a notice from being overlooked, and no check that access was actually removed. As designed, it cannot reliably meet the requirement, however faithfully people follow it.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00529">

Every Panda Industries employee completes an annual security awareness course written four years ago. Phishing simulations that copy the course's tactics show click rates of about 3%, but 31% of employees click on a simulation of a recent attack, a convincing AI-written message from Panda's CEO. Which program deficiency do these results most likely point to?

- Not all personnel complete the training
  > Every employee completes the course each year, so participation is not the problem.
- [o] Training content is not updated
  > Employees recognize the old tactics the course teaches but not a current one, which is what happens when content is not updated for new tactics such as convincing AI-generated phishing.
- Completion and results are not tracked
  > Panda knows who completed the course and measures the click rate of each simulation, so it tracks both.
- Repeat clickers get no follow-up
  > Nothing suggests the same employees keep failing. A click rate that jumps on one new kind of message points to what the training covers, not to how clickers are followed up.

A program can look healthy on familiar metrics and still miss current threats. Panda's simulations test the same tactics its four-year-old course teaches, so their low click rate shows only that employees learned those tactics. The jump to 31% on a message modeled on a recent attack shows that the content has not kept up. Panda should update the course regularly and base some simulations on current attacks.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00530">

In Grizzly Inc.'s SOC 2® examination covering security, the service auditor evaluates Grizzly's security awareness training program, through which Grizzly explains its security policies to personnel and models the behavior it expects of them. Under which of the following series of the common criteria does the program primarily fall?

- [o] CC2, communication and information
  > A security awareness program is part of how the entity communicates information internally to support internal control, which CC2 covers.
- CC5, control activities and policies
  > CC5 covers selecting control activities and deploying them through policies and procedures. Training tells personnel about those policies, which is a matter of communication.
- CC6, logical and physical access
  > CC6 covers access controls. The training may teach people about passwords and badges, but the program itself is a way of communicating with personnel.
- CC7, system operations and incident response
  > CC7 covers detecting vulnerabilities and anomalies and responding to incidents. Teaching employees to report suspicious email supports detection, but the program is a means of internal communication.

In SOC 2® terms, a security awareness training program is part of how the entity communicates information to support internal control: it improves personnel's security knowledge and awareness and models the behavior expected of them. CC2, communication and information, covers internal communication, including how personnel learn their responsibilities and how to report problems.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00531">

A CPA is drafting a security assessment report on Kodiak Corp.'s access controls. The testing covered the general ledger and treasury systems against Kodiak's access control policy; at management's request, the HR system was not tested. How should the report deal with the HR system?

- Report the untested HR system as a finding rated high
  > A finding reports an issue observed in testing, with its condition, criteria, cause, and effect. The CPA observed nothing about the HR system, so there is no condition to report or rate.
- Leave the HR system out of the report entirely
  > Silence would let readers assume that the work covered every system, or that the HR system has no issues. The exclusion has to be stated.
- Mention it only in a recommendation to test it later
  > Recommendations suggest fixes for issues found. Readers learn what the work covered from the statement of scope, so a note in a recommendation does not define the report's boundaries.
- [o] State in the scope section that it was not tested
  > The scope and objectives section sets out the systems, controls, and criteria evaluated, so it is where readers learn that the HR system was left out.

A security assessment report opens with an executive summary, then sets out its scope and objectives: the systems, controls, and criteria evaluated. Findings, each with a risk rating and a recommendation, follow. Stating in the scope that the HR system was not tested tells readers not to take the absence of HR findings as evidence that its access controls work.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00532">

Illini Entertainment's policy says that no new hire may receive system access until his or her background check is complete. A CPA is walking through the onboarding procedure. Which of the following steps compares the observed practice with the documented requirement?

- Reading HR's onboarding policy and procedures manual
  > Reading the documentation tells the CPA what should happen. It is where a walkthrough starts, not the comparison.
- Asking the HR manager whether checks are finished before access is granted
  > Inquiry tells the CPA what the manager believes happens. It does not show what happened for an actual hire.
- [o] Comparing a recent hire's check date with the date access was granted
  > For a specific hire, the two dates show whether practice matched the policy's requirement that the check come first.
- Inspecting the screening vendor's contract for its promised turnaround times
  > The contract shows how quickly checks should come back. It says nothing about whether access waited for them.

A walkthrough reads the documented requirement, observes or traces the procedure for a specific instance, asks the people who perform it, and then compares the observed practice with the requirement. For a policy that access must wait for the background check, the comparison is between two dates for an actual hire. Any difference is documented, and the CPA asks why it happened.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00533">

In a SOC 2® Type 2 examination, the service auditor walks through Kodiak Corp.'s quarterly user access review, in which managers confirm or remove their departments' users. One manager's review was completed on time, but IT administrator accounts and accounts used by programs belong to no department, so no manager reviews them. How should the auditor classify this gap?

- As an operating deviation, because managers did not review every account
  > An operating deviation is a suitably designed control that was not performed as designed. The managers reviewed what they were given; the procedure never sends them these accounts.
- As no deficiency, because the traced review was completed on time
  > The traced review shows the procedure working for department users. It says nothing about accounts the procedure never reaches.
- [o] As a design deficiency, because some accounts are never reviewed
  > Performed perfectly, the review still never covers administrator and program accounts, among the most powerful in the system. A control that leaves out part of the population is deficient in design.
- As undetermined until a sample of reviews from the period is tested
  > Testing a sample is how the auditor concludes on operating effectiveness. The gap is visible in the design itself; no sample of department reviews would ever include these accounts.

A walkthrough shows how a procedure works and can reveal design problems, even though it cannot show operating effectiveness over a period. Ask whether the control would meet its purpose if performed perfectly every time. Kodiak's review would not, because the accounts with the broadest access appear on no list, so the gap is a design deficiency the auditor evaluates under the access criteria, whatever the sample of department reviews shows.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00534">

Bear Co.'s SOC 2® examination covers its customer payroll portal. As evidence for its controls over outside threats, Bear provides last month's annual penetration test report. Qualified, independent testers, starting with only public information, tested Bear's corporate website and email system but not the portal. What should the service auditor conclude about this evidence?

- [o] Weak evidence for the portal, because the test did not cover it
  > The first question about any test is whether it covered the systems within the engagement's scope. A test of the website and email system says little about the payroll portal.
- Strong evidence, because the testers were qualified and independent
  > Qualified, independent testers matter, but they cannot make a test relevant to a system they never examined.
- Strong evidence, because the test was performed within the past year
  > Meeting the annual frequency matters, but timing cannot make up for a test that left the in-scope system out.
- Weak evidence, because a black-box test simulates only outsiders
  > A black-box test, starting from public information, is a legitimate approach that simulates an outside attacker, which suits controls over outside threats. The problem is what it covered.

When a CPA uses an entity's penetration test as evidence, four questions apply: did the test cover the in-scope systems, was it performed as often as policy requires, were the testers qualified and independent, and were findings fixed or formally accepted on time? Bear's test passes the frequency and tester questions but fails the first, so it provides little evidence about the payroll portal.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00535">

Kingfisher Industries hires an outside firm each year to perform a penetration test of the systems within the scope of its SOC 2® examination, and management reviews the results. Under the Trust Services Criteria, the penetration test is an example of which kind of activity?

- An ongoing evaluation under CC4, monitoring activities
  > Ongoing evaluations are built into normal operations and run continuously. An annual test by an outside firm is periodic.
- [o] A separate evaluation under CC4, monitoring activities
  > A point of focus for CC4.1 names penetration testing as one kind of separate evaluation: a periodic check, apart from day-to-day operations, of whether controls are present and working.
- A risk identification activity under CC3, risk assessment
  > CC3 covers identifying and analyzing risks to objectives. The test's results may inform that work, but the test itself evaluates whether controls work, which is monitoring.
- A control over changes under CC8, change management
  > CC8 covers authorizing, testing, and approving changes to systems. A penetration test evaluates the security of systems as they are, not the changes made to them.

The Trust Services Criteria point to both kinds of technical testing. Vulnerability scans support CC7.1, and a point of focus for CC4.1 names penetration testing as one kind of separate evaluation. CC4, monitoring activities, covers ongoing and separate evaluations of whether controls are present and functioning, and the communication of deficiencies they find.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00536">

In Bear Co.'s SOC 2® examination covering security, the service auditor learns that Bear sends its customers' payroll data to a cloud-based tax filing provider. Bear has never assessed the provider's security controls or obtained its SOC 2® report. Under which of the following series of the common criteria should the service auditor evaluate this finding?

- CC2, communication and information
  > CC2 covers the quality of information and how it is communicated inside and outside the entity. The finding is about the risk a vendor poses, not about communication.
- CC6, logical and physical access
  > CC6 covers access controls over Bear's own system. Assessing the security of a vendor that receives Bear's data is vendor management.
- CC8, change management
  > CC8 covers authorizing, testing, and approving changes to systems. No change to Bear's systems is involved.
- [o] CC9, risk mitigation
  > CC9 covers mitigating the risk of business disruption and managing the risks of vendors and business partners, such as a provider that holds Bear's customers' data.

The common criteria CC6 through CC9 add security-specific detail to COSO's principles. CC9, risk mitigation, covers managing vendors and business partners, so a service organization that sends customer data to a provider it has never assessed has a finding to evaluate under CC9.

</MultipleChoice>
