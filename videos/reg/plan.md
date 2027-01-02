# The REG series

A series of 147 videos for the REG section, about 25.5 hours in total. The average is 10.4 minutes, and the longest is 13. The order follows the book, with four small moves explained under Units.

- **Lesson** (44 videos): one idea, and a diagram that builds as you talk. Most of the business law and ethics videos are lessons, each told as a short story with two or three parties and a decision at the end.
- **Worked problem** (103): a short rule, then one problem solved line by line. Most of the tax videos are worked problems.
- **Worked case**: six of the worked problems (2.5, 4.5, 7.6, 10.6, 11.5, and 12.7) take one case through several rules in a row. They were simulations until January 2027, and have a company and numbers of their own now.

No video has a practice question or a simulation in it (see [WRITING.md](../WRITING.md)). The Question and Simulation columns below are for practice videos to come. 73 videos have a simulation listed.

Every length is what the script comes to at the usual pace of the voice, so a recording can differ a little. `list.json` is the list the build uses, and it has changed since this plan was written: where the two differ, go by `list.json`.

The questions in the Question column have short stems: a median of 54 words and at most 83, counting any table. 82 of the 112 are 60 words or fewer.

## Units

| Unit | Videos | Minutes |
|---|---:|---:|
| 0. Start here | 1 | 11 |
| 1. Tax practice and the audit | 11 | 104 |
| 2. Positions, penalties, and the accountant's liability | 11 | 113 |
| 3. Agency, contracts, and sales of goods | 15 | 146 |
| 4. Debtors and creditors | 6 | 62 |
| 5. Federal rules and business structures | 8 | 87 |
| 6. Basis, gains, and losses | 12 | 125 |
| 7. Depreciation and amortization | 7 | 76 |
| 8. Income and filing status | 11 | 116 |
| 9. Deductions, K-1s, and loss limits | 13 | 138 |
| 10. Tax, credits, and the finished return | 11 | 121 |
| 11. Book income and the C corporation | 12 | 131 |
| 12. Partnerships and LLCs | 12 | 126 |
| 13. S corporations | 11 | 112 |
| 14. Exempt organizations and states | 6 | 60 |
| **Total** | **147** | **1,528** |

Three topics leave the book's order, each so that a viewer meets the idea it rests on first:

- The C corporation comes right after book-tax differences, since Schedule M-1 reconciles a corporation's income.
- Schedule C moves up to the individual videos, beside the self-employment tax. The blueprint tests self-employment expenses with individuals too.
- The FBAR is taught with records and substantiation, not after the hierarchy of authority.

## Split by content area

| Area | Videos' share of the minutes | Exam range | Middle |
|---|---:|---:|---:|
| I. Ethics, professional responsibilities, and federal tax procedures | 14% | 10-20% | 15% |
| II. Business law | 20% | 15-25% | 20% |
| III. Property transactions | 14% | 5-15% | 10% |
| IV. Individuals | 24% | 22-32% | 27% |
| V. Entities | 28% | 23-33% | 28% |

The first video is left out of that split. Every content group and topic in the REG blueprint has at least one video, checked against the 2026 blueprint in `apps/web/content/`; the book's REG introduction says the only task that changes for 2027 adds digital assets, which 8.5 teaches. The exam does not test amounts that are indexed for inflation, so the videos teach the steps, and a script that needs such an amount gives it, as the exam does.

## Make these five first

They cover both formats and four of the five content areas, with five kinds of picture, so they will show what works before you commit to the rest.

| Video | Why |
|---|---|
| 3.11 Who bears the loss when the goods burn | A business law story: a seller, a buyer, a truck on the road, and one decision at the end |
| 6.2 Gifts and the dual basis rule | A worked problem whose middle answer (no gain and no loss) one number line makes clear |
| 10.1 How the tax is stacked | The bar in parts, and the idea that every individual tax problem ends with |
| 11.3 From book income to taxable income: Schedule M-1 | A bridge built one line at a time, like the FAR cash flow video |
| 11.5 Review a draft Schedule M-1 | Follows 11.3 and puts a wrong draft of the form right, line by line |

## A pattern for each video

[WRITING.md](../WRITING.md) has the shape of a video. In this section:

1. **Open with the topic:** what it is and what it decides, in plain words. Then use one case that carries the rule, and no side stories.
2. **Build the picture.** Add one part at a time as you say it. Keep on-screen text to a few key words.
3. **Work one example** with the book's companies and people, and round numbers. In a law video, tell the story, stop at the decision, and then decide it.
4. **Send them off** with the idea in one sentence, then the next video. The end screen shows the chapter and its practice, and the voice does not.

## The videos

Question and simulation IDs are from the book. Each source link opens the first section of a chapter that the video teaches; `videos/reg/list.json` links to all of them.

