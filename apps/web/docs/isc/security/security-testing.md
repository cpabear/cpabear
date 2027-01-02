---
uid: isc-security-testing
description: "Security awareness training, vulnerability scans, penetration tests, and SOC 2 security controls. Free ISC chapter with practice questions."
---

# Security Testing

<Picture name="test-the-lock" />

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

<Picture name="security-training-room" />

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

```drawing
id: FIG-ISC-00715
# One finding is a miss, and the other is a gap
text: Two bars. Of the 60 employees sampled, 51 took the required training and 9 missed it, which is an operating deviation. For whether anyone can spot a phishing email, there is no control at all, which is a design deficiency.
stack max=60 Annual training, 60 employees sampled
- gray 51 51 ;; Trained
- green 9 9 missed it ;; Operating deviation
stack max=60 A test of who can spot a phishing email
- (hatch) 60 No such control ;; Design deficiency
```

</MultipleChoice>

### Testing Completion Against the HR Roster {/* #testing-completion-against-the-hr-roster */}

<Picture name="empty-chairs" />

A completion report from the training system can show 98% completion and still overstate how well the program reaches people, because it covers only the people enrolled in the system. A new hire whom HR never enrolled, or a contractor brought in by a department manager, is not late on the report; he or she is not on it at all.

So before relying on a completion rate, the CPA tests the population. The CPA obtains an independent list of everyone the policy requires to be trained, usually HR's roster of active employees plus the list of contractors kept by procurement or vendor management, and compares it name by name with the training system's enrollment. Anyone on the required list who is not enrolled has not completed the training, and anyone enrolled who has left the entity drops out of the count. The completion rate is then the number who completed the training divided by the number required to complete it, not by the number enrolled.

**Example:** **Polar Inc.**'s training system reports that 285 of 300 enrolled people completed this year's course, or 95%. HR's roster shows 310 active employees, and the policy also covers 20 contractors on procurement's list. All 300 enrolled people are current employees. Measured against the 330 people required to be trained, completion is 285 ÷ 330, or about 86%, and 30 people, including every contractor, were never enrolled at all.

```drawing
id: FIG-ISC-00106
# The training report leaves out 30 people
text: Two bars on one scale of 330 people. On Polar Inc.'s training report, 285 of the 300 people enrolled completed the course, or 95%, and 15 did not. The policy covers 330 people, and 30 of them were never enrolled, so 45 did not complete it, and the real completion rate is 285 of 330, or about 86%.
stack max=330 The training report: 285 of 300, or 95%
- gray 285 285 ;; Completed the course
- dark 15 15 ;; Not yet
stack max=330 Everyone the policy covers: 285 of 330, or 86%
- gray 285 285 ;; Completed the course
- green 45 45 ;; Did not, with 30 never enrolled
```

The two gaps need different fixes. The 15 enrolled people who did not finish were asked to take the course and did not, which is an operating deviation from the policy. The 30 who were never enrolled point to a design deficiency. Polar Inc.'s enrollment process copies the names on HR's roster once a year, in the spring, so it misses anyone hired later in the year, and it never reaches contractors, whom procurement hires. A reminder can fix the first problem but not the second. Enrolling each person on the first day, from both HR's and procurement's records, fixes the design.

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

```drawing
id: FIG-ISC-00716
# The training report shows only 19 of the 79
text: A bar. The 79 who did not complete the training: 19 (enrolled, not done), 20 (employees not listed) and 40 (contractors not listed).
stack max=79 The 79 who did not complete the training
- gray 19 19 ;; Enrolled, not done
- green 20 20 ;; Employees not listed
- green 40 40 ;; Contractors not listed
```

</MultipleChoice>

### Testing Whether Training Was Completed on Time {/* #testing-whether-training-was-completed-on-time */}

A status of "Completed" shows that a person finished the course, not that the person finished it by the deadline. When the policy sets one, such as 30 days after the first day of work, the CPA compares two dates for each person: the start date in HR's or procurement's records and the completion date in the training system.

Following one new hire through the process shows how it works and that it is in use. To conclude that it worked throughout the year, the CPA tests a sample drawn from everyone who joined during the year.

**Example:** **Polar Inc.** now enrolls everyone on the first day and requires the course within 30 days. At the end of the year, the CPA selects 25 of the people who joined. Three of them are:

| Person | First Day | Completed | Days |
|---|---|---|---:|
| Number 1 | March 1 | March 12 | 11 |
| Number 2 | June 3 | July 1 | 28 |
| Number 3 | September 6 | October 17 | 41 |

The training system shows all three as completed, but the third finished 11 days late. That is a deviation, even though a completion report alone would show nothing wrong.

### Reading Simulation Results by Group {/* #reading-simulation-results-by-group */}

An overall click rate can fall while one group stays at risk, so the CPA also breaks the results down, by department, by role, and by type of worker.

**Example:** In **Polar Inc.**'s latest phishing simulation, 25 of 330 people clicked, or about 8%, down from 19% in the first quarter. The share who reported the email to IT rose from 12% to 46%. Both trends suggest that the program works. Broken down, though, 16 of the 310 employees clicked, or about 5%, and so did 9 of the 20 contractors, or 45%. The contractors had never been enrolled in the course.

```drawing
id: FIG-ISC-00808
# The average hides one group
text: A table of who clicked in Polar Inc.'s latest phishing simulation. Of 310 employees, 16 clicked, or 5%. Of 20 contractors, who never took the course, 9 clicked, or 45%. Of all 330 people, 25 clicked, or 8%.
table Latest test | People | Clicked | Share
- Employees | 310 | 16 | 5%
- Contractors | 20 | 9 | __45%__
- (total) Everyone | 330 | 25 | 8%
```

The results also show who clicks every time. The same course again may not help those people, so an effective program follows up with them one at a time.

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

