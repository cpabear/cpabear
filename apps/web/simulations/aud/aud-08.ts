import type { TbsQuestion } from "@cpabear/core/simulation/types";
import {
  ANY_TIMES,
  SCROLL,
  cell,
  cr,
  dr,
  exhibit,
  fields,
  grid,
  head,
  journal,
  num,
  ol,
  p,
  pick,
  picker,
  review,
  rfields,
  rp,
  segment,
  table,
  ul,
} from "../build";

/** The instructions for every document review task in this file. */
const REVISE =
  "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].";

/* ---- TBS-AUD-00071: the Code of Professional Conduct beyond independence -- */

const feeRule = picker([
  "Not allowed, even if the firm discloses it to the client",
  "Allowed only if the firm discloses it to the client",
  "Allowed as proposed, with no disclosure to make under the rule",
  "Allowed only if a partner outside the engagement approves it",
]);

const recordRule = picker([
  "Provide it; no unpaid fee lets the firm hold it back",
  "Provide it, but the firm may first collect the fee due for that work",
  "Provide it only after Tansley pays everything it owes the firm",
  "The firm need not provide it, because it is the firm's property",
]);

const codeOfConduct: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00071",
  title: "AICPA Code beyond independence: fees, client records, conflicts and confidentiality",
  blueprint: "I-A-1",
  skill: "Application",
  reference: "/textbooks/aud/ethics-professional-responsibilities-and-general-principles/code-of-professional-conduct",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "clients",
      "Client Service List",
      p("**Yarrowby Stent LLP**\n**Services to selected clients, Years 2 and 3**"),
      table(
        ["Client", "What the firm does for the client"],
        [
          ["Obermoss Canoe Co.", "Audits the annual financial statements."],
          [
            "Fenlark Radio LLC",
            "Compiles the annual financial statements, which Fenlark gives to its bank. The firm is independent of Fenlark, and the compilation report says nothing about independence.",
          ],
          [
            "Jessamy Orchards LLC",
            "Compiles the annual financial statements, which Jessamy gives to its lender. The firm is not independent of Jessamy, and the compilation report says so.",
          ],
          [
            "Umberlee Tutoring Co.",
            "Keeps the books each month and prepares the income tax returns. The firm issues no report on Umberlee's financial statements.",
          ],
        ],
        { widths: [190, null] },
      ),
      p("None of the four is an SEC registrant. The firm examines no prospective financial information. All four have paid their fees to date."),
    ),
    exhibit(
      "fees",
      "Proposed Fee Arrangements",
      fields(
        ["From:", "Nerys Lathbury, managing partner"],
        ["To:", "Ethics committee"],
        ["Date:", "January 12, Year 3"],
        ["Subject:", "Six proposals for Year 3"],
      ),
      ol(
        "The vendor of an inventory system will pay us 8% of the price if Obermoss buys the system on our recommendation.",
        "A CPA firm that specializes in state sales tax will pay us $1,500 if we refer Obermoss to it for that work.",
        "An insurance agency will pay us 5% of the first year's premium if Jessamy buys a crop policy that we recommend.",
        "Fenlark wants us to look for savings in its tower leases. Our fee would be 25% of the first year's savings.",
        "Umberlee wants us to look for savings in its rent and utilities. Our fee would be 25% of the first year's savings.",
        "Umberlee wants us to prepare an amended Year 1 income tax return to claim a refund. Our fee would be 20% of the refund.",
      ),
      p("We have not yet told any client about the payments that others would make to us."),
    ),
    exhibit(
      "records",
      "Records Request from Tansley",
      fields(
        ["From:", "Ansel Quaife, Chief Financial Officer, Tansley Boatworks Inc."],
        ["To:", "Yarrowby Stent LLP"],
        ["Date:", "January 9, Year 3"],
        ["Subject:", "Our records"],
      ),
      p("We have moved our accounting work to another firm. Please send us the following:"),
      ol(
        "the original vendor contracts and bank statements that we gave you;",
        "the Year 2 general ledger that you prepared for us;",
        "the adjusting entries from your review of our Year 1 financial statements, which are not in our books; and",
        "your working papers for the Year 1 review.",
      ),
      p(
        "*Billing department's note:* Tansley paid in full for the Year 1 review, including the adjusting entries. It still owes $6,400 for the Year 2 general ledger. It owes us nothing else.",
      ),
    ),
    exhibit(
      "questions",
      "Questions from Staff",
      ol(
        "**Two clients, one building.** Umberlee wants to buy a building that Jessamy is selling. Each has asked us to advise it on the price and the terms.",
        "**Requests for Obermoss's information.** Four people asked for it this week, and Obermoss has not consented to any of the requests. Its bank wants to know why gross margin fell. A shareholder with 4% of its stock wants the depreciation schedules. The reviewer for our firm's peer review selected the Obermoss audit file. A supplier wants to know how quickly Obermoss pays.",
        "**A free AI tool.** May I paste Umberlee's payroll register into a free online assistant to summarize it? Its terms let the provider keep and use whatever we enter.",
        "**A former colleague.** Odalys Verrinder, an AICPA member, is now assistant controller at a manufacturer that we do not serve. The controller wants to capitalize $300,000 of repairs. Odalys is sure that this would materially misstate the financial statements and has said so to the controller, who will not change the entry. What does the Code ask Odalys to do next?",
      ),
    ),
  ],
  body: [
    p(
      "You serve on the ethics committee of Yarrowby Stent LLP, a CPA firm whose partners are all AICPA members. The committee is deciding how the AICPA Code of Professional Conduct applies to the proposals, the records request, and the questions in the exhibits above.",
    ),
    p(
      "**Part 1.** For each proposal in column A, select in column B how the Code's rules on contingent fees, commissions, and referral fees apply to it. " +
        ANY_TIMES,
    ),
    grid("fees", [400, 430], [
      [head("Proposal"), head("How the Code applies")],
      [
        cell("1. Inventory system vendor's payment (Obermoss)"),
        feeRule(
          "Not allowed, even if the firm discloses it to the client",
          "Obermoss is an audit client, and a member may not accept a commission for recommending a product to an audit client. The vendor's 8% is a commission. Disclosure makes a commission acceptable only when the client receives none of the attest services that the rule lists.",
        ),
      ],
      [
        cell("2. Sales tax firm's payment (Obermoss)"),
        feeRule(
          "Allowed only if the firm discloses it to the client",
          "The $1,500 is a referral fee, because it pays for recommending the services of a CPA. The Code allows referral fees for any client, audit clients included, as long as the firm discloses them to the client. The ban on commissions covers products and services of others, not referrals to a CPA.",
        ),
      ],
      [
        cell("3. Insurance agency's payment (Jessamy)"),
        feeRule(
          "Allowed only if the firm discloses it to the client",
          "A compilation that third parties will use blocks a commission only when the report does not disclose a lack of independence. The report on Jessamy's statements does disclose it. The commission is therefore allowed, and the firm must tell Jessamy about it.",
        ),
      ],
      [
        cell("4. Fee for finding savings in the tower leases (Fenlark)"),
        feeRule(
          "Not allowed, even if the firm discloses it to the client",
          "A fee of 25% of the savings is contingent on a result. The firm may not charge one to a client whose financial statements it compiles when a third party will use them and the report does not disclose a lack of independence. Fenlark's bank uses the statements, and the report is silent about independence.",
        ),
      ],
      [
        cell("5. Fee for finding savings in rent and utilities (Umberlee)"),
        feeRule(
          "Allowed as proposed, with no disclosure to make under the rule",
          "The ban on contingent fees covers attest clients and tax return work. Umberlee receives only bookkeeping and tax services, and a study of rent and utilities is not a tax return or a refund claim. Umberlee itself agrees to pay the fee, so there is no outside payment to disclose.",
        ),
      ],
      [
        cell("6. Fee for the amended income tax return (Umberlee)"),
        feeRule(
          "Not allowed, even if the firm discloses it to the client",
          "A member may never charge a contingent fee to prepare an original or amended tax return or a claim for a refund. This ban applies to every client, so it does not matter that Umberlee receives no attest services. The firm could charge a fixed or hourly fee instead.",
        ),
      ],
    ]),
    p(
      "**Part 2.** For each item that Tansley requested, select in column B what the Code requires of the firm. " + ANY_TIMES,
    ),
    grid("records", [400, 430], [
      [head("Item requested"), head("What the Code requires")],
      [
        cell("1. Vendor contracts and bank statements"),
        recordRule(
          "Provide it; no unpaid fee lets the firm hold it back",
          "These are records that the client provided, so they must go back to Tansley on request, even while fees are unpaid. Holding them to collect the $6,400 would be an act discreditable to the profession.",
        ),
      ],
      [
        cell("2. Year 2 general ledger"),
        recordRule(
          "Provide it, but the firm may first collect the fee due for that work",
          "The ledger is a client record that the firm prepared. The firm must provide it, but it may first require payment of the fee due for that work. Tansley still owes $6,400 for this ledger.",
        ),
      ],
      [
        cell("3. Adjusting entries from the Year 1 review"),
        recordRule(
          "Provide it; no unpaid fee lets the firm hold it back",
          "Adjusting entries that are not in the client's books are supporting records. The firm may hold them only for a fee due on that same work, and Tansley has paid for the review in full. The $6,400 is owed for different work, so it does not count here.",
        ),
      ],
      [
        cell("4. Working papers for the Year 1 review"),
        recordRule(
          "The firm need not provide it, because it is the firm's property",
          "Working papers are prepared solely for the engagement and belong to the member. The firm does not have to give them to the client, whether or not every fee has been paid.",
        ),
      ],
    ]),
    p("**Part 3.** For each question in the *Questions from Staff* exhibit, select the best answer in column B."),
    grid("questions", [330, 500], [
      [head("Question"), head("Answer")],
      [
        cell("1. May the firm advise both Umberlee and Jessamy on the sale of the building?"),
        pick(
          [
            "Yes, without conditions, because neither of them is an audit client of the firm",
            "Yes, if a different team advises each one, so that neither has to be told about the other",
            "Only if safeguards are adequate and both clients consent after hearing of the conflict",
            "No, because the Code bars a firm from ever advising both sides of a transaction",
          ],
          "Only if safeguards are adequate and both clients consent after hearing of the conflict",
          "Advising the buyer and the seller of the same building is a conflict of interest under the Integrity and Objectivity Rule. That rule covers every client, not only audit clients. The firm evaluates the threat, discloses the conflict to both, and obtains their consent. If safeguards cannot make the threat acceptable, it declines or ends the service.",
        ),
      ],
      [
        cell("2. Which request may the firm meet without Obermoss's consent?"),
        pick(
          ["The bank's request", "The shareholder's request", "The peer reviewer's request", "The supplier's request"],
          "The peer reviewer's request",
          "The Confidential Client Information Rule does not prevent a review of the firm's work in a peer review, so no consent is needed for that. Banks, shareholders, and suppliers are outsiders under the rule. The firm needs Obermoss's specific consent before it tells them anything.",
        ),
      ],
      [
        cell("3. May the staff member paste the payroll register into the free AI tool?"),
        pick(
          [
            "Yes, because software rather than a person will read the register",
            "Yes, if a manager reviews the summary for mistakes before anyone at the firm relies on it",
            "No, unless the provider is bound to confidentiality or Umberlee specifically consents",
            "No, because the Code does not let members use AI tools for client work",
          ],
          "No, unless the provider is bound to confidentiality or Umberlee specifically consents",
          "A provider that can keep and use what is entered is a third party, so pasting the register would disclose confidential client information. The firm needs a contract that requires confidentiality or the client's specific consent. Reviewing the output is good practice but does not cure the disclosure, and the Code does not ban AI tools.",
        ),
      ],
      [
        cell("4. What does the Code ask Odalys Verrinder to do next?"),
        pick(
          [
            "Record the entry, because the controller is responsible for the accounting records",
            "Take the concern to a higher level, such as the CFO or the audit committee",
            "Report the controller to the state board of accountancy before telling anyone else",
            "Resign at once, because staying would subordinate judgment to the controller's",
          ],
          "Take the concern to a higher level, such as the CFO or the audit committee",
          "A member in business may not subordinate judgment to a supervisor's. When a talk with the supervisor does not settle a material difference, the member raises it with higher levels in the organization. Leaving the employer and telling outsiders are matters to consider only if that fails too.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00072: letter to an issuer's audit committee ---------------- */

const auditCommitteeLetter: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00072",
  title: "Communicating with an issuer's audit committee: review of a draft letter",
  blueprint: "I-F-2",
  skill: "Application",
  reference: "/textbooks/aud/completing-the-audit-and-reporting/communications-with-audit-committees",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "summary",
      "Audit Completion Summary",
      p("**Nantmoor Seating Corp.**\n**Summary for the engagement partner, Year 2 audit**"),
      ul(
        "**Engagement.** Nantmoor, an issuer, makes and installs seating for theaters and stadiums. It is a non-accelerated filer. We were engaged to audit its financial statements for the year ended December 31, Year 2, but not its internal control over financial reporting.",
        "**Dates.** The audit committee meets on March 12, Year 3. We expect to issue an unqualified opinion on March 20, Year 3, the day Nantmoor files its Form 10-K.",
        "**Materiality.** Overall materiality is $700,000. Amounts below $35,000 are clearly trivial.",
        "**Tooling.** Nantmoor depreciates its production tooling, a material asset, by the straight-line method. We discussed the units-of-production method with the CFO. GAAP permits both. We prefer units-of-production, because the tooling wears out with use and would then bear more depreciation in busy years.",
        "**Customer rebates.** The CFO wanted to record $640,000 of rebates on Year 2 sales as a Year 3 expense. Everyone had the full facts from the start. After two meetings, the CFO agreed to record them in Year 2.",
        "**Uncorrected misstatements.** Management has not corrected two misstatements that total $85,000. We gave management schedule UM-1, which lists them, on February 27, Year 3. We concluded that they are immaterial, alone and together, after considering their size and nature.",
        "**Critical audit matter.** Revenue from installation contracts.",
        "**Independence.** Our last written communication to the audit committee about independence is dated March 15, Year 2. We also prepare Nantmoor's income tax returns, a service that the committee approved in advance.",
      ),
      p("**Control deficiencies identified**"),
      table(
        ["Area", "What we found", "Partner's evaluation"],
        [
          [
            "Installation contract revenue",
            "No one reviews the project managers' estimates of progress, which drive revenue. Our tests found that revenue was overstated by $910,000. Management corrected it.",
            "Reasonable possibility that a material misstatement would not be prevented or detected on a timely basis",
          ],
          [
            "Access to the purchasing system",
            "Former employees kept their access for up to 60 days.",
            "Less severe than a material weakness, but important enough to merit the audit committee's attention",
          ],
        ],
        { widths: [170, null, 270] },
      ),
      p("We performed no tests of controls over payroll. Our payroll work was substantive and found no misstatements."),
    ),
    exhibit(
      "email",
      "Email from CFO",
      fields(
        ["From:", "Tobias Wrenshall, Chief Financial Officer, Nantmoor Seating Corp."],
        ["To:", "Engagement partner, Ecklestone Wray LLP"],
        ["Date:", "March 5, Year 3"],
        ["Subject:", "Your letter to the audit committee"],
      ),
      p("Three requests before you finish the letter:"),
      ol(
        "Please hold the written comments on our controls until after the 10-K is filed. A friend at a private company says that auditors have 60 days.",
        "We settled the rebate question, so there is no need to raise it with the committee.",
        "Our equipment lender would like some comfort about payroll. Could you add a line that says you found no significant deficiencies there?",
      ),
      p("Tobias"),
    ),
  ],
  body: [
    p(
      "Your firm, Ecklestone Wray LLP, is completing its audit of the Year 2 financial statements of Nantmoor Seating Corp., an issuer, under PCAOB standards. A staff accountant drafted the letter below for the audit committee's March 12, Year 3, meeting. It covers matters from the audit and the control deficiencies that the team identified. Review the draft against the exhibits and the PCAOB's requirements.",
    ),
    p(REVISE),
    review(
      "letter",
      rfields(
        ["To:", "Audit Committee, Nantmoor Seating Corp."],
        ["From:", "Ecklestone Wray LLP"],
        ["Date:", "March 12, Year 3"],
        ["Re:", "Audit of the financial statements for the year ended December 31, Year 2"],
      ),
      rp("**Internal control over financial reporting**"),
      rp(
        segment(
          "purpose",
          "The objective of our audit was to report on the financial statements and not to provide assurance on internal control.",
          [
            "The objective of our audit was to report on the financial statements and on the effectiveness of internal control.",
            "The objective of our audit was to report on the financial statements and to provide limited assurance on internal control.",
          ],
          "original",
          "In an audit of the financial statements alone, the written communication says that the audit was not meant to provide assurance on internal control. Nantmoor is a non-accelerated filer, and the firm was not engaged to audit its internal control. The other versions claim an opinion or a level of assurance that the firm is not giving.",
        ),
        " ",
        segment(
          "timing",
          "We will describe the control deficiencies that we identified in a letter to be sent within 60 days after our report is issued.",
          [
            "We describe below, before our report is issued, the control deficiencies that we identified.",
            "We will describe the control deficiencies that we identified orally at the meeting, without a written communication.",
          ],
          "We describe below, before our report is issued, the control deficiencies that we identified.",
          "For an issuer, significant deficiencies and material weaknesses must be communicated in writing before the auditor's report is issued. The 60-day limit in the CFO's email comes from the AICPA's standards for nonissuers. Telling the committee orally is not enough under either set of standards.",
        ),
      ),
      rp(
        "*Installation contract revenue.* No one reviews the project managers' estimates of progress on installation contracts. Our procedures identified a $910,000 overstatement of revenue, which management corrected. ",
        segment(
          "severity",
          "Because management corrected the misstatement, we consider this to be a significant deficiency.",
          [
            "Because the audit committee oversees management's estimates, we consider this to be a deficiency that only management needs to address.",
            "Because a material misstatement might not be prevented or detected on a timely basis, we consider this to be a material weakness.",
          ],
          "Because a material misstatement might not be prevented or detected on a timely basis, we consider this to be a material weakness.",
          "The partner found a reasonable possibility that a material misstatement would not be prevented or detected on a timely basis, which is the definition of a material weakness. The $910,000 error exceeded materiality of $700,000, and the company's controls missed it. Correcting the error does not make the control less deficient.",
        ),
      ),
      rp(
        "*Access to the purchasing system.* Former employees kept access to the purchasing system for up to 60 days after they left. We consider this to be a significant deficiency, which is less severe than a material weakness yet important enough to merit your attention.",
      ),
      rp(
        segment(
          "payroll",
          "We identified no significant deficiencies in the Company's controls over payroll.",
          [
            "The Company's controls over payroll were effective throughout Year 2.",
            "Based on our substantive work, we have limited assurance that controls over payroll are effective.",
          ],
          "delete",
          "The auditor may not state in writing that no significant deficiencies were found. The audit was not designed to find them all, so readers could mistake the statement for assurance on internal control. The team did not even test payroll controls, and the other versions claim still more. The sentence is removed, whatever the lender would like.",
        ),
      ),
      rp("**Accounting matters**"),
      rp(
        segment(
          "alternative",
          "Management depreciates production tooling by the straight-line method. GAAP permits this method, so we have nothing to report about it.",
          [
            "Management depreciates production tooling by the straight-line method. This departs from GAAP, and we have asked management to change to units-of-production.",
            "Management depreciates production tooling by the straight-line method. We discussed with the CFO, and prefer, the units-of-production method, which would charge more depreciation in years of heavy use.",
          ],
          "Management depreciates production tooling by the straight-line method. We discussed with the CFO, and prefer, the units-of-production method, which would charge more depreciation in years of heavy use.",
          "An issuer's auditor tells the audit committee about alternative treatments within GAAP that it discussed with management for material items. It also explains the effects of each and which one it prefers. GAAP permits both methods here, so the choice is not a departure, but it still has to be reported.",
        ),
      ),
      rp(
        segment(
          "disagreement",
          "We have no disagreements with management to report, because the only one that arose was resolved.",
          [
            "We disagreed with management about when to record $640,000 of customer rebates. Management recorded them in Year 2.",
            "We disagreed with management about when to record $640,000 of customer rebates. Our report on the financial statements will be modified for this matter.",
          ],
          "We disagreed with management about when to record $640,000 of customer rebates. Management recorded them in Year 2.",
          "The auditor communicates significant disagreements with management whether or not they were resolved. This one did not come from incomplete facts, because everyone had them from the start. The CFO recorded the rebates in the right year, so there is nothing for which to modify the report.",
        ),
      ),
      rp(
        segment(
          "uncorrected",
          "We attach schedule UM-1, the two uncorrected misstatements totaling $85,000 that we presented to management. At the meeting we will explain why we concluded that they are immaterial.",
          [
            "Management did not correct two misstatements totaling $85,000. Because they are immaterial, we do not describe them in this letter or attach the schedule that we gave to management.",
            "Management did not correct two misstatements totaling $85,000. We ask the audit committee to approve our conclusion that they are immaterial.",
          ],
          "original",
          "For an issuer, the auditor gives the audit committee the schedule of uncorrected misstatements that it presented to management and discusses why it judged them immaterial. The cutoff for this communication is clearly trivial, $35,000 here, not materiality. Judging materiality is the auditor's job, so the committee does not approve the conclusion.",
        ),
      ),
      rp("**Our report and our independence**"),
      rp(
        segment(
          "draft-report",
          "We enclose a draft of our report, including the critical audit matter on installation contract revenue, and will discuss it with you at the meeting.",
          [
            "Our report will include a critical audit matter on installation contract revenue, which you will be able to read when the Form 10-K is filed.",
            "Our report will include a critical audit matter on installation contract revenue, if you and management agree that it should be made public.",
          ],
          "original",
          "PCAOB standards require the auditor to give the audit committee a draft of the report, including any critical audit matters, and to discuss it. The committee should not first see the matter in the filing. The auditor decides which matters are critical audit matters, so neither the committee nor management can veto one.",
        ),
      ),
      rp(
        segment(
          "independence",
          "We confirmed our independence in our letter of March 15, Year 2. Nothing has changed since then, so no new communication is needed.",
          [
            "We will confirm at the meeting that we are independent. PCAOB rules require nothing in writing from us after the first year.",
            "In a separate letter dated today, we describe our relationships with the Company that may bear on independence and affirm that we are independent.",
          ],
          "In a separate letter dated today, we describe our relationships with the Company that may bear on independence and affirm that we are independent.",
          "PCAOB rules require a written communication about independence at least once a year. It describes the relationships that may reasonably be thought to bear on independence, such as the tax services here, and affirms that the firm is independent. Last year's letter does not cover this year, even if nothing has changed.",
        ),
      ),
      rp(
        segment(
          "use",
          "This letter is intended solely for the information and use of the board of directors, the audit committee, management, and others within the organization.",
          [
            "This letter is intended for the information and use of the audit committee, management, and the Company's lenders and other creditors.",
            "This letter is intended for the information and use of the Company's shareholders, and management may file it with the Form 10-K.",
          ],
          "original",
          "The written communication about control deficiencies includes a statement that it is meant only for the board of directors, the audit committee, management, and others within the organization. Lenders and shareholders do not have the background to judge it, and they could read it as assurance on internal control.",
        ),
      ),
      rp("Ecklestone Wray LLP"),
    ),
  ],
};

/* ---- TBS-AUD-00073: internal factors of the entity ----------------------- */

const soxProvision = picker([
  "Consistent with the Act",
  "Not consistent: the audit committee must be made up of independent directors",
  "Not consistent: the audit committee must appoint, compensate and oversee the auditor",
  "Not consistent: both the CEO and the CFO must certify the report",
  "Not consistent: personal loans to executive officers are generally prohibited",
  "Not consistent: the auditor must attest to internal control over financial reporting",
  "Not consistent: the audit committee must include a financial expert",
]);

const internalFactorRisk = picker([
  "Revenue may be overstated because expected returns are not reflected",
  "Inventory may be carried above its net realizable value",
  "The warranty liability may be misstated because there is little claims history",
  "Related party transactions may not be identified or disclosed",
  "The allowance for credit losses may rest on unreliable data or logic",
  "Research costs may be capitalized instead of expensed",
  "Debt may be classified as noncurrent when the lender can demand payment",
  "No risk of material misstatement this year; a business risk only",
]);

const internalFactors: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00073",
  title: "Understanding the entity: governance, incentives, strategy and the risks they raise",
  blueprint: "II-B-2",
  skill: "Application",
  reference: "/textbooks/aud/audit-planning-and-risk-assessment/understanding-the-entity-and-its-environment",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "profile",
      "Company Profile",
      p("**Wolverden Marine Engines Corp.**\n**Notes from inquiries and documents read, October, Year 2**"),
      ul(
        "**Business.** Wolverden makes outboard engines and sells them to about 900 independent boat dealers in the United States. Its shares trade on a national exchange, and it is a non-accelerated filer.",
        "**Dealer program.** Since October 1, Year 2, a dealer may return any unsold engine through April 30, Year 3, for full credit. The controller records each shipment to a dealer as a sale at the full price. Wolverden has never offered returns before, and no entry has been made for them.",
        "**Move to electric.** In August, the board decided to end production of gasoline engines by June, Year 3. Dealers have cut their orders for them since then, and Wolverden is selling them at a discount. It holds $6,200,000 of finished gasoline engines at cost.",
        "**Volta line.** Wolverden's first electric engine went on sale in May with a five-year warranty. The gasoline engines carry a two-year warranty.",
        "**Castings.** Wolverden buys all of its castings from Fossgate Alloys LLC. The founder and CEO, who owns 38% of Wolverden, told us that Fossgate belongs to the CEO's daughter. The notes to the Year 1 financial statements do not mention Fossgate.",
        "**Dealer credit.** In July, Wolverden began to use a purchased artificial intelligence model that scores dealers and estimates the credit losses on their balances. No one at Wolverden has compared its results with actual losses or checked the data it uses.",
        "**People.** The chief engineer, who designed most of the products, plans to retire in Year 5. No successor has been named.",
      ),
    ),
    exhibit(
      "governance",
      "Governance Notes",
      p("**Wolverden Marine Engines Corp.**\n**Governance matters noted in planning**"),
      ol(
        "In April, the CFO chose our firm from three proposals, agreed the fee, and signed the engagement letter. The audit committee learned of the choice at its next meeting.",
        "The audit committee has three members, all independent directors. None is a financial expert. The Year 1 annual report says so and explains why.",
        "In March, Year 2, the board approved a $350,000 loan to the CEO to buy a house. It bears interest at a market rate, and the payments are current.",
        "The quarterly report for the second quarter of Year 2 was certified by the CFO alone, because the CEO was traveling.",
        "The Year 1 annual report includes management's report on internal control over financial reporting. It includes no auditor's report on internal control.",
      ),
    ),
    exhibit(
      "measures",
      "Performance Measures",
      p("**Wolverden Marine Engines Corp.**\n**Targets and forecast for the year ending December 31, Year 2 (in thousands)**"),
      table(
        ["Measure", "Target or limit", "Forecast at October 31"],
        [
          ["Adjusted operating income", "At least $15,000 for the CEO and the CFO to earn any bonus", "$14,550"],
          ["Total debt at December 31", "None", "$61,200"],
          ["EBITDA for the year", "None", "$20,700"],
          ["Ratio of total debt to EBITDA", "No more than 3.0 under the term loan", "2.96"],
          ["Capital spending", "Budget of $7,400", "$7,150"],
        ],
        { widths: [220, null, 170], align: ["left", "left", "right"] },
      ),
      p("The term loan is due in Year 6. If the ratio is above 3.0 at December 31, the lender may demand payment at once."),
    ),
  ],
  body: [
    p(
      "Your firm is planning its audit of the financial statements of Wolverden Marine Engines Corp., an issuer, for the year ending December 31, Year 2. You are documenting the internal factors that define the nature of the entity and what they mean for the risks of material misstatement.",
    ),
    p(
      "**Part 1.** For each matter in the *Governance Notes* exhibit, select in column B whether the facts are consistent with the corporate governance provisions of the Sarbanes-Oxley Act. " +
        ANY_TIMES,
    ),
    grid("governance", [380, 450], [
      [head("Matter"), head("Sarbanes-Oxley Act")],
      [
        cell("1. Choice of the audit firm"),
        soxProvision(
          "Not consistent: the audit committee must appoint, compensate and oversee the auditor",
          "Section 301 makes the audit committee directly responsible for appointing, compensating, and overseeing the auditor. Here the CFO chose the firm and agreed the fee, and the committee heard about it later. The committee's members are independent, so its makeup is not the problem.",
        ),
      ],
      [
        cell("2. No financial expert on the audit committee"),
        soxProvision(
          "Consistent with the Act",
          "Section 407 is a disclosure rule. The company discloses whether its audit committee includes a financial expert and, if not, why not. Wolverden's Year 1 annual report does both, so the Act does not require it to add an expert.",
        ),
      ],
      [
        cell("3. Loan to the CEO"),
        soxProvision(
          "Not consistent: personal loans to executive officers are generally prohibited",
          "Section 402 generally prohibits an issuer from making personal loans to its directors and executive officers. A home loan to the CEO is one. The board's approval, a market interest rate, and prompt payments do not make the loan acceptable.",
        ),
      ],
      [
        cell("4. Certification of the second-quarter report"),
        soxProvision(
          "Not consistent: both the CEO and the CFO must certify the report",
          "Section 302 requires the CEO and the CFO each to certify every annual and quarterly report. One officer's certification does not cover for the other, and travel is no exception.",
        ),
      ],
      [
        cell("5. No auditor's report on internal control"),
        soxProvision(
          "Consistent with the Act",
          "Section 404(a) requires management's report on internal control from every issuer, and Wolverden includes one. The auditor's attestation under Section 404(b) applies to accelerated and large accelerated filers. Wolverden is a non-accelerated filer, so it needs no auditor's report on internal control.",
        ),
      ],
    ]),
    p(
      "**Part 2.** For each internal factor in column A, select in column B the risk of misstatement that it most directly raises for the Year 2 financial statements. " +
        ANY_TIMES,
    ),
    grid("risks", [330, 500], [
      [head("Internal factor"), head("Risk most directly raised")],
      [
        cell("1. Dealer program"),
        internalFactorRisk(
          "Revenue may be overstated because expected returns are not reflected",
          "Dealers may return unsold engines through April, so revenue should cover only the engines that Wolverden expects not to come back. The controller records every shipment at the full price and has made no entry for returns. The risk is highest for shipments late in the year.",
        ),
      ],
      [
        cell("2. Move to electric"),
        internalFactorRisk(
          "Inventory may be carried above its net realizable value",
          "Wolverden is ending its gasoline line, dealers are ordering fewer of those engines, and it is selling them at a discount. The $6,200,000 of finished gasoline engines may sell for less than cost. The auditor would plan work on the write-down to net realizable value.",
        ),
      ],
      [
        cell("3. Volta line"),
        internalFactorRisk(
          "The warranty liability may be misstated because there is little claims history",
          "The Volta engine is a new product with a longer warranty than Wolverden has offered before. Claims on two-year gasoline engines say little about an electric engine over five years. The estimate therefore depends heavily on management's judgment.",
        ),
      ],
      [
        cell("4. Castings"),
        internalFactorRisk(
          "Related party transactions may not be identified or disclosed",
          "Fossgate belongs to a member of the CEO's immediate family, and the CEO owns 38% of Wolverden. Fossgate is therefore a related party, and purchases from it need disclosure. The Year 1 notes do not mention it, so the disclosure may be missing again.",
        ),
      ],
      [
        cell("5. Dealer credit"),
        internalFactorRisk(
          "The allowance for credit losses may rest on unreliable data or logic",
          "The model estimates the credit losses on dealers' balances, so its output feeds the allowance. No one has compared its results with actual losses or checked its data. New technology like this creates risks in the model's data, its logic, and the controls over it.",
        ),
      ],
      [
        cell("6. People"),
        internalFactorRisk(
          "No risk of material misstatement this year; a business risk only",
          "Losing the chief engineer in Year 5 could hurt the business, but nothing in the Year 2 statements depends on it. Many business risks never reach the financial statements. The auditor is responsible only for those that could lead to a material misstatement.",
        ),
      ],
    ]),
    p(
      "**Part 3.** Compute each amount in column B from the *Performance Measures* exhibit, to show how much pressure the targets put on earnings. Enter whole numbers, in thousands of dollars.",
    ),
    grid("pressure", [580, 250], [
      [head("Amount"), head("Amount ($ thousands)")],
      [
        cell("Amount by which forecast adjusted operating income falls short of the bonus target"),
        num(
          450,
          "The CEO and the CFO earn no bonus unless adjusted operating income reaches $15,000 thousand. The forecast is $14,550 thousand, so it is short by $15,000 - $14,550 = $450. A small gap gives them a reason to push earnings up, so it is a fraud risk factor.",
        ),
      ],
      [
        cell("Largest amount by which EBITDA could fall below the forecast without breaching the term loan's limit, if debt is as forecast"),
        num(
          300,
          "The ratio reaches its limit of 3.0 when EBITDA is $61,200 ÷ 3.0 = $20,400. The forecast is $20,700, so EBITDA can fall by only $20,700 - $20,400 = $300. A fall of about 1.4% would exhaust that cushion, which puts more pressure on earnings.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00074: limits of controls and management override ----------- */

const controlFailure = picker([
  "Management override",
  "Management intervention for a legitimate purpose",
  "Collusion",
  "Human error",
  "Cost of the control weighed against its benefit",
  "A control that is missing or poorly designed",
]);

const overrideProcedure = picker([
  "Required in every audit because of the risk of management override",
  "Not required in every audit; an added response to a higher risk of override",
  "Not acceptable, because it would replace a required procedure with something weaker",
]);

const managementOverride: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00074",
  title: "Limits of internal control: management override, estimates in hindsight and the required response",
  blueprint: "II-C-5",
  skill: "Application",
  reference: "/textbooks/aud/internal-control/limitations-of-controls-and-management-override",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "events",
      "Event Notes",
      p("**Hexworthy Lighting Inc.**\n**Matters noted in inquiries and walkthroughs, Year 2 audit**"),
      ol(
        "**December repair invoices.** Payables policy is to record every invoice on the day it arrives. On December 27, Year 2, the CFO told the payables supervisor to keep $212,000 of repair invoices in a drawer until January and not to mention them to us. The supervisor told us anyway.",
        "**Wire transfer on March 9.** Payments go out in a weekly batch after two approvals. A court ordered Hexworthy to pay a $175,000 judgment within 24 hours, so the CFO sent a wire outside the batch. The CFO attached the court order, wrote down the reason, and told the audit committee that day.",
        "**Copper wire receipts.** The buyer orders wire, and the receiving clerk counts and signs for it. From April to June, the two of them agreed to sign for 14 pallets that never arrived, and they split the money that the vendor paid them.",
        "**August bank reconciliation.** The assistant controller reviews each reconciliation and has done so correctly in every other month. In August, the assistant controller misread a deposit of $18,600 as $16,800 and signed off on it. The mistake was found and fixed in September.",
        "**Ferrisburg depot.** The depot has one employee, who both receives and issues spare parts. The parts on hand never exceed $4,000. The controller studied hiring a second person and decided against it, because the salary would be far more than any likely loss.",
      ),
      p("The CEO and the CFO have both been at Hexworthy for six years. Year 2 is the first year in which they will receive a bonus if net income exceeds the budget."),
    ),
    exhibit(
      "lookback",
      "Year 1 Estimates and Outcomes",
      p("**Hexworthy Lighting Inc.**\n**Significant estimates at December 31, Year 1, compared with what happened in Year 2**"),
      table(
        ["Estimate", "Recorded at December 31, Year 1 ($)", "Actual outcome in Year 2 ($)"],
        [
          ["Allowance for credit losses", "180,000", "231,000"],
          ["Warranty liability", "240,000", "292,800"],
          ["Write-down of slow-moving inventory", "95,000", "127,300"],
          ["Refund liability for sales returns", "60,000", "58,500"],
        ],
        { widths: [null, 220, 220], align: ["left", "right", "right"] },
      ),
      p(
        "The outcome is the credit losses, warranty claims, inventory losses, or refunds that arose in Year 2 from Year 1 balances and sales. Each recorded amount was within the range that we considered reasonable at the time. In the two years before, the first three estimates also proved too low.",
      ),
    ),
    exhibit(
      "procedures",
      "Proposed Procedures",
      p("**Hexworthy Lighting Inc.**\n**Staff proposals for responding to the risk of management override**"),
      ol(
        "Select journal entries made at year end, and entries posted directly to the consolidation spreadsheet, and examine the support for them.",
        "Read the contract for the December sale of the showroom to a company formed in November, and evaluate the business reason for the sale.",
        "Because the CEO and the CFO now have bonuses that depend on net income, send receivables confirmations to twice as many customers as last year.",
        "Test no journal entries, because the controls over them are strong, and obtain a letter from the CFO stating that no one overrode them.",
      ),
    ),
  ],
  body: [
    p(
      "Your firm is auditing the financial statements of Hexworthy Lighting Inc., a nonissuer, for the year ended December 31, Year 2. You are documenting the limitations of Hexworthy's internal control and the response to the risk of management override of controls.",
    ),
    p(
      "**Part 1.** For each matter in the *Event Notes* exhibit, select in column B what it best illustrates. " + ANY_TIMES,
    ),
    grid("events", [400, 430], [
      [head("Matter"), head("What it illustrates")],
      [
        cell("1. December repair invoices"),
        controlFailure(
          "Management override",
          "The CFO told staff to go around a control that works for everyone else, in order to improve reported income. The aim was improper, and the CFO tried to hide it from the auditor. Those two facts separate override from a legitimate exception.",
        ),
      ],
      [
        cell("2. Wire transfer on March 9"),
        controlFailure(
          "Management intervention for a legitimate purpose",
          "The CFO left the normal process because a court order gave Hexworthy 24 hours to pay. The reason was documented, and the audit committee was told the same day. An open departure from a control for a proper reason is intervention, not override.",
        ),
      ],
      [
        cell("3. Copper wire receipts"),
        controlFailure(
          "Collusion",
          "The duties of ordering and receiving were separated, which is a sound design. It failed because the two employees worked together. Neither of them is management, and neither used authority over a control, so this is not management override.",
        ),
      ],
      [
        cell("4. August bank reconciliation"),
        controlFailure(
          "Human error",
          "The reviewer misread one amount and has reviewed correctly in every other month. The control is well designed, and no one tried to deceive anyone. Even a good control can fail now and then because people make mistakes.",
        ),
      ],
      [
        cell("5. Ferrisburg depot"),
        controlFailure(
          "Cost of the control weighed against its benefit",
          "The controller considered separating the duties and decided that a salary would cost far more than any likely loss on $4,000 of parts. An entity may reasonably accept a small risk that costs too much to remove. That is why internal control gives reasonable, not absolute, assurance.",
        ),
      ],
    ]),
    p(
      "**Part 2.** Use the *Year 1 Estimates and Outcomes* exhibit to complete the review of last year's estimates. In rows 2 to 5, enter the actual outcome minus the recorded amount. Enter whole numbers. Enter a recorded amount that proved too high as a negative number, using a leading minus sign.",
    ),
    grid("lookback", [430, 400], [
      [head("Item"), head("Response")],
      [
        cell("Allowance for credit losses ($)"),
        num(
          51000,
          "The allowance proved too low. Credit losses on the Year 1 receivables were $231,000, and only $180,000 had been recorded: $231,000 - $180,000 = $51,000.",
        ),
      ],
      [
        cell("Warranty liability ($)"),
        num(
          52800,
          "The liability proved too low. Claims on Year 1 sales came to $292,800, and only $240,000 had been recorded: $292,800 - $240,000 = $52,800, or 22% of the recorded amount.",
        ),
      ],
      [
        cell("Write-down of slow-moving inventory ($)"),
        num(
          32300,
          "The write-down proved too small. The losses on slow-moving inventory came to $127,300, and only $95,000 had been recorded: $127,300 - $95,000 = $32,300.",
        ),
      ],
      [
        cell("Refund liability for sales returns ($)"),
        num(
          -1500,
          "This is the only estimate that proved too high, so the difference is negative. Refunds were $58,500 against $60,000 recorded: $58,500 - $60,000 = -$1,500.",
        ),
      ],
      [
        cell("What should the team conclude from the review?"),
        pick(
          [
            "There is no sign of bias, because every recorded amount was within a reasonable range",
            "Management may be biased toward higher income, so the Year 2 estimates need a second look as a whole",
            "The Year 1 financial statements were materially misstated, so management must restate them",
            "The differences offset one another, so the Year 2 estimates need no added work",
          ],
          "Management may be biased toward higher income, so the Year 2 estimates need a second look as a whole",
          "Three of the four estimates proved too low, and all three had also been too low in the two years before. Each shortfall raised income, which suggests a lean toward higher income even when each amount is reasonable alone. Hindsight does not show that the Year 1 statements were wrong, because the estimates used what was known then.",
        ),
      ],
    ]),
    p("**Part 3.** For each item in the *Proposed Procedures* exhibit, select in column B how it fits the auditor's response. " + ANY_TIMES),
    grid("procedures", [330, 500], [
      [head("Proposed procedure"), head("How it fits the response")],
      [
        cell("1. Year-end and consolidation entries"),
        overrideProcedure(
          "Required in every audit because of the risk of management override",
          "In every audit, the auditor tests journal entries and other adjustments, especially those made at the end of the period. Entries posted straight to the consolidation spreadsheet count too. They are made late, by senior people, and with little review, which is how override often happens.",
        ),
      ],
      [
        cell("2. Sale of the showroom"),
        overrideProcedure(
          "Required in every audit because of the risk of management override",
          "In every audit, the auditor evaluates the business reason for significant unusual transactions. Selling a showroom in December to a company formed in November is one. The auditor asks whether the sale was made to report a result or to hide a theft.",
        ),
      ],
      [
        cell("3. More confirmations"),
        overrideProcedure(
          "Not required in every audit; an added response to a higher risk of override",
          "The three procedures required in every audit are testing journal entries, reviewing estimates for bias, and evaluating unusual transactions. Doubling the confirmations goes beyond them. It fits here because bonuses that depend on net income give the officers a reason to override controls.",
        ),
      ],
      [
        cell("4. No testing of journal entries"),
        overrideProcedure(
          "Not acceptable, because it would replace a required procedure with something weaker",
          "Journal entries must be tested in every audit, however strong the controls look, because management can go around those controls. A letter from the CFO comes from one of the people who could do so. It cannot take the place of the test.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00075: payroll walkthrough ---------------------------------- */

const payrollConclusion = picker([
  "Designed effectively and implemented",
  "Designed effectively, but not implemented",
  "Not designed effectively",
  "No conclusion yet: the only evidence is inquiry",
]);

const payrollRisk = picker([
  "None",
  "Pay to someone who does not work for Jevington (occurrence)",
  "Pay for hours that no one approved (accuracy)",
  "Pay at a rate that HR did not approve (accuracy)",
  "Wages earned but not recorded by period end (completeness)",
  "Pay charged to the wrong account (classification)",
]);

const payrollWalkthrough: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00075",
  title: "Payroll walkthrough: design and implementation of controls, and the risks left open",
  blueprint: "II-C-3",
  skill: "Evaluation",
  reference: "/textbooks/aud/internal-control/business-processes-and-walkthroughs",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "narrative",
      "Payroll Process Narrative",
      p("**Jevington Upholstery Inc.**\n**Payroll process, as documented by the controller, January, Year 2**"),
      p("Jevington has 230 employees. Hourly employees are paid for the hours in the timekeeping system. Salaried employees are paid every two weeks without time records."),
      ol(
        "**New hires.** An HR specialist adds an employee to the payroll master file only after the HR director signs the hire form. The system lets no one outside HR add an employee.",
        "**Pay rates.** HR changes a pay rate only from a rate form that the HR director has signed. The system gives payroll staff read-only access to pay rates.",
        "**Employees who leave.** On the last day of each quarter, HR removes from the master file everyone who left during the quarter.",
        "**Hours.** Supervisors approve their staff's hours in the timekeeping system each Monday. The system keeps any hours that are not approved out of the payroll run.",
        "**Comparison with HR's list.** Each month, an HR analyst compares the names on the payroll register with HR's list of active employees and looks into every difference.",
        "**Department codes.** Each employee's department code charges the employee's pay either to production, which goes into inventory, or to selling and administrative expense. Each quarter, the cost accountant compares total payroll with the total in the budget.",
      ),
      p("The treasurer releases the net pay transfer to the bank after agreeing it to the register. We have tested that control separately."),
    ),
    exhibit(
      "walkthrough",
      "Walkthrough Notes",
      p("**Jevington Upholstery Inc.**\n**Payroll walkthrough, October 18 to 20, Year 2**"),
      ol(
        "**New hires.** We picked an employee who was added on September 24. The HR director had signed the hire form on September 22. At our request, a payroll clerk tried to add a test employee, and the system refused.",
        "**Pay rates.** At our request, a payroll clerk opened an employee's pay rate, changed it, and saved the change. The clerk then changed it back. The access listing shows that payroll staff have had this access since a software update in June.",
        "**Employees who leave.** We inspected the list of employees whom HR removed on September 30. It includes a salaried manager who left on September 10 and whose pay went on until the removal. HR followed the narrative.",
        "**Hours.** We watched a supervisor approve a week's hours. We then asked for a payroll run with one unapproved time record, and the system left it out.",
        "**Comparison with HR's list.** The HR analyst told us that the comparison is done every month and that nothing is kept. We inspected no comparison and did not see one performed.",
        "**Department codes.** We inspected the third-quarter comparison. Total payroll was $1,912,000 against a budget of $1,900,000. An upholsterer who moved to the showroom's sales staff in July still had the production code.",
      ),
    ),
    exhibit(
      "register",
      "Payroll Records for Selected Employee",
      p("**Leopold Farran, upholsterer (hourly)**\n**Pay for the week ended October 9, Year 2**"),
      table(
        ["Source", "Information"],
        [
          ["Timekeeping system", "44 hours, approved by the supervisor on October 11"],
          ["HR personnel file", "Rate form signed by the HR director: $24.00 an hour from January 1, Year 2. The file holds no later rate form."],
          ["Payroll register", "Regular pay, 40 hours: $1,060.00. Overtime, 4 hours: $159.00. Gross pay: $1,219.00."],
          ["Overtime policy", "Hours over 40 in a week are paid at 1.5 times the hourly rate."],
          ["Bank file", "Net pay of $951.30 was deposited on October 15."],
        ],
        { widths: [180, null] },
      ),
    ),
  ],
  body: [
    p(
      "Your firm is auditing the financial statements of Jevington Upholstery Inc., a nonissuer, for the year ending December 31, Year 2. You walked through the payroll process and must now evaluate whether each control is designed effectively and has been implemented. The controls are numbered alike in the narrative and in the walkthrough notes.",
    ),
    p(
      "**Part 1.** For each control in column A, select your conclusion in column B. In column C, select the risk that the control was meant to address but that remains open. If your conclusion is that the control is designed effectively and implemented, select None in column C. " +
        ANY_TIMES,
    ),
    grid("controls", [210, 290, 330], [
      [head("Control"), head("Conclusion"), head("Risk that remains open")],
      [
        cell("1. New hires"),
        payrollConclusion(
          "Designed effectively and implemented",
          "A signed form is needed before anyone is added, and only HR can add an employee. The team inspected a signed form and saw the system refuse a payroll clerk. That is more than inquiry, so it supports a conclusion on both design and implementation.",
        ),
        payrollRisk(
          "None",
          "The control was meant to keep fictitious employees out of the master file. It is well designed and in use, so the walkthrough leaves no risk open here.",
        ),
      ],
      [
        cell("2. Pay rates"),
        payrollConclusion(
          "Designed effectively, but not implemented",
          "Letting only HR change rates, from a signed form, is a sound design. It is not what the system does, because payroll staff have been able to change rates since June. A control that exists only in the narrative has not been implemented.",
        ),
        payrollRisk(
          "Pay at a rate that HR did not approve (accuracy)",
          "A payroll clerk can raise a pay rate without a form or anyone's approval, so employees may be paid the wrong amount. The clerk still cannot add an employee, so this gap does not by itself allow pay to a fictitious person.",
        ),
      ],
      [
        cell("3. Employees who leave"),
        payrollConclusion(
          "Not designed effectively",
          "HR did just what the narrative says, so the control is in use. The fault is in the design, because removal waits until the end of the quarter. Someone who leaves early in a quarter can be paid for months. The manager who left on September 10 was paid for almost three more weeks.",
        ),
        payrollRisk(
          "Pay to someone who does not work for Jevington (occurrence)",
          "Salaried employees are paid without time records, so their pay goes on until HR removes them. Payroll expense then includes pay for work that never took place, which is an occurrence problem.",
        ),
      ],
      [
        cell("4. Hours"),
        payrollConclusion(
          "Designed effectively and implemented",
          "Supervisors know what hours their staff worked, and the system leaves out hours that they have not approved. The team watched an approval and saw the system leave out an unapproved record. Both parts of the control are in use.",
        ),
        payrollRisk(
          "None",
          "The control was meant to stop pay for hours that no one approved. It is well designed and in use, so the walkthrough leaves no risk open here.",
        ),
      ],
      [
        cell("5. Comparison with HR's list"),
        payrollConclusion(
          "No conclusion yet: the only evidence is inquiry",
          "The analyst's word is the only evidence that the comparison takes place. Inquiry alone never shows that a control has been implemented. The team should watch the next comparison or ask the analyst to keep a copy that it can inspect.",
        ),
        payrollRisk(
          "Pay to someone who does not work for Jevington (occurrence)",
          "The comparison is meant to find names on the register that HR does not list as active employees. Until the team has evidence that someone performs it, the risk of paying such people remains open.",
        ),
      ],
      [
        cell("6. Department codes"),
        payrollConclusion(
          "Not designed effectively",
          "The cost accountant compares only the total payroll with the budget. A wrong department code moves pay from one account to another and leaves the total unchanged. The comparison took place, but it could never find this error.",
        ),
        payrollRisk(
          "Pay charged to the wrong account (classification)",
          "The department code decides whether pay goes into inventory or to selling and administrative expense. With no check on the codes, pay can go to the wrong account. The upholsterer who moved to sales in July is an example.",
        ),
      ],
    ]),
    p(
      "**Part 2.** Reperform the gross pay in the *Payroll Records for Selected Employee* exhibit. Enter each amount in column B, rounded to the nearest dollar.",
    ),
    grid("reperformance", [580, 250], [
      [head("Amount"), head("Amount ($)")],
      [
        cell("Gross pay for the week at the rate that HR approved"),
        num(
          1104,
          "The signed rate form sets the rate at $24.00. Regular pay is 40 × $24.00 = $960. Overtime is 4 hours at 1.5 times the rate: 4 × $36.00 = $144. Gross pay should be $960 + $144 = $1,104.",
        ),
      ],
      [
        cell("Amount by which the payroll register overstates gross pay for the week"),
        num(
          115,
          "The register shows $1,219, which is pay at $26.50 an hour ($1,060 ÷ 40). No signed form supports that rate: $1,219 - $1,104 = $115. The overpayment is an example of what the open access to pay rates allows.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00076: revenue cutoff and occurrence ------------------------ */

const REVENUE_ACCOUNTS = [
  "Accounts receivable",
  "Allowance for credit losses",
  "Cash",
  "Contract liabilities",
  "Cost of goods sold",
  "Freight expense",
  "Inventory",
  "Refund liability",
  "Sales returns and allowances",
  "Sales revenue",
];

const revenueCutoff: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00076",
  title: "Revenue cutoff and occurrence: year-end invoices, misstatements and proposed entries",
  blueprint: "III-D-1",
  skill: "Analysis",
  reference: "/textbooks/aud/auditing-specific-accounts-and-transactions/auditing-receivables-and-revenue",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "journal",
      "Sales Journal Excerpt",
      p("**Skarne Cycle Works Inc.**\n**Invoices selected for testing**"),
      table(
        ["Invoice", "Customer", "Date recorded", "Sales ($)", "Cost ($)"],
        [
          ["4409", "Fallowdene Cyclery", "Dec. 15, Year 2", "75,000", "45,000"],
          ["4417", "Barrowdene Bikes", "Dec. 29, Year 2", "48,500", "29,100"],
          ["4421", "Cloverley Cycle Center", "Dec. 30, Year 2", "62,000", "37,200"],
          ["4423", "Eastcote Sports", "Dec. 30, Year 2", "90,000", "54,000"],
          ["4425", "Glimmerton School District", "Dec. 31, Year 2", "38,000", "22,800"],
          ["4426", "Orrisdale Trail Shop", "Jan. 2, Year 3", "56,000", "33,600"],
          ["4428", "Trethowan Bike Share", "Jan. 3, Year 3", "41,000", "24,600"],
        ],
        { widths: [80, null, 150, 110, 110], align: ["left", "left", "left", "right", "right"] },
      ),
      p(
        "On the date shown, the system debits accounts receivable and credits sales revenue for the sales amount. It also debits cost of goods sold and credits inventory for the cost. The balance of inventory at December 31 comes from these perpetual records.",
      ),
    ),
    exhibit(
      "shipping",
      "Shipping Records",
      p("**Skarne Cycle Works Inc.**\n**Bills of lading and carriers' delivery receipts for the selected invoices**"),
      table(
        ["Invoice", "Shipping terms", "Shipped", "Delivered"],
        [
          ["4409", "FOB shipping point", "Dec. 15, Year 2", "Dec. 17, Year 2"],
          ["4417", "FOB shipping point", "Dec. 29, Year 2", "Jan. 3, Year 3"],
          ["4421", "FOB destination", "Dec. 30, Year 2", "Jan. 4, Year 3"],
          ["4423", "Not shipped (see customer file)", "-", "-"],
          ["4425", "No bill of lading or delivery receipt found", "-", "-"],
          ["4426", "FOB shipping point", "Dec. 31, Year 2", "Jan. 5, Year 3"],
          ["4428", "FOB destination", "Dec. 28, Year 2", "Jan. 2, Year 3"],
        ],
        { widths: [80, null, 150, 150] },
      ),
    ),
    exhibit(
      "files",
      "Customer File Notes",
      p("**Notes from customers' orders, contracts, and correspondence**"),
      ul(
        "**4409, Fallowdene.** Fallowdene holds the bicycles on consignment under a dealer agreement. It may return any that it has not sold, and it pays Skarne only for those that it sells. Its report shows that it had sold 40% of this shipment, by price and by cost, to its own customers by December 31.",
        "**4421, Cloverley.** Signed order dated December 12. Payment is due in 60 days.",
        "**4423, Eastcote.** Eastcote's letter of December 28 asks Skarne to bill the frames now and hold them until its new store opens in February. The frames are finished and stored apart with Eastcote's name on them. The agreement lets Skarne use them for other customers' orders if it replaces them by February.",
        "**4425, Glimmerton.** The file holds no order or contract. The district's purchasing office told us that it ordered nothing. The sales manager entered the invoice, and the sales manager's bonus depends on Year 2 sales.",
        "**4417, 4426, and 4428.** Signed orders dated in November and December agree with the invoices.",
      ),
    ),
  ],
  body: [
    p(
      "Your firm is auditing the financial statements of Skarne Cycle Works Inc., a nonissuer that makes bicycles, for the year ended December 31, Year 2. The team identified improper revenue recognition as a significant risk. It selected the invoices in the exhibits above from the sales recorded shortly before and after year end. Control of goods that are shipped passes to the customer as the shipping terms provide, unless another agreement says otherwise.",
    ),
    p("**Part 1.** For each invoice in column A, enter in column B the misstatement of Skarne's recorded Year 2 sales revenue."),
    ul(
      "Enter an overstatement of Year 2 revenue as a positive number.",
      "Enter an understatement of Year 2 revenue as a negative number, using a leading minus sign.",
      "If Year 2 revenue is correct for the invoice, enter a zero.",
    ),
    grid("misstatements", [500, 330], [
      [head("Invoice"), head("Misstatement of Year 2 revenue ($)")],
      [
        cell("4409, Fallowdene Cyclery"),
        num(
          45000,
          "Goods on consignment stay under Skarne's control until the dealer sells them, whatever the shipping terms say. Fallowdene had sold 40% by December 31, so the other 60% is not yet Year 2 revenue: 60% × $75,000 = $45,000 overstated.",
        ),
      ],
      [
        cell("4417, Barrowdene Bikes"),
        num(
          0,
          "Under FOB shipping point, control passed to Barrowdene when the goods left on December 29. The sale was recorded that day, so it is in the right year. The delivery in January does not matter under these terms.",
        ),
      ],
      [
        cell("4421, Cloverley Cycle Center"),
        num(
          62000,
          "Under FOB destination, control passed only on delivery, which was January 4, Year 3. Skarne recorded the sale on December 30, so all $62,000 belongs in Year 3 and overstates Year 2 revenue.",
        ),
      ],
      [
        cell("4423, Eastcote Sports"),
        num(
          90000,
          "A bill-and-hold sale counts only if four conditions are met, and one is that the seller cannot use the goods for anyone else. The agreement lets Skarne use the frames for other customers. Eastcote therefore does not control them yet, and all $90,000 is overstated.",
        ),
      ],
      [
        cell("4425, Glimmerton School District"),
        num(
          38000,
          "No order, shipment, or contract supports this invoice, and the customer says that it ordered nothing. The sale did not occur, so all $38,000 is overstated.",
        ),
      ],
      [
        cell("4426, Orrisdale Trail Shop"),
        num(
          -56000,
          "Under FOB shipping point, control passed when the goods left on December 31, Year 2. Skarne did not record the sale until January 2, so Year 2 revenue is understated by $56,000.",
        ),
      ],
      [
        cell("4428, Trethowan Bike Share"),
        num(
          0,
          "Under FOB destination, control passed on delivery, which was January 2, Year 3. The sale was recorded in January, so it is in the right year even though the goods left in December.",
        ),
      ],
    ]),
    p(
      "**Part 2.** Prepare the entry that the team should propose for each invoice below, as of December 31, Year 2. Correct both the sale and its cost. Ignore income taxes. If no entry is needed, check the No Entry Required box.",
    ),
    p("**1.** Invoice 4421, Cloverley Cycle Center."),
    journal(
      "entry-cloverley",
      REVENUE_ACCOUNTS,
      [dr("Sales revenue", 62000), dr("Inventory", 37200), cr("Accounts receivable", 62000), cr("Cost of goods sold", 37200)],
      [
        "The goods were delivered on January 4, so the December entries for the sale and its cost are both reversed.",
        "Revenue and the receivable each fall by $62,000.",
        "The goods were still Skarne's at year end, so their $37,200 cost goes back to inventory and out of cost of goods sold.",
      ],
    ),
    p("**2.** Invoice 4409, Fallowdene Cyclery."),
    journal(
      "entry-fallowdene",
      REVENUE_ACCOUNTS,
      [dr("Sales revenue", 45000), dr("Inventory", 27000), cr("Accounts receivable", 45000), cr("Cost of goods sold", 27000)],
      [
        "Only the 60% of the shipment that Fallowdene had not sold needs to be reversed.",
        "Revenue and the receivable each fall by 60% × $75,000 = $45,000.",
        "The unsold bicycles are still Skarne's inventory, though the dealer holds them. Their cost is 60% × $45,000 = $27,000.",
      ],
    ),
    p("**3.** Invoice 4426, Orrisdale Trail Shop."),
    journal(
      "entry-orrisdale",
      REVENUE_ACCOUNTS,
      [dr("Accounts receivable", 56000), dr("Cost of goods sold", 33600), cr("Sales revenue", 56000), cr("Inventory", 33600)],
      [
        "Control passed on December 31, so the sale and its cost belong in Year 2 and must be added.",
        "The receivable and revenue each rise by $56,000.",
        "The goods had left Skarne's inventory by year end, so their $33,600 cost moves to cost of goods sold.",
      ],
    ),
    p("**Part 3.** Answer each question in column B, using your results for all seven invoices."),
    grid("conclusions", [400, 430], [
      [head("Question"), head("Answer")],
      [
        cell("By what net amount do the seven invoices overstate Year 2 income before taxes ($)?"),
        num(
          71600,
          "Each error misstates income by the sale less its cost. Net revenue is overstated by $45,000 + $62,000 + $90,000 + $38,000 - $56,000 = $179,000. The cost that goes with it is $27,000 + $37,200 + $54,000 + $22,800 - $33,600 = $107,400. Income is overstated by $179,000 - $107,400 = $71,600.",
        ),
      ],
      [
        cell("How should the team respond to what it found on invoice 4425?"),
        pick(
          [
            "Propose the correcting entry and treat the invoice as an isolated error",
            "Ask the sales manager for a signed statement that the sale is valid",
            "Evaluate it as possible fraud, look for other invoices like it, and tell higher management",
            "Send the school district a confirmation request for the $38,000 balance",
          ],
          "Evaluate it as possible fraud, look for other invoices like it, and tell higher management",
          "A sale with no order or shipment, entered by someone whose bonus depends on sales, points to fraud rather than error. The team considers what it means for other sales and reports it to management above the sales manager. A statement from the sales manager is weak evidence, and the district has already said that it ordered nothing.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00077: audit sampling concepts ------------------------------ */

const sampleSizeEffect = picker(["Larger sample", "Smaller sample", "Little or no change"]);

const samplingPlan: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00077",
  title: "Audit sampling concepts: review of a sampling plan, sample size and systematic selection",
  blueprint: "III-C",
  skill: "Application",
  reference: "/textbooks/aud/audit-sampling/audit-sampling-concepts",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "decisions",
      "Audit Manager's Decisions",
      p("**Orlebar Veterinary Supply Co.**\n**Planning meeting notes, November, Year 2**"),
      ol(
        "**Approval of purchase invoices.** A department head must approve each purchase invoice before it is paid. We plan to rely on this control for all of Year 2, so we will test whether it operated.",
        "**How we will judge that test.** We will compare the rate of deviation in the sample with the rate that we can tolerate and use our judgment. We will not compute the sampling risk or an upper limit on the rate.",
        "**Existence of receivables.** We will confirm customer balances at December 31, Year 2. We will test every balance over $50,000 and a sample of the rest.",
        "**Completeness of accounts payable.** We need evidence that Orlebar has not left out bills that it owed at December 31, Year 2.",
      ),
    ),
    exhibit(
      "records",
      "Records Available",
      p("**Orlebar Veterinary Supply Co.**\n**Listings and files from Orlebar's system**"),
      table(
        ["Record", "What it holds"],
        [
          [
            "Paid invoice register, Year 2",
            "3,600 purchase invoices in order of payment, numbered 1 to 3,600. Voided invoices stay in the register with their numbers.",
          ],
          [
            "Customer balances, December 31, Year 2",
            "1,150 balances that total $9,480,000. Of these, 14 are over $50,000 and total $3,120,000. The general ledger balance is $9,480,000.",
          ],
          ["Accounts payable listing, December 31, Year 2", "212 vendor balances that total $1,940,000."],
          ["Cash disbursements, January and February, Year 3", "640 payments, each with the vendor's invoice and the receiving report."],
        ],
        { widths: [270, null] },
      ),
    ),
    exhibit(
      "changes",
      "Changes After the Plan",
      p("**Changes that affect the sample of customer balances of $50,000 or less**"),
      ol(
        "We raised our assessment of the risk of material misstatement for the existence of receivables from low to high.",
        "We added a precise substantive analytical procedure that also tests the existence of receivables.",
        "We added a test of the aging of receivables, to support the valuation of the allowance for credit losses.",
        "Late invoices raised the number of balances of $50,000 or less from 1,136 to 1,190.",
      ),
      p("Consider each change alone, with everything else unchanged."),
    ),
  ],
  body: [
    p(
      "Your firm is auditing the financial statements of Orlebar Veterinary Supply Co., a nonissuer, for the year ended December 31, Year 2. A staff accountant drafted the sampling plan below. Review it against the exhibits and the auditing standards on audit sampling.",
    ),
    p("**Part 1.** " + REVISE),
    review(
      "plan",
      rfields(
        ["To:", "Audit manager"],
        ["From:", "Staff accountant"],
        ["Date:", "January 14, Year 3"],
        ["Re:", "Sampling plan, Orlebar Veterinary Supply Co."],
      ),
      rp("**Test of the approval control**"),
      rp(
        "We will select 60 invoices from the paid invoice register by systematic selection with a random start. ",
        segment(
          "statistical",
          "Because the start is random, this is a statistical sample.",
          [
            "Because we will not measure sampling risk, this is a nonstatistical sample.",
            "Because we will not measure sampling risk, this sample cannot give us sufficient evidence.",
          ],
          "Because we will not measure sampling risk, this is a nonstatistical sample.",
          "A statistical sample needs both a random selection and a statistical technique that measures sampling risk. The manager decided to judge the results without computing that risk, so the second feature is missing. A nonstatistical sample can still give sufficient appropriate evidence.",
        ),
      ),
      rp(
        segment(
          "voided",
          "If a selected number is a properly voided invoice, we will test another invoice in its place.",
          [
            "If a selected number is a properly voided invoice, we will keep it in the sample and count it as a deviation.",
            "If a selected number is a properly voided invoice, we will count it as properly approved.",
          ],
          "original",
          "A voided invoice was never paid, so the approval control does not apply to it. The auditor performs the test on a replacement. Counting the voided invoice either way would distort the rate of deviation, because the control had nothing to do on that invoice.",
        ),
        " ",
        segment(
          "missing",
          "If the approval page for a paid invoice has been lost, we will test another invoice in its place.",
          [
            "If the approval page for a paid invoice has been lost, we will leave the invoice out and base the rate of deviation on the other 59.",
            "If the approval page for a paid invoice has been lost, and nothing else shows approval, we will count it as a deviation.",
          ],
          "If the approval page for a paid invoice has been lost, and nothing else shows approval, we will count it as a deviation.",
          "The control applied to this invoice, but the auditor cannot test whether it operated. When neither the planned procedure nor a suitable alternative is possible, the item counts as a deviation. Replacing it or leaving it out would hide what may be a failure of the control.",
        ),
      ),
      rp(
        segment(
          "effectiveness",
          "If the sample makes the control look better than it is, we could rely on it too much and reach the wrong opinion.",
          [
            "If the sample makes the control look better than it is, we would do more substantive work than we need, but our opinion would still be right.",
            "If the sample makes the control look worse than it is, we could rely on it too much and reach the wrong opinion.",
          ],
          "original",
          "This is the risk of assessing control risk too low, and it threatens the effectiveness of the audit. The auditor relies on a control that does not work and does too little other testing. A sample that makes the control look worse than it is leads to extra work, which affects only efficiency.",
        ),
      ),
      rp("**Existence of receivables**"),
      rp(
        segment(
          "footing",
          "We footed the listing of customer balances and agreed its total to the general ledger before selecting any balances.",
          [
            "We accepted the listing of customer balances without testing it, because Orlebar's system produced it.",
            "We will foot the listing of customer balances and agree its total to the general ledger only if the customers' replies show errors.",
          ],
          "original",
          "A sample can support a conclusion only about the list it came from. The auditor therefore obtains evidence that the list is complete before selecting from it. Orlebar produced the list, so the auditor cannot simply accept it, whether or not the replies later show errors.",
        ),
      ),
      rp(
        segment(
          "large",
          "We will confirm all 14 balances over $50,000 and project any misstatement that we find in them to the balances of $50,000 or less.",
          [
            "We will confirm all 14 balances over $50,000, and any misstatement we find in them will relate to those balances only.",
            "We will confirm all 14 balances over $50,000 and treat them as a representative sample of all 1,150 balances.",
          ],
          "We will confirm all 14 balances over $50,000, and any misstatement we find in them will relate to those balances only.",
          "Testing every balance over a set amount is selecting specific items, not sampling. The 14 balances were chosen for their size, so they do not represent the smaller ones. The auditor projects results only from the sample of balances of $50,000 or less.",
        ),
      ),
      rp(
        segment(
          "nonsampling",
          "To lower the risk that we misread a reply, we will send 20 more confirmation requests than we had planned.",
          [
            "To lower the risk that we misread a reply, we will work at a higher confidence level.",
            "To lower the risk that we misread a reply, a senior will review how each one was evaluated.",
          ],
          "To lower the risk that we misread a reply, a senior will review how each one was evaluated.",
          "Misreading evidence is a nonsampling risk, because it could happen even if every balance were tested. A larger sample or a higher confidence level lowers only sampling risk. Good planning, supervision, and review lower nonsampling risk.",
        ),
      ),
      rp("**Completeness of accounts payable**"),
      rp(
        segment(
          "completeness",
          "We will select vendor balances from the accounts payable listing and trace them to the vendors' invoices and receiving reports in Orlebar's files.",
          [
            "We will select payments made in January and February, Year 3, and trace any owed at December 31 to the accounts payable listing.",
            "We will select the largest vendor balances on the accounts payable listing and confirm them with the vendors.",
          ],
          "We will select payments made in January and February, Year 3, and trace any owed at December 31 to the accounts payable listing.",
          "A bill that Orlebar left out is not on the payables listing, so a sample from that listing can never find it. The population must be one that would hold the missing bills. Payments made after year end are such a population, because Orlebar would pay those bills then.",
        ),
      ),
      rp("**Sampling risk**"),
      rp(
        segment(
          "no-risk",
          "Our samples carry no sampling risk, because a computer will select the items.",
          [
            "Our samples carry no sampling risk, because we will also use professional judgment.",
            "Our samples carry no sampling risk, because our populations are complete.",
          ],
          "delete",
          "Any test of fewer than all the items carries some risk that the sample does not reflect the population. A computer, good judgment, and a complete population do not remove that risk. Only testing every item would, so no version of this sentence is true.",
        ),
      ),
    ),
    p(
      "**Part 2.** For each change in the *Changes After the Plan* exhibit, select in column B its effect on the number of customer balances of $50,000 or less that the team should confirm. " +
        ANY_TIMES,
    ),
    grid("size", [500, 330], [
      [head("Change"), head("Effect on the sample")],
      [
        cell("1. Higher assessed risk of material misstatement"),
        sampleSizeEffect(
          "Larger sample",
          "When the assessed risk is higher, the auditor can accept less risk of concluding wrongly that the balance is fairly stated. That means working at a higher confidence level, which takes a larger sample.",
        ),
      ],
      [
        cell("2. Added analytical procedure on existence"),
        sampleSizeEffect(
          "Smaller sample",
          "The analytical procedure tests the same assertion as the confirmations, so the two share the work of finding a misstatement. The auditor can accept more sampling risk in the confirmations and send fewer of them.",
        ),
      ],
      [
        cell("3. Added test of the aging of receivables"),
        sampleSizeEffect(
          "Little or no change",
          "The aging test supports the valuation of the allowance. The confirmations test existence. Evidence about one assertion does not reduce the evidence needed for another, so the sample stays about the same.",
        ),
      ],
      [
        cell("4. More balances in the population"),
        sampleSizeEffect(
          "Little or no change",
          "The population is already large, and it grew by only 54 balances. In a large population, the number of items has very little effect on the sample size. Risk, tolerable misstatement, and expected misstatement matter far more.",
        ),
      ],
    ]),
    p(
      "**Part 3.** The team selects 60 invoices from the paid invoice register by systematic selection. The random start is invoice 17, which is the first invoice selected. Enter a whole number in column B.",
    ),
    grid("systematic", [500, 330], [
      [head("Item"), head("Invoice number")],
      [
        cell("Fifth invoice selected"),
        num(
          257,
          "The interval is the population divided by the sample size: 3,600 ÷ 60 = 60. The first invoice is number 17, and the fifth comes four intervals later: 17 + 4 × 60 = 257.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00078: bank reconciliation and kiting ----------------------- */

const reconcilingItem = picker([
  "Supported by the evidence; no correction needed",
  "Possible cash shortage: find out why the reconciliation omits it",
  "Cash and accounts payable are both understated",
  "Cash is overstated and accounts receivable is understated",
  "Cash is understated and accounts receivable is overstated",
  "Not explained yet: ask why it has not cleared and whether the amount is still owed",
]);

const CASH_ACCOUNTS = [
  "Accounts payable",
  "Accounts receivable",
  "Bank service charges",
  "Cash - Operating",
  "Cash - Payroll",
  "Cash - Savings",
  "Cost of goods sold",
  "Inventory",
  "Other income",
  "Payroll expense",
  "Sales revenue",
];

const cashAudit: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00078",
  title: "Auditing cash: bank reconciliation, cutoff bank statement and interbank transfers",
  blueprint: "III-D-1",
  skill: "Analysis",
  reference: "/textbooks/aud/auditing-specific-accounts-and-transactions/auditing-cash-and-investments",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "reconciliation",
      "Client's Bank Reconciliation",
      p("**Kirkwhistle Toy Works Inc.**\n**Bank reconciliation, operating account, December 31, Year 2**\n**Prepared by the bookkeeper**"),
      table(
        ["Item", "Date", "Amount ($)", "Total ($)"],
        [
          ["Balance per bank", "", "", "214,560"],
          ["**Deposits in transit**", "", "", ""],
          ["Deposit A", "Dec. 31", "18,350", ""],
          ["Deposit B", "Dec. 31", "22,400", "40,750"],
          ["**Outstanding checks**", "", "", ""],
          ["Check 4987", "June 14", "(1,275)", ""],
          ["Check 5098", "Dec. 22", "(6,830)", ""],
          ["Check 5105", "Dec. 28", "(11,920)", ""],
          ["Checks 5110 to 5113", "Dec. 30", "(38,700)", "(58,725)"],
          ["**Balance per books**", "", "", "**196,585**"],
        ],
        { widths: [null, 110, 130, 130], align: ["left", "left", "right", "right"] },
      ),
      p("We agreed the balance per bank to the bank's confirmation and the balance per books to the general ledger. The arithmetic is correct."),
    ),
    exhibit(
      "cutoff",
      "Cutoff Bank Statement",
      p("**Kirkwhistle Toy Works Inc.**\n**Operating account, January 1 to 12, Year 3**\n**Sent by the bank directly to our firm**"),
      table(
        ["Date paid or credited", "Description", "Date on check", "Checks ($)", "Deposits ($)"],
        [
          ["Jan. 2", "Deposit", "", "", "18,350"],
          ["Jan. 3", "Check 5098", "Dec. 22", "6,830", ""],
          ["Jan. 4", "Check 5102", "Dec. 27", "9,640", ""],
          ["Jan. 5", "Check 5105", "Dec. 28", "11,920", ""],
          ["Jan. 5", "Check 5116", "Dec. 31", "15,000", ""],
          ["Jan. 6", "Deposit", "", "", "27,900"],
          ["Jan. 9", "Deposit", "", "", "22,400"],
          ["Jan. 10", "Check 5121", "Jan. 3", "4,480", ""],
        ],
        { widths: [150, null, 130, 110, 110], align: ["left", "left", "left", "right", "right"] },
      ),
      p("The opening balance was $214,560, and the closing balance was $235,340."),
    ),
    exhibit(
      "transfers",
      "Interbank Transfer Schedule",
      p("**Kirkwhistle Toy Works Inc.**\n**All transfers between the company's accounts, December 26, Year 2, to January 8, Year 3**"),
      table(
        ["Transfer", "From", "To", "Amount ($)", "Payment recorded in books", "Receipt recorded in books", "Paid by bank", "Credited by bank"],
        [
          ["1", "Operating", "Savings", "20,000", "Dec. 29", "Dec. 29", "Dec. 30", "Dec. 30"],
          ["2", "Savings", "Payroll", "8,000", "Dec. 31", "Jan. 2", "Jan. 3", "Jan. 2"],
          ["3", "Payroll", "Savings", "5,500", "Dec. 30", "Dec. 30", "Jan. 3", "Jan. 2"],
          ["4", "Operating", "Payroll", "15,000", "Jan. 3", "Dec. 31", "Jan. 5", "Dec. 31"],
        ],
        { align: ["left", "left", "left", "right", "left", "left", "left", "left"] },
      ),
      p(
        "Transfer 4 was made by check 5116 of the operating account, which was written and deposited in the payroll account on December 31. The bookkeeper credited Other income when recording the receipt.",
      ),
    ),
    exhibit(
      "notes",
      "Notes on Reconciling Items",
      ul(
        "**Deposit A.** The mailroom's receipts list shows customers' checks for $18,350 received on December 31.",
        "**Deposit B.** This is one check from a customer, Hobbledown Stores. The check is dated January 6, and the mailroom's list shows it received on January 8. The bookkeeper recorded it in December as a collection on account.",
        "**Check 4987.** The payee is a repair contractor. The bookkeeper does not know why it has not been cashed.",
        "**Check 5102.** The cash disbursements journal shows it recorded on December 27 as a payment to a packaging vendor.",
        "**Checks 5110 to 5113.** They pay four vendors' invoices. The treasurer kept the checks in a safe to conserve cash. The vendors told us that they received them between January 19 and 21.",
        "**January items.** The deposit of January 6 and check 5121 were both recorded in January.",
      ),
      p("The bookkeeper opens the bank statements, records receipts and payments, and prepares the reconciliation. No one reviews it."),
    ),
  ],
  body: [
    p(
      "Your firm is auditing the financial statements of Kirkwhistle Toy Works Inc., a nonissuer, for the year ended December 31, Year 2. You are testing the reconciliation of the operating account and the transfers among Kirkwhistle's three bank accounts: operating, payroll, and savings.",
    ),
    p(
      "**Part 1.** For each item in column A, select in column B what the evidence shows about the December 31, Year 2, balances. " + ANY_TIMES,
    ),
    grid("items", [330, 500], [
      [head("Item"), head("What the evidence shows")],
      [
        cell("1. Deposit A, $18,350"),
        reconcilingItem(
          "Supported by the evidence; no correction needed",
          "The mailroom received the checks on December 31, and the bank credited the deposit on January 2. That is a normal deposit in transit. The cutoff statement came straight from the bank, so the client could not have altered it.",
        ),
      ],
      [
        cell("2. Deposit B, $22,400"),
        reconcilingItem(
          "Cash is overstated and accounts receivable is understated",
          "The customer wrote the check on January 6, and Kirkwhistle received it on January 8. It was not Kirkwhistle's cash on December 31, and the customer still owed the amount. Recording it in December overstated cash and removed a receivable too early.",
        ),
      ],
      [
        cell("3. Checks 5098 and 5105, $18,750 in total"),
        reconcilingItem(
          "Supported by the evidence; no correction needed",
          "Both checks are dated in December and were paid by the bank on January 3 and 5, for the amounts on the list. They were truly outstanding at year end.",
        ),
      ],
      [
        cell("4. Checks 5110 to 5113, $38,700 in total"),
        reconcilingItem(
          "Cash and accounts payable are both understated",
          "The treasurer still held these checks on December 31, so the vendors had not been paid. Kirkwhistle still had the cash and still owed the bills. Recording the payments in December removed both too early, which raises the current ratio when it is above 1 to 1.",
        ),
      ],
      [
        cell("5. Check 4987, $1,275"),
        reconcilingItem(
          "Not explained yet: ask why it has not cleared and whether the amount is still owed",
          "The check is more than six months old and still had not cleared by January 12. The auditor looks into old outstanding checks. The payee may have lost it, or the payment may never have been owed. Nothing in the exhibits settles which.",
        ),
      ],
      [
        cell("6. Check 5102, $9,640"),
        reconcilingItem(
          "Possible cash shortage: find out why the reconciliation omits it",
          "The check was recorded in December and cleared on January 4, so it was outstanding at year end. The list omits it, which makes the reconciled cash $9,640 too high. Leaving out a check is a classic way to hide a shortage, and the bookkeeper controls every step here.",
        ),
      ],
    ]),
    p(
      "**Part 2.** For each transfer in column A, enter in column B its effect on Kirkwhistle's total recorded cash, all accounts combined, at December 31, Year 2.",
    ),
    ul(
      "Enter an overstatement of total cash as a positive number.",
      "Enter an understatement of total cash as a negative number, using a leading minus sign.",
      "If total cash is not misstated, enter a zero.",
    ),
    grid("transfers", [500, 330], [
      [head("Transfer"), head("Misstatement of total cash ($)")],
      [
        cell("1. Operating to savings, $20,000"),
        num(
          0,
          "The books recorded the payment and the receipt on the same day in December. The cash left one account and entered the other in the same year, so total cash is right.",
        ),
      ],
      [
        cell("2. Savings to payroll, $8,000"),
        num(
          -8000,
          "The books recorded the payment on December 31 but not the receipt until January 2. At year end, the $8,000 is in neither account, so total cash is understated. This is a cutoff error, not kiting.",
        ),
      ],
      [
        cell("3. Payroll to savings, $5,500"),
        num(
          0,
          "Both sides were recorded in the books on December 30. The bank handled them in January, but that only makes them reconciling items. The dates in the books decide whether total cash is misstated.",
        ),
      ],
      [
        cell("4. Operating to payroll, $15,000"),
        num(
          15000,
          "The books recorded the receipt on December 31 but not the payment until January 3. The same $15,000 is counted in both accounts at year end. A receipt recorded in the year before its payment is the pattern of kiting.",
        ),
      ],
    ]),
    p(
      "**Part 3.** Prepare the entry that the team should propose for each matter below, as of December 31, Year 2. If no entry is needed, check the No Entry Required box.",
    ),
    p("**1.** Deposit B, $22,400."),
    journal(
      "entry-deposit",
      CASH_ACCOUNTS,
      [dr("Accounts receivable", 22400), cr("Cash - Operating", 22400)],
      [
        "Hobbledown's check arrived on January 8, so the December collection is reversed.",
        "The customer still owed $22,400 at year end, and the operating account did not yet have the cash.",
      ],
    ),
    p("**2.** Checks 5110 to 5113, $38,700."),
    journal(
      "entry-held",
      CASH_ACCOUNTS,
      [dr("Cash - Operating", 38700), cr("Accounts payable", 38700)],
      [
        "The checks were still in the safe on December 31, so the payments are reversed.",
        "Kirkwhistle still had $38,700 of cash and still owed the four vendors the same amount.",
      ],
    ),
    p("**3.** Transfer 4, $15,000."),
    journal(
      "entry-transfer",
      CASH_ACCOUNTS,
      [dr("Other income", 15000), cr("Cash - Operating", 15000)],
      [
        "Check 5116 was written and deposited on December 31, so the operating account's payment belongs in December.",
        "Moving cash between accounts earns nothing, so the $15,000 credited to Other income is removed.",
        "The payroll account did receive the cash in December, so its balance needs no change.",
      ],
    ),
    p("**Part 4.** Enter a whole number in column B."),
    grid("balance", [500, 330], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Cash that Kirkwhistle actually had in the operating account at December 31, Year 2, after deposits in transit and all outstanding checks"),
        num(
          188245,
          "Start with the bank's balance and add only Deposit A: $214,560 + $18,350 = $232,910. Checks 4987, 5098, 5102, 5105, and 5116 were outstanding: $1,275 + $6,830 + $9,640 + $11,920 + $15,000 = $44,665. The balance is $232,910 - $44,665 = $188,245.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00079: subsequently discovered facts ------------------------ */

const factCategory = picker([
  "Fact that existed at the report date, learned before the report's release",
  "Fact that existed at the report date, learned after the report's release",
  "Event that first arose after the report date",
  "Procedure that the audit team omitted, learned after the report's release",
]);

const nextStep = picker([
  "Modify the opinion before releasing the report",
  "Release the report as drafted, because the work ended on the report date",
  "Audit the revision and issue a new report on the revised statements",
  "Tell management and the board that the firm will seek to prevent reliance on the report",
  "Promptly perform the procedure or an alternative to it",
  "Take no action on the report",
]);

const discoveredFacts: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00079",
  title: "Subsequently discovered facts and omitted procedures: the auditor's response after the report date",
  blueprint: "III-H",
  skill: "Application",
  reference: "/textbooks/aud/completing-the-audit-and-reporting/subsequent-events",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "dates",
      "Engagement Dates",
      p("**Quethiock Marsh LLP**\n**Audits of Year 2 financial statements (all dates in Year 3)**"),
      table(
        ["Client", "Report date", "Report released", "Matter came to our attention"],
        [
          ["Uffington Cider Co.", "March 8", "Planned for March 20", "March 14"],
          ["Rackheath Dental Supply Inc.", "February 26", "March 3", "May 19"],
          ["Thurlestone Boat Hire LLC", "March 1", "March 5", "April 30"],
          ["Yoxford Printing Co.", "February 20", "February 24", "June 4"],
          ["Wadhurst Cold Press Inc.", "March 4", "March 7", "June 2"],
        ],
        { widths: [250, 140, 180, null] },
      ),
      p(
        "All five clients are nonissuers with a December 31 year end. Each report expresses an unmodified opinion, and each amount in the *Notes on New Matters* exhibit is material to that client. Each client has given its statements to a bank that still relies on them, except Uffington, whose bank is waiting for them.",
      ),
    ),
    exhibit(
      "matters",
      "Notes on New Matters",
      ul(
        "**Uffington.** A sales clerk told us that a $410,000 receivable at December 31 from Hallowmere Inns was made up. We examined the file, and there was no such sale.",
        "**Rackheath.** A former warehouse supervisor told us that count sheets were changed after we observed the December 31 inventory count. We compared them with our copies. Inventory was overstated by $620,000.",
        "**Thurlestone.** On April 28, a harbor fire destroyed 11 boats with a carrying amount of $900,000. Insurance will cover about half.",
        "**Yoxford.** Our firm's annual inspection found that the team did no work on the existence of $780,000 of paper held in an outside warehouse. No other procedure provides evidence about it. Nothing suggests that the paper was missing.",
        "**Wadhurst.** A lender's letter showed us that Wadhurst guaranteed a $1,800,000 loan to an affiliate on November 18, Year 2. The notes to the financial statements do not disclose the guarantee, and GAAP requires them to.",
      ),
    ),
    exhibit(
      "replies",
      "Management's Replies",
      p("**Calls and meetings with management and the boards of directors**"),
      ul(
        "**Uffington, March 15.** The owners agree that the receivable does not exist. They will not change the financial statements, because the bank expects to see them this week.",
        "**Rackheath, May 27.** Management will correct the statements and add Note 14 to explain the correction. It has told the bank to stop using the original statements. We expect to finish our work on the correction and on Note 14 on June 9.",
        "**Thurlestone, May 1.** Management asked whether we need to do anything about our report.",
        "**Yoxford, June 5.** Management will give us access to the warehouse and its records.",
        "**Wadhurst, June 4.** Management and the board agree that the guarantee should have been disclosed. They will not revise the statements or tell the bank.",
      ),
    ),
  ],
  body: [
    p(
      "You are a manager at Quethiock Marsh LLP, a CPA firm. Since the firm dated its reports on five clients' Year 2 financial statements, a new matter has come to light at each one. Determine how the firm should respond under the auditing standards for nonissuers.",
    ),
    p(
      "**Part 1.** For each client in column A, select in column B what kind of matter came to light. In column C, select what the firm should do next, given management's reply. " +
        ANY_TIMES,
    ),
    grid("responses", [200, 310, 320], [
      [head("Client"), head("Kind of matter"), head("What the firm should do next")],
      [
        cell("1. Uffington Cider Co."),
        factCategory(
          "Fact that existed at the report date, learned before the report's release",
          "The receivable was already false on March 8, the report date. The firm learned of it on March 14, and the report was not due for release until March 20.",
        ),
        nextStep(
          "Modify the opinion before releasing the report",
          "The statements are materially misstated, and the owners will not revise them. The report is still in the firm's hands, so the firm changes its opinion before anyone receives it. It cannot release an unmodified opinion on statements that it knows are wrong.",
        ),
      ],
      [
        cell("2. Rackheath Dental Supply Inc."),
        factCategory(
          "Fact that existed at the report date, learned after the report's release",
          "The count sheets were changed before the report was dated February 26, so the misstatement existed then. The firm learned of it on May 19, long after it released the report on March 3.",
        ),
        nextStep(
          "Audit the revision and issue a new report on the revised statements",
          "Management will correct the statements and has warned the bank, so nobody needs to be forced to act. The firm audits the correction and Note 14 and issues a new report. A paragraph in that report draws attention to the correction.",
        ),
      ],
      [
        cell("3. Thurlestone Boat Hire LLC"),
        factCategory(
          "Event that first arose after the report date",
          "The fire broke out on April 28, almost two months after the report date of March 1. The boats were undamaged when the report was dated, so nothing about the fire existed at that time.",
        ),
        nextStep(
          "Take no action on the report",
          "The auditor acts after release only on facts that existed at the report date and might have changed the report. The fire is a new event, and the firm's search for subsequent events ended on March 1. Thurlestone will account for the loss in Year 3.",
        ),
      ],
      [
        cell("4. Yoxford Printing Co."),
        factCategory(
          "Procedure that the audit team omitted, learned after the report's release",
          "The problem is in the firm's own work, not in the statements. The team skipped a necessary procedure, and nothing suggests that the paper was missing. The inspection found the gap in June, after the report's release.",
        ),
        nextStep(
          "Promptly perform the procedure or an alternative to it",
          "No other procedure covers the $780,000 of paper, so the firm cannot now support its opinion. The bank is still relying on the report. In that case the firm promptly does the missing work, or other work that gives the same evidence.",
        ),
      ],
      [
        cell("5. Wadhurst Cold Press Inc."),
        factCategory(
          "Fact that existed at the report date, learned after the report's release",
          "Wadhurst signed the guarantee in November, Year 2, so it existed when the report was dated March 4. The firm learned of it on June 2, after releasing the report on March 7.",
        ),
        nextStep(
          "Tell management and the board that the firm will seek to prevent reliance on the report",
          "The bank has a report on statements that lack a required disclosure, and Wadhurst will neither revise them nor warn the bank. The firm first gives notice to management and the board. It is too late to modify the opinion, because the report has been released.",
        ),
      ],
    ]),
    p("**Part 2.** Answer each question in column B. Treat each question separately."),
    grid("followup", [380, 450], [
      [head("Question"), head("Answer")],
      [
        cell("1. Suppose Uffington's owners revise the statements after all. The firm dates its whole report March 18 instead of dual dating it. What else must the firm do?"),
        pick(
          [
            "Nothing more, because a later date changes only the wording of the report",
            "Extend its subsequent events work to March 18 and obtain written representations as of that date",
            "Limit its added work to the receivable and state in the report that all other work ended on March 8",
            "Add a paragraph to the report that explains why its date was changed",
          ],
          "Extend its subsequent events work to March 18 and obtain written representations as of that date",
          "A single later date makes the whole report speak as of March 18. The evidence must therefore reach that date for every subsequent event, not only for the receivable. Dual dating is the way to limit the added work to one matter.",
        ),
      ],
      [
        cell("2. The firm will limit its work after the original report date to Rackheath's correction and Note 14. How should it date the new report?"),
        pick(
          [
            "February 26, Year 3",
            "June 9, Year 3",
            "March 3, Year 3, except for Note 14, as to which the date is May 27, Year 3",
            "February 26, Year 3, except for Note 14, as to which the date is June 9, Year 3",
          ],
          "February 26, Year 3, except for Note 14, as to which the date is June 9, Year 3",
          "Dual dating keeps the original report date for everything except the revised matter. The later date is June 9, when the firm finishes its work on the correction and Note 14. A single date of June 9 would extend the firm's responsibility for all other events to that day.",
        ),
      ],
      [
        cell("3. Suppose the firm's work at Yoxford shows that $300,000 of the paper did not exist at December 31, Year 2. What should the firm do?"),
        pick(
          [
            "Discuss it with management and determine whether the statements need revision",
            "Add the finding to the audit file, because the omitted work is now complete",
            "Correct the inventory balance in Yoxford's Year 3 statements during the next audit",
            "Tell the bank at once, before speaking with management",
          ],
          "Discuss it with management and determine whether the statements need revision",
          "The work has now revealed a fact that existed at the report date and might have changed the report. The firm follows the steps for any subsequently discovered fact. They start with management, the need for a revision, and how management will handle it.",
        ),
      ],
      [
        cell("4. The firm gave Wadhurst its notice on June 6. By June 20, Wadhurst has done nothing. What should the firm do?"),
        pick(
          [
            "Send the bank a new report with a qualified opinion on the original statements",
            "Wait for the Year 3 audit and require the disclosure in those statements",
            "Act to prevent reliance, such as by telling the bank, after consulting legal counsel",
            "Resign from the engagement, which ends its responsibility for the report that it released",
          ],
          "Act to prevent reliance, such as by telling the bank, after consulting legal counsel",
          "The firm gave notice, and Wadhurst still did not act, so the firm must take steps of its own. They may include telling regulators and known users that the report should no longer be relied on. Resigning or waiting would leave the bank relying on a report that the firm no longer supports.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-AUD-00080: adverse report on internal control ------------------- */

const internalControlReport: TbsQuestion = {
  kind: "tbs",
  id: "TBS-AUD-00080",
  title: "Report on internal control over financial reporting with a material weakness: review of a draft",
  blueprint: "IV-A",
  skill: "Application",
  reference: "/textbooks/aud/completing-the-audit-and-reporting/reporting-on-internal-control",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "completion",
      "Integrated Audit Summary",
      p("**Sedlescombe Freight Systems Inc.**\n**Summary for the engagement partner, year ended December 31, Year 2**"),
      ul(
        "**Engagement.** Sedlescombe is an issuer and a large accelerated filer. We performed an integrated audit and will issue two separate reports, one on the financial statements and one on internal control over financial reporting.",
        "**Financial statements.** We finished our tests of controls on February 17, Year 3, and our audit of the financial statements on February 24, Year 3. We will express an unqualified opinion on the financial statements.",
        "**Contract review.** At December 31, Year 2, no one with enough knowledge of GAAP reviewed the terms of nonstandard customer contracts before revenue was recorded. There is a reasonable possibility that a material misstatement of revenue would not be prevented or detected on a timely basis. No other control makes up for this.",
        "**Added work on revenue.** Because of this deficiency, we examined every nonstandard contract. We found one misstatement of $1,150,000, which management corrected.",
        "**Other deficiencies.** Two others, in the approval of fuel purchases and in the review of employee expense reports, are significant deficiencies. Neither is a material weakness, alone or combined with others.",
        "**Scope.** Management placed no restrictions on our work.",
      ),
    ),
    exhibit(
      "management",
      "Management's Report",
      p("**Sedlescombe Freight Systems Inc.**\n**Management's Report on Internal Control over Financial Reporting (excerpt)**"),
      p(
        "Management is responsible for establishing and maintaining adequate internal control over financial reporting. We assessed the Company's internal control as of December 31, Year 2, using *Internal Control - Integrated Framework (2013)*, issued by the Committee of Sponsoring Organizations of the Treadway Commission (COSO).",
      ),
      p(
        "Our assessment identified a material weakness. The Company did not have an effective review of the terms of nonstandard customer contracts. Because of it, internal control over financial reporting was not effective as of December 31, Year 2.",
      ),
      p("In January, Year 3, the Company hired a revenue accounting manager, who now reviews every nonstandard contract. We believe that this step corrects the material weakness."),
    ),
    exhibit(
      "email",
      "Email from CFO",
      fields(
        ["From:", "Imre Dunnavant, Chief Financial Officer, Sedlescombe Freight Systems Inc."],
        ["To:", "Engagement partner, Polgate Ferris LLP"],
        ["Date:", "February 19, Year 3"],
        ["Subject:", "Internal control report"],
      ),
      p("I have three thoughts on your report on internal control:"),
      ol(
        "Everything apart from the contract review worked well. Could the opinion say that our controls were effective except for that one matter?",
        "The new manager has solved the problem. It would help investors if you confirmed that.",
        "You finished testing controls on February 17, so please use that date and let us have this report early.",
      ),
      p("Imre"),
    ),
  ],
  body: [
    p(
      "Your firm, Polgate Ferris LLP, is completing its integrated audit of Sedlescombe Freight Systems Inc., an issuer, for the year ended December 31, Year 2. A staff accountant drafted the separate report on internal control over financial reporting below. Review the draft against the exhibits and PCAOB standards.",
    ),
    p(REVISE),
    review(
      "report",
      rp("**Report of Independent Registered Public Accounting Firm**"),
      rp("To the shareholders and the board of directors of Sedlescombe Freight Systems Inc.:"),
      rp("**Opinion on Internal Control over Financial Reporting**"),
      rp(
        segment(
          "scope",
          "We have audited the Company's internal control over financial reporting as of December 31, Year 2, based on criteria established in *Internal Control - Integrated Framework (2013)* issued by COSO.",
          [
            "We have audited the Company's internal control over financial reporting for the year ended December 31, Year 2, based on criteria established in *Internal Control - Integrated Framework (2013)* issued by COSO.",
            "We have audited the Company's internal control over financial reporting as of December 31, Year 2, based on criteria established by the PCAOB.",
          ],
          "original",
          "The opinion on internal control speaks as of one date, the end of the fiscal year, not for the whole year. The auditor uses the same criteria as management, which used the COSO framework of 2013. The PCAOB sets the standards for the audit, not the criteria for judging controls.",
        ),
        " ",
        segment(
          "opinion",
          "In our opinion, except for the material weakness described below, the Company maintained, in all material respects, effective internal control over financial reporting as of that date, based on those criteria.",
          [
            "In our opinion, because of the effect of the material weakness described below, the Company has not maintained effective internal control over financial reporting as of that date, based on those criteria.",
            "Because of the material weakness described below, we were not able to form, and we do not express, an opinion on the Company's internal control over financial reporting as of that date.",
          ],
          "In our opinion, because of the effect of the material weakness described below, the Company has not maintained effective internal control over financial reporting as of that date, based on those criteria.",
          "One material weakness means that internal control is not effective, so the opinion is adverse. A qualified opinion on internal control does not exist, whatever the CFO prefers. A disclaimer is for a restriction on the auditor's work, and management placed none.",
        ),
      ),
      rp(
        segment(
          "definition",
          "A material weakness is a deficiency, or a combination of deficiencies, such that there is a reasonable possibility that a material misstatement of the financial statements will not be prevented or detected on a timely basis.",
          [
            "A material weakness is a deficiency, or a combination of deficiencies, that has caused a material misstatement of the financial statements that was not prevented or detected on a timely basis.",
            "A material weakness is a deficiency, or a combination of deficiencies, that is important enough to merit the attention of those who oversee the Company's financial reporting.",
          ],
          "original",
          "An adverse report must define a material weakness. The test is what could happen: a reasonable possibility that a material misstatement gets through. No misstatement has to occur first. Being important enough to merit attention describes a significant deficiency, which is less severe.",
        ),
        " ",
        segment(
          "identified",
          "We identified the following material weakness, which management's assessment does not include:",
          [
            "The following material weakness has been identified and included in management's assessment:",
            "The following material weakness existed during Year 2 and was corrected before the date of this report:",
          ],
          "The following material weakness has been identified and included in management's assessment:",
          "Management's report describes this material weakness and concludes that internal control was not effective. The auditor's report therefore says that the weakness is included in management's assessment. The auditor would say that it was left out only if that were true.",
        ),
        " the Company did not have an effective review of the terms of nonstandard customer contracts before it recorded revenue.",
      ),
      rp(
        segment(
          "significant",
          "We also identified significant deficiencies in the approval of fuel purchases and in the review of employee expense reports.",
          [
            "We also identified two significant deficiencies, which are described in a letter that is available to shareholders on request.",
            "We identified no other deficiencies in the Company's internal control over financial reporting.",
          ],
          "delete",
          "Significant deficiencies go to the audit committee in writing, not into the public report. The report describes material weaknesses only. Nor may the auditor state that it found no lesser deficiencies, which would be untrue here in any case. The sentence is removed.",
        ),
      ),
      rp(
        "We also have audited, in accordance with the standards of the PCAOB, the Company's financial statements for the year ended December 31, Year 2. ",
        segment(
          "statements",
          "Because of the material weakness, our report on those statements expresses a qualified opinion.",
          [
            "We considered the material weakness in planning our tests of those statements, and it does not affect our report on them, which expresses an unqualified opinion.",
            "Our report on those statements is separate, and readers should not consider the material weakness when they use it.",
          ],
          "We considered the material weakness in planning our tests of those statements, and it does not affect our report on them, which expresses an unqualified opinion.",
          "The team responded to the weakness by examining every nonstandard contract, and management corrected the one misstatement. The financial statements are therefore fairly presented, and that opinion is unqualified. When the opinion on internal control is adverse, the report says whether the weakness affected the opinion on the statements.",
        ),
      ),
      rp("**Basis for Opinion**"),
      rp(
        "The Company's management is responsible for maintaining effective internal control over financial reporting and for its assessment of that control, included in the accompanying Management's Report on Internal Control over Financial Reporting. ",
        segment(
          "responsibility",
          "Our responsibility is to express an opinion on management's assessment based on our audit.",
          [
            "Our responsibility is to express an opinion on the Company's internal control over financial reporting based on our audit.",
            "Our responsibility is to express limited assurance on the Company's internal control over financial reporting based on our audit.",
          ],
          "Our responsibility is to express an opinion on the Company's internal control over financial reporting based on our audit.",
          "The auditor gives an opinion directly on whether internal control is effective, not on management's assessment of it. This is an audit, so the auditor gives an opinion with reasonable assurance. Limited assurance belongs to a review.",
        ),
        " We are a public accounting firm registered with the PCAOB and are required to be independent of the Company.",
      ),
      rp(
        segment(
          "standards",
          "We conducted our audit in accordance with auditing standards generally accepted in the United States of America.",
          [
            "We conducted our audit in accordance with the standards established by COSO for audits of internal control.",
            "We conducted our audit in accordance with the standards of the PCAOB.",
          ],
          "We conducted our audit in accordance with the standards of the PCAOB.",
          "Sedlescombe is an issuer, so the audit follows the standards of the PCAOB. Generally accepted auditing standards are the AICPA's and apply to nonissuers. COSO publishes a framework for internal control, not standards for auditing it.",
        ),
        " Our audit included obtaining an understanding of internal control over financial reporting, assessing the risk that a material weakness exists, and testing and evaluating the design and operating effectiveness of internal control based on the assessed risk.",
      ),
      rp("**Definition and Limitations of Internal Control over Financial Reporting**"),
      rp("A company's internal control over financial reporting is a process designed to provide reasonable assurance regarding the reliability of financial reporting."),
      rp(
        segment(
          "limitations",
          "Because of its inherent limitations, internal control over financial reporting may not prevent or detect misstatements.",
          [
            "When it is effective, internal control over financial reporting prevents or detects all misstatements.",
            "Because of its inherent limitations, internal control over financial reporting cannot be judged effective or ineffective.",
          ],
          "original",
          "Every report on internal control warns readers about its inherent limitations. People make mistakes, and controls can be overridden, so even effective internal control gives only reasonable assurance. It can still be judged effective or ineffective, which is what the opinion does.",
        ),
      ),
      rp("**Management's Corrective Action**"),
      rp(
        "Management's report describes a review that the Company began in January, Year 3. ",
        segment(
          "remediation",
          "In our opinion, this review has corrected the material weakness.",
          [
            "We do not express an opinion or any other form of assurance on this statement.",
            "Because of this review, our opinion does not apply to periods after December 31, Year 2.",
          ],
          "We do not express an opinion or any other form of assurance on this statement.",
          "The audit covered internal control as of December 31, and the new review began afterward. Management may describe its corrective action, but the auditor did not audit it. When management's report includes such added information, the auditor disclaims an opinion on it.",
        ),
      ),
      rp("Polgate Ferris LLP"),
      rp(
        segment(
          "date",
          "February 17, Year 3",
          ["December 31, Year 2", "February 24, Year 3"],
          "February 24, Year 3",
          "The two audits are integrated, so the two reports carry the same date. The audit of the financial statements ended on February 24, and its evidence also bears on internal control. A date of February 17 would come before the firm had all the evidence for its opinion.",
        ),
      ),
    ),
  ],
};

export const simulations: TbsQuestion[] = [
  codeOfConduct,
  auditCommitteeLetter,
  internalFactors,
  managementOverride,
  payrollWalkthrough,
  revenueCutoff,
  samplingPlan,
  cashAudit,
  discoveredFacts,
  internalControlReport,
];
