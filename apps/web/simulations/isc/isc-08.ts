import type { TbsQuestion } from "@cpabear/core/simulation/types";
import {
  ANY_TIMES,
  SCROLL,
  breakdown,
  cell,
  decimals,
  exhibit,
  fields,
  grid,
  head,
  num,
  ol,
  p,
  picker,
  review,
  rp,
  segment,
  table,
  ul,
} from "../build";

/*
 * ISC task-based simulations TBS-ISC-00071 to TBS-ISC-00080: a payroll
 * process against its documentation, a business impact analysis and recovery
 * test, a system conversion, repairing SQL queries, a threat model and risk
 * register, a review of access logs, privacy requests, a ransomware exercise,
 * a user entity's reading of its vendor's SOC 2 report, and a draft of the
 * tests of controls and results in a SOC 2 Type 2 report.
 */

/* ---- TBS-ISC-00071: payroll against its documentation -------------------- */

const FINDING = ["Documentation update", "Inefficiency", "Control gap", "Deviation"];
const finding = picker(FINDING);

const PAY_RISKS = [
  "None: no control is missing or weaker",
  "Time records are lost, duplicated, or altered between the two systems",
  "Aides are paid for hours that no supervisor approved",
  "Employees are paid at rates that HR did not approve",
  "An employee's pay is sent to someone else's bank account",
  "Pay continues to go to people who have left the company",
  "The bank pays a total that the controller did not approve",
];
const payRisk = picker(PAY_RISKS);

/* ---- TBS-ISC-00072: business impact analysis and recovery test ----------- */

const RECOVERY = [
  "Hot site with continuous replication",
  "Cloud recovery with hourly copies",
  "Warm site with backups every 12 hours",
  "Cold site with nightly backups",
];
const recovery = picker(RECOVERY);

const TEST_RESULT = [
  "Met both the RTO and the RPO",
  "Missed the RTO only",
  "Missed the RPO only",
  "Missed both the RTO and the RPO",
  "Not shown: the recovery was not completed",
];
const testResult = picker(TEST_RESULT);

/* ---- TBS-ISC-00073: system conversion ------------------------------------ */

const METHODS = ["Direct", "Parallel", "Pilot", "Phased"];
const method = picker(METHODS);

const TOTALS_SHOW = [
  "Nothing unexplained: the file converted completely and accurately",
  "Records were lost",
  "Records were added or loaded twice",
  "Amounts were changed on records that did convert",
  "Identifying numbers were changed on records that did convert",
];
const totalsShow = picker(TOTALS_SHOW);

const CRITERION = [
  "Met",
  "Not met: the result is outside the limit",
  "Not met: an approval is missing or came from the wrong person",
  "Not met: done, but not within the time allowed",
  "Not met: not done at all",
];
const criterion = picker(CRITERION);

/* ---- TBS-ISC-00074: repairing SQL queries -------------------------------- */

const REPAIRS = [
  "Replace SUM(r.ReportTotal) with SUM(DISTINCT r.ReportTotal)",
  "Replace SUM(r.ReportTotal) with SUM(l.Amount)",
  "Test for PostedAt >= 'Y2-10-01' AND PostedAt < 'Y3-01-01'",
  "Test for PostedAt > 'Y2-10-01' AND PostedAt < 'Y2-12-31'",
  "Add OR r.ApprovedBy = NULL to the WHERE clause",
  "Add OR r.ApprovedBy IS NULL to the WHERE clause",
  "Take the $500 test out of WHERE and add HAVING SUM(l.Amount) > 500",
  "Change LEFT JOIN to INNER JOIN and keep the PostedAt tests in WHERE",
  "Move the PostedAt tests from WHERE into the ON clause of the join",
];
const repair = picker(REPAIRS);

/* ---- TBS-ISC-00075: threat model and risk register ----------------------- */

const STRIDE = [
  "Spoofing",
  "Tampering",
  "Repudiation",
  "Information disclosure",
  "Denial of service",
  "Elevation of privilege",
];
const stride = picker(STRIDE);

const RISK_RESPONSES = ["Accept", "Avoid", "Pursue", "Reduce", "Share"];
const riskResponse = picker(RISK_RESPONSES);

/* ---- TBS-ISC-00076: access logs against the access policy ---------------- */

const LOG_FINDINGS = [
  "Allowed by the policy",
  "Signed in without MFA and with no exception in force",
  "Signed in from abroad before approval was given",
  "Account not locked after 5 failed sign-ins",
  "Vendor signed in outside the hours on its ticket",
  "Administrator account used without a checkout",
  "Administrator account kept for more than 4 hours",
  "Account still active after the person's last day",
];
const logFinding = picker(LOG_FINDINGS);

const LOG_FIXES = [
  "Have the CISO review a sample of the VPN log every month",
  "Remind all users and vendors of the access policy by email",
  "Turn a vendor's account on only for the hours approved on its ticket",
  "Lower the directory's lockout setting to match the policy",
  "Remove a person from the bypass group automatically when the exception ends",
  "Have the HR system send last days to the directory, which disables the account",
  "Turn on the vault's password change each time this account is returned",
  "Accept VPN sign-ins from abroad only for people with approved travel dates",
];
const logFix = picker(LOG_FIXES);

/* ---- TBS-ISC-00077: privacy requests and vendor files -------------------- */

const REQUEST_RESULTS = [
  "Followed the procedure",
  "Completed after the deadline",
  "Identity not confirmed as required",
  "A vendor that holds the data was not told",
  "Reply left out something the procedure requires",
];
const requestResult = picker(REQUEST_RESULTS);

const FILE_FINDINGS = [
  "Allowed by the notice and the contract",
  "Held data that the contract does not allow",
  "Sent for a purpose that the notice does not state",
  "Included people who had not agreed to the emails",
  "Sent to a vendor with no contract in force",
];
const fileFinding = picker(FILE_FINDINGS);

/* ---- TBS-ISC-00078 to TBS-ISC-00080: document review --------------------- */

const DRS =
  "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].";