The scope also names what was not tested. If the warehouse system was left out and the report does not say so, a reader may assume that it passed.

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

```drawing
id: FIG-ISC-00717
# Each sentence of a finding has its own job
text: A table. What was found?: 4 of 25 kept access over 30 days. What should happen?: Removal within one business day. Why did it happen?: HR does not notify IT. What is the risk?: Customer data could be stolen. What should be done?: Not in the draft yet.
table The question | What this finding says
- What was found? | 4 of 25 kept access over 30 days
- What should happen? | Removal within one business day
- Why did it happen? | HR does not notify IT
- __What is the risk?__ | __Customer data could be stolen__
- What should be done? | Not in the draft yet
[phone]
table Question | This finding
- Found? | 4 of 25 kept access
- Required? | Removal in a day
- Why? | HR does not tell IT
- __The risk?__ | __Data theft__
- The fix? | Not written yet
```

</MultipleChoice>

### Telling the Cause from the Effect {/* #telling-the-cause-from-the-effect */}

The five elements fall in an order in time. The **cause** came before the condition and explains it. The **effect** comes after it and says what could happen next. "Former employees could copy the customer list" is an effect, because it describes a consequence. It does not say why their access was still open.

To find the cause, keep asking why until the answer names something that management can change. "People were careless" is a place to ask once more: what part of the process depended on their being careful?

