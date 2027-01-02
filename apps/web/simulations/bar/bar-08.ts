import type { TbsQuestion } from "@cpabear/core/simulation/types";
import {
  SCROLL,
  cell,
  cr,
  decimals,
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

/* ---- TBS-BAR-00071: credit terms, order size, supplier discounts -------- */

const PAYMENT_CHOICE = [
  "Take the discount, borrowing on the bank line to pay early",
  "Skip the discount and pay on the net due date",
  "Skip the discount and pay when the discount period ends",
];
const paymentChoice = picker(PAYMENT_CHOICE);

const workingCapitalTerms: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00071",
  title: "Working capital: longer credit terms, order size and safety stock, and supplier discounts",
  blueprint: "I-B-4",
  skill: "Analysis",
  reference: "/textbooks/bar/business-analysis-prospective/managing-receivables-inventory-and-payables",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "sales-memo",
      "Memo from Vice President of Sales",
      fields(
        ["To:", "Treasurer, Kelbrook Pump & Valve Inc."],
        ["From:", "Vice President of Sales"],
        ["Date:", "November 14, Year 2"],
        ["Subject:", "Proposal to offer net 60 terms in Year 3"],
      ),
      p(
        "Two competitors now sell on net 60 terms. I propose that we move all of our customers from net 30 to net 60 on January 1, Year 3. Here is what my team expects for a full year:",
      ),
      table(
        ["", "Net 30 (now)", "Net 60 (proposed)"],
        [
          ["Annual sales, all on credit", "$29,200,000", "15% higher"],
          ["Average collection period", "40 days", "65 days"],
          ["Bad debts", "1% of sales", "2% of all sales"],
          ["Annual collection costs", "$210,000", "$300,000"],
        ],
        { widths: [null, 170, 170], align: ["left", "right", "right"] },
      ),
      p(
        "The extra contribution margin is far more than the extra bad debts, so I recommend that we go ahead. Our credit manager is less sure. In the credit manager's view, some customers will take much longer than 65 days once they are given 60.",
      ),
    ),
    exhibit(
      "treasury-notes",
      "Treasury Department Notes",
      p("**Kelbrook Pump & Valve Inc.**\n**Assumptions for working capital decisions, Year 3**"),
      ul(
        "Variable costs are 75% of sales. Fixed costs of $4,900,000 a year would not change with the credit terms.",
        "We require a 12% pretax return on money tied up in receivables. We measure that investment at variable cost, not at selling price.",
        "Use a 365-day year for receivables, payables, and borrowing rates.",
        "**Bank line.** The stated interest rate is 7.8% a year. The bank requires a compensating balance equal to 10% of the amount borrowed, in an account that earns no interest. We would not otherwise keep that money at the bank. The unused part of the line is large enough to pay every supplier early.",
      ),
      p("**Two suppliers offer a discount for early payment. We now pay both on the net due date.**"),
      table(
        ["Supplier", "Terms", "Purchases, Year 3 forecast ($)"],
        [
          ["Axholme Castings", "2/10, net 40", "5,840,000"],
          ["Fossdyke Seals", "1/15, net 60", "2,190,000"],
        ],
        { widths: [null, 170, 230], align: ["left", "left", "right"] },
      ),
    ),
    exhibit(
      "stock-record",
      "Stock Record: Model 40 Pump",
      p("**Model 40 pump, purchased for resale**"),
      table(
        ["Item", "Data"],
        [
          ["Annual demand", "18,000 pumps, spread evenly over 300 selling days"],
          ["Purchase cost", "$100 a pump"],
          ["Cost to place, receive, and inspect one order", "$200"],
          ["Cost to hold one pump in stock for a year", "20% of purchase cost"],
          ["Current order size", "1,500 pumps"],
          ["Time from order to delivery", "8 selling days"],
          ["Cost of running short", "$8 a pump, for rush delivery of pumps on back order"],
        ],
        { widths: [330, null], align: ["left", "left"] },
      ),
      p("**Demand during the 8 days between order and delivery, from the last three years of sales**"),
      table(
        ["Demand (pumps)", "Probability"],
        [
          ["480", "60%"],
          ["540", "25%"],
          ["600", "10%"],
          ["660", "5%"],
        ],
        { widths: [200, 160], align: ["right", "right"] },
      ),
      p("Safety stock is held over and above normal demand for those 8 days. The warehouse can hold it in blocks of 60 pumps: 0, 60, 120, or 180."),
    ),
  ],
  body: [
    p(
      "Kelbrook Pump & Valve Inc. distributes industrial pumps and reports on a calendar-year basis. You are an analyst in the treasury department. The treasurer has asked you to evaluate one proposal for receivables, one inventory item, and two suppliers' terms for Year 3, using the exhibits above. Ignore income taxes.",
    ),
    p(
      "**Part 1.** Evaluate the proposal to sell on net 60 terms. In column B, enter the amount for each item in column A. Enter whole numbers. Enter a decrease in pretax income as a negative number, using a leading minus sign.",
    ),
    grid("credit", [560, 260], [
      [head("Item"), head("Amount")],
      [
        cell("Increase in annual contribution margin ($)"),
        num(
          1095000,
          "Fixed costs do not change, so each added sales dollar brings in 25 cents of contribution margin. Sales rise by 15% × $29,200,000 = $4,380,000, and $4,380,000 × 25% = $1,095,000.",
        ),
      ],
      [
        cell("Increase in annual bad debts ($)"),
        num(
          379600,
          "The 2% rate applies to all sales under the new terms, not only to the added sales. New bad debts are 2% × $33,580,000 = $671,600, against 1% × $29,200,000 = $292,000 now. The increase is $379,600.",
        ),
      ],
      [
        cell("Increase in the annual cost of carrying receivables ($)"),
        num(
          250200,
          "The longer terms apply to every customer, so the whole receivables balance changes. It rises from 40 × $80,000 = $3,200,000 to 65 × $92,000 = $5,980,000, or by $2,780,000. Kelbrook has invested only the variable cost, 75% of that, or $2,085,000. At 12%, the cost is $250,200.",
        ),
      ],
      [
        cell("Change in annual pretax income from the proposal ($)"),
        num(
          375200,
          "The added contribution margin has to cover all three added costs. Bad debts take $379,600, carrying receivables $250,200, and collection $300,000 - $210,000 = $90,000. $1,095,000 - $379,600 - $250,200 - $90,000 = $375,200.",
        ),
      ],
      [
        cell("Average collection period at which the proposal would add nothing to pretax income, if every other estimate holds (days, rounded to the nearest day)"),
        num(
          110,
          "Before the carrying cost, the proposal adds $1,095,000 - $379,600 - $90,000 = $625,400. That pays 12% on $625,400 ÷ 12% = $5,211,667 of added investment, on top of today's $3,200,000 × 75% = $2,400,000. The total, $7,611,667, is 75% of receivables of $10,148,889, which is 110 days of sales at $92,000 a day.",
        ),
      ],
    ]),
    p(
      "**Part 2.** Plan the stock of the Model 40 pump. In column B, enter the amount for each item in column A. Assume that Kelbrook will order the economic order quantity each time. Enter whole numbers.",
    ),
    grid("inventory", [560, 260], [
      [head("Item"), head("Amount")],
      [
        cell("Economic order quantity (pumps)"),
        num(
          600,
          "The economic order quantity balances the cost of ordering against the cost of holding. Holding one pump costs 20% × $100 = $20 a year. The square root of (2 × 18,000 × $200 ÷ $20) = the square root of 360,000 = 600 pumps.",
        ),
      ],
      [
        cell("Annual ordering and holding costs saved by ordering that quantity instead of the current order size, leaving out safety stock ($)"),
        num(
          5400,
          "Orders of 1,500 mean 12 orders at $200 = $2,400, and an average stock of 750 pumps at $20 = $15,000, for $17,400. Orders of 600 mean 30 × $200 = $6,000 and 300 × $20 = $6,000, for $12,000. The saving is $5,400.",
        ),
      ],
      [
        cell("Safety stock with the lowest total annual cost (pumps)"),
        num(
          120,
          "Add a block of safety stock only while it saves more rush delivery cost than the $1,200 (60 × $20) it costs to hold. With 30 orders a year at $8 a pump, expected shortages cost $8,640 with no safety stock, $2,880 with 60 pumps, $720 with 120, and nothing with 180. The second block saves $2,160, but the third saves only $720.",
        ),
      ],
      [
        cell("Reorder point, including that safety stock (pumps)"),
        num(
          600,
          "The reorder point covers normal demand until the order arrives, plus the safety stock. Kelbrook sells 18,000 ÷ 300 = 60 pumps a day, so it sells 60 × 8 = 480 while it waits. 480 + 120 = 600 pumps. It matches the order quantity only by coincidence.",
        ),
      ],
    ]),
    p(
      "**Part 3.** Decide how to pay the two suppliers. First, enter the effective annual interest rate on the bank line. Then, for each supplier, enter in column B the simple annual rate (without compounding) that Kelbrook pays by skipping the discount and paying on the net due date, and select in column C the lowest-cost way to pay. Enter each rate as a percentage to two decimal places (for 12.345%, enter 12.35).",
    ),
    grid("bank", [560, 260], [
      [head("Item"), head("Rate (%)")],
      [
        cell("Effective annual rate on money Kelbrook can use from the bank line"),
        num(
          8.67,
          "The effective rate is the interest divided by the money Kelbrook can use. For each $100 borrowed, it pays $7.80 of interest but can spend only $90, because $10 must stay on deposit. 7.8% ÷ (1 - 10%) = 8.67%.",
          decimals(2),
        ),
      ],
    ]),
    grid("suppliers", [260, 200, 360], [
      [head("Supplier"), head("Annual rate from skipping the discount (%)"), head("Lowest-cost way to pay")],
      [
        cell("Axholme Castings"),
        num(
          24.83,
          "Kelbrook gives up $2 to keep $98 for 30 more days, from day 10 to day 40. The rate for the period is 2 ÷ 98, and there are 365 ÷ 30 such periods in a year. 2/98 × 365/30 = 24.83%.",
          decimals(2),
        ),
        paymentChoice(
          PAYMENT_CHOICE[0],
          "Skipping the discount costs 24.83% a year, while the bank line costs 8.67%. Kelbrook should borrow, pay on day 10, and keep the 2% discount.",
        ),
      ],
      [
        cell("Fossdyke Seals"),
        num(
          8.19,
          "Kelbrook gives up $1 to keep $99 for 45 more days, from day 15 to day 60. 1/99 × 365/45 = 8.19%.",
          decimals(2),
        ),
        paymentChoice(
          PAYMENT_CHOICE[1],
          "The supplier's credit costs 8.19%, a little less than the 8.67% that the bank line really costs. Kelbrook should keep the money and pay on day 60. Comparing with the stated 7.8% would wrongly favor the discount. Paying on day 15 without the discount would give up 45 days of credit for nothing.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00072: cost behavior and joint costs ----------------------- */

const BEHAVIOR = ["Fixed", "Mixed", "Step-fixed", "Variable"];
const behavior = picker(BEHAVIOR);

const MEAL_LOSS = [
  "The meal should be dropped, because each month of meal production lowers the mill's operating income by the amount of the loss",
  "The loss comes from how the joint costs are divided; without the meal, the mill would lose its revenue and still bear those costs",
  "The meal should be pelletized, because at split-off its price does not cover the share of the joint costs that it causes",
  "The tons method overstates the month's joint costs, and the sales value method would lower the mill's total cost of goods sold",
];

const seedMill: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00072",
  title: "Cost behavior and joint costs: a seed mill's monthly budget and its two main products",
  blueprint: "I-A-3",
  skill: "Application",
  reference: "/textbooks/bar/business-analysis-historical/managerial-and-cost-accounting",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "cost-records",
      "Crushing Department Cost Records",
      p("**Thurgarton Seed Mills Inc.**\n**Crushing department costs, January through June, Year 2**"),
      table(
        ["Month", "Tons of seed crushed", "Sunflower seed ($)", "Building lease and depreciation ($)", "Shift supervision ($)", "Power and maintenance ($)"],
        [
          ["January", "4,200", "1,764,000", "96,000", "18,000", "89,500"],
          ["February", "3,600", "1,512,000", "96,000", "18,000", "90,400"],
          ["March", "4,800", "2,016,000", "96,000", "18,000", "106,300"],
          ["April", "5,400", "2,268,000", "96,000", "27,000", "127,000"],
          ["May", "6,000", "2,520,000", "96,000", "27,000", "124,000"],
          ["June", "5,100", "2,142,000", "96,000", "27,000", "112,600"],
        ],
        { widths: [null, 110, 130, 140, 130, 140], align: ["left", "right", "right", "right", "right", "right"] },
      ),
      p(
        "These are all of the department's costs. The mill can crush up to 6,000 tons a month. It adds a supervisor in any month in which it crushes more than 5,000 tons.",
      ),
    ),
    exhibit(
      "july-plan",
      "July Production Plan",
      p("**Thurgarton Seed Mills Inc.**\n**Plan for July, Year 2: 5,500 tons of sunflower seed**"),
      table(
        ["Output of the crushing process", "Yield", "Tons", "Price at split-off ($ per ton)"],
        [
          ["Crude oil", "42%", "2,310", "1,100"],
          ["Meal", "33%", "1,815", "350"],
          ["Hulls", "20%", "1,100", "34"],
          ["Moisture lost", "5%", "275", "None"],
          ["**Total**", "**100%**", "**5,500**", ""],
        ],
        { widths: [null, 110, 120, 200], align: ["left", "right", "right", "right"] },
      ),
      p(
        "The seed separates into oil, meal, and hulls at the end of crushing. The hulls are sold as animal bedding, and the mill pays $4 a ton to haul them to the buyer. The mill sells everything it produces in the same month and holds no inventory.",
      ),
    ),
    exhibit(
      "controller-email",
      "Email from Plant Controller",
      fields(
        ["From:", "Plant Controller, Thurgarton Seed Mills Inc."],
        ["To:", "Cost analyst"],
        ["Sent:", "June 28, Year 2"],
        ["Subject:", "July budget and two processing ideas"],
      ),
      p("For the July budget, please use the following:"),
      ol(
        "**Cost estimates.** Seed will cost the same per ton as in the first half of the year. Estimate power and maintenance with the high-low method. The lease, depreciation, and supervision will follow the pattern in the cost records.",
        "**Hulls.** We treat the hulls as a by-product. We record them at net realizable value when they are produced, and we deduct that value from the joint costs before we allocate the rest to oil and meal.",
        "**Refining the oil.** We could refine all of July's crude oil and sell it for $1,290 a ton. Refining would cost $130 a ton, plus $95,000 a month to rent a refining unit that we would not otherwise need. The accountants would also charge the refined oil with $60,000 of plant administration costs, which we pay whether or not we refine.",
        "**Pelletizing the meal.** We could turn all of July's meal into pellets and sell them for $392 a ton. Pelletizing would cost $48 a ton. There is no added fixed cost.",
      ),
      p("Neither idea would lose any tons in processing. The state pays no subsidy for either product."),
    ),
  ],
  body: [
    p(
      "Thurgarton Seed Mills Inc. crushes sunflower seed into crude oil and meal, its two main products. It is late June, Year 2. You are a cost analyst preparing the July budget and answering the plant controller's questions, using the exhibits above.",
    ),
    p(
      "**Part 1.** For each cost in column A, select in column B how the total cost behaves over the range of activity in the cost records. An option may be selected once, more than once, or not at all.",
    ),
    grid("behavior", [470, 350], [
      [head("Cost"), head("Behavior")],
      [
        cell("Sunflower seed"),
        behavior(
          "Variable",
          "The total changes in direct proportion to the tons crushed. In every month it is $420 a ton: $1,764,000 ÷ 4,200 in January and $2,520,000 ÷ 6,000 in May. A cost with a constant amount per unit is variable.",
        ),
      ],
      [
        cell("Shift supervision"),
        behavior(
          "Step-fixed",
          "Supervision stays at $18,000 up to 5,000 tons, then jumps to $27,000 when the mill adds a supervisor. Within each range it does not change with volume, so it is step-fixed rather than mixed.",
        ),
      ],
      [
        cell("Power and maintenance"),
        behavior(
          "Mixed",
          "The total rises with volume, but not in proportion. The cost is $25.11 a ton in February ($90,400 ÷ 3,600) and $20.67 in May ($124,000 ÷ 6,000). A cost per ton that falls as volume rises shows a fixed part spread over more tons, along with a variable part.",
        ),
      ],
    ]),
    p(
      "**Part 2.** In column B, enter each amount in column A for the July budget. Enter whole numbers.",
    ),
    grid("budget", [560, 260], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Power and maintenance: variable cost per ton"),
        num(
          14,
          "The high-low method uses the months with the highest and lowest activity, not the highest and lowest cost. Those are May (6,000 tons) and February (3,600 tons). ($124,000 - $90,400) ÷ (6,000 - 3,600) = $33,600 ÷ 2,400 = $14. April and January have the extreme costs, but not the extreme volumes.",
        ),
      ],
      [
        cell("Power and maintenance: fixed cost per month"),
        num(
          40000,
          "The fixed part is what remains after the variable part is taken out at either point. In May, $124,000 - ($14 × 6,000) = $40,000. February gives the same answer: $90,400 - ($14 × 3,600) = $40,000.",
        ),
      ],
      [
        cell("Total joint costs of crushing 5,500 tons"),
        num(
          2550000,
          "Everything spent before the products separate is a joint cost. Seed is 5,500 × $420 = $2,310,000. The lease and depreciation stay at $96,000. Supervision is $27,000, because July is above 5,000 tons. Power and maintenance is $40,000 + ($14 × 5,500) = $117,000. The total is $2,550,000.",
        ),
      ],
    ]),
    p(
      "**Part 3.** After deducting the value of the hulls, allocate July's budgeted joint costs to the two main products. In column B, enter the joint cost allocated to each product under the method in column A. Enter whole numbers.",
    ),
    grid("allocation", [560, 260], [
      [head("Product and method"), head("Joint cost allocated ($)")],
      [
        cell("Crude oil, by relative sales value at split-off"),
        num(
          2013600,
          "The hulls' net realizable value is 1,100 × ($34 - $4) = $33,000, which leaves $2,550,000 - $33,000 = $2,517,000 to allocate. The oil sells for 2,310 × $1,100 = $2,541,000 and the meal for 1,815 × $350 = $635,250, so the oil has 80% of the value. 80% × $2,517,000 = $2,013,600.",
        ),
      ],
      [
        cell("Meal, by tons produced"),
        num(
          1107480,
          "The two main products weigh 2,310 + 1,815 = 4,125 tons, and the meal is 44% of that. The hulls and the lost moisture take no share, because the hulls' value was already deducted. 44% × $2,517,000 = $1,107,480.",
        ),
      ],
    ]),
    p(
      "**Part 4.** For each idea in the plant controller's email, enter in column B the change in Thurgarton's July operating income compared with selling the product at split-off. Enter whole numbers. Enter a decrease as a negative number, using a leading minus sign.",
    ),
    grid("further", [560, 260], [
      [head("Idea"), head("Change in operating income ($)")],
      [
        cell("Refine the crude oil"),
        num(
          43600,
          "Compare only the revenue and the costs that refining adds. Revenue rises by ($1,290 - $1,100) × 2,310 = $438,900. Refining adds $130 × 2,310 = $300,300 and the $95,000 rental. $438,900 - $300,300 - $95,000 = $43,600. The joint costs and the $60,000 of administration are the same either way.",
        ),
      ],
      [
        cell("Pelletize the meal"),
        num(
          -10890,
          "Pelletizing adds $392 - $350 = $42 of revenue a ton but costs $48 a ton, so each ton loses $6. 1,815 × -$6 = -$10,890. The mill should sell the meal at split-off.",
        ),
      ],
    ]),
    p(
      "**Part 5.** With joint costs allocated by tons, the July budget would show a loss on the meal. Select the statement about that loss that the facts best support.",
    ),
    grid("loss", [300, 520], [
      [head("Question"), head("Answer")],
      [
        cell("What does the budgeted loss on the meal mean?"),
        pick(
          MEAL_LOSS,
          MEAL_LOSS[1],
          "The joint costs are incurred to crush the seed, and dropping the meal would not reduce them. The mill would simply give up $635,250 of revenue. The loss of $472,230 exists only because tons give the low-priced meal 44% of the cost. Either method allocates the same $2,517,000 in total.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00073: projected financial statements ---------------------- */

const BIGGEST_CAUSE = [
  "Slower collection of receivables",
  "Slower turnover of inventory",
  "A smaller addition to retained earnings",
  "Lower accounts payable and accrued liabilities",
  "The purchase of the new cutting line",
];

const REMEDY = [
  "Cancel the purchase of the cutting line",
  "Pay no dividends in Year 3",
  "Keep days sales outstanding at 40 days",
  "Hold inventory at 70 days of cost of goods sold",
];

const projection: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00073",
  title: "Projected financial statements: borrowing needed in a base case and a downside case",
  blueprint: "I-B-1",
  skill: "Application",
  reference: "/textbooks/bar/business-analysis-prospective/budgeting-forecasting-and-projection",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "year-2",
      "Year 2 Financial Statements",
      p("**Inglewhite Display Inc.**\n**Income statement, year ended December 31, Year 2**"),
      table(
        ["", "Year 2 ($)"],
        [
          ["Net sales", "36,500,000"],
          ["Cost of goods sold", "21,900,000"],
          ["**Gross profit**", "**14,600,000**"],
          ["Selling and administrative expenses, excluding depreciation", "10,680,000"],
          ["Depreciation", "900,000"],
          ["**Operating income**", "**3,020,000**"],
          ["Interest expense", "360,000"],
          ["Income tax expense", "665,000"],
          ["**Net income**", "**1,995,000**"],
        ],
        { widths: [null, 180], align: ["left", "right"] },
      ),
      p("**Balance sheet, December 31, Year 2**"),
      table(
        ["", "Year 2 ($)"],
        [
          ["Cash", "1,500,000"],
          ["Accounts receivable", "4,000,000"],
          ["Inventory", "4,500,000"],
          ["Property, plant, and equipment, net", "9,000,000"],
          ["**Total assets**", "**19,000,000**"],
          ["Accounts payable", "2,100,000"],
          ["Accrued liabilities", "730,000"],
          ["Revolving credit line", "0"],
          ["Term loan, 6%, due in full in Year 6", "6,000,000"],
          ["Common stock", "3,000,000"],
          ["Retained earnings", "7,170,000"],
          ["**Total liabilities and stockholders' equity**", "**19,000,000**"],
        ],
        { widths: [null, 180], align: ["left", "right"] },
      ),
    ),
    exhibit(
      "assumptions",
      "Planning Assumptions for Year 3",
      p("**Inglewhite Display Inc.**\n**Approved by the budget committee, December, Year 2**"),
      table(
        ["Driver", "Base case", "Downside case"],
        [
          ["Growth in net sales over Year 2", "8%", "None"],
          ["Gross margin", "40%", "37%"],
          ["Days sales outstanding", "45 days", "50 days"],
          ["Days of cost of goods sold in inventory", "70 days", "80 days"],
        ],
        { widths: [null, 180, 180], align: ["left", "right", "right"] },
      ),
      p("**The same in both cases:**"),
      ul(
        "Selling and administrative expenses are $6,500,000 of fixed costs plus 12% of net sales, excluding depreciation.",
        "A new cutting line will be bought and placed in service on July 1, Year 3, for $3,000,000. It will be depreciated by the straight-line method over 10 years with no salvage value. Depreciation on existing assets stays at $900,000, and nothing will be sold.",
        "The income tax rate is 25%. Income taxes are paid as they are incurred.",
        "Dividends will be $900,000. No stock will be issued.",
        "Cash will be held at $1,500,000.",
        "Accounts payable equal 35 days of cost of goods sold. Accrued liabilities are 2% of net sales.",
        "Days are measured on year-end balances and a 365-day year.",
        "The revolving credit line covers any shortfall. Assume that it is drawn on December 31, Year 3, so it adds no interest expense in Year 3.",
      ),
      p("The trade association expects industry sales to grow by 3% in Year 3."),
    ),
    exhibit(
      "loan",
      "Loan Agreement Excerpt",
      p("**Stowmere Bank and Inglewhite Display Inc.**"),
      ol(
        "**Commitment.** The bank will lend up to $3,500,000 on the revolving credit line.",
        "**Leverage covenant.** At each December 31, the ratio of total debt to EBITDA may not exceed 3.00. Total debt is the balance of the revolving credit line plus the term loan. EBITDA is operating income plus depreciation for the year then ended.",
        "**Reporting.** The borrower will deliver audited financial statements within 120 days after year-end.",
      ),
    ),
  ],
  body: [
    p(
      "Inglewhite Display Inc. makes store shelving and display fixtures and reports on a calendar-year basis. It is December, Year 2. You are a financial analyst building the projected financial statements for Year 3, using the exhibits above.",
    ),
    p(
      "**Part 1.** In column B, enter the amount of each item in column A for the **base case**: income statement amounts for Year 3, and balance sheet amounts at December 31, Year 3. Enter whole numbers.",
    ),
    grid("base", [560, 260], [
      [head("Item"), head("Base case ($)")],
      [
        cell("Operating income"),
        num(
          3487600,
          "Net sales grow to $36,500,000 × 1.08 = $39,420,000, and a 40% margin gives gross profit of $15,768,000. Selling and administrative expenses are $6,500,000 + (12% × $39,420,000) = $11,230,400. Depreciation is $900,000 plus half a year on the new line, $3,000,000 ÷ 10 × 6/12 = $150,000. $15,768,000 - $11,230,400 - $1,050,000 = $3,487,600.",
        ),
      ],
      [
        cell("Net income"),
        num(
          2345700,
          "Interest is only on the term loan, because the revolving line is not drawn until year-end: 6% × $6,000,000 = $360,000. Pretax income is $3,487,600 - $360,000 = $3,127,600, and after tax at 25% it is $2,345,700.",
        ),
      ],
      [
        cell("Accounts receivable"),
        num(
          4860000,
          "Receivables follow sales. Projected sales are $39,420,000 ÷ 365 = $108,000 a day, and 45 days of sales are $4,860,000.",
        ),
      ],
      [
        cell("Inventory"),
        num(
          4536000,
          "Inventory is carried at cost, so it follows cost of goods sold rather than sales. Cost of goods sold is 60% × $39,420,000 = $23,652,000, or $64,800 a day. 70 days × $64,800 = $4,536,000.",
        ),
      ],
      [
        cell("Property, plant, and equipment, net"),
        num(
          10950000,
          "The balance rises by the purchase and falls by the year's depreciation: $9,000,000 + $3,000,000 - $1,050,000 = $10,950,000.",
        ),
      ],
      [
        cell("Retained earnings"),
        num(
          8615700,
          "Retained earnings grow by net income less dividends: $7,170,000 + $2,345,700 - $900,000 = $8,615,700.",
        ),
      ],
      [
        cell("Revolving credit line"),
        num(
          1173900,
          "The line covers the assets that other sources do not. Assets are $1,500,000 + $4,860,000 + $4,536,000 + $10,950,000 = $21,846,000. Accounts payable are 35 × $64,800 = $2,268,000 and accrued liabilities 2% × $39,420,000 = $788,400. With the term loan, common stock, and retained earnings, the other sources are $20,672,100. The gap is $1,173,900.",
        ),
      ],
    ]),
    p(
      "**Part 2.** In column B, enter each item in column A for the **downside case**. Enter whole numbers for amounts, and enter the ratio to two decimal places (for 1.234, enter 1.23).",
    ),
    grid("downside", [560, 260], [
      [head("Item"), head("Downside case")],
      [
        cell("Net income ($)"),
        num(
          911250,
          "Gross profit is 37% × $36,500,000 = $13,505,000. The fixed selling and administrative costs do not fall with the lower sales: $6,500,000 + (12% × $36,500,000) = $10,880,000. Operating income is $13,505,000 - $10,880,000 - $1,050,000 = $1,575,000. After $360,000 of interest and tax at 25%, net income is $911,250.",
        ),
      ],
      [
        cell("Revolving credit line at December 31, Year 3 ($)"),
        num(
          3373750,
          "Receivables are 50 × $100,000 = $5,000,000. Inventory is 80 × $63,000 = $5,040,000. With cash and property, assets are $22,490,000. Payables are 35 × $63,000 = $2,205,000, accrued liabilities $730,000, and retained earnings $7,170,000 + $911,250 - $900,000 = $7,181,250. With the $9,000,000 of term loan and stock, sources are $19,116,250. The gap is $3,373,750.",
        ),
      ],
      [
        cell("Ratio of total debt to EBITDA under the loan agreement"),
        num(
          3.57,
          "Total debt is the revolving line plus the term loan: $3,373,750 + $6,000,000 = $9,373,750. EBITDA is operating income plus depreciation: $1,575,000 + $1,050,000 = $2,625,000. $9,373,750 ÷ $2,625,000 = 3.57, above the 3.00 limit even though the line is within its $3,500,000 commitment.",
          decimals(2),
        ),
      ],
    ]),
    p(
      "**Part 3.** For each question in column A, select in column B the answer that your projections support.",
    ),
    grid("analysis", [420, 400], [
      [head("Question"), head("Answer")],
      [
        cell("What accounts for the largest part of the difference between the base case and the downside case in the balance of the revolving credit line?"),
        pick(
          BIGGEST_CAUSE,
          BIGGEST_CAUSE[2],
          "Lower profit leaves less money in the business. The addition to retained earnings falls from $1,445,700 to $11,250, a difference of $1,434,450 out of $2,199,850. Higher inventory adds $504,000, higher receivables $140,000, and lower payables and accruals $121,400. The cutting line is bought in both cases, so it explains none of the difference.",
        ),
      ],
      [
        cell("Which one of these changes to the downside case would, on its own, bring the ratio of total debt to EBITDA within the covenant?"),
        pick(
          REMEDY,
          REMEDY[0],
          "The limit allows total debt of 3.00 × $2,625,000 = $7,875,000, so debt must fall by $1,498,750. Without the cutting line, the need falls by $3,000,000 less $37,500 of tax saved on its depreciation, and the ratio is 2.44. Skipping dividends saves $900,000 (3.23), collecting in 40 days $1,000,000 (3.19), and holding 70 days of inventory $630,000 (3.33).",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00074: comparing two acquisition targets ------------------- */

const twoTargets: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00074",
  title: "Comparing two acquisition targets: return on equity, economic value added, and market multiples",
  blueprint: "I-A-1",
  skill: "Analysis",
  reference: "/textbooks/bar/business-analysis-historical/financial-statement-analysis",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "financials",
      "Financial Data on the Targets",
      p("**Year ended December 31, Year 2**"),
      table(
        ["", "Saxelby Filtration Inc. ($)", "Rushwick Controls Inc. ($)"],
        [
          ["Net sales", "80,000,000", "90,000,000"],
          ["Operating income", "9,600,000", "8,100,000"],
          ["Interest expense", "600,000", "2,700,000"],
          ["**Income before income taxes**", "**9,000,000**", "**5,400,000**"],
          ["Income tax expense", "2,250,000", "1,350,000"],
          ["**Net income**", "**6,750,000**", "**4,050,000**"],
          ["Depreciation and amortization, included above", "2,700,000", "2,200,000"],
          ["**Average balances for Year 2**", "", ""],
          ["Accounts payable and accrued liabilities", "7,000,000", "7,500,000"],
          ["Debt, all interest-bearing", "12,000,000", "45,000,000"],
          ["Stockholders' equity", "45,000,000", "22,500,000"],
          ["**Total assets**", "**64,000,000**", "**75,000,000**"],
        ],
        { widths: [null, 180, 180], align: ["left", "right", "right"] },
      ),
      p("Each company's debt was the same all year. Sales grew by 4% at Saxelby and by 5% at Rushwick."),
    ),
    exhibit(
      "market",
      "Market Data",
      p("**December 31, Year 2**"),
      table(
        ["", "Saxelby", "Rushwick"],
        [
          ["Common shares outstanding", "3,000,000", "2,500,000"],
          ["Earnings per share", "$2.25", "$1.62"],
          ["Market price per share", "$31.50", "$19.44"],
          ["Price-earnings ratio", "14.0", "12.0"],
          ["Cash on hand", "$3,000,000", "$900,000"],
          ["Weighted average cost of capital", "10.0%", "9.5%"],
        ],
        { widths: [null, 170, 170], align: ["left", "right", "right"] },
      ),
    ),
    exhibit(
      "email",
      "Email from Corporate Development",
      fields(
        ["From:", "Director of Corporate Development, Garthwaite Holdings Inc."],
        ["To:", "Financial analyst"],
        ["Sent:", "February 3, Year 3"],
        ["Subject:", "Measures for the target comparison"],
      ),
      p("Please use our standard measures, so that the committee can compare these companies with past targets:"),
      ul(
        "**Return on equity** is net income divided by average stockholders' equity. The **equity multiplier** is average total assets divided by average stockholders' equity.",
        "**Economic value added** is operating income after income taxes at 25%, less the weighted average cost of capital times average invested capital. Invested capital is debt plus stockholders' equity.",
        "**Enterprise value** is the market value of the common shares plus debt less cash. **EBITDA** is operating income plus depreciation and amortization.",
      ),
      p(
        "If we buy either company, we take on its debt along with its shares. The committee knows that we would have to pay a premium over the market price, but please leave the premium out for now.",
      ),
    ),
  ],
  body: [
    p(
      "Garthwaite Holdings Inc. buys and runs industrial companies. Its acquisition committee is comparing two possible targets, Saxelby Filtration Inc. and Rushwick Controls Inc. Both are publicly traded. You are a financial analyst preparing the comparison, using the exhibits above.",
    ),
    p(
      "**Part 1.** In columns B and C, enter each measure in column A for the two companies. Enter return on equity as a percentage to one decimal place (for 12.34%, enter 12.3). Enter economic value added in whole dollars, with a leading minus sign if it is negative. Enter the other measures to two decimal places (for 1.234, enter 1.23).",
    ),
    grid("measures", [340, 240, 240], [
      [head("Measure"), head("Saxelby"), head("Rushwick")],
      [
        cell("Return on equity (%)"),
        num(
          15,
          "Return on equity compares net income with the owners' average investment. $6,750,000 ÷ $45,000,000 = 15.0%.",
          decimals(1),
        ),
        num(
          18,
          "Net income is lower than at Saxelby, but the owners' investment is only half as large. $4,050,000 ÷ $22,500,000 = 18.0%.",
          decimals(1),
        ),
      ],
      [
        cell("Equity multiplier"),
        num(
          1.42,
          "The equity multiplier shows how many dollars of assets each dollar of equity supports. $64,000,000 ÷ $45,000,000 = 1.42.",
          decimals(2),
        ),
        num(
          3.33,
          "$75,000,000 ÷ $22,500,000 = 3.33. Creditors finance most of Rushwick's assets, so its financial leverage is much higher than Saxelby's.",
          decimals(2),
        ),
      ],
      [
        cell("Economic value added ($)"),
        num(
          1500000,
          "Operating income after tax is $9,600,000 × 75% = $7,200,000. Interest is not deducted, because the charge for capital already covers the lenders. Invested capital is $12,000,000 + $45,000,000 = $57,000,000, and the charge is 10% of it, $5,700,000. $7,200,000 - $5,700,000 = $1,500,000.",
        ),
        num(
          -337500,
          "Operating income after tax is $8,100,000 × 75% = $6,075,000. Invested capital is $45,000,000 + $22,500,000 = $67,500,000, and the charge is 9.5% of it, $6,412,500. $6,075,000 - $6,412,500 = -$337,500. Rushwick reports a profit, but it does not cover the cost of its capital.",
        ),
      ],
      [
        cell("Enterprise value to EBITDA"),
        num(
          8.41,
          "The shares are worth 3,000,000 × $31.50 = $94,500,000, so enterprise value is $94,500,000 + $12,000,000 - $3,000,000 = $103,500,000. EBITDA is $9,600,000 + $2,700,000 = $12,300,000. $103,500,000 ÷ $12,300,000 = 8.41.",
          decimals(2),
        ),
        num(
          9,
          "The shares are worth 2,500,000 × $19.44 = $48,600,000, so enterprise value is $48,600,000 + $45,000,000 - $900,000 = $92,700,000. EBITDA is $8,100,000 + $2,200,000 = $10,300,000. $92,700,000 ÷ $10,300,000 = 9.00.",
          decimals(2),
        ),
      ],
    ]),
    p(
      "**Part 2.** A junior analyst drafted the memo below. Review it against the exhibits and your measures. To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
    ),
    review(
      "memo",
      rfields(
        ["To:", "Acquisition Committee, Garthwaite Holdings Inc."],
        ["From:", "Financial Analysis"],
        ["Date:", "February 10, Year 3"],
        ["Subject:", "Comparison of Saxelby and Rushwick (DRAFT)"],
      ),
      rp(
        "**Returns.** ",
        segment(
          "roe",
          "Rushwick has the higher return on equity, 18.0% against 15.0%, because its managers run the business better than Saxelby's do.",
          [
            "Rushwick has the higher return on equity, 18.0% against 15.0%, because it earns more sales from each dollar of assets than Saxelby.",
            "Rushwick has the higher return on equity, 18.0% against 15.0%, because it keeps more of each sales dollar as net income than Saxelby.",
            "Rushwick has the higher return on equity, 18.0% against 15.0%, because it finances more of its assets with debt than Saxelby.",
          ],
          "Rushwick has the higher return on equity, 18.0% against 15.0%, because it finances more of its assets with debt than Saxelby.",
          "Return on equity is net profit margin × asset turnover × equity multiplier. Rushwick is weaker on the first two: its margin is 4.5% against 8.4%, and its turnover is 1.20 against 1.25. Only its equity multiplier is higher, 3.33 against 1.42, so leverage explains the whole advantage.",
        ),
        " ",
        segment(
          "margin",
          "Before interest and income taxes, Saxelby earns more on each dollar of sales: 12.0 cents, against 9.0 cents for Rushwick.",
          [
            "Before interest and income taxes, Rushwick earns more on each dollar of sales, because its sales are larger than Saxelby's.",
            "Before interest and income taxes, both companies earn the same on each dollar of sales, so only their financing differs.",
          ],
          "original",
          "Operating margin leaves out financing and taxes, so it compares the operations themselves. $9,600,000 ÷ $80,000,000 = 12.0% for Saxelby and $8,100,000 ÷ $90,000,000 = 9.0% for Rushwick. The passage is right as written.",
        ),
      ),
      rp(
        "**Value created.** ",
        segment(
          "eva",
          "Both companies earn more than their capital costs, because both report net income for the year.",
          [
            "Only Saxelby earns more than its capital costs, because its economic value added is positive and Rushwick's is negative.",
            "Only Rushwick earns more than its capital costs, because its weighted average cost of capital is lower than Saxelby's.",
            "Neither company earns more than its capital costs, because each has a cost of capital above its operating margin.",
          ],
          "Only Saxelby earns more than its capital costs, because its economic value added is positive and Rushwick's is negative.",
          "Net income is measured after interest but before any charge for the owners' capital. Economic value added charges for both. Saxelby earns $1,500,000 more than its capital costs, and Rushwick earns $337,500 less.",
        ),
      ),
      rp(
        "**Price.** ",
        segment(
          "multiple",
          "Rushwick is the cheaper company to buy, because its shares sell for 12.0 times earnings, against 14.0 times for Saxelby.",
          [
            "Rushwick is the cheaper company to buy on both measures, because it also has the lower ratio of enterprise value to EBITDA.",
            "Rushwick is not cheaper once its debt is counted, because a buyer would pay more than at Saxelby for each dollar of EBITDA.",
            "Rushwick is not cheaper, because its lower price-earnings ratio shows that its earnings are expected to grow faster.",
          ],
          "Rushwick is not cheaper once its debt is counted, because a buyer would pay more than at Saxelby for each dollar of EBITDA.",
          "The price-earnings ratio looks only at the price of the shares, but Garthwaite would also take on the debt. With debt included, the price is 9.00 times EBITDA for Rushwick and 8.41 times for Saxelby. A lower price-earnings ratio usually signals slower expected growth or higher risk, not faster growth.",
        ),
        " ",
        segment(
          "ev",
          "Because Rushwick has the larger sales, its enterprise value is also the larger of the two.",
          [
            "Because Rushwick has the larger total assets, its enterprise value is also the larger of the two.",
            "Because Rushwick carries more debt, its enterprise value is also the larger of the two.",
          ],
          "delete",
          "Every version of this sentence is wrong. Rushwick's enterprise value is $92,700,000, which is less than Saxelby's $103,500,000. Sales, total assets, and debt do not by themselves decide what a business is worth, so the sentence should come out.",
        ),
      ),
      rp(
        "**Conclusion.** ",
        segment(
          "conclusion",
          "On these measures, Saxelby is the stronger candidate, because its returns come from its operations rather than from borrowing.",
          [
            "On these measures, Rushwick is the stronger candidate, because its higher return on equity outweighs its heavier use of debt.",
            "On these measures, the two companies are equally strong, because their share prices already reflect every difference between them.",
          ],
          "original",
          "Saxelby has the higher operating margin, the higher asset turnover, and positive economic value added, and it costs less for each dollar of EBITDA. Rushwick leads only in return on equity, and that lead comes from debt. The conclusion follows from the measures.",
        ),
        " It does not reflect a purchase premium, possible cost savings, or the results of due diligence.",
      ),
    ),
  ],
};

/* ---- TBS-BAR-00075: three revenue contracts ----------------------------- */

const SCHEDULE_ERROR = [
  "None: the staff's treatment is right",
  "It gives none of the price to the discount option",
  "It leaves out a cumulative catch-up on units already delivered",
  "It records royalties from an estimate, not from actual usage",
  "It records too much, because the constraint was not applied",
  "It treats functional software as symbolic intellectual property",
  "It treats the amendment as a separate contract",
];
const scheduleError = picker(SCHEDULE_ERROR);

const CONTRACT_ACCOUNTS = [
  "Accounts receivable",
  "Cash",
  "Contract asset",
  "Contract liability",
  "License revenue",
  "Refund liability",
  "Retained earnings",
  "Royalty revenue",
  "Scanner sales revenue",
  "Support revenue",
  "System sales revenue",
];

const revenueContracts: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00075",
  title: "Revenue contracts: a discount option, a usage-based royalty, and a contract modification",
  blueprint: "II-C",
  skill: "Analysis",
  reference: "/textbooks/bar/technical-accounting-assets-and-revenue/revenue-recognition",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "contracts",
      "Contract Excerpts",
      p("**Contract A: Holbeach Diagnostics, signed March 12, Year 2**"),
      ol(
        "Cotgrave will deliver one Model 9 imaging system for $700,000 and provide support service for two years, beginning on the delivery date, for $276,000. The total of $976,000 is due on delivery.",
        "Holbeach may buy one more Model 9 at 40% off the list price of $800,000. The offer ends on September 30, Year 3.",
      ),
      p("**Contract B: Dunnock Imaging Partners, signed June 20, Year 2**"),
      ol(
        "Cotgrave grants Dunnock a license to use its CellCount image analysis software for three years, beginning July 1, Year 2. Cotgrave has no obligation to update the software.",
        "Dunnock will pay a nonrefundable fee of $180,000 on signing, plus $3 for each image that it analyzes with the software. Dunnock will report its usage and pay for it by the 10th day of the following month.",
      ),
      p("**Contract C: Skelding Hospital Group, signed May 4, Year 2, and amended October 1, Year 2**"),
      ol(
        "Cotgrave will deliver 90 portable scanners at $9,000 each. Payment is due 30 days after each delivery.",
        "**Amendment, October 1, Year 2.** Skelding orders 60 more scanners at $7,500 each, for a total of 150 scanners. The price of the first 90 does not change.",
      ),
    ),
    exhibit(
      "sales-email",
      "Email from Sales Operations",
      fields(
        ["From:", "Sales Operations, Cotgrave Instruments Inc."],
        ["To:", "Revenue accounting"],
        ["Sent:", "January 14, Year 3"],
        ["Subject:", "Facts you asked for on three contracts"],
      ),
      ul(
        "**Contract A.** We delivered the system on April 1, Year 2, and Holbeach paid in full that day. Sold alone, the Model 9 brings its list price of $800,000, and two years of support brings $300,000. The system works without our support. We give any customer that already owns a system 10% off a second one. We think there is a 50% chance that Holbeach will use its 40% offer. It has not done so yet.",
        "**Contract B.** Dunnock could use the software from July 1, Year 2. It analyzed 26,000 images from July through November and 5,000 in December. We received the December report on January 9, Year 3. We expect 180,000 images over the three years.",
        "**Contract C.** We delivered 50 scanners before October 1, Year 2, and 45 more from October through December. Each scanner works on its own. The scanner has sold for $9,000 all year to customers of every size. We offered $7,500 to win the added order. There were no problems with the scanners already delivered.",
      ),
      p("Holbeach's credit rating was raised in December."),
    ),
    exhibit(
      "schedule",
      "Staff Revenue Schedule",
      p("**Cotgrave Instruments Inc.**\n**Revenue recorded on three contracts, year ended December 31, Year 2**"),
      table(
        ["Contract and item", "Revenue recorded ($)", "Staff's basis"],
        [
          ["A: imaging system", "700,000", "Contract price, on delivery"],
          ["A: support service", "103,500", "$276,000 × 9/24 months"],
          ["A: offer on a second system", "0", "No accounting until Holbeach buys"],
          ["B: license fee", "30,000", "$180,000 × 6/36 months"],
          ["B: royalties", "90,000", "180,000 images × $3 × 6/36 months"],
          ["C: scanners", "847,500", "90 scanners at $9,000, then 5 at $7,500"],
          ["**Total**", "**1,771,000**", ""],
        ],
        { widths: [250, 170, null], align: ["left", "right", "left"] },
      ),
      p(
        "Cash received on Contract A and the license fee received on Contract B were credited to Contract liability to the extent that they were not recorded as revenue.",
      ),
    ),
  ],
  body: [
    p(
      "Cotgrave Instruments Inc. makes imaging equipment and software for laboratories and hospitals. It reports under U.S. GAAP on a calendar-year basis. You are a senior accountant checking the revenue that the staff recorded on three contracts before the Year 2 books are closed, using the exhibits above.",
    ),
    p(
      "**Part 1.** Holbeach's offer on a second system in Contract A is a material right. In column B, enter each amount in column A. Enter whole numbers.",
    ),
    grid("option", [560, 260], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Standalone selling price of the offer on a second system"),
        num(
          120000,
          "The option is worth only the discount that Holbeach could not get otherwise, adjusted for the chance that it is used. Any owner of a system gets 10% off, so the added discount is 40% - 10% = 30%. 30% × $800,000 × 50% = $120,000.",
        ),
      ],
      [
        cell("Part of the $976,000 contract price allocated to that offer"),
        num(
          96000,
          "The price is divided in proportion to standalone selling prices, whatever prices the contract states. They total $800,000 + $300,000 + $120,000 = $1,220,000, and the price is 80% of that. 80% × $120,000 = $96,000.",
        ),
      ],
    ]),
    p(
      "**Part 2.** For each item in column A, select in column B what is wrong, if anything, with the staff's treatment. An option may be selected once, more than once, or not at all.",
    ),
    grid("errors", [300, 520], [
      [head("Item"), head("What is wrong")],
      [
        cell("Contract A: imaging system and support service"),
        scheduleError(
          "It gives none of the price to the discount option",
          "A discount that other customers cannot get is a material right, and so it is a separate performance obligation. Part of the $976,000 pays for it. The staff used the prices stated in the contract and gave the whole price to the system and the support service.",
        ),
      ],
      [
        cell("Contract B: license fee"),
        scheduleError(
          "It treats functional software as symbolic intellectual property",
          "Software works on its own, so it is functional intellectual property, and Cotgrave has promised no updates. Dunnock received a right to use it. That revenue is recognized at the point in time when Dunnock can first use the software. Spreading a fee over the term suits symbolic property, such as a brand name.",
        ),
      ],
      [
        cell("Contract B: royalties"),
        scheduleError(
          "It records royalties from an estimate, not from actual usage",
          "Usage-based royalties on a license are an exception to the rules for variable consideration. Cotgrave does not estimate them. Once the license is delivered, it records them only as Dunnock analyzes images.",
        ),
      ],
      [
        cell("Contract C: scanners"),
        scheduleError(
          "It treats the amendment as a separate contract",
          "An amendment is a separate contract only if the added goods are distinct and are priced at their standalone selling price. The scanners are distinct, but $7,500 is below the $9,000 selling price. The remaining scanners are also distinct from those delivered, so there is no catch-up. The old contract is replaced from October 1 on.",
        ),
      ],
    ]),
    p(
      "**Part 3.** In column B, enter the revenue that Cotgrave should report for Year 2 on each item in column A. Enter whole numbers.",
    ),
    grid("revenue", [560, 260], [
      [head("Item"), head("Year 2 revenue ($)")],
      [
        cell("Contract A: imaging system"),
        num(
          640000,
          "The system's share of the price is 80% of its $800,000 standalone selling price, or $640,000. Holbeach obtained control on April 1, so all of it is Year 2 revenue.",
        ),
      ],
      [
        cell("Contract A: support service"),
        num(
          90000,
          "Support's share of the price is 80% × $300,000 = $240,000. It is earned evenly over 24 months, and nine months passed from April through December. $240,000 × 9/24 = $90,000.",
        ),
      ],
      [
        cell("Contract B: license fee"),
        num(
          180000,
          "The license gives a right to use functional software, so the whole fixed fee is recognized on July 1, Year 2, when Dunnock could first use it.",
        ),
      ],
      [
        cell("Contract B: royalties"),
        num(
          93000,
          "Royalties follow actual usage through December 31. December's images count in Year 2, although the report arrived in January. (26,000 + 5,000) × $3 = $93,000.",
        ),
      ],
      [
        cell("Contract C: scanners"),
        num(
          814500,
          "The 50 scanners delivered before the amendment stay at $9,000, for $450,000. The other 40 at $9,000 and the 60 new ones at $7,500 make $810,000 for 100 scanners, or $8,100 each. The 45 delivered after October 1 bring 45 × $8,100 = $364,500. $450,000 + $364,500 = $814,500.",
        ),
      ],
    ]),
    p(
      "**Part 4.** Prepare the journal entries described below to correct the staff's records at December 31, Year 2, before the books are closed. To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs, and enter whole numbers. If no entry is required, check the No Entry Required box.",
    ),
    p("**1.** Correct the amounts recorded on Contract A."),
    journal(
      "contract-a",
      CONTRACT_ACCOUNTS,
      [dr("System sales revenue", 60000), dr("Support revenue", 13500), cr("Contract liability", 73500)],
      [
        "The staff recorded too much revenue on both items: $700,000 - $640,000 = $60,000 on the system and $103,500 - $90,000 = $13,500 on support.",
        "The difference belongs in the contract liability. Its right balance is $150,000 for the 15 months of support still owed and $96,000 for the unused offer, or $246,000. The staff's balance is $976,000 - $803,500 = $172,500, so it must rise by $73,500.",
      ],
    ),
    p("**2.** Correct the amounts recorded for the license fee on Contract B."),
    journal(
      "contract-b",
      CONTRACT_ACCOUNTS,
      [dr("Contract liability", 150000), cr("License revenue", 150000)],
      [
        "Cotgrave owes Dunnock nothing more for the $180,000 fee, so no contract liability should remain. The staff recognized $30,000 and left $150,000 as a liability.",
        "The rest of the fee is Year 2 revenue: $180,000 - $30,000 = $150,000.",
      ],
    ),
  ],
};

/* ---- TBS-BAR-00076: business or asset acquisition ----------------------- */

const SET_RESULT = [
  "Asset acquisition, because the screen test is met",
  "Asset acquisition, because the screen test is not met",
  "Business combination, because the screen test is met",
  "Business combination, because there are inputs and a substantive process",
];
const setResult = picker(SET_RESULT);

const WORKFORCE = [
  "Include its value in goodwill",
  "Record it as an intangible asset and amortize it",
  "Record it as an intangible asset with an indefinite life",
  "Record its value as an expense on the acquisition date",
];

const DEAL_ACCOUNTS = [
  "Acquisition-related expense",
  "Building",
  "Cash",
  "Contingent consideration liability",
  "Equipment",
  "Gain on bargain purchase",
  "Gain on contingent consideration",
  "Goodwill",
  "In-place leases",
  "Land",
  "Loss on contingent consideration",
  "Retained earnings",
];

const businessOrAssets: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00076",
  title: "Business or asset acquisition: the screen test and the accounting for two deals",
  blueprint: "II-F",
  skill: "Application",
  reference: "/textbooks/bar/technical-accounting-combinations-and-reporting/business-combinations",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "deals",
      "Summary of the Two Deals",
      p("**Deal 1: Pickworth Point, closed May 1, Year 2**"),
      ul(
        "Langwith bought a warehouse, the land under it, the leases with its three tenants, and movable equipment. No employees, systems, or service contracts came with them. The tenants' leases are at market rates.",
        "Langwith paid $9,500,000 in cash to the seller and $250,000 in legal and title fees to other parties.",
        "Langwith will pay the seller another $600,000 if the county approves an expansion of the warehouse by June 30, Year 3. On May 1, Langwith put the chance of approval at 30%.",
      ),
      p("**Deal 2: Rowanhurst Cold Storage LLC, closed August 1, Year 2**"),
      ul(
        "Langwith bought all of the ownership interests in Rowanhurst, which stores frozen food for 140 customers. Its 85 trained employees run the freezers, the scheduling system, and the deliveries, and all of them stayed.",
        "Langwith paid $11,500,000 in cash to the sellers and $320,000 in legal, valuation, and advisory fees to other parties.",
        "Langwith will pay the sellers up to $1,500,000 more in cash, depending on Rowanhurst's revenue in Year 3. The fair value of that promise was $700,000 on August 1, Year 2, and $550,000 on December 31, Year 2. The change came from slower orders in the fall.",
      ),
    ),
    exhibit(
      "appraisal",
      "Appraisal Summary",
      p("**Fair values on each closing date**"),
      table(
        ["Deal 1: Pickworth Point", "Fair value ($)"],
        [
          ["Land", "2,400,000"],
          ["Warehouse building", "6,600,000"],
          ["Leases in place with tenants", "400,000"],
          ["Movable equipment", "600,000"],
          ["**Total**", "**10,000,000**"],
        ],
        { widths: [null, 180], align: ["left", "right"] },
      ),
      table(
        ["Deal 2: Rowanhurst Cold Storage", "Fair value ($)"],
        [
          ["Cash", "500,000"],
          ["Accounts receivable", "900,000"],
          ["Land and freezer building", "4,000,000"],
          ["Trucks and equipment", "3,100,000"],
          ["Customer relationships", "2,200,000"],
          ["Trade name", "800,000"],
          ["Accounts payable and accrued liabilities", "(1,300,000)"],
          ["**Identifiable net assets**", "**10,200,000**"],
        ],
        { widths: [null, 180], align: ["left", "right"] },
      ),
      p(
        "The appraiser also estimated that hiring and training a workforce like Rowanhurst's would cost $650,000. That amount is not in the table. On the sellers' books, Rowanhurst's net assets were carried at $6,900,000.",
      ),
    ),
    exhibit(
      "policy",
      "Accounting Policy Memo",
      p("**Langwith Industrial Properties Inc.**\n**Deciding whether an acquired set is a business**"),
      ol(
        "**Screen test.** The set is not a business if substantially all of the fair value of the gross assets acquired is concentrated in a single identifiable asset or a group of similar identifiable assets. We treat 90% or more as substantially all.",
        "**What to count.** Leave cash out of the gross assets. Treat land, the building attached to it, and the leases in place with its tenants as a single asset. Treat trucks and equipment that can be moved as separate from the building.",
        "**If the screen is not met.** The set is a business only if it includes at least an input and a substantive process that together significantly contribute to the ability to create outputs. An organized workforce that performs a critical process is a substantive process.",
      ),
    ),
  ],
  body: [
    p(
      "Langwith Industrial Properties Inc. owns and leases warehouses and reports under U.S. GAAP on a calendar-year basis. It closed two deals in Year 2. You are a senior accountant deciding how to account for them, using the exhibits above. Ignore income taxes.",
    ),
    p(
      "**Part 1.** Apply the screen test to Deal 1. Enter the share of the fair value of the gross assets that is concentrated in a single asset. Enter it as a whole percentage (for 25%, enter 25).",
    ),
    grid("screen", [560, 260], [
      [head("Item"), head("Share (%)")],
      [
        cell("Deal 1: largest single asset as a share of gross assets"),
        num(
          94,
          "The policy memo counts the land, the building, and the leases in place as one asset. Their fair value is $2,400,000 + $6,600,000 + $400,000 = $9,400,000, out of gross assets of $10,000,000. That is 94%.",
        ),
      ],
    ]),
    p("**Part 2.** For each question in column A, select the answer in column B."),
    grid("classify", [330, 490], [
      [head("Question"), head("Answer")],
      [
        cell("How should Langwith account for Deal 1?"),
        setResult(
          "Asset acquisition, because the screen test is met",
          "94% of the fair value is in one asset, which is above the 90% that Langwith treats as substantially all. The screen test settles the question, so Langwith does not go on to look for a process.",
        ),
      ],
      [
        cell("How should Langwith account for Deal 2?"),
        setResult(
          "Business combination, because there are inputs and a substantive process",
          "No single asset comes close to 90% of the gross assets. The largest, the land and building, is worth $4,000,000, less than half. The set has inputs, such as the building and the customer relationships, and a trained workforce that performs the critical process of storing and delivering food. It is a business.",
        ),
      ],
      [
        cell("How should Langwith treat the $650,000 estimate for Rowanhurst's workforce?"),
        pick(
          WORKFORCE,
          "Include its value in goodwill",
          "An assembled workforce does not arise from a contract or legal right, and it cannot be sold on its own. It is never recorded as a separate intangible asset. Whatever Langwith paid for it is already part of goodwill.",
        ),
      ],
    ]),
    p(
      "**Part 3.** In columns B and C, enter the amount that Langwith should record on each closing date for each item in column A. Enter whole numbers. If an amount is nil, enter a zero.",
    ),
    grid("amounts", [340, 240, 240], [
      [head("Item"), head("Deal 1 ($)"), head("Deal 2 ($)")],
      [
        cell("Buildings (for Deal 2, the land and freezer building)"),
        num(
          6435000,
          "An asset acquisition is recorded at cost, which is shared among the assets by relative fair value. Cost is $9,500,000 + $250,000 = $9,750,000, or 97.5% of the $10,000,000 of fair value. 97.5% × $6,600,000 = $6,435,000.",
        ),
        num(
          4000000,
          "In a business combination, identifiable assets are recorded at fair value on the acquisition date. The price paid does not change that amount.",
        ),
      ],
      [
        cell("Fees to other parties charged to expense"),
        num(
          0,
          "In an asset acquisition, the $250,000 of transaction costs is part of the cost of the assets, so none of it is expensed on the closing date.",
        ),
        num(
          320000,
          "In a business combination, the acquirer's legal, valuation, and advisory fees are expensed as incurred. They are not part of the price paid for the business.",
        ),
      ],
      [
        cell("Liability for the added payment to the sellers"),
        num(
          0,
          "In an asset acquisition, a contingent payment is generally recorded only when it is probable and can be reasonably estimated. With a 30% chance of approval, it is not probable on May 1.",
        ),
        num(
          700000,
          "In a business combination, contingent consideration is part of the price and is recorded at its fair value on the acquisition date, $700,000, however likely payment is.",
        ),
      ],
      [
        cell("Goodwill"),
        num(
          0,
          "An asset acquisition never produces goodwill or a bargain purchase gain. The whole cost is allocated to the assets acquired.",
        ),
        num(
          2000000,
          "The consideration is the cash plus the fair value of the earn-out: $11,500,000 + $700,000 = $12,200,000. It exceeds the identifiable net assets of $10,200,000 by $2,000,000. The $320,000 of fees is left out, and the workforce is not deducted.",
        ),
      ],
    ]),
    p(
      "**Part 4.** Prepare the journal entries described below. To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs, and enter whole numbers. If no entry is required, check the No Entry Required box.",
    ),
    p("**1.** Record Deal 1 on May 1, Year 2, including the fees, all of which were paid that day."),
    journal(
      "deal-1",
      DEAL_ACCOUNTS,
      [
        dr("Land", 2340000),
        dr("Building", 6435000),
        dr("In-place leases", 390000),
        dr("Equipment", 585000),
        cr("Cash", 9750000),
      ],
      [
        "The total cost of $9,750,000 is 97.5% of the assets' combined fair value, so each asset is recorded at 97.5% of its own fair value.",
        "Land is 97.5% × $2,400,000 = $2,340,000, the building $6,435,000, the leases 97.5% × $400,000 = $390,000, and the equipment 97.5% × $600,000 = $585,000.",
        "Recording the assets at fair value would need a $250,000 bargain purchase gain, which an asset acquisition does not allow.",
      ],
    ),
    p("**2.** Record the change in the fair value of the earn-out in Deal 2 at December 31, Year 2."),
    journal(
      "earn-out",
      DEAL_ACCOUNTS,
      [dr("Contingent consideration liability", 150000), cr("Gain on contingent consideration", 150000)],
      [
        "The earn-out will be paid in cash, so it is a liability that is remeasured to fair value at each reporting date. It falls by $700,000 - $550,000 = $150,000.",
        "The decrease comes from orders after the closing date, not from facts that existed on August 1. It is a gain in earnings, not a measurement period adjustment, and goodwill does not change.",
      ],
    ),
  ],
};

