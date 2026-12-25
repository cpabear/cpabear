# The AUD series

A series of 98 videos for the AUD section, about 14.9 hours in total. The average is 9.1 minutes, and the longest is 12. The order follows the book, with the moves explained under Units.

- **Lesson** (23 videos): one idea, a diagram that builds as you talk, and one question at the end.
- **Worked problem** (69): one case, with something to look at from start to finish. A document is marked up, a schedule is filled in line by line, a sample is worked with numbers, or facts are sorted until there is a decision. One question at the end.
- **Simulation** (6): one of the site's own simulations worked in the exam view. Another 67 videos have a simulation listed to link to as the next step.

Every length is a target, not a measurement. `list.json` is the list the build uses, and it has changed since this plan was written: where the two differ, go by `list.json`.

The questions have short stems: a median of 47 words and at most 66, counting any table. 89 of the 91 are 60 words or fewer. The other two are 13.3 (66 words), where no shorter question asks which opinion to give for a case like the ones in the video, and 9.4 (62 words, most of them numbers in a table), where no shorter question has the viewer select the sample.

## Units

| Unit | Videos | Minutes |
|---|---:|---:|
| 0. Start here | 1 | 6 |
| 1. Foundations | 4 | 36 |
| 2. Ethics and independence | 7 | 63 |
| 3. Accepting, documenting, and communicating | 7 | 65 |
| 4. Planning and materiality | 6 | 53 |
| 5. Risk, fraud, and the law | 6 | 56 |
| 6. Internal control | 10 | 95 |
| 7. Evidence and data | 7 | 66 |
| 8. Tests, analytics, and confirmations | 7 | 64 |
| 9. Sampling | 5 | 47 |
| 10. Cash, investments, revenue, and inventory | 7 | 65 |
| 11. Liabilities, estimates, and sensitive areas | 6 | 54 |
| 12. Finishing the audit | 7 | 67 |
| 13. The auditor's report | 6 | 57 |
| 14. Other reporting | 4 | 33 |
| 15. Reviews, attestation, and government audits | 8 | 69 |
| **Total** | **98** | **896** |

Six topics leave the book's order, each so that a viewer meets the idea it rests on first, or sees two halves of one subject together:

- Unit 1 opens with one whole audit, the levels of service, assertions, and skepticism, before the ethics rules. Every later unit uses them.
- What the auditor tells the audit committee is taught once, in unit 3, though the book returns to it near the report.
- Management override comes right after the fraud triangle, not after the COSO framework.
- Reliable data and data analytics (unit 7) come before tests of controls and analytical procedures (unit 8), so that all the evidence and data videos sit together.
- The three-way match is taught with internal control, beside the order-to-cash case, and not with the audit of payables.
- Misstatements and control deficiencies (12.5 to 12.7) come before the report, since they decide what the report says. Compilations and reviews come before attestation.

## Split by content area

| Area | Videos' share of the minutes | Exam range | Middle |
|---|---:|---:|---:|
| I. Ethics, professional responsibilities, and general principles | 19% | 15-25% | 20% |
| II. Assessing risk and developing a planned response | 29% | 25-35% | 30% |
| III. Performing further procedures and obtaining evidence | 36% | 30-40% | 35% |
| IV. Forming conclusions and reporting | 16% | 10-20% | 15% |

Videos 0.1 and 1.3 (assertions, which every area uses) are left out of that split. Every content group and topic in the AUD blueprint has at least one video, checked against the 2026 blueprint in `content/`. The book's AUD introduction says that for 2027 four tasks in Area III are reworded and that QC 1000, SAS 149, and SSARS 27 become eligible. 3.7, 8.7, and 15.1 teach them as the chapters do.

## Make these five first

They cover all three formats, three of the four content areas, and five kinds of picture, so they will show what works before you commit to the rest.

| Video | Why |
|---|---|
| 13.1 Build the auditor's report, one paragraph at a time | A document that fills in as you talk, which is the picture that much of AUD depends on |
| 7.2 Vouching and tracing: which way are you going? | A short lesson on a pair of terms that candidates mix up, settled by which way one line is drawn |
| 9.4 Monetary unit sampling: every dollar gets a number | A sampling plan worked with numbers from start to finish, on one long bar |
| 6.6 Walk one sale through the system | A case told through one order's documents, with a gap in a control's design waiting in one of them |
| 10.2 Simulation: a bank reconciliation, a cutoff statement, and four transfers | Tests the simulation format with exhibits that are tables, which read well on a screen |

## A pattern for each video

1. **Open with the problem** (about 30 seconds). Use one case that carries the rule, and no side stories.
2. **Put the thing on the screen**: the letter, the report, the flowchart, or the schedule. Mark it up as you talk, one mark at a time. If a screen would only list text, change the plan for that screen.
3. **Come to a decision.** End each case with what the auditor does next, and why the easy answer is wrong.
4. **Pause on the question.** Show it, tell the viewer to stop the video, then solve it and say why each wrong choice is wrong.
5. **Send them on** to the chapter section, its practice set, and the simulation.

## The videos

Question and simulation IDs are from the book. 10 of the 91 questions come from a chapter's practice set, where it had the shorter one. Each source link opens the first section of a chapter that the video teaches; `videos/aud/list.json` links to all of them.

