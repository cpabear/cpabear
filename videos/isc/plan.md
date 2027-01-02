# The ISC series

A series of 92 videos for the ISC section (78 original voiced videos, 13 expansion lessons in the modern Rob format, and 4.5, which teaches SQL from the beginning in that format), about 13.8 hours in total. The average is 9.0 minutes, and the longest is 11. The order follows the book, with the moves explained under Units.

- **Lesson** (30 videos): one idea, and a drawing that builds as you talk.
- **Worked problem** (62): one case, with something to look at from start to finish. A query is run, a schedule is worked, a document is marked up, or a test is carried to its conclusion.
- **Worked case**: five of the worked problems (2.5, 5.5, 9.3, 10.9, and 12.9) take one case through several rules in a row. They were simulations until January 2027, and have a company and numbers of their own now.

No video has a practice question or a simulation in it (see [WRITING.md](../WRITING.md)). The Question and Simulation columns below are for practice videos to come. 57 videos have a simulation listed.

More than half of this exam tests remembering and understanding, so the danger is a series of word lists. Every video here has a system, a document, or a timeline to draw instead, and the list of terms stays in the chapter.

Every length is what the script comes to at the usual pace of the voice, so a recording can differ a little. `list.json` is the list the build uses, and it has changed since this plan was written: where the two differ, go by `list.json`.

The questions in the Question column have short stems: a median of 47 words. 62 of the 72 are 55 words or fewer, and the longest is 76. The 10 longer ones are listed under Longer questions, near the end.

## Units

| Unit | Videos | Minutes |
|---|---:|---:|
| 0. Start here | 1 | 10 |
| 1. Infrastructure, the cloud, and ERP systems | 8 | 73 |
| 2. Availability | 6 | 54 |
| 3. Change management | 7 | 60 |
| 4. Data and databases | 5 | 44 |
| 5. SQL and combined data | 5 | 42 |
| 6. Business processes | 5 | 47 |
| 7. Laws and frameworks | 6 | 59 |
| 8. Threats and attacks | 6 | 57 |
| 9. Defenses, and how to test them | 13 | 111 |
| 10. Confidentiality, privacy, and incident response | 10 | 93 |
| 11. Planning a SOC engagement | 11 | 94 |
| 12. Testing and reporting in a SOC engagement | 9 | 85 |
| **Total** | **92** | **829** |

Seven topics leave the book's order, each so that a viewer meets the idea it rests on first, or sees two halves of one subject together:

- Patches (9.4) move from change management to the Equifax case, where one missing patch meets every other defense.
- Who attacks, and through which door (8.5), comes after the attacks themselves, so that the viewer can place them on the map.
- Attacks on passwords are taught with passwords (9.6), and security testing (9.9, 9.10) closes the unit on defenses.
- The life of a record (10.4) moves from data management to sit beside privacy, retention, and disposal.
- COSO's responses to risk and cyber insurance (10.6) are taught with what a breach costs.
- The deadlines for telling people about a breach (10.7) leave the laws and join incident response.
- What the customer must do (11.4) brings together the cloud's shared responsibility and the user controls in a SOC report. The book has them in two parts.

### Where ISC starts

AUD already has videos on controls and service organizations, from the auditor's side. An ISC video says in a sentence what AUD covered, then goes on from there:

| AUD has | ISC adds |
|---|---|
| The path of one program change (6.3) | What each test catches (3.1), matching the deployment log back to tickets (3.2), and automatic releases (3.4) |
| Record count, control total, and hash total (6.4) | Checks on a single field and totals carried from run to run (1.6) |
| Drawing a flowchart, and walking one sale (6.5, 6.6) | The same process in three notations (6.1), its bottleneck (6.2), and its gap from the written steps (6.3) |
| Two tables joined on a key (7.5) | Why keys exist (4.2), and the rows that a join drops (5.2) |
| Good design, bad design, or not in use (6.7) | The same choice under the trust services criteria, with the cause of each failure (12.1 to 12.4) |
| How a client's auditor uses a SOC 1 report (6.10) | The other side: planning, testing, and writing the report (Units 11 and 12) |
| Which opinion on financial statements (13.3) | Three opinions in one SOC 2 report (12.7) |

## Split by content area

| Area | Videos' share of the minutes | Exam range | Middle |
|---|---:|---:|---:|
| I. Information systems and data management | 41% | 35-45% | 40% |
| II. Security, confidentiality, and privacy | 41% | 35-45% | 40% |
| III. Considerations for SOC engagements | 18% | 15-25% | 20% |

The first video is left out of that split, and a video that covers tasks in two areas is divided between them. Testing controls in a SOC 2 engagement sits partly in Areas I and II of the blueprint, so Units 11 and 12 take 23% of the minutes while Area III has 18%. Every task in the ISC blueprint has at least one video. They were checked against the 2026 blueprint in `apps/web/content/`, with the one change for 2027 that the book's introduction describes: COSO's blockchain guidance is out, and blockchain is now one of the systems that an ERP system works with (1.5).

## Make these five first

They cover both formats and all three content areas, with five kinds of picture, so they will show what works before you commit to the rest.

| Video | Why |
|---|---|
| 5.2 Joins and the missing $4,000 | Tries the new code block, and shows why a query that runs can still be wrong. If the matched rows are clear here, the rest of the SQL will be |
| 2.2 Full, incremental, or differential: restore Thursday morning | One bad Thursday worked three ways, with the backups drawn as bars along the week instead of three definitions |
| 9.4 Equifax, 2017: one missed patch, and every layer behind it | A lesson told through one real case, from a government report. It tests whether an incident can carry a run of terms |
| 11.8 Polar's draft description, marked up | A document marked up line by line, the picture that most of the SOC units depend on |
| 9.3 Eight firewall rules: which ones fail? | Tests a long worked case with a list of rules, which reads well on a screen |

## A pattern for each video

[WRITING.md](../WRITING.md) has the shape of a video. In this section:

1. **Open with the topic:** what it is and what it is for, in plain words. Use one case, and say what AUD covered if the topic began there.
2. **Draw the system.** Add one part at a time as you say it. Name a term when the viewer can already see the thing it names.
3. **Make something happen to it.** A record goes missing, a server fails, or an attacker gets in. Show what the attack does and which control stops it, never how to carry it out.
4. **Come to a decision.** End with what the CPA concludes or recommends, and why the easy answer is wrong.
5. **Send them off** with the idea in one sentence, then the next video. The end screen shows the chapter and its practice, and the voice does not.

Keep one company's facts through a run of videos where the book does: Bear Co.'s sample database in 4.2, 4.5, 5.1, 5.2, and 5.3, Bear's payroll system in 11.7, and Polar's SOC 2 engagement from its draft description (11.8) through the four control cases (12.3 to 12.5).

## The videos

Question and simulation IDs are from the book. 10 of the 72 questions come from a chapter's practice set. Each source link opens the first section of a chapter that the video teaches; `videos/isc/list.json` links to all of them.