/* ---- TBS-BAR-00077: foreign subsidiary that is not wholly owned --------- */

const RELEASE = [
  "All of the balance in Stourton's equity",
  "Only a part, in proportion to the interest sold",
  "None; a share moves to the noncontrolling interest",
  "None; the balance stays in Stourton's equity",
];
const release = picker(RELEASE);

const FOREIGN_ACCOUNTS = [
  "Accumulated other comprehensive income",
  "Additional paid-in capital",
  "Cash",
  "Dividend income",
  "Gain on sale of Ormskirk",
  "Loss on sale of Ormskirk",
  "Net assets of Ormskirk",
  "Noncontrolling interest",
  "Retained earnings",
  "Translation loss",
];

const foreignSubsidiary: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00077",
  title: "Foreign subsidiary: translation adjustment, noncontrolling interest, and the effect of a sale",
  blueprint: "II-G",
  skill: "Application",
  reference: "/textbooks/bar/technical-accounting-combinations-and-reporting/foreign-currency-translation",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "net-assets",
      "Ormskirk Net Assets",
      p("**Ormskirk Gauges Ltd.**\n**Change in net assets, year ended December 31, Year 2 (in pounds)**"),
      table(
        ["", "Amount (£)"],
        [
          ["Net assets, January 1", "4,000,000"],
          ["Net income", "600,000"],
          ["Dividends", "(200,000)"],
          ["**Net assets, December 31**", "**4,400,000**"],
        ],
        { widths: [null, 170], align: ["left", "right"] },
      ),
      p(
        "Net income was earned evenly over the year. The only dividend was declared and paid on September 30. Ormskirk had no items of other comprehensive income in pounds.",
      ),
      p("**From last year's consolidation file**"),
      ul(
        "Stourton formed Ormskirk with a local partner on January 1, Year 1. Stourton has owned 80% of the shares ever since, and the partner owns 20%. There is no goodwill, and there are no fair value adjustments.",
        "The pound is Ormskirk's functional currency. Ormskirk and Stourton do not trade with each other.",
        "At December 31, Year 1, the cumulative translation adjustment on all of Ormskirk's net assets was a loss (a debit balance) of $120,000.",
      ),
    ),
    exhibit(
      "rates",
      "Exchange Rates",
      p("**U.S. dollars per pound**"),
      table(
        ["Date or period", "$ per £"],
        [
          ["January 1, Year 1", "1.33"],
          ["January 1, Year 2", "1.30"],
          ["Average for Year 2", "1.27"],
          ["September 30, Year 2", "1.26"],
          ["December 31, Year 2", "1.25"],
          ["December 31, Year 2, for delivery in 90 days", "1.24"],
          ["January 2, Year 3", "1.25"],
        ],
        { widths: [null, 150], align: ["left", "right"] },
      ),
    ),
    exhibit(
      "memo",
      "Memo from the Treasurer",
      fields(
        ["To:", "Board of Directors, Stourton Instruments Inc."],
        ["From:", "Treasurer"],
        ["Date:", "December 18, Year 2"],
        ["Subject:", "Choices for our investment in Ormskirk"],
      ),
      p(
        "The board asked for ways to raise cash from Ormskirk. Each of the four proposals below could be carried out on January 2, Year 3. All amounts would be received in U.S. dollars.",
      ),
      ul(
        "**Proposal A.** Sell our whole 80% interest to an outside buyer for $4,750,000.",
        "**Proposal B.** Sell 20% of Ormskirk's shares, a quarter of what we own, to our local partner for $1,250,000. We would keep 60% and control of the board.",
        "**Proposal C.** Sell 50% of Ormskirk's shares to an outside buyer for $3,000,000. We would keep 30%, and the buyer would control the board.",
        "**Proposal D.** Keep all of our shares. Ormskirk would sell its small repair shop in Leeds and pay the proceeds to its owners as a dividend.",
      ),
      p("Ormskirk's net assets should not change between December 31, Year 2, and January 2, Year 3."),
    ),
  ],
  body: [
    p(
      "Stourton Instruments Inc., a U.S. company that reports in U.S. dollars, consolidates Ormskirk Gauges Ltd., a subsidiary in the United Kingdom. You are on the consolidation team. You are preparing the Year 2 translation adjustment and showing the board how each proposal in the treasurer's memo would affect it. Use the exhibits above, and ignore income taxes.",
    ),
    p(
      "**Part 1.** Prove the Year 2 translation adjustment on all of Ormskirk's net assets by its sources. In column B, enter the effect of the change in the exchange rate on each item in column A. Enter whole numbers. Enter a loss as a negative number, using a leading minus sign.",
    ),
    grid("proof", [540, 280], [
      [head("Source"), head("Translation gain or loss ($)")],
      [
        cell("Net assets, January 1, Year 2"),
        num(
          -200000,
          "Ormskirk held these net assets all year while the pound fell from $1.30 to $1.25. £4,000,000 × ($1.25 - $1.30) = -$200,000.",
        ),
      ],
      [
        cell("Net income for Year 2"),
        num(
          -12000,
          "Net income is translated at the $1.27 average, but the net assets that it added are worth only $1.25 a pound at year-end. £600,000 × ($1.25 - $1.27) = -$12,000.",
        ),
      ],
      [
        cell("Dividends"),
        num(
          2000,
          "The pounds paid out on September 30 left at $1.26, so they escaped the last cent of the decline. £200,000 × ($1.26 - $1.25) = $2,000. This is a gain, because it reduces the loss for the year.",
        ),
      ],
      [
        cell("**Translation adjustment for Year 2**"),
        num(
          -210000,
          "The three sources add up to -$200,000 - $12,000 + $2,000 = -$210,000. Consolidated other comprehensive income includes all of it, not only Stourton's 80%.",
        ),
      ],
    ]),
    p(
      "**Part 2.** In column B, enter each amount in column A as it appears in Stourton's consolidated statements for Year 2. Enter whole numbers. Enter a loss or a debit balance in equity as a negative number, using a leading minus sign.",
    ),
    grid("consolidated", [540, 280], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Comprehensive income attributable to the noncontrolling interest"),
        num(
          110400,
          "The partner bears 20% of the exchange rate effect as well as 20% of the income. Translated net income is £600,000 × $1.27 = $762,000, and comprehensive income is $762,000 - $210,000 = $552,000. 20% × $552,000 = $110,400.",
        ),
      ],
      [
        cell("Translation adjustment in accumulated other comprehensive income, December 31, Year 2"),
        num(
          -264000,
          "This line in Stourton's equity holds only Stourton's 80%. The cumulative loss on all of the net assets is $120,000 + $210,000 = $330,000, and 80% of it is $264,000. The other $66,000 is inside the noncontrolling interest.",
        ),
      ],
      [
        cell("Noncontrolling interest, December 31, Year 2"),
        num(
          1100000,
          "All of Ormskirk's net assets are translated at the year-end rate: £4,400,000 × $1.25 = $5,500,000. The partner's 20% is $1,100,000, which already includes its share of the translation losses.",
        ),
      ],
    ]),
    p(
      "**Part 3.** For each proposal in column A, select in column B how much of the translation adjustment in Stourton's accumulated other comprehensive income would be reclassified to net income. An option may be selected once, more than once, or not at all.",
    ),
    grid("release", [410, 410], [
      [head("Proposal"), head("Amount reclassified to net income")],
      [
        cell("Proposal A: sell the whole 80% interest"),
        release(
          "All of the balance in Stourton's equity",
          "A sale of the whole investment makes the exchange loss final. All of Stourton's balance leaves equity and becomes part of the gain or loss on the sale.",
        ),
      ],
      [
        cell("Proposal B: sell 20% of the shares and keep 60%"),
        release(
          "None; a share moves to the noncontrolling interest",
          "Stourton would still control Ormskirk, so the sale is a transaction between owners. Nothing goes to net income. A quarter of Stourton's translation balance would be reassigned to the noncontrolling interest.",
        ),
      ],
      [
        cell("Proposal C: sell 50% of the shares and keep 30%"),
        release(
          "All of the balance in Stourton's equity",
          "Stourton would lose control and stop consolidating Ormskirk. A loss of control releases the whole balance, even though Stourton would keep a 30% interest. Releasing only a part applies when an investor sells part of an equity method investment in a foreign entity.",
        ),
      ],
      [
        cell("Proposal D: Ormskirk sells its repair shop and pays a dividend"),
        release(
          "None; the balance stays in Stourton's equity",
          "The balance is released only when Stourton sells its investment, loses control of Ormskirk, or substantially liquidates it. Selling one small operation and paying a dividend do none of these.",
        ),
      ],
    ]),
    p(
      "**Part 4.** Prepare the entries that Stourton would record in consolidation on January 2, Year 3, for two of the proposals. Treat each one as the only proposal carried out. Use the account Net assets of Ormskirk for all of its assets less its liabilities. To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs, and enter whole numbers.",
    ),
    p("**1.** Record Proposal A, the sale of the whole 80% interest."),
    journal("sale-all", FOREIGN_ACCOUNTS, [
      dr("Cash", 4750000),
      dr("Noncontrolling interest", 1100000),
      cr("Net assets of Ormskirk", 5500000),
      cr("Accumulated other comprehensive income", 264000),
      cr("Gain on sale of Ormskirk", 86000),
    ], [
      "Stourton removes all of Ormskirk's net assets, $5,500,000, and the partner's interest in them, $1,100,000. Its own share is $4,400,000, so the price exceeds it by $350,000.",
      "The $264,000 of translation losses in Stourton's equity must also be recognized in net income. The gain is $350,000 - $264,000 = $86,000.",
    ]),
    p("**2.** Record Proposal B, the sale of 20% of the shares to the local partner."),
    journal("sale-part", FOREIGN_ACCOUNTS, [
      dr("Cash", 1250000),
      cr("Noncontrolling interest", 1100000),
      cr("Accumulated other comprehensive income", 66000),
      cr("Additional paid-in capital", 84000),
    ], [
      "The noncontrolling interest rises by 20% of the net assets: 20% × $5,500,000 = $1,100,000.",
      "Stourton gives up a quarter of its holding, so a quarter of its translation loss moves with it: $264,000 × 20 ÷ 80 = $66,000. The credit reduces the debit balance.",
      "The rest is additional paid-in capital: $1,250,000 - $1,100,000 - $66,000 = $84,000. There is no gain, because Stourton keeps control.",
    ]),
  ],
};

