import type { TbsQuestion } from "@cpabear/core/simulation/types";
import {
  ANY_TIMES,
  SCROLL,
  cell,
  exhibit,
  fields,
  grid,
  head,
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

/** The instructions for every document review in this file. */
const REVISE =
  "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].";

/* ---- TBS-REG-00071 ------------------------------------------------------- */

const DILIGENCE = [
  "Form 8867: not completed and submitted",
  "Computation: no worksheet or other record",
  "Knowledge: no inquiry into inconsistent information",
  "Knowledge: inquiry not documented when it was made",
  "Records: no school or medical records obtained",
  "None: every requirement was met",
];
const diligence = picker(DILIGENCE);

const KEEP_UNTIL = ["February 22, 2030", "April 15, 2030", "September 14, 2030", "October 15, 2030", "December 31, 2033"];
const keepUntil = picker(KEEP_UNTIL);

/* ---- TBS-REG-00072 ------------------------------------------------------- */

const RISK = [
  "The buyer: risk passed on delivery to the carrier",
  "The buyer: risk passed when the goods were made available",
  "Dunmorrow: risk passes only on tender at the destination",
  "Dunmorrow: risk passes only when the buyer receives the goods",
  "Dunmorrow: goods that the buyer may reject stay at its risk",
];
const risk = picker(RISK);

const BUYER_RIGHTS = [
  "It may reject the goods, but the supplier may still cure in time",
  "It may reject the goods and refuse any replacement offered",
  "It must accept the goods, because the supplier has assured a cure",
  "It may revoke its acceptance, because the defect was hidden",
  "It must keep the goods and claim only damages for the defect",
  "It may cancel the whole contract at once for the breach",
];
const buyerRights = picker(BUYER_RIGHTS);

const WARRANTY = [
  "Express warranty",
  "Implied warranty of merchantability",
  "Implied warranty of fitness for a particular purpose",
  "Warranty of title",
  "None: the disclaimer removed every warranty",
];
const warranty = picker(WARRANTY);

/* ---- TBS-REG-00074 ------------------------------------------------------- */

const HOLDING = [
  "It includes the time Rainsford held the original shares",
  "It starts when Rainsford received or bought the new shares",
  "It is long-term whatever the dates, as for inherited shares",
];
const holding = picker(HOLDING);

/* ---- TBS-REG-00076 ------------------------------------------------------- */

const EARLY = [
  "Taxable, and the 10% additional tax does not apply",
  "Taxable, and the 10% additional tax applies",
  "Not taxable, and the 10% additional tax does not apply",
  "Not taxable, but the 10% additional tax applies",
];
const early = picker(EARLY);

/* ---- TBS-REG-00077 ------------------------------------------------------- */

const DRAFT_ERRORS = [
  "It uses a box that includes 401(k) deferrals",
  "It adds the code V amount to box 1 a second time",
  "It subtracts an amount that belongs on Schedule 1",
  "It includes interest that is exempt from federal tax",
  "It includes a return of capital",
  "It uses a basis that leaves out pay already taxed",
  "It leaves out capital gain distributions",
  "No error: the draft amount is right",
];
const draftError = picker(DRAFT_ERRORS);

/* ---- TBS-REG-00078 ------------------------------------------------------- */

const CARRYOVER = [
  "Forward without limit, and not back",
  "Back 1 year, then forward 10 years",
  "Back 1 year, then forward 20 years",
  "Back 3 years, then forward 5 years",
  "Forward 5 years, and not back",
  "Lost, with no carryover",
];
const carryover = picker(CARRYOVER);

/* ---- TBS-REG-00079 ------------------------------------------------------- */

const TWO_PERCENT = [
  "Yes: owned more than 2% directly on every day of 2026",
  "Yes: owned more than 2% directly on some days of 2026",
  "Yes: is treated as owning a relative's shares",
  "No: owned exactly 2%, which is not enough",
  "No: is not treated as owning a relative's shares",
];
const twoPercent = picker(TWO_PERCENT);

/* ---- TBS-REG-00080 ------------------------------------------------------- */

const SELF_EMPLOYMENT = [
  "All of it is self-employment income",
  "None: partners owe this tax only on their shares of profit",
  "None: a limited partner has no self-employment income",
  "None: it is a return of the partner's capital",
];
const selfEmployment = picker(SELF_EMPLOYMENT);

export const simulations: TbsQuestion[] = [
  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00071",
    title: "Preparer due diligence: reviewing client files for the credits and head of household status",
    blueprint: "I-A-2",
    skill: "Application",
    reference: "/textbooks/reg/ethics-and-federal-tax-procedures/ethics-and-responsibilities-in-tax-practice",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "email",
        "Email from Tax Partner",
        fields(
          ["From:", "Eudora Blackthorn, Tax Partner"],
          ["To:", "Tax senior"],
          ["Sent:", "November 15, 2027"],
          ["Subject:", "IRS due diligence examination: Torin Askew"],
        ),
        p(
          "The IRS wrote on November 3 that it will examine whether Torin Askew, one of our staff preparers, met the paid preparer due diligence requirements for 2026 returns. It picked five of them. Before we answer, I want our own view of each file.",
        ),
        ul(
          "Torin prepared and signed all five returns. The firm charged $380 for each.",
          "The *Due Diligence Files* exhibit describes everything there is in each file. Nothing else can be found.",
          "Assume that no exception or relief from the penalty applies to any failure you find.",
          "The IRS has not questioned the tax on any of the five returns.",
        ),
        p("Eudora"),
      ),
      exhibit(
        "files",
        "Due Diligence Files",
        p("**Larkhall Tax & Accounting**\n**2026 Forms 1040 prepared by Torin Askew and picked by the IRS**"),
        table(
          ["Client", "The return", "What is in the file"],
          [
            [
              "Araminta Wyndham",
              "Single. Claims the American Opportunity credit. Filed electronically on February 22, 2027.",
              "Form 8867 was completed and submitted, and the credit worksheet was kept. Araminta told Torin that $4,000 of tuition was paid from savings, and the credit was figured on $4,000. The Form 1098-T, also in the file, shows $9,200 of tuition payments received by the college and $9,200 of scholarships. There is no question or note about the difference.",
            ],
            [
              "Osric Blandford",
              "Head of household. Claims the child tax credit, the American Opportunity credit, and the child and dependent care credit. Filed electronically on March 9, 2027.",
              "A worksheet was kept for each of the three credits. Notes made at the interview record Torin's questions about the household and the children, with answers that support the return. No Form 8867 was completed.",
            ],
            [
              "Ludovic Amaral",
              "Married filing jointly. Claims the earned income credit and the child tax credit. Filed electronically on March 17, 2027.",
              "Form 8867 was completed and submitted, and both worksheets were kept. The return claims a niece as a qualifying child. Notes made at the interview show that Torin asked why the niece lives with the Amarals and since when, and that the answer was \"since both parents died in 2023.\" The notes add: \"Did not ask for school or medical records.\"",
            ],
            [
              "Rowena Quennell",
              "Head of household. Claims the earned income credit, the child tax credit for one child, and the credit for other dependents for a parent. Filed electronically on extension on September 14, 2027.",
              "Form 8867 was completed and submitted. Notes made at the interview support the filing status and both dependents. The file has no worksheet for any credit and no other record of how the amounts were computed.",
            ],
            [
              "Hedda Brockhurst",
              "Head of household. Claims the earned income credit. Filed electronically on April 6, 2027.",
              "Form 8867 was completed and submitted, and the worksheet was kept. The filing status and the credit both depend on a son having lived with Hedda for more than half of 2026, but the son's Form W-2 from a summer job shows another address. Torin recalls asking about it in April and getting an answer that settled it, and wrote up the question and the answer on November 8, 2027.",
            ],
          ],
          { widths: [120, 250, null] },
        ),
      ),
      exhibit(
        "rules",
        "Excerpt: Due Diligence Regulations",
        p("**Treasury Regulation §1.6695-2, selected paragraphs, in summary**"),
        ul(
          "**(b)(2) Computation.** When computing the amount of a covered credit, the preparer must complete the worksheet in the form instructions or otherwise record the computation in the preparer's files, including the method and information used.",
          "**(b)(4) Retention of records.** The preparer must keep Form 8867, the computations, a record of how, when, and from whom the information was obtained, and a copy of any document from the client that the preparer relied on. The records must be kept for three years from the **latest** of the due date of the return, without regard to any extension; the date the return was filed electronically; or, for a paper return, the date it was given to the client to sign.",
        ),
        p("**Penalty under §6695(g), as adjusted for inflation**"),
        table(
          ["Returns filed in", "Penalty for each failure ($)"],
          [
            ["2027", "665"],
            ["2028", "690"],
          ],
          { widths: [240, 220], align: ["left", "right"] },
        ),
      ),
    ],
    body: [
      p(
        "Larkhall Tax & Accounting prepares individual returns for a fee. The IRS is examining whether one of its preparers met the due diligence requirements for five 2026 returns. You are a tax senior, and the tax partner has asked for your assessment of each file before the firm answers.",
      ),
      p(
        "**Part 1.** For each client in column A, select in column B the due diligence requirement that Torin Askew failed to meet, if any, and enter in column C the total §6695(g) penalty for that client's return. Enter whole numbers. If there is no penalty, enter 0. " +
          ANY_TIMES,
      ),
      grid("files-review", [190, 440, 190], [
        [head("Client"), head("Requirement not met"), head("Penalty ($)")],
        [
          cell("Araminta Wyndham"),
          diligence(
            "Knowledge: no inquiry into inconsistent information",
            "A preparer may not ignore information that appears incorrect or inconsistent. Scholarships of $9,200 covered all $9,200 of the tuition on the Form 1098-T, which does not fit with $4,000 paid from savings. Torin had to ask about the difference and record the answer.",
          ),
          num(
            665,
            "The penalty applies to each covered item for which the requirements were not met. The American Opportunity credit is the only covered item on this return, because the filing status is single, so there is one penalty of $665.",
          ),
        ],
        [
          cell("Osric Blandford"),
          diligence(
            "Form 8867: not completed and submitted",
            "The preparer must complete Form 8867 and submit it with every return that claims a covered credit or head of household status. Good worksheets and interview notes do not replace the form.",
          ),
          num(
            1995,
            "Without Form 8867, the requirements were not met for any covered item: head of household status, the child tax credit, and the American Opportunity credit. That is 3 × $665 = $1,995. The child and dependent care credit is not covered by the due diligence rules, so it adds nothing.",
          ),
        ],
        [
          cell("Ludovic Amaral"),
          diligence(
            "None: every requirement was met",
            "Torin asked reasonable questions about the niece, recorded the questions and answers at the interview, submitted Form 8867, and kept the worksheets. The rules call for reasonable inquiries, not particular documents, so the missing school and medical records are not a failure.",
          ),
          num(
            0,
            "The penalty applies only when a due diligence requirement is not met. Every requirement was met for both the earned income credit and the child tax credit, so the penalty is $0.",
          ),
        ],
        [
          cell("Rowena Quennell"),
          diligence(
            "Computation: no worksheet or other record",
            "The preparer must complete the worksheet for each covered credit or keep another record of how it was computed. The file has neither. The form and the interview notes were done properly, so the other requirements were met.",
          ),
          num(
            1330,
            "The computation requirement applies to credits, so head of household status, which has nothing to compute, is not affected. The child tax credit and the credit for other dependents count as one item. That leaves two failures, the earned income credit and the child tax credit: 2 × $665 = $1,330.",
          ),
        ],
        [
          cell("Hedda Brockhurst"),
          diligence(
            "Knowledge: inquiry not documented when it was made",
            "Asking the question is only half of the requirement. The preparer must also document the inquiry and the client's answer at the time. Notes written in November 2027 about a conversation in April, after the IRS had written, are not contemporaneous.",
          ),
          num(
            1330,
            "The question was where the son lived, and both head of household status and the earned income credit depend on the answer. The knowledge requirement was therefore not met for two covered items: 2 × $665 = $1,330.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Using the *Excerpt: Due Diligence Regulations* exhibit, select in column B the last day through which the records for each return in column A must be kept. " +
          ANY_TIMES,
      ),
      grid("retention", [520, 300], [
        [head("Return"), head("Keep the records through")],
        [
          cell("Araminta Wyndham's return, filed electronically on February 22, 2027"),
          keepUntil(
            "April 15, 2030",
            "The three years run from the latest of the listed dates. The return was filed before its due date, April 15, 2027, so the due date is the later one, and the records must be kept through April 15, 2030. Counting from the filing date would end the period too soon.",
          ),
        ],
        [
          cell("Rowena Quennell's return, filed electronically on extension on September 14, 2027"),
          keepUntil(
            "September 14, 2030",
            "The due date is taken without regard to the extension, so it is April 15, 2027. The return was filed electronically after that, on September 14, 2027, which is the latest date that applies. Three years from then is September 14, 2030. The extended due date of October 15 plays no part.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00072",
    title: "Sales of goods: risk of loss, warranties, rejection and cure, and damages",
    blueprint: "II-B-3",
    skill: "Application",
    reference: "/textbooks/reg/business-law/sales-article-of-the-ucc",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "damaged",
        "Damaged Shipments",
        p("**Dunmorrow Cycles Inc.**\n**Bicycles sold but lost or destroyed before the customer had them, June 2026**"),
        table(
          ["Customer", "Contract", "What happened"],
          [
            [
              "Tarn Outfitters, a dealer",
              "60 touring bicycles at $640 each ($38,400), \"FOB Dunmorrow's plant.\"",
              "Dunmorrow handed 60 bicycles that met the contract to a trucking company on June 3. The truck burned the next day on the road. Tarn has not paid.",
            ],
            [
              "Northlap Bike Rentals, a rental company",
              "25 cargo bicycles at $1,500 each ($37,500), \"FOB Northlap's depot, Duluth.\"",
              "The bicycles met the contract. On June 10, a flood ruined them at the trucking company's yard in Duluth, before the trucker had offered them to Northlap at its depot.",
            ],
            [
              "Gwendolen Prothero, a schoolteacher",
              "One road bicycle for $2,300, to be collected from Dunmorrow's showroom. No carrier was involved.",
              "Dunmorrow wrote to Prothero on June 15 that the bicycle was ready to collect. That night a fire in the showroom destroyed it.",
            ],
            [
              "Bellhanger Sports, a dealer",
              "40 bicycles with 22-inch frames at $700 each ($28,000), \"FOB Dunmorrow's plant.\"",
              "Dunmorrow shipped 40 bicycles with 16-inch frames by mistake. The truck overturned on June 18, and the bicycles were wrecked. Bellhanger had not accepted them.",
            ],
          ],
          { widths: [170, 240, null] },
        ),
        p("None of these losses was anyone's fault, and none of the contracts says who bears the risk of loss beyond the terms quoted."),
      ),
      exhibit(
        "suppliers",
        "Supplier Disputes",
        p("**Dunmorrow Cycles Inc.**\n**Goods bought for the plant that did not meet the contract, 2026**"),
        ol(
          "**Skerrow Wheelworks: 500 wheelsets, one delivery, due by June 30.** Skerrow delivered on June 12, and 20 of the 500 had the wrong hubs. On June 13, Dunmorrow rejected the whole delivery and told Skerrow why. The same day, Skerrow gave notice that it would deliver 500 correct wheelsets by June 25.",
          "**Winterset Saddle Co.: 4,800 saddles in 12 monthly lots of 400, each lot to be accepted separately.** In the April lot, 12 saddles had scuffed covers. Winterset promised in writing to replace the 12 within a week, and it has them in stock.",
          "**Fairwold Ovens: a paint-curing oven, bought for $64,000.** Dunmorrow inspected and accepted the oven on February 2. On May 20, it found that a heating element sealed inside the wall was cracked. The oven cannot hold its temperature and is of almost no use to the plant. Dunmorrow told Fairwold on May 22.",
          "**Ormsgill Lubricants: chain grease.** Dunmorrow told Ormsgill's engineer that it needed a grease for bicycles ridden at 30 degrees below zero and asked the engineer to choose one. The engineer chose QL-20. The order form says, in large bold capitals, \"SELLER DISCLAIMS THE IMPLIED WARRANTY OF MERCHANTABILITY.\" QL-20 is a good grease for ordinary use, but it hardens at 10 below zero.",
          "**Ostrey Tube Co.: frame tubing.** Ostrey's quotation, on which the order was based, says, \"All tubing is chromoly alloy steel.\" The order form says, in large bold capitals, \"SOLD AS IS. NO WARRANTIES, EXPRESS OR IMPLIED.\" The tubing delivered was plain carbon steel.",
        ),
      ),
      exhibit(
        "orders",
        "Order Claims File",
        p("**Dunmorrow Cycles Inc.**\n**Other claims for breach, 2026**"),
        table(
          ["Other party", "Facts"],
          [
            [
              "Brightsea Cycle Shops (buyer)",
              "Brightsea was to collect and pay for 30 bicycles at $900 each at Dunmorrow's plant on May 4. It wrongfully refused them that day. The 30 were the last of a discontinued model. Dunmorrow did not resell them and put them on display. Their market price at the plant was $920 each when the contract was signed and $780 each on May 4. Dunmorrow spent $350 to store them. It saved $500, because it no longer had to tune them for delivery.",
            ],
            [
              "Kelderby Chain Co. (seller)",
              "Kelderby was to deliver 1,000 chains at $18 each on May 11. It told Dunmorrow that day that it would not deliver. Dunmorrow did not buy substitutes and redesigned the model instead. The market price of the chains was $17 each when the contract was signed, $20 on May 11, and $22 on June 1.",
            ],
            [
              "Brindlow Rim Co. (seller)",
              "Dunmorrow accepted 800 rims for $40,000 and used all of them before tests showed that they were softer than Brindlow had warranted. Dunmorrow notified Brindlow promptly. Rims as warranted would have been worth $41,000. The rims delivered were worth $33,500.",
            ],
          ],
          { widths: [190, null] },
        ),
      ),
    ],
    body: [
      p(
        "Dunmorrow Cycles Inc. makes bicycles and sells them to dealers and from its own showroom. It is a merchant, and so is every supplier in the exhibits. Its controller must decide what to record for a set of disputed sales and purchases, and has asked your firm to analyze them under Article 2 of the Uniform Commercial Code.",
      ),
      p(
        "**Part 1.** Using the *Damaged Shipments* exhibit, select in column B who bears the loss of each shipment in column A, and why. " +
          ANY_TIMES,
      ),
      grid("risk", [330, 490], [
        [head("Goods sold to"), head("Who bears the loss")],
        [
          cell("Tarn Outfitters"),
          risk(
            "The buyer: risk passed on delivery to the carrier",
            "\"FOB Dunmorrow's plant\" makes this a shipment contract. In a shipment contract, the risk of loss passes to the buyer when the seller delivers conforming goods to the carrier. That happened on June 3, the day before the fire, so Tarn bears the loss.",
          ),
        ],
        [
          cell("Northlap Bike Rentals"),
          risk(
            "Dunmorrow: risk passes only on tender at the destination",
            "\"FOB Northlap's depot\" makes this a destination contract, so the risk passes only when the goods are tendered at the depot. Reaching the trucker's yard in the same city is not enough, because the bicycles had not yet been offered to Northlap there.",
          ),
        ],
        [
          cell("Gwendolen Prothero"),
          risk(
            "Dunmorrow: risk passes only when the buyer receives the goods",
            "When no carrier is involved and the seller is a merchant, the seller keeps the risk until the buyer actually receives the goods. Telling Prothero that the bicycle was ready was only a tender. A tender would pass the risk only if the seller were not a merchant.",
          ),
        ],
        [
          cell("Bellhanger Sports"),
          risk(
            "Dunmorrow: goods that the buyer may reject stay at its risk",
            "Under a shipment contract the risk would normally pass at the carrier. But 16-inch frames did not meet a contract for 22-inch frames, so Bellhanger could reject them. The risk of nonconforming goods stays with the seller until it cures the defect or the buyer accepts them.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Using the *Supplier Disputes* exhibit, select in column B where Dunmorrow stands on each delivery in column A. " +
          ANY_TIMES,
      ),
      grid("rights", [330, 490], [
        [head("Delivery"), head("Where Dunmorrow stands")],
        [
          cell("Skerrow Wheelworks: the June 12 delivery"),
          buyerRights(
            "It may reject the goods, but the supplier may still cure in time",
            "In a single delivery, the buyer may reject the whole if the goods fail to conform in any respect, so 20 wrong hubs are enough. But the time for performance ran to June 30. Skerrow gave notice and may still cure by delivering correct wheelsets by then, and Dunmorrow must take them.",
          ),
        ],
        [
          cell("Winterset Saddle Co.: the April lot"),
          buyerRights(
            "It must accept the goods, because the supplier has assured a cure",
            "This is an installment contract, so perfect tender does not apply. A buyer may reject an installment only if the defect substantially impairs its value and cannot be cured. Twelve scuffed covers out of 400 do not, and Winterset has given adequate assurance that it will replace them.",
          ),
        ],
        [
          cell("Fairwold Ovens: the paint-curing oven"),
          buyerRights(
            "It may revoke its acceptance, because the defect was hidden",
            "A buyer that has accepted goods may revoke its acceptance if a defect substantially impairs their value and was hard to discover before. The crack was sealed inside the wall, the oven is nearly useless, and Dunmorrow told Fairwold promptly. It is not limited to damages.",
          ),
        ],
      ]),
      p(
        "Select in column B the warranty, if any, that each supplier in column A breached. " + ANY_TIMES,
      ),
      grid("warranties", [330, 490], [
        [head("Supplier"), head("Warranty breached")],
        [
          cell("Ormsgill Lubricants"),
          warranty(
            "Implied warranty of fitness for a particular purpose",
            "Ormsgill knew the particular use, and knew that Dunmorrow was relying on its engineer to choose the grease. That creates a warranty of fitness for the purpose. The form disclaims only merchantability, which QL-20 would meet anyway, so the fitness warranty stands and was breached.",
          ),
        ],
        [
          cell("Ostrey Tube Co."),
          warranty(
            "Express warranty",
            "The quotation described the tubing as chromoly alloy steel, and a description that is part of the basis of the bargain is an express warranty. \"As is\" removes the implied warranties of quality, but a disclaimer that contradicts an express warranty is ignored.",
          ),
        ],
      ]),
      p(
        "**Part 3.** Enter in column B the amount Dunmorrow may recover from each party in column A. The facts for Tarn Outfitters are in *Damaged Shipments* and the rest are in the *Order Claims File*. Enter whole numbers, and leave out interest and legal costs.",
      ),
      grid("amounts", [520, 300], [
        [head("Party"), head("Amount recoverable ($)")],
        [
          cell("Tarn Outfitters"),
          num(
            38400,
            "A seller may recover the full price of conforming goods that were lost after the risk passed to the buyer. The risk passed to Tarn at the carrier, so Tarn owes 60 × $640 = $38,400 even though the bicycles never arrived.",
          ),
        ],
        [
          cell("Brightsea Cycle Shops"),
          num(
            3450,
            "Dunmorrow kept the bicycles, so its damages are the contract price minus the market price at the time and place of tender, plus incidental costs, minus expenses saved. That is 30 × ($900 - $780) = $3,600, plus $350 of storage, minus the $500 saved, or $3,450. The price when the contract was signed does not count.",
          ),
        ],
        [
          cell("Kelderby Chain Co."),
          num(
            2000,
            "A buyer that does not cover recovers the market price when it learned of the breach minus the contract price. Dunmorrow learned of it on May 11, when the price was $20: 1,000 × ($20 - $18) = $2,000. The $22 price on June 1 came too late to count.",
          ),
        ],
        [
          cell("Brindlow Rim Co."),
          num(
            7500,
            "Dunmorrow accepted and used the rims, so it cannot reject them, but it may recover the loss in value. That is the value the rims would have had as warranted minus the value of the rims delivered: $41,000 - $33,500 = $7,500. The $40,000 price is not part of the measure.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00073",
    title: "Bankruptcy: reviewing a letter to an individual debtor after a Chapter 7 discharge",
    blueprint: "II-D",
    skill: "Application",
    reference: "/textbooks/reg/business-law/debtor-creditor-relationships",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "summary",
        "Case Summary",
        p("**In re Stavros Droste, Chapter 7**\n**Summary prepared by the debtor's lawyer, December 1, 2026**"),
        table(
          ["Item", "Detail"],
          [
            ["Petition", "Voluntary petition under Chapter 7, filed on June 29, 2026"],
            ["Credit counseling", "Completed on May 20, 2026"],
            ["Debts", "Primarily consumer debts (see *Schedule of Debts*)"],
            ["Income, for the means test", "$58,000 a year. The state median for a household of one is $66,500."],
            ["House", "Worth $310,000, with a mortgage of $265,000. Payments are current."],
            ["State homestead exemption", "Up to $60,000 of equity in the debtor's home"],
            ["Earlier bankruptcy", "Chapter 7 petition filed in June 2015, with a discharge on October 14, 2015"],
            ["Discharge in this case", "Granted on October 6, 2026"],
          ],
          { widths: [210, null] },
        ),
      ),
      exhibit(
        "debts",
        "Schedule of Debts",
        p("**Stavros Droste: debts listed with the court, June 29, 2026 (other than the mortgage)**"),
        table(
          ["Creditor", "Amount ($)", "Notes"],
          [
            ["Gantry Auto Finance", "11,900", "Loan secured by the debtor's car, which is worth $13,000"],
            ["Pinnace Credit Union", "14,300", "Credit card, unsecured"],
            ["Crestlake Bank", "8,700", "Credit card, unsecured"],
            ["Valley Regional Hospital", "22,600", "Medical bills, unsecured"],
            ["Student loans", "31,000", "First payment was due in 2014. The debtor has not asked the court for a hardship ruling."],
            ["IRS, 2021 income tax", "4,100", "Return due April 18, 2022, and filed on time. The tax was assessed in June 2022."],
            ["IRS, 2025 income tax", "6,200", "Return due April 15, 2026, and filed on time"],
            [
              "Skylark Consumer Finance",
              "18,000",
              "Personal loan made in 2025. Skylark filed a timely complaint, and the court found that the debtor obtained the loan by giving Skylark a false written statement of income.",
            ],
            ["Danae Droste, former spouse", "5,400", "Child support arrears"],
          ],
          { widths: [200, 90, null], align: ["left", "right", "left"] },
        ),
      ),
      exhibit(
        "events",
        "Events After Filing",
        p("**In re Stavros Droste: log of events after June 29, 2026**"),
        table(
          ["Date", "Event"],
          [
            ["July 2, 2026", "Crestlake Bank, which had sued the debtor in May over its credit card, asks the state court to go ahead with the case."],
            ["July 8, 2026", "Valley Regional Hospital sends the debtor's employer a court order to garnish wages."],
            ["July 10, 2026", "Danae Droste asks the state agency to collect the child support arrears."],
            [
              "September 10, 2026",
              "The debtor signs an agreement to reaffirm the Gantry car loan. The debtor's lawyer signs the required declaration, and the agreement is filed with the court the same day.",
            ],
            ["October 6, 2026", "The court grants the discharge."],
            [
              "October 20, 2026",
              "The debtor signs an agreement to reaffirm the Pinnace credit card, in order to keep using it. Pinnace files it with the court.",
            ],
            [
              "November 17, 2026",
              "A cousin of the debtor dies. The will leaves the debtor $25,000, which the executor expects to pay in February 2027.",
            ],
          ],
          { widths: [160, null] },
        ),
        p("From June 29 through November 30, 2026, the debtor earned $19,400 of wages for work done in that period."),
      ),
    ],
    body: [
      p(
        "The lawyer who represents Stavros Droste in a Chapter 7 bankruptcy has engaged your CPA firm to explain what the case means for Droste's finances. A staff accountant has drafted the letter below, and you must check it against the exhibits before the lawyer sees it. The case is under federal bankruptcy law, and the state's own exemptions apply.",
      ),
      p(REVISE),
      review(
        "letter",
        rfields(
          ["To:", "Stavros Droste"],
          ["From:", "Oakhurst Vane CPAs"],
          ["Date:", "December 4, 2026"],
          ["Subject:", "Your finances after Chapter 7 (DRAFT)"],
        ),
        rp("Your lawyer has asked us to explain what your bankruptcy case means for your income, your property, and the debts you still owe."),
        rp(
          "**Your chapter.** You filed under Chapter 7, which is a liquidation. ",
          segment(
            "means-test",
            "Your income is below the state median, so the means test did not keep you out of Chapter 7.",
            [
              "Your debts are mainly consumer debts, so Chapter 7 was open to you only because your debts are more than you own.",
              "The means test does not matter in your case, because it applies only to businesses that file under Chapter 7.",
            ],
            "original",
            "An individual with primarily consumer debts must pass the means test only if the individual's income is above the state median. Droste's $58,000 is below the $66,500 median, so nothing presumes an abuse of Chapter 7. Insolvency is not required, and the test is aimed at individuals, not businesses.",
          ),
          " ",
          segment(
            "plan",
            "You must also pay your creditors from your future wages under a plan that lasts three to five years.",
            [
              "You must also propose a plan of reorganization, and you stay in control of your property as debtor in possession.",
              "You must also pay your creditors from your future wages until the debts you listed are paid in full.",
            ],
            "delete",
            "A plan paid from future income over three to five years belongs to Chapter 13, and a plan of reorganization belongs to Chapter 11. In Chapter 7, the trustee sells the nonexempt property, and the debtor's later wages stay out of the case. No version of this sentence is true here, so it should go.",
          ),
        ),
        rp(
          "**Collection efforts.** ",
          segment(
            "stay",
            "Your filing stopped Crestlake's lawsuit, the hospital's garnishment, and the collection of child support for your former spouse.",
            [
              "Your filing stopped Crestlake's lawsuit and the hospital's garnishment, but not the collection of child support for your former spouse.",
              "Your filing stopped the hospital's garnishment, but not Crestlake's lawsuit, which it had started before you filed.",
              "Your filing stopped none of the three, because the automatic stay protects only the property that secures a debt.",
            ],
            "Your filing stopped Crestlake's lawsuit and the hospital's garnishment, but not the collection of child support for your former spouse.",
            "Filing a petition creates an automatic stay that halts most collection efforts, including lawsuits already under way and wage garnishments. It does not stop the collection of domestic support obligations, so the state agency may go on collecting the $5,400 of child support.",
          ),
        ),
        rp(
          "**Your house.** ",
          segment(
            "homestead",
            "Your $45,000 of equity is within the state's $60,000 homestead exemption, so the trustee may not sell the house to pay your unsecured creditors.",
            [
              "Your house is worth more than the state's $60,000 homestead exemption, so the trustee may sell it and pay the excess to your unsecured creditors.",
              "Your house became the trustee's property for good when you filed, because a homestead exemption applies only in Chapter 13.",
            ],
            "original",
            "The exemption covers equity, not the whole value of the house. Droste's equity is $310,000 - $265,000 = $45,000, which is under the $60,000 limit, so all of it is exempt. An individual in Chapter 7 keeps exempt property.",
          ),
        ),
        rp(
          "**Money you have received or expect.** ",
          segment(
            "estate",
            "The $19,400 of wages you earned after filing belongs to the bankruptcy estate, but the $25,000 your cousin left you is yours to keep.",
            [
              "The $19,400 of wages you earned after filing is yours to keep, but the $25,000 your cousin left you belongs to the bankruptcy estate.",
              "The $19,400 of wages you earned after filing and the $25,000 your cousin left you both belong to the bankruptcy estate.",
              "The $19,400 of wages you earned after filing and the $25,000 your cousin left you are both yours to keep.",
            ],
            "The $19,400 of wages you earned after filing is yours to keep, but the $25,000 your cousin left you belongs to the bankruptcy estate.",
            "Wages for work done after filing stay out of a Chapter 7 estate. An inheritance comes in if the debtor becomes entitled to it within 180 days after filing. The cousin died on November 17, 141 days after June 29, so the $25,000 goes to the trustee, even though it will be paid later.",
          ),
        ),
        rp(
          "**Debts that remain.** Your discharge released you from the hospital bills and the Crestlake card. ",
          segment(
            "student-loans",
            "It also released you from your student loans, because they first came due more than seven years before you filed.",
            [
              "It did not release you from your student loans, which you would owe unless the court found that repaying them is an undue hardship.",
              "It did not release you from your student loans, which can never be discharged in bankruptcy for any reason.",
            ],
            "It did not release you from your student loans, which you would owe unless the court found that repaying them is an undue hardship.",
            "Most student loans survive a discharge unless repaying them would impose an undue hardship on the debtor. The age of the loan does not matter. Droste has not asked the court for a hardship ruling, so the $31,000 is still owed.",
          ),
          " ",
          segment(
            "taxes",
            "You also still owe your income tax for both 2021 and 2025, because income tax is never discharged.",
            [
              "You also still owe your income tax for 2025, but your income tax for 2021 was discharged.",
              "You also still owe your income tax for 2021, but your income tax for 2025 was discharged.",
              "You no longer owe your income tax for either 2021 or 2025, because neither debt is secured.",
            ],
            "You also still owe your income tax for 2025, but your income tax for 2021 was discharged.",
            "Income tax is not dischargeable if the return was due within three years before filing. The 2025 return was due on April 15, 2026, inside that period. The 2021 return was due on April 18, 2022, more than four years before June 29, 2026, and was honest and filed on time, so that tax was discharged.",
          ),
          " ",
          segment(
            "larch",
            "You also still owe Skylark Consumer Finance, because the court found that you obtained its loan with a false statement.",
            [
              "You no longer owe Skylark Consumer Finance, because its loan was unsecured and you listed it with the court.",
              "You still owe every debt you listed, because the false statement you gave Skylark cancels your whole discharge.",
            ],
            "original",
            "A debt obtained by fraud or false pretenses is not dischargeable, and the court found that Droste gave Skylark a false written statement of income. The finding keeps that one debt alive. It does not undo the discharge the court granted for the other debts.",
          ),
        ),
        rp(
          "**Agreements to keep paying.** You reaffirmed your car loan, so you must pay Gantry the $11,900 as if there had been no bankruptcy. ",
          segment(
            "rescind",
            "Your right to rescind that agreement ended on October 6, 2026, the day of your discharge.",
            [
              "Your right to rescind that agreement ended on November 9, 2026, 60 days after it was filed.",
              "Your right to rescind that agreement ends on December 5, 2026, 60 days after your discharge.",
              "Your right to rescind that agreement lasts until you make the final payment on the car.",
            ],
            "Your right to rescind that agreement ended on November 9, 2026, 60 days after it was filed.",
            "A debtor may rescind a reaffirmation agreement until the discharge or 60 days after the agreement is filed with the court, whichever is later. It was filed on September 10, 2026, and 60 days later is November 9, which is after the October 6 discharge.",
          ),
          " ",
          segment(
            "tollgate",
            "You also reaffirmed your Pinnace card, so you must pay its $14,300 balance.",
            [
              "Your agreement with Pinnace is not enforceable, because you made it after your discharge.",
              "Your agreement with Pinnace is not enforceable, because the card is unsecured.",
            ],
            "Your agreement with Pinnace is not enforceable, because you made it after your discharge.",
            "A reaffirmation agreement is enforceable only if it was made before the discharge was granted. The discharge came on October 6 and Droste signed on October 20, so the $14,300 stays discharged. An unsecured debt can be reaffirmed, so the lack of collateral is not the reason.",
          ),
        ),
        rp("Please call us, or your lawyer, if anything in this letter is unclear."),
      ),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00074",
    title: "Basis of securities: lots, splits, stock dividends, reinvestment, and returns of capital",
    blueprint: "III-A",
    skill: "Application",
    reference: "/textbooks/reg/property-transactions/determination-of-basis",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "trades",
        "Trade Confirmations",
        p("**Elspeth Rainsford: individual brokerage account at Oldcastle Securities**\n**Every purchase and sale since the account was opened**"),
        table(
          ["Trade date", "Security", "Trade", "Price per share ($)", "Commission ($)"],
          [
            ["March 12, 2019", "Calderbrook Timber common", "Bought 400 shares", "24.00", "40"],
            ["May 6, 2020", "Brackendale Rail common", "Bought 300 shares", "59.80", "60"],
            ["October 19, 2021", "Pinemarten Power common", "Bought 500 shares", "32.90", "50"],
            ["August 5, 2022", "Calderbrook Timber common", "Bought 200 shares", "39.00", "40"],
            ["February 7, 2023", "Hawksworth Foods common", "Bought 2,000 shares", "19.00", "80"],
            ["June 22, 2026", "Calderbrook Timber common", "Sold 1,000 shares", "30.00", "50"],
          ],
          { widths: [130, 210, 160, 130, 130], align: ["left", "left", "left", "right", "right"] },
        ),
        p(
          "**Oldcastle's note.** When a customer sells part of a holding, we treat the shares bought first as sold first, unless the customer names other shares before the trade settles. Rainsford named no shares for the June 22, 2026, sale.",
        ),
      ),
      exhibit(
        "actions",
        "Corporate Action Notices",
        p("**Notices sent to shareholders, in date order**"),
        ol(
          "**Calderbrook Timber, April 3, 2023.** Two-for-one split of the common stock. Each holder has two shares for every share held before.",
          "**Pinemarten Power, December 11, 2023.** A 10% stock dividend, paid in common stock to every holder of common stock. No holder could choose cash.",
          "**Brackendale Rail, September 9, 2024.** A stock dividend of one share of new nonconvertible preferred stock for every six shares of common, paid to every holder of common stock. No holder could choose cash. Right after the distribution, the common traded at $55 a share and the preferred at $110 a share.",
          "**Hawksworth Foods, May 15, 2026.** A dividend of $0.52 a share. Each holder could choose cash or new common shares worth $26 each. Elspeth Rainsford chose shares and received 40 of them.",
        ),
        p("The first three distributions were not taxable to the holders. The value of the Hawksworth shares was taxable as a dividend."),
      ),
      exhibit(
        "distributions",
        "Dividends and Direct Holdings",
        p("**Elspeth Rainsford: 2026 dividends in the Oldcastle account, from Form 1099-DIV (other than the Hawksworth dividend)**"),
        table(
          ["Security", "Box 1a, total ordinary dividends ($)", "Box 3, nondividend distributions ($)"],
          [
            ["Pinemarten Power common (550 shares)", "1,100", "825"],
            ["Brackendale Rail common and preferred", "940", "0"],
          ],
          { widths: [320, 220, 220], align: ["left", "right", "right"] },
        ),
        p("**Shares held directly with the companies' own transfer agents**"),
        table(
          ["Holding", "Record"],
          [
            [
              "Ravenscar Water common",
              "600 shares bought in 2010 for $12,000. Every dividend was reinvested in more shares: $4,310 from 2010 through 2025, $190 on March 2, 2026, and $195 on June 1, 2026. All of these dividends were taxable. On September 14, 2026, Rainsford sold every share for $27,400, after commissions. The agent's Form 1099-B leaves the basis blank and notes \"Original cost: $12,000.\"",
            ],
            [
              "Owlsgate Royalty Corp. common",
              "Bought in 2016 for $5,200. Nondividend distributions through 2025 came to $4,500. For 2026, Form 1099-DIV shows $0 in box 1a and $1,000 in box 3. No shares have been sold.",
            ],
          ],
          { widths: [210, null] },
        ),
      ),
    ],
    body: [
      p(
        "Elspeth Rainsford, a new client, has never kept a record of the basis of any investment. You are preparing Rainsford's 2026 Form 1040 and a basis schedule for the client's files. All of the shares were bought for cash and are held for investment.",
      ),
      p(
        "**Part 1.** For each holding in column A, enter in column B its total adjusted basis on December 31, 2026. Enter whole numbers. If the basis is zero, enter 0.",
      ),
      grid("basis", [560, 260], [
        [head("Holding on December 31, 2026"), head("Total adjusted basis ($)")],
        [
          cell("Calderbrook Timber common, 200 shares"),
          num(
            3920,
            "The first lot was sold in full, so the 200 shares left come from the 2022 lot. That lot cost 200 × $39 + $40 = $7,840. After the split, the same $7,840 covers 400 shares, or $19.60 each, so 200 shares have a basis of $3,920.",
          ),
        ],
        [
          cell("Pinemarten Power common, 550 shares"),
          num(
            15675,
            "The cost was 500 × $32.90 + $50 = $16,500. The nontaxable stock dividend spreads that basis over 550 shares but does not change the total. The $825 nondividend distribution is a return of capital, which reduces it: $16,500 - $825 = $15,675.",
          ),
        ],
        [
          cell("Brackendale Rail common, 300 shares"),
          num(
            13500,
            "The cost was 300 × $59.80 + $60 = $18,000. A nontaxable dividend in another class of stock divides that basis by the relative values after the distribution. The common was worth 300 × $55 = $16,500 of a total of $22,000, or 75%, so it keeps 75% × $18,000 = $13,500.",
          ),
        ],
        [
          cell("Brackendale Rail preferred, 50 shares"),
          num(
            4500,
            "The preferred takes its share of the old basis. It was worth 50 × $110 = $5,500 of the $22,000 total, or 25%, so its basis is 25% × $18,000 = $4,500. Its $5,500 value would be the basis only if the stock dividend had been taxable.",
          ),
        ],
        [
          cell("Hawksworth Foods common, the 40 shares received on May 15, 2026"),
          num(
            1040,
            "The choice of cash made this stock dividend taxable. Shares received in a taxable stock dividend take a basis equal to the value included in income: 40 × $26 = $1,040. The basis of the 2,000 original shares stays as it was.",
          ),
        ],
        [
          cell("Owlsgate Royalty Corp. common"),
          num(
            0,
            "Earlier returns of capital had already cut the basis to $5,200 - $4,500 = $700. The $1,000 distributed in 2026 reduces it to zero. Basis cannot go below zero, and the rest of the distribution is gain instead.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Enter in column B the amount of each item in column A for Rainsford's 2026 return. Enter whole numbers.",
      ),
      grid("sales", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Calderbrook Timber: basis of the 1,000 shares sold"),
          num(
            13560,
            "Rainsford named no shares, so the oldest are treated as sold first. All 800 shares from the 2019 lot are sold, with a basis of 400 × $24 + $40 = $9,640. The other 200 come from the 2022 lot at $19.60 each, or $3,920. The total is $13,560.",
          ),
        ],
        [
          cell("Calderbrook Timber: gain on the sale"),
          num(
            16390,
            "The selling commission reduces the amount realized: 1,000 × $30 - $50 = $29,950. The gain is $29,950 - $13,560 = $16,390. Commissions on purchases are already in the basis.",
          ),
        ],
        [
          cell("Ravenscar Water: basis of all the shares sold"),
          num(
            16695,
            "Each reinvested dividend was taxed and then used to buy more shares, so it adds to basis. The total is $12,000 + $4,310 + $190 + $195 = $16,695. The transfer agent's note shows only the original cost.",
          ),
        ],
        [
          cell("Ravenscar Water: gain on the sale"),
          num(
            10705,
            "The gain is the net proceeds minus the full basis: $27,400 - $16,695 = $10,705. Using the original cost of $12,000 would tax the reinvested dividends a second time.",
          ),
        ],
        [
          cell("Owlsgate Royalty Corp.: capital gain from the 2026 distribution"),
          num(
            300,
            "A nondividend distribution is tax free only until the basis reaches zero. The basis before the distribution was $700, so $1,000 - $700 = $300 is capital gain in 2026, even though no shares were sold.",
          ),
        ],
      ]),
      p(
        "**Part 3.** Select in column B how the holding period of each group of shares in column A is measured. " + ANY_TIMES,
      ),
      grid("holding", [380, 440], [
        [head("Shares"), head("Holding period")],
        [
          cell("Brackendale Rail preferred, received on September 9, 2024"),
          holding(
            "It includes the time Rainsford held the original shares",
            "Shares received in a nontaxable stock dividend take part of the old shares' basis, and the holding period of the old shares comes with it. The preferred is treated as held since the common was bought in May 2020.",
          ),
        ],
        [
          cell("Hawksworth Foods common, received on May 15, 2026"),
          holding(
            "It starts when Rainsford received or bought the new shares",
            "A taxable stock dividend is treated like cash used to buy the new shares. Their basis is their value on that day, and their holding period starts then, not when the original shares were bought in 2023.",
          ),
        ],
        [
          cell("Ravenscar Water shares bought with the dividend of March 2, 2026"),
          holding(
            "It starts when Rainsford received or bought the new shares",
            "A reinvested dividend is a purchase, and each purchase has its own holding period. These shares were held only from March to September 2026, so their part of the gain is short-term, although the 2010 shares were held for years.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00075",
    title: "Fringe benefits: taxable amounts and Form W-2 wages for three hotel employees",
    blueprint: "IV-A",
    skill: "Application",
    reference: "/textbooks/reg/taxation-of-individuals/gross-income",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "register",
        "Payroll Register",
        p("**Thistlemoor Hotels Inc.**\n**Year-to-date totals, December 31, 2026**"),
        table(
          ["", "Aldous Merriden", "Briony Lockhaven", "Florian Adair"],
          [
            ["Position", "General manager", "Sales director", "Night auditor"],
            ["Salary, before any reductions ($)", "92,000", "118,000", "54,000"],
            ["Salary put into the 401(k) plan, traditional ($)", "7,360", "0", "2,700"],
            ["Salary put into the 401(k) plan, Roth ($)", "0", "9,440", "0"],
            ["Employee's health premiums, paid from salary through the cafeteria plan, pretax ($)", "3,600", "4,200", "0"],
            ["Health premiums paid by Thistlemoor ($)", "10,800", "12,600", "6,300"],
          ],
          { widths: [330, 150, 150, 150], align: ["left", "right", "right", "right"] },
        ),
        p("The salaries do not include any of the items in the *Benefits File*. Payroll has not yet decided which of those items are wages."),
      ),
      exhibit(
        "benefits",
        "Benefits File",
        p("**Thistlemoor Hotels Inc.**\n**Benefits and reimbursements provided in 2026**"),
        ol(
          "**Merriden: moving costs.** The company transferred Merriden to its hotel in Tucson in February and reimbursed $6,500 of the cost of moving the family's belongings there, on receipts.",
          "**Merriden: education.** Under its written educational assistance program, the company paid $4,000 of tuition for a master's degree in history and $2,700 on Merriden's own student loans. The degree has nothing to do with the job.",
          "**Merriden: apartment.** Merriden lives in an apartment inside the hotel, with a rental value of $18,000 a year. The employment contract requires it, so that the general manager can deal with emergencies at any hour.",
          "**Lockhaven: parking.** The company paid a garage near its downtown office $415 a month, all year, for Lockhaven's parking space.",
          "**Lockhaven: child care.** Under its written dependent care plan, the company paid a day care center $9,300 for the care of Lockhaven's four-year-old, so that Lockhaven could work. Lockhaven files as head of household.",
          "**Lockhaven: family vacation.** Lockhaven reserved two rooms at a Thistlemoor resort for a week in July. Guests paid $2,000 for the same rooms. Under the employee discount program, Lockhaven paid $1,100.",
          "**Adair: bicycle.** The company reimbursed Adair $40 a month, all year, for the cost of commuting by bicycle.",
          "**Adair: standby rooms.** On five nights, Adair stayed free at other Thistlemoor hotels under a program open to all employees. A room is given only at 9 p.m. or later, when it would otherwise stay empty, and the extra cost to the hotel is trivial. Guests paid $220 a night for rooms like these.",
        ),
      ),
      exhibit(
        "limits",
        "2026 Limits",
        p("**Amounts an employer may exclude from wages for 2026**"),
        table(
          ["Benefit", "Limit"],
          [
            ["Dependent care assistance", "$7,500 a year ($3,750 if married filing separately)"],
            ["Educational assistance program", "$5,250 a year"],
            ["Qualified parking", "$340 a month"],
            ["Transit passes and commuter vans, combined", "$340 a month"],
            ["Employee discount on services", "20% of the price charged to customers"],
            ["Employee discount on goods", "The employer's gross profit percentage × the price charged to customers"],
          ],
          { widths: [330, null] },
        ),
        p("The Social Security wage base for 2026 is $184,500."),
      ),
    ],
    body: [
      p(
        "Thistlemoor Hotels Inc. owns and runs a chain of hotels. Your firm is preparing its 2026 Forms W-2 and must first decide how much of each benefit counts as wages. None of the three employees is an owner, an officer, or a highly compensated employee, and all of Thistlemoor's written plans meet the requirements of the Internal Revenue Code.",
      ),
      p(
        "**Part 1.** Using the *Benefits File* and the *2026 Limits*, enter in column B the amount of each benefit in column A that is included in the employee's gross income for 2026. Enter whole numbers. If no amount is included, enter 0.",
      ),
      grid("taxable", [560, 260], [
        [head("Benefit"), head("Included in income ($)")],
        [
          cell("Merriden: moving costs"),
          num(
            6500,
            "The exclusion for moving expense reimbursements now covers only members of the Armed Forces and certain intelligence-community employees. OBBBA ended it permanently for everyone else, so the whole $6,500 is wages, even though it repaid actual costs.",
          ),
        ],
        [
          cell("Merriden: education"),
          num(
            1450,
            "Payments on an employee's student loans count toward the same $5,250 limit as tuition. The two payments total $4,000 + $2,700 = $6,700, so $6,700 - $5,250 = $1,450 is wages. The degree has nothing to do with the job, so the extra cannot be excluded as a working condition fringe.",
          ),
        ],
        [
          cell("Merriden: apartment"),
          num(
            0,
            "Lodging is excluded when it is on the employer's premises, is for the employer's convenience, and must be accepted as a condition of the job. The apartment is inside the hotel, and the contract requires Merriden to live there to handle emergencies.",
          ),
        ],
        [
          cell("Lockhaven: parking"),
          num(
            900,
            "Employer-paid parking near work is excluded only up to $340 a month in 2026. The excess is $415 - $340 = $75 a month, or 12 × $75 = $900 for the year.",
          ),
        ],
        [
          cell("Lockhaven: child care"),
          num(
            1800,
            "Dependent care assistance is excluded up to $7,500 a year starting in 2026. Lockhaven files as head of household, so the full limit applies, and $9,300 - $7,500 = $1,800 is wages.",
          ),
        ],
        [
          cell("Lockhaven: family vacation"),
          num(
            500,
            "The rooms were reserved, so this is an employee discount and not a no-additional-cost service. The discount was $2,000 - $1,100 = $900. On services, only 20% of the customer price is excluded, or $400, which leaves $900 - $400 = $500.",
          ),
        ],
        [
          cell("Adair: bicycle"),
          num(
            480,
            "Bicycle commuting reimbursements are taxable, because OBBBA ended that exclusion permanently. The limit for transit passes does not cover them. The total is 12 × $40 = $480.",
          ),
        ],
        [
          cell("Adair: standby rooms"),
          num(
            0,
            "The rooms are a no-additional-cost service. Thistlemoor sells rooms to customers in the line of business Adair works in, these rooms would have stayed empty, and giving them cost almost nothing. That exclusion has no dollar limit.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Using the *Payroll Register* and your answers in Part 1, enter the amounts that belong in box 1 (wages, tips, other compensation) and box 3 (Social Security wages) of each employee's 2026 Form W-2. Enter whole numbers.",
      ),
      grid("boxes", [340, 240, 240], [
        [head("Employee"), head("Box 1 ($)"), head("Box 3 ($)")],
        [
          cell("Aldous Merriden"),
          num(
            88990,
            "Box 1 leaves out traditional 401(k) deferrals and pretax health premiums, and it adds the taxable benefits. That is $92,000 - $7,360 - $3,600 + $6,500 + $1,450 = $88,990. The premiums the company paid are excluded and never enter the computation.",
          ),
          num(
            96350,
            "Traditional 401(k) deferrals are still subject to Social Security tax, so box 3 does not subtract them. Premiums paid through a cafeteria plan stay out of both boxes. Box 3 is $92,000 - $3,600 + $6,500 + $1,450 = $96,350.",
          ),
        ],
        [
          cell("Briony Lockhaven"),
          num(
            117000,
            "Roth 401(k) deferrals are made from pay that is taxed now, so they do not reduce box 1. The pretax premiums do, and the three taxable benefits are added: $118,000 - $4,200 + $900 + $1,800 + $500 = $117,000.",
          ),
          num(
            117000,
            "Nothing separates the two boxes here. The pretax premiums reduce both, the Roth deferrals reduce neither, and the taxable benefits enter both, so box 3 is also $117,000. That is below the $184,500 wage base.",
          ),
        ],
        [
          cell("Florian Adair"),
          num(
            51780,
            "Adair's traditional 401(k) deferrals come out of box 1, and the taxable bicycle reimbursement goes in: $54,000 - $2,700 + $480 = $51,780.",
          ),
          num(
            54480,
            "The $2,700 of traditional 401(k) deferrals is still subject to Social Security tax, so it stays in box 3: $54,000 + $480 = $54,480.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00076",
    title: "Retirement income: pension, annuity, IRA distributions, and taxable Social Security benefits",
    blueprint: "IV-A",
    skill: "Application",
    reference: "/textbooks/reg/taxation-of-individuals/gross-income",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "forms",
        "2026 Information Returns",
        p("**Dorothea and Ottmar Pemberley: Forms 1099 and SSA-1099 for 2026**"),
        table(
          ["Form and payer", "Recipient", "What it shows"],
          [
            ["1099-R, Westmere Mills Pension Trust", "Ottmar", "Gross distribution $20,800 (eight payments of $2,600). Taxable amount not determined."],
            ["1099-R, Summerlee Life, annuity", "Dorothea", "Gross distribution $7,500. Taxable amount not determined."],
            ["1099-R, Aylward Trust, traditional IRA", "Ottmar", "Gross distribution $15,000. Taxable amount not determined."],
            ["1099-R, Aylward Trust, Roth IRA", "Ottmar", "Gross distribution $12,000"],
            ["1099-R, Bramcote Bank, traditional IRA", "Dorothea", "Gross distribution $14,000. Taxable amount not determined."],
            ["1099-INT, Bramcote Bank", "Both", "Box 1, interest income: $1,680. Box 8, tax-exempt interest: $2,400."],
            ["SSA-1099", "Dorothea", "Box 5, net benefits for 2026: $25,200"],
            ["SSA-1099", "Ottmar", "Box 5, net benefits for 2026: $10,800"],
          ],
          { widths: [270, 100, null] },
        ),
      ),
      exhibit(
        "records",
        "Retirement Account Records",
        ul(
          "**Pension.** Ottmar worked for Westmere Mills, whose qualified plan started to pay $2,600 a month, for Ottmar's life only, on May 1, 2026. Ottmar was 66. Ottmar's own after-tax contributions to the plan came to $23,100, and none of them has been recovered.",
          "**Annuity.** Dorothea bought the Summerlee annuity in 2019 with $90,000 of after-tax savings. It pays $7,500 a year for life, starting in 2019. Dorothea's life expectancy from the IRS table was 20 years when the payments began.",
          "**Ottmar's IRAs.** Ottmar has made $24,000 of nondeductible contributions to traditional IRAs and has never taken a distribution before 2026. The Aylward traditional IRA was worth $120,000 on December 31, 2026. A second traditional IRA, at another bank, was worth $65,000. The Roth IRA, opened in 2012, was worth $48,000.",
          "**Dorothea's IRA.** All contributions were deducted. Of the $14,000 distributed in 2026, Dorothea had Bramcote Bank send $5,000 straight to the Gable Street Food Bank, a public charity, and took the other $9,000 in cash. Dorothea was 72 when both payments were made.",
        ),
        p("**Simplified Method, payments for one life**"),
        table(
          ["Age when the pension starts", "Number of expected monthly payments"],
          [
            ["55 or under", "360"],
            ["56 to 60", "310"],
            ["61 to 65", "260"],
            ["66 to 70", "210"],
            ["71 or over", "160"],
          ],
          { widths: [280, 280], align: ["left", "right"] },
        ),
      ),
      exhibit(
        "email",
        "Email from Ottmar's Sibling",
        fields(
          ["From:", "Tobiah Pemberley"],
          ["Sent:", "January 12, 2027"],
          ["Subject:", "My own withdrawals in 2026"],
        ),
        p(
          "Ottmar says you can help me too. I turned 56 in February 2026, and in March I was laid off by Coldstream Glass after 14 years. I had to live on savings, so I took three amounts out in 2026. All of the money in these accounts was pretax, and none of it went back in.",
        ),
        ol(
          "$30,000 in May from the Coldstream Glass 401(k), for living expenses.",
          "$8,000 in August from my traditional IRA. It paid my child's tuition at the state university for the fall.",
          "$12,000 in October, to replace my roof. It came from the 401(k) of Ingleton Tools, a job I left in 2011, when I was 41.",
        ),
      ),
    ],
    body: [
      p(
        "You are preparing the 2026 joint return of Dorothea and Ottmar Pemberley, who are both retired. They have no income other than the items in the exhibits and no adjustments to income. Ottmar's younger sibling, Tobiah, files a separate return as a single taxpayer.",
      ),
      p(
        "**Part 1.** Using the *2026 Information Returns* and the *Retirement Account Records*, enter in column B the taxable amount of each distribution in column A. Enter whole numbers. If an amount is zero, enter 0.",
      ),
      grid("distributions", [560, 260], [
        [head("Distribution"), head("Taxable amount for 2026 ($)")],
        [
          cell("Westmere Mills pension (Ottmar)"),
          num(
            19920,
            "Ottmar was 66 when the pension began, so the Simplified Method divides the after-tax contributions by 210 expected payments: $23,100 ÷ 210 = $110 of each payment is tax free. Eight payments return 8 × $110 = $880, which leaves $20,800 - $880 = $19,920.",
          ),
        ],
        [
          cell("Summerlee Life annuity (Dorothea)"),
          num(
            3000,
            "The expected return is $7,500 × 20 years = $150,000, so the exclusion ratio is $90,000 ÷ $150,000 = 60%. Of the 2026 payments, 60% × $7,500 = $4,500 is a return of the cost, and $7,500 - $4,500 = $3,000 is income.",
          ),
        ],
        [
          cell("Aylward Trust traditional IRA (Ottmar)"),
          num(
            13200,
            "The $24,000 of basis is spread over all of Ottmar's traditional IRAs: $120,000 + $65,000 at year-end, plus the $15,000 distributed, or $200,000. The tax-free part is $15,000 × $24,000 ÷ $200,000 = $1,800, so $13,200 is taxable. The Roth IRA stays out of the ratio.",
          ),
        ],
        [
          cell("Aylward Trust Roth IRA (Ottmar)"),
          num(
            0,
            "This is a qualified Roth distribution, because the account had been open for at least five years and Ottmar was over 59½. It is entirely tax free, earnings included.",
          ),
        ],
        [
          cell("Bramcote Bank traditional IRA (Dorothea)"),
          num(
            9000,
            "The $5,000 went straight from the bank to a public charity, and Dorothea was over 70½, so it is a qualified charitable distribution that stays out of income. The $9,000 taken in cash is fully taxable, because this IRA has no basis.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Enter in column B each amount needed to report the couple's Social Security benefits. For married couples filing jointly, the base amounts are $32,000 and $44,000. Enter whole numbers.",
      ),
      grid("benefits", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Adjusted gross income before any Social Security benefits"),
          num(
            46800,
            "This is the sum of the taxable distributions and the taxable interest: $19,920 + $3,000 + $13,200 + $0 + $9,000 + $1,680 = $46,800. Tax-exempt interest is not part of it.",
          ),
        ],
        [
          cell("Provisional income"),
          num(
            67200,
            "Provisional income is AGI before the benefits, plus tax-exempt interest, plus half of the benefits. The benefits are $25,200 + $10,800 = $36,000. The total is $46,800 + $2,400 + $18,000 = $67,200.",
          ),
        ],
        [
          cell("Taxable Social Security benefits"),
          num(
            25720,
            "Provisional income is above $44,000, so two pieces are added: 85% × ($67,200 - $44,000) = $19,720, plus the smaller of half the benefits ($18,000) or $6,000. That gives $25,720, which is less than the ceiling of 85% × $36,000 = $30,600.",
          ),
        ],
        [
          cell("Adjusted gross income"),
          num(
            72520,
            "The couple has no adjustments, so AGI is their total income: $46,800 + $25,720 = $72,520. The tax-exempt interest and the other $10,280 of benefits are left out.",
          ),
        ],
      ]),
      p(
        "**Part 3.** Using the *Email from Ottmar's Sibling*, select in column B how each of Tobiah's 2026 withdrawals in column A is taxed. " +
          ANY_TIMES,
      ),
      grid("tobiah", [380, 440], [
        [head("Withdrawal"), head("Federal income tax treatment")],
        [
          cell("$30,000 from the Coldstream Glass 401(k)"),
          early(
            "Taxable, and the 10% additional tax does not apply",
            "The money was pretax, so all of it is income. The 10% additional tax does not apply to a distribution from an employer's plan after the employee leaves that employer in or after the year of turning 55. Tobiah left Coldstream at 56.",
          ),
        ],
        [
          cell("$8,000 from the traditional IRA"),
          early(
            "Taxable, and the 10% additional tax does not apply",
            "The withdrawal is income, but the 10% additional tax does not apply to an IRA distribution used for a child's higher education expenses. That exception covers IRAs only and would not have worked for a 401(k).",
          ),
        ],
        [
          cell("$12,000 from the Ingleton Tools 401(k)"),
          early(
            "Taxable, and the 10% additional tax applies",
            "The separation exception looks at the employer whose plan pays. Tobiah left Ingleton at 41, long before the year of turning 55, so that exception fails, and a new roof is not an exception. The withdrawal is income and costs another 10% × $12,000 = $1,200.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00077",
    title: "Reviewing a draft Form 1040 against source documents and the client's notes",
    blueprint: "IV-A",
    skill: "Analysis",
    reference: "/textbooks/reg/taxation-of-individuals/how-to-review-form-1040",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "draft",
        "Draft Return",
        p("**Ferelith Tideswell, single**\n**2026 Form 1040, amounts entered by the preparer (DRAFT)**"),
        table(
          ["Line", "Item", "Draft ($)"],
          [
            ["1a", "Wages", "91,500"],
            ["2a", "Tax-exempt interest", "640"],
            ["2b", "Taxable interest", "1,470"],
            ["3a", "Qualified dividends", "2,100"],
            ["3b", "Ordinary dividends", "3,110"],
            ["7a", "Capital gain", "7,080"],
            ["9", "Total income", "103,160"],
            ["10", "Adjustments to income (from Schedule 1)", "0"],
            ["11a", "Adjusted gross income", "103,160"],
            ["12e", "Itemized deductions (from Schedule A)", "21,720"],
            ["15", "Taxable income", "81,440"],
          ],
          { widths: [60, 380, 160], align: ["left", "left", "right"] },
        ),
        p("**Schedule A in the draft**"),
        table(
          ["Item", "Draft ($)"],
          [
            ["State and local taxes", "10,000"],
            ["Home mortgage interest", "9,420"],
            ["Gifts to charity", "2,300"],
            ["Total", "21,720"],
          ],
          { widths: [440, 160], align: ["left", "right"] },
        ),
      ),
      exhibit(
        "forms",
        "Source Documents",
        p("**Form W-2, Rushmere Instruments Inc.**"),
        table(
          ["Box", "Amount ($)"],
          [
            ["1, wages, tips, other compensation", "84,300"],
            ["3 and 5, Social Security wages and Medicare wages", "91,500"],
            ["12, code D", "7,200"],
            ["12, code V", "5,200"],
            ["12, code DD", "9,640"],
            ["17, state income tax", "4,900"],
          ],
          { widths: [440, 160], align: ["left", "right"] },
        ),
        p("**Form 1099-INT, Stanmoor Bank**"),
        table(
          ["Box", "Amount ($)"],
          [
            ["1, interest income", "1,780"],
            ["2, early withdrawal penalty", "310"],
            ["8, tax-exempt interest", "640"],
          ],
          { widths: [440, 160], align: ["left", "right"] },
        ),
        p("**Form 1099-DIV, Lindale Brokerage**"),
        table(
          ["Box", "Amount ($)"],
          [
            ["1a, total ordinary dividends", "2,750"],
            ["1b, qualified dividends", "2,100"],
            ["2a, total capital gain distributions", "480"],
            ["3, nondividend distributions", "360"],
          ],
          { widths: [440, 160], align: ["left", "right"] },
        ),
        p("**Form 1099-B, Lindale Brokerage**"),
        table(
          ["Security", "Acquired", "Sold", "Proceeds ($)", "Cost or other basis ($)"],
          [["Rushmere Instruments, 400 shares", "February 10, 2026", "November 16, 2026", "14,600", "8,000"]],
          { widths: [220, 130, 140, 110, 160], align: ["left", "left", "left", "right", "right"] },
        ),
      ),
      exhibit(
        "notes",
        "Client Notes",
        p("**Notes from the meeting with Ferelith Tideswell, February 8, 2027**"),
        ul(
          "On February 10, 2026, Tideswell exercised a nonqualified option to buy 400 Rushmere shares at $20 each. They were worth $33 each that day. Rushmere granted the option in 2023. These are the shares sold in November.",
          "The $360 of nondividend distributions came from a fund that Tideswell bought in 2022 for $6,000. There have been no others.",
          "In 2026, Tideswell paid $5,800 of real estate tax on the home and, in April, $1,200 of state income tax due with the 2025 state return.",
          "Mortgage interest on the home was $9,420 on a loan of $240,000, all of it used to buy the home.",
          "Tideswell gave $2,300 in cash to public charities and has a written acknowledgment for each gift.",
          "Medical bills not covered by insurance were $1,900.",
        ),
        p("**2026 amounts from the firm's tax guide**"),
        table(
          ["Item", "Amount"],
          [
            ["Standard deduction, single", "$16,100"],
            ["Limit on the deduction for state and local taxes", "$40,400, reduced only when modified AGI is over $505,000"],
            ["Cash gifts to charity, for a taxpayer who itemizes", "Only the part above 0.5% of AGI is deductible"],
            ["Medical expenses", "Only the part above 7.5% of AGI is deductible"],
          ],
          { widths: [330, null] },
        ),
      ),
    ],
    body: [
      p(
        "A seasonal preparer has drafted the 2026 Form 1040 of Ferelith Tideswell, who is single, 41, and has no dependents. You are reviewing the draft against the source documents before the return is filed. The documents are correct, and all of the amounts on them are for 2026.",
      ),
      p(
        "**Part 1.** For each line in column A, enter in column B the amount that belongs on the line, and select in column C what is wrong with the draft amount, if anything. If the draft is right, enter the draft amount. Enter whole numbers. " +
          ANY_TIMES,
      ),
      grid("lines", [250, 170, 400], [
        [head("Line"), head("Correct amount ($)"), head("Problem with the draft")],
        [
          cell("1a, Wages"),
          num(
            84300,
            "Line 1a takes box 1 of Form W-2, $84,300. Box 1 is already reduced by the $7,200 of 401(k) deferrals and already includes the $5,200 of option income shown with code V, so nothing is added or subtracted.",
          ),
          draftError(
            "It uses a box that includes 401(k) deferrals",
            "The draft shows $91,500, which is box 5. Medicare wages are higher than box 1 by the $7,200 of 401(k) deferrals (code D), because deferrals are subject to payroll taxes but not to income tax now.",
          ),
        ],
        [
          cell("2a, Tax-exempt interest"),
          num(
            640,
            "Line 2a reports the tax-exempt interest in box 8 of Form 1099-INT, $640. The line gives information only and does not enter total income.",
          ),
          draftError(
            "No error: the draft amount is right",
            "The draft shows the $640 from box 8 on the line made for it and does not add it to total income. Nothing needs to change.",
          ),
        ],
        [
          cell("2b, Taxable interest"),
          num(
            1780,
            "Line 2b takes all of the interest in box 1 of Form 1099-INT, $1,780. The bank's penalty for cashing in a certificate of deposit early does not reduce it. The penalty is deducted elsewhere.",
          ),
          draftError(
            "It subtracts an amount that belongs on Schedule 1",
            "The draft shows $1,780 - $310 = $1,470, so it netted the early withdrawal penalty against the interest. The penalty is an adjustment to income on Schedule 1, and the interest is reported in full.",
          ),
        ],
        [
          cell("3b, Ordinary dividends"),
          num(
            2750,
            "Line 3b takes box 1a of Form 1099-DIV, $2,750. The qualified dividends in box 1b are part of that amount and go on line 3a as well, where the draft has them right.",
          ),
          draftError(
            "It includes a return of capital",
            "The draft shows $2,750 + $360 = $3,110. The $360 in box 3 is a nondividend distribution, which reduces the basis of the fund from $6,000 to $5,640. It is not income until the basis is used up.",
          ),
        ],
        [
          cell("7a, Capital gain"),
          num(
            1880,
            "The basis of the option shares is their value at exercise, 400 × $33 = $13,200, so the gain is $14,600 - $13,200 = $1,400. The $480 of capital gain distributions in box 2a also belongs here: $1,400 + $480 = $1,880.",
          ),
          draftError(
            "It uses a basis that leaves out pay already taxed",
            "The draft shows $14,600 - $8,000 + $480 = $7,080, so it includes the capital gain distributions but copies the broker's basis. That basis is only the price paid. The $5,200 of option income was taxed as wages and must be added to it.",
          ),
        ],
      ]),
      p("**Part 2.** Enter in column B the correct amount of each item in column A, after all of your corrections. Enter whole numbers."),
      grid("totals", [560, 260], [
        [head("Item"), head("Correct amount ($)")],
        [
          cell("Line 10, Adjustments to income"),
          num(
            310,
            "The early withdrawal penalty in box 2 of Form 1099-INT is an adjustment to income, deductible whether or not the taxpayer itemizes. The draft shows no adjustments. Nothing else in the file is one.",
          ),
        ],
        [
          cell("Line 11a, Adjusted gross income"),
          num(
            90400,
            "Total income is $84,300 + $1,780 + $2,750 + $1,880 = $90,710. Subtracting the $310 adjustment leaves AGI of $90,400. The tax-exempt interest stays out.",
          ),
        ],
        [
          cell("Line 12e, Itemized deductions"),
          num(
            23168,
            "State and local taxes are $4,900 + $1,200 + $5,800 = $11,900, all allowed, because the limit is now $40,400 and not $10,000. Mortgage interest is $9,420. Gifts are $2,300 - 0.5% × $90,400 = $1,848. The total is $23,168. Medical bills are below 7.5% of AGI.",
          ),
        ],
        [
          cell("Line 15, Taxable income"),
          num(
            67232,
            "Itemizing beats the $16,100 standard deduction, so taxable income is $90,400 - $23,168 = $67,232. The draft's $81,440 was too high by $14,208.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00078",
    title: "Corporate tax liability: interest limit, credits, estimated payments, and balance due",
    blueprint: "V-B-1",
    skill: "Application",
    reference: "/textbooks/reg/taxation-of-entities/c-corporation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "workpaper",
        "Tax Provision Workpaper",
        p("**Skelmere Optics Inc.**\n**Taxable income before business interest expense, 2026**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Gross profit", "8,940,000"],
            ["Interest income on business accounts", "60,000"],
            ["Operating expenses other than those below", "(5,040,000)"],
            ["Depreciation", "(610,000)"],
            ["Amortization", "(45,000)"],
            ["Taxable income before business interest expense", "3,305,000"],
          ],
          { widths: [480, 180], align: ["left", "right"] },
        ),
        p("**Business interest expense**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Paid or accrued in 2026", "1,360,000"],
            ["Disallowed in 2025 and carried forward", "40,000"],
          ],
          { widths: [480, 180], align: ["left", "right"] },
        ),
        ul(
          "Average annual gross receipts for 2023 through 2025 were $47 million. The small business threshold for 2026 is $32 million.",
          "Skelmere has no net operating loss, received no dividends, and made no charitable contributions.",
          "Operating expenses already reflect every adjustment that the research credit requires.",
        ),
      ),
      exhibit(
        "credits",
        "Credit Schedule",
        p("**Skelmere Optics Inc.**\n**Information for the 2026 credits**"),
        p("**Foreign tax credit.** Skelmere has one foreign branch, and all of its foreign income is in one category."),
        table(
          ["Item", "Amount ($)"],
          [
            ["Foreign-source taxable income, after its share of all deductions", "415,000"],
            ["Foreign income tax paid", "97,000"],
          ],
          { widths: [480, 180], align: ["left", "right"] },
        ),
        p("**Research credit.** Skelmere uses the alternative simplified method, whose rate is 14%."),
        table(
          ["Year", "Qualified research expenses ($)"],
          [
            ["2023", "900,000"],
            ["2024", "1,000,000"],
            ["2025", "1,100,000"],
            ["2026", "1,450,000"],
          ],
          { widths: [240, 260], align: ["left", "right"] },
        ),
        p("**General business credit.** Unused research credits of $160,000 were carried forward from 2025. The research credit is the only general business credit Skelmere has."),
      ),
      exhibit(
        "payments",
        "Tax Payment History",
        p("**Skelmere Optics Inc.**\n**Taxable income and total tax reported in earlier years**"),
        table(
          ["Year", "Taxable income ($)", "Total tax after credits ($)"],
          [
            ["2023", "640,000", "61,300"],
            ["2024", "1,180,000", "118,400"],
            ["2025", "890,000", "70,000"],
          ],
          { widths: [160, 220, 260], align: ["left", "right", "right"] },
        ),
        p("**Estimated tax paid for 2026**"),
        table(
          ["Date", "Amount ($)"],
          [
            ["April 15, 2026", "17,500"],
            ["June 15, 2026", "20,225"],
            ["September 15, 2026", "20,225"],
            ["December 15, 2026", "20,225"],
          ],
          { widths: [240, 180], align: ["left", "right"] },
        ),
        p("Each earlier year was a full 12-month year. Skelmere uses neither the annualized income method nor the seasonal method for its installments."),
      ),
    ],
    body: [
      p(
        "Skelmere Optics Inc. is a calendar-year domestic C corporation that makes lenses in the United States and sells them through a branch in Canada as well. You are preparing its 2026 Form 1120. The corporate tax rate is 21%, and Skelmere is not subject to the corporate alternative minimum tax or any other tax.",
      ),
      p(
        "**Part 1.** Enter in column B the amount of each item in column A for 2026. The items follow the order of the computation. Enter whole numbers.",
      ),
      grid("liability", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Business interest expense deducted"),
          num(
            1230000,
            "The limit is business interest income plus 30% of adjusted taxable income (ATI). ATI leaves out interest income and adds back depreciation and amortization: $3,305,000 - $60,000 + $610,000 + $45,000 = $3,900,000. The limit is $60,000 + $1,170,000 = $1,230,000, which is less than the $1,400,000 available.",
          ),
        ],
        [
          cell("Taxable income"),
          num(
            2075000,
            "Only the interest that the limit allows is deducted: $3,305,000 - $1,230,000 = $2,075,000. The starting figure is already after depreciation and amortization, which were added back only to find the limit.",
          ),
        ],
        [
          cell("Income tax before credits"),
          num(435750, "A C corporation pays a flat 21% on all of its taxable income: 21% × $2,075,000 = $435,750."),
        ],
        [
          cell("Foreign tax credit"),
          num(
            87150,
            "The credit cannot exceed the U.S. tax on the foreign income. Foreign income is $415,000 ÷ $2,075,000 = 20% of taxable income, so the limit is 20% × $435,750 = $87,150. That is less than the $97,000 of foreign tax paid.",
          ),
        ],
        [
          cell("Research credit earned in 2026"),
          num(
            133000,
            "The method gives 14% of the 2026 expenses above half of the average for the three years before. That average is $1,000,000, so the credit is 14% × ($1,450,000 - $500,000) = $133,000.",
          ),
        ],
        [
          cell("General business credit used in 2026"),
          num(
            267700,
            "Tax after the foreign tax credit is $435,750 - $87,150 = $348,600. The credit cannot exceed that amount minus 25% of the part above $25,000: $348,600 - 25% × $323,600 = $267,700. The credits available, $133,000 + $160,000 = $293,000, are more than that.",
          ),
        ],
        [
          cell("Total tax after credits"),
          num(80900, "Both credits come off the tax before credits: $435,750 - $87,150 - $267,700 = $80,900."),
        ],
      ]),
      p(
        "**Part 2.** Using the *Tax Payment History* exhibit, enter in column B the amount of each item in column A. For the installments, enter the smallest payment that avoids an underpayment penalty. Enter whole numbers.",
      ),
      grid("estimates", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("First required installment, due April 15, 2026"),
          num(
            17500,
            "Skelmere is a large corporation, because its taxable income was at least $1 million in one of the three years before 2026 (2024). A large corporation may still base its first installment on the prior year's tax, if that is less: 25% × $70,000 = $17,500.",
          ),
        ],
        [
          cell("Second required installment, due June 15, 2026"),
          num(
            22950,
            "A large corporation must base the later installments on the current year's tax, 25% × $80,900 = $20,225. It must also make up what it saved on the first one: $20,225 - $17,500 = $2,725. The second installment is $20,225 + $2,725 = $22,950, so the June payment fell short.",
          ),
        ],
        [
          cell("Tax due with the 2026 return, before any penalty or interest"),
          num(
            2725,
            "The four payments come to $17,500 + 3 × $20,225 = $78,175, so $80,900 - $78,175 = $2,725 is still due by April 15, 2027.",
          ),
        ],
      ]),
      p("**Part 3.** Select in column B where each amount that Skelmere could not use in 2026 may be carried. " + ANY_TIMES),
      grid("carryovers", [430, 390], [
        [head("Amount not used in 2026"), head("Carryover")],
        [
          cell("Business interest expense above the limit"),
          carryover(
            "Forward without limit, and not back",
            "Interest that the limit disallows is treated as paid in the next year, and it carries forward indefinitely. For 2026, that is $1,400,000 - $1,230,000 = $170,000. There is no carryback.",
          ),
        ],
        [
          cell("Foreign income tax above the foreign tax credit limit"),
          carryover(
            "Back 1 year, then forward 10 years",
            "Foreign tax above the credit limit is carried back one year and then forward ten. For 2026, that is $97,000 - $87,150 = $9,850. It can be used only in a year in which the limit is higher than the foreign tax.",
          ),
        ],
        [
          cell("General business credit above the limit"),
          carryover(
            "Back 1 year, then forward 20 years",
            "An unused general business credit is carried back one year and then forward twenty. For 2026, that is $293,000 - $267,700 = $25,300. The ten-year period belongs to the foreign tax credit.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00079",
    title: "S corporation: benefits, pay, and distributions for owners who work in the business",
    blueprint: "V-C-2",
    skill: "Application",
    reference: "/textbooks/reg/taxation-of-entities/s-corporation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "register",
        "Shareholder Register",
        p("**Halewood Cabinetry Inc.**\n**Common stock, 1,000 shares outstanding throughout 2026**"),
        table(
          ["Shareholder", "January 1 to March 31", "April 1 to December 31"],
          [
            ["Matthias Halewood", "600 shares", "980 shares"],
            ["Casper Nyland", "380 shares", "None (sold to Matthias Halewood on March 31)"],
            ["Leif Rosvold", "20 shares", "20 shares"],
          ],
          { widths: [220, 230, null] },
        ),
        p("**Family relationships.** Cosima Halewood is Matthias's spouse, and Rolf Halewood is Matthias's sibling. Nyland and Rosvold are not related to each other or to the Halewoods."),
      ),
      exhibit(
        "payroll",
        "Payroll and Benefits Summary",
        p("**Halewood Cabinetry Inc.**\n**Full-time employees listed by name, 2026**"),
        table(
          ["Employee", "Job", "Salary ($)", "Health premiums ($)", "Group-term life premiums ($)"],
          [
            ["Matthias Halewood", "President", "96,000", "19,200", "540"],
            ["Cosima Halewood", "Bookkeeper", "38,000", "0", "180"],
            ["Rolf Halewood", "Shop foreman", "61,000", "9,000", "120"],
            ["Leif Rosvold", "Cabinetmaker", "52,000", "9,000", "96"],
            ["Casper Nyland", "Sales manager", "84,000", "9,000", "240"],
          ],
          { widths: [170, 130, 120, 150, 170], align: ["left", "left", "right", "right", "right"] },
        ),
        ul(
          "The corporation pays all of the premiums, under plans that cover every full-time employee. The salaries do not include the premiums.",
          "Matthias's health coverage is a family plan that covers Cosima too. No one listed can join a health plan of another employer.",
          "Each employee has $50,000 of group-term life insurance. The premiums equal the cost of that coverage under the IRS table.",
          "No one listed puts salary into a retirement plan.",
        ),
      ),
      exhibit(
        "income",
        "Income Statement",
        p("**Halewood Cabinetry Inc.**\n**Year ended December 31, 2026, as recorded by the bookkeeper**"),
        table(
          ["Account", "Amount ($)"],
          [
            ["Net sales", "2,140,000"],
            ["Interest income on a savings account", "3,200"],
            ["Cost of goods sold", "(1,162,000)"],
            ["Salaries of the five employees listed by name", "(331,000)"],
            ["Wages of other employees", "(142,000)"],
            ["Health premiums, for the five listed", "(46,200)"],
            ["Group-term life premiums, for the five listed", "(1,176)"],
            ["Payroll taxes", "(38,000)"],
            ["Rent", "(96,000)"],
            ["Utilities, supplies, and other deductible expenses", "(41,624)"],
            ["Business meals with customers", "(6,000)"],
            ["Cash gifts to public charities", "(5,000)"],
            ["Fine paid to the city for a fire code violation", "(1,500)"],
            ["Distributions to shareholders", "(90,000)"],
            ["Net income", "182,700"],
          ],
          { widths: [480, 180], align: ["left", "right"] },
        ),
        p("The meals meet every requirement for a deduction, subject to the usual 50% limit."),
      ),
      exhibit(
        "email",
        "Email from President",
        fields(
          ["From:", "Matthias Halewood"],
          ["Sent:", "January 20, 2027"],
          ["Subject:", "Two ideas for 2027"],
        ),
        ol(
          "I would cut my salary from $96,000 to $24,000 and take the other $72,000 as distributions. I would keep doing the same full-time job. Running a shop like this one pays about $95,000 in our area.",
          "The corporation would buy lunch every day for Rolf and me and serve it in the shop. We are the only two who can take urgent orders, and those come in over the lunch hour, so we have to be there.",
        ),
      ),
    ],
    body: [
      p(
        "Halewood Cabinetry Inc. is a calendar-year S corporation. Your firm is preparing its 2026 Forms W-2 and Form 1120-S, and its president has also asked about two ideas for 2027. All of the salaries paid in 2026 were reasonable for the work done.",
      ),
      p(
        "**Part 1.** For each employee in column A, select in column B whether the person is a more-than-2% shareholder for 2026, and why. Then enter in column C the amount to report in box 1 (wages, tips, other compensation) of the person's Form W-2. Enter whole numbers. " +
          ANY_TIMES,
      ),
      grid("owners", [190, 440, 190], [
        [head("Employee"), head("More-than-2% shareholder?"), head("Box 1 ($)")],
        [
          cell("Matthias Halewood"),
          twoPercent(
            "Yes: owned more than 2% directly on every day of 2026",
            "Matthias held 600 of the 1,000 shares until March 31 and 980 after that, far more than 2% on every day of the year. No one else's shares are needed to reach the result.",
          ),
          num(
            115740,
            "A more-than-2% shareholder is treated like a partner for fringe benefits, so the premiums the corporation pays are wages. That covers both the health and the group-term life premiums: $96,000 + $19,200 + $540 = $115,740.",
          ),
        ],
        [
          cell("Cosima Halewood"),
          twoPercent(
            "Yes: is treated as owning a relative's shares",
            "Cosima holds no shares, but the 2% test looks through the family. An individual is treated as owning the stock of a spouse, so Cosima is treated as owning Matthias's shares.",
          ),
          num(
            38180,
            "As a more-than-2% shareholder, Cosima has no exclusion for group-term life insurance, not even for the first $50,000 of coverage. Box 1 is $38,000 + $180 = $38,180. The family health premiums are already in Matthias's wages.",
          ),
        ],
        [
          cell("Rolf Halewood"),
          twoPercent(
            "No: is not treated as owning a relative's shares",
            "A person is treated as owning the stock of a spouse, children, grandchildren, and parents, but not the stock of a sibling. Rolf holds no shares and is not treated as owning Matthias's, so Rolf is an ordinary employee for fringe benefits.",
          ),
          num(
            61000,
            "The premiums are tax-free fringe benefits for an employee who is not a more-than-2% shareholder. Employer-paid health insurance is excluded, and so is the cost of the first $50,000 of group-term life coverage. Box 1 is the salary alone, $61,000.",
          ),
        ],
        [
          cell("Leif Rosvold"),
          twoPercent(
            "No: owned exactly 2%, which is not enough",
            "Rosvold held 20 of 1,000 shares all year, which is exactly 2%. The rule reaches only a person who owns more than 2%, so Rosvold is treated like any other employee.",
          ),
          num(
            52000,
            "Both benefits stay tax free for an employee who does not own more than 2% of the stock. Box 1 is the salary alone, $52,000.",
          ),
        ],
        [
          cell("Casper Nyland"),
          twoPercent(
            "Yes: owned more than 2% directly on some days of 2026",
            "Nyland held 38% of the stock until March 31. Owning more than 2% on any day of the corporation's year is enough, so selling every share did not change Nyland's status for 2026.",
          ),
          num(
            93240,
            "The status applies for the whole year, so all of the year's premiums are wages and not only those paid before the sale: $84,000 + $9,000 + $240 = $93,240.",
          ),
        ],
      ]),
      p("**Part 2.** Enter in column B the amount of each item in column A for 2026. Enter whole numbers."),
      grid("amounts", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Halewood Cabinetry's ordinary business income on Form 1120-S"),
          num(
            279000,
            "Start from net income of $182,700. Add back the distributions ($90,000), the fine ($1,500), and half of the meals ($3,000), which are not deductible. Add back the gifts ($5,000) and take out the interest income ($3,200), which are separately stated. The result is $279,000. All of the premiums are deductible.",
          ),
        ],
        [
          cell("Matthias Halewood's deduction for self-employed health insurance on Form 1040"),
          num(
            19200,
            "A more-than-2% shareholder whose health premiums are included in W-2 wages may deduct them as self-employed health insurance if no other employer's plan is available. The $19,200 is therefore income and a deduction. The life insurance premiums get no such deduction.",
          ),
        ],
      ]),
      p("**Part 3.** Using the *Email from President* exhibit, select in column B the result of each idea in column A."),
      grid("ideas", [270, 550], [
        [head("Idea for 2027"), head("Result")],
        [
          cell("Cut the president's salary to $24,000 and take $72,000 as distributions"),
          pick(
            [
              "The IRS may treat part of the distributions as wages and collect payroll taxes.",
              "It works, because distributions shown on Schedule K-1 are never subject to payroll taxes.",
              "The corporation may deduct the $72,000 as if it were still salary.",
              "The $72,000 is taxed as a dividend, because it is more than the salary.",
            ],
            "The IRS may treat part of the distributions as wages and collect payroll taxes.",
            "An S corporation must pay reasonable compensation to a shareholder who works for it. The job is worth about $95,000, so a salary of $24,000 is far too low. The IRS may recharacterize distributions as wages, up to a reasonable salary, and assess the payroll taxes.",
          ),
        ],
        [
          cell("Serve lunch in the shop to the president and the foreman every day"),
          pick(
            [
              "The meals are tax free for Rolf, but they are wages for Matthias.",
              "The meals are tax free for both, because they are for the corporation's convenience.",
              "The meals are wages for both, because Rolf is related to Matthias.",
              "The meals are tax free for Matthias, but they are wages for Rolf.",
            ],
            "The meals are tax free for Rolf, but they are wages for Matthias.",
            "Meals on the employer's premises for its convenience are tax free to an employee. That exclusion does not reach a more-than-2% shareholder, who is treated like a partner. Matthias is one, and Rolf is not, because stock is not attributed between siblings.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-REG-00080",
    title: "Limited partnership: basis, amount at risk, and deductible losses of three partners",
    blueprint: "V-D-2",
    skill: "Application",
    reference: "/textbooks/reg/taxation-of-entities/limited-partnership",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "agreement",
        "Partnership Agreement Summary",
        p("**Stonebarrow Court LP**\n**Formed on January 5, 2026**"),
        table(
          ["Partner", "Kind of partner", "Share of profits, losses, and capital", "Cash contributed in 2026 ($)"],
          [
            ["Bertram Ilkley", "General partner", "20%", "80,000"],
            ["Ingram Sedgewick", "Limited partner", "50%", "200,000"],
            ["Hugo Lumsden", "Limited partner", "30%", "120,000"],
          ],
          { widths: [180, 170, 230, 200], align: ["left", "left", "right", "right"] },
        ),
        ul(
          "**Business.** The partnership bought an old warehouse, fitted it with cold rooms, and rents space in it to food companies under leases of three years or more.",
          "**Liability.** Under state law, the general partner is personally liable for the partnership's recourse debts. No limited partner is liable for any partnership debt, has guaranteed any, or must contribute more than the cash above.",
          "**Management.** Ilkley approves the tenants, sets the rents, and hires the contractors, which takes about four hours a week. The limited partners take no part in the business.",
          "**Allocations.** Every item is shared in the percentages above, and the allocations are respected for tax purposes. Nonrecourse debts are shared in proportion to profits.",
        ),
      ),
      exhibit(
        "statement",
        "Partnership Results and Debts",
        p("**Stonebarrow Court LP, 2026**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Rental real estate loss for 2026, after bonus depreciation on the cooling equipment", "(860,000)"],
            ["Cash distribution to Hugo Lumsden on December 1, 2026", "50,000"],
          ],
          { widths: [560, 180], align: ["left", "right"] },
        ),
        p("The loss is after two payments to partners for services: $18,000 to Ilkley for managing the building, and $4,000 to Lumsden for designing the partnership's sign and logo. Neither payment depends on the partnership's income."),
        p("**Debts on December 31, 2026**"),
        table(
          ["Debt", "Balance ($)", "Terms"],
          [
            ["Equipment loan, Aldgate Bank", "200,000", "Recourse"],
            ["Mortgage, Aldgate Bank", "400,000", "Nonrecourse. Secured by the land and the building. The bank has no other tie to the partnership or its partners."],
            ["Note to the seller of the warehouse", "300,000", "Nonrecourse. A second claim on the land and the building."],
          ],
          { widths: [250, 110, null], align: ["left", "right", "left"] },
        ),
        p("None of the debts can be converted into an ownership interest."),
      ),
      exhibit(
        "partners",
        "Partner Tax Information",
        p("**Other 2026 tax facts, from the partners' own records**"),
        table(
          ["Partner", "Facts"],
          [
            ["Bertram Ilkley", "Works full time as an engineer for an unrelated company. Modified AGI is $130,000, before any loss from Stonebarrow Court. Has no other passive activity."],
            ["Ingram Sedgewick", "Has $45,000 of net income from another partnership, in which Sedgewick is a passive investor, and $62,000 of dividends and interest. Has no other passive activity. Modified AGI is $390,000."],
            ["Hugo Lumsden", "Has a salary of $88,000 and $9,000 of dividends. Has no other passive activity. Modified AGI is $97,000."],
          ],
          { widths: [180, null] },
        ),
        p(
          "**The rental allowance.** An individual who owns at least 10% of a rental real estate activity and actively participates in it may deduct up to $25,000 of its losses against nonpassive income. The $25,000 is reduced by 50% of modified AGI above $100,000.",
        ),
      ),
    ],
    body: [
      p(
        "Stonebarrow Court LP is a calendar-year limited partnership in its first year. Your firm is preparing the 2026 individual returns of its three partners, who are not related. None of them is a real estate professional, and none has losses carried over from earlier years.",
      ),
      p(
        "**Part 1.** For each partner in column A, enter the partner's outside basis (column B) and amount at risk (column C) at the end of 2026, after contributions, distributions, and debt but **before** the 2026 loss is taken into account. Enter whole numbers.",
      ),
      grid("limits", [300, 260, 260], [
        [head("Partner"), head("Outside basis ($)"), head("Amount at risk ($)")],
        [
          cell("Bertram Ilkley"),
          num(
            420000,
            "The recourse loan belongs to the general partner, who alone would have to pay it. The nonrecourse debts are shared by profits: 20% × ($400,000 + $300,000) = $140,000. With the cash, basis is $80,000 + $200,000 + $140,000 = $420,000.",
          ),
          num(
            360000,
            "Ilkley is at risk for the cash, the recourse loan, and 20% of the bank mortgage, which is qualified nonrecourse financing. That is $80,000 + $200,000 + $80,000 = $360,000. The $60,000 share of the seller's note is left out, because a loan from the seller of the property never qualifies.",
          ),
        ],
        [
          cell("Ingram Sedgewick"),
          num(
            550000,
            "A limited partner who is not liable for the recourse loan has no share of it but does share the nonrecourse debts. Basis is $200,000 + 50% × $700,000 = $550,000.",
          ),
          num(
            400000,
            "The bank mortgage counts as at risk, because it is from a commercial lender, is secured by the real estate, and was borrowed to hold it. The seller's note does not count. The amount at risk is $200,000 + 50% × $400,000 = $400,000.",
          ),
        ],
        [
          cell("Hugo Lumsden"),
          num(
            280000,
            "Distributions reduce basis before losses do. Basis is $120,000 - $50,000 + 30% × $700,000 = $280,000.",
          ),
          num(
            190000,
            "The distribution also reduces the amount at risk, and only the bank mortgage is added: $120,000 - $50,000 + 30% × $400,000 = $190,000.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each partner in column A, enter the part of the partner's share of the 2026 loss that is suspended by the at-risk rules (column B) and the amount of the loss the partner may deduct on the 2026 return (column C). Enter whole numbers. If an amount is zero, enter 0.",
      ),
      grid("losses", [300, 260, 260], [
        [head("Partner"), head("Suspended by at-risk rules ($)"), head("Deductible for 2026 ($)")],
        [
          cell("Bertram Ilkley"),
          num(
            0,
            "Ilkley's share of the loss is 20% × $860,000 = $172,000. That is less than both the $420,000 basis and the $360,000 at risk, so neither limit holds any of it back.",
          ),
          num(
            10000,
            "A rental loss is passive, and Ilkley has no passive income. But a general partner who owns 20% and approves tenants actively participates. The allowance is $25,000 - 50% × ($130,000 - $100,000) = $10,000. The other $162,000 is suspended as a passive loss.",
          ),
        ],
        [
          cell("Ingram Sedgewick"),
          num(
            30000,
            "Sedgewick's share of the loss is 50% × $860,000 = $430,000. Basis of $550,000 covers it, but the amount at risk is only $400,000, so $30,000 is suspended until Sedgewick has more at risk.",
          ),
          num(
            45000,
            "The $400,000 that passes the at-risk rules is a passive loss, which offsets only passive income. That is the $45,000 from the other partnership. Dividends and interest are portfolio income, and a limited partner cannot use the rental allowance.",
          ),
        ],
        [
          cell("Hugo Lumsden"),
          num(
            68000,
            "Lumsden's share of the loss is 30% × $860,000 = $258,000. Basis of $280,000 covers it, but only $190,000 is at risk, so $258,000 - $190,000 = $68,000 is suspended.",
          ),
          num(
            0,
            "The remaining $190,000 is a passive loss, and Lumsden has no passive income to absorb it. Modified AGI is below $100,000, but the rental allowance is closed to a limited partner. All of the $190,000 is suspended.",
          ),
        ],
      ]),
      p("**Part 3.** Select in column B the self-employment tax treatment of each payment in column A. " + ANY_TIMES),
      grid("services", [430, 390], [
        [head("Payment in 2026"), head("Treatment")],
        [
          cell("$18,000 to Ilkley for managing the building"),
          selfEmployment(
            "All of it is self-employment income",
            "The amount does not depend on the partnership's income, so it is a guaranteed payment for services, which is self-employment income to a general partner. It is not a share of the partnership's rent or a return of the cash Ilkley contributed.",
          ),
        ],
        [
          cell("$4,000 to Lumsden for designing the sign and logo"),
          selfEmployment(
            "All of it is self-employment income",
            "A limited partner's share of partnership income is generally not self-employment income, but a guaranteed payment for services the partner actually performed is. Being a limited partner does not protect this payment.",
          ),
        ],
      ]),
    ],
  },
];