### 0. Start here

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 0.1 | How the ISC exam works and how to use this series | Lesson | 10 | One break-in and a 54-hour wait, carried through the three areas, with a strip of the five testlets |  |  | [Information Systems and Controls](https://cpabear.com/textbooks/isc#the-2027-isc-blueprint) |

### 1. Infrastructure, the cloud, and ERP systems

Real cases:

- **1.3:** Capital One, 2020: the bank agreed to an \$80 million penalty after its regulator found that it had not set up effective risk assessment before moving significant technology operations to the public cloud, and had not corrected the problems in time ([OCC](https://www.occ.gov/news-issuances/news-releases/2020/nr-occ-2020-101.html)).
- **1.6:** Public Health England, 2020: some files of positive COVID-19 tests were larger than the load process could take, and 15,841 cases were left out of the daily counts between September 25 and October 2 ([statement](https://www.gov.uk/government/news/phe-statement-on-delayed-reporting-of-covid-19-cases)).

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 1.1 | One journal entry, six layers of technology | Lesson | 9 | Stack of six layers drawn under one journal entry, with the same number changed at three of them and the log that would notice marked beside each | [ISC-00006](https://cpabear.com/ref/MCQ-ISC-00006) |  | [IT Infrastructure](https://cpabear.com/textbooks/isc/information-systems/it-infrastructure#key-components-of-it-architecture) |
| 1.2 | IaaS, PaaS, or SaaS: where the line moves | Worked problem | 9 | Stack of layers with one line between customer and provider that climbs as Polar moves in three systems, with patching and access hung on the side they belong to | [ISC-00017](https://cpabear.com/ref/MCQ-ISC-00017) | TBS-ISC-00001 | [IT Infrastructure](https://cpabear.com/textbooks/isc/information-systems/it-infrastructure#cloud-computing) |
| 1.3 | Before you move: deployment models and who governs the cloud | Lesson | 9 | Map of shared and private buildings with each company's systems placed in them, then five doors, one for each question the board asks before the move | [ISC-00011](https://cpabear.com/ref/MCQ-ISC-00011) |  | [IT Infrastructure](https://cpabear.com/textbooks/isc/information-systems/it-infrastructure#cloud-deployment-models) |
| 1.4 | One wrong price, five modules | Lesson | 8 | One order's path through five modules, with a wrong price followed downstream until it reaches the general ledger | [ISC-00028](https://cpabear.com/ref/MCQ-ISC-00028) |  | [Enterprise and Accounting Information Systems](https://cpabear.com/textbooks/isc/information-systems/enterprise-and-accounting-information-systems#enterprise-resource-planning-erp-systems) |
| 1.5 | Two companies, no paper: EDI and blockchain | Lesson | 9 | Two companies' systems joined by one line that carries an order, then a chain of four blocks in which one changed entry breaks every link after it | [ISC-00035](https://cpabear.com/ref/MCQ-ISC-00035) | TBS-ISC-00019 | [Enterprise and Accounting Information Systems](https://cpabear.com/textbooks/isc/information-systems/enterprise-and-accounting-information-systems#systems-that-interact-with-erp-and-ais) |
| 1.6 | Stop the bad record: edit checks and run-to-run totals | Worked problem | 9 | Order screen with six bad fields, each stopped by a different check, a batch whose hash total catches one mistyped number, then payroll hours carried through three runs until one card goes missing | [ISC-00045](https://cpabear.com/ref/MCQ-ISC-00045) | TBS-ISC-00052 | [Enterprise and Accounting Information Systems](https://cpabear.com/textbooks/isc/information-systems/enterprise-and-accounting-information-systems#controls-over-processing-integrity) |
| 1.7 | Servers, systems, and devices | Lesson | 10 | One online order followed through the network and three servers, a new server hardened line by line, virtual machines drawn beside containers, and an employee's own phone split into two sides |  |  | [IT Infrastructure](https://cpabear.com/textbooks/isc/information-systems/it-infrastructure#operating-systems) |
| 1.8 | Test the controls over processing | Worked problem | 10 | Water bills followed through the five steps PI1.1 to PI1.5, a program tested once and a person tested on 25 days, and three findings sorted into design and operation |  |  | [Enterprise and Accounting Information Systems](https://cpabear.com/textbooks/isc/information-systems/enterprise-and-accounting-information-systems#processing-integrity-in-a-soc-2-engagement) |

### 2. Availability

Real case for 2.3: GitLab, 2017: an engineer deleted about 300 GB from the live database by mistake. The regular backups had been failing, and the emails that said so were being rejected. The company restored a copy about six hours old ([its own account](https://about.gitlab.com/blog/2017/02/10/postmortem-of-database-outage-of-january-31/)).

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 2.1 | RTO, RPO, and MTD: two clocks from one outage | Lesson | 9 | Timeline with one outage in the middle, lost data measured to its left and hours down to its right, and three kinds of site placed by how soon they start | [ISC-00060](https://cpabear.com/ref/MCQ-ISC-00060) | TBS-ISC-00072 | [Availability](https://cpabear.com/textbooks/isc/information-systems/availability#business-resiliency-continuity-and-disaster-recovery) |
| 2.2 | Full, incremental, or differential: restore Thursday morning | Worked problem | 9 | Week of backups as bars on a timeline, each as long as what it copies, with the copies that one restore needs ringed for each plan | [ISC-00071](https://cpabear.com/ref/MCQ-ISC-00071) | TBS-ISC-00005 | [Availability](https://cpabear.com/textbooks/isc/information-systems/availability#data-backup-types) |
| 2.3 | A mirror is not a backup | Lesson | 9 | Two disks side by side as a deletion crosses from one to the other, then a third copy, somewhere else, that still has the file | [ISC-00850](https://cpabear.com/ref/MCQ-ISC-00850) |  | [Availability](https://cpabear.com/textbooks/isc/information-systems/availability#mirroring-and-replication) |
| 2.4 | What 99.9 percent allows | Worked problem | 8 | Bar of a 720-hour month with the allowed downtime cut from its end, then a line of running and repair time that gives MTBF and MTTR | [ISC-00070](https://cpabear.com/ref/MCQ-ISC-00070) | TBS-ISC-00053 | [Availability](https://cpabear.com/textbooks/isc/information-systems/availability#measures-of-system-availability) |
| 2.5 | One flooded server room, worked from start to finish | Worked problem | 9 | Line of one Thursday's backups with the lost ones gone gray, then the hours of the recovery laid end to end against the RTO |  | TBS-ISC-00063 | [Availability](https://cpabear.com/textbooks/isc/information-systems/availability#business-impact-analysis-bia) |
| 2.6 | Test the availability controls | Worked problem | 10 | Columns of server use, day by day, that fill up before the new servers come, then 40 nights of backups with three failures, and the record of a restore that came back 150 rows short |  |  | [Availability](https://cpabear.com/textbooks/isc/information-systems/availability#availability-controls-in-a-soc-2-engagement) |

### 3. Change management

Real cases:

- **3.3:** TSB, 2018: the bank moved its customers to a new platform in what was mostly a single event. The data arrived, but the platform failed, and normal service took until December. Two regulators fined it a total of £48.65 million in 2022 ([FCA](https://www.fca.org.uk/news/press-releases/tsb-fined-48m-operational-resilience-failings)).
- **3.4:** Knight Capital, 2012: new code was copied to seven of eight servers, and no one checked. In about 45 minutes the firm sent millions of orders and lost more than \$460 million ([SEC](https://www.sec.gov/newsroom/press-releases/2013-222), and [its order](https://www.sec.gov/files/litigation/admin/2013/34-70694.pdf)). The firm settled without admitting or denying the findings.

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 3.1 | Four tests, and the bug each one catches | Lesson | 9 | Strip of three environments with four bugs moving along it, each stopped by a different test before production | [ISC-00090](https://cpabear.com/ref/MCQ-ISC-00090) | TBS-ISC-00007 | [Change Management](https://cpabear.com/textbooks/isc/information-systems/change-management#environments) |
| 3.2 | The deployment with no ticket | Worked problem | 9 | Change tickets on the left and the system's own deployment log on the right, joined by lines until two log entries have nothing to join | [ISC-00085](https://cpabear.com/ref/MCQ-ISC-00085) | TBS-ISC-00008 | [Change Management](https://cpabear.com/textbooks/isc/information-systems/change-management#purpose-of-change-management) |
| 3.3 | Direct, parallel, phased, or pilot: switching systems | Lesson | 9 | Old and new systems as bands on a timeline, drawn four ways, then the conversion totals for 4,800 invoices filled in line by line | [ISC-00109](https://cpabear.com/ref/MCQ-ISC-00109) | TBS-ISC-00073 | [Change Management](https://cpabear.com/textbooks/isc/information-systems/change-management#system-conversion-approaches) |
| 3.4 | Many small releases: the gates in a CI/CD pipeline | Lesson | 8 | Pipeline from left to right with a gate after each stage, then eight servers in a row, one of them still running the old code | [ISC-00113](https://cpabear.com/ref/MCQ-ISC-00113) | TBS-ISC-00064 | [Change Management](https://cpabear.com/textbooks/isc/information-systems/change-management#continuous-integration-and-continuous-deployment-cicd) |
| 3.5 | The setting that switched off a control | Worked problem | 8 | Price differences on a set of invoices plotted as dots, with the tolerance line drawn at 2 percent and then where the auditor found it, at 20 | [ISC-00101](https://cpabear.com/ref/MCQ-ISC-00101) | TBS-ISC-00009 | [Change Management](https://cpabear.com/textbooks/isc/information-systems/change-management#configuration-parameters) |
| 3.6 | Patches, emergencies, and small IT teams | Worked problem | 9 | Grid of 80 computers after a patch, four laptops and an X-ray machine still without it, then a night emergency on a timeline, 21 emergencies among 60 changes, and two lists of one month's changes side by side |  |  | [Change Management](https://cpabear.com/textbooks/isc/information-systems/change-management#when-a-patch-cannot-be-applied) |
| 3.7 | Follow one change from request to release | Worked problem | 8 | One ticket followed through five stops along the top, each with its record and one with none, then a late approval on a timeline and three totals before and after the bills are moved |  |  | [Change Management](https://cpabear.com/textbooks/isc/information-systems/change-management#walking-through-the-change-management-process) |

### 4. Data and databases

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 4.1 | A star with a sale in the middle: warehouses and schemas | Lesson | 10 | One sales table with four tables joined round it as a star, one point then split to make a snowflake, beside the lake the raw data came from | [ISC-00122](https://cpabear.com/ref/MCQ-ISC-00122) | TBS-ISC-00013 | [Data Management](https://cpabear.com/textbooks/isc/data-management#data-extraction-methods-and-techniques) |
| 4.2 | Keys, and the invoice with no customer | Worked problem | 9 | Bear's customer and invoice tables side by side, with a line from each invoice to its customer and one line that ends nowhere | [ISC-00164](https://cpabear.com/ref/MCQ-ISC-00164) |  | [Relational Databases](https://cpabear.com/textbooks/isc/data-management/relational-databases#the-sample-database) |
| 4.3 | One spreadsheet becomes three tables: normalization | Worked problem | 8 | One wide table with its repeated facts ringed, cut into smaller tables one normal form at a time | [ISC-00204](https://cpabear.com/ref/MCQ-ISC-00204) |  | [Normalization and Database Review](https://cpabear.com/textbooks/isc/data-management/normalization-and-database-review#normalization) |
| 4.4 | What the dictionary says and what the rows say | Worked problem | 8 | Polar's data dictionary above its rows, with a mark on each row that breaks a rule and the rule it breaks lit above it | [ISC-00211](https://cpabear.com/ref/MCQ-ISC-00211) | TBS-ISC-00012 | [Relational Databases](https://cpabear.com/textbooks/isc/data-management/relational-databases#the-data-dictionary), [Normalization and Database Review](https://cpabear.com/textbooks/isc/data-management/normalization-and-database-review#examining-a-databases-structure) |
| 4.5 | SQL from the beginning: your first queries | Lesson | 9 | Bear Co.'s customers tested one row at a time by a `WHERE` line, eight invoices that run along lines into three piles, and a bridge from the three totals to the whole table's |  |  | [SQL Queries](https://cpabear.com/textbooks/isc/data-management/sql-queries#sql-from-the-beginning), [SQL Joins and Query Review](https://cpabear.com/textbooks/isc/data-management/sql-joins-and-query-review#your-first-join) |

### 5. SQL and combined data

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 5.1 | Read a query in the order it runs | Worked problem | 9 | Query in a code block with a number beside each clause, and eight invoices that drop out and gather into groups as each number lights | [ISC-00228](https://cpabear.com/ref/MCQ-ISC-00228) | TBS-ISC-00011 | [SQL Queries](https://cpabear.com/textbooks/isc/data-management/sql-queries#reading-a-select-query) |
| 5.2 | Joins and the missing \$4,000 | Worked problem | 8 | Two tables matched row by row, then a bridge from \$110,000 of open invoices down to the \$106,000 that the join returns | [ISC-00248](https://cpabear.com/ref/MCQ-ISC-00248) | TBS-ISC-00074 | [SQL Joins and Query Review](https://cpabear.com/textbooks/isc/data-management/sql-joins-and-query-review#combining-tables-with-joins) |
| 5.3 | The query ran. Is the answer right? | Worked problem | 9 | Three queries in code blocks with one line marked in each, beside the rows that the line lost: the credits, the blank limits, and the addresses typed two ways | [ISC-00267](https://cpabear.com/ref/MCQ-ISC-00267) |  | [SQL Joins and Query Review](https://cpabear.com/textbooks/isc/data-management/sql-joins-and-query-review#examining-a-query-for-relevance-and-completeness), [SQL Queries](https://cpabear.com/textbooks/isc/data-management/sql-queries#filtering-rows-with-where) |
| 5.4 | Two sales systems, one customer list | Worked problem | 8 | Two customer lists as overlapping circles with 40 shared customers, then a bar of \$10,000,000 rebuilt from both and found \$200,000 short | [ISC-00133](https://cpabear.com/ref/MCQ-ISC-00133) | TBS-ISC-00014 | [Data Management](https://cpabear.com/textbooks/isc/data-management#data-integration) |
| 5.5 | Two queries, one question: pick the right one | Worked problem | 8 | Two queries side by side with the one line that differs marked in each, and the rows that each one brings back from the same eight sales |  | TBS-ISC-00017 | [SQL Joins and Query Review](https://cpabear.com/textbooks/isc/data-management/sql-joins-and-query-review#combining-tables-with-joins) |

### 6. Business processes

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 6.1 | One invoice, drawn three ways | Lesson | 10 | The same invoice match drawn as a flowchart, a data flow diagram, and a BPMN diagram, with what each one leaves out marked | [ISC-00295](https://cpabear.com/ref/MCQ-ISC-00295) |  | [Business Process Models](https://cpabear.com/textbooks/isc/data-management/business-process-models#the-running-case) |
| 6.2 | Find the step that holds up the rest | Worked problem | 9 | Columns for what three steps can handle in an hour, the lowest one capping the flow, then a 2,400-minute bar with 12 minutes of work in it | [ISC-00299](https://cpabear.com/ref/MCQ-ISC-00299) | TBS-ISC-00015 | [Business Process Models](https://cpabear.com/textbooks/isc/data-management/business-process-models#reading-a-model-for-improvements) |
| 6.3 | The process on paper and the process in the room | Worked problem | 9 | Polar's written steps and the steps seen on the floor in two strips, joined where they match and marked where they part | [ISC-00308](https://cpabear.com/ref/MCQ-ISC-00308) | TBS-ISC-00061 | [Reconciling and Improving Processes](https://cpabear.com/textbooks/isc/data-management/reconciling-and-improving-processes#reconciling-the-observed-process-to-the-documented-process) |
| 6.4 | A robot, a setting, or somebody else? | Worked problem | 9 | Three columns of cost and saving, one for each option, that net to a three-year figure, with the control each one changes named under it | [ISC-00048](https://cpabear.com/ref/MCQ-ISC-00048) | TBS-ISC-00062 | [Reconciling and Improving Processes](https://cpabear.com/textbooks/isc/data-management/reconciling-and-improving-processes#choosing-improvements), [Enterprise and Accounting Information Systems](https://cpabear.com/textbooks/isc/information-systems/enterprise-and-accounting-information-systems#improving-the-performance-of-an-ais) |
| 6.5 | The process on paper, and what staff do | Worked problem | 10 | One clerk who can both enter a bill and pay it, an event log with the same user on both lines, the paths of 3,000 bills with 42 that one clerk handled alone, and a table that turns a \$33,000 loss into \$75,000 once the discounts are counted |  |  | [Enterprise and Accounting Information Systems](https://cpabear.com/textbooks/isc/information-systems/enterprise-and-accounting-information-systems#reconciling-actual-processes-to-documented-procedures) |

### 7. Laws and frameworks

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 7.1 | Who HIPAA covers, and what it lets out | Worked problem | 11 | Map of a clinic with a patient's record leaving for seven places, each line ruled free, limited, or barred until the patient signs | [ISC-00344](https://cpabear.com/ref/MCQ-ISC-00344) | TBS-ISC-00021 | [HIPAA, GDPR, and PCI DSS](https://cpabear.com/textbooks/isc/regulations-standards-and-frameworks#hipaa) |
| 7.2 | GDPR on a sign-up form | Lesson | 10 | Map that rules three companies in or out by where their customers are, then a sign-up form marked with the principle each field breaks | [ISC-00352](https://cpabear.com/ref/MCQ-ISC-00352) |  | [HIPAA, GDPR, and PCI DSS](https://cpabear.com/textbooks/isc/regulations-standards-and-frameworks#gdpr) |
| 7.3 | Follow the card: PCI DSS | Lesson | 9 | Path of one card number through a store's network, the six goals placed along it, and a line drawn round everything in scope | [ISC-00364](https://cpabear.com/ref/MCQ-ISC-00364) |  | [HIPAA, GDPR, and PCI DSS](https://cpabear.com/textbooks/isc/regulations-standards-and-frameworks#pci-dss) |
| 7.4 | Where you are and where you want to be: the NIST CSF | Worked problem | 10 | Six functions in columns, each with today's level and the target, and the gaps shaded, then two overlapping circles for security and privacy risk | [ISC-00384](https://cpabear.com/ref/MCQ-ISC-00384) |  | [NIST, CIS, and COBIT Frameworks](https://cpabear.com/textbooks/isc/regulations-standards-and-frameworks/nist-cis-and-cobit#nist-cybersecurity-framework-csf) |
| 7.5 | From a goal to a control: SP 800-53 and the CIS Controls | Lesson | 9 | One control with its blanks filled in by two companies, then a grid of the 18 CIS Controls that lights up in groups | [ISC-00401](https://cpabear.com/ref/MCQ-ISC-00401) |  | [NIST, CIS, and COBIT Frameworks](https://cpabear.com/textbooks/isc/regulations-standards-and-frameworks/nist-cis-and-cobit#nist-sp-800-53) |
| 7.6 | COBIT 2019: the board at the top of the page | Lesson | 10 | Goals cascading down four levels, from what the shareholders need to one job in the IT department, then the frameworks placed level by level | [ISC-00414](https://cpabear.com/ref/MCQ-ISC-00414) |  | [NIST, CIS, and COBIT Frameworks](https://cpabear.com/textbooks/isc/regulations-standards-and-frameworks/nist-cis-and-cobit#cobit-2019) |

### 8. Threats and attacks

Real case for 8.4: Target, 2013: attackers used credentials stolen from a heating and cooling vendor and took about 40 million card numbers. The report says that Target appears to have missed several automated warnings ([Senate committee staff report](https://www.commerce.senate.gov/services/files/24d3c229-4f2f-405d-b8db-a3a67f183883)). The whole video follows this case.

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 8.1 | The email from the chief financial officer | Worked problem | 10 | Email marked up with the signs that it is false, then the same request made by phone and on a video call, as one firm got it in 2024 | [ISC-00459](https://cpabear.com/ref/MCQ-ISC-00459) |  | [Threats and Attacks](https://cpabear.com/textbooks/isc/security/threats-and-attacks#types-of-attacks) |
| 8.2 | One office, four kinds of malware | Lesson | 9 | The same six computers drawn four times, with each kind of malware arriving and spreading in its own way, then WannaCry in 2017 | [ISC-00432](https://cpabear.com/ref/MCQ-ISC-00432) |  | [Threats and Attacks](https://cpabear.com/textbooks/isc/security/threats-and-attacks#types-of-attacks) |
| 8.3 | What the program took on trust: attack techniques | Lesson | 10 | Four small drawings of one online shop, each with the thing it trusted marked: the text, the length, the order of two steps, and the date of a message | [ISC-00443](https://cpabear.com/ref/MCQ-ISC-00443) |  | [Threats and Attacks](https://cpabear.com/textbooks/isc/security/threats-and-attacks#types-of-attacks) |
| 8.4 | The stages of an attack: Target, 2013 | Lesson | 9 | Strip of six stages filled in from a public report, with a mark at each stage where a control or a warning could have ended it | [ISC-00445](https://cpabear.com/ref/MCQ-ISC-00445) | TBS-ISC-00023 | [Threats and Attacks](https://cpabear.com/textbooks/isc/security/threats-and-attacks#stages-of-a-cyber-attack) |
| 8.5 | Who attacks Grizzly Inc., and through which door? | Worked problem | 9 | Map of Grizzly Inc.'s network with a door for vendors, customers, the cloud, phones, and connected devices, and a different attacker placed at each | [ISC-00427](https://cpabear.com/ref/MCQ-ISC-00427) | TBS-ISC-00024 | [Threats and Attacks](https://cpabear.com/textbooks/isc/security/threats-and-attacks#types-of-threat-agents) |
| 8.6 | Cloud, IoT, and phones: model the threats | Worked problem | 10 | An ice cream company's three ways in: a backup that nobody made, a freezer sensor on a flat network and then on its own, and a phone on an evil twin, then four questions and STRIDE for its new app |  |  | [Threats and Attacks](https://cpabear.com/textbooks/isc/security/threats-and-attacks#cloud-iot-and-mobile-risks) |

### 9. Defenses, and how to test them

Real cases:

- **9.4:** Equifax, 2017: a patch notice went to an out-of-date list, a scan missed the flaw, an expired certificate left traffic uninspected, and nothing divided the network. The attackers stayed 76 days and reached the data of at least 145.5 million people ([GAO-18-559](https://www.gao.gov/products/gao-18-559)). The whole video follows this case.
- **9.6:** The SEC's own X account, 2024: someone took over the phone number tied to the account and reset the password. Multi-factor authentication had been turned off at the staff's request six months earlier ([SEC statement](https://www.sec.gov/secgov-x-account)).

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 9.1 | One request meets the firewall | Worked problem | 9 | Path of three requests down a list of rules in a code block, each stopped or passed at one line, then the line where a second firewall reads the content | [ISC-00473](https://cpabear.com/ref/MCQ-ISC-00473) |  | [Security Mitigation](https://cpabear.com/textbooks/isc/security/mitigation#protecting-networks-and-remote-access) |
| 9.2 | How far does one infected laptop get? | Lesson | 8 | The same office network drawn flat and then in segments, with the reach of one infected laptop shaded in each | [ISC-00496](https://cpabear.com/ref/MCQ-ISC-00496) | TBS-ISC-00076 | [Security Mitigation](https://cpabear.com/textbooks/isc/security/mitigation#protecting-networks-and-remote-access) |
| 9.3 | Eight firewall rules: which ones fail? | Worked problem | 11 | Eight rules read against a map and a standard, then two requests walked down the list, where one rule never runs |  | TBS-ISC-00055 | [Security Mitigation](https://cpabear.com/textbooks/isc/security/mitigation#protecting-networks-and-remote-access) |
| 9.4 | Equifax, 2017: one missed patch, and every layer behind it | Lesson | 9 | Row of layers between the attacker and the data, with a hole opened in each from the public report until a line runs all the way through | [ISC-00477](https://cpabear.com/ref/MCQ-ISC-00477) | TBS-ISC-00028 | [Security Mitigation](https://cpabear.com/textbooks/isc/security/mitigation#vulnerability-management), [Change Management](https://cpabear.com/textbooks/isc/information-systems/change-management#patch-management) |
| 9.5 | Prevent, detect, correct: one ransomware night | Worked problem | 8 | Timeline of one night at Bear with each control placed before, during, or after, and a log with one odd line in a code block | [ISC-00486](https://cpabear.com/ref/MCQ-ISC-00486) | TBS-ISC-00025 | [Security Mitigation](https://cpabear.com/textbooks/isc/security/mitigation#preventive-detective-and-corrective-controls) |
| 9.6 | Passwords fail: factors, codes, and keys | Worked problem | 8 | Grid of accounts against guesses, filled along a row and then down a column so that no account locks, then three kinds of proof added one at a time | [ISC-00489](https://cpabear.com/ref/MCQ-ISC-00489) | TBS-ISC-00066 | [Security Mitigation](https://cpabear.com/textbooks/isc/security/mitigation#identification-and-authentication), [Threats and Attacks](https://cpabear.com/textbooks/isc/security/threats-and-attacks#types-of-attacks) |
| 9.7 | Who decides who gets in? DAC, RBAC, and MAC | Worked problem | 8 | Grid of five people against five files, filled in three times by three different deciders | [ISC-00505](https://cpabear.com/ref/MCQ-ISC-00505) | TBS-ISC-00027 | [Security Mitigation](https://cpabear.com/textbooks/isc/security/mitigation#least-privilege-zero-trust-allowlisting-and-need-to-know) |
| 9.8 | Your phone, our data: the acceptable use policy | Worked problem | 9 | One-page policy marked up where it says nothing about personal phones, with the missing sentence written in at each mark | [ISC-00501](https://cpabear.com/ref/MCQ-ISC-00501) |  | [Security Mitigation](https://cpabear.com/textbooks/isc/security/mitigation#technology-acceptable-use-policies) |
| 9.9 | Is 95 percent of the staff trained? | Worked problem | 8 | The training system's list and the HR roster side by side, then two bars, 285 of 300 and 285 of 330, with the 30 missing people in green, and a sample of start and finish dates | [ISC-00507](https://cpabear.com/ref/MCQ-ISC-00507) | TBS-ISC-00031 | [Security Testing](https://cpabear.com/textbooks/isc/security/security-testing#security-awareness-training-programs) |
| 9.10 | Write one finding, in five parts | Worked problem | 8 | Report page that fills in one part at a time, then the finding placed on a grid of likelihood against impact beside a second one | [ISC-01074](https://cpabear.com/ref/MCQ-ISC-01074) | TBS-ISC-00030 | [Security Testing](https://cpabear.com/textbooks/isc/security/security-testing#security-assessment-reports) |
| 9.11 | Wireless networks, VPNs, and hardened machines | Lesson | 9 | The ways into a dental clinic's network, closed one at a time: a visitor on the Wi-Fi, two paths from a laptop with split tunneling, and a new server's settings before and after hardening |  |  | [Security Mitigation](https://cpabear.com/textbooks/isc/security/mitigation#wireless-network-security) |
| 9.12 | What the logs show | Worked problem | 8 | Six lines from one night's logs read one at a time, the same four steps on a timeline, and a detection system beside the traffic against a prevention system in its path |  |  | [Security Mitigation](https://cpabear.com/textbooks/isc/security/mitigation#log-analysis-and-siem) |
| 9.13 | Scans, penetration tests, and deadlines | Worked problem | 8 | The path a hired tester took from an old server to payroll, three boxes for what the testers know, and four findings measured in days against a 15-day line |  |  | [Security Testing](https://cpabear.com/textbooks/isc/security/security-testing#using-vulnerability-scans-and-penetration-tests) |

### 10. Confidentiality, privacy, and incident response

Real cases:

- **10.4:** Morgan Stanley Smith Barney, 2022: the firm hired a moving company to retire its old devices, and some were resold on an auction site with customer data still on them. It paid a \$35 million penalty without admitting or denying the findings ([SEC](https://www.sec.gov/newsroom/press-releases/2022-168)).
- **10.8:** Change Healthcare, 2024: by its parent company's account, criminals used stolen credentials on a remote access portal that had no multi-factor authentication. Ransomware followed nine days later, and the company cut the connection to keep it from spreading ([testimony to the Senate Finance Committee](https://www.finance.senate.gov/imo/media/doc/0501_witty_testimony.pdf)).

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 10.1 | Two keys: seal it or sign it | Lesson | 10 | Two people and two pairs of keys, with one message locked by one key and opened by the other, drawn once to keep it secret and once to prove who sent it | [ISC-00537](https://cpabear.com/ref/MCQ-ISC-00537) | TBS-ISC-00058 | [Confidentiality and Privacy](https://cpabear.com/textbooks/isc/confidentiality-privacy-and-incident-response/confidentiality-and-privacy#encryption-fundamentals) |
| 10.2 | One card number, five disguises | Worked problem | 9 | Table with one card number written five ways, and a column for who can turn it back filled in line by line | [ISC-00539](https://cpabear.com/ref/MCQ-ISC-00539) | TBS-ISC-00033 | [Confidentiality and Privacy](https://cpabear.com/textbooks/isc/confidentiality-privacy-and-incident-response/confidentiality-and-privacy#encryption-fundamentals) |
| 10.3 | What a data loss tool can and cannot see | Worked problem | 8 | Office plan with five ways out and one customer file trying each, stopped at some and gone through others | [ISC-00549](https://cpabear.com/ref/MCQ-ISC-00549) | TBS-ISC-00035 | [Confidentiality and Privacy](https://cpabear.com/textbooks/isc/confidentiality-privacy-and-incident-response/confidentiality-and-privacy#data-loss-prevention-dlp) |
| 10.4 | One customer record, from sign-up to shredder | Lesson | 9 | Timeline of one customer's record from collection to destruction, with a hold that stretches one stretch of it and a disk that leaves the building | [ISC-00882](https://cpabear.com/ref/MCQ-ISC-00882) | TBS-ISC-00034 | [Confidentiality and Privacy](https://cpabear.com/textbooks/isc/confidentiality-privacy-and-incident-response/confidentiality-and-privacy#controls-over-confidential-and-personal-data), [Data Management](https://cpabear.com/textbooks/isc/data-management#the-data-life-cycle) |
| 10.5 | Delete my data: one request, three weeks | Worked problem | 9 | Calendar of one request from March 3 to March 24, each day checked against the written procedure, beside two circles for private and confidential | [ISC-01096](https://cpabear.com/ref/MCQ-ISC-01096) | TBS-ISC-00077 | [Confidentiality and Privacy](https://cpabear.com/textbooks/isc/confidentiality-privacy-and-incident-response/confidentiality-and-privacy#confidentiality-and-privacy-compared) |
| 10.6 | What a breach costs, and who pays | Worked problem | 11 | Bar for the expected loss a year that a control cuts from \$200,000 to \$80,000, then the cost of one breach split between Polar and its insurer | [ISC-01102](https://cpabear.com/ref/MCQ-ISC-01102) | TBS-ISC-00040 | [Confidentiality and Privacy](https://cpabear.com/textbooks/isc/confidentiality-privacy-and-incident-response/confidentiality-and-privacy#financial-and-operational-implications-of-a-data-breach), [Security Mitigation](https://cpabear.com/textbooks/isc/security/mitigation#coso-frameworks-for-cyber-risk), [Incident Response](https://cpabear.com/textbooks/isc/confidentiality-privacy-and-incident-response/incident-response#cyber-insurance) |
| 10.7 | One breach, three clocks | Worked problem | 9 | Three timelines that start at the same Monday morning and run to three different deadlines | [ISC-00584](https://cpabear.com/ref/MCQ-ISC-00584) | TBS-ISC-00037 | [HIPAA, GDPR, and PCI DSS](https://cpabear.com/textbooks/isc/regulations-standards-and-frameworks#one-organization-under-all-three), [Incident Response](https://cpabear.com/textbooks/isc/confidentiality-privacy-and-incident-response/incident-response#notification-deadlines-the-plan-must-track) |
| 10.8 | The night the plan was tested | Worked problem | 9 | Funnel from 10,000 events to one incident, then the plan's hours above the real hours on one timeline, with each miss marked | [ISC-00579](https://cpabear.com/ref/MCQ-ISC-00579) | TBS-ISC-00038 | [Incident Response](https://cpabear.com/textbooks/isc/confidentiality-privacy-and-incident-response/incident-response#security-events-and-security-incidents) |
| 10.9 | Did they follow their own plan? | Worked problem | 10 | One break-in at Kodiak Bikes, with each promise in its response plan on a timeline beside what the records show, then a table of results and the two kinds of finding |  | TBS-ISC-00039 | [Incident Response](https://cpabear.com/textbooks/isc/confidentiality-privacy-and-incident-response/incident-response#the-incident-response-plan) |
| 10.10 | Walk through a privacy process | Worked problem | 9 | One gym member's details followed from P1 to P8: a sign-up form, a "no" that a nightly copy leaves out, a request answered in 19 days, two lists of vendors, and a fork that sorts each finding |  |  | [Confidentiality and Privacy](https://cpabear.com/textbooks/isc/confidentiality-privacy-and-incident-response/confidentiality-and-privacy#privacy-p1-p8) |

### 11. Planning a SOC engagement

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 11.1 | Four readers, four reports | Lesson | 9 | Decision tree that starts from who is asking and what they need to know, with four people sent down it to four different reports | [ISC-00608](https://cpabear.com/ref/MCQ-ISC-00608) | TBS-ISC-00042 | [Planning and Performing SOC Engagements](https://cpabear.com/textbooks/isc/soc-engagements/planning-and-performing-soc-engagements#the-parties) |
| 11.2 | The trust services criteria, drawn as a tree | Lesson | 8 | Trunk of nine common criteria with four branches, and three of Polar's promises to customers hung where they belong | [ISC-00613](https://cpabear.com/ref/MCQ-ISC-00613) | TBS-ISC-00041 | [Planning and Performing SOC Engagements](https://cpabear.com/textbooks/isc/soc-engagements/planning-and-performing-soc-engagements#the-trust-services-criteria) |
| 11.3 | Vendor or subservice organization? | Worked problem | 8 | Chain of Bear, its data center, and its cleaning company, with the line round the report drawn twice, once with the data center inside | [ISC-00627](https://cpabear.com/ref/MCQ-ISC-00627) | TBS-ISC-00043 | [Planning and Performing SOC Engagements](https://cpabear.com/textbooks/isc/soc-engagements/planning-and-performing-soc-engagements#subservice-organizations), [Reporting on SOC Engagements](https://cpabear.com/textbooks/isc/soc-engagements/reporting-on-soc-engagements#reporting-under-the-carve-out-and-inclusive-methods) |
| 11.4 | The controls that are left for you | Worked problem | 8 | One control objective as a wall built from three sets of blocks, the provider's, its host's, and the customer's, that falls short when one is left out | [ISC-01137](https://cpabear.com/ref/MCQ-ISC-01137) | TBS-ISC-00044 | [Planning and Performing SOC Engagements](https://cpabear.com/textbooks/isc/soc-engagements/planning-and-performing-soc-engagements#complementary-user-entity-controls-cuecs), [IT Infrastructure](https://cpabear.com/textbooks/isc/information-systems/it-infrastructure#the-shared-responsibility-model), [Reporting on SOC Engagements](https://cpabear.com/textbooks/isc/soc-engagements/reporting-on-soc-engagements#the-effect-of-cuecs-on-the-report) |
| 11.5 | Can this firm take the job? | Worked problem | 8 | Service auditor, client, vendor, and customers as four points, with a line drawn wherever the auditor must be independent and a past project that cuts one | [ISC-01127](https://cpabear.com/ref/MCQ-ISC-01127) | TBS-ISC-00050 | [Planning and Performing SOC Engagements](https://cpabear.com/textbooks/isc/soc-engagements/planning-and-performing-soc-engagements#accepting-the-engagement) |
| 11.6 | After the period ends | Worked problem | 8 | Timeline from the last day of the period to the report and beyond, with four discoveries placed on it and a different duty in each stretch | [ISC-01143](https://cpabear.com/ref/MCQ-ISC-01143) | TBS-ISC-00060 | [Planning and Performing SOC Engagements](https://cpabear.com/textbooks/isc/soc-engagements/planning-and-performing-soc-engagements#managements-written-representations) |
| 11.7 | Inside the line, or outside it? | Worked problem | 9 | Drawing of Bear's payroll system with a boundary round it and ten items placed inside or outside in turn | [ISC-00691](https://cpabear.com/ref/MCQ-ISC-00691) | TBS-ISC-00069 | [The System Description](https://cpabear.com/textbooks/isc/soc-engagements/the-system-description#what-the-description-is-and-who-relies-on-it) |
| 11.8 | Polar's draft description, marked up | Worked problem | 10 | Draft description read one line at a time beside what the auditors found, with the criterion that each line breaks, and the four kinds of mistake | [ISC-00671](https://cpabear.com/ref/MCQ-ISC-00671) | TBS-ISC-00049 | [Evaluating the System Description](https://cpabear.com/textbooks/isc/soc-engagements/evaluating-the-system-description#comparing-the-description-to-the-criteria), [The System Description](https://cpabear.com/textbooks/isc/soc-engagements/the-system-description#the-soc-2-description-criteria-one-by-one) |
| 11.9 | Where does a complaint go? | Worked problem | 8 | Path of three reports, from a customer, a clerk, and a worried employee, to the person who acts, with the one that goes around the boss | [ISC-01138](https://cpabear.com/ref/MCQ-ISC-01138) |  | [Planning and Performing SOC Engagements](https://cpabear.com/textbooks/isc/soc-engagements/planning-and-performing-soc-engagements#reporting-mechanisms-for-failures-incidents-concerns-and-complaints), [The System Description](https://cpabear.com/textbooks/isc/soc-engagements/the-system-description#managements-process-for-preparing-the-description) |
| 11.10 | The nine description criteria | Lesson | 9 | Description of Bear Co.'s payroll system written one criterion at a time, DC1 to DC9, with the questions that a buyer of a house would ask |  |  | [The System Description](https://cpabear.com/textbooks/isc/soc-engagements/the-system-description#the-soc-2-description-criteria-one-by-one) |
| 11.11 | Before the SOC work starts | Worked problem | 9 | Polar Inc.'s first SOC 2 report, from the phone call to the signature: a practice run, independence, the written assertion, one miss in 50 that matters, and the last letter |  |  | [Planning and Performing SOC Engagements](https://cpabear.com/textbooks/isc/soc-engagements/planning-and-performing-soc-engagements#managements-assertions) |

### 12. Testing and reporting in a SOC engagement

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 12.1 | Bad design, or a bad day? | Worked problem | 10 | Decision tree from one failed test to its cause, with four findings from Polar sent down it | [ISC-00527](https://cpabear.com/ref/MCQ-ISC-00527) |  | [Evaluating SOC 2® Controls](https://cpabear.com/textbooks/isc/soc-engagements/evaluating-soc-2-controls#design-and-operation), [Security Testing](https://cpabear.com/textbooks/isc/security/security-testing#evaluating-security-controls-in-a-soc-2-engagement) |
| 12.2 | One failure in 25: what now? | Worked problem | 9 | Grid of 25 boxes with one marked, a second grid of 40, and a table of sample sizes with the failures each one can bear | [ISC-00745](https://cpabear.com/ref/MCQ-ISC-00745) | TBS-ISC-00046 | [Evaluating SOC 2® Controls](https://cpabear.com/textbooks/isc/soc-engagements/evaluating-soc-2-controls#investigating-deviations), [Planning and Performing SOC Engagements](https://cpabear.com/textbooks/isc/soc-engagements/planning-and-performing-soc-engagements#testing-operating-effectiveness) |
| 12.3 | The bank file nobody counted, and the restore nobody ran | Worked problem | 9 | Row of numbered bank files with gaps in it, then a year in quarters with one restore test missing, each carried to a conclusion | [ISC-00083](https://cpabear.com/ref/MCQ-ISC-00083) | TBS-ISC-00006 | [SOC 2® Control Cases](https://cpabear.com/textbooks/isc/soc-engagements/soc-2-control-cases#case-1-processing-integrity), [Availability](https://cpabear.com/textbooks/isc/information-systems/availability#availability-controls-in-a-soc-2-engagement), [Enterprise and Accounting Information Systems](https://cpabear.com/textbooks/isc/information-systems/enterprise-and-accounting-information-systems#processing-integrity-in-a-soc-2-engagement) |
| 12.4 | Twenty-five leavers and one bad month | Worked problem | 9 | Twenty-five leavers as dots on a calendar, plotted by how long their access stayed open, until the late ones turn out to sit together | [ISC-01184](https://cpabear.com/ref/MCQ-ISC-01184) | TBS-ISC-00068 | [SOC 2® Control Cases](https://cpabear.com/textbooks/isc/soc-engagements/soc-2-control-cases#case-3-security), [Evaluating SOC 2® Controls](https://cpabear.com/textbooks/isc/soc-engagements/evaluating-soc-2-controls#investigating-deviations) |
| 12.5 | Deleted on the screen, alive on the backup | Worked problem | 9 | Bars for how long each customer's data stayed, against a line at the promised day, with two bars that have a reason to run past it | [ISC-00779](https://cpabear.com/ref/MCQ-ISC-00779) | TBS-ISC-00036 | [SOC 2® Control Cases](https://cpabear.com/textbooks/isc/soc-engagements/soc-2-control-cases#case-4-confidentiality-and-privacy), [Confidentiality and Privacy](https://cpabear.com/textbooks/isc/confidentiality-privacy-and-incident-response/confidentiality-and-privacy#soc-2-confidentiality-and-privacy-criteria) |
| 12.6 | Write the result, not the excuse | Worked problem | 10 | Row of a test results table written badly and then rewritten, one column at a time | [ISC-00794](https://cpabear.com/ref/MCQ-ISC-00794) | TBS-ISC-00080 | [Reporting on SOC Engagements](https://cpabear.com/textbooks/isc/soc-engagements/reporting-on-soc-engagements#preparing-test-results-for-a-soc-2-report) |
| 12.7 | Which opinion on a SOC 2 report? | Worked problem | 10 | Three yes-or-no gates, for the description, the design, and the operation, with five cases sent through them to an opinion | [ISC-00813](https://cpabear.com/ref/MCQ-ISC-00813) | TBS-ISC-00047 | [Reporting on SOC Engagements](https://cpabear.com/textbooks/isc/soc-engagements/reporting-on-soc-engagements#types-of-opinions-and-report-modifications), [Evaluating SOC 2® Controls](https://cpabear.com/textbooks/isc/soc-engagements/evaluating-soc-2-controls#when-the-opinion-is-modified) |
| 12.8 | Read the whole report: SOC 1 beside SOC 2 | Lesson | 9 | Two reports opened side by side, section by section, with the lines that a reader must check marked on the auditor's page | [ISC-00798](https://cpabear.com/ref/MCQ-ISC-00798) | TBS-ISC-00079 | [Reporting on SOC Engagements](https://cpabear.com/textbooks/isc/soc-engagements/reporting-on-soc-engagements#form-and-content-of-soc-1-and-soc-2-reports) |
| 12.9 | Fix a draft SOC 2 report, line by line | Worked problem | 10 | Lines of a draft auditor's report beside what the firm's own files say, each fixed, moved, or left alone, until the finished report stands |  | TBS-ISC-00048 | [Reporting on SOC Engagements](https://cpabear.com/textbooks/isc/soc-engagements/reporting-on-soc-engagements#form-and-content-of-soc-1-and-soc-2-reports) |

## Longer questions

These 10 stems run past 55 words, because the chapter has no shorter question that fits as well:

| Video | Question | Words | Why this one |
|---|---|---:|---|
| 12.5 Deleted on the screen, alive on the backup | ISC-00779 | 76 | No shorter question tests a legal hold as an auditor would. MCQ-ISC-00555 (65 words) asks how to destroy data that is also on backups |
| 8.4 The stages of an attack: Target, 2013 | ISC-00445 | 72 | Every question about the stages is long. MCQ-ISC-00447 (64 words) is about protecting logs, and its choices are four times as long |
| 10.5 Delete my data: one request, three weeks | ISC-01096 | 69 | The shortest about a request to delete |
| 8.3 What the program took on trust: attack techniques | ISC-00443 | 67 | The shortest on a technique is MCQ-ISC-00442 (62 words), on a replayed login, with long choices |
| 9.7 Who decides who gets in? DAC, RBAC, and MAC | ISC-00505 | 66 | It asks for the model and for need to know, the two ideas in the video. MCQ-ISC-00495 (62 words) is on attribute-based access |
| 8.1 The email from the chief financial officer | ISC-00459 | 60 | The shortest on social engineering |
| 3.4 Many small releases: the gates in a CI/CD pipeline | ISC-00113 | 60 | The shortest about a release pipeline |
| 12.4 Twenty-five leavers and one bad month | ISC-01184 | 59 | The shortest that asks what a cluster of failures means. MCQ-ISC-00742 (51 words) asks about a second control |
| 9.10 Write one finding, in five parts | ISC-01074 | 58 | The shortest on rating a finding |
| 9.4 Equifax, 2017: one missed patch, and every layer behind it | ISC-00477 | 56 | The shortest on defense in depth |

Four more videos have a short question on the second half of their topic, because the question on the first half is long or holds code:

- **5.1** ends on filters (ISC-00228). Every question about the order of the clauses shows a query on lines of its own.
- **5.4** ends on data quality (ISC-00133). The shortest question about combining systems is ISC-00886, at 62 words.
- **6.2** ends on steps that add value (ISC-00299). The question about the bottleneck is ISC-00969, at 63 words.
- **12.3** ends on which criterion a restore test belongs to (ISC-00083). ISC-00773, on numbered files, has 69 words.

## Real cases

Ten, all from sources that were opened, and noted above with their units: Capital One (1.3), Public Health England (1.6), GitLab (2.3), TSB (3.3), Knight Capital (3.4), Target (8.4), Equifax (9.4), the SEC's X account (9.6), Morgan Stanley Smith Barney (10.4), and Change Healthcare (10.8). The proofreading of January 2027 added five more, whose facts and sources are in the Threats and Attacks chapter: the false video call at Arup (8.1), WannaCry and Britain's hospitals (8.2), the SQL injections behind the largest American data breach case of its time (8.3), SolarWinds (8.5), and the Mirai botnet (8.6). Target and Equifax each carry a whole video, and the others need only a sentence or two at the start. The Target report says "appears" and "reportedly" in places, and Change Healthcare's account is its parent company's own, so a script should keep those words. None of the videos needs to name an individual.

## What stays in the text

When the first videos were planned, these sections got none of their own. The lessons added since then cover some of them, so search the scripts before you call a topic missing (`grep -rli "subqueries" videos/isc`). Most are details of a topic that has one:

- **Infrastructure and ERP:** operating systems, servers, and end-user devices one by one, and integrated suites against best-of-breed systems
- **Availability:** RAID levels in detail, and protecting the primary site from fire and power loss
- **Change management:** compensating controls in a small IT department, beyond a mention, and patches that cannot be applied
- **Data and SQL:** data types and views, deliberate denormalization, subqueries, `UNION`, `CASE`, commands that change data, and differences between dialects
- **Business processes:** process mining, and blocking against warning controls
- **Laws and frameworks:** the CSF's tiers and online resources, how the SP 800-53 catalog is numbered, and COBIT's nine principles, seven components, and design factors
- **Security:** wireless security, VPNs, and hardening beyond a mention, rules for scans that sign in, attribute-based access, remediation deadlines, and penetration tests
- **Confidentiality and incidents:** certificates and key management, waiting periods and sub-limits in a cyber policy, when encrypted data needs no notice, and preserving evidence
- **SOC engagements:** SOC for Cybersecurity beyond its branch on the tree in 11.1, readiness assessments, the SOC 1 criteria for a description, the shorter SOC 1 comparison, emphasis-of-matter paragraphs, and using internal audit's work
- **Simulations with no video:** 23 of the 80 are not linked: 2, 3, 4, 10, 16, 18, 20, 22, 26, 29, 32, 45, 51, 54, 56, 57, 59, 65, 67, 70, 71, 75, 78 (TBS-ISC-00002 and so on). Most repeat a topic that has another simulation, and a link to one can go under the same video as a second step. TBS-ISC-00020 (database access and backups), TBS-ISC-00056 (segregation of duties in ERP roles, which AUD 6.2 teaches), and TBS-ISC-00057 (penetration tests) go beyond the videos.