/* ---- TBS-BAR-00078: sales-type lease with a residual value -------------- */

const WHY_CLASS = [
  "Direct financing, because Tetbury guarantees part of the residual value",
  "Operating, because the crane goes back to Wivenhoe at the end",
  "Sales-type, because the term covers a major part of the crane's life",
  "Sales-type, because Tetbury is reasonably certain to buy the crane",
];

const COMMISSION = [
  "Add it to the net investment in the lease",
  "Defer it and expense it evenly over six years",
  "Expense it on January 1, Year 1",
  "Record it as a reduction of sales revenue",
];

const WHAT_IF = [
  "Sales revenue and cost of goods sold would both fall; selling profit would not change",
  "Sales revenue and selling profit would both fall; cost of goods sold would not change",
  "The crane would stay on the books; each payment would be a deposit liability",
  "The crane would stay on the books; each payment would be lease income",
  "The lease would be accounted for in the same way",
];
const whatIf = picker(WHAT_IF);

const LESSOR_ACCOUNTS = [
  "Accounts receivable",
  "Cash",
  "Cost of goods sold",
  "Deposit liability",
  "Interest income",
  "Inventory",
  "Lease receivable",
  "Sales revenue",
  "Selling expense",
  "Unearned lease income",
  "Unguaranteed residual asset",
  "Variable lease income",
];