**Example:** In the security training test at **Polar Inc.**, described [above](#testing-completion-against-the-hr-roster), a contractor never took the course. Why? Nobody enrolled her. Why not? The training system copies its names from HR's roster, and she is not on it. Why not? Procurement hires contractors, and it does not tell HR. That answer is the cause, because the company can change it. The finding then reads:

| Element | Polar Inc.'s Finding |
|---|---|
| **Condition** | 30 of the 330 people the policy covers were never enrolled, including all 20 contractors |
| **Criteria** | Polar Inc.'s policy requires every employee and contractor to take the course every year |
| **Cause** | The training system copies names once a year, from HR alone |
| **Effect** | Someone who never learned to recognize phishing could give away a password |
| **Recommendation** | Open an email account only for a person enrolled in the course; owner: the IT manager |

Compare it with a finding that says only "Some people aren't trained." Management could answer that one by training the 30 people and closing it, and a year later a new group would have been missed.

```drawing
id: FIG-ISC-00809
# The cause comes before, and the effect after
text: Three points on a line, in the order they happen. The cause: nobody tells HR about contractors. The condition, which is what the auditor found: 30 people were never enrolled. The effect, which is what could happen next: someone gives away a password.
svg h=250
<text x="260" y="40" text-anchor="middle" font-weight="500">Cause</text><text x="260" y="180" text-anchor="middle">Nobody tells HR</text><text x="260" y="228" text-anchor="middle">about contractors</text>
<text x="840" y="40" text-anchor="middle" font-weight="500">Condition</text><text x="840" y="180" text-anchor="middle">30 people were</text><text x="840" y="228" text-anchor="middle">never enrolled</text>
<text x="1420" y="40" text-anchor="middle" font-weight="500">Effect</text><text x="1420" y="180" text-anchor="middle">Someone gives</text><text x="1420" y="228" text-anchor="middle">away a password</text>
<trail y="96" stops="260, 840, 1420" />
[phone]
buckets
- Cause
  - Nobody tells HR about contractors
- Condition
  - 30 people were never enrolled
- Effect
  - Someone gives away a password
```

### Writing Recommendations {/* #writing-recommendations */}

<Picture name="broken-pipe" />

A recommendation should fix the **cause** of a finding, not just its condition. Correcting the instances found, such as removing four former employees' access, clears the condition for now, but if the cause is left in place, the same finding turns up at the next test. A useful recommendation names a specific action, suggests who should own it, fits the risk rating, and, where possible, replaces a step that depends on someone remembering with one the system enforces or monitors. In the Polar Inc. example above, "update the signatures" fixes the condition; "assign the task to a role and automate updates with alerts on failure" fixes the cause.

Management decides what to do. Its response to each finding (the action it will take, who owns it, and a target date) is usually recorded beside the finding, and open items are tracked until they are fixed or the risk is formally accepted.

```drawing
id: FIG-ISC-00107
# Fix the cause, or the finding comes back
text: Two ways to answer one finding, that Polar Inc.'s signatures are six months out of date. Updating the signatures fixes only the condition, and since the task still belongs to no one, the same finding turns up at the next test. Assigning the task to a role and automating the updates, with alerts on failure, fixes the cause, and the finding does not come back.
svg h=740
<text class="ax" x="300" y="36" text-anchor="middle">The finding</text><text class="ax" x="840" y="36" text-anchor="middle">The fix</text><text class="ax" x="1380" y="36" text-anchor="middle">The next test</text>
<picture name="unplugged" x="300" y="214" width="140" height="140" /><picture name="cycle" x="840" y="214" width="140" height="140" /><picture name="unplugged" x="1380" y="214" width="140" height="140" />
<trail y="274" stops="300, 840, 1380" />
<text x="300" y="362" text-anchor="middle">Signatures out of date</text><text x="840" y="362" text-anchor="middle">Update them once</text><text x="1380" y="362" text-anchor="middle">Out of date again</text>
<picture name="unplugged" x="300" y="584" width="140" height="140" /><picture name="role-uniforms" x="840" y="584" width="140" height="140" /><picture name="shield" x="1380" y="584" width="140" height="140" />
<trail y="644" stops="300, 840, 1380" />
<text x="300" y="732" text-anchor="middle">Signatures out of date</text><text x="840" y="732" text-anchor="middle">Give the task to a role, with alerts</text><text x="1380" y="732" text-anchor="middle">Up to date</text>
[phone]
buckets
- Fix the condition
  - Update the signatures once
  - Out of date again at the next test
- Fix the cause
  - Give the task to a role, with alerts
  - __Up to date__ at the next test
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

```drawing
id: FIG-ISC-00718
# Close the road that goes around the approval
text: Two routes for a firewall rule change. Now, an engineer changes the firewall directly, and approval depends on remembering to ask. With the recommendation, every change passes through the security manager's approval before it reaches the firewall.
svg h=650
<text x="0" y="36" font-weight="500">Now: approval is up to memory</text>
<picture name="laptop" x="300" y="196" width="140" height="130" /><picture name="firewall" x="1380" y="196" width="140" height="130" />
<trail y="246" stops="300, 1380" />
<text x="300" y="304" text-anchor="middle">An engineer</text><text x="1380" y="304" text-anchor="middle">The firewall</text>
<text x="0" y="386" font-weight="500">Recommended: no approval, no change</text>
<picture name="laptop" x="300" y="546" width="140" height="130" /><picture name="approval-seal" x="840" y="546" width="140" height="130" /><picture name="firewall" x="1380" y="546" width="140" height="130" />
<trail y="596" stops="300, 840, 1380" />
<text x="300" y="646" text-anchor="middle">An engineer</text><text x="840" y="646" text-anchor="middle">The manager approves</text><text x="1380" y="646" text-anchor="middle">The firewall</text>
[phone]
buckets
- Now
  - An engineer changes the firewall
  - Approval is up to memory
- Recommended
  - An engineer asks for a change
  - __The manager approves__
  - The firewall takes the change
```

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

<Picture name="weakness-on-the-street" />

Likelihood depends on the facts around the weakness, including other controls. A weakness on a system that anyone on the internet can reach is more likely to be exploited than the same weakness on an isolated internal system, and a compensating control, such as monitoring that would catch misuse quickly, lowers likelihood too. Impact depends on what is at stake: the data, systems, and processes the weakness exposes. Because a rating measures risk, the same condition can carry different ratings in different places.

**Example:** **Bear Co.** scores likelihood and impact from 1 to 5 and rates a product of 1 to 4 as low, 5 to 9 as medium, 10 to 16 as high, and 20 to 25 as critical. Default passwords on a payroll server that can be reached from the internet score 4 for likelihood and 5 for impact, a product of 20: critical. The same default passwords on an isolated lab server holding test data score 2 and 2, a product of 4: low.

```drawing
id: FIG-ISC-00108
# One weakness, critical here and low there
text: Bear Co.'s grid of 25 ratings, with likelihood from 1 to 5 across and impact from 1 to 5 up. A product of 20 to 25 is critical, 10 to 16 high, 5 to 9 medium, and 1 to 4 low. Default passwords on the payroll server, which can be reached from the internet, score 4 times 5, or 20: critical. The same passwords on an isolated lab server with test data score 2 times 2, or 4: low.
svg h=480
<text class="ax" x="0" y="225">Impact</text>
<rect x="150" y="0" width="132" height="76" fill="var(--building)" /><rect x="290" y="0" width="132" height="76" fill="var(--ahead)" /><rect x="430" y="0" width="132" height="76" fill="var(--ahead)" /><rect x="570" y="0" width="132" height="76" fill="var(--tint)" /><text x="636" y="51" text-anchor="middle" font-weight="500">20</text><rect x="710" y="0" width="132" height="76" fill="var(--tint)" />
<rect x="150" y="84" width="132" height="76" fill="var(--track)" /><rect x="290" y="84" width="132" height="76" fill="var(--building)" /><rect x="430" y="84" width="132" height="76" fill="var(--ahead)" /><rect x="570" y="84" width="132" height="76" fill="var(--ahead)" /><rect x="710" y="84" width="132" height="76" fill="var(--tint)" />
<rect x="150" y="168" width="132" height="76" fill="var(--track)" /><rect x="290" y="168" width="132" height="76" fill="var(--building)" /><rect x="430" y="168" width="132" height="76" fill="var(--building)" /><rect x="570" y="168" width="132" height="76" fill="var(--ahead)" /><rect x="710" y="168" width="132" height="76" fill="var(--ahead)" />
<rect x="150" y="252" width="132" height="76" fill="var(--track)" /><rect x="290" y="252" width="132" height="76" fill="var(--track)" /><text x="356" y="303" text-anchor="middle" font-weight="500">4</text><rect x="430" y="252" width="132" height="76" fill="var(--building)" /><rect x="570" y="252" width="132" height="76" fill="var(--building)" /><rect x="710" y="252" width="132" height="76" fill="var(--ahead)" />
<rect x="150" y="336" width="132" height="76" fill="var(--track)" /><rect x="290" y="336" width="132" height="76" fill="var(--track)" /><rect x="430" y="336" width="132" height="76" fill="var(--track)" /><rect x="570" y="336" width="132" height="76" fill="var(--track)" /><rect x="710" y="336" width="132" height="76" fill="var(--building)" />
<text class="ax" x="496" y="468" text-anchor="middle">Likelihood</text>
<text x="960" y="36" font-weight="500">Payroll server, open to the internet</text><text class="ax" x="960" y="82">Likelihood 4 × impact 5 = 20</text><text x="960" y="130" fill="var(--green-text)">Critical</text>
<text x="960" y="288" font-weight="500">Isolated lab server, with test data</text><text class="ax" x="960" y="334">Likelihood 2 × impact 2 = 4</text><text x="960" y="382">Low</text>
[phone]
svg h=810 w=760
<text class="ax" x="0" y="36">Impact, 1 to 5</text>
<rect x="0" y="60" width="145.6" height="76" fill="var(--building)" /><rect x="153.6" y="60" width="145.6" height="76" fill="var(--ahead)" /><rect x="307.2" y="60" width="145.6" height="76" fill="var(--ahead)" /><rect x="460.8" y="60" width="145.6" height="76" fill="var(--tint)" /><text x="533.6" y="111" text-anchor="middle" font-weight="500">20</text><rect x="614.4" y="60" width="145.6" height="76" fill="var(--tint)" />
<rect x="0" y="144" width="145.6" height="76" fill="var(--track)" /><rect x="153.6" y="144" width="145.6" height="76" fill="var(--building)" /><rect x="307.2" y="144" width="145.6" height="76" fill="var(--ahead)" /><rect x="460.8" y="144" width="145.6" height="76" fill="var(--ahead)" /><rect x="614.4" y="144" width="145.6" height="76" fill="var(--tint)" />
<rect x="0" y="228" width="145.6" height="76" fill="var(--track)" /><rect x="153.6" y="228" width="145.6" height="76" fill="var(--building)" /><rect x="307.2" y="228" width="145.6" height="76" fill="var(--building)" /><rect x="460.8" y="228" width="145.6" height="76" fill="var(--ahead)" /><rect x="614.4" y="228" width="145.6" height="76" fill="var(--ahead)" />
<rect x="0" y="312" width="145.6" height="76" fill="var(--track)" /><rect x="153.6" y="312" width="145.6" height="76" fill="var(--track)" /><text x="226.4" y="363" text-anchor="middle" font-weight="500">4</text><rect x="307.2" y="312" width="145.6" height="76" fill="var(--building)" /><rect x="460.8" y="312" width="145.6" height="76" fill="var(--building)" /><rect x="614.4" y="312" width="145.6" height="76" fill="var(--ahead)" />
<rect x="0" y="396" width="145.6" height="76" fill="var(--track)" /><rect x="153.6" y="396" width="145.6" height="76" fill="var(--track)" /><rect x="307.2" y="396" width="145.6" height="76" fill="var(--track)" /><rect x="460.8" y="396" width="145.6" height="76" fill="var(--track)" /><rect x="614.4" y="396" width="145.6" height="76" fill="var(--building)" />
<text class="ax" x="760" y="526" text-anchor="end">Likelihood, 1 to 5</text>
<text x="0" y="606" font-weight="500">Payroll server, open to the internet</text><text class="ax" x="0" y="654">4 × 5 = 20: critical</text>
<text x="0" y="746" font-weight="500">Isolated lab server, with test data</text><text class="ax" x="0" y="794">2 × 2 = 4: low</text>
```

Another control can move the score. Suppose 9 of Bear Co.'s 20 contractors clicked on the last simulated phishing email, and contractors can open every customer's file. Likelihood 4 times impact 4 is 16: high. If a stolen password is not enough to sign in, because the system also asks for a second factor, likelihood might fall to 2. The files are still just as sensitive, so impact stays at 4, and the product is 8: medium.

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

```drawing
id: FIG-ISC-00719
# A score of 12 falls in the high band
text: Grizzly's scale from 1 to 25. Low runs from 1 to 4, medium from 5 to 9, high from 10 to 16, and critical from 20 to 25. The file server scores 3 times 4, or 12, which is high.
timeline 1..25 pad=40
- 1 1
- 5 5
- 10 10
- 12 ^ w=420 __3 × 4 = 12__
- 20 20
- 25 25
- span gray 1..4 Low
- span gray 5..9 Medium
- span green 10..16 High
- span gray 20..25 Critical
```

</MultipleChoice>

### Following Up on Findings {/* #following-up-on-findings */}

<Picture name="reopened-finding" />

A finding stays open until there is evidence that it has been fixed. Management's statement that the problem is solved, or a ticket marked closed, is where follow-up starts, not where it ends. Whoever tracks findings, often internal audit or the security team, obtains evidence that the fix works before closing the item, usually by retesting: rescanning a system, inspecting a changed configuration, or testing instances of a control.

The retest looks at what happened after the fix, and at enough instances to show the fixed control operating. Correcting the four former employees' accounts found in the original test shows only that those accounts are gone. Testing departures that occurred after a new workflow from HR to IT went live shows whether the cause has been fixed. A control that operates quarterly cannot be retested until at least one quarter has passed under the new process.

When a retest fails, the finding stays open, with a note that the earlier fix did not work. A finding that turns up again in a later assessment is usually reported as a repeat finding and escalated, because it suggests that management's earlier response did not address the cause.

Management may also decide to accept the risk. Someone with the authority to do so signs the decision, and the report or the risk register records it. The finding's rating stays what it was, because accepting a risk does not make it smaller.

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

```drawing
id: FIG-ISC-00720
# Only what came after the tool shows that it works
text: A timeline. August: 12 servers patched by hand. September: The tool goes live. December: Follow-up. A period: New patches on all 40 servers.
timeline 8..12
- 8 w=320 August ;; 12 servers patched by hand
- 9 w=320 September ;; The tool goes live
- 12 w=320 December ;; Follow-up
- span green 9..12 __New patches on all 40 servers__
```

</MultipleChoice>

---

## Walkthroughs of IT Security Procedures {/* #walkthroughs-of-it-security-procedures */}

<Picture name="follow-one-case" />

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

```drawing
id: FIG-ISC-00721
# One day in March cannot speak for the year
text: A timeline. January 1. One March departure: The walkthrough. December 31. A period: Departures sampled from the whole year.
timeline 0..12
- 0 w=300 January 1
- 2.5 w=420 One March departure ;; The walkthrough
- 12 w=300 December 31
- span green 0..12 Departures sampled from the whole year
```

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

```drawing
id: FIG-ISC-00722
# The practice moved on, and the policy stayed behind
text: A timeline. 4 years ago: Policy last updated. 2 years ago: CIO approves the new process. Today: Policy still names the board. A period: The board approves changes. A period: Engineers approve changes.
timeline 0..4
- 0 w=330 4 years ago ;; Policy last updated
- 2 w=360 2 years ago ;; CIO approves the new process
- 4 w=300 Today ;; Policy still names the board
- span gray 0..2 The board approves changes
- span green 2..4 Engineers approve changes
```

</MultipleChoice>

### Walking Through IT Risk Management {/* #walking-through-it-risk-management */}

<Picture name="policy-office" />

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

```drawing
id: FIG-ISC-00723
# The big change came after the annual assessment
text: A timeline. March: Annual assessment. August: Polar buys Kodiak. A period: A new assessment?
timeline 1..12
- 3 w=360 March ;; Annual assessment
- 8 w=360 August ;; Polar buys Kodiak
- span green 8..12 __A new assessment?__
```

</MultipleChoice>

### Choosing Where to Start a Trace {/* #choosing-where-to-start-a-trace */}

<Picture name="leaving" />

Where a trace starts decides what it can find. A procedure has a beginning, the event that should set it off, and an end, the record it should produce, and the CPA can follow an instance in either direction.

To learn whether every event that should set off the procedure did, start from an independent record of those events and follow each one forward. To test whether people who leave lose their access, start from HR's list of departures and look for each person's account in the system. Starting from IT's tickets for removed access would show only removals that happened: a departure that never reached IT has no ticket, so it can never be selected.

To learn whether everything in the system is supported, start from the system and work back. To find access that should not exist, start from the system's list of active accounts and match each to a current employee or contractor with an approved request. This finds what the forward direction cannot: accounts set up outside the normal process, accounts for contractors HR never knew about, and test or vendor accounts that no one owns.

**Example:** A CPA walking through **Grizzly Inc.**'s access procedures selects a departure from HR's list and finds the account disabled the next day, as policy requires. She then selects five accounts from the general ledger system's list of active users and finds one belonging to a consultant whose engagement ended four months ago. The consultant was never in the HR system, so no departure notice was ever sent.

```drawing
id: FIG-ISC-00109
# Where a trace starts decides what it can find
text: Two directions between HR's records and the system's list of active accounts. Tracing forward, from HR's list of departures to the accounts, finds a person who left and still has access. Working back, from the active accounts to HR's records, finds an account that HR never knew about, such as the consultant's at Grizzly Inc.
svg h=536
<arrow x="180" y="0" width="1320" class="green" text="Forward: did everyone who left lose access?" />
<picture name="left-but-still-has-keys" x="290" y="286" width="150" height="150" /><text x="290" y="348" text-anchor="middle" font-weight="500">HR's list</text><text class="ax" x="290" y="394" text-anchor="middle">Who left</text>
<picture name="customer-cards" x="1390" y="286" width="150" height="150" /><text x="1390" y="348" text-anchor="middle" font-weight="500">The system's list</text><text class="ax" x="1390" y="394" text-anchor="middle">Active accounts</text>
<arrow x="180" y="436" width="1320" class="gray" way="back" text="Back: does every account belong to someone HR knows?" />
[phone]
svg h=620
<arrow x="0" y="0" width="760" class="green" text="Forward: who left with access?" />
<picture name="left-but-still-has-keys" x="160" y="306" width="140" height="140" /><text x="160" y="366" text-anchor="middle" font-weight="500">HR's list</text><text class="ax" x="160" y="414" text-anchor="middle">Who left</text>
<picture name="customer-cards" x="600" y="306" width="140" height="140" /><text x="600" y="366" text-anchor="middle" font-weight="500">The system's list</text><text class="ax" x="600" y="414" text-anchor="middle">Active accounts</text>
<arrow x="0" y="480" width="760" class="gray" way="back" text="Back: whose account is this?" />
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

```drawing
id: FIG-ISC-00724
# Start from the accounts to find one that no one owns
text: Two lists, traced from Polar's active accounts back to current people with an approved request. The controller's account and the clerk's account each lead to a person. The consultant's account leads to no one, and it is the one the CPA is looking for.
svg h=256 w=1500
<text class="ax" x="16" y="34">Start: active accounts</text>
<text class="ax" x="866" y="34">Current people, with approved requests</text>
<rect x="0" y="195" width="560" height="58" fill="var(--tint)" />
<path class="gr" d="M0 58H560" />
<path class="gr" d="M850 58H1480" />
<path d="M574 96H836" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M574 160H836" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M574 224H836" fill="none" stroke="var(--line)" stroke-width="4" stroke-dasharray="10 9" />
<text class="ax w" x="16" y="109">Controller's account</text>
<text class="ax w" x="16" y="173">Clerk's account</text>
<text x="16" y="237">Consultant's account</text>
<text class="ax w" x="866" y="109">The controller</text>
<text class="ax w" x="866" y="173">The clerk</text>
<text x="866" y="237" fill="var(--green-text)">No one</text>
[phone]
svg h=256 w=760
<text class="ax" x="16" y="34">Active accounts</text>
<text class="ax" x="486" y="34">Current people</text>
<rect x="0" y="195" width="330" height="58" fill="var(--tint)" />
<path class="gr" d="M0 58H330" />
<path class="gr" d="M470 58H760" />
<path d="M344 96H456" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M344 160H456" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M344 224H456" fill="none" stroke="var(--line)" stroke-width="4" stroke-dasharray="10 9" />
<text class="ax w" x="16" y="109">Controller's</text>
<text class="ax w" x="16" y="173">Clerk's</text>
<text x="16" y="237">Consultant's</text>
<text class="ax w" x="486" y="109">The controller</text>
<text class="ax w" x="486" y="173">The clerk</text>
<text x="486" y="237" fill="var(--green-text)">No one</text>
```

</MultipleChoice>

---

## Using Vulnerability Scans and Penetration Tests {/* #using-vulnerability-scans-and-penetration-tests */}

<Picture name="hired-burglar" />

The entity's own technical testing is evidence too. As the [Mitigation](./mitigation.md) chapter explains, a **vulnerability scan** is an automated, frequent check for known weaknesses, and a **penetration test** is a periodic attempt by skilled testers to exploit weaknesses the way a real attacker would. Penetration tests are described by how much the testers know at the start:

| Type | What the Testers Know | What It Simulates |
|---|---|---|
| **Black-box** | Nothing beyond what is public | An outside attacker starting from scratch |
| **Gray-box** | Some information, such as a user account or a network diagram | An attacker with a foothold, or an insider with limited access |
| **White-box** | Full information, including system designs and source code | A thorough review of the design and code |

The Trust Services Criteria point to both kinds of testing. A point of focus for CC7.1 has the entity run vulnerability scans periodically and after significant changes and fix what they find on a timely basis, and a point of focus for CC4.1 names penetration testing as one kind of separate evaluation. A CPA usually does not run these tests. Instead, the CPA inspects the scan and test reports and asks four questions. Did the tests cover the systems within the scope of the engagement? Were they performed as often as policy requires? Were the testers qualified and, for penetration tests, independent of the people who run the systems? Were the findings tracked and fixed, or formally accepted as a risk, within the deadlines the policy sets?

**Example:** **Polar Inc.**'s policy requires monthly vulnerability scans and remediation of critical findings within 15 days. The service auditor inspects the scan reports and finds that two monthly scans were skipped during a tool migration and that one critical finding stayed open for 60 days with no documented risk acceptance. Both are operating deviations: the policy is suitably designed, but it did not operate as described.

```drawing
id: FIG-ISC-00110
# How much the testers can see when they start
text: Three penetration tests, by what the testers know at the start. In a black-box test, they know nothing beyond what is public. In a gray-box test, they have some information, such as a user account or a network diagram. In a white-box test, they have everything, down to the source code.
svg h=310
<rect x="0" y="0" width="500" height="190" fill="var(--track)" /><g style="filter:grayscale(1) opacity(0.5)"><picture name="id-badge" x="100" y="163" width="136" height="136" /></g><g style="filter:grayscale(1) opacity(0.5)"><picture name="network" x="250" y="163" width="136" height="136" /></g><g style="filter:grayscale(1) opacity(0.5)"><picture name="code-screen" x="400" y="163" width="136" height="136" /></g><text x="0" y="248" font-weight="500">Black-box</text><text class="ax" x="0" y="294">Only what is public</text>
<rect x="590" y="0" width="500" height="190" fill="var(--track)" /><picture name="id-badge" x="690" y="163" width="136" height="136" /><picture name="network" x="840" y="163" width="136" height="136" /><g style="filter:grayscale(1) opacity(0.5)"><picture name="code-screen" x="990" y="163" width="136" height="136" /></g><text x="590" y="248" font-weight="500">Gray-box</text><text class="ax" x="590" y="294">An account or a diagram</text>
<rect x="1180" y="0" width="500" height="190" fill="var(--track)" /><picture name="id-badge" x="1280" y="163" width="136" height="136" /><picture name="network" x="1430" y="163" width="136" height="136" /><picture name="code-screen" x="1580" y="163" width="136" height="136" /><text x="1180" y="248" font-weight="500">White-box</text><text class="ax" x="1180" y="294">Everything, source code too</text>
[phone]
svg h=950 w=760
<rect x="0" y="0" width="760" height="170" fill="var(--track)" /><g style="filter:grayscale(1) opacity(0.5)"><picture name="id-badge" x="152" y="155" width="140" height="140" /></g><g style="filter:grayscale(1) opacity(0.5)"><picture name="network" x="380" y="155" width="140" height="140" /></g><g style="filter:grayscale(1) opacity(0.5)"><picture name="code-screen" x="608" y="155" width="140" height="140" /></g><text x="0" y="228" font-weight="500">Black-box</text><text class="ax" x="0" y="274">Only what is public</text>
<rect x="0" y="330" width="760" height="170" fill="var(--track)" /><picture name="id-badge" x="152" y="485" width="140" height="140" /><picture name="network" x="380" y="485" width="140" height="140" /><g style="filter:grayscale(1) opacity(0.5)"><picture name="code-screen" x="608" y="485" width="140" height="140" /></g><text x="0" y="558" font-weight="500">Gray-box</text><text class="ax" x="0" y="604">An account or a diagram</text>
<rect x="0" y="660" width="760" height="170" fill="var(--track)" /><picture name="id-badge" x="152" y="815" width="140" height="140" /><picture name="network" x="380" y="815" width="140" height="140" /><picture name="code-screen" x="608" y="815" width="140" height="140" /><text x="0" y="888" font-weight="500">White-box</text><text class="ax" x="0" y="934">Everything, source code too</text>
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

```drawing
id: FIG-ISC-00725
# Four questions before the auditor relies on the test
text: Questions in order. Did it cover the systems in scope? If no: Weak evidence. Was it done as often as policy requires? If no: Weak evidence. Were the testers independent? If no: Polar's own engineers did it. Were the findings fixed or accepted on time? If no: Weak evidence. At the end: Evidence to rely on.
fork
- Did it cover the systems in scope? | No > Weak evidence
- Was it done as often as policy requires? | No > Weak evidence
- Were the testers independent? | No > __Polar's own engineers did it__
- Were the findings fixed or accepted on time? | No > Weak evidence
- (end) Evidence to rely on
```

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

### What a Penetration Test Adds to a Scan {/* #what-a-penetration-test-adds-to-a-scan */}

A scan and a penetration test of the same systems in the same week can give very different answers, and both can be right. A scan compares each system with a list of known weaknesses and reports what matches, one system at a time. A tester asks what someone could do with what is there, and combines weaknesses that look minor by themselves into a path.

**Example:** On Monday, a vulnerability scan at **Kodiak Corp.** reports nothing serious. On Thursday, the outside firm that Kodiak hired for its annual penetration test delivers a copy of the payroll file. The testers took three steps:

1. They found an old test server that no one used anymore but that was still connected to the network.
2. On the server they found a file with a password, written down years earlier by someone who had since left.
3. They tried that password on the payroll system, and it still worked.

```drawing
id: FIG-ISC-00810
# Three small weaknesses made one path
text: The path that the penetration testers took at Kodiak Corp. They started at an old test server that no one used. On it was a password from years ago. That password still opened the payroll system.
svg h=390
<picture name="servers" x="220" y="240" width="240" height="240" /><text x="220" y="310" text-anchor="middle" font-weight="500">An old test server</text><text class="ax" x="220" y="362" text-anchor="middle">No one used it</text>
<road y="135" from="380" to="690" />
<picture name="green-key" x="840" y="240" width="220" height="220" /><text x="840" y="310" text-anchor="middle" font-weight="500">A password on it</text><text class="ax" x="840" y="362" text-anchor="middle">From years ago</text>
<road y="135" from="990" to="1300" />
<picture name="safe" x="1460" y="240" width="240" height="240" /><text x="1460" y="310" text-anchor="middle" font-weight="500">The payroll system</text><text class="ax" x="1460" y="362" text-anchor="middle">It still worked</text>
[phone]
cards
- ![servers] An old test server ;; No one used it
- ![green-key] A password on it ;; From years ago
- ![safe] The payroll system ;; __It still worked__
```

No single step looks critical, and the scanner had no reason to report the last two: a password in a file and the same password in use on another system are not entries on a list of known weaknesses. The fixes follow the path as well. Kodiak retires the server, changes the password, and looks for other credentials left in files.

The reverse is also true. A penetration test does not replace scanning, because it covers a limited set of systems during a limited time, and new vulnerabilities are published throughout the year. So a policy that calls for an annual penetration test and no regular scans leaves the entity without a way to find what appears between tests.

Before any test starts, management authorizes it in writing. The agreement names the systems the testers may attack, the dates, the methods that are off limits (such as anything that could shut down production), and whom to call if something breaks. Without that permission, the same acts could be a crime, and a system that belongs to someone else, such as a cloud provider's, may need its owner's consent or have rules of its own for testing.

### Testing Remediation Deadlines {/* #testing-remediation-deadlines */}

<Picture name="missed-date" />

When a policy sets deadlines for fixing scan findings, the CPA tests them from the entity's records. For each finding in the population or sample, the CPA measures the time from the scan that first reported it to the evidence that it was fixed, and compares that with the deadline for the finding's severity.

Three details decide most cases. First, the evidence of a fix is a rescan that no longer reports the finding, not a ticket marked closed; a finding that still appears in scans after its ticket was closed has not been fixed, and the clock keeps running. Second, a finding still open at the end of the period is a deviation if it is already past its deadline, and not one if its deadline has not yet arrived. Third, a finding whose risk was formally accepted under the policy before its deadline is not a deviation, because the policy allows that outcome, but an acceptance signed after the deadline does not cure the late finding.

**Example:** **Kodiak Corp.**'s policy requires critical findings to be fixed, or the risk formally accepted, within 15 days after the scan that first reports them. Kodiak had four critical findings in the year:

| First Reported | What the Records Show | Days | Within 15 Days? |
|---|---|---:|---|
| March 3 | Clean rescan on March 12 | 9 | Yes |
| May 10 | Ticket closed on May 18; the next rescan still reports it; clean rescan on June 1 | 22 | No |
| August 4 | CIO formally accepts the risk on August 14 | 10 | Yes |
| December 1 | Still open on December 31, with no risk acceptance | 30 | No |

The CPA reports two deviations: the finding fixed in 22 days and the finding still open past its deadline. The ticket closed on May 18 would have made the second finding look like 8 days, which is why the CPA looks for the rescan. Had the last finding been reported on December 22 instead, it would have been open for only 9 days at year-end, and it would not be a deviation.

```drawing
id: FIG-ISC-00111
# Two critical findings ran past the 15 days
text: Four critical findings at Kodiak Corp., measured in days from the first scan against the 15-day deadline. One was fixed after 9 days, and the risk of one was accepted on day 10, both in time. One was fixed after 22 days, 7 days late, and one was still open after 30 days, 15 days late. The last two are deviations.
svg h=500
<text x="970" y="36" text-anchor="middle">Deadline: 15 days</text>
<path d="M970 58V500" stroke="var(--text)" stroke-width="3" stroke-dasharray="10 9" fill="none" />
<text x="0" y="122">Fixed after 9 days</text>
<bar x="520" y="72" width="270" class="gray" />
<text x="0" y="234">Risk accepted on day 10</text>
<bar x="520" y="184" width="300" class="gray" />
<text x="0" y="346">Fixed after 22 days</text>
<bar x="520" y="296" width="438" class="gray" /><bar x="982" y="296" width="198" class="green" />
<text x="1204" y="346" fill="var(--green-text)">7 days late</text>
<text x="0" y="458">Still open after 30 days</text>
<bar x="520" y="408" width="438" class="gray" /><bar x="982" y="408" width="438" class="green" />
<text x="1444" y="458" fill="var(--green-text)">15 days late</text>
[phone]
svg h=690 w=760
<text class="ax" x="395" y="36">Deadline: 15 days</text>
<path d="M375 4V44M375 104V196M375 262V354M375 420V512M375 578V670" stroke="var(--text)" stroke-width="3" stroke-dasharray="10 9" fill="none" />
<text x="0" y="90">Fixed after 9 days</text>
<bar x="0" y="112" width="225" class="gray" />
<text x="0" y="248">Risk accepted on day 10</text>
<bar x="0" y="270" width="250" class="gray" />
<text x="0" y="406">Fixed after 22 days</text>
<bar x="0" y="428" width="363" class="gray" /><bar x="387" y="428" width="163" class="green" />
<text x="760" y="406" text-anchor="end" fill="var(--green-text)">7 days late</text>
<text x="0" y="564">Still open after 30 days</text>
<bar x="0" y="586" width="363" class="gray" /><bar x="387" y="586" width="363" class="green" />
<text x="760" y="564" text-anchor="end" fill="var(--green-text)">15 days late</text>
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

```drawing
id: FIG-ISC-00726
# Four of six findings ran past the 15 days
text: Six critical findings, in days from the first scan to the clean rescan, against a deadline of 15 days. Finding 1 took 11 days and is in time. Finding 2 took 21, finding 3 took 42, and finding 4 took 35, all late. At December 31, finding 5 had been open for 41 days, which is late, and finding 6 for 9 days, which is not.
svg h=640
<text x="672" y="36" text-anchor="middle">Deadline: 15 days</text>
<path d="M672 58V640" stroke="var(--text)" stroke-width="3" stroke-dasharray="10 9" fill="none" />
<text x="0" y="122">Finding 1</text><bar x="300" y="72" width="264" class="gray" /><text x="700" y="122">11 days</text>
<text x="0" y="218">Finding 2</text><bar x="300" y="168" width="360" class="gray" /><bar x="684" y="168" width="120" class="green" /><text x="828" y="218" fill="var(--green-text)">21 days</text>
<text x="0" y="314">Finding 3</text><bar x="300" y="264" width="360" class="gray" /><bar x="684" y="264" width="624" class="green" /><text x="1332" y="314" fill="var(--green-text)">42 days</text>
<text x="0" y="410">Finding 4</text><bar x="300" y="360" width="360" class="gray" /><bar x="684" y="360" width="456" class="green" /><text x="1164" y="410" fill="var(--green-text)">35 days</text>
<text x="0" y="506">Finding 5</text><bar x="300" y="456" width="360" class="gray" /><bar x="684" y="456" width="600" class="green" /><text x="1308" y="506" fill="var(--green-text)">41 days, still open</text>
<text x="0" y="602">Finding 6</text><bar x="300" y="552" width="216" class="gray" /><text x="700" y="602">9 days, still open</text>
[phone]
svg h=640 w=760
<text x="280" y="36" text-anchor="middle">Deadline: 15 days</text>
<path d="M280 58V640" stroke="var(--text)" stroke-width="3" stroke-dasharray="10 9" fill="none" />
<text x="0" y="122">1</text><bar x="70" y="72" width="154" class="gray" /><text x="306" y="122">11 days</text>
<text x="0" y="218">2</text><bar x="70" y="168" width="198" class="gray" /><bar x="292" y="168" width="72" class="green" /><text x="384" y="218" fill="var(--green-text)">21 days</text>
<text x="0" y="314">3</text><bar x="70" y="264" width="198" class="gray" /><bar x="292" y="264" width="314" class="green" /><text x="626" y="314" fill="var(--green-text)">42 days</text>
<text x="0" y="410">4</text><bar x="70" y="360" width="198" class="gray" /><bar x="292" y="360" width="268" class="green" /><text x="580" y="410" fill="var(--green-text)">35 days</text>
<text x="0" y="506">5</text><bar x="70" y="456" width="198" class="gray" /><bar x="292" y="456" width="307" class="green" /><text x="619" y="506" fill="var(--green-text)">41, open</text>
<text x="0" y="602">6</text><bar x="70" y="552" width="126" class="gray" /><text x="306" y="602">9 days, still open</text>
```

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

```drawing
id: FIG-ISC-00727
# The signature came 19 days after the deadline
text: A timeline. April 1: First reported. May 1: Deadline to fix or accept. May 20: Risk accepted. A period: 30 days allowed. A period: Neither fixed nor accepted.
timeline 0..49
- 0 w=300 April 1 ;; First reported
- 30 w=340 May 1 ;; Deadline to fix or accept
- 49 w=300 May 20 ;; Risk accepted
- span gray 0..30 30 days allowed
- span green 30..49 __Neither fixed nor accepted__
```

</MultipleChoice>

---

## Evaluating Security Controls in a SOC 2® Engagement {/* #evaluating-security-controls-in-a-soc-2-engagement */}

<Picture name="criteria-measuring-stick" />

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

<Picture name="weak-lock-or-left-open" />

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

<Picture name="zero-trust-keycard" />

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

```drawing
id: FIG-ISC-00728
# The report is safe only until it leaves Bear
text: Inside Bear: Firewall, sign-in, and anti-malware all work. On the internet: Unencrypted: CC6.7. At the client: Opens the payroll report.
cards h=200
- ![shield] Inside Bear ;; Firewall, sign-in, and anti-malware all work
- ![letter] On the internet ;; __Unencrypted: CC6.7__
- ![laptop] At the client ;; Opens the payroll report
```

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

```drawing
id: FIG-ISC-00729
# The same people, tested on old tricks and a new one
text: Columns. Tactics from the old course: 3%. A recent attack: the CEO's message: 31%. Share of employees who clicked.
columns h=340
- gray Tactics from // the old course | 3%
- green A recent attack: // the CEO's message | 31%
small Share of employees who clicked.
```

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

```drawing
id: FIG-ISC-00730
# The testers never went near the portal
text: What was tested: Corporate website; Email system. What the examination covers: Customer payroll portal.
buckets h=180
- ![monitor] What was tested
  - Corporate website
  - Email system
- ![pay-stubs] What the examination covers
  - __Customer payroll portal__
```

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