### 0. Start here

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 0.1 | How the AUD exam works and how to use this series | Lesson | 6 | Bar in four parts, one for each content area, over a strip of the five testlets |  |  | [Auditing and Attestation](https://cpabear.com/aud#the-exam-at-a-glance) |

### 1. Foundations

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 1.1 | One audit from start to finish | Lesson | 9 | Timeline of one Bear Co. audit, from acceptance to the report, that the later units come back to | [AUD-00176](https://cpabear.com/ref/MCQ-AUD-00176) |  | [Nature and Scope of Engagements](https://cpabear.com/aud/ethics-professional-responsibilities-and-general-principles/nature-and-scope-of-engagements#what-an-audit-is), [Planning the Audit](https://cpabear.com/aud/audit-planning-and-risk-assessment/planning-the-audit#preliminary-engagement-activities) |
| 1.2 | Audit, review, compilation, or preparation? | Lesson | 9 | Columns that rise from no assurance to reasonable assurance, with one client request dropped into each | [AUD-00092](https://cpabear.com/ref/MCQ-AUD-00092) |  | [Nature and Scope of Engagements](https://cpabear.com/aud/ethics-professional-responsibilities-and-general-principles/nature-and-scope-of-engagements#other-engagements-attestation-and-accounting-and-review-services), [Accounting and Review Services](https://cpabear.com/aud/attestation-and-review-engagements/accounting-and-review-services#overview-of-service-levels) |
| 1.3 | Assertions: how one number can be wrong | Lesson | 9 | One receivables balance opened into its assertions, each with the misstatement it would catch | [AUD-00190](https://cpabear.com/ref/MCQ-AUD-00190) |  | [Planning the Audit](https://cpabear.com/aud/audit-planning-and-risk-assessment/planning-the-audit#financial-statement-assertions) |
| 1.4 | Skepticism: the shipment that did not add up | Worked problem | 9 | Three documents side by side with the contradictions marked, then the bias behind each easy answer | [AUD-00037](https://cpabear.com/ref/MCQ-AUD-00037) | TBS-AUD-00053 | [Professional Skepticism and Professional Judgment](https://cpabear.com/aud/ethics-professional-responsibilities-and-general-principles/professional-skepticism-and-professional-judgment#professional-skepticism) |

### 2. Ethics and independence

Real case for 2.2: Ernst & Young, 2016: the firm agreed to pay \$4.975 million and \$4.366 million after two partners had close personal relationships with financial executives at the public companies they audited ([SEC](https://www.sec.gov/newsroom/press-releases/2016-187)).

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 2.1 | The seven threats and what to do about them | Worked problem | 9 | Decision tree: identify the threat, evaluate it, apply a safeguard, or walk away | [AUD-01259](https://cpabear.com/ref/MCQ-AUD-01259) | TBS-AUD-00001 | [Code of Professional Conduct](https://cpabear.com/aud/ethics-professional-responsibilities-and-general-principles/code-of-professional-conduct#the-conceptual-framework-approach) |
| 2.2 | Independence 1: who is covered, and what they may own | Worked problem | 10 | Map of a firm's two offices and an engagement team, each person ruled in or out in turn | [AUD-00016](https://cpabear.com/ref/MCQ-AUD-00016) | TBS-AUD-00061 | [Code of Professional Conduct](https://cpabear.com/aud/ethics-professional-responsibilities-and-general-principles/code-of-professional-conduct#who-must-be-independent) |
| 2.3 | Independence 2: extra services, fees, gifts, and lawsuits | Worked problem | 9 | Table of client requests, with the ruling on each filled in line by line | [AUD-00018](https://cpabear.com/ref/MCQ-AUD-00018) |  | [Code of Professional Conduct](https://cpabear.com/aud/ethics-professional-responsibilities-and-general-principles/code-of-professional-conduct#nonattest-services) |
| 2.4 | Client secrets, client records, and referral fees | Worked problem | 8 | Folder of client papers sorted into must return, may charge for, and may keep | [AUD-00028](https://cpabear.com/ref/MCQ-AUD-00028) | TBS-AUD-00071 | [Code of Professional Conduct](https://cpabear.com/aud/ethics-professional-responsibilities-and-general-principles/code-of-professional-conduct#confidential-client-information-including-ai-and-other-tools) |
| 2.5 | What the SEC and PCAOB add for public companies | Lesson | 9 | Table of services against two columns, private client and issuer, that fills in yes and no | [AUD-00057](https://cpabear.com/ref/MCQ-AUD-00057) | TBS-AUD-00002 | [SEC, PCAOB, and Other Independence Rules](https://cpabear.com/aud/ethics-professional-responsibilities-and-general-principles/sec-pcaob-and-other-independence-rules#sec-independence-rules) |
| 2.6 | Partner rotation and the cooling-off year | Worked problem | 9 | Timeline of ten audits, with one bar for each partner's years on and years off | [AUD-00062](https://cpabear.com/ref/MCQ-AUD-00062) |  | [SEC, PCAOB, and Other Independence Rules](https://cpabear.com/aud/ethics-professional-responsibilities-and-general-principles/sec-pcaob-and-other-independence-rules#partner-rotation) |
| 2.7 | One auditor, four rulebooks: AICPA, SEC, GAO, and DOL | Worked problem | 9 | Matrix of four rulebooks against one set of facts, a column ruled at a time | [AUD-00053](https://cpabear.com/ref/MCQ-AUD-00053) | TBS-AUD-00052 | [SEC, PCAOB, and Other Independence Rules](https://cpabear.com/aud/ethics-professional-responsibilities-and-general-principles/sec-pcaob-and-other-independence-rules#who-sets-the-rules) |

### 3. Accepting, documenting, and communicating

Real cases:

- **3.5:** KPMG, 2019: former personnel oversaw a program to review and revise certain audit workpapers after the reports had been issued, to make inspection findings less likely. The firm paid a \$50 million penalty ([SEC](https://www.sec.gov/newsroom/press-releases/2019-95)).
- **3.7:** BF Borgers, 2024: staff copied workpapers from earlier engagements and changed only the dates, documented planning meetings that never took place, and did not obtain the required engagement quality reviews, in work behind more than 1,500 SEC filings ([SEC](https://www.sec.gov/news/press-release/2024-51)).

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 3.1 | Should we take this client? | Worked problem | 9 | Three questions in a row with an exit after each, and the predecessor's answer marked up | [AUD-00103](https://cpabear.com/ref/MCQ-AUD-00103) |  | [Engagement Acceptance and Terms](https://cpabear.com/aud/ethics-professional-responsibilities-and-general-principles/engagement-acceptance-and-terms#preconditions-for-an-audit) |
| 3.2 | The engagement letter, clause by clause | Worked problem | 9 | A real engagement letter marked up, then a client's request to downgrade the audit | [AUD-00939](https://cpabear.com/ref/MCQ-AUD-00939) | TBS-AUD-00004 | [Engagement Acceptance and Terms](https://cpabear.com/aud/ethics-professional-responsibilities-and-general-principles/engagement-acceptance-and-terms#the-engagement-letter), [Sample Audit Letters](https://cpabear.com/aud/completing-the-audit-and-reporting/sample-audit-letters#engagement-letter) |
| 3.3 | Simulation: review a draft engagement letter | Simulation | 12 | The exam view, exhibits first |  | TBS-AUD-00003 | [Engagement Acceptance and Terms](https://cpabear.com/aud/ethics-professional-responsibilities-and-general-principles/engagement-acceptance-and-terms#the-engagement-letter) |
| 3.4 | Workpapers: could a stranger follow your work? | Worked problem | 9 | One thin workpaper, rebuilt line by line until an experienced auditor could follow it | [AUD-01316](https://cpabear.com/ref/MCQ-AUD-01316) | TBS-AUD-00006 | [Engagement Documentation](https://cpabear.com/aud/ethics-professional-responsibilities-and-general-principles/engagement-documentation#the-experienced-auditor-standard) |
| 3.5 | Closing the audit file: 60 days or 14 | Lesson | 8 | Two timelines, one for a nonissuer and one for an issuer, from report date to the end of retention | [AUD-01350](https://cpabear.com/ref/MCQ-AUD-01350) |  | [Engagement Documentation](https://cpabear.com/aud/ethics-professional-responsibilities-and-general-principles/engagement-documentation#assembly-and-retention), [Planning the Audit](https://cpabear.com/aud/audit-planning-and-risk-assessment/planning-the-audit#audit-documentation-basics) |
| 3.6 | What the audit committee hears, and when | Lesson | 9 | Conversation along the audit's timeline: messages before, during, and after the fieldwork | [AUD-01032](https://cpabear.com/ref/MCQ-AUD-01032) | TBS-AUD-00005 | [Communications with Audit Committees](https://cpabear.com/aud/completing-the-audit-and-reporting/communications-with-audit-committees#what-the-auditor-communicates), [Communication With Management and Those Charged With Governance](https://cpabear.com/aud/ethics-professional-responsibilities-and-general-principles/communication-with-management-and-governance#planned-scope-and-timing) |
| 3.7 | Who checks the auditors? Quality management | Lesson | 9 | Org chart of a firm, with the quality system above it and the second reviewer beside the partner | [AUD-00157](https://cpabear.com/ref/MCQ-AUD-00157) | TBS-AUD-00051 | [Quality Management](https://cpabear.com/aud/ethics-professional-responsibilities-and-general-principles/quality-management#the-firms-system-of-quality-management) |

### 4. Planning and materiality

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 4.1 | Audit strategy and audit plan: fix last year's file | Worked problem | 9 | Last year's plan marked up for what changed, with each note moved to the strategy or the plan | [AUD-00177](https://cpabear.com/ref/MCQ-AUD-00177) | TBS-AUD-00007 | [Planning the Audit](https://cpabear.com/aud/audit-planning-and-risk-assessment/planning-the-audit#overall-audit-strategy) |
| 4.2 | Demand, elasticity, and the business cycle for auditors | Lesson | 9 | Demand curve and business cycle drawn as charts, with a tent maker's revenue moving along them | [AUD-00200](https://cpabear.com/ref/MCQ-AUD-00200) | TBS-AUD-00054 | [Understanding the Entity and Its Environment](https://cpabear.com/aud/audit-planning-and-risk-assessment/understanding-the-entity-and-its-environment#economic-concepts-the-exam-tests) |
| 4.3 | Read a business and name its risks | Worked problem | 9 | Page of facts about one company, with lines from each fact to an account and an assertion | [AUD-00203](https://cpabear.com/ref/MCQ-AUD-00203) |  | [Understanding the Entity and Its Environment](https://cpabear.com/aud/audit-planning-and-risk-assessment/understanding-the-entity-and-its-environment#internal-factors) |
| 4.4 | Sarbanes-Oxley: who signs, who watches, who tests | Lesson | 8 | Org chart of a public company, with a section number pinned to each job | [AUD-00215](https://cpabear.com/ref/MCQ-AUD-00215) | TBS-AUD-00073 | [Understanding the Entity and Its Environment](https://cpabear.com/aud/audit-planning-and-risk-assessment/understanding-the-entity-and-its-environment#corporate-governance-under-the-sarbanes-oxley-act) |
| 4.5 | Materiality 1: from a benchmark to a number | Worked problem | 9 | Statement of income with one line picked as the benchmark, and the computation beside it | [AUD-00224](https://cpabear.com/ref/MCQ-AUD-00224) | TBS-AUD-00015 | [Materiality](https://cpabear.com/aud/audit-planning-and-risk-assessment/materiality#what-materiality-means) |
| 4.6 | Materiality 2: performance materiality, and changing your mind | Worked problem | 9 | Bar in parts: overall materiality, the cushion, and what is left for each account, then the same bar shrinking | [AUD-00226](https://cpabear.com/ref/MCQ-AUD-00226) | TBS-AUD-00016 | [Materiality](https://cpabear.com/aud/audit-planning-and-risk-assessment/materiality#performance-materiality) |

### 5. Risk, fraud, and the law

Real cases:

- **5.4:** Koss, 2010: the SEC alleged that the principal accounting officer took more than \$30 million from the company, starting no later than 2004, while false journal entries disguised it ([SEC](https://www.sec.gov/litigation/litreleases/lr-21640)).
- **5.5:** HealthSouth, 2003: the SEC alleged that earnings were overstated by at least \$1.4 billion with false entries designed to avoid the auditors, such as fixed asset additions kept below the amount the auditors would question ([SEC complaint](https://www.sec.gov/litigation/complaints/comphealths.htm)).

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 5.1 | The audit risk model, with numbers | Worked problem | 10 | Bridge that starts at inherent risk and steps down to audit risk, worked twice | [AUD-00239](https://cpabear.com/ref/MCQ-AUD-00239) |  | [Risk Assessment Procedures](https://cpabear.com/aud/audit-planning-and-risk-assessment/risk-assessment-procedures#the-audit-risk-model) |
| 5.2 | Inherent risk: place it on the spectrum | Worked problem | 9 | A sliding scale from low to high, with five accounts placed and the significant risks marked | [AUD-00247](https://cpabear.com/ref/MCQ-AUD-00247) |  | [Risk Assessment Procedures](https://cpabear.com/aud/audit-planning-and-risk-assessment/risk-assessment-procedures#inherent-risk-and-the-inherent-risk-factors) |
| 5.3 | From a risk to the right procedure | Worked problem | 9 | Table of four risks, with the nature, timing, and extent of the answer filled in for each | [AUD-00523](https://cpabear.com/ref/MCQ-AUD-00523) | TBS-AUD-00018 | [Risk Assessment Procedures](https://cpabear.com/aud/audit-planning-and-risk-assessment/risk-assessment-procedures#detection-risk-and-the-auditors-response), [Substantive Procedures](https://cpabear.com/aud/audit-evidence-and-procedures/substantive-procedures#nature-timing-and-extent) |
| 5.4 | The fraud triangle and the clerk who paid himself | Worked problem | 9 | Triangle that fills in one side at a time from the facts of a case, then the auditor's steps | [AUD-00258](https://cpabear.com/ref/MCQ-AUD-00258) | TBS-AUD-00017 | [Fraud Risk](https://cpabear.com/aud/audit-planning-and-risk-assessment/fraud-risk#two-types-of-fraud) |
| 5.5 | Management override: three tests in every audit | Worked problem | 10 | Late journal entry marked up: who posted it, when, and why it matters | [AUD-00326](https://cpabear.com/ref/MCQ-AUD-00326) | TBS-AUD-00074 | [Limitations of Controls and Management Override](https://cpabear.com/aud/internal-control/limitations-of-controls-and-management-override#how-management-override-happens) |
| 5.6 | The client broke a law. Now what? | Worked problem | 9 | Two columns, laws that set amounts and laws that do not, then a chain of who must be told | [AUD-00276](https://cpabear.com/ref/MCQ-AUD-00276) | TBS-AUD-00055 | [Compliance with Laws and Regulations](https://cpabear.com/aud/audit-planning-and-risk-assessment/compliance-with-laws-and-regulations#two-categories-of-laws-and-regulations) |

### 6. Internal control

Real case for 6.2: City of Dixon, Illinois, 2012: the comptroller pleaded guilty to embezzling more than \$53 million since 1990, through a bank account that the comptroller alone controlled. It came to light when another employee took over the duties during the comptroller's extended vacation ([CBS News](https://www.cbsnews.com/chicago/news/crundwell-admits-embezzling-53m-from-dixon-since-1990/)).

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 6.1 | The five parts of COSO in one small company | Lesson | 9 | Cube turned into five floors of a building, each lit with one control from the same company | [AUD-00312](https://cpabear.com/ref/MCQ-AUD-00312) | TBS-AUD-00008 | [COSO Framework](https://cpabear.com/aud/internal-control/coso-framework#how-the-framework-is-built) |
| 6.2 | Segregation of duties: spot the person with too much power | Worked problem | 9 | Table of four people against four duties, with the bad overlaps ringed and then moved | [AUD-01408](https://cpabear.com/ref/MCQ-AUD-01408) |  | [COSO Framework](https://cpabear.com/aud/internal-control/coso-framework#segregation-of-duties) |
| 6.3 | IT general controls: who can change the program? | Lesson | 9 | Path of one program change from request to production, with a gate at each step | [AUD-00342](https://cpabear.com/ref/MCQ-AUD-00342) | TBS-AUD-00009 | [Information Technology Controls](https://cpabear.com/aud/internal-control/information-technology-controls#general-it-controls) |
| 6.4 | Application controls: catch the bad batch | Worked problem | 9 | Batch of invoices with its record count, control total, and hash total worked line by line | [AUD-00472](https://cpabear.com/ref/MCQ-AUD-00472) |  | [Information Technology Controls](https://cpabear.com/aud/internal-control/information-technology-controls#application-controls), [Reliability of Data and Information](https://cpabear.com/aud/audit-evidence-and-procedures/reliability-of-data-and-information#hash-totals) |
| 6.5 | Draw the flowchart: from order to cash | Worked problem | 10 | Flowchart built one shape at a time from a client's narrative, with the points where it could go wrong | [AUD-00372](https://cpabear.com/ref/MCQ-AUD-00372) | TBS-AUD-00011 | [Business Processes and Walkthroughs](https://cpabear.com/aud/internal-control/business-processes-and-walkthroughs#documenting-a-process), [Controls in Business Processes](https://cpabear.com/aud/internal-control/controls-in-business-processes#the-clients-process-narrative) |
| 6.6 | Walk one sale through the system | Worked problem | 10 | Sales order SO-48213 followed from document to document, with the spot where the credit limit was passed marked | [AUD-00376](https://cpabear.com/ref/MCQ-AUD-00376) |  | [Controls in Business Processes](https://cpabear.com/aud/internal-control/controls-in-business-processes#case-bear-co-order-to-cash), [Business Processes and Walkthroughs](https://cpabear.com/aud/internal-control/business-processes-and-walkthroughs#performing-a-walkthrough) |
| 6.7 | Good design, bad design, or not in use? | Worked problem | 9 | Risk and control matrix for the same case, with the conclusion on each control filled in | [AUD-00404](https://cpabear.com/ref/MCQ-AUD-00404) |  | [Controls in Business Processes](https://cpabear.com/aud/internal-control/controls-in-business-processes#design-and-implementation-versus-operating-effectiveness) |
| 6.8 | Buying and paying: the three-way match | Lesson | 9 | Purchase order, receiving report, and invoice laid side by side and matched line by line | [AUD-00730](https://cpabear.com/ref/MCQ-AUD-00730) | TBS-AUD-00012 | [Auditing Payables and Expenses](https://cpabear.com/aud/auditing-specific-accounts-and-transactions/auditing-payables-and-expenses#controls-in-the-expenditure-cycle), [Controls in Business Processes](https://cpabear.com/aud/internal-control/controls-in-business-processes#choosing-the-controls-to-test) |
| 6.9 | Simulation: walk through a payroll process | Simulation | 12 | The exam view, exhibits first |  | TBS-AUD-00075 | [Business Processes and Walkthroughs](https://cpabear.com/aud/internal-control/business-processes-and-walkthroughs#performing-a-walkthrough) |
| 6.10 | SOC 1 reports: relying on someone else's controls | Worked problem | 9 | Timeline of the report's period against the client's year, with the gap shaded | [AUD-00432](https://cpabear.com/ref/MCQ-AUD-00432) | TBS-AUD-00014 | [SOC Reports](https://cpabear.com/aud/internal-control/soc-reports#type-1-and-type-2-reports) |

### 7. Evidence and data

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 7.1 | Which evidence would you trust? | Worked problem | 9 | Ladder of six pieces of evidence for one balance, moved up and down until the order is right | [AUD-00451](https://cpabear.com/ref/MCQ-AUD-00451) | TBS-AUD-00023 | [Audit Evidence](https://cpabear.com/aud/audit-evidence-and-procedures/audit-evidence#sufficiency-and-appropriateness) |
| 7.2 | Vouching and tracing: which way are you going? | Lesson | 9 | Journal on one side and shipping documents on the other, with a line drawn each way | [AUD-01487](https://cpabear.com/ref/MCQ-AUD-01487) |  | [Audit Evidence](https://cpabear.com/aud/audit-evidence-and-procedures/audit-evidence#direction-of-testing-vouching-and-tracing), [Substantive Procedures](https://cpabear.com/aud/audit-evidence-and-procedures/substantive-procedures#tests-of-details) |
| 7.3 | The interview: what did the sales manager just say? | Worked problem | 9 | Transcript marked up, with the follow-up question written beside each marked answer | [AUD-00456](https://cpabear.com/ref/MCQ-AUD-00456) |  | [Audit Evidence](https://cpabear.com/aud/audit-evidence-and-procedures/audit-evidence#inquiry-and-interviews) |
| 7.4 | Can you rely on this report? | Worked problem | 9 | Client schedule with four checks run across it, one of which fails | [AUD-00484](https://cpabear.com/ref/MCQ-AUD-00484) | TBS-AUD-00056 | [Reliability of Data and Information](https://cpabear.com/aud/audit-evidence-and-procedures/reliability-of-data-and-information#attributes-of-reliable-data) |
| 7.5 | Ask for the data, then clean it | Worked problem | 9 | Two tables joined on a key, with the duplicate, the blank, and the wrong date fixed | [AUD-00487](https://cpabear.com/ref/MCQ-AUD-00487) | TBS-AUD-00066 | [Audit Data Analytics](https://cpabear.com/aud/audit-evidence-and-procedures/audit-data-analytics#requesting-data), [Reliability of Data and Information](https://cpabear.com/aud/audit-evidence-and-procedures/reliability-of-data-and-information#reconciling-to-control-totals) |
| 7.6 | Reading an audit data analytic | Worked problem | 9 | Scatter chart of a year of sales, with the outliers ringed and sorted into errors and explanations | [AUD-00552](https://cpabear.com/ref/MCQ-AUD-00552) |  | [Audit Data Analytics](https://cpabear.com/aud/audit-evidence-and-procedures/audit-data-analytics#four-categories-of-analytics) |
| 7.7 | Simulation: test the journal entries | Simulation | 12 | The exam view, exhibits first |  | TBS-AUD-00022 | [Audit Data Analytics](https://cpabear.com/aud/audit-evidence-and-procedures/audit-data-analytics#journal-entry-analytics) |

### 8. Tests, analytics, and confirmations

Real cases:

- **8.4:** Parmalat, 2003: the SEC alleged that about \$4.9 billion said to be in a subsidiary's account at Bank of America did not exist, and that the bank confirmation had been forged ([SEC complaint](https://www.sec.gov/litigation/complaints/comp18527.htm)).
- **8.5:** Longtop Financial, 2011: on follow-up visits to the banks, bank staff said that confirmation replies the auditor already had were false, according to its resignation letter ([letter filed with the SEC](https://www.sec.gov/Archives/edgar/data/1412494/000095012311052882/d82501exv99w2.htm)).

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 8.1 | Testing a control: how, when, and how often | Lesson | 9 | Timeline of the year with the interim test and the months left over shaded | [AUD-00495](https://cpabear.com/ref/MCQ-AUD-00495) | TBS-AUD-00026 | [Tests of Controls](https://cpabear.com/aud/audit-evidence-and-procedures/tests-of-controls#when-tests-of-controls-are-required) |
| 8.2 | Substantive analytical procedures: expect a number first | Worked problem | 10 | Rent from 400 apartments, expected against recorded, with the threshold as a band around the expectation | [AUD-00532](https://cpabear.com/ref/MCQ-AUD-00532) | TBS-AUD-00027 | [Analytical Procedures](https://cpabear.com/aud/audit-evidence-and-procedures/analytical-procedures#step-1-determine-suitability) |
| 8.3 | Ratios that point to trouble, at the start and at the end | Worked problem | 9 | Two years in columns, with days in receivables and gross margin computed and read | [AUD-00525](https://cpabear.com/ref/MCQ-AUD-00525) | TBS-AUD-00010 | [Analytical Procedures](https://cpabear.com/aud/audit-evidence-and-procedures/analytical-procedures#ratios-that-point-to-misstatements) |
| 8.4 | Confirmations 1: keep control of the request | Lesson | 9 | Path of one request from the auditor to the bank and back, with the places a client could step in | [AUD-00570](https://cpabear.com/ref/MCQ-AUD-00570) | TBS-AUD-00067 | [External Confirmations](https://cpabear.com/aud/audit-evidence-and-procedures/external-confirmations#forms-of-confirmation-requests) |
| 8.5 | Confirmations 2: what the replies tell you | Worked problem | 9 | Five replies as marked-up slips, each sorted into timing, misstatement, or follow up | [AUD-00577](https://cpabear.com/ref/MCQ-AUD-00577) | TBS-AUD-00028 | [External Confirmations](https://cpabear.com/aud/audit-evidence-and-procedures/external-confirmations#exceptions) |
| 8.6 | Internal auditors and specialists: how much can you lean on them? | Lesson | 9 | Scale that tips as competence, objectivity, and the risk of the area change | [AUD-00585](https://cpabear.com/ref/MCQ-AUD-00585) | TBS-AUD-00019 | [Using the Work of Others](https://cpabear.com/aud/audit-evidence-and-procedures/using-the-work-of-others#evaluating-the-function) |
| 8.7 | Group audits: who does the work, and who signs | Lesson | 9 | Parent and three subsidiaries, each with its auditor, and the two forms the report can take | [AUD-01555](https://cpabear.com/ref/MCQ-AUD-01555) | TBS-AUD-00065 | [Using the Work of Others](https://cpabear.com/aud/audit-evidence-and-procedures/using-the-work-of-others#group-audits), [Forming an Opinion and Reporting](https://cpabear.com/aud/completing-the-audit-and-reporting/forming-an-opinion-and-reporting#nonissuers-under-sas-149) |

### 9. Sampling

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 9.1 | Sampling: four ways a sample can mislead you | Lesson | 9 | Two by two grid of what the sample says and what is true, for controls and for balances | [AUD-00611](https://cpabear.com/ref/MCQ-AUD-00611) | TBS-AUD-00077 | [Audit Sampling Concepts](https://cpabear.com/aud/audit-sampling/audit-sampling-concepts#the-four-sampling-risks) |
| 9.2 | Attribute sampling 1: how many items to test | Worked problem | 9 | Sample size table read by row and column, then a bar that grows and shrinks with each factor | [AUD-00626](https://cpabear.com/ref/MCQ-AUD-00626) |  | [Sampling for Tests of Controls](https://cpabear.com/aud/audit-sampling/sampling-for-tests-of-controls#determining-the-sample-size) |
| 9.3 | Attribute sampling 2: did the control pass? | Worked problem | 9 | Deviation rate and its allowance stacked in a bar against the tolerable rate, for one deviation and then two | [AUD-00620](https://cpabear.com/ref/MCQ-AUD-00620) | TBS-AUD-00024 | [Sampling for Tests of Controls](https://cpabear.com/aud/audit-sampling/sampling-for-tests-of-controls#evaluating-the-results) |
| 9.4 | Monetary unit sampling: every dollar gets a number | Worked problem | 11 | Long bar of invoices with a marker at every interval, then the errors found and projected | [AUD-00642](https://cpabear.com/ref/MCQ-AUD-00642) | TBS-AUD-00025 | [Sampling for Substantive Tests](https://cpabear.com/aud/audit-sampling/sampling-for-substantive-tests#probability-proportional-to-size-pps-sampling) |
| 9.5 | Ratio, difference, and mean: project the error three ways | Worked problem | 9 | One sample projected three ways in a table, with a chart of the strata | [AUD-00647](https://cpabear.com/ref/MCQ-AUD-00647) | TBS-AUD-00038 | [Sampling for Substantive Tests](https://cpabear.com/aud/audit-sampling/sampling-for-substantive-tests#mean-per-unit-estimation) |

### 10. Cash, investments, revenue, and inventory

Real cases:

- **10.4:** Sunbeam, 1997: bill and hold sales added \$14 million to second quarter sales and \$29 million to the fourth quarter's. The SEC called the second quarter's "little more than projected orders disguised as sales" and found the fourth quarter's improper for the same reasons ([SEC order](https://www.sec.gov/litigation/admin/33-7976)).
- **10.5:** McKesson & Robbins, 1938: inventory and receivables were overstated by about \$20 million. In 1939 the profession called for physical tests of inventories and confirmation of receivables ([PCAOB speech](https://pcaobus.org/news-events/speeches/speech-detail/independent-oversight-of-the-auditing-profession-lessons-from-u-s-history_32)).

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 10.1 | Lapping and kiting: money that is in two places | Worked problem | 9 | Two bank accounts and a calendar, with one check moving between them over the year-end | [AUD-00664](https://cpabear.com/ref/MCQ-AUD-00664) |  | [Auditing Cash and Investments](https://cpabear.com/aud/auditing-specific-accounts-and-transactions/auditing-cash-and-investments#cash-fraud-schemes) |
| 10.2 | Simulation: a bank reconciliation, a cutoff statement, and four transfers | Simulation | 12 | The exam view, exhibits first |  | TBS-AUD-00078 | [Auditing Cash and Investments](https://cpabear.com/aud/auditing-specific-accounts-and-transactions/auditing-cash-and-investments#testing-the-bank-reconciliation) |
| 10.3 | Investments: test a price nobody quotes | Worked problem | 9 | Portfolio table with the evidence for each level filled in, and the hardest price recomputed | [AUD-00671](https://cpabear.com/ref/MCQ-AUD-00671) | TBS-AUD-00057 | [Auditing Cash and Investments](https://cpabear.com/aud/auditing-specific-accounts-and-transactions/auditing-cash-and-investments#investments-in-securities) |
| 10.4 | Revenue: the risk you presume is there | Worked problem | 9 | Year-end line on a calendar, with shipments and invoices on each side of it | [AUD-00684](https://cpabear.com/ref/MCQ-AUD-00684) | TBS-AUD-00076 | [Fraud Risk](https://cpabear.com/aud/audit-planning-and-risk-assessment/fraud-risk#revenue-recognition-a-presumed-fraud-risk), [Auditing Receivables and Revenue](https://cpabear.com/aud/auditing-specific-accounts-and-transactions/auditing-receivables-and-revenue#cutoff) |
| 10.5 | The inventory count: watch, test, and tie it out | Worked problem | 9 | Warehouse floor and count sheet side by side, with test counts drawn both ways | [AUD-00700](https://cpabear.com/ref/MCQ-AUD-00700) | TBS-AUD-00058 | [Auditing Inventory and Cost of Sales](https://cpabear.com/aud/auditing-specific-accounts-and-transactions/auditing-inventory-and-cost-of-sales#observing-the-physical-count) |
| 10.6 | Inventory you cannot see: warehouses, consignments, and goods in transit | Worked problem | 8 | Map of where one company's goods are, each place ruled in or out of the count | [AUD-00702](https://cpabear.com/ref/MCQ-AUD-00702) |  | [Auditing Inventory and Cost of Sales](https://cpabear.com/aud/auditing-specific-accounts-and-transactions/auditing-inventory-and-cost-of-sales#inventory-held-by-others) |
| 10.7 | Property and equipment: work the rollforward | Worked problem | 9 | Rollforward bridge from opening to closing balance, with a test hung on each step | [AUD-00719](https://cpabear.com/ref/MCQ-AUD-00719) | TBS-AUD-00029 | [Auditing Property, Plant, and Equipment](https://cpabear.com/aud/auditing-specific-accounts-and-transactions/auditing-property-plant-and-equipment#starting-with-the-rollforward) |

### 11. Liabilities, estimates, and sensitive areas

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 11.1 | The search for unrecorded liabilities | Worked problem | 9 | January payments listed beside the December payables, with the missing ones marked | [AUD-00733](https://cpabear.com/ref/MCQ-AUD-00733) | TBS-AUD-00021 | [Auditing Payables and Expenses](https://cpabear.com/aud/auditing-specific-accounts-and-transactions/auditing-payables-and-expenses#the-search-for-unrecorded-liabilities) |
| 11.2 | Debt and equity: read the contract, then test the covenant | Worked problem | 9 | Loan agreement marked up, and the covenant computed under it | [AUD-00744](https://cpabear.com/ref/MCQ-AUD-00744) | TBS-AUD-00030 | [Auditing Debt and Equity](https://cpabear.com/aud/auditing-specific-accounts-and-transactions/auditing-debt-and-equity#debt) |
| 11.3 | Accounting estimates 1: three ways to test a guess | Worked problem | 9 | Warranty reserve rebuilt three ways in columns that should meet | [AUD-00761](https://cpabear.com/ref/MCQ-AUD-00761) | TBS-AUD-00064 | [Auditing Accounting Estimates](https://cpabear.com/aud/auditing-specific-accounts-and-transactions/auditing-accounting-estimates#why-estimates-carry-risk) |
| 11.4 | Accounting estimates 2: outside the range, and always the same way | Worked problem | 9 | Number line with the auditor's range and management's point, for four estimates at once | [AUD-00768](https://cpabear.com/ref/MCQ-AUD-00768) | TBS-AUD-00037 | [Auditing Accounting Estimates](https://cpabear.com/aud/auditing-specific-accounts-and-transactions/auditing-accounting-estimates#when-managements-amount-falls-outside-the-range) |
| 11.5 | What the lawyer's letter really says | Worked problem | 9 | Lawyer's reply marked up phrase by phrase, with the accounting beside each | [AUD-00783](https://cpabear.com/ref/MCQ-AUD-00783) | TBS-AUD-00035 | [Litigation, Claims, and Assessments](https://cpabear.com/aud/auditing-specific-accounts-and-transactions/litigation-claims-and-assessments#procedures-to-detect-litigation) |
| 11.6 | Related parties: find the deal behind the deal | Worked problem | 9 | Map of a company, its owner, and the owner's family, with an undisclosed line that appears | [AUD-00796](https://cpabear.com/ref/MCQ-AUD-00796) | TBS-AUD-00063 | [Auditing Related Parties](https://cpabear.com/aud/auditing-specific-accounts-and-transactions/auditing-related-parties#who-is-a-related-party) |

### 12. Finishing the audit

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 12.1 | After year-end: adjust, disclose, or leave it out? | Worked problem | 9 | Timeline from year-end to the report, with five events sorted as they arrive | [AUD-00807](https://cpabear.com/ref/MCQ-AUD-00807) | TBS-AUD-00031 | [Subsequent Events](https://cpabear.com/aud/completing-the-audit-and-reporting/subsequent-events#two-types-of-subsequent-events) |
| 12.2 | Facts that surface after the report is signed | Worked problem | 9 | One line of dates cut at the report date and the release date, with a different duty in each stretch | [AUD-00815](https://cpabear.com/ref/MCQ-AUD-00815) | TBS-AUD-00079 | [Subsequent Events](https://cpabear.com/aud/completing-the-audit-and-reporting/subsequent-events#the-report-date-ends-the-search) |
| 12.3 | Going concern: will it last another year? | Worked problem | 9 | Cash running down month by month in a chart, then management's plan tested against it | [AUD-00838](https://cpabear.com/ref/MCQ-AUD-00838) | TBS-AUD-00032 | [Going Concern](https://cpabear.com/aud/completing-the-audit-and-reporting/going-concern#conditions-and-events-that-may-raise-substantial-doubt) |
| 12.4 | The representation letter: what management must put in writing | Worked problem | 9 | Representation letter marked up: the date, the signers, and the line that management wants to soften | [AUD-00963](https://cpabear.com/ref/MCQ-AUD-00963) | TBS-AUD-00033 | [Written Representations](https://cpabear.com/aud/completing-the-audit-and-reporting/written-representations#representations-the-auditor-must-request), [Sample Audit Letters](https://cpabear.com/aud/completing-the-audit-and-reporting/sample-audit-letters#management-representation-letter) |
| 12.5 | Add up the errors: the summary of misstatements | Worked problem | 10 | Summary schedule filled in line by line, with the total held up against materiality | [AUD-01781](https://cpabear.com/ref/MCQ-AUD-01781) | TBS-AUD-00069 | [Misstatements and Internal Control Deficiencies](https://cpabear.com/aud/completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies#types-of-misstatements) |
| 12.6 | Simulation: uncorrected misstatements and a loan covenant | Simulation | 12 | The exam view, exhibits first |  | TBS-AUD-00034 | [Misstatements and Internal Control Deficiencies](https://cpabear.com/aud/completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies#evaluating-uncorrected-misstatements) |
| 12.7 | How bad is this control problem? | Worked problem | 9 | Chart of likelihood against size, with four deficiencies plotted and one moved by a compensating control | [AUD-01787](https://cpabear.com/ref/MCQ-AUD-01787) | TBS-AUD-00013 | [Misstatements and Internal Control Deficiencies](https://cpabear.com/aud/completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies#evaluating-severity), [Communication With Management and Those Charged With Governance](https://cpabear.com/aud/ethics-professional-responsibilities-and-general-principles/communication-with-management-and-governance#communicating-deficiencies) |

### 13. The auditor's report

Real case for 13.2: Not a scandal, but the real report to mark up: the auditor's report on Apple's fiscal 2026 statements, with one critical audit matter, uncertain tax positions, and a separate report on internal control ([Form 10-K](https://s2.q4cdn.com/470004039/files/doc_earnings/2026/q4/filing/10K-Q4-2026-as-filed.pdf), pages 54 and 55).

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 13.1 | Build the auditor's report, one paragraph at a time | Worked problem | 10 | Blank letterhead that fills in section by section, with the reason for each | [AUD-00925](https://cpabear.com/ref/MCQ-AUD-00925) |  | [Audit Reports: Unmodified and Modified Opinions](https://cpabear.com/aud/completing-the-audit-and-reporting/audit-reports-unmodified-and-modified-opinions#the-unmodified-opinion), [Sample Audit Reports](https://cpabear.com/aud/completing-the-audit-and-reporting/sample-audit-reports#unmodified-opinion) |
| 13.2 | The public company report and its critical audit matters | Worked problem | 9 | A real public report marked up, then two filters that decide what becomes a critical audit matter | [AUD-00889](https://cpabear.com/ref/MCQ-AUD-00889) | TBS-AUD-00042 | [Audit Reports: Unmodified and Modified Opinions](https://cpabear.com/aud/completing-the-audit-and-reporting/audit-reports-unmodified-and-modified-opinions#the-issuer-report) |
| 13.3 | Which opinion? Material, pervasive, or neither | Worked problem | 9 | Two by two grid of cause and reach, with four cases placed in it | [AUD-00896](https://cpabear.com/ref/MCQ-AUD-00896) | TBS-AUD-00039 | [Audit Reports: Unmodified and Modified Opinions](https://cpabear.com/aud/completing-the-audit-and-reporting/audit-reports-unmodified-and-modified-opinions#modified-opinions) |
| 13.4 | Simulation: write a qualified report | Simulation | 12 | The exam view, exhibits first |  | TBS-AUD-00043 | [Audit Reports: Unmodified and Modified Opinions](https://cpabear.com/aud/completing-the-audit-and-reporting/audit-reports-unmodified-and-modified-opinions#describing-the-matter-in-the-basis-section) |
| 13.5 | Emphasis of matter or other matter? | Worked problem | 8 | Report page with an empty slot, and six paragraphs to place in it or leave out | [AUD-01893](https://cpabear.com/ref/MCQ-AUD-01893) | TBS-AUD-00040 | [Emphasis of Matter and Other Matter Paragraphs](https://cpabear.com/aud/completing-the-audit-and-reporting/emphasis-of-matter-and-other-matter-paragraphs#emphasis-of-matter-paragraphs-nonissuers) |
| 13.6 | Reporting on internal control: one weakness is enough | Worked problem | 9 | Two reports side by side, one on the statements and one on controls, with the opinions that can differ | [AUD-01015](https://cpabear.com/ref/MCQ-AUD-01015) | TBS-AUD-00080 | [Reporting on Internal Control](https://cpabear.com/aud/completing-the-audit-and-reporting/reporting-on-internal-control#the-top-down-risk-based-approach) |

### 14. Other reporting

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 14.1 | Two years, one report: comparatives and consistency | Worked problem | 9 | Two columns of years, with the auditor and the opinion on each, and a paragraph added for each change | [AUD-01058](https://cpabear.com/ref/MCQ-AUD-01058) | TBS-AUD-00047 | [Comparative Statements and Consistency](https://cpabear.com/aud/completing-the-audit-and-reporting/comparative-statements-and-consistency#what-affects-consistency) |
| 14.2 | Everything else in the annual report | Lesson | 8 | Annual report opened like a book, with each part sorted into three duties | [AUD-01078](https://cpabear.com/ref/MCQ-AUD-01078) | TBS-AUD-00046 | [Other Information in Audited Documents](https://cpabear.com/aud/completing-the-audit-and-reporting/other-information-in-audited-documents#the-auditors-responsibilities), [Supplementary Information](https://cpabear.com/aud/completing-the-audit-and-reporting/supplementary-information#comparing-the-three-categories) |
| 14.3 | Reviewing a quarter: interim reviews | Lesson | 8 | Four quarters in columns, with the margin that falls and the question it raises | [AUD-01094](https://cpabear.com/ref/MCQ-AUD-01094) |  | [Review of Interim Financial Information](https://cpabear.com/aud/completing-the-audit-and-reporting/review-of-interim-financial-information#what-a-review-is) |
| 14.4 | Cash basis, tax basis, and other special-purpose frameworks | Worked problem | 8 | Table of five frameworks, with what each adds to the report filled in | [AUD-01823](https://cpabear.com/ref/MCQ-AUD-01823) | TBS-AUD-00048 | [Special-Purpose Frameworks](https://cpabear.com/aud/completing-the-audit-and-reporting/special-purpose-frameworks#the-five-special-purpose-frameworks) |

### 15. Reviews, attestation, and government audits

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 15.1 | Preparation and compilation: no assurance, two reports or none | Worked problem | 8 | Two pages side by side, the legend on one and the report on the other, marked up | [AUD-01152](https://cpabear.com/ref/MCQ-AUD-01152) | TBS-AUD-00045 | [Accounting and Review Services](https://cpabear.com/aud/attestation-and-review-engagements/accounting-and-review-services#preparation-engagements-ar-c-70) |
| 15.2 | The review report: not aware of any changes | Worked problem | 9 | Review report marked up beside the audit report, with the words that differ | [AUD-01161](https://cpabear.com/ref/MCQ-AUD-01161) | TBS-AUD-00044 | [Accounting and Review Services](https://cpabear.com/aud/attestation-and-review-engagements/accounting-and-review-services#review-engagements-ar-c-90), [Sample Accountant's Reports](https://cpabear.com/aud/attestation-and-review-engagements/sample-accountant-reports#review-report) |
| 15.3 | Attestation: examine it or review it | Lesson | 8 | Three building blocks, subject matter, criteria, and assertion, that become a report | [AUD-01136](https://cpabear.com/ref/MCQ-AUD-01136) | TBS-AUD-00049 | [Attestation Engagements](https://cpabear.com/aud/attestation-and-review-engagements/attestation-engagements#the-building-blocks-subject-matter-criteria-and-assertions), [Sample Accountant's Reports](https://cpabear.com/aud/attestation-and-review-engagements/sample-accountant-reports#examination-report) |
| 15.4 | Agreed-upon procedures: findings, no conclusion | Worked problem | 8 | Report with bad findings struck out and rewritten as facts | [AUD-01857](https://cpabear.com/ref/MCQ-AUD-01857) | TBS-AUD-00060 | [Attestation Engagements](https://cpabear.com/aud/attestation-and-review-engagements/attestation-engagements#agreed-upon-procedures-engagements), [Sample Accountant's Reports](https://cpabear.com/aud/attestation-and-review-engagements/sample-accountant-reports#agreed-upon-procedures-report) |
| 15.5 | Reporting on compliance: three settings | Worked problem | 8 | Decision tree from who is asking to the report they get | [AUD-01238](https://cpabear.com/ref/MCQ-AUD-01238) |  | [Reporting on Compliance](https://cpabear.com/aud/attestation-and-review-engagements/reporting-on-compliance#three-settings-for-compliance-reporting) |
| 15.6 | The Yellow Book: what government audits add | Lesson | 9 | Stack of three layers, GAAS, the Yellow Book, and the single audit, each adding a report | [AUD-01197](https://cpabear.com/ref/MCQ-AUD-01197) |  | [Governmental Auditing](https://cpabear.com/aud/attestation-and-review-engagements/governmental-auditing#what-gagas-is-and-when-it-applies) |
| 15.7 | Single audits 1: pick the major programs | Worked problem | 10 | Table of federal programs worked through four steps, with the coverage percentage at the foot | [AUD-01218](https://cpabear.com/ref/MCQ-AUD-01218) | TBS-AUD-00036 | [Uniform Guidance for Single Audits](https://cpabear.com/aud/attestation-and-review-engagements/uniform-guidance-for-single-audits#when-is-a-single-audit-required) |
| 15.8 | Single audits 2: questioned costs and the schedule of findings | Worked problem | 9 | Grant spending tested item by item, with the questioned costs carried to a schedule | [AUD-01226](https://cpabear.com/ref/MCQ-AUD-01226) | TBS-AUD-00059 | [Uniform Guidance for Single Audits](https://cpabear.com/aud/attestation-and-review-engagements/uniform-guidance-for-single-audits#compliance-requirements-and-the-compliance-supplement) |

## Real cases

Ten, all from sources that were opened, and noted above with their units: Ernst & Young (2.2), KPMG (3.5), BF Borgers (3.7), Koss (5.4), HealthSouth (5.5), Dixon (6.2), Parmalat (8.4), Longtop (8.5), Sunbeam (10.4), and McKesson & Robbins (10.5). Apple's auditor's report (13.2) is a real document to read, not a case. Each needs only a sentence or two at the start of its video. Koss, HealthSouth, and Parmalat rest on SEC complaints, so a script should say "the SEC alleged", and none of the videos needs to name an individual.

## What stays in the text

These sections have no video of their own. Most are narrow rules, or a second account that is tested the same way as one that has a video:

- **Ethics and general principles:** the six principles in full, the PCAOB's ethics rule EI 1000, state boards, the details of recurring audits, and the steps a CPA takes when an employer or a client breaks a law
- **Planning and risk:** using accounting policies to find risks, engagement team roles, and the amended fraud standard (SAS 151)
- **Internal control:** the risk assessment and information parts of COSO beyond a mention, spreadsheets, cybersecurity, artificial intelligence and other new technology, SOC 2 and SOC 3 reports, and subservice organizations
- **Evidence and sampling:** the steps of an audit data analytic in full, dual-purpose tests, a client's refusal to allow a confirmation, discovery sampling, and projecting a nonstatistical sample
- **Accounts:** the allowance for credit losses, depreciation and impairment, cost of sales, equity transactions in detail, and the presentation and disclosure tests for each account
- **Reports:** key audit matters for nonissuers, explanatory paragraphs in an issuer's report, opening balances in a first audit, registration statements under the 1933 Act, and different opinions on different statements
- **Other engagements:** pro forma information, using another practitioner's work, compliance audits of government programs in detail, preparing the schedule of federal awards, and the Yellow Book's education and peer review rules
- **Simulations with no video:** TBS-AUD-00020, TBS-AUD-00041, TBS-AUD-00050, TBS-AUD-00062, TBS-AUD-00068, TBS-AUD-00070, TBS-AUD-00072. They repeat a topic that has another simulation, and a link to one can go under the same video as a second step.