export const simulations: TbsQuestion[] = [
  {
    kind: "tbs",
    id: "TBS-ISC-00071",
    title: "Payroll process against its documentation: walkthrough findings and run-to-run totals",
    blueprint: "I-A-2",
    skill: "Analysis",
    reference: "/textbooks/isc/information-systems/enterprise-and-accounting-information-systems",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "narrative",
        "Payroll Narrative",
        p("**Dunmarrow Home Care, Inc.**\n**Process documentation: payroll for home care aides**\nApproved by the controller. Last updated November 2, Year 1."),
        ol(
          "**Pay rates.** Human resources (HR) enters each new employee and pay rate in the HR system. The HR manager approves every new rate and rate change there, and approved records pass to the payroll system each night.",
          "**Time.** Each aide writes hours on a paper timesheet, which the client signs. The aide's care supervisor reviews and approves the timesheet, and a payroll clerk keys it into the time system.",
          "**Time import.** On the Monday after a pay period ends, the payroll specialist imports approved time into the payroll system. Before pay is calculated, the specialist compares the records and hours imported with the time system's closing totals, clears any difference, and initials the control report.",
          "**Bank accounts.** An employee who wants pay sent to a different bank account emails payroll. The payroll specialist enters the new account in the payroll system.",
          "**Review.** The payroll manager reviews the payroll register for unusual amounts and signs it. The controller then approves the register.",
          "**Payment.** The treasurer agrees the bank file's count and total to the approved register before releasing the file.",
          "**Department summary.** The payroll specialist keys the register's department totals into a spreadsheet and emails it to the department heads.",
        ),
      ),
      exhibit(
        "walkthrough",
        "Walkthrough Notes",
        p("**Dunmarrow Home Care, Inc.: internal audit**\n**Payroll walkthrough, October 12 to 16, Year 2**\nPay period 21 ran from September 28 to October 11, Year 2."),
        table(
          ["Ref.", "What we observed, traced, or inspected"],
          [
            [
              "W-1",
              "**Time.** Since March, Year 2, aides have clocked in and out of each visit in a phone app, and paper timesheets are no longer used. The controller approved the change after testing. We traced the hours of three aides. Each visit carried the client's signature and the care supervisor's approval in the app, and the time system will not pass on a visit without both.",
            ],
            [
              "W-2",
              "**Time import.** The control report for pay period 21 has no initials. The payroll specialist said the totals had always agreed, so since August pay has been calculated straight after the import, with no comparison.",
            ],
            [
              "W-3",
              "**Pay rates.** The HR manager had approved the rates we traced in the HR system. The payroll system also has a screen where any of the three payroll staff can type over a rate after the nightly transfer. No one has to approve such a change, and no report lists them. The narrative does not mention the screen.",
            ],
            [
              "W-4",
              "**Bank accounts.** We watched the payroll specialist act on an emailed request to change an aide's bank account, just as the narrative describes. No one contacts the employee to confirm the request, and no one reviews the changes made.",
            ],
            [
              "W-5",
              "**Department summary.** The spreadsheet takes the payroll specialist about three hours each pay period. The department heads told us they delete it, because their payroll dashboard shows the same totals. No one uses the spreadsheet to check payroll.",
            ],
            [
              "W-6",
              "**Review and payment.** The payroll manager's signature and the controller's approval were on the register. The treasurer had agreed the bank file's count and total to the register before releasing it on October 15.",
            ],
          ],
          { widths: [60, null] },
        ),
      ),
      exhibit(
        "totals",
        "Pay Period 21 Control Report",
        p("**Dunmarrow Home Care, Inc.**\n**Payroll control report, pay period 21**\nPrinted from the payroll system on October 12, Year 2."),
        table(
          ["Run", "Records", "Hours", "Gross pay ($)"],
          [
            ["Time system: approved time, closing totals", "652", "45,118.50", ""],
            ["Payroll system: time import", "649", "44,902.25", ""],
            ["Payroll system: pay calculation and register", "649", "44,902.25", "853,142.75"],
          ],
          { widths: [380, 100, 120, null], align: ["left", "right", "right", "right"] },
        ),
        p("**Time import messages.** All other records loaded once, with no message. A rejected record is not paid. None of the hours below are overtime."),
        table(
          ["Employee", "Hours", "Hourly rate ($)", "Message"],
          [
            ["3316", "54.25", "18.40", "Connection lost. Record sent again. Loaded twice."],
            ["4471", "71.25", "19.20", "Rejected: branch code 61 not found."],
            ["4475", "64.50", "18.00", "Rejected: branch code 61 not found."],
            ["4480", "78.00", "21.50", "Rejected: branch code 61 not found."],
            ["4502", "56.75", "20.00", "Rejected: branch code 61 not found."],
          ],
          { widths: [100, 90, 140, null], align: ["left", "right", "right", "left"] },
        ),
      ),
    ],
    body: [
      p(
        "Dunmarrow Home Care, Inc. employs about 650 hourly aides who visit clients at home. You are an internal auditor. Internal audit has walked through the payroll process to compare it with the process documentation and to identify what each finding puts at risk.",
      ),
      p(
        "**Part 1.** For each walkthrough note in column A, select in column B how internal audit should classify what it found and in column C the risk that the finding leaves in payroll. " +
          ANY_TIMES,
      ),
      ul(
        "**Documentation update.** The process changed for a good reason and still covers the risk, so only the narrative is out of date.",
        "**Inefficiency.** A step adds time or cost but controls nothing.",
        "**Control gap.** No control covers a risk, or the control would fail even if people performed it as designed.",
        "**Deviation.** The narrative describes a control that would work, but people did not perform it.",
      ),
      grid("findings", [230, 190, 395], [
        [head("Walkthrough note"), head("Classification"), head("Risk")],
        [
          cell("W-1. Time"),
          finding(
            "Documentation update",
            "The app replaced paper timesheets through a tested, approved change. The client still signs and a supervisor still approves every visit, and the time system enforces both. The process is sound, so the narrative is what needs to change.",
          ),
          payRisk(
            "None: no control is missing or weaker",
            "The risk on paper timesheets was paying for hours that no client signed for or no supervisor approved. The app still requires both before a visit can move on, so the risk is covered as well as it was before.",
          ),
        ],
        [
          cell("W-2. Time import"),
          finding(
            "Deviation",
            "The narrative requires a comparison of records and hours before pay is calculated, and that control would work if someone performed it. The payroll specialist stopped performing it in August. A well-designed control that is skipped is a deviation, not a gap in design.",
          ),
          payRisk(
            "Time records are lost, duplicated, or altered between the two systems",
            "Comparing one run's closing totals with the next run's opening totals is the only step that shows whether every time record arrived once and unchanged. The later reviews start from the register, so they cannot see a record that never reached it.",
          ),
        ],
        [
          cell("W-3. Pay rates"),
          finding(
            "Control gap",
            "Payroll staff can change a rate after the HR manager's approval, and nothing prevents or reports it. No one skipped a control here, because none was ever designed for this screen. That makes it a control gap rather than a deviation.",
          ),
          payRisk(
            "Employees are paid at rates that HR did not approve",
            "The HR manager's approval covers only the rate in the HR system. A rate typed over in the payroll system is the one used to calculate pay, and no one would learn that it differs from the approved rate.",
          ),
        ],
        [
          cell("W-4. Bank accounts"),
          finding(
            "Control gap",
            "The specialist did what the narrative says, so this is not a deviation. The trouble is the design: neither the narrative nor the staff confirm that the request came from the employee. A process that would fail even when it is followed exactly has a control gap.",
          ),
          payRisk(
            "An employee's pay is sent to someone else's bank account",
            "Anyone who can send a convincing email in an employee's name can redirect that person's pay. Calling the employee at a number already on file, or having someone else review the changes, would catch it.",
          ),
        ],
        [
          cell("W-5. Department summary"),
          finding(
            "Inefficiency",
            "The spreadsheet repeats totals that the dashboard already shows, and no one uses it to check payroll. A step that takes time but prevents or detects nothing is an inefficiency, and the usual answer is to eliminate it.",
          ),
          payRisk(
            "None: no control is missing or weaker",
            "The spreadsheet was never a control, because nobody compares it with anything. Its only cost is about three hours of the specialist's time each pay period, so dropping it would leave payroll no riskier.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Using the Pay Period 21 Control Report, enter the amounts in column B. Enter each amount to two decimal places.",
      ),
      grid("import", [590, 225], [
        [head("Item"), head("Amount")],
        [
          cell("Approved hours that were left out of the pay calculation"),
          num(
            270.5,
            "Four records were rejected, and a rejected record is not paid: 71.25 + 64.50 + 78.00 + 56.75 = 270.50 hours. Subtracting the two runs' totals gives only 216.25, because the record loaded twice hides 54.25 of the missing hours.",
            decimals(2),
          ),
        ],
        [
          cell("Gross pay still owed for those hours ($)"),
          num(
            5341,
            "Each rejected record is priced at that employee's own rate: 71.25 × $19.20 = $1,368.00, 64.50 × $18.00 = $1,161.00, 78.00 × $21.50 = $1,677.00, and 56.75 × $20.00 = $1,135.00. Together they come to $5,341.00.",
            decimals(2),
          ),
        ],
        [
          cell("Gross pay calculated twice ($)"),
          num(
            998.2,
            "Employee 3316's record was sent again after the connection failed, and both copies loaded. The register therefore includes one extra payment: 54.25 × $18.40 = $998.20.",
            decimals(2),
          ),
        ],
        [
          cell("Gross pay the register should have shown for pay period 21 ($)"),
          num(
            857485.55,
            "The register leaves out the four rejected records and counts one record twice, so the first amount is added and the second is taken out: $853,142.75 + $5,341.00 - $998.20 = $857,485.55. Fixing only the rejections would still overpay employee 3316.",
            decimals(2),
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00072",
    title: "Business impact analysis: tolerable downtime, recovery options, and a recovery test",
    blueprint: "I-A-3",
    skill: "Application",
    reference: "/textbooks/isc/information-systems/availability",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "standard",
        "Recovery Planning Standard",
        p("**Brindlecombe Garden Supply Co.**\n**Recovery planning standard (excerpt)**\nApproved by the board's risk committee on July 14, Year 2."),
        ol(
          "**Maximum tolerable downtime (MTD).** The MTD is the number of hours at which the total loss from an outage reaches $200,000. If a deadline set by law would be missed sooner, the MTD is the number of hours until that deadline.",
          "**Recovery time objective (RTO).** The RTO is half of the MTD, so that staff have time to clear the backlog.",
          "**Recovery point objective (RPO).** The process owner sets the RPO from how much lost work staff could enter again.",
          "**Recovery option.** Each system uses the option with the lowest annual cost that meets both its RTO and its RPO.",
          "**Recovery tests.** Recovery time runs from the start of the outage until the process owner confirms that the system is ready to use. Data loss runs from the point to which data was recovered until the start of the outage.",
        ),
      ),
      exhibit(
        "impact",
        "Impact Estimates",
        p("**Brindlecombe Garden Supply Co.**\n**Business impact analysis: estimates from process owners, August, Year 2**"),
        table(
          ["Process and owner", "Loss while the process is down", "RPO"],
          [
            [
              "**Customer orders** (customer service manager)",
              "$8,000 an hour for the first 10 hours, then $15,000 an hour as customers buy elsewhere. Orders arrive online around the clock, and staff have no other record of them.",
              "15 minutes",
            ],
            [
              "**Shipping** (distribution manager)",
              "$1,000 an hour for the first 24 hours, then $4,000 an hour. In addition, live plants worth $80,000 die once an outage lasts 24 hours.",
              "4 hours",
            ],
            [
              "**Payroll** (payroll manager)",
              "$400 an hour in overtime. State law sets the payday, and an outage of more than 72 hours in a pay week would miss it.",
              "24 hours",
            ],
            [
              "**Supplier payments** (accounts payable manager)",
              "$200 an hour in lost discounts and late fees for the first 240 hours, then $1,900 an hour as suppliers stop deliveries.",
              "24 hours",
            ],
          ],
          { widths: [230, null, 110] },
        ),
      ),
      exhibit(
        "options",
        "Recovery Options",
        p("**Quotes received September 4, Year 2**\nEach system can use its own option. Prices are for each system."),
        table(
          ["Option", "System usable within", "Data lost, at most", "Annual cost ($)"],
          [
            ["Hot site with continuous replication", "2 hours", "5 minutes", "96,000"],
            ["Cloud recovery with hourly copies", "8 hours", "1 hour", "41,000"],
            ["Warm site with backups every 12 hours", "24 hours", "12 hours", "23,000"],
            ["Cold site with nightly backups", "144 hours", "24 hours", "9,000"],
          ],
          { widths: [330, 170, 160, null], align: ["left", "left", "left", "right"] },
        ),
      ),
      exhibit(
        "test",
        "Recovery Test Log",
        p("**Brindlecombe Garden Supply Co.**\n**Test of the recovery arrangements in place today, September 19 to 21, Year 2**\nThe new options have not been bought. The test began with a simulated loss of the data center at 6:00 a.m. on Saturday."),
        table(
          ["Time", "Event"],
          [
            ["Sat. 6:00 a.m.", "Outage begins. All four systems are down."],
            ["Sat. 9:10 a.m.", "Customer order system running at the recovery site, with orders recovered to 5:50 a.m. on Saturday."],
            ["Sat. 11:30 a.m.", "Customer service manager finds that card payments fail on test orders."],
            ["Sat. 2:45 p.m.", "Card payments fixed. Customer service manager confirms the system is ready to use."],
            ["Sun. 1:20 a.m.", "Shipping system restored from the backup taken at 10:00 p.m. on Friday."],
            ["Sun. 4:00 a.m.", "Distribution manager confirms the shipping system is ready to use."],
            ["Sun. 12:30 p.m.", "Payroll system restored from the backup taken at midnight, six hours before the outage. Payroll manager finds that the tax tables are missing."],
            ["Sun. 8:40 p.m.", "Tax tables loaded. Payroll manager confirms the system is ready to use."],
            ["Mon. 8:00 a.m.", "Test ends. The supplier payments system could not be started, because its license key for the recovery site had expired."],
          ],
          { widths: [150, null] },
        ),
      ),
    ],
    body: [
      p(
        "Brindlecombe Garden Supply Co., a privately held company, sells plants and garden supplies online. You are a senior associate at the firm Brindlecombe engaged to help it update its business impact analysis and recovery arrangements under the recovery planning standard its board approved in July.",
      ),
      p("**Part 1.** Using the Recovery Planning Standard and the Impact Estimates, enter the MTD of each process in column B. Enter whole hours."),
      grid("mtd", [590, 225], [
        [head("Process"), head("MTD (hours)")],
        [
          cell("Customer orders"),
          num(
            18,
            "The loss rate rises after the tenth hour, so take the two stretches in turn. The first 10 hours cost 10 × $8,000 = $80,000. The remaining $120,000 of tolerance lasts $120,000 ÷ $15,000 = 8 more hours, for 18 hours in all.",
          ),
        ],
        [
          cell("Shipping"),
          num(
            48,
            "By hour 24 the loss is 24 × $1,000 = $24,000 plus the $80,000 of live plants, or $104,000. The remaining $96,000 lasts $96,000 ÷ $4,000 = 24 more hours, so the MTD is 48 hours. Leaving out the plants gives 68 hours.",
          ),
        ],
        [
          cell("Payroll"),
          num(
            72,
            "Payroll's dollar loss is small and would take $200,000 ÷ $400 = 500 hours to reach the limit. The payday set by law would be missed after 72 hours, though, and the standard uses a legal deadline when it comes sooner.",
          ),
        ],
        [
          cell("Supplier payments"),
          num(
            320,
            "The first 240 hours cost 240 × $200 = $48,000. The remaining $152,000 lasts $152,000 ÷ $1,900 = 80 more hours once suppliers stop deliveries. The MTD is 240 + 80 = 320 hours, the longest of the four.",
          ),
        ],
      ]),
      p("**Part 2.** For each process in column A, select in column B the recovery option that the standard calls for. " + ANY_TIMES),
      grid("option", [370, 445], [
        [head("Process"), head("Recovery option")],
        [
          cell("Customer orders"),
          recovery(
            "Hot site with continuous replication",
            "The RTO is 18 ÷ 2 = 9 hours and the RPO is 15 minutes. Cloud recovery would be back in 8 hours, but it could lose an hour of orders that staff cannot enter again. Only the hot site, which loses 5 minutes at most, meets both objectives.",
          ),
        ],
        [
          cell("Shipping"),
          recovery(
            "Cloud recovery with hourly copies",
            "The RTO is 48 ÷ 2 = 24 hours and the RPO is 4 hours. The warm site is usable within 24 hours, but its backups could lose 12 hours of data. Cloud recovery meets both objectives and costs less than the hot site.",
          ),
        ],
        [
          cell("Payroll"),
          recovery(
            "Warm site with backups every 12 hours",
            "The RTO is 72 ÷ 2 = 36 hours and the RPO is 24 hours. The warm site is usable within 24 hours and loses 12 hours of data at most, so it meets both. The cold site costs less, but it takes 144 hours.",
          ),
        ],
        [
          cell("Supplier payments"),
          recovery(
            "Cold site with nightly backups",
            "The RTO is 320 ÷ 2 = 160 hours and the RPO is 24 hours. The cold site is usable within 144 hours and loses 24 hours of data at most, so the cheapest option meets both objectives. Anything faster would cost more than the process needs.",
          ),
        ],
      ]),
      p(
        "**Part 3.** For each process in column A, compare the results in the Recovery Test Log with the RTO and RPO under the new standard. Select in column B what the test showed. " +
          ANY_TIMES,
      ),
      grid("result", [370, 445], [
        [head("Process"), head("Test result")],
        [
          cell("Customer orders"),
          testResult(
            "Met both the RTO and the RPO",
            "Recovery ended when the customer service manager confirmed the system, at 2:45 p.m., 8 hours 45 minutes after the outage began. That is within the 9-hour RTO. Orders were recovered to 5:50 a.m., so 10 minutes were lost against an RPO of 15.",
          ),
        ],
        [
          cell("Shipping"),
          testResult(
            "Missed the RPO only",
            "The distribution manager confirmed the system at 4:00 a.m. on Sunday, 22 hours into the outage and within the 24-hour RTO. The data came from a backup taken at 10:00 p.m. on Friday, 8 hours before the outage, which is twice the 4-hour RPO.",
          ),
        ],
        [
          cell("Payroll"),
          testResult(
            "Missed the RTO only",
            "The payroll manager could not confirm the system until the tax tables were loaded, at 8:40 p.m. on Sunday, 38 hours 40 minutes after the outage began. The RTO is 36 hours. Only 6 hours of data were lost, well within the 24-hour RPO.",
          ),
        ],
        [
          cell("Supplier payments"),
          testResult(
            "Not shown: the recovery was not completed",
            "The system never started, so the test gives no recovery time and no data loss to compare. It did not miss the RTO either, because the test ended after 50 hours and the RTO is 160. The license key must be renewed and the system tested again.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00073",
    title: "System conversion: methods, converted data, and go-live criteria",
    blueprint: "I-A-4",
    skill: "Application",
    reference: "/textbooks/isc/information-systems/change-management",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "modules",
        "Module Owner Interviews",
        p("**Osterhaut Coatings, Inc.: ERP replacement project**\n**Notes from interviews with module owners, May, Year 2**"),
        ol(
          "**General ledger (controller).** The controller will not rely on the new ledger until two month-end closes have produced the same balances in both ledgers. The old ledger can stay in use for as long as needed. Accounting has hired two temporary accountants to enter transactions twice.",
          "**Store registers (vice president of stores).** All 26 paint stores use the register module in the same way, and a fault would stop sales. The vice president wants one store to trade on the new registers for a full month before the other 25 change.",
          "**Plant operations (plant operations director).** Purchasing, inventory, batch production, and quality testing can each run on the new system without the others. The director wants all four plants to take on one function at a time, about two months apart, so that staff learn one before the next arrives.",
          "**Expense reports (travel manager).** Employees file about 90 expense reports a month. The old system's license ends on the go-live date and cannot be renewed. A week of trouble would do little harm, because employees could hold their receipts.",
        ),
      ),
      exhibit(
        "conversion",
        "Data Conversion Report",
        p("**Osterhaut Coatings, Inc.: ERP replacement project**\n**Data conversion totals, December 7, Year 2**\nThe business owners approved every record removed in cleansing. Rejected records had not been loaded when the report was run."),
        table(
          ["File and measure", "Old system", "Removed in cleansing", "Rejected", "New system"],
          [
            ["**Open receivables**", "", "", "", ""],
            ["Records", "4,862", "39", "14", "4,809"],
            ["Balance ($)", "3,418,650", "5,900", "21,340", "3,391,410"],
            ["Hash total of customer numbers", "24,306,118", "195,044", "70,262", "24,041,532"],
            ["**Open payables**", "", "", "", ""],
            ["Records", "2,145", "0", "9", "2,136"],
            ["Balance ($)", "1,906,220", "0", "12,480", "1,891,040"],
            ["Hash total of vendor numbers", "4,504,500", "0", "18,915", "4,485,585"],
            ["**Inventory**", "", "", "", ""],
            ["Records", "7,410", "265", "0", "7,151"],
            ["Balance ($)", "5,283,900", "0", "0", "5,291,160"],
            ["Hash total of item numbers", "148,214,730", "5,300,265", "0", "143,034,606"],
          ],
          { widths: [230, 130, 130, 110, null], align: ["left", "right", "right", "right", "right"] },
        ),
      ),
      exhibit(
        "golive",
        "Go-Live Status Report",
        p("**Osterhaut Coatings, Inc.: ERP replacement project**\n**Status against the go-live criteria, December 18, Year 2**\nThe steering committee set the criteria on June 1, Year 2. Go-live is planned for January 4, Year 3."),
        table(
          ["Criterion", "Status"],
          [
            [
              "**A. Acceptance.** The business owner of each module signs that the module met its acceptance criteria.",
              "Signed for the ledger by the controller, for registers by the vice president of stores, and for plant operations by its director. The IT project manager signed for expense reports, because the travel manager was on leave.",
            ],
            [
              "**B. Cutover time.** The latest trial conversion finishes within the 30-hour cutover window.",
              "The trial on October 17 took 34 hours. After changes to the load programs, the trial on November 21 took 27 hours.",
            ],
            [
              "**C. Training.** At least 90% of the new system's 372 users finish training.",
              "331 users have finished training.",
            ],
            [
              "**D. Return to the old system.** The steps for going back are tested successfully no more than 30 days before go-live.",
              "Tested successfully on November 24.",
            ],
          ],
          { widths: [380, null] },
        ),
      ),
    ],
    body: [
      p(
        "Osterhaut Coatings, Inc., a privately held company, makes paint at four plants and sells it through 26 stores of its own. It is replacing its old accounting and operations system. You are an IT auditor in Osterhaut's internal audit department, advising the project's steering committee.",
      ),
      p(
        "**Part 1.** For each module in column A, select in column B the conversion method that fits what the module's owner described. " + ANY_TIMES,
      ),
      grid("method", [590, 225], [
        [head("Module"), head("Conversion method")],
        [
          cell("General ledger"),
          method(
            "Parallel",
            "The controller wants both ledgers to run side by side until two closes agree, which is a parallel conversion. It is the costliest method because work is entered twice, but the old ledger remains as a fallback if the new one is wrong.",
          ),
        ],
        [
          cell("Store registers"),
          method(
            "Pilot",
            "One store goes live first, and the other 25 follow once it has traded for a month. Trying the whole module at one location is a pilot. A phased conversion would divide the work by function, but every store uses the registers in the same way.",
          ),
        ],
        [
          cell("Plant operations"),
          method(
            "Phased",
            "The four functions go live one after another, each at all four plants at once. Bringing in a system in stages, such as one function at a time, is a phased conversion. A pilot would instead put all the functions into one plant first.",
          ),
        ],
        [
          cell("Expense reports"),
          method(
            "Direct",
            "The old system cannot run past go-live, so there is nothing to run in parallel and no reason to go in stages. A direct cutover is the riskiest method, but failure here would only delay about 90 reports a month.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each file in column A, use the Data Conversion Report to work out what the new system should show after the records removed and rejected. In column B, enter the new system's balance minus that expected balance. In column C, select what the totals show. An option may be selected once, more than once, or not at all.",
      ),
      ul(
        "Enter whole numbers.",
        "Enter a balance that is lower than expected as a negative number, using a leading minus sign.",
        "If there is no difference, enter a zero.",
      ),
      grid("data", [170, 210, 435], [
        [head("File"), head("Unexplained difference ($)"), head("What the totals show")],
        [
          cell("Open receivables"),
          num(
            0,
            "Records approved for removal and records waiting to be loaded again both explain part of the drop. The new system should show $3,418,650 - $5,900 - $21,340 = $3,391,410, and it does.",
          ),
          totalsShow(
            "Identifying numbers were changed on records that did convert",
            "Records and dollars both agree with what is expected, but the hash total does not. It should be 24,306,118 - 195,044 - 70,262 = 24,040,812, and the new system shows 24,041,532. Some invoices now carry the wrong customer number.",
          ),
        ],
        [
          cell("Open payables"),
          num(
            -2700,
            "Only the rejected records explain a drop, because none were removed. The new system should show $1,906,220 - $12,480 = $1,893,740. It shows $1,891,040, which is $2,700 too low.",
          ),
          totalsShow(
            "Amounts were changed on records that did convert",
            "All the expected records are there: 2,145 - 9 = 2,136. The vendor numbers agree too: 4,504,500 - 18,915 = 4,485,585. When only the dollars differ, amounts were altered on the way into the new system.",
          ),
        ],
        [
          cell("Inventory"),
          num(
            7260,
            "The 265 items removed had no balance, and none were rejected, so the balance should still be $5,283,900. The new system shows $5,291,160, which is $7,260 too high.",
          ),
          totalsShow(
            "Records were added or loaded twice",
            "The new system should hold 7,410 - 265 = 7,145 items, but it holds 7,151, or 6 too many. The balance and the hash total are too high as well, which is what extra records would cause.",
          ),
        ],
      ]),
      p(
        "**Part 3.** For each go-live criterion in column A, select in column B its result as of December 18, Year 2. " + ANY_TIMES,
      ),
      grid("criteria", [290, 525], [
        [head("Criterion"), head("Result")],
        [
          cell("A. Acceptance"),
          criterion(
            "Not met: an approval is missing or came from the wrong person",
            "The travel manager owns expense reports, and only the owner can say that the module does what the business needs. The IT project manager's signature has IT accepting IT's own work, so the criterion is not met until the travel manager signs.",
          ),
        ],
        [
          cell("B. Cutover time"),
          criterion(
            "Met",
            "The criterion looks at the latest trial, and the November 21 trial took 27 hours against a 30-hour window. The October trial was too slow, but it led to the changes that the November trial then proved.",
          ),
        ],
        [
          cell("C. Training"),
          criterion(
            "Not met: the result is outside the limit",
            "Training has reached 331 ÷ 372 = 89.0% of users, just under the 90% the criterion requires. Four more users would bring it to 335, or 90.1%.",
          ),
        ],
        [
          cell("D. Return to the old system"),
          criterion(
            "Not met: done, but not within the time allowed",
            "The test succeeded, but November 24 is 41 days before go-live on January 4, and the criterion allows no more than 30. The steps need to be tested again, or they may no longer match the system that goes live.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00074",
    title: "SQL: repairing queries that repeat, drop, or misread rows",
    blueprint: "I-B",
    skill: "Application",
    reference: "/textbooks/isc/data-management/sql-joins-and-query-review",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "tables",
        "Expense Database Extract",
        p("**Haverstraw Instruments, Inc.**\n**Expense database: extract of all rows**\nRun January 11, Year 3. The tables hold no other rows."),
        p("**Employees**"),
        table(
          ["EmpID", "EmpName", "Dept", "ManagerID"],
          [
            ["201", "Lisbet Trevanion", "Field Service", "290"],
            ["202", "Benoit Ilori", "Field Service", "290"],
            ["203", "Priya Valderrama", "Sales", "291"],
            ["204", "Tomas Reyl", "Sales", "291"],
            ["205", "Hana Soltis", "Field Service", "290"],
            ["206", "Lena Colquitt", "Sales", "291"],
          ],
        ),
        p("**ExpenseReports**"),
        table(
          ["ReportID", "EmpID", "PostedAt", "ReportTotal", "ApprovedBy"],
          [
            ["4001", "201", "Y1-12-30 09:15", "410", "290"],
            ["4002", "202", "Y2-02-11 10:40", "640", "290"],
            ["4003", "203", "Y2-04-22 14:05", "880", "291"],
            ["4004", "201", "Y2-06-09 08:30", "1250", "290"],
            ["4005", "204", "Y2-08-17 16:45", "560", "NULL"],
            ["4006", "202", "Y2-10-05 11:20", "640", "291"],
            ["4007", "203", "Y2-11-18 13:10", "1120", "291"],
            ["4008", "201", "Y2-12-14 09:50", "390", "NULL"],
            ["4009", "204", "Y2-12-31 16:20", "1475", "204"],
            ["4010", "205", "Y3-01-04 10:05", "720", "290"],
          ],
          { align: ["left", "left", "left", "right", "left"] },
        ),
        p("**ReportLines**"),
        table(
          ["LineID", "ReportID", "Category", "Amount"],
          [
            ["1", "4001", "Lodging", "290"],
            ["2", "4001", "Meals", "120"],
            ["3", "4002", "Lodging", "430"],
            ["4", "4002", "Meals", "210"],
            ["5", "4003", "Airfare", "620"],
            ["6", "4003", "Meals", "260"],
            ["7", "4004", "Airfare", "540"],
            ["8", "4004", "Lodging", "430"],
            ["9", "4004", "Meals", "280"],
            ["10", "4005", "Mileage", "395"],
            ["11", "4005", "Meals", "165"],
            ["12", "4006", "Lodging", "640"],
            ["13", "4007", "Airfare", "700"],
            ["14", "4007", "Meals", "420"],
            ["15", "4008", "Meals", "130"],
            ["16", "4008", "Supplies", "260"],
            ["17", "4009", "Airfare", "910"],
            ["18", "4009", "Meals", "565"],
            ["19", "4010", "Lodging", "500"],
            ["20", "4010", "Meals", "220"],
          ],
          { align: ["left", "left", "left", "right"] },
        ),
        p("NULL marks a value that is missing. It is not zero and not blank text."),
      ),
      exhibit(
        "dictionary",
        "Data Dictionary Excerpt",
        p("**Haverstraw Instruments, Inc.**\n**Expense database: data dictionary (excerpt)**"),
        table(
          ["Field", "Definition"],
          [
            ["Employees.ManagerID", "The employee's own manager. Every employee has one. Managers are kept in another table and file their expenses elsewhere."],
            ["ExpenseReports.EmpID", "The employee who filed the report. It must be in Employees."],
            [
              "ExpenseReports.PostedAt",
              "The date and time the report was posted. The first two characters are the year: Y1, Y2, or Y3. Y2-12-31 16:20 is 4:20 p.m. on December 31, Year 2. In a query, a date with no time means midnight at the start of that day.",
            ],
            ["ExpenseReports.ReportTotal", "The total of the report's lines, in whole dollars. We agreed the total of every report to its lines."],
            ["ExpenseReports.ApprovedBy", "The ID of the person who approved the report. NULL if no one has approved it."],
          ],
          { widths: [250, null] },
        ),
      ),
      exhibit(
        "queries",
        "Analyst's Draft Queries",
        p("**Haverstraw Instruments, Inc.**\n**Internal audit: draft queries for the expense audit**"),
        p(
          "**Query 1.** Wanted: the total of all Year 2 expense reports filed by the Field Service department.\nSELECT SUM(r.ReportTotal)\nFROM ExpenseReports AS r\nINNER JOIN Employees AS e ON r.EmpID = e.EmpID\nINNER JOIN ReportLines AS l ON r.ReportID = l.ReportID\nWHERE e.Dept = 'Field Service'\nAND r.PostedAt >= 'Y2-01-01' AND r.PostedAt < 'Y3-01-01'",
        ),
        p(
          "**Query 2.** Wanted: the total of all reports posted in the last three months of Year 2.\nSELECT SUM(ReportTotal)\nFROM ExpenseReports\nWHERE PostedAt BETWEEN 'Y2-10-01' AND 'Y2-12-31'",
        ),
        p(
          "**Query 3.** Wanted: the number of reports, of any date, that were not approved by the employee's own manager.\nSELECT COUNT(\\*)\nFROM ExpenseReports AS r\nINNER JOIN Employees AS e ON r.EmpID = e.EmpID\nWHERE r.ApprovedBy <> e.ManagerID",
        ),
        p(
          "**Query 4.** Wanted: one row for each employee whose meals for Year 2 come to more than $500 in total.\nSELECT r.EmpID, SUM(l.Amount) AS Meals\nFROM ExpenseReports AS r\nINNER JOIN ReportLines AS l ON r.ReportID = l.ReportID\nWHERE l.Category = 'Meals' AND l.Amount > 500\nAND r.PostedAt >= 'Y2-01-01' AND r.PostedAt < 'Y3-01-01'\nGROUP BY r.EmpID",
        ),
        p(
          "**Query 5.** Wanted: one row for every employee, with the number of reports filed in Year 2, showing zero for anyone who filed none.\nSELECT e.EmpID, COUNT(r.ReportID) AS Reports\nFROM Employees AS e\nLEFT JOIN ExpenseReports AS r ON e.EmpID = r.EmpID\nWHERE r.PostedAt >= 'Y2-01-01' AND r.PostedAt < 'Y3-01-01'\nGROUP BY e.EmpID",
        ),
      ),
    ],
    body: [
      p(
        "Haverstraw Instruments, Inc. makes laboratory equipment and employs its own sales and field service staff. You are the senior on an internal audit of employee expenses for the year ended December 31, Year 2. An analyst drafted five queries. Each one runs without an error message, but none returns what was wanted.",
      ),
      p(
        "**Part 1.** Run each query in the Analyst's Draft Queries exhibit by hand against the Expense Database Extract. In column B, enter the result that the query gives as drafted. In column C, select the change that makes it return what was wanted. Enter whole numbers. An option may be selected once, more than once, or not at all.",
      ),
      grid("repair", [260, 165, 390], [
        [head("Query and result to enter"), head("Result as drafted"), head("Change")],
        [
          cell("Query 1: value returned"),
          num(
            6450,
            "The join to ReportLines repeats each report once for every line it has, so its total is added that many times: $640 × 2 + $1,250 × 3 + $640 × 1 + $390 × 2 = $6,450.",
          ),
          repair(
            "Replace SUM(r.ReportTotal) with SUM(l.Amount)",
            "Each line appears once in the joined rows, so adding the line amounts counts every dollar once. SUM(DISTINCT r.ReportTotal) looks tempting, but reports 4002 and 4006 are both for $640, and it would drop one of them.",
          ),
        ],
        [
          cell("Query 2: value returned"),
          num(
            2150,
            "BETWEEN ends at 'Y2-12-31', which means midnight at the start of December 31. Report 4009 was posted at 4:20 p.m. that day, so it is left out. The query adds only 4006, 4007, and 4008: $640 + $1,120 + $390 = $2,150.",
          ),
          repair(
            "Test for PostedAt >= 'Y2-10-01' AND PostedAt < 'Y3-01-01'",
            [
              "PostedAt holds a time as well as a date. Testing for anything before January 1 keeps every report posted on December 31, whatever the hour. Those last-day reports are the ones a cutoff test needs most.",
              breakdown(
                "PostedAt >= 'Y2-10-01' | from the first moment of October",
                "AND",
                "PostedAt < 'Y3-01-01' | to the last of December 31",
              ),
            ],
          ),
        ],
        [
          cell("Query 3: value returned"),
          num(
            2,
            "The query finds 4006, approved by the wrong manager, and 4009, which the employee approved. Reports 4005 and 4008 have a NULL in ApprovedBy. Comparing NULL with a manager's ID is unknown rather than true, so WHERE drops both.",
          ),
          repair(
            "Add OR r.ApprovedBy IS NULL to the WHERE clause",
            "A report that no one approved was not approved by the employee's manager, so it belongs in the count. Only IS NULL finds it. Writing = NULL is never true, so that version would still return 2.",
          ),
        ],
        [
          cell("Query 4: number of rows returned"),
          num(
            1,
            "WHERE tests each line before any adding is done, so only a single meals line above $500 survives. The one such line is line 18, $565 on report 4009, which gives one row for employee 204.",
          ),
          repair(
            "Take the $500 test out of WHERE and add HAVING SUM(l.Amount) > 500",
            [
              "The limit applies to each employee's total, and a total exists only after GROUP BY has formed the groups. HAVING tests groups, while WHERE tests single rows, so the $500 test belongs in HAVING.",
              breakdown(
                "WHERE l.Category = 'Meals' | tests each line",
                "GROUP BY r.EmpID | makes one group an employee",
                "HAVING SUM(l.Amount) > 500 | tests each total",
              ),
            ],
          ),
        ],
        [
          cell("Query 5: number of rows returned"),
          num(
            4,
            "The left join keeps all six employees, but WHERE then tests PostedAt. Employee 206 has no report, so the date is NULL, and employee 205's only report is from Year 3. Both rows fail the test, which leaves 201 to 204.",
          ),
          repair(
            "Move the PostedAt tests from WHERE into the ON clause of the join",
            [
              "In ON, the dates decide which reports match, and every employee stays in the result. In WHERE, they decide which rows survive, which undoes the left join. An inner join would drop the same two employees.",
              breakdown(
                "LEFT JOIN ExpenseReports AS r | keeps every employee",
                "",
                "ON e.EmpID = r.EmpID",
                "AND r.PostedAt >= 'Y2-01-01' AND r.PostedAt < 'Y3-01-01' | matches Year 2 reports only",
              ),
            ],
          ),
        ],
      ]),
      p("**Part 2.** Enter in column B the result that each query returns once it has been changed. Enter whole numbers."),
      grid("fixed", [590, 225], [
        [head("Changed query and result to enter"), head("Result")],
        [
          cell("Query 1: value returned"),
          num(
            2920,
            "Field Service filed four reports in Year 2: 4002, 4004, 4006, and 4008. Counted once each, they come to $640 + $1,250 + $640 + $390 = $2,920. Reports 4001 and 4010 fall in other years.",
          ),
        ],
        [
          cell("Query 2: value returned"),
          num(
            3625,
            "The changed date test brings in report 4009, posted on the afternoon of December 31: $2,150 + $1,475 = $3,625. Report 4010 is still left out, because it was posted in Year 3.",
          ),
        ],
        [
          cell("Query 3: value returned"),
          num(
            4,
            "The two reports with an approver who was not the employee's manager, 4006 and 4009, are joined by the two that no one approved, 4005 and 4008. That makes 4.",
          ),
        ],
        [
          cell("Query 4: number of rows returned"),
          num(
            2,
            "Year 2 meals by employee are $410 for 201 ($280 + $130), $210 for 202, $680 for 203 ($260 + $420), and $730 for 204 ($165 + $565). Two employees, 203 and 204, are over $500.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00075",
    title: "Threat model and risk register for a customer portal",
    blueprint: "II-B-1",
    skill: "Application",
    reference: "/textbooks/isc/security/threats-and-attacks",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "flow",
        "Design Review Notes",
        p("**Selwick Power & Water Co.: customer portal project**\n**Design review notes, October 14, Year 2**\nThe portal and bill storage run in the cloud. The billing system runs on servers in Selwick's own data center."),
        ol(
          "**Sign-in page (cloud).** Customers sign in with an email address and a password, and nothing else. Lists of email and password pairs stolen from other sites are sold online, and many people reuse their passwords.",
          "**Payment messages (cloud to data center).** After a customer pays, the portal sends the billing system a message with the account number and the amount paid. Nothing in the message shows whether it was altered on the way, and the billing system posts whatever amount arrives.",
          "**Bill storage (cloud).** Each bill is a PDF with the customer's name, address, and usage. Anyone who has a bill's web address can open it without signing in, and the addresses run in account number order.",
          "**Refund accounts (data center).** When a customer calls, a service representative changes the bank account that refunds go to. All 30 representatives use one shared ID, so the log cannot show which of them made a change. A representative who sent a refund to the wrong account could simply say it was someone else.",
          "**Administration page (cloud).** Contractors who test the portal have read-only accounts. The portal leaves the administration page off their menu but does not check their rights when the page opens. A contractor who typed its address could create accounts and change rates.",
        ),
        p("**Types of threat.** The team sorts threats with STRIDE, a method named for the first letters of six types."),
        table(
          ["Type", "What it means"],
          [
            ["Spoofing", "Someone pretends to be another person or system."],
            ["Tampering", "Someone changes data or code without permission."],
            ["Repudiation", "Someone can deny an action, because nothing proves who did it."],
            ["Information disclosure", "Someone sees data that they have no right to see."],
            ["Denial of service", "Someone makes the system slow or unavailable to its users."],
            ["Elevation of privilege", "Someone gains rights that were never granted to them."],
          ],
          { widths: [200, null] },
        ),
      ),
      exhibit(
        "scale",
        "Risk Rating Scale",
        p("**Selwick Power & Water Co.**\n**IT risk rating scale (excerpt)**\nRisk rating = likelihood score × impact score. Approved by the board, Year 2."),
        table(
          ["Score", "Likelihood: how often the event is expected", "Impact: loss from one event"],
          [
            ["1", "Less than once in 10 years", "Less than $10,000"],
            ["2", "Once every 5 to 10 years", "$10,000 to $99,999"],
            ["3", "Less than once a year, but more than once in 5 years", "$100,000 to $499,999"],
            ["4", "1 to 11 times a year", "$500,000 to $1,999,999"],
            ["5", "12 or more times a year", "$2,000,000 or more"],
          ],
          { widths: [70, 390, null] },
        ),
        ul(
          "An event that exposes the personal data of 1,000 or more customers has an impact score of at least 4, whatever the dollar loss.",
          "The **inherent** rating assumes that there are no controls.",
          "The **residual** rating counts only controls that are in place and tested on the rating date.",
        ),
        table(
          ["Residual rating", "What Selwick does"],
          [
            ["1 to 5", "The risk is within the board's appetite. It is left as it is."],
            ["6 to 14", "The portal may launch, but more controls must be added by a set date to bring the rating down."],
            ["15 to 25", "The part of the portal that creates the risk is left out of the launch."],
          ],
          { widths: [150, null] },
        ),
      ),
      exhibit(
        "worksheet",
        "Risk Register Worksheet",
        p("**Selwick Power & Water Co.: customer portal project**\n**Estimates for the risk register, rating date December 1, Year 2**"),
        table(
          ["Risk", "With no controls", "Controls"],
          [
            [
              "**R-1.** Altered payment messages",
              "Twice a year, at $620,000 each time",
              "Daily comparison of portal payments with bank deposits: in place and tested. It does not make the event rarer, but it limits the loss to $60,000.\nDigital signature on each message: due in March, Year 3. It would cut the event to once every 8 years.",
            ],
            [
              "**R-2.** Bills opened by strangers",
              "Once every 3 years, at $150,000 each time. The bills of 90,000 customers would be exposed.",
              "Sign-in required to open a bill, with a web address that expires in 10 minutes: in place and tested. The event would be expected once in 20 years, with the same exposure.",
            ],
            [
              "**R-3.** Contractor uses the administration page",
              "Once every 3 years, at $2,400,000 each time",
              "Check of the user's rights each time the page opens: being built, due in May, Year 3. It would cut the event to less than once in 10 years.",
            ],
          ],
          { widths: [180, 230, null] },
        ),
        p("The portal is planned to launch on January 15, Year 3."),
      ),
    ],
    body: [
      p(
        "Selwick Power & Water Co., an investor-owned utility, is about to launch an online portal where customers can view bills, pay them, and see their usage. You are a senior associate at the firm Selwick engaged to help its project team complete a threat model and a risk register before launch.",
      ),
      p(
        "**Part 1.** The team sorts threats with STRIDE, which the Design Review Notes explain. For the weakness that the notes describe in each part of the portal, select in column B the type of threat it most directly creates. " +
          ANY_TIMES,
      ),
      grid("stride", [470, 345], [
        [head("Part of the portal"), head("Type of threat")],
        [
          cell("1. Sign-in page"),
          stride(
            "Spoofing",
            "A person holding a stolen password could sign in as the customer, and the page has no way to tell the difference. Pretending to be another user is spoofing. It defeats authentication, which is why a second factor would help.",
          ),
        ],
        [
          cell("2. Payment messages"),
          stride(
            "Tampering",
            "Someone could change the amount in a message on its way to the billing system, and the system would post it. Changing data without authorization is tampering, which defeats integrity. The notes do not say that anyone could read secrets from the message.",
          ),
        ],
        [
          cell("3. Bill storage"),
          stride(
            "Information disclosure",
            "Strangers could open customers' bills and read their names, addresses, and usage. Nothing is changed and no one's identity is used, so the harm is to confidentiality. That is information disclosure.",
          ),
        ],
        [
          cell("4. Refund accounts"),
          stride(
            "Repudiation",
            "With one shared ID, a representative can deny making a change and the log cannot prove otherwise. That is repudiation. Individual IDs would tie each change to the person who made it.",
          ),
        ],
        [
          cell("5. Administration page"),
          stride(
            "Elevation of privilege",
            "The contractors sign in as themselves, so no one is being impersonated. The trouble is that a read-only user can gain an administrator's rights. Gaining rights that were never granted is elevation of privilege.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each risk in the Risk Register Worksheet, enter the inherent rating in column B and the residual rating as of December 1, Year 2, in column C. In column D, select the response that the Risk Rating Scale calls for. Enter whole numbers. An option may be selected once, more than once, or not at all.",
      ),
      grid("register", [320, 150, 150, 195], [
        [head("Risk"), head("Inherent rating"), head("Residual rating"), head("Response")],
        [
          cell("R-1. Altered payment messages"),
          num(
            16,
            "Twice a year is a likelihood of 4, and a loss of $620,000 is an impact of 4. With no controls, the rating is 4 × 4 = 16.",
          ),
          num(
            8,
            "Only the daily comparison is in place. It cuts the loss to $60,000, an impact of 2, but the event is still expected twice a year: 4 × 2 = 8. The digital signature is not due until March, so it cannot be counted yet.",
          ),
          riskResponse(
            "Reduce",
            "A rating of 8 is above the board's appetite, so the scale lets the portal launch only if more controls follow by a set date. Acting to lower a risk's likelihood or impact is to reduce it, and the digital signature would do that.",
          ),
        ],
        [
          cell("R-2. Bills opened by strangers"),
          num(
            12,
            "Once every 3 years is a likelihood of 3. The $150,000 loss alone would score 3, but the event exposes 90,000 customers' personal data, so the impact is at least 4. The rating is 3 × 4 = 12.",
          ),
          num(
            4,
            "The sign-in requirement is in place and tested, and it cuts the event to once in 20 years, a likelihood of 1. If it did happen, it would still expose the same customers, so the impact stays at 4: 1 × 4 = 4.",
          ),
          riskResponse(
            "Accept",
            "A rating of 4 is within the board's appetite, and the scale says to leave such a risk as it is. Taking no further action on a risk is to accept it.",
          ),
        ],
        [
          cell("R-3. Contractor uses the administration page"),
          num(
            15,
            "Once every 3 years is a likelihood of 3, and a loss of $2,400,000 is an impact of 5. The rating is 3 × 5 = 15.",
          ),
          num(
            15,
            "The check of users' rights is still being built, and it is the only control planned. With nothing in place on December 1, the residual rating is the same as the inherent one: 3 × 5 = 15.",
          ),
          riskResponse(
            "Avoid",
            "At 15 or more, the scale leaves the part that creates the risk out of the launch. Not starting an activity because of its risk is to avoid the risk. The page can be added once the check works.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00076",
    title: "Reviewing remote access and administrator logs against the access policy",
    blueprint: "II-B-2",
    skill: "Application",
    reference: "/textbooks/isc/security/mitigation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "policy",
        "Access Policy",
        p("**Cresswold Title Company**\n**Access policy (excerpt)**\nApproved by the chief information security officer (CISO). Effective January 1, Year 2."),
        ol(
          "**Multi-factor authentication (MFA).** Every VPN sign-in uses MFA. The CISO may approve an exception in writing for a named person, with an end date.",
          "**Location.** A VPN sign-in from outside the United States needs the CISO's approval before the trip begins, for a named person and dates.",
          "**Lockout.** An account locks after 5 failed sign-ins within 15 minutes. It stays locked until the service desk has confirmed who the user is.",
          "**Vendors.** A vendor's account may be used only during the hours approved on the vendor's change ticket.",
          "**Administrator accounts.** These shared accounts are kept in the password vault. An administrator checks an account out under his or her own name, for an approved ticket, and returns it within 4 hours. The password is changed after each use.",
          "**Departures.** A person's access ends by midnight on the person's last day of work.",
        ),
      ),
      exhibit(
        "approvals",
        "Approvals and Tickets",
        p("**Cresswold Title Company**\n**Records in force or requested, October 1 to 9, Year 2**"),
        table(
          ["Record", "Details"],
          [
            ["MFA exception", "T. Pellerin, while a lost phone is replaced. Approved by the CISO on August 28. Ends September 30."],
            ["Travel approval", "D. Sorenby, Portugal, October 5 to 16. Approved by the CISO on October 1."],
            ["Travel approval", "S. Okereke, Canada, October 8 to 9. Requested on October 8. Approved by the CISO on October 9."],
            ["Ticket CHG-2204", "Payment database patch by J. Umarov. Approved for October 5."],
            ["Ticket CHG-2211", "File server storage by K. Laskaris. Approved for October 7."],
            ["Ticket CHG-2215", "Escrow software update by Bryndale Systems, a vendor. Approved for October 7 at 10:00 p.m. to October 8 at 2:00 a.m."],
            ["HR departure notice", "L. Gunnarsson, last day of work October 2. HR emailed the service desk on October 9 at 4:00 p.m."],
          ],
          { widths: [180, null] },
        ),
      ),
      exhibit(
        "logs",
        "Log Extracts",
        p("**Cresswold Title Company**\n**Extracts for Monday, October 5, to Friday, October 9, Year 2**\nAll clocks follow one time source. Times are Eastern."),
        p("**VPN log**"),
        table(
          ["Ref.", "Date and time", "User", "Country", "MFA", "Result"],
          [
            ["V-1", "Oct. 5, 8:02 a.m.", "D. Sorenby", "Portugal", "Yes", "Signed in"],
            ["V-2", "Oct. 6, 11:47 p.m.", "Bryndale Systems", "United States", "Yes", "Signed in for 83 minutes"],
            ["V-3", "Oct. 7, 6:10 to 6:17 a.m.", "M. Novotny", "United States", "Yes", "7 failed sign-ins, then signed in"],
            ["V-4", "Oct. 8, 9:30 a.m.", "S. Okereke", "Canada", "Yes", "Signed in"],
            ["V-5", "Oct. 8, 9:31 p.m.", "T. Pellerin", "United States", "No", "Signed in"],
            ["V-6", "Oct. 9, 7:50 a.m.", "L. Gunnarsson", "United States", "Yes", "Signed in"],
          ],
          { widths: [55, 185, 125, 115, 60, null] },
        ),
        p("**Password vault log**"),
        table(
          ["Account", "Checked out by", "Ticket", "Checked out", "Returned"],
          [
            ["dbadmin1", "J. Umarov", "CHG-2204", "Oct. 5, 1:05 p.m.", "Oct. 5, 3:40 p.m."],
            ["svradmin2", "K. Laskaris", "CHG-2211", "Oct. 7, 9:10 a.m.", "Oct. 7, 12:25 p.m."],
          ],
        ),
        p("**Server sign-in log, administrator accounts**"),
        table(
          ["Ref.", "Account", "Server", "Signed in", "Signed out"],
          [
            ["S-1", "dbadmin1", "Payment database", "Oct. 5, 1:12 p.m.", "Oct. 5, 3:31 p.m."],
            ["S-2", "svradmin2", "File server", "Oct. 7, 9:15 a.m.", "Oct. 7, 12:20 p.m."],
            ["S-3", "dbadmin1", "Escrow database", "Oct. 8, 2:20 p.m.", "Oct. 8, 2:41 p.m."],
          ],
        ),
      ),
      exhibit(
        "settings",
        "System Settings Report",
        p("**Cresswold Title Company**\n**Settings as of October 9, Year 2**"),
        table(
          ["Setting", "Value"],
          [
            ["Directory: lockout", "10 failed sign-ins within 15 minutes"],
            ["VPN: MFA", "On for everyone except members of the bypass group. A member stays in the group until someone removes the name. Current member: T. Pellerin."],
            ["VPN: countries", "Sign-ins accepted from every country"],
            ["VPN: vendor accounts", "On at all hours"],
            ["Directory: departures", "The service desk disables an account by hand after HR's email"],
            ["Vault: password change when an account is returned", "svradmin1 and svradmin2: on. dbadmin1: off since June 12."],
            ["VPN: idle sessions", "Closed after 30 minutes"],
          ],
          { widths: [270, null] },
        ),
      ),
    ],
    body: [
      p(
        "Cresswold Title Company closes real estate sales and holds buyers' deposits in escrow. You are an IT auditor in its internal audit department, testing a week of access logs against the company's access policy.",
      ),
      p(
        "**Part 1.** For each log entry in column A, select in column B your finding under the Access Policy. No entry shows more than one violation. " + ANY_TIMES,
      ),
      grid("findings", [340, 475], [
        [head("Log entry"), head("Finding")],
        [
          cell("V-1. D. Sorenby, October 5"),
          logFinding(
            "Allowed by the policy",
            "The CISO approved Sorenby's trip to Portugal on October 1, before it began, and October 5 is within the approved dates. The sign-in used MFA. A foreign sign-in looks unusual, but this one met every requirement.",
          ),
        ],
        [
          cell("V-2. Bryndale Systems, October 6"),
          logFinding(
            "Vendor signed in outside the hours on its ticket",
            "The ticket allows Bryndale in from 10:00 p.m. on October 7 to 2:00 a.m. on October 8. This session began at 11:47 p.m. on October 6, the night before. An approved ticket covers only its own hours.",
          ),
        ],
        [
          cell("V-3. M. Novotny, October 7"),
          logFinding(
            "Account not locked after 5 failed sign-ins",
            "Seven sign-ins failed within 7 minutes, so the account should have locked at the fifth. Instead, the next attempt got in. The use of MFA does not matter here, because the policy requires the lock and the service desk's check as well.",
          ),
        ],
        [
          cell("V-4. S. Okereke, October 8"),
          logFinding(
            "Signed in from abroad before approval was given",
            "The CISO approved Okereke's trip on October 9, a day after this sign-in from Canada. The policy requires approval before the trip begins, so an approval that arrives later does not cure it.",
          ),
        ],
        [
          cell("V-5. T. Pellerin, October 8"),
          logFinding(
            "Signed in without MFA and with no exception in force",
            "Pellerin's exception ended on September 30, and this sign-in without MFA came eight days later. An exception that has ended is no better than none.",
          ),
        ],
        [
          cell("V-6. L. Gunnarsson, October 9"),
          logFinding(
            "Account still active after the person's last day",
            "Gunnarsson's last day was October 2, so access should have ended at midnight that night. The account still worked a week later. HR did not email the service desk until after this sign-in.",
          ),
        ],
        [
          cell("S-1. dbadmin1 on the payment database, October 5"),
          logFinding(
            "Allowed by the policy",
            "J. Umarov checked the account out at 1:05 p.m. for an approved ticket and returned it at 3:40 p.m., within 4 hours. The server session falls inside that time, so it can be tied to one person. The password that was not changed afterward is a fault in the vault's settings, not in this session.",
          ),
        ],
        [
          cell("S-3. dbadmin1 on the escrow database, October 8"),
          logFinding(
            "Administrator account used without a checkout",
            "The vault shows only one checkout of dbadmin1, on October 5. Someone used the account three days later with no checkout and no ticket, so nothing shows who it was. You see this only by comparing the two logs.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each entry in column A, use the System Settings Report to select in column B the change that would most directly keep it from happening again. " +
          ANY_TIMES,
      ),
      grid("fixes", [250, 565], [
        [head("Log entry"), head("Change")],
        [
          cell("V-2. Bryndale Systems"),
          logFix(
            "Turn a vendor's account on only for the hours approved on its ticket",
            "Vendor accounts are on at all hours, so the ticket's hours are only words. Tying the account to the ticket makes the VPN enforce them. The vendor could then not sign in on the wrong night, by mistake or on purpose.",
          ),
        ],
        [
          cell("V-3. M. Novotny"),
          logFix(
            "Lower the directory's lockout setting to match the policy",
            "The directory locks an account after 10 failures, but the policy says 5. The control works as it is set, and the setting is wrong. Until it is changed, someone guessing passwords gets twice the tries the policy allows.",
          ),
        ],
        [
          cell("V-5. T. Pellerin"),
          logFix(
            "Remove a person from the bypass group automatically when the exception ends",
            "Pellerin stayed in the bypass group because members stay until someone removes them. Giving each membership the exception's end date means that MFA comes back without anyone having to remember it.",
          ),
        ],
        [
          cell("V-6. L. Gunnarsson"),
          logFix(
            "Have the HR system send last days to the directory, which disables the account",
            "Accounts are disabled by hand after an email, and HR's email came a week late. A feed from the HR system would end access on the last day itself, with no email to forget.",
          ),
        ],
        [
          cell("S-3. dbadmin1 on the escrow database"),
          logFix(
            "Turn on the vault's password change each time this account is returned",
            "The password change has been off for dbadmin1 since June, so anyone who checked it out since then may still know a password that works. Changing it at each return makes the vault the only way in.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00077",
    title: "Privacy requests and vendor files against the company's procedure",
    blueprint: "II-C",
    skill: "Analysis",
    reference: "/textbooks/isc/confidentiality-privacy-and-incident-response/confidentiality-and-privacy",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "procedure",
        "Privacy Request Procedure",
        p("**Kelloway Home Goods, Inc.**\n**Privacy request procedure (excerpt)**\nEffective January 1, Year 2."),
        ol(
          "**Clock.** Time runs in calendar days from the day a request first reaches any Kelloway employee or system. That day is day 0.",
          "**Identity.** Before we send, correct, or delete a person's data, we confirm who is asking. The person signs in to the account, or gives two facts from it other than a name or contact details.",
          "**Copy of data.** Within 45 days, we send the person a copy of all the data we hold and the names of the vendors that received it.",
          "**Correction.** Within 30 days, we correct the data, tell the person, and tell each vendor that holds the old data.",
          "**Deletion.** Within 45 days, we delete the data, tell each vendor that holds it to delete it, and then reply to the person. We keep order records for 7 years for tax purposes, and the reply says what we kept and why.",
          "**End of marketing.** Within 10 days of a person's request, all marketing messages stop, including those that vendors send for us. No identity check is needed.",
          "**More time.** For a copy or a deletion, we may take up to 45 more days if, within the first 45, we tell the person that we need them and why.",
        ),
        p("A request is complete when the last step required for it is done."),
      ),
      exhibit(
        "requests",
        "Request Case Notes",
        p("**Kelloway Home Goods, Inc.**\n**Privacy requests selected for the walkthrough**\nAll dates are in Year 2."),
        table(
          ["Request", "Case notes"],
          [
            [
              "**R-101.** Copy of data",
              "The person's email reached customer care on March 2. Customer care passed it on a week later, and the privacy team logged it on March 9. The person signed in to the account on March 10. A copy of all the data, with the vendors' names, was sent on April 20.",
            ],
            [
              "**R-102.** Deletion",
              "Received March 11, when the person signed in to the account to ask. The data was deleted on March 20, except for three order records. Both vendors that held the data were told to delete it on March 24. The reply on April 3 said what had been deleted, what had been kept, and why.",
            ],
            [
              "**R-103.** Correction of an address",
              "Received March 16. The person gave the dates and amounts of two past orders. The address was corrected, and the person was told, on March 18. Fenwarden Freight was sent the old address in February. The file holds no message to Fenwarden about the change.",
            ],
            [
              "**R-104.** Copy of data",
              "Received March 5, when the person signed in to the account to ask. On April 10, the person was told that Kelloway needed more time because the data was in six systems. A copy of all the data, with the vendors' names, was sent on May 22.",
            ],
            [
              "**R-105.** Copy of data",
              "On April 6, a caller gave a customer's name, mailing address, and phone number and asked for the data to go to a new email address. An agent found the account and sent a copy of all the data, with the vendors' names, on April 7.",
            ],
            [
              "**R-106.** End of marketing",
              "Received April 13. Kelloway changed its own list on April 14, and its reply that day said that marketing had stopped. Loftmark Mail was told on April 27 and stopped the same day. It had sent the person two sale emails in between.",
            ],
          ],
          { widths: [170, null] },
        ),
      ),
      exhibit(
        "vendors",
        "Vendor File Review",
        p(
          "**Kelloway Home Goods, Inc.**\n**Privacy notice (excerpt)**\nWe share your data with vendors only to deliver your orders, to take your payments, and to send you marketing emails if you have agreed to them.",
        ),
        p("**Vendor contracts in force during April, Year 2**"),
        table(
          ["Vendor", "Purpose", "Data that the contract allows"],
          [
            ["Fenwarden Freight", "Delivering orders", "Name, address, and phone number"],
            ["Loftmark Mail", "Sending marketing emails", "Name and email address"],
            ["Gristwood Insights", "Building shopper profiles, which Gristwood sells", "Name, email address, and order history"],
          ],
          { widths: [190, 270, null] },
        ),
        p("**Files sent to vendors in April, Year 2**"),
        table(
          ["File", "Vendor", "Contents"],
          [
            ["F-1, April 3", "Fenwarden Freight", "Names, addresses, and phone numbers for 3,180 orders awaiting delivery."],
            [
              "F-2, April 8",
              "Loftmark Mail",
              "Names, email addresses, and dates of birth of 9,400 customers, for a birthday offer. All had agreed to marketing emails.",
            ],
            [
              "F-3, April 15",
              "Gristwood Insights",
              "Names, email addresses, and order histories of 22,000 customers. All had agreed to marketing emails.",
            ],
            [
              "F-4, April 22",
              "Loftmark Mail",
              "Names and email addresses of all 6,050 customers who ordered in March, for a sale email. Of these, 1,310 had turned marketing emails off in their accounts.",
            ],
          ],
          { widths: [130, 180, null] },
        ),
      ),
    ],
    body: [
      p(
        "Kelloway Home Goods, Inc. sells furniture and housewares online. You are an internal auditor walking through how the company handles its customers' privacy requests and the data it sends to vendors. Test what happened against the company's own procedure, privacy notice, and contracts.",
      ),
      p(
        "**Part 1.** For each request in column A, enter in column B the number of days it took under the Privacy Request Procedure, from day 0 to the day the request was complete. Enter whole numbers.",
      ),
      grid("days", [590, 225], [
        [head("Request"), head("Days taken")],
        [
          cell("R-101. Copy of data"),
          num(
            49,
            "The clock starts when a request reaches any employee, so day 0 is March 2, when customer care got the email. March 2 to April 2 is 31 days, and April 20 is 18 days later: 31 + 18 = 49. Counting from the log date would give only 42.",
          ),
        ],
        [
          cell("R-102. Deletion"),
          num(
            23,
            "The last step for a deletion is the reply to the person, which went out on April 3. From March 11 to March 31 is 20 days, and 3 more days in April make 23. The vendors had been told before that.",
          ),
        ],
        [
          cell("R-104. Copy of data"),
          num(
            78,
            "The request was complete when the copy was sent on May 22. From March 5, there are 26 days to the end of March, 30 in April, and 22 in May: 26 + 30 + 22 = 78.",
          ),
        ],
        [
          cell("R-106. End of marketing"),
          num(
            14,
            "The request is complete only when all marketing messages stop, including those that vendors send. Loftmark stopped on April 27, which is 14 days after April 13. Changing Kelloway's own list on April 14 was only the first step.",
          ),
        ],
      ]),
      p("**Part 2.** For each request in column A, select in column B the result of the walkthrough. " + ANY_TIMES),
      grid("requests", [300, 515], [
        [head("Request"), head("Result")],
        [
          cell("R-101. Copy of data"),
          requestResult(
            "Completed after the deadline",
            "The copy was due within 45 days and took 49, and no one told the person that more time was needed. The week that the email sat with customer care counts, because the clock had already started.",
          ),
        ],
        [
          cell("R-102. Deletion"),
          requestResult(
            "Followed the procedure",
            "Every step was taken, and the request was complete in 23 days. Keeping the order records is not a fault. The procedure keeps them for 7 years, and the reply told the person what was kept and why.",
          ),
        ],
        [
          cell("R-103. Correction"),
          requestResult(
            "A vendor that holds the data was not told",
            "Kelloway corrected its own records in two days, but Fenwarden Freight still has the old address. A correction must reach each vendor that holds the old data, or orders will keep going to the wrong place.",
          ),
        ],
        [
          cell("R-104. Copy of data"),
          requestResult(
            "Followed the procedure",
            "The copy took 78 days, but on day 36 Kelloway told the person that it needed more time, and why. That was within the first 45 days, so the limit became 45 + 45 = 90 days.",
          ),
        ],
        [
          cell("R-105. Copy of data"),
          requestResult(
            "Identity not confirmed as required",
            "The caller gave only a name and contact details, which the procedure says are not enough. A copy of the data may have gone to a stranger, at an address that was not on the account. A fast reply does not make up for that.",
          ),
        ],
        [
          cell("R-106. End of marketing"),
          requestResult(
            "Completed after the deadline",
            "Marketing had to stop within 10 days, including messages sent by vendors, and it took 14. Loftmark was told in the end, but four days too late.",
          ),
        ],
      ]),
      p(
        "**Part 3.** For each file in the Vendor File Review exhibit, select in column B your finding under the privacy notice and the vendor's contract. No file has more than one problem. " +
          ANY_TIMES,
      ),
      grid("files", [300, 515], [
        [head("File"), head("Finding")],
        [
          cell("F-1. Fenwarden Freight"),
          fileFinding(
            "Allowed by the notice and the contract",
            "The notice says that data goes to vendors to deliver orders, and that is what the file was for. The contract allows names, addresses, and phone numbers, and the file held nothing else.",
          ),
        ],
        [
          cell("F-2. Loftmark Mail"),
          fileFinding(
            "Held data that the contract does not allow",
            "These customers had agreed to marketing emails, so the purpose was fine. But the contract allows only names and email addresses, and the file also held dates of birth. Kelloway could have sent each day's names without the dates.",
          ),
        ],
        [
          cell("F-3. Gristwood Insights"),
          fileFinding(
            "Sent for a purpose that the notice does not state",
            "The contract allows every item in the file, but a contract with the vendor does not tell customers anything. The notice lists deliveries, payments, and marketing emails. Building shopper profiles for sale is none of these.",
          ),
        ],
        [
          cell("F-4. Loftmark Mail"),
          fileFinding(
            "Included people who had not agreed to the emails",
            "The notice promises marketing emails only to people who have agreed to them. The file took in everyone who ordered in March, including 1,310 people who had turned the emails off. They should have been removed first.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00078",
    title: "Revising an incident response plan after a ransomware exercise",
    blueprint: "II-D",
    skill: "Application",
    reference: "/textbooks/isc/confidentiality-privacy-and-incident-response/incident-response",
    exhibits: [
      exhibit(
        "scenario",
        "Exercise Scenario",
        p("**Nethercott Foods Co.**\n**Tabletop exercise, April 23, Year 2: scenario read to the response team**"),
        table(
          ["Date and time", "What the team was told"],
          [
            ["March 30", "An attacker signs in to the VPN with an employee's stolen password. No one notices."],
            ["April 17, 11:15 p.m.", "The attacker takes over an email administrator's account and can read all company email and chat."],
            ["April 18, 1:00 a.m.", "The nightly backup runs as usual. Backups are kept for 60 days."],
            ["April 18, 5:40 a.m., a Saturday", "A ransom note appears on two file servers at the main plant. Their files are encrypted."],
          ],
          { widths: [240, null] },
        ),
      ),
      exhibit(
        "observers",
        "Observers' Notes",
        p("**Nethercott Foods Co.**\n**Observers' notes from the exercise**\nThe forensic adviser is from an outside firm."),
        ol(
          "The current plan names only the chief information officer (CIO) as incident commander. In the scenario, the CIO was on a flight until noon. No one knew who could take charge, and 50 minutes went by.",
          "The analyst on call disconnected the two servers from the network 8 minutes after the ransom note, without waiting for permission. Because of that, the ransomware reached no other system.",
          "A technician was ready to shut the servers down and reinstall them. The forensic adviser stepped in, because shutting a server down loses what is in its memory and reinstalling it erases its disks.",
          "The team set up a group on the company's chat, which the attacker could read. The list of phone numbers was on one of the encrypted servers.",
          "Some people wanted to pay the ransom. General counsel said that a payment might break sanctions law and might not bring the files back. The team left the decision to the chief executive officer, as the current plan says. Counsel thought that this worked well.",
          "Asked when they would call the insurer, the team said after the losses had been added up.",
          "A technician offered to restore the April 18 backup. The forensic adviser said that any backup made since the attacker got in might bring the attacker's tools back.",
          "After the exercise, three people typed over their own entries in the incident log. General counsel said that a log changed afterward may not be believed by a court or an insurer.",
          "Last year's exercise had also found that the phone list was hard to reach. No one had been asked to fix it.",
        ),
      ),
      exhibit(
        "outside",
        "Outside Requirements",
        p("**Nethercott Foods Co.**\n**Duties to others that apply in an incident**"),
        table(
          ["Source", "Requirement"],
          [
            ["Cyber insurance policy", "Notify the insurer by phone within 24 hours of discovering an incident. The insurer pays for outside help only if it agreed to the cost beforehand."],
            ["Contracts with grocery chains", "Notify the chain within 48 hours of discovering an incident that may delay a delivery."],
          ],
          { widths: [230, null] },
        ),
      ),
    ],
    body: [
      p(
        "Nethercott Foods Co. makes packaged cheese at three plants. After a ransomware tabletop exercise, the IT manager drafted changes to the company's incident response plan. You are the IT risk manager reviewing the draft, excerpted below, before it goes to senior management for approval. Make it reflect what the exercise showed and what others require of the company.",
      ),
      p(DRS),
      review(
        "plan",
        rp("**Nethercott Foods Co.**\n**Incident Response Plan, revision 5 (draft, excerpts)**"),
        rp("**1. Roles**"),
        rp(
          segment(
            "commander",
            "The CIO is the incident commander and has full authority during an incident.",
            [
              "The CIO is the incident commander. If the CIO cannot be reached within 15 minutes, the IT security manager takes over with the same authority.",
              "The CIO is the incident commander. If the CIO cannot be reached, the response team disconnects nothing and takes no other action until the CIO calls back.",
              "The response team elects an incident commander at the start of each incident and may replace that person by a second vote.",
            ],
            "The CIO is the incident commander. If the CIO cannot be reached within 15 minutes, the IT security manager takes over with the same authority.",
            "In the exercise, 50 minutes went by because the plan named one person and no backup. A named deputy with the same authority, and a time limit for reaching the CIO, closes that gap. Waiting would repeat the delay, and a vote would add to it.",
          ),
          " The commander decides when to call in outside help.",
        ),
        rp("**2. Containment and evidence**"),
        rp(
          segment(
            "disconnect",
            "The analyst on call may disconnect an affected system from the network at once, without asking for approval.",
            [
              "The analyst on call may disconnect an affected system from the network once the incident commander has approved it.",
              "The analyst on call may shut down an affected system at once, without asking for approval.",
            ],
            "original",
            "This rule worked. The analyst disconnected both servers within 8 minutes, and the ransomware spread no further. Waiting for approval would give it time to spread. Shutting a system down would lose what is in its memory, which disconnecting it does not.",
          ),
          " ",
          segment(
            "evidence",
            "Affected servers are then shut down and reinstalled as quickly as possible.",
            [
              "Affected servers are then shut down to protect the evidence. Their memory is captured, and their disks are copied, once they have restarted.",
              "The memory of an affected server is captured before it is shut down, and its disks are copied before anything is reinstalled.",
              "Affected servers are then reinstalled, and a copy of the clean disks is kept as evidence.",
            ],
            "The memory of an affected server is captured before it is shut down, and its disks are copied before anything is reinstalled.",
            "Evidence is collected in the order in which it would be lost. Memory goes when a server is shut down, so it comes first, and the disks must be copied before they are erased. Without both, no one may ever learn how the attacker got in.",
          ),
        ),
        rp(
          "Each entry in the incident log shows its time and its author. A mistake is corrected by adding a new entry. ",
          segment(
            "log",
            "When the incident is over, team members edit their earlier entries so that the log reads clearly.",
            [
              "When the incident is over, the incident commander edits the entries so that the log reads clearly.",
              "Within 14 days after the incident is over, team members may edit their earlier entries so that the log reads clearly.",
            ],
            "delete",
            "The sentence before it already says how a mistake is corrected, and this one contradicts it. Counsel warned that a log changed afterward may not be believed. That is so whoever makes the change, and however soon, so the text should go.",
          ),
        ),
        rp("**3. Communication**"),
        rp(
          segment(
            "channel",
            "The team works through the company's own email and chat. The contact list is kept on the main plant's file server.",
            [
              "The team works through the company's own email and chat. Each member keeps a printed contact list.",
              "The team works through a messaging service outside the company's network. The contact list is kept on the main plant's file server.",
              "The team works through a messaging service outside the company's network. Each member keeps a printed contact list.",
            ],
            "The team works through a messaging service outside the company's network. Each member keeps a printed contact list.",
            "Two things failed in the exercise, and both need fixing. The attacker could read the company's chat, so the team needs a service that does not depend on the company's systems. The phone list was on an encrypted server, so it must be kept where an attack cannot reach it.",
          ),
          " ",
          segment(
            "insurer",
            "The risk manager notifies the insurer once the amount of the loss is known.",
            [
              "The risk manager phones the insurer within 48 hours of discovery and gets its agreement before paying for outside help.",
              "The risk manager phones the insurer within 24 hours of discovery and gets its agreement before paying for outside help.",
              "The risk manager phones the insurer within 24 hours of discovery and sends it the bills for outside help later.",
            ],
            "The risk manager phones the insurer within 24 hours of discovery and gets its agreement before paying for outside help.",
            "The policy sets two conditions: notice by phone within 24 hours of discovery, and agreement to outside costs before they are run up. Missing either could cost the company its cover. The 48-hour limit is the one in the grocery chains' contracts.",
          ),
          " ",
          segment(
            "ransom",
            "Only the chief executive officer may approve a ransom payment, after hearing from general counsel.",
            [
              "The incident commander may approve a ransom payment that is smaller than the expected loss from lost production.",
              "General counsel approves a ransom payment whenever the last nightly backup has also been encrypted.",
            ],
            "original",
            "Counsel said that this part of the plan worked well. A payment may be illegal and may not bring the files back, so it is a decision for the top of the company with legal advice. Neither the size of the loss nor a lost backup settles it.",
          ),
        ),
        rp("**4. Recovery**"),
        rp(
          "The way in that the attacker used is closed before any system is restored. ",
          segment(
            "restore",
            "Systems are then restored from the most recent backup.",
            [
              "Systems are then restored from the most recent backup, which is checked for malware only if users report problems afterward.",
              "Systems are then restored from the oldest backup that the company still has.",
              "Systems are then restored from the last backup made before the attacker got in, once it has been checked for malware.",
            ],
            "Systems are then restored from the last backup made before the attacker got in, once it has been checked for malware.",
            "In the scenario, the attacker had been inside since March 30, so every backup after that could bring the attacker's tools back. The last one before the break-in is the newest that can be trusted. The oldest would be safe too, but it would lose weeks of good data for nothing.",
          ),
        ),
        rp("**5. After the incident**"),
        rp(
          segment(
            "lessons",
            "The team meets to discuss what it learned when the members' schedules allow.",
            [
              "The team meets within 14 days, and its notes are filed with those from the last exercise.",
              "The team meets within 14 days, and each lesson is given an owner and a due date.",
              "The team meets within 14 days if the incident caused a loss of more than $100,000.",
            ],
            "The team meets within 14 days, and each lesson is given an owner and a due date.",
            "Last year's exercise found the same trouble with the phone list, and nothing changed because no one was asked to fix it. A date for the meeting helps, but a lesson is learned only when someone must act on it by a set day. Small incidents teach lessons too.",
          ),
          " The plan is then updated and approved by senior management.",
        ),
      ),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00079",
    title: "A customer's review of its vendor's SOC 2 Type 2 report",
    blueprint: "III-A",
    skill: "Application",
    reference: "/textbooks/isc/soc-engagements/planning-and-performing-soc-engagements",
    exhibits: [
      exhibit(
        "standard",
        "Vendor Review Standard",
        p("**Aldersyde Senior Living, Inc.**\n**Vendor review standard (excerpt)**\nFor each vendor that stores residents' records, the yearly review memo covers these points."),
        ol(
          "**Report.** We get the vendor's SOC 2 Type 2 report. The memo says which trust services categories it covers. If it leaves out one that matters for the data the vendor holds, the memo says how we will follow up.",
          "**Later months.** Up to 3 months may pass between the end of the report's period and our December 31 year-end. For those months, we may use a letter from the vendor's management, often called a bridge letter. We follow up any change that it reports.",
          "**Exceptions.** The memo says what each exception could mean for us, whatever the opinion. It also names any control that was not tested.",
          "**The vendor's own vendors.** If the report leaves out the controls of a company that the vendor depends on, we get that company's own SOC 2 Type 2 report.",
          "**Our part.** For each control that the vendor expects of its customers, the memo says whether we perform it. We fix any gap.",
        ),
      ),
      exhibit(
        "report",
        "SOC 2 Report Extracts",
        p("**Copperfen Software, Inc.**\n**SOC 2 Type 2 report on its resident records system**\nOctober 1, Year 1, to September 30, Year 2. Service auditor: Arkwell Hexley LLP."),
        table(
          ["Part of the report", "What it says"],
          [
            ["Categories", "Security and availability."],
            ["Opinion", "Unmodified on the description, the design of the controls, and their operating effectiveness."],
            [
              "Subservice organization",
              "Thornquist Hosting runs the data centers. It is presented by the carve-out method. Copperfen assumes that Thornquist limits who can enter the data centers and keeps their power and cooling running.",
            ],
            [
              "Complementary user entity controls",
              "(1) Each customer removes its own users' access when they leave. (2) Each customer reviews its list of users every quarter.",
            ],
            [
              "Tests and results, CC6.2",
              "Control: a Copperfen employee's access ends within 1 business day after the last day of work. Result: Exception noted. For 2 of the 25 departures selected, access was removed after 4 and 9 business days.",
            ],
            [
              "Tests and results, CC7.4",
              "Control: a response team handles each security incident. Result: No security incidents occurred during the period, so operating effectiveness was not tested.",
            ],
            [
              "Tests and results, A1.3",
              "Control: a yearly test shows that customers' data can be restored within 8 hours. Result: No exceptions noted.",
            ],
            ["Restricted use", "Only for Copperfen, its customers, and other specified parties who understand the system and its controls."],
          ],
          { widths: [220, null] },
        ),
      ),
      exhibit(
        "letter",
        "Letter from Copperfen",
        p("**Copperfen Software, Inc.**\nJanuary 14, Year 3\n\nTo our customers:"),
        p(
          "Our latest SOC 2 report ended on September 30, Year 2. From October 1 to December 31, Year 2, there were no material changes to the system or its controls except one. On December 8, we moved customers' backups to a new company, Ellerslie Storage.",
        ),
        p("Chief operating officer\nCopperfen Software, Inc."),
      ),
      exhibit(
        "records",
        "Aldersyde's Own Records",
        p("**Aldersyde Senior Living, Inc.**\n**Records gathered for the review, January 22, Year 3**"),
        table(
          ["Subject", "What the records show"],
          [
            ["Data held by Copperfen", "Residents' names, contacts, care plans, and health information."],
            ["Reviews of our user list", "Done in March and June, Year 2. Not done in September or December."],
            ["Our former employees", "41 left in Year 2. Accounts for 3 of them are still active in Copperfen's system."],
            ["Copperfen's two late removals", "Access logs that Copperfen sent us show that neither account was used after the person left."],
            ["Time we can wait for records", "Up to 12 hours after an outage."],
            ["Thornquist Hosting", "No report on file."],
          ],
          { widths: [260, null] },
        ),
      ),
    ],
    body: [
      p(
        "Aldersyde Senior Living, Inc. runs 26 assisted living homes and keeps its residents' records in a system run by Copperfen Software, Inc. An analyst in Aldersyde's vendor management group has drafted the yearly review of Copperfen, excerpted below. You are the IT risk manager. Review the draft against the exhibits before it goes to the chief information officer.",
      ),
      p(DRS),
      review(
        "memo",
        rp("**Yearly Vendor Review: Copperfen Software, Inc.** (draft, excerpts)\nJanuary 26, Year 3"),
        rp("**1. The report**"),
        rp(
          segment(
            "period",
            "The report covers October 1, Year 1, to September 30, Year 2. It gives an opinion on how the controls were designed and on how they operated in that period.",
            [
              "The report covers October 1, Year 1, to September 30, Year 2. It gives an opinion on how the controls were designed but not on how they operated.",
              "The report covers the controls as they stood on September 30, Year 2. It gives an opinion on how they were designed and how they operated on that day.",
            ],
            "original",
            "A Type 2 report covers a period and gives an opinion on both design and operating effectiveness. The extracts show both. A Type 1 report is the one that speaks as of a single date and stops at design.",
          ),
          " ",
          segment(
            "categories",
            "It covers every category that matters for residents' health information.",
            [
              "It covers security, which takes in confidentiality and privacy for a vendor that holds health information, so no follow-up is needed.",
              "It covers security and availability but not confidentiality or privacy, so we will ask Copperfen what else it can show us.",
              "It covers all five categories, because the opinion could not be unmodified otherwise.",
            ],
            "It covers security and availability but not confidentiality or privacy, so we will ask Copperfen what else it can show us.",
            "Copperfen holds residents' health information, so confidentiality and privacy matter, and the report covers neither. Security overlaps with them but does not replace their own criteria. An unmodified opinion speaks only to the categories in the report.",
          ),
        ),
        rp("**2. October to December, Year 2**"),
        rp(
          segment(
            "bridge",
            "Arkwell Hexley's opinion extends to December 31, Year 2, because of the letter dated January 14, Year 3.",
            [
              "Copperfen's letter covers these three months. Its auditor stands behind the letter, and nothing in it could affect our residents' records.",
              "No letter can cover these three months, so we cannot use the report for Year 2 at all.",
              "Copperfen's letter covers these three months. It is management's word, not the auditor's, and we will ask about the move of the backups.",
            ],
            "Copperfen's letter covers these three months. It is management's word, not the auditor's, and we will ask about the move of the backups.",
            "Copperfen's own officer signed the letter, so no auditor stands behind it, and the opinion still ends on September 30. Our standard accepts such a letter for up to 3 months. It also has us follow up changes, and the backups now sit with a company that no one has tested.",
          ),
        ),
        rp("**3. Exceptions and controls not tested**"),
        rp(
          segment(
            "exception",
            "The opinion is unmodified, so the two late removals of access do not need our attention.",
            [
              "Copperfen was late to end access for two of its former employees. Neither account was used afterward, so no one opened our records with either.",
              "Copperfen was late to end access for two of its former employees, so the opinion should have been modified and we cannot use the report.",
              "The two late removals concern our own former employees, and we have since ended their access to our records.",
            ],
            "Copperfen was late to end access for two of its former employees. Neither account was used afterward, so no one opened our records with either.",
            "An exception can matter to a customer even when the opinion is unmodified, so the standard has us assess each one. The logs answer the question here. The two people worked for Copperfen, not for us, and an exception does not by itself call for a modified opinion.",
          ),
          " ",
          segment(
            "incidents",
            "Copperfen's response to security incidents was tested and works well.",
            [
              "Copperfen's response to security incidents did not operate effectively, because it did not handle a single incident all year.",
              "Copperfen's response to security incidents was not tested, because none occurred. The report does not show whether it works.",
              "Copperfen's response to security incidents works well, because none occurred during the period.",
            ],
            "Copperfen's response to security incidents was not tested, because none occurred. The report does not show whether it works.",
            "A control that never had to operate cannot be tested. That is not a failure, but it is not a pass either, so the memo should name the control as untested. A year without incidents says nothing about how the team would handle one.",
          ),
          " ",
          segment(
            "restore",
            "The yearly test of restoring data had no exceptions, and its 8-hour limit is shorter than the 12 hours that we can wait.",
            [
              "The yearly test of restoring data had no exceptions, but its 8-hour limit is too long for our needs.",
              "The yearly test of restoring data was done only once, so it gives us no evidence.",
            ],
            "original",
            "The report shows no exceptions for this control. Data back within 8 hours meets a need of 12 hours. The control operates once a year, so one test is all there is to examine, and it does count as evidence.",
          ),
        ),
        rp("**4. Thornquist Hosting**"),
        rp(
          segment(
            "thornquist",
            "Thornquist's data centers were tested as part of the examination, so nothing more is needed.",
            [
              "Thornquist's controls were left out of the examination, so Copperfen's opinion should be read as a qualified one.",
              "Thornquist's controls are our responsibility as a customer, so we will test them at its data centers.",
              "Thornquist's controls were left out of the examination, so we will get Thornquist's own SOC 2 Type 2 report.",
            ],
            "Thornquist's controls were left out of the examination, so we will get Thornquist's own SOC 2 Type 2 report.",
            "Under the carve-out method, the subservice organization's controls are listed but not tested. The report only assumes that Thornquist performs them. A carve-out does not modify the opinion. It leaves the customer to get assurance elsewhere, usually from the company's own report.",
          ),
        ),
        rp("**5. Our part**"),
        rp(
          segment(
            "cuecs",
            "The auditor tested the controls that Copperfen expects of us and found no exceptions.",
            [
              "The auditor did not test the controls that Copperfen expects of us. We missed two user list reviews and left 3 former employees active, and we will fix both.",
              "The auditor did not test the controls that Copperfen expects of us, so they do not affect how far we can rely on Copperfen's report or its controls.",
              "The auditor should have reported an exception for us. We missed two user list reviews in Year 2, and accounts for 3 of our former employees are still active.",
            ],
            "The auditor did not test the controls that Copperfen expects of us. We missed two user list reviews and left 3 former employees active, and we will fix both.",
            "Complementary user entity controls are the customer's to perform, and the service auditor does not test them. Copperfen's controls protect our records only if we do our part. Our records show gaps in both controls. They are our gaps, so they are not exceptions in Copperfen's report.",
          ),
        ),
        rp("**6. Next steps**"),
        rp(
          "The chief information officer signs this memo once the follow-up is complete. ",
          segment(
            "sharing",
            "To reassure residents' families, we will post Copperfen's report on our website.",
            [
              "To reassure residents' families, we will post Copperfen's report on our website without the exceptions.",
              "To reassure residents' families, we will send Copperfen's report to anyone who asks for it.",
            ],
            "delete",
            "A SOC 2 report is restricted to the vendor, its customers, and others who understand the system and its controls. Families and the public are not among them, however the report reaches them. Removing the exceptions would also mislead. A SOC 3 report is the kind meant for anyone.",
          ),
        ),
      ),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-ISC-00080",
    title: "Drafting the tests and results section of a SOC 2 Type 2 report",
    blueprint: "III-B",
    skill: "Application",
    reference: "/textbooks/isc/soc-engagements/reporting-on-soc-engagements",
    exhibits: [
      exhibit(
        "guide",
        "Firm's Writing Guide",
        p("**Tilbrook Renn LLP**\n**Writing guide: section 4 of a SOC 2 Type 2 report (excerpt)**"),
        ul(
          "**Test performed.** Say what we did and how many items we tested. Asking people is never enough by itself. We select the items, not the client.",
          "**Results with no exception.** Write \"No exceptions noted\" only when we tested the control and every item passed.",
          "**Results with an exception.** Give the number of items tested and the number and nature of the deviations. Include deviations found outside the selected items. A cause that we confirmed may be added.",
          "**Facts only.** Give no view on how important a deviation is. Leave out the client's plans and corrections, which belong in section 5.",
          "**A control that had no occasion to operate.** Say so, and say that its operating effectiveness was not tested.",
        ),
      ),
      exhibit(
        "workpapers",
        "Workpaper Summary",
        p("**Tilbrook Renn LLP**\n**Sandiford Learning Systems, Inc.: SOC 2 Type 2 examination, year ended December 31, Year 2**"),
        table(
          ["Control", "Work done and what it showed"],
          [
            [
              "**CC6.1.** The system asks for a second factor at every administrator's sign-in.",
              "We asked the IT director how this works. We inspected the setting and watched the system refuse a sign-in with no second factor. No one changed the setting during the year.",
            ],
            [
              "**CC6.2.** An employee's access ends within 1 business day after the last day of work.",
              "The HR system lists 143 departures. We agreed the list to payroll records, selected 25 people from it, and inspected their removal records. Of these, 23 were on time. The other two took 3 and 5 business days.",
            ],
            [
              "**CC7.2.** A security analyst reviews the day's alerts every day.",
              "We selected 25 days. One of them, July 4, had no evidence of review. We confirmed that no one was on the schedule for the holiday. We then selected 15 more days, and all had evidence of review.",
            ],
            [
              "**CC8.1.** Each change is approved on a ticket before its release.",
              "The ticket system lists 612 changes. We selected 25, and all had been approved before release. We then compared the list with the release log, which shows 618 releases. The other 6 had no ticket, and we found no approval for them.",
            ],
            [
              "**CC8.1.** The manager on call approves an emergency change.",
              "Sandiford told us that there were none. We searched the ticket system and the release log for the whole year, and that was right. The 6 releases with no ticket were routine.",
            ],
            [
              "**A1.1.** The IT director reviews system capacity every month.",
              "Sandiford sent us the reviews for March and April. We set them aside and selected 2 of the 12 months ourselves, June and November. Both reviews had been done.",
            ],
            [
              "**A1.3.** Operations restores the system from backup once a year.",
              "We inspected the record of the August 19 restore, the only one planned for the year. All data came back.",
            ],
          ],
          { widths: [300, null] },
        ),
      ),
      exhibit(
        "email",
        "Email from the Client",
        fields(
          ["From", "Compliance director, Sandiford Learning Systems, Inc."],
          ["To", "Engagement senior, Tilbrook Renn LLP"],
          ["Date", "February 9, Year 3"],
          ["Subject", "Draft of section 4"],
        ),
        p(
          "Thank you for the draft. Our customers read this section closely, so I have two requests. First, on late removals of access, please say that we automated the step on January 4 and that this will not happen again. Second, please call the missed day of alert reviews isolated, since the other 39 days were fine.",
        ),
      ),
    ],
    body: [
      p(
        "Tilbrook Renn LLP is completing a SOC 2 Type 2 examination of Sandiford Learning Systems, Inc., which runs an online testing system for schools. The examination covers security and availability for the year ended December 31, Year 2. A staff member has drafted section 4 of the report, excerpted below. As the engagement senior, review the draft against the exhibits.",
      ),
      p(DRS),
      review(
        "section4",
        rp("**Section 4. Service Auditor's Tests of Controls and Results** (draft, excerpts)"),
        rp("**CC6.1. A second factor is required at every administrator's sign-in.**"),
        rp(
          "Test performed: ",
          segment(
            "mfa",
            "Asked the IT director whether administrators need a second factor to sign in.",
            [
              "Asked the IT director and two administrators whether administrators need a second factor to sign in.",
              "Inspected the setting that requires a second factor and observed the system refuse a sign-in without one.",
              "Obtained the IT director's signed statement that administrators need a second factor to sign in.",
            ],
            "Inspected the setting that requires a second factor and observed the system refuse a sign-in without one.",
            "Asking is inquiry, and inquiry alone cannot support a result, however many people are asked or whether the answer is in writing. The workpapers show that the team also inspected the setting and saw it work. The report should say so.",
          ),
          "\nResults: No exceptions noted.",
        ),
        rp("**CC6.2. An employee's access ends within 1 business day after the last day of work.**"),
        rp(
          "Test performed: ",
          segment(
            "departures-test",
            "Inspected removal records for 25 employees selected from the HR system's list of 143 departures, after agreeing the list to payroll records.",
            [
              "Inspected removal records for the 143 employees on the HR system's list of departures, after agreeing the list to payroll records.",
              "Inspected removal records for 25 departed employees chosen by Sandiford from the HR system's list of 143 departures.",
            ],
            "original",
            "This matches the workpapers. It says what was inspected and how many items were tested. It also shows that the list was checked against payroll, so no departure was missing from it. The team tested 25 people, not all 143, and it chose them itself.",
          ),
          "\nResults: ",
          segment(
            "departures-result",
            "Minor exception noted. Access was removed late for a few of the employees selected.",
            [
              "Exception noted. For 2 of the 143 employees who left, access was removed 3 and 5 business days after the last day of work.",
              "No exceptions noted. Access had been removed for all 25 of the employees selected by the time of our test.",
              "Exception noted. For 2 of the 25 employees selected, access was removed 3 and 5 business days after the last day of work.",
            ],
            "Exception noted. For 2 of the 25 employees selected, access was removed 3 and 5 business days after the last day of work.",
            "A result with an exception gives the number tested and the number and nature of the deviations: 2 of 25, at 3 and 5 days against a limit of 1. \"Minor\" is an opinion, and \"a few\" is not a count. Only 25 people were tested, so \"2 of 143\" would understate the rate.",
          ),
          " ",
          segment(
            "fix",
            "Sandiford automated the removal of access on January 4, Year 3, so this will not happen again.",
            [
              "Sandiford told us that it automated the removal of access on January 4, Year 3.",
              "Sandiford has corrected the problem, and we consider the matter closed.",
            ],
            "delete",
            "What management did afterward is management's statement, not a result of the tests, and it does not change what happened in Year 2. The results are the auditor's own findings. Sandiford may describe its fix in section 5, which the opinion does not cover.",
          ),
        ),
        rp("**CC7.2. A security analyst reviews the day's alerts every day.**"),
        rp(
          "Test performed: Selected 25 days and, after finding a deviation, 15 more. Inspected the evidence of review for each day.\nResults: ",
          segment(
            "alerts",
            "Isolated exception noted. One day was missed, which is not significant.",
            [
              "Exception noted. For 1 of the 40 days selected, a holiday with no analyst on the schedule, there was no evidence of review.",
              "No exceptions noted. The 15 days added to the test all had evidence of review by a security analyst.",
              "Exception noted. For 1 of the 365 days in the period, a holiday, there was no evidence that an analyst reviewed the alerts.",
            ],
            "Exception noted. For 1 of the 40 days selected, a holiday with no analyst on the schedule, there was no evidence of review.",
            "The team tested 25 + 15 = 40 days and found 1 deviation, so the result says 1 of 40. The team confirmed the cause, so it may be stated. \"Isolated\" and \"not significant\" are judgments, whoever asks for them, and testing more days does not erase the first finding.",
          ),
        ),
        rp("**CC8.1. Each change is approved on a ticket before its release.**"),
        rp(
          "Test performed: Inspected the approvals of 25 changes selected from the ticket system's list of 612. Compared the list with the release log.\nResults: ",
          segment(
            "changes",
            "No exceptions noted.",
            [
              "Exception noted. For 6 of the 25 changes selected, there was no ticket and no approval.",
              "Exception noted. The 25 changes selected had been approved, but 6 of the 618 releases in the log had no ticket and no approval.",
              "No exceptions noted for the 25 changes selected. The other 6 releases were not on the ticket system's list, so we did not test them.",
            ],
            "Exception noted. The 25 changes selected had been approved, but 6 of the 618 releases in the log had no ticket and no approval.",
            "The 25 selected changes passed, but the comparison with the log found 6 releases that went around the control. A deviation is reported wherever the team finds it. Those 6 could never have been selected, because the list left them out: 618 - 612 = 6.",
          ),
        ),
        rp("**CC8.1. The manager on call approves an emergency change.**"),
        rp(
          "Test performed: Searched the ticket system and the release log for emergency changes during the period.\nResults: ",
          segment(
            "emergency",
            "No exceptions noted.",
            [
              "Exception noted. Sandiford could not show us an approval by the manager on call for any emergency change.",
              "The control operated effectively, because no emergency change was made without the approval of the manager on call.",
              "No emergency changes were made during the period, so we did not test the operating effectiveness of this control.",
            ],
            "No emergency changes were made during the period, so we did not test the operating effectiveness of this control.",
            "The control had no occasion to operate, so there was nothing to test. \"No exceptions noted\" would tell readers that it was tested and passed. It is not an exception either, because no emergency change went without approval.",
          ),
        ),
        rp("**A1.1. The IT director reviews system capacity every month.**"),
        rp(
          "Test performed: ",
          segment(
            "capacity",
            "Inspected the reviews for March and April, which Sandiford sent to us.",
            [
              "Inspected the reviews for 2 of the 12 months, which we selected.",
              "Inspected the reviews for 4 of the 12 months, which we selected.",
              "Inspected the reviews for all 12 months of the period.",
            ],
            "Inspected the reviews for 2 of the 12 months, which we selected.",
            "Items that the client picks show only what the client wants to show, so the team set March and April aside. It selected June and November itself. The report describes that test: 2 of 12 months, chosen by the auditor.",
          ),
          "\nResults: No exceptions noted.",
        ),
        rp("**A1.3. Operations restores the system from backup once a year.**"),
        rp(
          "Test performed: Inspected the record of the restore on August 19, Year 2, the only one during the period.\nResults: ",
          segment(
            "restore",
            "No exceptions noted.",
            [
              "The control operated only once during the period, so its operating effectiveness was not tested.",
              "Exception noted. Only 1 restore was performed during the period, which is too few to test.",
            ],
            "original",
            "A yearly control operates once in the period, so testing that one restore covers every time it operated. All the data came back, so the standard wording is right. This differs from the emergency changes, where nothing happened at all.",
          ),
        ),
      ),
    ],
  },
];