### 0. Start here

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 0.1 | How the REG exam works and how to use this series | Lesson | 11 | One bar in five parts, one for each area and its weight |  |  | [Regulation](https://cpabear.com/textbooks/reg#what-the-2027-blueprint-covers) |

### 1. Tax practice and the audit

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 1.1 | Who may practice, and who is a preparer | Lesson | 10 | Decision tree: three people in one office, each traced to what they may do | [REG-00904](https://cpabear.com/ref/MCQ-REG-00904) |  | [Ethics and Responsibilities in Tax Practice](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/ethics-and-responsibilities-in-tax-practice#who-may-practice) |
| 1.2 | A client's mistake: what Circular 230 makes you do | Lesson | 9 | Last year's return as a document, the error marked, then the letter to the client | [REG-00003](https://cpabear.com/ref/MCQ-REG-00003) | TBS-REG-00001 | [Ethics and Responsibilities in Tax Practice](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/ethics-and-responsibilities-in-tax-practice#duties-of-every-practitioner) |
| 1.3 | Conflicts, fees, records, and written advice | Worked problem | 9 | One week in a tax office, with a letter, a fee, a box of records, and a memo to judge | [REG-01378](https://cpabear.com/ref/MCQ-REG-01378) |  | [Ethics and Responsibilities in Tax Practice](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/ethics-and-responsibilities-in-tax-practice#conflicts-of-interest), [Ethics and Responsibilities in Tax Practice](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/ethics-and-responsibilities-in-tax-practice#fees-records-and-advertising) |
| 1.4 | Preparer penalties, line by line | Worked problem | 10 | Table filled in: the fee, half or three quarters of it, the flat amount, the larger one circled | [REG-00028](https://cpabear.com/ref/MCQ-REG-00028) | TBS-REG-00002 | [Ethics and Responsibilities in Tax Practice](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/ethics-and-responsibilities-in-tax-practice#understatements-due-to-unreasonable-positions-6694a) |
| 1.5 | Who counts as a preparer | Worked problem | 10 | Everyone who touched one return, sorted into signing, nonsigning, and neither, with the steps each one missed | [REG-01384](https://cpabear.com/ref/MCQ-REG-01384) |  | [Ethics and Responsibilities in Tax Practice](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/ethics-and-responsibilities-in-tax-practice#who-is-a-tax-return-preparer), [Ethics and Responsibilities in Tax Practice](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/ethics-and-responsibilities-in-tax-practice#compliance-failures-6695) |
| 1.6 | State boards: the license, the permit, and discipline | Lesson | 10 | State board, AICPA, and federal regulators in columns, with each power dropped into one | [REG-00038](https://cpabear.com/ref/MCQ-REG-00038) | TBS-REG-00051 | [Licensing and Disciplinary Systems](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/licensing-and-disciplinary-systems#role-and-authority) |
| 1.7 | From audit to court | Lesson | 9 | Hand-drawn road from the first letter to the courts, forking at pay first or petition | [REG-00051](https://cpabear.com/ref/MCQ-REG-00051) | TBS-REG-00004 | [Federal Tax Procedures](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/federal-tax-procedures#types-of-audits) |
| 1.8 | How long the IRS has: three years, six years, or forever | Worked problem | 10 | Timeline from the filing date, stretched when the 25% test is met | [REG-00053](https://cpabear.com/ref/MCQ-REG-00053) |  | [Federal Tax Procedures](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/federal-tax-procedures#statute-of-limitations) |
| 1.9 | Who can punish a CPA, and how | Lesson | 9 | Four regulators around one bad return |  |  | [Ethics and Responsibilities in Tax Practice](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/ethics-and-responsibilities-in-tax-practice#sanctions), [Licensing and Disciplinary Systems](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/licensing-and-disciplinary-systems#how-state-boards-fit-with-other-regulators) |
| 1.10 | From the first notice to Appeals | Lesson | 10 | Timeline of IRS notices, 30-day and 90-day clocks, and interest |  |  | [Federal Tax Procedures](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/federal-tax-procedures#math-error-notices), [Federal Tax Procedures](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/federal-tax-procedures#interest-on-underpayments-and-refunds) |
| 1.11 | Which court, and whose decision counts | Lesson | 8 | Three trial courts, appeals circuits, and binding precedent |  |  | [Federal Tax Procedures](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/federal-tax-procedures#trial-courts), [Federal Tax Procedures](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/federal-tax-procedures#weighing-tax-court-decisions) |

### 2. Positions, penalties, and the accountant's liability

Real case for 2.2: Bittner v. United States, 2023: five late FBARs covered 272 accounts, and the government assessed \$2.72 million, \$10,000 for each account. The Supreme Court held that the penalty for a nonwillful violation counts reports, not accounts ([opinion](https://www.law.cornell.edu/supremecourt/text/21-1195)).

Real case for 2.6: Loper Bright Enterprises v. Raimondo, 2024: the Supreme Court overruled Chevron, so a court uses its own judgment about what a statute means and does not defer to an agency because the statute is ambiguous ([opinion](https://www.law.cornell.edu/supremecourt/text/22-451)). The question for 2.6 tests this.

Real case for 2.8: Ultramares Corp. v. Touche, New York, 1931: the accountants knew that 32 certified copies of a balance sheet would be used to get credit, but not that this lender would rely on one. The lender could not recover for negligence, while a claim of fraud stayed possible ([Michigan Law Review](https://repository.law.umich.edu/mlr/vol29/iss5/37)).

Real case for 2.9: United States v. Arthur Young & Co., 1984: the Supreme Court enforced an IRS summons for the tax accrual workpapers of the auditor of Amerada Hess and recognized no work-product immunity for accountants ([opinion](https://www.law.cornell.edu/supremecourt/text/465/805)).

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 2.1 | How sure do you have to be: return positions and disclosure | Lesson | 10 | Hand-drawn ladder of confidence levels, with a line where disclosure begins | [REG-00057](https://cpabear.com/ref/MCQ-REG-00057) | TBS-REG-00005 | [Federal Tax Procedures](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/federal-tax-procedures#standards-for-return-positions) |
| 2.2 | Proof and foreign accounts: records and the FBAR | Lesson | 11 | Three account balances climbing on one chart until their total crosses \$10,000 | [REG-00079](https://cpabear.com/ref/MCQ-REG-00079) | TBS-REG-00052 | [Federal Tax Procedures](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/federal-tax-procedures#substantiation) |
| 2.3 | Filing late and paying late | Worked problem | 11 | Timeline of months late, with a penalty block added for each month | [REG-00062](https://cpabear.com/ref/MCQ-REG-00062) | TBS-REG-00062 | [Federal Tax Procedures](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/federal-tax-procedures#filing-and-payment-penalties) |
| 2.4 | Accuracy and fraud penalties | Worked problem | 11 | Bar of tax shown and tax omitted, with the 20% and 75% slices cut from it | [REG-00930](https://cpabear.com/ref/MCQ-REG-00930) |  | [Federal Tax Procedures](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/federal-tax-procedures#accuracy-related-penalties-6662) |
| 2.5 | Tax penalties for three clients | Worked problem | 11 | Timelines of months late, and a table of penalties that fills in, one client at a time |  | TBS-REG-00003 | [Federal Tax Procedures](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/federal-tax-procedures#filing-and-payment-penalties) |
| 2.6 | Which authority wins | Lesson | 9 | Hand-drawn staircase from the Code down, with a conflict settled on each step | [REG-00078](https://cpabear.com/ref/MCQ-REG-00078) |  | [Federal Tax Procedures](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/federal-tax-procedures#authoritative-hierarchy) |
| 2.7 | When a client sues | Lesson | 10 | Engagement letter as a document, with the broken promise marked, then four elements ticked off | [REG-00094](https://cpabear.com/ref/MCQ-REG-00094) | TBS-REG-00006 | [Legal Duties and Responsibilities](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/legal-duties-and-responsibilities#breach-of-contract) |
| 2.8 | Who else can sue the accountant | Lesson | 10 | Hand-drawn rings around the client, one drawn wider under each approach | [REG-00095](https://cpabear.com/ref/MCQ-REG-00095) |  | [Legal Duties and Responsibilities](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/legal-duties-and-responsibilities#liability-to-third-parties) |
| 2.9 | What a client tells you: confidentiality and privilege | Lesson | 10 | Four requests at one filing cabinet, and a drawer that opens or stays shut | [REG-00089](https://cpabear.com/ref/MCQ-REG-00089) | TBS-REG-00007 | [Legal Duties and Responsibilities](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/legal-duties-and-responsibilities#duties-to-protect-client-information) |
| 2.10 | Five return positions | Worked problem | 11 | Five tax return positions measured against authority thresholds |  |  | [Federal Tax Procedures](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/federal-tax-procedures#standards-for-return-positions), [Federal Tax Procedures](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/federal-tax-procedures#reasonable-cause-and-good-faith) |
| 2.11 | What a CPA may tell, and to whom | Lesson | 9 | Confidentiality exceptions, subpoenas, and working papers |  |  | [Legal Duties and Responsibilities](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/legal-duties-and-responsibilities#duties-to-protect-client-information), [Legal Duties and Responsibilities](https://cpabear.com/textbooks/reg/ethics-and-federal-tax-procedures/legal-duties-and-responsibilities#working-papers) |

### 3. Agency, contracts, and sales of goods

Real case for 3.4: Leonard v. Pepsico, decided in 1999 and affirmed on appeal: a commercial showed a Harrier jet for 7 million Pepsi points, and a viewer tried to accept. The courts held that the commercial was not an offer ([appeals court](https://caselaw.findlaw.com/us-2nd-circuit/1082299.html)).

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 3.1 | Actual, apparent, and ratified authority | Lesson | 10 | Triangle of principal, agent, and seller, with the line that binds drawn three ways | [REG-00101](https://cpabear.com/ref/MCQ-REG-00101) | TBS-REG-00011 | [Agency](https://cpabear.com/textbooks/reg/business-law/agency#actual-authority) |
| 3.2 | Who is liable: hidden principals, duties, and torts | Lesson | 9 | The delivery driver's route drawn as a map, with the detour and the frolic | [REG-00105](https://cpabear.com/ref/MCQ-REG-00105) | TBS-REG-00012 | [Agency](https://cpabear.com/textbooks/reg/business-law/agency#the-agents-duties) |
| 3.3 | Who is bound? Six cases | Worked problem | 9 | The same triangle six times, with a line to whoever owes the money | [REG-01341](https://cpabear.com/ref/MCQ-REG-01341) |  | [Agency](https://cpabear.com/textbooks/reg/business-law/agency#liability-to-third-parties), [Agency](https://cpabear.com/textbooks/reg/business-law/agency#torts) |
| 3.4 | Offer and acceptance, by mail | Lesson | 9 | Timeline of letters crossing: each marked when sent and when received | [REG-00121](https://cpabear.com/ref/MCQ-REG-00121) | TBS-REG-00013 | [Contracts](https://cpabear.com/textbooks/reg/business-law/contracts#offer) |
| 3.5 | Consideration: settling a debt for less | Lesson | 10 | A balance scale: what each side gives up, for a debt in dispute and one that is not | [REG-00123](https://cpabear.com/ref/MCQ-REG-00123) |  | [Contracts](https://cpabear.com/textbooks/reg/business-law/contracts#consideration) |
| 3.6 | Void, voidable, or not in writing | Lesson | 10 | One contract document stamped void, voidable, or unenforceable as the facts change | [REG-00119](https://cpabear.com/ref/MCQ-REG-00119) |  | [Contracts](https://cpabear.com/textbooks/reg/business-law/contracts#capacity-and-legality) |
| 3.7 | Strangers with rights in the contract | Worked problem | 10 | Two names on a contract, and a third person who steps in from outside | [REG-01351](https://cpabear.com/ref/MCQ-REG-01351) |  | [Contracts](https://cpabear.com/textbooks/reg/business-law/contracts#the-parol-evidence-rule), [Contracts](https://cpabear.com/textbooks/reg/business-law/contracts#third-party-rights) |
| 3.8 | When a contract is finished: performance and discharge | Lesson | 10 | Questions in order, Yes or No, from full performance to impossibility | [REG-00141](https://cpabear.com/ref/MCQ-REG-00141) | TBS-REG-00015 | [Contracts](https://cpabear.com/textbooks/reg/business-law/contracts#conditions-and-the-standard-of-performance) |
| 3.9 | A builder walks away: breach and damages | Worked problem | 10 | Bridge from the contract price to the damages, one cost or saving at a time | [REG-00965](https://cpabear.com/ref/MCQ-REG-00965) | TBS-REG-00016 | [Contracts](https://cpabear.com/textbooks/reg/business-law/contracts#conditions-and-the-standard-of-performance) |
| 3.10 | Goods change the rules: firm offers and the battle of the forms | Lesson | 10 | Purchase order and invoice side by side, with the terms that clash marked | [REG-00228](https://cpabear.com/ref/MCQ-REG-00228) | TBS-REG-00014 | [Sales Article of the UCC](https://cpabear.com/textbooks/reg/business-law/sales-article-of-the-ucc#overview) |
| 3.11 | Who bears the loss when the goods burn | Lesson | 9 | A truck on a road from seller to buyer, with the point where the risk passes | [REG-00236](https://cpabear.com/ref/MCQ-REG-00236) |  | [Sales Article of the UCC](https://cpabear.com/textbooks/reg/business-law/sales-article-of-the-ucc#delivery-terms) |
| 3.12 | Warranties and remedies: covering the loss | Worked problem | 10 | Bar in parts: contract price, cover price, and the gap the seller pays | [REG-00261](https://cpabear.com/ref/MCQ-REG-00261) | TBS-REG-00072 | [Sales Article of the UCC](https://cpabear.com/textbooks/reg/business-law/sales-article-of-the-ucc#express-warranties) |
| 3.13 | What a seller or a buyer can do about a breach | Worked problem | 10 | One order that goes wrong at four moments, with the remedies open at each | [REG-01395](https://cpabear.com/ref/MCQ-REG-01395) |  | [Sales Article of the UCC](https://cpabear.com/textbooks/reg/business-law/sales-article-of-the-ucc#sellers-remedies), [Sales Article of the UCC](https://cpabear.com/textbooks/reg/business-law/sales-article-of-the-ucc#anticipatory-repudiation-and-adequate-assurance) |
| 3.14 | After the agency ends | Lesson | 10 | Ending an agency by act or law, and notice to third parties |  |  | [Agency](https://cpabear.com/textbooks/reg/business-law/agency#termination-of-an-agency), [Agency](https://cpabear.com/textbooks/reg/business-law/agency#notice-to-third-parties) |
| 3.15 | Common law or the UCC? | Lesson | 10 | Same contract dispute compared under common law and UCC Article 2 |  |  | [Sales Article of the UCC](https://cpabear.com/textbooks/reg/business-law/sales-article-of-the-ucc#overview), [Sales Article of the UCC](https://cpabear.com/textbooks/reg/business-law/sales-article-of-the-ucc#modifications) |

### 4. Debtors and creditors

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 4.1 | Co-sureties: who pays how much | Worked problem | 10 | One debt as a bar, split among the co-sureties, then split again when one is released | [REG-00146](https://cpabear.com/ref/MCQ-REG-00146) | TBS-REG-00017 | [Debtor-Creditor Relationships](https://cpabear.com/textbooks/reg/business-law/debtor-creditor-relationships#the-suretys-rights) |
| 4.2 | Attachment and perfection | Lesson | 10 | Step strip of value, rights, and agreement, with the lender's claim drawn in only at the third | [REG-00973](https://cpabear.com/ref/MCQ-REG-00973) | TBS-REG-00063 | [Debtor-Creditor Relationships](https://cpabear.com/textbooks/reg/business-law/debtor-creditor-relationships#key-terms) |
| 4.3 | Who gets the collateral: priority and default | Worked problem | 11 | Two lenders on one timeline, then the sale proceeds poured down in order | [REG-00975](https://cpabear.com/ref/MCQ-REG-00975) | TBS-REG-00018 | [Debtor-Creditor Relationships](https://cpabear.com/textbooks/reg/business-law/debtor-creditor-relationships#priority) |
| 4.4 | Bankruptcy: which chapter, what is kept, what is discharged | Lesson | 10 | Buckets for the debtor's property and debts: in the estate or kept, discharged or still owed | [REG-00161](https://cpabear.com/ref/MCQ-REG-00161) | TBS-REG-00073 | [Debtor-Creditor Relationships](https://cpabear.com/textbooks/reg/business-law/debtor-creditor-relationships#starting-a-case) |
| 4.5 | Distribute a bankrupt company's assets | Worked problem | 12 | One pot of money paid down the line, with each claim split in two: the part with priority, and the rest |  | TBS-REG-00019 | [Debtor-Creditor Relationships](https://cpabear.com/textbooks/reg/business-law/debtor-creditor-relationships#distribution-of-the-debtors-property) |
| 4.6 | Payments a bankruptcy trustee can take back | Worked problem | 9 | Look-back windows of 90 days, one year, and two years, with each payment placed in one |  |  | [Debtor-Creditor Relationships](https://cpabear.com/textbooks/reg/business-law/debtor-creditor-relationships#preferences-and-fraudulent-transfers), [Debtor-Creditor Relationships](https://cpabear.com/textbooks/reg/business-law/debtor-creditor-relationships#the-automatic-stay) |

### 5. Federal rules and business structures

Real case for 5.3: Siemens, 2008: bribes to officials for contracts such as transit lines in Venezuela and power plants in Israel. It paid \$350 million to the SEC and \$450 million to the Justice Department ([SEC](https://www.sec.gov/news/press/2008/2008-294.htm)).

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 5.1 | Employee or contractor, and who pays the payroll tax | Worked problem | 11 | One \$100 of pay as a bar, with each side's tax, drawn as employee and as contractor | [REG-00179](https://cpabear.com/ref/MCQ-REG-00179) | TBS-REG-00053 | [Government Regulation of Business](https://cpabear.com/textbooks/reg/business-law/government-regulation-of-business#fica) |
| 5.2 | Counting employees for the Affordable Care Act | Worked problem | 12 | Hours of part-time work stacked into full-time blocks until they reach 50 | [REG-00989](https://cpabear.com/ref/MCQ-REG-00989) |  | [Government Regulation of Business](https://cpabear.com/textbooks/reg/business-law/government-regulation-of-business#the-employer-mandate) |
| 5.3 | Paying officials abroad: the FCPA | Lesson | 10 | A payment traced from the company through an agent to an official, and how the books show it | [REG-00189](https://cpabear.com/ref/MCQ-REG-00189) |  | [Government Regulation of Business](https://cpabear.com/textbooks/reg/business-law/government-regulation-of-business#anti-bribery-provisions) |
| 5.4 | Partners: authority, liability, and winding up | Worked problem | 10 | Table filled in: cash paid to creditors, then to the partners, down to zero | [REG-00198](https://cpabear.com/ref/MCQ-REG-00198) |  | [Business Structures](https://cpabear.com/textbooks/reg/business-law/business-structures#formation-and-operation) |
| 5.5 | Who pays when the business fails: LP, LLC, LLP, or corporation | Lesson | 10 | The same unpaid debt in four columns, with a wall in front of each owner who is protected | [REG-00204](https://cpabear.com/ref/MCQ-REG-00204) | TBS-REG-00020 | [Business Structures](https://cpabear.com/textbooks/reg/business-law/business-structures#limited-partnership) |
| 5.6 | Directors' duties, derivative suits, and piercing the veil | Lesson | 11 | Hand-drawn chart of shareholders, directors, and officers, with the suit drawn around the board | [REG-00210](https://cpabear.com/ref/MCQ-REG-00210) | TBS-REG-00054 | [Business Structures](https://cpabear.com/textbooks/reg/business-law/business-structures#owners-and-managers) |
| 5.7 | Payroll deposits, and the penalty that lands on a person | Worked problem | 12 | Payroll deposit schedules and the 100% trust fund recovery penalty |  |  | [Government Regulation of Business](https://cpabear.com/textbooks/reg/business-law/government-regulation-of-business#depositing-employment-taxes), [Government Regulation of Business](https://cpabear.com/textbooks/reg/business-law/government-regulation-of-business#the-trust-fund-recovery-penalty) |
| 5.8 | Forming and ending a business, side by side | Lesson | 11 | Formation filings, governance, and liquidation priority across entities |  |  | [Business Structures](https://cpabear.com/textbooks/reg/business-law/business-structures#comparison-of-business-structures), [Business Structures](https://cpabear.com/textbooks/reg/business-law/business-structures#dissolution) |

### 6. Basis, gains, and losses

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 6.1 | What it cost: cost basis and adjusted basis | Worked problem | 11 | Bridge from the price paid to the adjusted basis | [REG-00264](https://cpabear.com/ref/MCQ-REG-00264) | TBS-REG-00074 | [Determination of Basis](https://cpabear.com/textbooks/reg/property-transactions/determination-of-basis#cost-basis) |
| 6.2 | Gifts and the dual basis rule | Worked problem | 11 | Number line with a gain zone, a loss zone, and nothing between, and three sales placed on it | [REG-01030](https://cpabear.com/ref/MCQ-REG-01030) | TBS-REG-00064 | [Determination of Basis](https://cpabear.com/textbooks/reg/property-transactions/determination-of-basis#when-fmv-is-at-least-the-donors-basis) |
| 6.3 | Inherited property | Worked problem | 10 | Two bars for the same shares, given away in life or left at death, and the gain each leaves | [REG-01033](https://cpabear.com/ref/MCQ-REG-01033) | TBS-REG-00008 | [Determination of Basis](https://cpabear.com/textbooks/reg/property-transactions/determination-of-basis#basis-is-fmv-at-death) |
| 6.4 | Wash sales and homes turned into rentals | Worked problem | 11 | Timeline with the 30 days before and after the sale shaded, and the loss carried into the new shares | [REG-00277](https://cpabear.com/ref/MCQ-REG-00277) | TBS-REG-00021 | [Determination of Basis](https://cpabear.com/textbooks/reg/property-transactions/determination-of-basis#stock-acquired-in-a-wash-sale) |
| 6.5 | Start-up costs and buying a business | Worked problem | 10 | One purchase price poured into buckets in order, goodwill last, then costs before opening day | [REG-00281](https://cpabear.com/ref/MCQ-REG-00281) | TBS-REG-00010 | [Determination of Basis](https://cpabear.com/textbooks/reg/property-transactions/determination-of-basis#allocating-the-price-of-a-business), [Cost Recovery, Depreciation, and Amortization](https://cpabear.com/textbooks/reg/property-transactions/cost-recovery-depreciation-and-amortization#section-197-intangibles) |
| 6.6 | Netting capital gains and losses | Worked problem | 10 | Two columns, short-term and long-term, whose totals cancel until one number is left | [REG-00544](https://cpabear.com/ref/MCQ-REG-00544) | TBS-REG-00024 | [Gains and Losses](https://cpabear.com/textbooks/reg/property-transactions/gains-and-losses#netting-gains-and-losses), [Loss Limitations](https://cpabear.com/textbooks/reg/taxation-of-individuals/loss-limitations#annual-deduction-limit-and-carryforward) |
| 6.7 | Three years of capital losses | Worked problem | 11 | Two columns, short and long, netted three years in a row, with what is left carried on | [REG-01458](https://cpabear.com/ref/MCQ-REG-01458) |  | [Gains and Losses](https://cpabear.com/textbooks/reg/property-transactions/gains-and-losses#worthless-securities-and-section-1244-stock), [Gains and Losses](https://cpabear.com/textbooks/reg/property-transactions/gains-and-losses#nonbusiness-bad-debts) |
| 6.8 | Selling a home | Worked problem | 10 | The gain as a bar in parts: excluded, taxed at up to 25%, and taxed as capital gain | [REG-01046](https://cpabear.com/ref/MCQ-REG-01046) |  | [Gains and Losses](https://cpabear.com/textbooks/reg/property-transactions/gains-and-losses#sale-of-a-principal-residence-121) |
| 6.9 | Losses that never count: relatives, personal property, and hobbies | Worked problem | 10 | A sister's sale to her brother, then his sale, on one price line, with the lost loss shaded | [REG-00305](https://cpabear.com/ref/MCQ-REG-00305) | TBS-REG-00034 | [Gains and Losses](https://cpabear.com/textbooks/reg/property-transactions/gains-and-losses#related-party-losses-267), [Loss Limitations](https://cpabear.com/textbooks/reg/taxation-of-individuals/loss-limitations#hobby-losses-183) |
| 6.10 | The basis of shares, coins, and splits | Worked problem | 11 | Stock lots, reinvested dividends, splits, and digital asset lots |  |  | [Determination of Basis](https://cpabear.com/textbooks/reg/property-transactions/determination-of-basis#stock-dividends-and-stock-splits), [Determination of Basis](https://cpabear.com/textbooks/reg/property-transactions/determination-of-basis#digital-assets) |
| 6.11 | Inherited jointly, or on another date | Worked problem | 10 | Half step-up vs. full community step-up, alternate valuation date, and IRD |  |  | [Determination of Basis](https://cpabear.com/textbooks/reg/property-transactions/determination-of-basis#property-owned-jointly-by-spouses), [Determination of Basis](https://cpabear.com/textbooks/reg/property-transactions/determination-of-basis#alternative-valuation-date) |
| 6.12 | Capitalize or deduct? | Worked problem | 10 | Repairs vs. improvements, safe harbors, and loan costs |  |  | [Determination of Basis](https://cpabear.com/textbooks/reg/property-transactions/determination-of-basis#capitalize-or-expense), [Determination of Basis](https://cpabear.com/textbooks/reg/property-transactions/determination-of-basis#loan-costs) |

### 7. Depreciation and amortization

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 7.1 | MACRS and its conventions | Worked problem | 12 | A year of 12 months for each asset, with the months that count shaded under each convention | [REG-00321](https://cpabear.com/ref/MCQ-REG-00321) | TBS-REG-00022 | [Cost Recovery, Depreciation, and Amortization](https://cpabear.com/textbooks/reg/property-transactions/cost-recovery-depreciation-and-amortization#recovery-periods) |
| 7.2 | Section 179, then bonus, then MACRS | Worked problem | 10 | One machine's cost as a bar, cut in order by each deduction | [REG-01058](https://cpabear.com/ref/MCQ-REG-01058) |  | [Cost Recovery, Depreciation, and Amortization](https://cpabear.com/textbooks/reg/property-transactions/cost-recovery-depreciation-and-amortization#the-rule) |
| 7.3 | When fourth-quarter purchases change the year | Worked problem | 10 | A year of purchases on a timeline, with the last quarter weighed against the rest | [REG-01421](https://cpabear.com/ref/MCQ-REG-01421) |  | [Cost Recovery, Depreciation, and Amortization](https://cpabear.com/textbooks/reg/property-transactions/cost-recovery-depreciation-and-amortization#mid-quarter-convention), [Cost Recovery, Depreciation, and Amortization](https://cpabear.com/textbooks/reg/property-transactions/cost-recovery-depreciation-and-amortization#the-alternative-depreciation-system) |
| 7.4 | A car used for work and for home | Worked problem | 10 | Chart of business use by year against the 50% line, with recapture where it falls below | [REG-00328](https://cpabear.com/ref/MCQ-REG-00328) | TBS-REG-00055 | [Cost Recovery, Depreciation, and Amortization](https://cpabear.com/textbooks/reg/property-transactions/cost-recovery-depreciation-and-amortization#listed-property-and-vehicles) |
| 7.5 | Amortize it over 15 years, or not at all | Worked problem | 10 | What one buyer paid for a business, item by item, with the years each one takes | [REG-01427](https://cpabear.com/ref/MCQ-REG-01427) |  | [Cost Recovery, Depreciation, and Amortization](https://cpabear.com/textbooks/reg/property-transactions/cost-recovery-depreciation-and-amortization#section-197-intangibles), [Cost Recovery, Depreciation, and Amortization](https://cpabear.com/textbooks/reg/property-transactions/cost-recovery-depreciation-and-amortization#research-and-experimental-expenditures) |
| 7.6 | Review a depreciation schedule | Worked problem | 13 | A canoe company's draft schedule, corrected line by line, with last year's list, the bills, and Form 4562 beside it |  | TBS-REG-00009 | [How to Review a Depreciation Schedule](https://cpabear.com/textbooks/reg/property-transactions/how-to-review-a-depreciation-schedule#how-to-review-a-depreciation-schedule), [Review Exercise: Depreciation Schedule](https://cpabear.com/textbooks/reg/property-transactions/reviewing-a-depreciation-schedule#review-checklist) |
| 7.7 | Clear the messages on a depreciation schedule | Worked problem | 11 | A schedule beside its invoices, with each message pinned to a line and cleared | [REG-01464](https://cpabear.com/ref/MCQ-REG-01464) |  | [Review Exercise: Depreciation Schedule](https://cpabear.com/textbooks/reg/property-transactions/reviewing-a-depreciation-schedule#messages-raised-by-the-software), [How to Review a Depreciation Schedule](https://cpabear.com/textbooks/reg/property-transactions/how-to-review-a-depreciation-schedule#errors-from-earlier-years) |

### 8. Income and filing status

Real case for 8.4: Commissioner v. Glenshaw Glass Co., 1955: about \$324,530 of an \$800,000 settlement was punitive damages, and the Supreme Court held it taxable as an accession to wealth ([opinion](https://www.law.cornell.edu/supremecourt/text/348/426)).

Real case for 8.6: Lucas v. Earl, 1930: a contract made a husband's future pay the joint property of him and his wife, and the Supreme Court taxed all of his salary to him ([opinion](https://www.law.cornell.edu/supremecourt/text/281/111)).

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 8.1 | Wages and fringe benefits | Worked problem | 11 | Benefits dropped into two buckets, taxable and not, with the total building on a Form W-2 | [REG-00388](https://cpabear.com/ref/MCQ-REG-00388) | TBS-REG-00075 | [Gross Income](https://cpabear.com/textbooks/reg/taxation-of-individuals/gross-income#wages-salaries-bonuses-and-tips) |
| 8.2 | Interest and dividends | Worked problem | 11 | Forms 1099 as documents, with each amount carried to its line of the return | [REG-00392](https://cpabear.com/ref/MCQ-REG-00392) |  | [Gross Income](https://cpabear.com/textbooks/reg/taxation-of-individuals/gross-income#interest) |
| 8.3 | Pensions, annuities, and Social Security | Worked problem | 11 | Each payment as a bar in parts, return of cost and income, then the Social Security steps filled in | [REG-00398](https://cpabear.com/ref/MCQ-REG-00398) | TBS-REG-00076 | [Gross Income](https://cpabear.com/textbooks/reg/taxation-of-individuals/gross-income#retirement-income-and-social-security) |
| 8.4 | In or out: damages, gifts, and canceled debt | Lesson | 11 | A lawsuit settlement split into parts, each sorted in or out of income | [REG-00421](https://cpabear.com/ref/MCQ-REG-00421) | TBS-REG-00023 | [Gross Income](https://cpabear.com/textbooks/reg/taxation-of-individuals/gross-income#other-common-inclusions) |
| 8.5 | Digital assets | Worked problem | 11 | One coin's life drawn as steps: earned, held, swapped, and spent, with its basis under it | [REG-00403](https://cpabear.com/ref/MCQ-REG-00403) |  | [Gross Income](https://cpabear.com/textbooks/reg/taxation-of-individuals/gross-income#digital-assets), [Gains and Losses](https://cpabear.com/textbooks/reg/property-transactions/gains-and-losses#digital-assets) |
| 8.6 | Whose income, and when | Lesson | 10 | A tree with its fruit falling to one taxpayer, then a check on a timeline over New Year's Day | [REG-00410](https://cpabear.com/ref/MCQ-REG-00410) |  | [Gross Income](https://cpabear.com/textbooks/reg/taxation-of-individuals/gross-income#constructive-receipt) |
| 8.7 | The final return: income in the year of death | Worked problem | 10 | Timeline cut at the date of death, with each receipt sent to the final return or the estate | [REG-01106](https://cpabear.com/ref/MCQ-REG-01106) | TBS-REG-00035 | [Gross Income](https://cpabear.com/textbooks/reg/taxation-of-individuals/gross-income#income-in-the-year-of-death), [Filing Status and Dependency](https://cpabear.com/textbooks/reg/taxation-of-individuals/filing-status#joint-returns-in-the-year-a-spouse-dies) |
| 8.8 | Which filing status | Lesson | 10 | Questions in order, Yes or No, run for four families | [REG-00428](https://cpabear.com/ref/MCQ-REG-00428) | TBS-REG-00066 | [Filing Status and Dependency](https://cpabear.com/textbooks/reg/taxation-of-individuals/filing-status#determining-marital-status-the-december-31-rule) |
| 8.9 | Who is a dependent | Lesson | 10 | A hand-drawn family around one table, each tested against the two sets of rules | [REG-01111](https://cpabear.com/ref/MCQ-REG-01111) | TBS-REG-00030 | [Filing Status and Dependency](https://cpabear.com/textbooks/reg/taxation-of-individuals/filing-status#qualifying-child-the-cares-test) |
| 8.10 | Taking money out of retirement accounts | Worked problem | 11 | Rollovers, nondeductible IRA basis on Form 8606, and early-distribution exceptions |  |  | [Gross Income](https://cpabear.com/textbooks/reg/taxation-of-individuals/how-to-review-form-1040#retirement-distributions-and-social-security-benefits), [Gross Income](https://cpabear.com/textbooks/reg/taxation-of-individuals/gross-income#exceptions-to-the-10-additional-tax) |
| 8.11 | Rent, prizes, and other income | Worked problem | 10 | Advance rent, prizes, gambling netting, unemployment, and tax benefit rule |  |  | [Gross Income](https://cpabear.com/textbooks/reg/taxation-of-individuals/gross-income#rents), [Gross Income](https://cpabear.com/textbooks/reg/taxation-of-individuals/gross-income#other-common-inclusions) |

### 9. Deductions, K-1s, and loss limits

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 9.1 | Adjustments: from gross income to AGI | Worked problem | 11 | Bridge from gross income to AGI, one adjustment at a time | [REG-00448](https://cpabear.com/ref/MCQ-REG-00448) | TBS-REG-00026 | [Adjustments and Deductions](https://cpabear.com/textbooks/reg/taxation-of-individuals/adjustments-and-deductions#adjustments-to-gross-income) |
| 9.2 | Putting money away: IRA and HSA contributions | Worked problem | 10 | Two jars filled to their limits, with the part over the limit spilling out | [REG-01119](https://cpabear.com/ref/MCQ-REG-01119) |  | [Adjustments and Deductions](https://cpabear.com/textbooks/reg/taxation-of-individuals/adjustments-and-deductions#health-savings-accounts-hsas) |
| 9.3 | Standard or itemized: medical costs and state taxes | Worked problem | 11 | Schedule A filled in line by line, beside the standard deduction it has to beat | [REG-00495](https://cpabear.com/ref/MCQ-REG-00495) | TBS-REG-00057 | [Adjustments and Deductions](https://cpabear.com/textbooks/reg/taxation-of-individuals/adjustments-and-deductions#standard-deduction) |
| 9.4 | Mortgage and investment interest | Worked problem | 11 | The loan as a bar with a line at \$750,000, and the interest cut in the same proportion | [REG-00476](https://cpabear.com/ref/MCQ-REG-00476) | TBS-REG-00027 | [Adjustments and Deductions](https://cpabear.com/textbooks/reg/taxation-of-individuals/adjustments-and-deductions#qualified-residence-interest) |
| 9.5 | Charitable gifts and casualty losses | Worked problem | 11 | Gifts in columns by type, each under its AGI limit, with the 0.5% floor taken off the bottom | [REG-00472](https://cpabear.com/ref/MCQ-REG-00472) | TBS-REG-00065 | [Adjustments and Deductions](https://cpabear.com/textbooks/reg/taxation-of-individuals/adjustments-and-deductions#charitable-contributions) |
| 9.6 | The qualified business income deduction | Worked problem | 11 | Chart of taxable income in three zones, with the same business worked in each | [REG-00484](https://cpabear.com/ref/MCQ-REG-00484) | TBS-REG-00028 | [Adjustments and Deductions](https://cpabear.com/textbooks/reg/taxation-of-individuals/adjustments-and-deductions#qualified-business-income-qbi-deduction) |
| 9.7 | A K-1 arrives: where each item goes | Worked problem | 10 | Schedule K-1 as a document, with each box sent to a line of Form 1040 | [REG-00516](https://cpabear.com/ref/MCQ-REG-00516) | TBS-REG-00025 | [Pass-Through Entity Reporting for Individuals](https://cpabear.com/textbooks/reg/taxation-of-individuals/pass-through-entity-reporting#why-items-are-separately-stated) |
| 9.8 | Four hurdles for a loss | Worked problem | 10 | A runner and four hurdles, with part of the loss left behind at each | [REG-00706](https://cpabear.com/ref/MCQ-REG-00706) | TBS-REG-00029 | [Loss Limitations](https://cpabear.com/textbooks/reg/taxation-of-individuals/loss-limitations#pass-through-losses-the-four-hurdles), [General Partnership](https://cpabear.com/textbooks/reg/taxation-of-entities/general-partnership#limits-on-deducting-partnership-losses) |
| 9.9 | Passive losses and the \$25,000 rental allowance | Worked problem | 11 | Chart of the allowance falling as modified AGI rises from \$100,000 to \$150,000 | [REG-00527](https://cpabear.com/ref/MCQ-REG-00527) |  | [Loss Limitations](https://cpabear.com/textbooks/reg/taxation-of-individuals/loss-limitations#passive-active-and-portfolio-income) |
| 9.10 | When losses are bigger than income | Worked problem | 10 | One big loss, with what this year may use and what moves on to the next | [REG-01371](https://cpabear.com/ref/MCQ-REG-01371) |  | [Loss Limitations](https://cpabear.com/textbooks/reg/taxation-of-individuals/loss-limitations#computing-an-individuals-nol), [Loss Limitations](https://cpabear.com/textbooks/reg/taxation-of-individuals/loss-limitations#hurdle-4-excess-business-loss-461l) |
| 9.11 | Vacation homes and hobbies | Worked problem | 10 | A calendar of rented and personal days, and the expenses in the order that they come off | [REG-01363](https://cpabear.com/ref/MCQ-REG-01363) |  | [Loss Limitations](https://cpabear.com/textbooks/reg/taxation-of-individuals/loss-limitations#vacation-homes-rented-part-of-the-year), [Loss Limitations](https://cpabear.com/textbooks/reg/taxation-of-individuals/loss-limitations#hobby-losses-183) |
| 9.12 | Tips, overtime, seniors, and car loans | Worked problem | 11 | Pay and interest as bars, with only the part that counts in green, then all four deductions in one table |  |  | [Adjustments and Deductions](https://cpabear.com/textbooks/reg/taxation-of-individuals/adjustments-and-deductions#qualified-tips-and-qualified-overtime-2025-2028), [Adjustments and Deductions](https://cpabear.com/textbooks/reg/taxation-of-individuals/adjustments-and-deductions#senior-deduction-2025-2028), [Adjustments and Deductions](https://cpabear.com/textbooks/reg/taxation-of-individuals/adjustments-and-deductions#car-loan-interest-2025-2028) |
| 9.13 | The QBI deduction above the income limits | Worked problem | 11 | One couple's return, step by step, from the profit on Schedule C to the deduction |  |  | [Adjustments and Deductions](https://cpabear.com/textbooks/reg/taxation-of-individuals/adjustments-and-deductions#qualified-business-income-qbi-deduction), [Sole Proprietorship](https://cpabear.com/textbooks/reg/taxation-of-entities/sole-proprietorship#figuring-qbi-from-schedule-c) |

### 10. Tax, credits, and the finished return

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 10.1 | How the tax is stacked | Worked problem | 12 | Taxable income as a bar in parts: ordinary income through its brackets, long-term gain on top | [REG-00551](https://cpabear.com/ref/MCQ-REG-00551) |  | [Tax Computation and Credits](https://cpabear.com/textbooks/reg/taxation-of-individuals/tax-computation-and-credits#ordinary-income-rates) |
| 10.2 | Child, education, and care credits | Worked problem | 12 | The tax as a bar that credits push down to zero, where only refundable credits go below | [REG-00571](https://cpabear.com/ref/MCQ-REG-00571) | TBS-REG-00031 | [Tax Computation and Credits](https://cpabear.com/textbooks/reg/taxation-of-individuals/tax-computation-and-credits#refundable-and-nonrefundable-credits) |
| 10.3 | Schedule C and the self-employment tax | Worked problem | 11 | Schedule C filled in line by line, with its profit carried onto Schedule SE | [REG-00575](https://cpabear.com/ref/MCQ-REG-00575) | TBS-REG-00036 | [Sole Proprietorship](https://cpabear.com/textbooks/reg/taxation-of-entities/sole-proprietorship#deductible-business-expenses), [Other Individual Taxes](https://cpabear.com/textbooks/reg/taxation-of-individuals/other-individual-taxes#self-employment-tax) |
| 10.4 | Two surtaxes: 0.9% and 3.8% | Worked problem | 11 | One couple's wages and investment income as two bars, each crossing the same threshold line | [REG-00589](https://cpabear.com/ref/MCQ-REG-00589) | TBS-REG-00067 | [Other Individual Taxes](https://cpabear.com/textbooks/reg/taxation-of-individuals/other-individual-taxes#additional-medicare-tax) |
| 10.5 | Estimated tax safe harbors | Worked problem | 11 | Three targets side by side, with four payments building toward the lowest | [REG-00586](https://cpabear.com/ref/MCQ-REG-00586) | TBS-REG-00032 | [Other Individual Taxes](https://cpabear.com/textbooks/reg/taxation-of-individuals/other-individual-taxes#estimated-tax-and-the-underpayment-penalty) |
| 10.6 | Review a draft Form 1040 | Worked problem | 11 | A draft return's lines, each traced to a box on a form and put right, down to taxable income |  | TBS-REG-00077 | [How to Review Form 1040](https://cpabear.com/textbooks/reg/taxation-of-individuals/how-to-review-form-1040#how-to-work-a-diagnostic-message), [Review Exercise: Form 1040](https://cpabear.com/textbooks/reg/taxation-of-individuals/reviewing-form-1040#review-checklist) |
| 10.7 | Match the return to its W-2s and 1099s | Worked problem | 11 | A stack of forms, with a line from each box to its line on the return | [REG-01490](https://cpabear.com/ref/MCQ-REG-01490) |  | [How to Review Form 1040](https://cpabear.com/textbooks/reg/taxation-of-individuals/how-to-review-form-1040#information-returns-that-do-not-match), [How to Review Form 1040](https://cpabear.com/textbooks/reg/taxation-of-individuals/how-to-review-form-1040#sales-reported-on-form-1099-b) |
| 10.8 | Check the losses on a draft return | Worked problem | 10 | A draft return whose losses are crossed out and put right, one by one | [REG-01469](https://cpabear.com/ref/MCQ-REG-01469) |  | [Review Exercise: Form 1040](https://cpabear.com/textbooks/reg/taxation-of-individuals/reviewing-form-1040#exercise-2-avery-losses), [Review Exercise: Form 1040](https://cpabear.com/textbooks/reg/taxation-of-individuals/reviewing-form-1040#review-checklist) |
| 10.9 | Business expenses on Schedule C | Worked problem | 11 | A sign painter's Schedule C, filled in one cost at a time: meals, a trip, a car, a home office, and unpaid loans |  |  | [Sole Proprietorship](https://cpabear.com/textbooks/reg/taxation-of-entities/sole-proprietorship#deductible-business-expenses), [Sole Proprietorship](https://cpabear.com/textbooks/reg/taxation-of-entities/sole-proprietorship#business-meals-and-entertainment) |
| 10.10 | Clear the messages on a return's deductions | Worked problem | 10 | A couple's draft return with six messages from the software, each traced to its paper and cleared |  |  | [Reviewing Form 1040](https://cpabear.com/textbooks/reg/taxation-of-individuals/reviewing-form-1040#exercise-1-nina-and-owen-income-and-deductions), [Reviewing Form 1040](https://cpabear.com/textbooks/reg/taxation-of-individuals/how-to-review-form-1040#how-to-work-a-diagnostic-message) |
| 10.11 | One family's tax, from income to refund | Worked problem | 11 | One couple's return in four steps: tax in layers, credits, the 3.8% tax, and payments, down to the refund |  |  | [Tax Computation and Credits](https://cpabear.com/textbooks/reg/taxation-of-individuals/tax-computation-and-credits#net-capital-gain-and-qualified-dividends), [Tax Computation and Credits](https://cpabear.com/textbooks/reg/taxation-of-individuals/tax-computation-and-credits#refundable-and-nonrefundable-credits) |

### 11. Book income and the C corporation

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 11.1 | Permanent or temporary | Lesson | 11 | Book and tax as two lines on a chart: one gap that closes later, and one that never does | [REG-00650](https://cpabear.com/ref/MCQ-REG-00650) |  | [Book-Tax Differences](https://cpabear.com/textbooks/reg/taxation-of-entities/book-tax-differences#permanent-differences) |
| 11.2 | Differences that take a second look | Worked problem | 12 | Four accounts, each with a book side and a tax side that meet or never do | [REG-01471](https://cpabear.com/ref/MCQ-REG-01471) |  | [Book-Tax Differences](https://cpabear.com/textbooks/reg/taxation-of-entities/book-tax-differences#stock-options), [Book-Tax Differences](https://cpabear.com/textbooks/reg/taxation-of-entities/book-tax-differences#equity-method-investments) |
| 11.3 | From book income to taxable income: Schedule M-1 | Worked problem | 11 | Bridge from net income per books to taxable income, one line of Schedule M-1 at a time | [REG-00659](https://cpabear.com/ref/MCQ-REG-00659) | TBS-REG-00068 | [Book-Tax Differences](https://cpabear.com/textbooks/reg/taxation-of-entities/book-tax-differences#schedule-m-1-or-schedule-m-3) |
| 11.4 | Find the differences in a trial balance | Worked problem | 11 | A trial balance read line by line, with the support that decides each one | [REG-01482](https://cpabear.com/ref/MCQ-REG-01482) |  | [Book-Tax Differences](https://cpabear.com/textbooks/reg/taxation-of-entities/book-tax-differences#reviewing-a-trial-balance-for-book-tax-differences), [Book-Tax Differences](https://cpabear.com/textbooks/reg/taxation-of-entities/book-tax-differences#temporary-differences) |
| 11.5 | Review a draft Schedule M-1 | Worked problem | 11 | A draft Schedule M-1 tested against the current tax, then put right one line at a time |  | TBS-REG-00037 | [Book-Tax Differences](https://cpabear.com/textbooks/reg/taxation-of-entities/book-tax-differences#schedule-m-1-format) |
| 11.6 | A corporation's gifts: the floor and the cap | Worked problem | 10 | One gift as a bar between two lines, the 1% floor and the 10% cap | [REG-01268](https://cpabear.com/ref/MCQ-REG-01268) |  | [C Corporation](https://cpabear.com/textbooks/reg/taxation-of-entities/c-corporation#charitable-contributions) |
| 11.7 | The dividends-received deduction | Worked problem | 11 | Three corporations in a chain, with ownership on each link, then three cases in a table | [REG-00751](https://cpabear.com/ref/MCQ-REG-00751) | TBS-REG-00038 | [C Corporation](https://cpabear.com/textbooks/reg/taxation-of-entities/c-corporation#dividends-received-deduction) |
| 11.8 | NOLs, capital losses, and the order of the limits | Worked problem | 11 | Step strip of the order, over a table that fills one deduction at a time | [REG-01339](https://cpabear.com/ref/MCQ-REG-01339) | TBS-REG-00040 | [C Corporation](https://cpabear.com/textbooks/reg/taxation-of-entities/c-corporation#capital-gains-and-losses) |
| 11.9 | Pay, bad debts, and the interest limit | Worked problem | 11 | Income statement as a document, with three expenses marked and cut to what the tax law allows | [REG-00766](https://cpabear.com/ref/MCQ-REG-00766) |  | [C Corporation](https://cpabear.com/textbooks/reg/taxation-of-entities/c-corporation#compensation) |
| 11.10 | The corporation's tax, credits, and payments | Worked problem | 11 | Bridge from the 21% tax through credits and four payments to the balance due | [REG-00763](https://cpabear.com/ref/MCQ-REG-00763) | TBS-REG-00078 | [C Corporation](https://cpabear.com/textbooks/reg/taxation-of-entities/c-corporation#the-21-flat-rate) |
| 11.11 | Schedule M-3, column by column | Worked problem | 10 | Four-column Schedule M-3 bridge from book income to taxable income |  |  | [Book-Tax Differences](https://cpabear.com/textbooks/reg/taxation-of-entities/book-tax-differences#schedule-m-3-format), [Book-Tax Differences](https://cpabear.com/textbooks/reg/taxation-of-entities/book-tax-differences#schedule-m-1-or-schedule-m-3) |
| 11.12 | Form 1120 from start to finish | Worked problem | 11 | Full Form 1120 waterfall: gross income, charitable, DRD, NOL, tax, and payments |  |  | [C Corporation](https://cpabear.com/textbooks/reg/taxation-of-entities/c-corporation#putting-it-together), [C Corporation](https://cpabear.com/textbooks/reg/taxation-of-entities/c-corporation#the-basic-formula) |

### 12. Partnerships and LLCs

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 12.1 | Putting property into a partnership | Worked problem | 11 | Two T accounts, the partner's outside basis and the partnership's inside basis, fed by one deed | [REG-00712](https://cpabear.com/ref/MCQ-REG-00712) | TBS-REG-00041 | [General Partnership](https://cpabear.com/textbooks/reg/taxation-of-entities/general-partnership#contributions-to-the-partnership) |
| 12.2 | Form 1065: page 1 or Schedule K | Worked problem | 10 | A trial balance dealt line by line into page 1 and Schedule K | [REG-00808](https://cpabear.com/ref/MCQ-REG-00808) | TBS-REG-00042 | [General Partnership](https://cpabear.com/textbooks/reg/taxation-of-entities/general-partnership#how-form-1065-works), [Review Exercise: Forms 1120-S and 1065](https://cpabear.com/textbooks/reg/taxation-of-entities/reviewing-forms-1120-s-and-1065#classification-reference) |
| 12.3 | Guaranteed payments and self-employment income | Worked problem | 10 | The year's profit as a bar: one partner's fixed slice comes off first, then the split | [REG-00418](https://cpabear.com/ref/MCQ-REG-00418) | TBS-REG-00044 | [General Partnership](https://cpabear.com/textbooks/reg/taxation-of-entities/general-partnership#guaranteed-payments), [Gross Income](https://cpabear.com/textbooks/reg/taxation-of-individuals/gross-income#guaranteed-payments-from-a-partnership) |
| 12.4 | A partner's outside basis, year by year | Worked problem | 10 | Rollforward table over three years, with a line at zero that basis cannot cross | [REG-00704](https://cpabear.com/ref/MCQ-REG-00704) | TBS-REG-00043 | [General Partnership](https://cpabear.com/textbooks/reg/taxation-of-entities/general-partnership#the-base-mnemonic) |
| 12.5 | Limited partners: debt, risk, and passive losses | Worked problem | 11 | Two partners side by side, with each loan drawn to the partner who carries it | [REG-00721](https://cpabear.com/ref/MCQ-REG-00721) | TBS-REG-00080 | [Limited Partnership](https://cpabear.com/textbooks/reg/taxation-of-entities/limited-partnership#basis-and-liabilities) |
| 12.6 | When partnership debt changes a partner's basis | Worked problem | 10 | One stack of debt, cut into new shares each time that something changes | [REG-01439](https://cpabear.com/ref/MCQ-REG-01439) |  | [Limited Partnership](https://cpabear.com/textbooks/reg/taxation-of-entities/limited-partnership#basis-and-liabilities), [General Partnership](https://cpabear.com/textbooks/reg/taxation-of-entities/general-partnership#partners-tax-basis-outside-basis) |
| 12.7 | Review a draft Form 1065 | Worked problem | 11 | A draft Form 1065 beside its ledger and agreement, with each amount carried to the right line |  | TBS-REG-00070 | [General Partnership](https://cpabear.com/textbooks/reg/taxation-of-entities/general-partnership#ordinary-business-income-vs-separately-stated-items), [Review Exercise: Forms 1120-S and 1065](https://cpabear.com/textbooks/reg/taxation-of-entities/reviewing-forms-1120-s-and-1065#how-to-work-a-diagnostic-message) |
| 12.8 | Clear the messages on a draft Form 1065 | Worked problem | 12 | A draft Form 1065 with a message pinned to each line, and the paper that clears it | [REG-01411](https://cpabear.com/ref/MCQ-REG-01411) |  | [Review Exercise: Forms 1120-S and 1065](https://cpabear.com/textbooks/reg/taxation-of-entities/reviewing-forms-1120-s-and-1065#exercise-2-grizzly-partners-form-1065), [Review Exercise: Forms 1120-S and 1065](https://cpabear.com/textbooks/reg/taxation-of-entities/reviewing-forms-1120-s-and-1065#how-to-work-a-diagnostic-message) |
| 12.9 | How an LLC is taxed | Lesson | 10 | Decision tree from the number of members to the return that gets filed | [REG-00732](https://cpabear.com/ref/MCQ-REG-00732) | TBS-REG-00059 | [Limited Liability Company](https://cpabear.com/textbooks/reg/taxation-of-entities/limited-liability-company#default-classification-rules) |
| 12.10 | Partners' capital accounts, and amounts owed at year-end | Worked problem | 11 | Tax-basis capital accounts vs. outside basis and year-end related-party accruals |  |  | [Reviewing Forms 1120-S and 1065](https://cpabear.com/textbooks/reg/taxation-of-entities/reviewing-forms-1120-s-and-1065#partners-capital-accounts), [Reviewing Forms 1120-S and 1065](https://cpabear.com/textbooks/reg/taxation-of-entities/reviewing-forms-1120-s-and-1065#amounts-owed-to-owners-at-year-end) |
| 12.11 | Cash out of a partnership | Worked problem | 10 | Ordering rules and gain when cash distributions exceed outside basis |  |  | [General Partnership](https://cpabear.com/textbooks/reg/taxation-of-entities/general-partnership#nonliquidating-current-distributions), [General Partnership](https://cpabear.com/textbooks/reg/taxation-of-entities/general-partnership#limits-on-deducting-partnership-losses) |
| 12.12 | An LLC that changes how it is taxed | Worked problem | 10 | Single-to-multi-member conversions and check-the-box elections |  |  | [Limited Liability Company](https://cpabear.com/textbooks/reg/taxation-of-entities/limited-liability-company#tax-effect-of-changing-classification), [Limited Liability Company](https://cpabear.com/textbooks/reg/taxation-of-entities/limited-liability-company#when-the-number-of-members-changes) |

### 13. S corporations

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 13.1 | Who can be an S corporation, and how to elect | Lesson | 10 | Form 2553 as a document, with a shareholder list beside it, checked name by name | [REG-00773](https://cpabear.com/ref/MCQ-REG-00773) | TBS-REG-00047 | [S Corporation](https://cpabear.com/textbooks/reg/taxation-of-entities/s-corporation#eligibility-requirements) |
| 13.2 | How the S election ends | Lesson | 10 | One year's calendar cut into an S part and a C part, at a different date for each cause | [REG-00780](https://cpabear.com/ref/MCQ-REG-00780) |  | [S Corporation](https://cpabear.com/textbooks/reg/taxation-of-entities/s-corporation#1-voluntary-revocation) |
| 13.3 | Ordinary or separately stated on Form 1120-S | Worked problem | 10 | Income and expense items sorted into two columns, with only one total carried to page 1 | [REG-00782](https://cpabear.com/ref/MCQ-REG-00782) | TBS-REG-00069 | [S Corporation](https://cpabear.com/textbooks/reg/taxation-of-entities/s-corporation#ordinary-business-income-and-separately-stated-items) |
| 13.4 | Separately stated or not? Twenty items | Worked problem | 10 | Twenty cards dropped into two trays, for an S corporation and for a partnership | [REG-01407](https://cpabear.com/ref/MCQ-REG-01407) |  | [Review Exercise: Forms 1120-S and 1065](https://cpabear.com/textbooks/reg/taxation-of-entities/reviewing-forms-1120-s-and-1065#classification-reference), [Review Exercise: Forms 1120-S and 1065](https://cpabear.com/textbooks/reg/taxation-of-entities/reviewing-forms-1120-s-and-1065#interest-expense-business-or-investment) |
| 13.5 | Stock basis, in order | Worked problem | 10 | Bridge from opening to closing stock basis, with the order numbered along the top | [REG-00789](https://cpabear.com/ref/MCQ-REG-00789) |  | [S Corporation](https://cpabear.com/textbooks/reg/taxation-of-entities/s-corporation#stock-basis-ordering) |
| 13.6 | Lending to your own S corporation: debt basis | Worked problem | 10 | Two tanks, stock and debt, that a loss drains in order and income refills in reverse | [REG-00803](https://cpabear.com/ref/MCQ-REG-00803) | TBS-REG-00045 | [S Corporation](https://cpabear.com/textbooks/reg/taxation-of-entities/s-corporation#debt-basis) |
| 13.7 | A shareholder's basis over three years | Worked problem | 10 | Two accounts side by side, stock and debt, over three years | [REG-01446](https://cpabear.com/ref/MCQ-REG-01446) |  | [S Corporation](https://cpabear.com/textbooks/reg/taxation-of-entities/s-corporation#losses-limited-to-stock-and-debt-basis), [S Corporation](https://cpabear.com/textbooks/reg/taxation-of-entities/s-corporation#repayment-of-a-shareholder-loan-with-reduced-basis) |
| 13.8 | The accumulated adjustments account and distributions | Worked problem | 10 | One distribution poured down through four layers, each with its own tax result | [REG-00802](https://cpabear.com/ref/MCQ-REG-00802) | TBS-REG-00046 | [S Corporation](https://cpabear.com/textbooks/reg/taxation-of-entities/s-corporation#computing-aaa-for-the-year) |
| 13.9 | Salary, benefits, or distribution | Lesson | 11 | The same \$100,000 paid to an owner two ways, as bars with the payroll tax marked | [REG-00805](https://cpabear.com/ref/MCQ-REG-00805) | TBS-REG-00079 | [S Corporation](https://cpabear.com/textbooks/reg/taxation-of-entities/s-corporation#fringe-benefits-for-more-than-2-shareholders) |
| 13.10 | Clear the messages on a draft Form 1120-S | Worked problem | 10 | Draft return as a document, with each software message pinned to a line and cleared | [REG-00844](https://cpabear.com/ref/MCQ-REG-00844) | TBS-REG-00049 | [Review Exercise: Forms 1120-S and 1065](https://cpabear.com/textbooks/reg/taxation-of-entities/reviewing-forms-1120-s-and-1065#how-to-work-a-diagnostic-message) |
| 13.11 | The AAA and Schedule M-2 | Worked problem | 11 | Tracking AAA, OAA, and accumulated E&P through losses and distributions |  |  | [Review Exercise: Forms 1120-S and 1065](https://cpabear.com/textbooks/reg/taxation-of-entities/reviewing-forms-1120-s-and-1065#schedule-m-2-and-the-accumulated-adjustments-account), [S Corporation](https://cpabear.com/textbooks/reg/taxation-of-entities/s-corporation#computing-aaa-for-the-year) |

### 14. Exempt organizations and states

Real case for 14.2: Two cases that set the line. Wisconsin v. Wrigley, 1992: replacing stale gum, selling gum from agency stock checks, and storing it went beyond asking for orders, so the state could tax the company ([opinion](https://www.law.cornell.edu/supremecourt/text/505/214)). South Dakota v. Wayfair, 2018: a seller need not be present in a state for the state to make it collect sales tax ([opinion](https://www.law.cornell.edu/supremecourt/text/17-494)).

| No. | Video | Type | Min | Main visual | Question | Simulation | Source |
|---|---|---|---:|---|---|---|---|
| 14.1 | Which exempt organization is it | Lesson | 11 | Six organizations sorted into columns by type, then by whether a gift is deductible | [REG-00859](https://cpabear.com/ref/MCQ-REG-00859) | TBS-REG-00060 | [Tax-Exempt Organizations](https://cpabear.com/textbooks/reg/taxation-of-entities/tax-exempt-organizations#exempt-purposes) |
| 14.2 | Can the state tax you: nexus | Lesson | 10 | Map of two states, with a salesperson, a repair truck, and a warehouse crossing the line | [REG-00864](https://cpabear.com/ref/MCQ-REG-00864) |  | [State and Local Taxation](https://cpabear.com/textbooks/reg/taxation-of-entities/state-and-local-taxation#nexus) |
| 14.3 | Business or nonbusiness income: apportion or allocate | Lesson | 10 | Each kind of income sent to one state whole or to a pot that every state shares | [REG-00868](https://cpabear.com/ref/MCQ-REG-00868) |  | [State and Local Taxation](https://cpabear.com/textbooks/reg/taxation-of-entities/state-and-local-taxation#allocation-vs-apportionment) |
| 14.4 | Apportionment: three factors or one | Worked problem | 9 | Three fractions filled in side by side, averaged, then reweighted | [REG-00870](https://cpabear.com/ref/MCQ-REG-00870) | TBS-REG-00058 | [State and Local Taxation](https://cpabear.com/textbooks/reg/taxation-of-entities/state-and-local-taxation#the-traditional-three-factor-formula) |
| 14.5 | Charities, foundations, and everyone else | Lesson | 11 | One $200,000 gift sent to a public charity or to a family foundation, then what each group still owes |  |  | [Tax-Exempt Organizations](https://cpabear.com/textbooks/reg/taxation-of-entities/tax-exempt-organizations#private-foundations), [Tax-Exempt Organizations](https://cpabear.com/textbooks/reg/taxation-of-entities/tax-exempt-organizations#other-section-501c-organizations) |
| 14.6 | State tax: one business, several companies | Worked problem | 9 | A chair factory and its sister shop, taxed apart and then as one business |  |  | [State and Local Taxation](https://cpabear.com/textbooks/reg/taxation-of-entities/state-and-local-taxation#combined-reporting), [State and Local Taxation](https://cpabear.com/textbooks/reg/taxation-of-entities/state-and-local-taxation#computing-state-taxable-income) |

## Real cases

Ten, all from sources that were opened, and noted above with their units: Bittner (2.2), Loper Bright (2.6), Ultramares (2.8), Arthur Young (2.9), Leonard v. Pepsico (3.4), Siemens (5.3), Glenshaw Glass (8.4), Lucas v. Earl (8.6), and Wrigley and Wayfair (14.2). Each needs only a sentence or two at the start of its video.

## The rewrite, and what it has room for

In December 2026 the owner chose the pilot's format for the whole section (see [WRITING.md](../WRITING.md)): the topic first, then a real company or case, no question at the end, and more depth. The Question column above is for the practice videos to come. The time that leaves goes first to what each video's own sections of the chapter say, and then to the topics that had no video. Each of these is a slide or two, where the chapter teaches it:

| Video | Room for |
|---|---|
| 1.6 | What it takes to get a license, moving it to another state, and the PCAOB |
| 1.7 | Math error notices, and interest |
| 3.1 | Ending an agency |
| 3.10 | Auctions |
| 3.11 | Entrusting goods, and voidable title |
| 4.4 | Reaffirming a debt |
| 5.2 | The premium tax credit and the small employer's credit |
| 5.5 | How a corporation is formed, and what venture investors get |
| 8.2 | The kiddie tax |
| 8.4 | Gambling |
| 8.8 | Who must file |
| 9.1 | The deductions for tips, overtime, seniors, and car loans |
| 9.2 | Joining an HSA partway through the year, and Roth conversions |
| 10.1 | The alternative minimum tax, in a sentence or two |
| 10.2 | The adoption and energy credits |
| 11.3 | Schedule M-3 |
| 11.10 | The research and foreign tax credits, and the penalty taxes |
| 12.9 | Changing an LLC's classification |
| 13.1 | The trusts that may own the stock |
| 14.1 | A private foundation's taxes |
| 14.4 | Combined reporting, and pass-through entity taxes |

A topic whose sections the chapter keeps short stays short in the video too, and one that makes a video run past 11 minutes stays out. Written advice (1.3), parol evidence, assignment, and third-party beneficiaries (3.7), worthless securities, Section 1244 stock, and nonbusiness bad debts (6.7), research costs (7.5), an individual's net operating loss (9.10), vacation homes (9.11), and stock options (11.2) were in this table too, until each got a video of its own on December 30, 2026.

## What stays in the text

When the first videos were planned, these sections got none of their own. The lessons added since then cover some of them, so search the scripts before you call a topic missing (`grep -rli "kiddie tax" videos/reg`). Most are narrow rules, or topics that the REG blueprint does not name:

- **Not named in the blueprint:** the alternative minimum tax and its credit, forming a corporation (Section 351), corporate distributions and earnings and profits, the corporate penalty taxes, and the chapter on venture capital
- **Ethics and procedures:** what it takes to get a license, the PCAOB, math error notices, interest, and moving a license to another state
- **Business law:** ending an agency, auctions, entrusting and voidable title, reaffirmation agreements, and the health care credits
- **Individuals:** who must file, the kiddie tax, gambling, the deductions for tips, overtime, seniors, and car loans, partial-year HSA rules, Roth conversions, and the adoption and energy credits
- **Entities:** Schedule M-3 in detail, the research and foreign tax credits, trusts that may own S corporation stock beyond a mention, a change in an LLC's classification, private foundation taxes in detail, combined reporting, and pass-through entity taxes
- **Simulations with no video:** TBS-REG-00033, TBS-REG-00039, TBS-REG-00048, TBS-REG-00050, TBS-REG-00056, TBS-REG-00061, TBS-REG-00071. They repeat a topic that has another simulation, or cover one of the topics above. TBS-REG-00048 (Form 1120 from a trial balance) is a good one, but its exhibit has too many lines to read on a screen.