const craneLessor: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00078",
  title: "Lessor: a manufacturer's sales-type lease with a partly guaranteed residual value",
  blueprint: "II-I",
  skill: "Application",
  reference: "/textbooks/bar/technical-accounting-combinations-and-reporting/leases",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "agreement",
      "Lease Agreement Summary",
      p("**Lease of one harbor crane**"),
      table(
        ["Term", "Agreement"],
        [
          ["Lessor", "Wivenhoe Crane Co."],
          ["Lessee", "Tetbury Terminals Inc."],
          ["Commencement", "January 1, Year 1, when the crane was delivered and ready for use"],
          ["Lease term", "Six years, with no option to renew or to end the lease early"],
          ["Fixed payments", "$400,000 on January 1 of each year, beginning on January 1, Year 1"],
          ["Usage charge", "$45 for each hour that the crane operates, billed on December 31 and due 30 days later"],
          ["End of the lease", "Tetbury returns the crane, or it may buy the crane at its fair value on that date."],
          ["Residual value guarantee", "Tetbury guarantees that the crane will be worth at least $250,000 when it is returned."],
        ],
        { widths: [210, null] },
      ),
    ),
    exhibit(
      "email",
      "Email from the Controller",
      fields(
        ["From:", "Controller, Wivenhoe Crane Co."],
        ["To:", "Lease accounting"],
        ["Sent:", "January 8, Year 2"],
        ["Subject:", "Tetbury harbor crane"],
      ),
      p("Here is what you need to record the Tetbury lease:"),
      ul(
        "We built the crane. It was in finished goods inventory at a cost of $1,900,000, and its fair value on January 1, Year 1, was $2,338,732.",
        "The crane has an economic life of eight years. Other customers could use it without changes. We expect it to be worth $360,000 when the lease ends.",
        "The rate implicit in the lease is 6%. Our own borrowing rate is 5%.",
        "We paid our sales agent a $30,000 commission on January 1, Year 1, for signing the lease.",
        "We do not think that Tetbury is reasonably certain to buy the crane. We do expect to collect every payment and any amount due under the guarantee.",
        "Tetbury ran the crane for 1,480 hours in Year 1, and we billed those hours on December 31. It has made every payment on time.",
        "Our policy treats 75% or more of the economic life as a major part of it, and 90% or more of fair value as substantially all of it.",
      ),
    ),
    exhibit(
      "factors",
      "Present Value Factors",
      p("**Six periods**"),
      table(
        ["Factor", "5%", "6%"],
        [
          ["Present value of $1", "0.746215", "0.704961"],
          ["Present value of an ordinary annuity of $1 (payments at the end of each period)", "5.075692", "4.917324"],
          ["Present value of an annuity due of $1 (payments at the start of each period)", "5.329477", "5.212364"],
        ],
        { widths: [null, 130, 130], align: ["left", "right", "right"] },
      ),
    ),
  ],
  body: [
    p(
      "Wivenhoe Crane Co. builds cranes for ports. It usually sells them, but it leased one to Tetbury Terminals Inc. on January 1, Year 1. Wivenhoe reports under U.S. GAAP on a calendar-year basis. You are the accountant for the lease on Wivenhoe's side. Use the exhibits above.",
    ),
    p("**Part 1.** For each question in column A, select the answer in column B."),
    grid("classify", [330, 490], [
      [head("Question"), head("Answer")],
      [
        cell("How should Wivenhoe classify the lease?"),
        pick(
          WHY_CLASS,
          "Sales-type, because the term covers a major part of the crane's life",
          "A lease is sales-type if it meets any one of five criteria. The six-year term is 6 ÷ 8 = 75% of the crane's economic life, which Wivenhoe treats as a major part. The direct financing and operating categories are considered only when no criterion is met.",
        ),
      ],
      [
        cell("How should Wivenhoe account for the $30,000 commission?"),
        pick(
          COMMISSION,
          "Expense it on January 1, Year 1",
          "The commission is an initial direct cost. In a sales-type lease, it is expensed at commencement when the asset's fair value differs from its carrying amount. Here fair value is $2,338,732 and the carrying amount is $1,900,000. It would join the net investment only if the two were equal.",
        ),
      ],
    ]),
    p(
      "**Part 2.** In column B, enter each amount in column A at January 1, Year 1, before the first payment is received. Round each present value to the nearest dollar before you use it in another calculation, and enter whole numbers.",
    ),
    grid("commencement", [540, 280], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Lease receivable"),
        num(
          2261186,
          "The receivable is the present value of the payments and of the residual value that is guaranteed. Payments come at the start of each year, so the annuity due factor applies: $400,000 × 5.212364 = $2,084,946. The guarantee adds $250,000 × 0.704961 = $176,240. The total is $2,261,186.",
        ),
      ],
      [
        cell("Unguaranteed residual asset"),
        num(
          77546,
          "Wivenhoe expects the crane to be worth $360,000, but Tetbury guarantees only $250,000. The other $110,000 is unguaranteed. $110,000 × 0.704961 = $77,546.",
        ),
      ],
      [
        cell("Cost of goods sold"),
        num(
          1822454,
          "Wivenhoe has not sold the part of the crane that it expects to get back without a guarantee. Cost of goods sold leaves that part out: $1,900,000 - $77,546 = $1,822,454.",
        ),
      ],
      [
        cell("Selling profit"),
        num(
          438732,
          "Sales revenue is the lower of fair value and the lease receivable, so it is $2,261,186. Selling profit is $2,261,186 - $1,822,454 = $438,732. It equals fair value less the carrying amount: $2,338,732 - $1,900,000.",
        ),
      ],
    ]),
    p(
      "**Part 3.** Complete the schedule of the net investment in the lease, which includes the unguaranteed residual asset. The payment on January 1 of each year comes before that year's interest is earned. Round interest to the nearest dollar, and enter whole numbers.",
    ),
    grid("schedule", [340, 240, 240], [
      [head("Item"), head("Year 1 ($)"), head("Year 2 ($)")],
      [
        cell("Interest income"),
        num(
          116324,
          "The net investment starts at $2,261,186 + $77,546 = $2,338,732. The first payment arrives at once and carries no interest, which leaves $1,938,732 outstanding during Year 1. $1,938,732 × 6% = $116,324.",
        ),
        num(
          99303,
          "The payment on January 1, Year 2, reduces the net investment to $2,055,056 - $400,000 = $1,655,056. $1,655,056 × 6% = $99,303.",
        ),
      ],
      [
        cell("Net investment in the lease, December 31"),
        num(
          2055056,
          "Interest adds to the net investment during the year, and the next payment is not due until January 1. $1,938,732 + $116,324 = $2,055,056.",
        ),
        num(
          1754359,
          "$1,655,056 + $99,303 = $1,754,359. The balance keeps falling as payments arrive, and only the $360,000 residual value will be left when the lease ends.",
        ),
      ],
    ]),
    p(
      "**Part 4.** Prepare the journal entries described below. To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs, and enter whole numbers.",
    ),
    p(
      "**1.** Record the commencement of the lease on January 1, Year 1, before the first payment is received. Leave out the commission. Wivenhoe reports sales revenue and cost of goods sold separately.",
    ),
    journal("commencement-entry", LESSOR_ACCOUNTS, [
      dr("Lease receivable", 2261186),
      dr("Unguaranteed residual asset", 77546),
      dr("Cost of goods sold", 1822454),
      cr("Sales revenue", 2261186),
      cr("Inventory", 1900000),
    ], [
      "Wivenhoe removes the crane from inventory at its full cost of $1,900,000. In its place it records the lease receivable and the residual asset.",
      "The unguaranteed residual is left out of both sales revenue and cost of goods sold, because that part of the crane has not been sold.",
    ]),
    p("**2.** Record the usage charge for Year 1 on December 31, Year 1."),
    journal("usage-entry", LESSOR_ACCOUNTS, [dr("Accounts receivable", 66600), cr("Variable lease income", 66600)], [
      "The charge depends on how much Tetbury uses the crane, so it was never part of the lease receivable. Wivenhoe recognizes it as income in the year of the use.",
      "1,480 hours × $45 = $66,600. The amount was billed on December 31 and is still to be collected.",
    ]),
    p(
      "**Part 5.** For each change in the facts in column A, select its effect in column B. Treat each change on its own.",
    ),
    grid("what-if", [330, 490], [
      [head("Change in the facts"), head("Effect")],
      [
        cell("No one guarantees any of the $360,000 residual value."),
        whatIf(
          "Sales revenue and cost of goods sold would both fall; selling profit would not change",
          "The $176,240 present value of the guarantee would move from the lease receivable to the unguaranteed residual asset. Both sales revenue and cost of goods sold would fall by that amount, so the profit would stay at $438,732. The lease would still be sales-type because of its term.",
        ),
      ],
      [
        cell("On January 1, Year 1, collection of the payments is not probable."),
        whatIf(
          "The crane would stay on the books; each payment would be a deposit liability",
          "Doubt about collection does not change the classification, because it is not one of the five criteria. It does stop Wivenhoe from removing the crane and recording a profit. Payments received are a deposit liability until the doubt is resolved.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00079: governmental funds operating statement -------------- */

const MAJOR = [
  "Major, because its assets pass both parts of the size test",
  "Major, because its expenditures pass both parts of the size test",
  "Major, because its revenues pass both parts of the size test",
  "Major, because the city considers it particularly important to users",
  "Not major, because no single element passes both parts of the size test",
];
const majorFund = picker(MAJOR);

const operatingStatement: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00079",
  title: "Governmental funds: statement of revenues, expenditures, and changes in fund balances, and major funds",
  blueprint: "III-A-2",
  skill: "Application",
  reference: "/textbooks/bar/governmental-financial-statements/governmental-funds-financial-statements",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "accounts",
      "General Fund Operating Accounts",
      p("**City of Everleigh: General Fund**\n**Balances recorded by the staff, year ended June 30, Year 2**"),
      table(
        ["Account", "Debit ($)", "Credit ($)"],
        [
          ["Fund balance, July 1, Year 1", "", "4,150,000"],
          ["Property tax revenue", "", "12,400,000"],
          ["Sales tax revenue", "", "5,200,000"],
          ["Intergovernmental revenue", "", "1,900,000"],
          ["Licenses, permits, and charges for services", "", "1,350,000"],
          ["Proceeds of tax anticipation notes", "", "1,500,000"],
          ["Proceeds from the sale of a fire truck", "", "140,000"],
          ["Transfers in", "", "210,000"],
          ["Expenditures: general government", "3,300,000", ""],
          ["Expenditures: public safety", "8,900,000", ""],
          ["Expenditures: public works", "3,650,000", ""],
          ["Expenditures: culture and recreation", "1,480,000", ""],
          ["Expenditures: interest", "25,000", ""],
          ["Expenditures: capital outlay", "760,000", ""],
          ["Transfers out", "2,500,000", ""],
        ],
        { widths: [null, 150, 150], align: ["left", "right", "right"] },
      ),
      p("Balance sheet accounts other than fund balance are left out."),
    ),
    exhibit(
      "notes",
      "Notes from the Finance Office",
      ol(
        "**Property taxes.** The Year 2 levy was $12,650,000, and $250,000 of it is expected to be uncollectible. The city collected $11,700,000 by June 30 and another $330,000 by August 20. It expects the last $370,000 in the spring of Year 3. No taxes from earlier years were unpaid at July 1, Year 1. The city uses a 60-day availability period.",
        "**Tax anticipation notes.** The $1,500,000 of notes was issued on March 1 and will be repaid on August 31 from the first tax collections of Year 3. Interest of $25,000 through June 30 was paid that day.",
        "**Transfers in.** The $210,000 is a repayment from the Grants Fund. The General Fund had paid for police training that was the Grants Fund's cost, and it had charged the amount to public safety.",
        "**Patrol cars.** On June 30, the police department received patrol cars under a four-year lease. The present value of the payments is $520,000, and the first is due on June 30, Year 3. The staff recorded nothing.",
        "**Transfers out.** The General Fund sent $1,600,000 to the Debt Service Fund and $900,000 to the Capital Projects Fund. Neither amount will be repaid.",
        "**Library bonds.** The Capital Projects Fund issued $8,000,000 of 20-year bonds for $8,240,000. The underwriter kept $110,000 for its fee and paid the city the other $8,130,000. The fund spent $5,600,000 on the new library and earned and received a $1,200,000 state construction grant.",
      ),
      p("The city reports proceeds from sales of capital assets as other financing sources."),
    ),
    exhibit(
      "fund-data",
      "Fund Data for the Major Fund Test",
      p("**Year ended June 30, Year 2, after all corrections**"),
      table(
        [
          "Fund",
          "Assets and deferred outflows ($)",
          "Liabilities and deferred inflows ($)",
          "Revenues ($)",
          "Expenditures or expenses ($)",
        ],
        [
          ["Debt Service Fund", "900,000", "100,000", "1,500,000", "3,600,000"],
          ["Street Improvement Fund", "2,700,000", "300,000", "3,300,000", "3,000,000"],
          ["Grants Fund", "2,500,000", "500,000", "2,700,000", "2,600,000"],
          ["Library Fund", "700,000", "60,000", "800,000", "780,000"],
          ["**Total, all governmental funds**", "**24,000,000**", "**6,000,000**", "**31,000,000**", "**34,500,000**"],
          [
            "**Total, governmental and enterprise funds**",
            "**96,000,000**",
            "**41,000,000**",
            "**52,000,000**",
            "**54,500,000**",
          ],
        ],
        { widths: [null, 140, 140, 130, 140], align: ["left", "right", "right", "right", "right"] },
      ),
      p(
        "The library board asked for the Library Fund to have a column of its own. The finance director agreed, having concluded that the fund is particularly important to the people who read the statements.",
      ),
    ),
  ],
  body: [
    p(
      "The City of Everleigh is preparing its governmental funds financial statements for the year ended June 30, Year 2. You are an accountant in the finance office. The staff's accounts need some corrections before the statements can be prepared. Use the exhibits above.",
    ),
    p(
      "**Part 1.** Complete the General Fund's statement of revenues, expenditures, and changes in fund balances. Correct the staff's balances where the notes from the finance office call for it. Enter whole numbers. Enter a deficiency, or a net financing use, as a negative number, using a leading minus sign. If an amount is nil, enter a zero.",
    ),
    grid("general-fund", [540, 280], [
      [head("General Fund"), head("Amount ($)")],
      [
        cell("Property taxes"),
        num(
          12030000,
          "A fund recognizes the taxes levied for the year that are collected during the year or within 60 days after it. $11,700,000 + $330,000 = $12,030,000. The $370,000 expected in the spring is not available, so it is a deferred inflow of resources.",
        ),
      ],
      [cell("Sales taxes, intergovernmental, and other revenues"), cell("8,450,000", "right")],
      [
        cell("Expenditures: public safety"),
        num(
          8690000,
          "The training was the Grants Fund's cost, so its payment is a reimbursement, not a transfer. The General Fund takes the amount out of its own expenditures. $8,900,000 - $210,000 = $8,690,000.",
        ),
      ],
      [cell("Expenditures: other current, and interest"), cell("8,455,000", "right")],
      [
        cell("Expenditures: capital outlay"),
        num(
          1280000,
          "A fund treats a new lease like a purchase paid for with borrowed money. It reports capital outlay equal to the present value of the payments when the lease begins. $760,000 + $520,000 = $1,280,000.",
        ),
      ],
      [
        cell("**Excess (deficiency) of revenues over expenditures**"),
        num(
          2055000,
          "Revenues are $12,030,000 + $8,450,000 = $20,480,000. Expenditures are $8,690,000 + $8,455,000 + $1,280,000 = $18,425,000. The excess is $2,055,000, before any other financing sources and uses.",
        ),
      ],
      [cell("Other financing sources: sale of a fire truck"), cell("140,000", "right")],
      [
        cell("Other financing sources: tax anticipation notes"),
        num(
          0,
          "The notes will be repaid within months from the fund's own tax collections. Short-term borrowing of this kind is a liability of the fund, not an other financing source, so the $1,500,000 does not appear in this statement.",
        ),
      ],
      [
        cell("Other financing sources: lease of patrol cars"),
        num(
          520000,
          "The lease brings in financing equal to the present value of the payments. It matches the capital outlay of $520,000, so the lease does not change fund balance on its first day.",
        ),
      ],
      [
        cell("**Total other financing sources (uses), including any transfers**"),
        num(
          -1840000,
          "The sale and the lease bring in $140,000 + $520,000 = $660,000. Transfers out use $1,600,000 + $900,000 = $2,500,000. The net amount is $660,000 - $2,500,000 = -$1,840,000.",
        ),
      ],
      [
        cell("**Net change in fund balance**"),
        num(
          215000,
          "$2,055,000 - $1,840,000 = $215,000. Added to the opening $4,150,000, it gives an ending fund balance of $4,365,000.",
        ),
      ],
    ]),
    p("**Part 2.** In column B, enter each amount in column A for the Capital Projects Fund. Enter whole numbers."),
    grid("capital-projects", [540, 280], [
      [head("Capital Projects Fund"), head("Amount ($)")],
      [
        cell("Total expenditures"),
        num(
          5710000,
          "The underwriter's fee is an expenditure, even though the city never had the cash. $5,600,000 of construction + $110,000 = $5,710,000.",
        ),
      ],
      [
        cell("Total other financing sources"),
        num(
          9140000,
          "The bonds are reported at their full face amount and the premium on its own line, with nothing taken off for the fee. $8,000,000 + $240,000 + the $900,000 transfer in = $9,140,000. The state grant is revenue.",
        ),
      ],
    ]),
    p(
      "**Part 3.** Decide whether the city should report each fund in column A as a major fund, using the size test and the other facts in the exhibits. Select the conclusion in column B. An option may be selected once, more than once, or not at all.",
    ),
    grid("major", [300, 520], [
      [head("Fund"), head("Conclusion")],
      [
        cell("Debt Service Fund"),
        majorFund(
          "Major, because its expenditures pass both parts of the size test",
          "A fund is major if one element is at least 10% of the total for governmental funds and 5% of the total for governmental and enterprise funds combined. Expenditures are $3,600,000 ÷ $34,500,000 = 10.4% of the first and $3,600,000 ÷ $54,500,000 = 6.6% of the second.",
        ),
      ],
      [
        cell("Street Improvement Fund"),
        majorFund(
          "Major, because its revenues pass both parts of the size test",
          "Revenues are $3,300,000 ÷ $31,000,000 = 10.6% of the governmental total and $3,300,000 ÷ $52,000,000 = 6.3% of the combined total. Its assets reach 11.3% of the first total but only 2.8% of the second.",
        ),
      ],
      [
        cell("Grants Fund"),
        majorFund(
          "Not major, because no single element passes both parts of the size test",
          "Assets are 10.4% of the governmental total but only 2.6% of the combined total. Revenues are 5.2% of the combined total but only 8.7% of the governmental total. The same element has to pass both parts, so the fund goes into the nonmajor column.",
        ),
      ],
      [
        cell("Library Fund"),
        majorFund(
          "Major, because the city considers it particularly important to users",
          "None of its elements comes near 10% of the governmental total, so it is not major by size. A government may still report a fund as major when management believes that it is particularly important to users. The finance director has reached that conclusion.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00080: a city's capital assets ----------------------------- */

const CITY_ACCOUNTS = [
  "Accumulated depreciation: buildings",
  "Accumulated depreciation: equipment",
  "Buildings",
  "Capital grants and contributions",
  "Cash",
  "Equipment",
  "Expenditures: capital outlay",
  "Gain on sale of capital assets",
  "Impairment loss",
  "Land",
  "Loss on sale of capital assets",
  "Other financing sources: sale of capital assets",
];

const cityAssets: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00080",
  title: "Capital assets of a city: a purchase, a donation, a sale, and an impairment",
  blueprint: "III-C-3",
  skill: "Application",
  reference: "/textbooks/bar/governmental-transactions-and-items/capital-assets-and-infrastructure",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "records",
      "Capital Asset Records",
      p("**City of Mossdale: governmental activities**\n**January 1, Year 2**"),
      table(
        ["Class", "Cost ($)", "Accumulated depreciation ($)"],
        [
          ["Land", "5,000,000", "None"],
          ["Buildings", "24,000,000", "9,600,000"],
          ["Equipment", "7,500,000", "3,900,000"],
          ["**Total**", "**36,500,000**", "**13,500,000**"],
        ],
        { widths: [null, 190, 220], align: ["left", "right", "right"] },
      ),
      p("**City policies**"),
      ul(
        "Buildings and equipment are depreciated on a straight-line basis, by the month, from the date they are placed in service to the date they are sold.",
        "The General Fund reports proceeds from sales of capital assets as other financing sources, whatever the amount.",
        "Impairment losses are credited to accumulated depreciation.",
      ),
      p("**Depreciation already calculated for Year 2**"),
      ul(
        "Buildings: $480,000, which includes the Civic Hall. The city bought and sold no buildings.",
        "Equipment owned all year: $690,000. This amount leaves out the snowplow and the street sweeper described in the memo from public works.",
      ),
    ),
    exhibit(
      "memo",
      "Memo from Public Works",
      fields(
        ["To:", "Finance Department"],
        ["From:", "Department of Public Works"],
        ["Date:", "January 11, Year 3"],
        ["Subject:", "Capital asset changes in Year 2"],
      ),
      ul(
        "**Snowplow.** The General Fund bought a snowplow for $420,000 and paid $15,000 to have it delivered and $25,000 to have the plow blade and lights installed. It also paid $8,000 to train the drivers. The snowplow was placed in service on April 1. We expect to use it for 10 years and then sell it for $40,000.",
        "**Park land.** On June 15, a developer gave the city a parcel of land for a park. The developer had paid $350,000 for it years ago. Buying a similar parcel that day would have cost the city $900,000.",
        "**Street sweeper.** On July 1, the city sold a street sweeper for $70,000 in cash, which went to the General Fund. The sweeper cost $260,000 and had a 10-year life with no salvage value. Its accumulated depreciation was $156,000 on January 1.",
      ),
    ),
    exhibit(
      "report",
      "Building Official's Report",
      p("**Mossdale Civic Hall**\n**December 31, Year 2**"),
      p(
        "A new state fire code took effect today. Under the new code, the Civic Hall may seat no more than 900 people. It was built to seat 1,200, and it has been full for most events. The code is permanent, and nothing like it was expected when the hall was built. The building itself is sound, and the city will go on using it.",
      ),
      table(
        ["Civic Hall", "Amount ($)"],
        [
          ["Original cost", "10,000,000"],
          ["Accumulated depreciation, December 31, Year 2", "3,600,000"],
          ["Cost to build a similar hall today", "14,000,000"],
          ["Cost of new aisles and exits for 900 seats", "700,000"],
        ],
        { widths: [null, 180], align: ["left", "right"] },
      ),
      p("The $700,000 of work will begin in Year 3. The city considers the loss of 300 seats a significant decline in the service the hall provides."),
    ),
  ],
  body: [
    p(
      "You are an accountant for the City of Mossdale. You are recording the Year 2 changes in the city's general capital assets, both in the General Fund and in the government-wide statements. The city has a December 31 year-end. Use the exhibits above.",
    ),
    p(
      "**Part 1.** In column B, enter each amount in column A for the government-wide statements. Enter whole numbers.",
    ),
    grid("amounts", [540, 280], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Cost of the snowplow"),
        num(
          460000,
          "Cost includes what it takes to put the asset in place and ready for use. $420,000 + $15,000 of delivery + $25,000 of installation = $460,000. Training the drivers is an expense, because it does not prepare the snowplow itself.",
        ),
      ],
      [
        cell("Depreciation of the snowplow for Year 2"),
        num(
          31500,
          "The snowplow was in service for nine months. ($460,000 - $40,000) ÷ 10 years × 9/12 = $31,500.",
        ),
      ],
      [
        cell("Carrying amount of the street sweeper when it was sold"),
        num(
          91000,
          "Depreciation runs to the date of the sale. Six months add $260,000 ÷ 10 × 6/12 = $13,000, so accumulated depreciation is $169,000. $260,000 - $169,000 = $91,000.",
        ),
      ],
      [
        cell("Impairment loss on the Civic Hall"),
        num(
          1600000,
          "A change in the law caused the decline, so the loss is measured by the service units lost. The hall lost 300 of 1,200 seats, or 25%. Its carrying amount is $10,000,000 - $3,600,000 = $6,400,000, and 25% of that is $1,600,000. Restoration cost is used for physical damage, and the hall has none.",
        ),
      ],
    ]),
    p(
      "**Part 2.** Prepare the journal entries described below. To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs, and enter whole numbers. If no entry is required, check the No Entry Required box.",
    ),
    p("**1.** Record the gift of the park land in the General Fund."),
    journal("land-fund", CITY_ACCOUNTS, "none", [
      "Governmental funds report current financial resources. The gift brought in land, not cash or anything that will soon become cash, so the General Fund records nothing.",
      "The government-wide statements do report it, as land of $900,000 and as capital grants and contributions.",
    ]),
    p("**2.** Record the sale of the street sweeper in the General Fund."),
    journal(
      "sale-fund",
      CITY_ACCOUNTS,
      [dr("Cash", 70000), cr("Other financing sources: sale of capital assets", 70000)],
      [
        "The General Fund never carried the sweeper as an asset, so it has no cost to remove and no gain or loss to report. It records only the cash received.",
        "The city's policy is to report the $70,000 as an other financing source.",
      ],
    ),
    p(
      "**3.** Record the sale of the street sweeper in the government-wide statements. Assume that depreciation through July 1 has been recorded.",
    ),
    journal(
      "sale-wide",
      CITY_ACCOUNTS,
      [
        dr("Cash", 70000),
        dr("Accumulated depreciation: equipment", 169000),
        dr("Loss on sale of capital assets", 21000),
        cr("Equipment", 260000),
      ],
      [
        "The entry removes the sweeper's cost of $260,000 and its accumulated depreciation of $156,000 + $13,000 = $169,000.",
        "The city received $70,000 for an asset with a carrying amount of $91,000, so it has a loss of $21,000.",
      ],
    ),
    p("**4.** Record the impairment of the Civic Hall in the government-wide statements."),
    journal(
      "impairment",
      CITY_ACCOUNTS,
      [dr("Impairment loss", 1600000), cr("Accumulated depreciation: buildings", 1600000)],
      [
        "The loss of $1,600,000 reduces the hall's carrying amount. Under the city's policy, the credit goes to accumulated depreciation, so the original cost stays in the records.",
        "The General Fund makes no entry, because it does not report capital assets.",
      ],
    ),
    p(
      "**Part 3.** In column B, enter the balance of each item in column A in the government-wide statements at December 31, Year 2. Enter whole numbers.",
    ),
    grid("balances", [540, 280], [
      [head("Item"), head("Balance ($)")],
      [
        cell("Land"),
        num(
          5900000,
          "Donated capital assets are recorded at acquisition value, which is what the city would have paid for similar land that day. $5,000,000 + $900,000 = $5,900,000. The developer's own cost does not matter.",
        ),
      ],
      [
        cell("Equipment, at cost"),
        num(
          7700000,
          "The snowplow comes in at its cost, and the sweeper goes out at its original cost. $7,500,000 + $460,000 - $260,000 = $7,700,000.",
        ),
      ],
      [
        cell("Accumulated depreciation: equipment"),
        num(
          4465500,
          "Year 2 depreciation is $690,000 + $31,500 on the snowplow + $13,000 on the sweeper = $734,500. The sale removes $169,000. $3,900,000 + $734,500 - $169,000 = $4,465,500.",
        ),
      ],
      [
        cell("Accumulated depreciation: buildings"),
        num(
          11680000,
          "$9,600,000 + $480,000 of depreciation + $1,600,000 of impairment = $11,680,000.",
        ),
      ],
      [
        cell("**Capital assets, net**"),
        num(
          21454500,
          "Cost is $5,900,000 + $24,000,000 + $7,700,000 = $37,600,000. Accumulated depreciation is $11,680,000 + $4,465,500 = $16,145,500. The net amount is $21,454,500.",
        ),
      ],
    ]),
  ],
};

export const simulations: TbsQuestion[] = [
  workingCapitalTerms,
  seedMill,
  projection,
  twoTargets,
  revenueContracts,
  businessOrAssets,
  foreignSubsidiary,
  craneLessor,
  operatingStatement,
  cityAssets,
];
