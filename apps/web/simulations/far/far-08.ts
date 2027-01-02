import type { TbsQuestion } from "@cpabear/core/simulation/types";
import {
  ANY_TIMES,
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
  picker,
  review,
  rp,
  segment,
  table,
  ul,
} from "../build";

/**
 * FAR task-based simulations TBS-FAR-00071 to TBS-FAR-00080: operating cash
 * flows by the direct method, adjusting entries and a corrected income
 * statement, foreign currency transactions, cash and cash equivalents, a
 * fixed asset subledger reconciliation, notes payable, stockholders' equity,
 * revenue over time, a net operating loss, and a lessee's lease memo.
 */

const ENTRY_RULES = [
  "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use each account on only one line of an entry, and use only as many lines as the entry needs.",
  "Enter whole numbers.",
  "If no entry is required, check the No Entry Required box above the table.",
];

/* ---- TBS-FAR-00071: statement of cash flows, the direct method ---------- */

const directPlace = picker([
  "A line of the operating section",
  "Only the reconciliation of net income to net cash from operating activities",
  "The investing section",
  "The financing section",
  "The disclosure of noncash investing and financing activities",
]);

const directMethod: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00071",
  title: "Statement of cash flows: operating activities by the direct method",
  blueprint: "I-A-5",
  skill: "Analysis",
  reference: "/textbooks/far/financial-statement-presentation/statement-of-cash-flows",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "income",
      "Income Statement",
      p("**Sorrelby Garden Tools Inc.**\n**Income Statement**\n**Year Ended December 31, Year 2**"),
      table(
        ["", "Amount ($)"],
        [
          ["Sales", "4,200,000"],
          ["Cost of goods sold", "(2,520,000)"],
          ["Gross profit", "1,680,000"],
          ["Salaries and wages expense", "(690,000)"],
          ["Depreciation expense", "(145,000)"],
          ["Other operating expenses", "(318,000)"],
          ["Gain on sale of equipment", "18,000"],
          ["Operating income", "545,000"],
          ["Interest income", "6,000"],
          ["Interest expense", "(57,000)"],
          ["Income before income taxes", "494,000"],
          ["Income tax expense", "(123,500)"],
          ["**Net income**", "**370,500**"],
        ],
        { widths: [null, 180], align: ["left", "right"] },
      ),
    ),
    exhibit(
      "balance-sheets",
      "Comparative Balance Sheets",
      p("**Sorrelby Garden Tools Inc.**\n**Balance Sheets**\n**December 31, Year 2 and Year 1**"),
      table(
        ["", "Year 2 ($)", "Year 1 ($)"],
        [
          ["Cash", "248,000", "196,000"],
          ["Accounts receivable, gross", "447,000", "412,000"],
          ["Allowance for credit losses", "(30,000)", "(24,000)"],
          ["Inventory", "655,000", "610,000"],
          ["Prepaid operating expenses", "22,000", "30,000"],
          ["Equipment", "1,670,000", "1,480,000"],
          ["Accumulated depreciation", "(581,000)", "(520,000)"],
          ["**Total assets**", "**2,431,000**", "**2,184,000**"],
          ["Accounts payable", "349,000", "288,000"],
          ["Salaries and wages payable", "27,000", "34,000"],
          ["Accrued operating expenses", "25,000", "19,000"],
          ["Interest payable", "12,000", "8,000"],
          ["Income taxes payable", "18,000", "31,000"],
          ["Unearned revenue", "52,000", "38,000"],
          ["Dividends payable", "40,000", "35,000"],
          ["Note payable, bank", "100,000", "150,000"],
          ["Bonds payable", "700,000", "700,000"],
          ["Discount on bonds payable", "(35,000)", "(40,000)"],
          ["Deferred tax liability", "73,500", "62,000"],
          ["Common stock", "200,000", "200,000"],
          ["Retained earnings", "869,500", "659,000"],
          ["**Total liabilities and stockholders' equity**", "**2,431,000**", "**2,184,000**"],
        ],
        { widths: [null, 150, 150], align: ["left", "right", "right"] },
      ),
    ),
    exhibit(
      "notes",
      "Controller's Ledger Notes",
      fields(
        ["To:", "Senior accountant"],
        ["From:", "Imre Trebilcock, Controller"],
        ["Date:", "January 28, Year 3"],
        ["Subject:", "Details for the Year 2 statement of cash flows"],
      ),
      ol(
        "Sales are made on account, except that some garden centers pay in advance for spring orders. Those advances are recorded in unearned revenue until the tools are delivered.",
        "Other operating expenses include $21,000 of credit loss expense. During Year 2 we wrote off $15,000 of customer accounts, and we recovered none.",
        "Accounts payable at December 31, Year 2, include $40,000 owed to Ruddock Machine Works for a packaging machine delivered on December 18, Year 2, and paid for on January 15, Year 3. Everything else in accounts payable, in both years, is owed to suppliers of inventory.",
        "Sorrelby buys all of its tools from manufacturers, so cost of goods sold includes no salaries or depreciation. Prepaid and accrued operating expenses both relate to other operating expenses.",
        "On June 9, Year 2, we sold equipment that cost $110,000, with accumulated depreciation of $84,000, for $44,000 in cash. We paid $260,000 in cash for other new equipment.",
        "Interest expense includes $5,000 of amortization of the discount on bonds payable. All of the interest income was received in cash.",
        "Income tax expense is $112,000 current and $11,500 deferred.",
        "The board declared dividends of $160,000 in Year 2. We also repaid $50,000 of the bank note. The bonds mature in Year 9.",
      ),
    ),
  ],
  body: [
    p(
      "Sorrelby Garden Tools Inc., a nonissuer, sells hand tools to garden centers and reports on the calendar year. Its lender has asked for a statement of cash flows prepared by the direct method. You are the senior accountant preparing the operating section for Year 2.",
    ),
    p("**Part 1.** Using the exhibits above, enter in column B the amount of each line of the operating section."),
    ul(
      "Enter whole numbers, and enter every amount as a positive number.",
      "The line for interest received is given. The last row is the net total of all of the lines.",
    ),
    grid("operating", [560, 260], [
      [head("Operating section, year ended December 31, Year 2"), head("Amount ($)")],
      [
        cell("Cash received from customers"),
        num(
          4164000,
          "Gross receivables rose by $35,000, so that much of the year's sales is still uncollected. The $15,000 written off also left receivables without bringing in cash. Advances from customers rose by $14,000, which is cash received but not yet in sales. $4,200,000 - $35,000 - $15,000 + $14,000 = $4,164,000.",
        ),
      ],
      [cell("Cash received from interest"), cell("6,000", "right")],
      [
        cell("Cash paid to suppliers of inventory"),
        num(
          2544000,
          "Inventory rose by $45,000, so purchases were $2,520,000 + $45,000 = $2,565,000. The amount owed to inventory suppliers rose from $288,000 to $309,000 ($349,000 - $40,000 for the machine), so $21,000 of the purchases is unpaid. $2,565,000 - $21,000 = $2,544,000. Leaving the machine in payables would give $2,504,000.",
        ),
      ],
      [
        cell("Cash paid to employees"),
        num(
          697000,
          "Salaries and wages payable fell from $34,000 to $27,000. Sorrelby therefore paid the whole of the year's expense and $7,000 of what it owed at the start: $690,000 + $7,000 = $697,000.",
        ),
      ],
      [
        cell("Cash paid for other operating expenses"),
        num(
          283000,
          "Credit loss expense uses no cash, so it comes out first: $318,000 - $21,000 = $297,000. Prepaid expenses fell by $8,000, so part of the expense was paid for in Year 1. Accrued expenses rose by $6,000, so part is not yet paid. $297,000 - $8,000 - $6,000 = $283,000.",
        ),
      ],
      [
        cell("Cash paid for interest"),
        num(
          48000,
          "Amortizing the bond discount adds to interest expense without a payment, so the $5,000 comes out. Interest payable rose by $4,000, which is expense not yet paid. $57,000 - $5,000 - $4,000 = $48,000.",
        ),
      ],
      [
        cell("Cash paid for income taxes"),
        num(
          125000,
          "The $11,500 of deferred tax expense used no cash, which leaves $112,000 of current expense. Income taxes payable fell by $13,000, so Sorrelby paid that much more than the year's current tax. $123,500 - $11,500 + $13,000 = $125,000.",
        ),
      ],
      [
        cell("Net cash provided by operating activities"),
        num(
          473000,
          "Add the two receipts and subtract the five payments: $4,164,000 + $6,000 - $2,544,000 - $697,000 - $283,000 - $48,000 - $125,000 = $473,000. The indirect method gives the same total. It also agrees with cash: $473,000 - $216,000 investing - $205,000 financing = $52,000, the increase from $196,000 to $248,000.",
        ),
      ],
    ]),
    p(
      "**Part 2.** A company that uses the direct method also presents a reconciliation of net income to net cash from operating activities. For each item in column A, select in column B where it appears in Sorrelby's Year 2 statement of cash flows or its related schedules. " +
        ANY_TIMES,
    ),
    grid("placement", [360, 460], [
      [head("Item"), head("Where it appears")],
      [
        cell("Depreciation expense of $145,000"),
        directPlace(
          "Only the reconciliation of net income to net cash from operating activities",
          "The direct method lists cash receipts and payments, and depreciation is neither. It reduced net income, though, so the separate reconciliation adds it back.",
        ),
      ],
      [
        cell("The $44,000 received for the equipment sold on June 9"),
        directPlace(
          "The investing section",
          "Cash from selling equipment is an investing inflow. It is reported at the full amount received, $44,000, and not at the equipment's $26,000 carrying amount.",
        ),
      ],
      [
        cell("The $18,000 gain on that sale"),
        directPlace(
          "Only the reconciliation of net income to net cash from operating activities",
          "The gain is not a cash receipt of its own, because it is already inside the $44,000 of proceeds. It did raise net income, so the reconciliation subtracts it.",
        ),
      ],
      [
        cell("The packaging machine bought from Ruddock Machine Works"),
        directPlace(
          "The disclosure of noncash investing and financing activities",
          "The machine was delivered in December but not paid for until January, Year 3. No cash moved in Year 2, so the $40,000 purchase is disclosed as a noncash investing activity. The payment is an investing outflow of Year 3.",
        ),
      ],
      [
        cell("Interest paid on the bonds"),
        directPlace(
          "A line of the operating section",
          "Under U.S. GAAP, interest paid is an operating cash flow, even though the bonds are financing. The direct method shows it as a line of its own.",
        ),
      ],
      [
        cell("Dividends paid to Sorrelby's shareholders"),
        directPlace(
          "The financing section",
          "Dividends paid are a return to the owners, which is a financing outflow. The amount is $160,000 declared less the $5,000 rise in dividends payable, or $155,000. They are not an expense, so the operating section never includes them.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-FAR-00072: adjusting entries and a corrected income statement -- */

const ADJUSTING_ACCOUNTS = [
  "Accounts payable",
  "Accumulated depreciation",
  "Cash",
  "Cost of goods sold",
  "Depreciation expense",
  "Equipment",
  "Gain on sale of equipment",
  "General and administrative expenses",
  "Interest expense",
  "Interest payable",
  "Prepaid expenses",
  "Sales and service revenue",
  "Selling expenses",
  "Unearned revenue",
];

const adjustingEntries: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00072",
  title: "Income statement: year-end adjusting entries and the corrected multiple-step statement",
  blueprint: "I-A-2",
  skill: "Analysis",
  reference: "/textbooks/far/foundations/adjusting-journal-entries",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "draft",
      "Draft Income Statement",
      p(
        "**Cawdrey Lighting Supply Inc.**\n**Income Statement (Draft)**\n**Year Ended December 31, Year 2**\nPrepared from the unadjusted trial balance",
      ),
      table(
        ["", "Amount ($)"],
        [
          ["Sales and service revenue", "3,480,000"],
          ["Cost of goods sold", "(2,126,000)"],
          ["Gross profit", "1,354,000"],
          ["Selling expenses", "(512,000)"],
          ["General and administrative expenses", "(498,000)"],
          ["Operating income", "344,000"],
          ["Other income and expense:", ""],
          ["Interest income", "5,000"],
          ["Interest expense", "(30,000)"],
          ["Gain on sale of equipment", "14,000"],
          ["Income before income taxes", "333,000"],
          ["Income tax expense", "Not yet recorded"],
        ],
        { widths: [null, 180], align: ["left", "right"] },
      ),
    ),
    exhibit(
      "documents",
      "Source Documents",
      p("**Excerpts from the Year 2 files**"),
      ol(
        "**Service agreement, Stallard Hotels.** Cawdrey will maintain the lighting in Stallard's nine hotels for 12 months, from October 1, Year 2, to September 30, Year 3. The fee is $54,000, paid in full on October 1, Year 2. Cawdrey provides the service evenly over the agreement.",
        "**Support contract, Loxley Scanners.** Loxley will service Cawdrey's warehouse scanners for 12 months from September 1, Year 2. Cawdrey paid the $28,800 fee on September 1, Year 2.",
        "**Note payable, Marrable Bank.** Principal $480,000, dated May 1, Year 1, due April 30, Year 6. Interest at 7.5% a year is payable each April 30 and October 31. The October 31, Year 2, payment was made on time.",
        "**Invoice, conveyor system.** Cost $260,000, delivered, installed, and placed in service on July 1, Year 2. The useful life is 8 years and the residual value is $20,000.",
        "**Bill of sale, delivery van.** Sold on May 14, Year 2, for $31,000 in cash. The van had cost $62,000, and its accumulated depreciation on that date was $45,000.",
        "**Purchase order to Vanterrel Fixtures.** Placed on December 28, Year 2, for $85,000 of fixtures, FOB destination. The fixtures arrived on January 11, Year 3.",
      ),
    ),
    exhibit(
      "ledger",
      "Email from Bookkeeper",
      fields(
        ["From:", "Tamsin Wimpole, Bookkeeper"],
        ["To:", "Senior accountant"],
        ["Sent:", "January 14, Year 3"],
        ["Subject:", "How I booked these in Year 2"],
      ),
      ul(
        "**Stallard Hotels:** I credited the $54,000 to sales and service revenue on October 1.",
        "**Loxley Scanners:** I debited the $28,800 to general and administrative expenses on September 1.",
        "**Marrable Bank:** interest expense for the year is January through October. There is nothing in interest payable.",
        "**Conveyor:** I debited the $260,000 to equipment on July 1. The Year 2 depreciation entry covers everything we owned on January 1, but not the conveyor.",
        "**Delivery van:** I recorded the cash, removed the cost and the accumulated depreciation, and credited the difference to gain on sale of equipment.",
        "**Freight:** the $46,000 we paid carriers to deliver goods to customers is in cost of goods sold. So is the $39,000 of freight on goods coming in from suppliers.",
        "**Vanterrel Fixtures:** I have not booked anything for the purchase order.",
      ),
      p(
        "We use straight-line depreciation, figured to the month. Depreciation of warehouse and office equipment goes to general and administrative expenses, and delivery to customers belongs in selling expenses. We have not recorded or paid any income tax for Year 2.",
      ),
    ),
  ],
  body: [
    p(
      "Cawdrey Lighting Supply Inc., a nonissuer, distributes light fixtures and services lighting for hotels. It reports on the calendar year, and its books for Year 2 are still open. You are the senior accountant finishing the Year 2 income statement from the exhibits above.",
    ),
    p("**Part 1.** Prepare the entry, if any, that Cawdrey needs at December 31, Year 2, for each matter below."),
    ul(...ENTRY_RULES, "Record depreciation of the conveyor in the expense account that the bookkeeper's email names."),
    p("**1.** The service agreement with Stallard Hotels."),
    journal(
      "stallard",
      ADJUSTING_ACCOUNTS,
      [dr("Sales and service revenue", 40500), cr("Unearned revenue", 40500)],
      [
        "Cawdrey earns the fee evenly over 12 months, and only October through December had passed by year-end. The other 9 months are still owed to the customer, so that part is a liability.",
        "The full fee went to revenue on October 1, so the entry takes out the unearned part: $54,000 × 9/12 = $40,500. That leaves $13,500 in Year 2 revenue.",
      ],
    ),
    p("**2.** The support contract with Loxley Scanners."),
    journal(
      "loxley",
      ADJUSTING_ACCOUNTS,
      [dr("Prepaid expenses", 19200), cr("General and administrative expenses", 19200)],
      [
        "The contract covers September, Year 2, through August, Year 3. Four months were used by year-end, and the other 8 months are an asset.",
        "The whole fee was expensed when paid, so the entry moves the unused part to prepaid expenses: $28,800 × 8/12 = $19,200.",
      ],
    ),
    p("**3.** Interest on the note payable to Marrable Bank."),
    journal(
      "marrable",
      ADJUSTING_ACCOUNTS,
      [dr("Interest expense", 6000), cr("Interest payable", 6000)],
      [
        "Interest builds up every day, whether or not a payment is due. The last payment covered interest through October 31, so November and December are owed at year-end.",
        "$480,000 × 7.5% × 2/12 = $6,000.",
      ],
    ),
    p("**4.** The conveyor system."),
    journal(
      "conveyor",
      ADJUSTING_ACCOUNTS,
      [dr("General and administrative expenses", 15000), cr("Accumulated depreciation", 15000)],
      [
        "The conveyor was in service for half of Year 2, and the depreciation entry left it out. Straight-line depreciation is ($260,000 - $20,000) ÷ 8 = $30,000 a year.",
        "For July through December, that is $30,000 × 6/12 = $15,000. The bookkeeper's email puts warehouse depreciation in general and administrative expenses.",
      ],
    ),
    p("**5.** The freight paid to deliver goods to customers."),
    journal(
      "freight",
      ADJUSTING_ACCOUNTS,
      [dr("Selling expenses", 46000), cr("Cost of goods sold", 46000)],
      [
        "Freight-out is a cost of selling goods, not of buying them, so it belongs in selling expenses below gross profit. This is a correcting entry, because the $46,000 was posted to the wrong account.",
        "The $39,000 of freight-in is part of the cost of the goods, so it stays where it is.",
      ],
    ),
    p("**6.** The purchase order to Vanterrel Fixtures."),
    journal("vanterrel", ADJUSTING_ACCOUNTS, "none", [
      "Placing an order is only a promise to buy, so it creates no asset and no liability. The goods were shipped FOB destination and arrived on January 11, Year 3, which is when Cawdrey took title.",
      "Cawdrey records the inventory and the payable in Year 3.",
    ]),
    p("**Part 2.** Enter in column C the amount that should appear in Cawdrey's corrected multiple-step income statement for Year 2, after the entries in Part 1."),
    ul(
      "Enter whole numbers, and enter every amount as a positive number.",
      "Cawdrey's income tax rate is 25%, and its taxable income equals its corrected income before income taxes.",
      "Check that each item is on the right side of operating income, as well as in the right amount.",
    ),
    grid("corrected", [400, 190, 230], [
      [head("Line"), head("Draft ($)"), head("Corrected ($)")],
      [
        cell("Sales and service revenue"),
        cell("3,480,000", "right"),
        num(3439500, "The draft counts 9 months of the Stallard fee that Cawdrey has not yet earned. $3,480,000 - $40,500 = $3,439,500."),
      ],
      [
        cell("Cost of goods sold"),
        cell("2,126,000", "right"),
        num(2080000, "Delivering goods to customers is a selling cost, so the $46,000 of freight-out comes out. Freight-in stays in. $2,126,000 - $46,000 = $2,080,000."),
      ],
      [
        cell("General and administrative expenses"),
        cell("498,000", "right"),
        num(
          493800,
          "Two entries change this line. The unused part of the Loxley contract comes out, and the conveyor's depreciation goes in: $498,000 - $19,200 + $15,000 = $493,800.",
        ),
      ],
      [
        cell("Operating income"),
        cell("344,000", "right"),
        num(
          321700,
          "A gain on the sale of equipment used in the business must be included in operating income, so the van's $14,000 gain moves up. The gain itself is right: $31,000 - ($62,000 - $45,000). Selling expenses become $558,000. $3,439,500 - $2,080,000 - $558,000 - $493,800 + $14,000 = $321,700.",
        ),
      ],
      [
        cell("Interest expense"),
        cell("30,000", "right"),
        num(36000, "The draft has 10 months of interest, and the accrual adds November and December. $30,000 + $6,000 = $36,000, which is a full year: $480,000 × 7.5%."),
      ],
      [
        cell("Income tax expense"),
        cell("Not recorded", "right"),
        num(
          72675,
          "Tax is figured on corrected income before taxes, not on the draft's $333,000. That income is $321,700 + $5,000 of interest income - $36,000 of interest expense = $290,700. $290,700 × 25% = $72,675.",
        ),
      ],
      [
        cell("Net income"),
        cell("Not computed", "right"),
        num(218025, "Cawdrey has no discontinued operations, so income after tax is net income: $290,700 - $72,675 = $218,025."),
      ],
    ]),
  ],
};

/* ---- TBS-FAR-00073: foreign currency transactions ----------------------- */

const CURRENCY_ACCOUNTS = [
  "Accounts payable",
  "Accounts receivable",
  "Cash",
  "Equipment",
  "Foreign currency transaction gain",
  "Foreign currency transaction loss",
  "Interest expense",
  "Interest payable",
  "Inventory",
  "Note payable",
  "Other comprehensive income",
  "Sales revenue",
];

const foreignCurrency: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00073",
  title: "Foreign currency transactions: a purchase in yen, a sale in pounds and a loan in euros",
  blueprint: "I-A-2",
  skill: "Application",
  reference: "/textbooks/far/special-topics-and-transactions/foreign-currency-issues",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "contracts",
      "Foreign Currency Contract File",
      p("**Netherby Optical Instruments Corp.**\n**Contracts settled in foreign currencies**"),
      ol(
        "**Purchase of lenses, Hayashida Glass K.K., Japan.** Price ¥31,200,000, payable in yen. Netherby placed the order on October 3, Year 2. Hayashida shipped the lenses, FOB shipping point, on November 10, Year 2, and they arrived on November 28. Netherby paid the invoice in full on January 20, Year 3. The lenses were still in inventory at December 31, Year 2.",
        "**Sale of microscopes, Penwarden Laboratories Ltd., United Kingdom.** Price £180,000, payable in pounds. Control passed to Penwarden on November 15, Year 2. Penwarden paid £60,000 on December 12, Year 2, and the remaining £120,000 on February 10, Year 3.",
        "**Loan from First Quarrier Bank, Boston.** On October 1, Year 2, Netherby borrowed €500,000 at 6% a year. Principal and interest are payable in euros on September 30, Year 3.",
        "**Order for a polishing machine, Zellweg AG, Switzerland.** Price 75,000 Swiss francs, payable in francs. Netherby signed the order on December 15, Year 2. The machine was shipped FOB destination and arrived on January 25, Year 3.",
      ),
      p(
        "Netherby's functional currency is the U.S. dollar. It has not used forward contracts or any other hedge. In Year 2, about 12% of its sales were to customers outside the United States.",
      ),
    ),
    exhibit(
      "rates",
      "Exchange Rates",
      p("**Spot rates on selected dates**"),
      table(
        ["Date", "Yen per U.S. dollar", "U.S. dollars per pound", "U.S. dollars per euro", "U.S. dollars per Swiss franc"],
        [
          ["October 1, Year 2", "162.10", "1.22", "1.08", "1.11"],
          ["October 3, Year 2", "162.50", "1.22", "1.08", "1.11"],
          ["November 10, Year 2", "160.00", "1.24", "1.09", "1.12"],
          ["November 15, Year 2", "159.00", "1.25", "1.10", "1.12"],
          ["November 28, Year 2", "156.00", "1.26", "1.11", "1.13"],
          ["December 12, Year 2", "153.00", "1.28", "1.11", "1.14"],
          ["December 15, Year 2", "152.00", "1.27", "1.11", "1.14"],
          ["December 31, Year 2", "150.00", "1.23", "1.12", "1.16"],
          ["January 20, Year 3", "153.60", "1.25", "1.10", "1.15"],
          ["February 10, Year 3", "155.00", "1.27", "1.09", "1.13"],
        ],
        { widths: [200, null, null, null, null], align: ["left", "right", "right", "right", "right"] },
      ),
      p("The average rate for October 1 to December 31, Year 2, was $1.10 per euro. Note that yen are quoted as yen per dollar, and the other currencies as dollars per unit."),
    ),
  ],
  body: [
    p(
      "Netherby Optical Instruments Corp., a U.S. manufacturer and distributor of microscopes, keeps perpetual inventory records and reports on the calendar year. You are the senior accountant recording its foreign currency transactions for Year 2 and early Year 3.",
    ),
    p("**Part 1.** Using the exhibits above, enter in column B each amount for Netherby's financial statements at December 31, Year 2, and for the year then ended."),
    ul("Enter whole numbers.", "Enter a transaction loss as a negative number, using a leading minus sign. If there is no gain or loss, enter a zero."),
    grid("amounts", [560, 260], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Cost of the Hayashida lenses in inventory at December 31"),
        num(
          195000,
          "Goods shipped FOB shipping point belong to the buyer when they are shipped, so the purchase is recorded on November 10 at that day's rate. Yen are quoted per dollar, so divide: ¥31,200,000 ÷ 160.00 = $195,000. Inventory is not a monetary item, so later rates do not change it.",
        ),
      ],
      [
        cell("Transaction gain or (loss) on the Hayashida payable"),
        num(
          -13000,
          "A payable in a foreign currency is remeasured at the year-end rate. The yen grew stronger, so Netherby needs more dollars to pay: ¥31,200,000 ÷ 150.00 = $208,000. $195,000 - $208,000 = -$13,000, a loss. Starting from the order date would give $16,000.",
        ),
      ],
      [
        cell("Revenue from the sale to Penwarden"),
        num(
          225000,
          "The sale is measured once, at the spot rate on the date control passed: £180,000 × $1.25 = $225,000. Later changes in the rate affect the receivable and never the revenue.",
        ),
      ],
      [
        cell("Transaction gain or (loss) on the Penwarden receivable, for all of Year 2"),
        num(
          -600,
          "Work in two parts. The £60,000 collected on December 12 brought in more dollars than recorded: £60,000 × ($1.28 - $1.25) = $1,800 gain. The £120,000 still owed lost value by year-end: £120,000 × ($1.23 - $1.25) = -$2,400. The net is $1,800 - $2,400 = -$600.",
        ),
      ],
      [
        cell("Receivable from Penwarden at December 31"),
        num(147600, "Only £120,000 is still owed, and a receivable in pounds is reported at the year-end spot rate: £120,000 × $1.23 = $147,600."),
      ],
    ]),
    p("**Part 2.** Prepare the entry, if any, that Netherby should record for each event below."),
    ul(...ENTRY_RULES, "Measure interest expense at the average rate for the period in which it accrues."),
    p("**1.** At December 31, Year 2, accrue the interest on the First Quarrier Bank loan, and adjust the principal and the accrued interest to the year-end exchange rate. Record everything in one entry."),
    journal(
      "loan",
      CURRENCY_ACCOUNTS,
      [
        dr("Interest expense", 8250),
        dr("Foreign currency transaction loss", 20150),
        cr("Interest payable", 8400),
        cr("Note payable", 20000),
      ],
      [
        "The loan must be repaid in euros, so it is a foreign currency transaction even though the lender is a U.S. bank. Interest for three months is €500,000 × 6% × 3/12 = €7,500. The expense uses the average rate: €7,500 × $1.10 = $8,250.",
        "What Netherby owes is measured at the year-end rate. Interest payable is €7,500 × $1.12 = $8,400, which is $150 more than the expense. The principal rose by €500,000 × ($1.12 - $1.08) = $20,000. The loss is $20,000 + $150 = $20,150.",
      ],
    ),
    p("**2.** The order for the polishing machine from Zellweg AG, at December 31, Year 2."),
    journal("zellweg", CURRENCY_ACCOUNTS, "none", [
      "Signing an order creates a commitment, not a payable. The machine was shipped FOB destination and arrived on January 25, Year 3, so nothing had been bought by December 31.",
      "With no payable, there is nothing to remeasure, and the rise in the franc after December 15 causes no loss in Year 2. Netherby records the machine and the payable at the January 25 rate.",
    ]),
    p("**3.** The payment to Hayashida Glass K.K. on January 20, Year 3."),
    journal(
      "hayashida",
      CURRENCY_ACCOUNTS,
      [dr("Accounts payable", 208000), cr("Cash", 203125), cr("Foreign currency transaction gain", 4875)],
      [
        "The payable has been carried at $208,000 since December 31. The yen weakened by the payment date, so buying the yen cost only ¥31,200,000 ÷ 153.60 = $203,125.",
        "The change since the last balance sheet date belongs to Year 3: $208,000 - $203,125 = $4,875 gain. The $13,000 loss recognized in Year 2 is not reversed.",
      ],
    ),
    p("**4.** The collection of £120,000 from Penwarden on February 10, Year 3."),
    journal(
      "penwarden",
      CURRENCY_ACCOUNTS,
      [dr("Cash", 152400), cr("Accounts receivable", 147600), cr("Foreign currency transaction gain", 4800)],
      [
        "The cash is worth the spot rate on the day it arrives: £120,000 × $1.27 = $152,400. The receivable was carried at $147,600, the year-end amount.",
        "The gain is the change since December 31: $152,400 - $147,600 = $4,800. Measuring from the sale date would give $2,400, which ignores the loss already recognized in Year 2.",
      ],
    ),
  ],
};

/* ---- TBS-FAR-00074: cash, cash equivalents and restricted cash ---------- */

const cashBalances: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00074",
  title: "Cash and cash equivalents: the balance to report, and a review of the draft note",
  blueprint: "II-A",
  skill: "Application",
  reference: "/textbooks/far/assets/cash-and-receivables",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "schedule",
      "Treasurer's Schedule of Cash and Investments",
      p("**Ulverdale Bicycle Co.**\n**Bank accounts and short-term investments, December 31, Year 2**"),
      table(
        ["Item", "Held at", "Details", "Balance ($)"],
        [
          ["Operating account", "Hexworth National Bank", "Balance per the general ledger", "186,400"],
          ["Payroll account", "Hexworth National Bank", "Overdrawn; covered on January 3, Year 3", "(12,300)"],
          ["Savings account", "Hexworth National Bank", "Withdrawals allowed at any time, subject to the loan agreement", "100,000"],
          ["Disbursement account", "Delamere Trust Bank", "Overdrawn; Ulverdale has no other cash account at this bank", "(9,500)"],
          ["Money market fund", "Yelland Funds", "Shares can be redeemed for cash on any day", "75,000"],
          ["U.S. Treasury bill", "Yelland Funds", "Bought November 20, Year 2; matures February 15, Year 3", "49,600"],
          ["Certificate of deposit", "Delamere Trust Bank", "Bought July 31, Year 2; matures January 31, Year 3", "60,000"],
          ["Bond trustee account", "Osmotherley Trust Co.", "May be used only to retire Ulverdale's bonds at maturity on December 31, Year 6", "120,000"],
        ],
        { widths: [170, 190, null, 110], align: ["left", "left", "left", "right"] },
      ),
    ),
    exhibit(
      "count",
      "Cash Count and Receipts Memo",
      fields(
        ["To:", "Senior accountant"],
        ["From:", "Assistant controller"],
        ["Date:", "December 31, Year 2"],
        ["Subject:", "Cash count at the close of business"],
      ),
      ol(
        "**Petty cash.** The fund is fixed at $600. The box held $138 of currency and coins and receipts for postage of $165, office supplies of $204, and a courier of $85. The custodian will replenish the fund on January 4, Year 3. No entry has been made for the receipts.",
        "**Checks on hand.** We held $8,600 of customers' checks, received today and deposited on January 2, Year 3. Every check was added to the operating account in the general ledger today. One of them, for $2,100 from Lockyer Cycles, is dated January 20, Year 3.",
        "**Returned check.** On December 30, Hexworth returned a $1,450 check from Tidewick Rentals marked \"not sufficient funds.\" We had recorded it as received on December 22. The return has not been recorded.",
      ),
      p("All other reconciling items for the operating account have been recorded."),
    ),
    exhibit(
      "terms",
      "Loan Terms and Treasury Policy",
      p("**Loan agreement with Hexworth National Bank, section 7.** \"Until the loan matures on June 30, Year 5, the Borrower shall keep at least $40,000 on deposit in its savings account. The Borrower may not withdraw or use this amount.\""),
      p("**Account agreement with Hexworth National Bank, section 12.** \"The Bank and the Customer may each set off a balance in one of the Customer's accounts against a balance in another of its accounts at the Bank.\""),
      p("**Ulverdale treasury policy**"),
      ul(
        "Ulverdale nets an overdraft against its other balances whenever U.S. GAAP allows it.",
        "Ulverdale reports as cash equivalents all investments that meet the definition of a cash equivalent under U.S. GAAP.",
        "The policy was adopted when the company was formed, and it has not changed since.",
      ),
    ),
  ],
  body: [
    p(
      "Ulverdale Bicycle Co., a nonissuer, makes and rents bicycles and reports on the calendar year. You are the senior accountant preparing its cash balances for the December 31, Year 2, financial statements. Every amount in the exhibits is material.",
    ),
    p("**Part 1.** Enter in column B the amount of each item that Ulverdale should include in cash and cash equivalents on its December 31, Year 2, balance sheet."),
    ul(
      "Enter whole numbers. If no part of an item belongs in cash and cash equivalents, enter a zero.",
      "The amount for the money market fund is given.",
    ),
    grid("amounts", [560, 260], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Operating and payroll accounts at Hexworth National Bank, net"),
        num(
          170550,
          "The ledger counts two checks that are not cash. Lockyer's check cannot be deposited until its date, and Tidewick's was returned unpaid, so both are receivables. The payroll overdraft may be netted, because both accounts are at one bank with a right to set off. $186,400 - $2,100 - $1,450 - $12,300 = $170,550.",
        ),
      ],
      [
        cell("Savings account at Hexworth National Bank"),
        num(
          60000,
          "The loan agreement legally restricts $40,000 of the account, so that part is restricted cash. The rest can be withdrawn at any time: $100,000 - $40,000 = $60,000.",
        ),
      ],
      [
        cell("Disbursement account at Delamere Trust Bank"),
        num(
          0,
          "An overdraft is money owed to the bank, so it is a current liability. It cannot be netted against accounts at a different bank, and Ulverdale has no other cash account at Delamere. The certificate of deposit there is an investment.",
        ),
      ],
      [
        cell("Petty cash"),
        num(
          138,
          "Only the currency and coins are cash. The $454 of receipts show money already spent, which is Year 2 expense. The remaining $8 ($600 - $138 - $454) is a shortage, charged to cash over and short.",
        ),
      ],
      [cell("Money market fund"), cell("75,000", "right")],
      [
        cell("U.S. Treasury bill"),
        num(
          49600,
          "A short-term, highly liquid investment is a cash equivalent when no more than three months remain to maturity on the day it is bought. From November 20 to February 15 is less than three months, so the full $49,600 is included.",
        ),
      ],
      [
        cell("Certificate of deposit"),
        num(
          0,
          "The certificate had six months to run when Ulverdale bought it, so it is a short-term investment. The test uses the purchase date, so having one month left at year-end does not make it a cash equivalent.",
        ),
      ],
      [
        cell("Bond trustee account"),
        num(
          0,
          "The money can be used only to retire bonds that mature in Year 6. It is restricted cash, reported apart from cash and cash equivalents as a noncurrent asset.",
        ),
      ],
      [
        cell("Total cash and cash equivalents"),
        num(355288, "Add the items that qualify: $170,550 + $60,000 + $138 + $75,000 + $49,600 = $355,288."),
      ],
    ]),
    p(
      "**Part 2.** A staff accountant drafted the note below. To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
    ),
    review(
      "note",
      rp("**Note 2. Cash, Cash Equivalents, and Restricted Cash (Draft)**"),
      rp(
        segment(
          "definition",
          "Cash equivalents are highly liquid investments that mature within three months after the balance sheet date.",
          [
            "Cash equivalents are highly liquid investments that mature within three months after the Company buys them.",
            "Cash equivalents are highly liquid investments that mature within one year after the Company buys them.",
            "Cash equivalents are all investments that the Company classifies as current assets.",
          ],
          "Cash equivalents are highly liquid investments that mature within three months after the Company buys them.",
          "The three months run from the day the entity buys the investment, not from the balance sheet date. Under the draft's wording, the certificate of deposit would count, although it had six months to run when it was bought.",
        ),
        " ",
        segment(
          "change",
          "During Year 2, the Company changed its policy for deciding which investments are cash equivalents.",
          [
            "During Year 2, the Company changed its policy for cash equivalents and restated its Year 1 amounts.",
            "During Year 2, the Company changed its policy for cash equivalents and will apply it to new purchases only.",
          ],
          "delete",
          "The treasury policy says that it has not changed since the company was formed, so there is no change to report. A real change would be a change in accounting principle, applied retrospectively.",
        ),
        " ",
        segment(
          "overdraft",
          "An overdraft of $9,500 at Delamere Trust Bank is reported in current liabilities.",
          [
            "An overdraft of $9,500 at Delamere Trust Bank is subtracted from cash and cash equivalents.",
            "Overdrafts of $21,800 at the Company's two banks are reported in current liabilities.",
          ],
          "original",
          "Ulverdale has no positive balance at Delamere to net the overdraft against, so it is a current liability. The $12,300 payroll overdraft is different. It is at Hexworth, where the operating account more than covers it and the company nets its accounts.",
        ),
      ),
      rp(
        segment(
          "restricted",
          "Restricted cash of $160,000 consists of $40,000 that a loan agreement requires the Company to keep on deposit and $120,000 held by its bond trustee.",
          [
            "Restricted cash of $120,000 consists of the balance held by the Company's bond trustee.",
            "Restricted cash of $220,000 consists of the Company's $100,000 savings account and $120,000 held by its bond trustee.",
          ],
          "original",
          "Both amounts are legally tied up for a stated purpose: $40,000 under the loan agreement and $120,000 for the bonds. The other $60,000 in the savings account can be withdrawn at any time, so it is not restricted.",
        ),
        " ",
        segment(
          "classification",
          "It is classified as a current asset because it is held in cash.",
          [
            "It is classified as a noncurrent asset because it will not be available within one year.",
            "It is classified as a reduction of the related loan and bonds payable.",
            "It is classified as a current asset because the lender and the trustee could release it at any time.",
          ],
          "It is classified as a noncurrent asset because it will not be available within one year.",
          "Restricted cash is current or noncurrent according to when it can be used. The loan does not mature until June, Year 5, and the bonds not until December, Year 6, so both amounts are noncurrent.",
        ),
        " ",
        segment(
          "cash-flows",
          "It is left out of the statement of cash flows because the Company cannot spend it.",
          [
            "It is included in the beginning and ending totals in the statement of cash flows.",
            "Its increase during the year is reported as an investing outflow in the statement of cash flows.",
            "Its increase during the year is disclosed as a noncash investing and financing activity.",
          ],
          "It is included in the beginning and ending totals in the statement of cash flows.",
          "The statement of cash flows explains the change in the total of cash, cash equivalents, and restricted cash. Moving money into a restricted account is a transfer within that total, so it is not a cash flow.",
        ),
      ),
    ),
  ],
};

/* ---- TBS-FAR-00075: the fixed asset register and the ledger ------------- */

const FIXED_ASSET_ACCOUNTS = [
  "Accounts payable",
  "Accumulated depreciation",
  "Cash",
  "Depreciation expense",
  "Gain on sale of equipment",
  "Loss on sale of equipment",
  "Machinery and equipment",
  "Miscellaneous expense",
  "Prepaid expenses",
  "Repairs and maintenance expense",
];

const fixedAssetRegister: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00075",
  title: "Property, plant and equipment: reconciling the fixed asset register to the general ledger",
  blueprint: "II-D",
  skill: "Analysis",
  reference: "/textbooks/far/reconciliations/reconciling-inventory-ppe-and-payables",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "ledger",
      "General Ledger Detail",
      p("**Farrowgate Packaging Corp.**\n**Machinery and equipment, Year 2**"),
      table(
        ["Date", "Description", "Debit ($)", "Credit ($)", "Balance ($)"],
        [
          ["Jan. 1", "Beginning balance", "", "", "2,400,000"],
          ["Apr. 1", "Laminating press: invoice, freight, and installation", "336,000", "", "2,736,000"],
          ["Jun. 15", "Merrivale Mechanical, conveyors", "18,000", "", "2,754,000"],
          ["Aug. 31", "Cash received for die cutter", "", "26,000", "2,728,000"],
          ["Nov. 20", "Shrink wrapper scrapped", "", "45,000", "2,683,000"],
        ],
        { widths: [80, null, 105, 105, 115], align: ["left", "left", "right", "right", "right"] },
      ),
      p("**Accumulated depreciation, machinery and equipment, Year 2**"),
      table(
        ["Date", "Description", "Debit ($)", "Credit ($)", "Balance ($)"],
        [
          ["Jan. 1", "Beginning balance", "", "", "900,000"],
          ["Nov. 20", "Shrink wrapper scrapped", "45,000", "", "855,000"],
          ["Dec. 31", "Depreciation for Year 2, from the fixed asset register", "", "235,500", "1,090,500"],
        ],
        { widths: [80, null, 105, 105, 115], align: ["left", "left", "right", "right", "right"] },
      ),
      p("The two balances agreed with the register at January 1, Year 2."),
    ),
    exhibit(
      "register",
      "Fixed Asset Register",
      p("**Farrowgate Packaging Corp.**\n**Register activity for Year 2: cost ($)**"),
      table(
        ["Asset", "January 1", "Additions", "Removals", "December 31"],
        [
          ["Die cutter", "120,000", "", "(120,000)", "0"],
          ["Shrink wrapper", "45,000", "", "", "45,000"],
          ["Laminating press", "0", "300,000", "", "300,000"],
          ["All other machinery", "2,235,000", "", "", "2,235,000"],
          ["**Total**", "**2,400,000**", "**300,000**", "**(120,000)**", "**2,580,000**"],
        ],
        { widths: [null, 125, 125, 125, 125], align: ["left", "right", "right", "right", "right"] },
      ),
      p("**Register activity for Year 2: accumulated depreciation ($)**"),
      table(
        ["Asset", "January 1", "Depreciation", "Removals", "December 31"],
        [
          ["Die cutter", "84,000", "8,000", "(92,000)", "0"],
          ["Shrink wrapper", "45,000", "0", "", "45,000"],
          ["Laminating press", "0", "22,500", "", "22,500"],
          ["All other machinery", "771,000", "205,000", "", "976,000"],
          ["**Total**", "**900,000**", "**235,500**", "**(92,000)**", "**1,043,500**"],
        ],
        { widths: [null, 125, 125, 125, 125], align: ["left", "right", "right", "right", "right"] },
      ),
    ),
    exhibit(
      "documents",
      "Source Documents",
      ol(
        "**Laminating press.** Placed in service on April 1, Year 2. Manufacturer's invoice, $300,000; freight to the plant, $12,000; installation and calibration, $24,000. A separate $15,000 invoice for a three-year service contract was charged to prepaid expenses.",
        "**Conveyors, work order from Merrivale Mechanical, June, Year 2.** Yearly servicing: clean and lubricate the rollers, replace worn belts, and return the conveyors to normal working order, $18,000. The work added no capacity and did not extend the conveyors' lives.",
        "**Die cutter, bill of sale.** Sold to Rosewarne Cartons on August 31, Year 2, for $26,000 in cash.",
        "**Shrink wrapper, retirement form.** Scrapped on November 20, Year 2, with no proceeds. It was fully depreciated.",
      ),
      p(
        "**Policy.** Farrowgate depreciates machinery by the straight-line method over 10 years with no residual value, from the month an asset is placed in service through the month it is sold. Other machinery that cost $185,000 was fully depreciated before Year 2.",
      ),
    ),
    exhibit(
      "email",
      "Email from Staff Accountant",
      fields(
        ["From:", "Devon Ashdowne, Staff Accountant"],
        ["To:", "Assistant controller"],
        ["Sent:", "January 12, Year 3"],
        ["Subject:", "Machinery reconciliation"],
      ),
      p(
        "Net of depreciation, the ledger shows $1,592,500 and the register shows $1,536,500. I could not explain the $56,000 difference, so I plan to charge it to miscellaneous expense. That will bring the ledger into line with the register. Is that all right?",
      ),
    ),
  ],
  body: [
    p(
      "Farrowgate Packaging Corp., a nonissuer, makes cartons and shrink film and reports on the calendar year. Its fixed asset register is the subledger for machinery and equipment, and the depreciation it computes is posted to the general ledger. You are the assistant controller, and the books for Year 2 are still open. Trace each difference to its source document instead of recording the staff accountant's entry.",
    ),
    p("**Part 1.** For each item in column A, enter the correction needed to the cost of machinery and equipment in the general ledger (column B) and in the fixed asset register (column C) at December 31, Year 2."),
    ul(
      "Enter an increase in cost as a positive whole number and a decrease as a negative whole number, using a leading minus sign.",
      "If a record needs no correction, enter a zero.",
    ),
    grid("cost", [320, 250, 250], [
      [head("Item"), head("Correction to the ledger's cost ($)"), head("Correction to the register's cost ($)")],
      [
        cell("Laminating press"),
        num(
          0,
          "Cost includes every cost needed to get the press ready to use: $300,000 + $12,000 of freight + $24,000 of installation = $336,000. The ledger has that amount, so it is right.",
        ),
        num(36000, "The register holds only the invoice price. It is missing the freight and the installation, $12,000 + $24,000 = $36,000."),
      ],
      [
        cell("Conveyors"),
        num(
          -18000,
          "Routine servicing keeps an asset in working order and adds no life or capacity, so it is an expense. The $18,000 comes out of the ledger's machinery account and goes to repairs and maintenance.",
        ),
        num(0, "The register never recorded the servicing, so its cost is already right."),
      ],
      [
        cell("Die cutter"),
        num(
          -94000,
          "A sale removes the asset's whole cost. The ledger took out only the $26,000 of cash received, so $120,000 - $26,000 = $94,000 of cost is still there for a machine Farrowgate no longer owns.",
        ),
        num(0, "The register removed the die cutter's full $120,000 of cost and its depreciation through August, so it needs no correction."),
      ],
      [
        cell("Shrink wrapper"),
        num(0, "The ledger already removed the scrapped machine's $45,000 of cost on November 20, so it is right."),
        num(
          -45000,
          "The wrapper was scrapped in November, but the register still lists it. Its $45,000 of cost comes out, along with $45,000 of accumulated depreciation. Net book value is the same either way, which is why a comparison of net amounts misses it.",
        ),
      ],
    ]),
    p("**Part 2.** Enter in column B each amount as it should be after all corrections. Enter whole numbers, as positive numbers."),
    grid("corrected", [560, 260], [
      [head("Machinery and equipment, Year 2"), head("Corrected amount ($)")],
      [
        cell("Cost at December 31"),
        num(
          2571000,
          "Both records must reach the same figure. Ledger: $2,683,000 - $18,000 - $94,000 = $2,571,000. Register: $2,580,000 + $36,000 - $45,000 = $2,571,000.",
        ),
      ],
      [
        cell("Depreciation expense for the year"),
        num(
          238200,
          "The register depreciated the press on too low a cost. It took $300,000 ÷ 10 × 9/12 = $22,500, and the right amount is $336,000 ÷ 10 × 9/12 = $25,200. The $2,700 shortfall is added: $235,500 + $2,700 = $238,200.",
        ),
      ],
      [
        cell("Accumulated depreciation at December 31"),
        num(
          1001200,
          "Start with $900,000, add the year's $238,200, and remove what belonged to the die cutter ($92,000) and the wrapper ($45,000): $1,001,200. From the ledger: $1,090,500 - $92,000 + $2,700 = $1,001,200. From the register: $1,043,500 - $45,000 + $2,700 = $1,001,200.",
        ),
      ],
    ]),
    p("**Part 3.** Prepare the entry, if any, that the general ledger needs at December 31, Year 2, for each asset below."),
    ul(...ENTRY_RULES),
    p("**1.** The die cutter."),
    journal(
      "cutter",
      FIXED_ASSET_ACCOUNTS,
      [dr("Accumulated depreciation", 92000), dr("Loss on sale of equipment", 2000), cr("Machinery and equipment", 94000)],
      [
        "The August entry debited cash and credited machinery for $26,000. The rest of the cost, $94,000, and all of the accumulated depreciation still have to come out.",
        "Depreciation runs through August: $84,000 + $120,000 ÷ 10 × 8/12 = $92,000. The carrying amount was $120,000 - $92,000 = $28,000, so selling for $26,000 is a $2,000 loss.",
      ],
    ),
    p("**2.** The laminating press."),
    journal(
      "press",
      FIXED_ASSET_ACCOUNTS,
      [dr("Depreciation expense", 2700), cr("Accumulated depreciation", 2700)],
      [
        "The ledger's cost is right, but its depreciation came from the register, which was missing $36,000 of the press's cost. An error in the register's cost flows into the ledger's depreciation.",
        "$36,000 ÷ 10 × 9/12 = $2,700.",
      ],
    ),
    p("**3.** The shrink wrapper."),
    journal("wrapper", FIXED_ASSET_ACCOUNTS, "none", [
      "The ledger recorded the retirement correctly on November 20. A fully depreciated asset that is scrapped for nothing has no gain or loss.",
      "The mistake is in the register alone, so the register is corrected and the ledger needs no entry.",
    ]),
  ],
};

/* ---- TBS-FAR-00076: a noninterest-bearing note and installments --------- */

const NOTE_ACCOUNTS = [
  "Accounts payable",
  "Accrued interest payable",
  "Cash",
  "Delivery trucks",
  "Discount on notes payable",
  "Interest expense",
  "Interest income",
  "Notes payable",
  "Oven",
  "Premium on notes payable",
  "Prepaid interest",
];

const notesPayable: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00076",
  title: "Notes payable: imputed interest, an installment loan, and current and noncurrent portions",
  blueprint: "II-H-1",
  skill: "Application",
  reference: "/textbooks/far/liabilities/long-term-liabilities-and-bonds",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "notes",
      "Note Agreements",
      p("**Tarnbrook Commercial Bakeries Inc.**\n**Summary of notes payable**"),
      table(
        ["Term", "Maddock Oven Works", "Wetherill Bank", "Brindlecote Truck Sales"],
        [
          ["Date", "January 1, Year 1", "January 1, Year 2", "October 1, Year 2"],
          ["Given for", "A custom-built tunnel oven", "Cash of $500,000", "Three delivery trucks"],
          ["Face amount", "$400,000", "$500,000", "$90,000"],
          ["Stated interest rate", "None", "7% a year", "None"],
          [
            "Payments",
            "One payment of $400,000 on December 31, Year 3",
            "Five equal payments of $121,945, each including interest, due every December 31, beginning in Year 2",
            "One payment of $90,000 on September 30, Year 4",
          ],
          ["Collateral", "The oven", "Land and building", "The trucks"],
        ],
        { widths: [130, null, null, null] },
      ),
    ),
    exhibit(
      "memo",
      "Memo from Treasurer",
      fields(
        ["To:", "Accounting staff"],
        ["From:", "Sorcha Fernley, Treasurer"],
        ["Date:", "January 9, Year 3"],
        ["Subject:", "Background on our notes"],
      ),
      ul(
        "**Oven.** Maddock built the oven to our design and has never sold one like it. It has no cash price, no appraiser would value it, and the note is not traded. An independent lender would have charged us 8% a year on January 1, Year 1, for a three-year loan secured by the oven. Maddock itself can borrow at 5%.",
        "**Bank loan.** The 7% rate was the market rate for us on January 1, Year 2. We made the first payment on December 31, Year 2.",
        "**Trucks.** Brindlecote's sticker prices for the three trucks came to $84,000. It sells the same trucks to anyone who pays cash for $78,000, and that is what we would have paid.",
        "We have not refinanced any of the notes, and we do not plan to pay any of them early.",
      ),
    ),
    exhibit(
      "factors",
      "Present Value Factors",
      table(
        ["Rate", "Present value of $1, 3 periods", "Present value of $1, 5 periods", "Present value of an ordinary annuity of $1, 5 periods"],
        [
          ["5%", "0.863838", "0.783526", "4.329477"],
          ["7%", "0.816298", "0.712986", "4.100197"],
          ["8%", "0.793832", "0.680583", "3.992710"],
        ],
        { widths: [80, null, null, null], align: ["left", "right", "right", "right"] },
      ),
    ),
  ],
  body: [
    p(
      "Tarnbrook Commercial Bakeries Inc., a nonissuer, bakes bread for grocery chains and reports on the calendar year. You are the senior accountant responsible for its three notes payable. Tarnbrook uses the effective interest method and keeps any discount or premium in an account of its own.",
    ),
    p("**Part 1.** Prepare the entry, if any, for each event below."),
    ul(
      ...ENTRY_RULES,
      "Round each amount to the nearest dollar, and use the rounded amounts in later computations.",
    ),
    p("**1.** The purchase of the oven on January 1, Year 1."),
    journal(
      "oven",
      NOTE_ACCOUNTS,
      [dr("Oven", 317533), dr("Discount on notes payable", 82467), cr("Notes payable", 400000)],
      [
        "No one lends for free, so part of the $400,000 is interest. Neither the oven's fair value nor the note's market value can be determined, so Tarnbrook imputes the rate an independent lender would charge it, 8%.",
        "The present value is $400,000 × 0.793832 = $317,533. The other $82,467 is a discount, which becomes interest expense over three years. The seller's 5% borrowing rate has no bearing on what Tarnbrook would pay.",
      ],
    ),
    p("**2.** Interest on the Maddock note for Year 2, recorded on December 31, Year 2."),
    journal(
      "maddock-interest",
      NOTE_ACCOUNTS,
      [dr("Interest expense", 27435), cr("Discount on notes payable", 27435)],
      [
        "Interest is 8% of the carrying amount at the start of the year, and the carrying amount grew in Year 1. Year 1 interest was $317,533 × 8% = $25,403, so Year 2 began at $317,533 + $25,403 = $342,936.",
        "Year 2 interest is $342,936 × 8% = $27,435. Nothing is paid until maturity, so the credit reduces the discount.",
      ],
    ),
    p("**3.** The first payment to Wetherill Bank on December 31, Year 2."),
    journal(
      "wetherill",
      NOTE_ACCOUNTS,
      [dr("Interest expense", 35000), dr("Notes payable", 86945), cr("Cash", 121945)],
      [
        "Each equal payment covers the year's interest first, and the rest reduces the principal. Interest for Year 2 is $500,000 × 7% = $35,000.",
        "The principal part is $121,945 - $35,000 = $86,945, which leaves a balance of $413,055.",
      ],
    ),
    p("**4.** The purchase of the trucks on October 1, Year 2."),
    journal(
      "trucks",
      NOTE_ACCOUNTS,
      [dr("Delivery trucks", 78000), dr("Discount on notes payable", 12000), cr("Notes payable", 90000)],
      [
        "When a note is given for property and its cash price is known, that price measures both the property and the note. Imputing a rate is the last resort, for when neither value can be determined.",
        "The dealer sells these trucks for $78,000 in cash. The $90,000 - $78,000 = $12,000 difference is a discount. The $84,000 sticker price is not what a cash buyer pays.",
      ],
    ),
    p("**Part 2.** Enter the amount of each note below that Tarnbrook should report as a current liability (column B) and as a noncurrent liability (column C) on its December 31, Year 2, balance sheet, after the entries in Part 1. Enter whole numbers. If there is no amount, enter a zero."),
    grid("portions", [320, 250, 250], [
      [head("Note"), head("Current ($)"), head("Noncurrent ($)")],
      [
        cell("Maddock Oven Works"),
        num(
          370371,
          "The whole note is due on December 31, Year 3, which is within one year. It is reported at its carrying amount, not its face: $342,936 + $27,435 = $370,371. The last $29,629 of discount is Year 3 interest that has not been incurred yet.",
        ),
        num(0, "No part of the note is due after Year 3, so nothing is left to report as noncurrent."),
      ],
      [
        cell("Wetherill Bank"),
        num(
          93031,
          "The current part is only the principal in the next payment. Year 3 interest is $413,055 × 7% = $28,914, so the principal due is $121,945 - $28,914 = $93,031. The whole $121,945 would count interest that has not been incurred.",
        ),
        num(320024, "The rest of the balance is due after Year 3: $413,055 - $93,031 = $320,024."),
      ],
    ]),
    p("**Part 3.** Enter in column B the amount for Tarnbrook's income statement. Enter whole numbers."),
    grid("interest", [560, 260], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Interest expense on the Maddock and Wetherill notes together, Year 2"),
        num(62435, "Interest on a note with no stated rate is as real an expense as interest paid in cash. Add the two: $27,435 + $35,000 = $62,435."),
      ],
    ]),
  ],
};

/* ---- TBS-FAR-00077: a year of stockholders' equity ---------------------- */

const EQUITY_ACCOUNTS = [
  "Additional paid-in capital, common",
  "Additional paid-in capital, treasury stock",
  "Cash",
  "Common stock",
  "Dividends payable",
  "Gain on remeasurement of investment",
  "Investment in Winterslow Labs",
  "Loss on retirement of stock",
  "Patent",
  "Property dividends payable",
  "Retained earnings",
  "Treasury stock",
];

const equityYear: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00077",
  title: "Stockholders' equity: a stock issue for a patent, a retirement, three dividends, and book value",
  blueprint: "II-I",
  skill: "Application",
  reference: "/textbooks/far/equity/stockholders-equity",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "opening",
      "Stockholders' Equity at the Start of the Year",
      p("**Pendrake Medical Devices Corp.**\n**Stockholders' equity, January 1, Year 3**"),
      table(
        ["Component", "Amount ($)"],
        [
          ["Preferred stock, 6%, cumulative, nonparticipating, $100 par, callable at $105 a share; 5,000 shares issued and outstanding", "500,000"],
          ["Common stock, $2 par; 300,000 shares issued", "600,000"],
          ["Additional paid-in capital, common", "5,400,000"],
          ["Retained earnings", "1,260,000"],
          ["Treasury stock, at cost; 10,000 common shares", "(260,000)"],
          ["**Total stockholders' equity**", "**7,500,000**"],
        ],
        { widths: [null, 130], align: ["left", "right"] },
      ),
      p(
        "Pendrake issued all 300,000 of its common shares for $20 each. It bought the treasury shares in one purchase at $26 each. It declared no dividends in Year 1 or Year 2 and owed none from earlier years.",
      ),
    ),
    exhibit(
      "minutes",
      "Extracts from Board Minutes",
      p("**Pendrake Medical Devices Corp.**\n**Resolutions of the board of directors, Year 3**"),
      ol(
        "**February 10.** Issue 12,000 new common shares today to Thaxted Instruments LLC, an unrelated company, for a patent on an infusion pump. Our common stock closed today at $30 a share on the stock exchange. An appraiser valued the patent at between $340,000 and $390,000.",
        "**April 14.** Retire 4,000 of the treasury shares today.",
        "**May 20.** Declare cash dividends of $150,400 in all to the preferred and common stockholders, payable on June 30. The preferred stockholders' share is to cover every dividend in arrears and the full dividend for Year 3.",
        "**August 15.** Declare a property dividend to the common stockholders of all our shares in Winterslow Labs, a privately held company in which we own 3% of the stock, to be distributed on September 12.",
        "**December 1.** Declare a cash dividend of $0.60 on each outstanding common share, payable on January 15, Year 4. Of each $0.60, $0.35 comes from earnings and $0.25 is a return of the stockholders' capital. Stockholders are to be told so.",
      ),
    ),
    exhibit(
      "notes",
      "Controller's Notes",
      p("**Winterslow Labs shares**"),
      table(
        ["Measure", "Amount ($)"],
        [
          ["Carrying amount until August 15", "118,000"],
          ["Fair value, August 15", "145,000"],
          ["Fair value, September 12", "151,000"],
        ],
        { widths: [null, 130], align: ["left", "right"] },
      ),
      ul(
        "Net income for Year 3 is $631,200. It includes any gain or loss that belongs in income from the events in the board minutes.",
        "When we retire treasury shares, we remove their par value and their original additional paid-in capital. Any cost above the original issue price is charged to retained earnings.",
        "We use the cost method for treasury stock and had no other transactions with stockholders in Year 3.",
      ),
    ),
  ],
  body: [
    p(
      "Pendrake Medical Devices Corp., an issuer, makes infusion pumps and reports on the calendar year. You are the senior accountant responsible for stockholders' equity in Year 3.",
    ),
    p("**Part 1.** Prepare the entry, if any, for each event below."),
    ul(...ENTRY_RULES, "If an event needs two entries, combine their lines in one response."),
    p("**1.** The stock issued for the patent on February 10."),
    journal(
      "patent",
      EQUITY_ACCOUNTS,
      [dr("Patent", 360000), cr("Common stock", 24000), cr("Additional paid-in capital, common", 336000)],
      [
        "Stock given for property is recorded at the fair value that is easier to determine. A closing price on an exchange is better evidence than an appraiser's range, so use the stock: 12,000 × $30 = $360,000.",
        "Par value goes to common stock, 12,000 × $2 = $24,000, and the other $336,000 to additional paid-in capital.",
      ],
    ),
    p("**2.** The retirement of treasury shares on April 14."),
    journal(
      "retirement",
      EQUITY_ACCOUNTS,
      [
        dr("Common stock", 8000),
        dr("Additional paid-in capital, common", 72000),
        dr("Retained earnings", 24000),
        cr("Treasury stock", 104000),
      ],
      [
        "Retired shares leave the books entirely. Take out their par value, 4,000 × $2 = $8,000, and their original additional paid-in capital, 4,000 × $18 = $72,000.",
        "The shares cost 4,000 × $26 = $104,000, which is $24,000 more than their $80,000 issue price. That excess goes to retained earnings, because a company has no gain or loss on its own stock.",
      ],
    ),
    p("**3.** The property dividend declared on August 15, including any change in the carrying amount of the shares on that date."),
    journal(
      "property",
      EQUITY_ACCOUNTS,
      [
        dr("Investment in Winterslow Labs", 27000),
        dr("Retained earnings", 145000),
        cr("Gain on remeasurement of investment", 27000),
        cr("Property dividends payable", 145000),
      ],
      [
        "Giving away an asset is treated like selling it at fair value. First bring the shares up to their fair value on the declaration date and report the gain in income: $145,000 - $118,000 = $27,000.",
        "Then record the dividend at that fair value, $145,000. The September 12 value does not matter, because the dividend was measured when it was declared.",
      ],
    ),
    p("**4.** The cash dividend declared on December 1."),
    journal(
      "liquidating",
      EQUITY_ACCOUNTS,
      [dr("Retained earnings", 105700), dr("Additional paid-in capital, common", 75500), cr("Dividends payable", 181200)],
      [
        "The part that returns capital is a liquidating dividend, so it reduces paid-in capital instead of retained earnings.",
        "Dividends go only to outstanding shares. The company issued 300,000 + 12,000 - 4,000 = 308,000 shares and still holds 6,000, so 302,000 are outstanding.",
        "302,000 × $0.35 = $105,700 comes from earnings, and 302,000 × $0.25 = $75,500 is a return of capital.",
      ],
    ),
    p("**Part 2.** Enter each amount in column B. Enter whole numbers, except for book value per share, which you should enter to two decimal places."),
    grid("amounts", [560, 260], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Cash dividends declared on May 20 that go to preferred stockholders"),
        num(
          90000,
          "Unpaid dividends on cumulative preferred stock build up and must be paid first. One year's dividend is 5,000 × $100 × 6% = $30,000. Years 1 and 2 are in arrears and Year 3 is due as well: $30,000 × 3 = $90,000.",
        ),
      ],
      [
        cell("Cash dividends declared on May 20 that go to common stockholders"),
        num(
          60400,
          "The preferred stock is nonparticipating, so it takes its three years of dividends and no more. Everything left goes to common stock: $150,400 - $90,000 = $60,400.",
        ),
      ],
      [
        cell("Additional paid-in capital, common, December 31, Year 3"),
        num(
          5588500,
          "The issue for the patent adds to the account, and the retirement and the return of capital reduce it: $5,400,000 + $336,000 - $72,000 - $75,500 = $5,588,500.",
        ),
      ],
      [
        cell("Retained earnings, December 31, Year 3"),
        num(
          1466100,
          "Net income raises retained earnings, and dividends from earnings and the retirement charge lower it. $1,260,000 + $631,200 - $24,000 - $150,400 - $145,000 - $105,700 = $1,466,100. The $27,000 gain is already in net income.",
        ),
      ],
      [
        cell("Total stockholders' equity, December 31, Year 3"),
        num(
          8014600,
          "Common stock is $600,000 + $24,000 - $8,000 = $616,000, and 6,000 treasury shares remain at $26, or $156,000. $500,000 + $616,000 + $5,588,500 + $1,466,100 - $156,000 = $8,014,600.",
        ),
      ],
      [
        cell("Book value per common share, December 31, Year 3"),
        num(
          24.8,
          "Take out what the preferred stockholders would receive, which is the call price: 5,000 × $105 = $525,000. No dividends are in arrears any longer. Then divide by the shares outstanding: ($8,014,600 - $525,000) ÷ 302,000 = $24.80.",
          decimals(2),
        ),
      ],
    ]),
  ],
};

/* ---- TBS-FAR-00078: revenue over time ----------------------------------- */

const contractRevenue: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00078",
  title: "Revenue recognized over time: two long-term contracts, a bonus, and an expected loss",
  blueprint: "III-C",
  skill: "Application",
  reference: "/textbooks/far/special-topics-and-transactions/revenue-recognition",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "contracts",
      "Contract Summary",
      p("**Gillmoor Environmental Systems Inc.**\n**Contracts started in Year 1**"),
      table(
        ["Term", "Carraway Water District", "Dunholme Airport Authority"],
        [
          ["Work", "Rebuild a water treatment plant on the district's land", "Clean fuel from the soil under the airport's land"],
          ["Fixed price", "$8,000,000", "$5,000,000"],
          [
            "Bonus",
            "$600,000 if the finished plant passes the state's water quality tests at the first attempt",
            "$250,000 if the work is finished by June 30, Year 3",
          ],
          ["Performance obligations", "One, satisfied over time", "One, satisfied over time"],
          ["Billing", "On dates set in the contract; payment is due 30 days after each bill", "On dates set in the contract; payment is due 30 days after each bill"],
        ],
        { widths: [150, null, null] },
      ),
    ),
    exhibit(
      "costs",
      "Project Cost and Billing Report",
      p("**Gillmoor Environmental Systems Inc.**\n**Cumulative amounts since each contract began ($)**"),
      table(
        ["", "Carraway, Dec. 31, Year 1", "Carraway, Dec. 31, Year 2", "Dunholme, Dec. 31, Year 1", "Dunholme, Dec. 31, Year 2"],
        [
          ["Costs incurred to date", "1,950,000", "4,900,000", "900,000", "3,120,000"],
          ["Estimated cost to complete", "4,550,000", "2,100,000", "3,600,000", "2,080,000"],
          ["Billed to date", "2,100,000", "6,300,000", "750,000", "2,600,000"],
          ["Collected to date", "1,800,000", "5,900,000", "750,000", "2,350,000"],
        ],
        { widths: [190, null, null, null, null], align: ["left", "right", "right", "right", "right"] },
      ),
      p("Every cost in the report was for work that moved the contract toward completion."),
    ),
    exhibit(
      "memo",
      "Memo from Project Director",
      fields(
        ["To:", "Controller"],
        ["From:", "Kelda Brisling, Project Director"],
        ["Date:", "January 11, Year 3"],
        ["Subject:", "Status of the Carraway and Dunholme contracts"],
      ),
      ul(
        "**Carraway bonus.** At the end of Year 1 we had never built this design, and we could not say that we were likely to earn the bonus. In November, Year 2, the state tested the first half of the plant, and it passed easily. We now think it probable that we will earn the bonus, and we see no real chance that revenue recorded for it would have to be reversed.",
        "**Carraway progress.** The district's engineer inspected the plant on December 31, Year 2, and put it at 75% complete.",
        "**Dunholme.** In October, Year 2, we found fuel at twice the depth we had planned for, so the remaining work will cost far more. We will not finish before November, Year 3. We have never counted the bonus in the price, because the June 30 deadline was always tight.",
      ),
    ),
    exhibit(
      "policies",
      "Accounting Policies",
      ul(
        "Gillmoor measures progress on long-term contracts by the cost-to-cost method.",
        "The provision for an expected loss is charged to contract costs and credited to the liability for contract losses, which has its own line on the balance sheet. It covers only the part of the loss that is not yet in the accounts.",
        "Cost estimates are updated at each year-end with everything known at that date.",
      ),
    ),
  ],
  body: [
    p(
      "Gillmoor Environmental Systems Inc., a nonissuer, builds water treatment plants and cleans up contaminated land. It reports on the calendar year. You are the assistant controller preparing the Year 2 financial statements, and the Year 1 statements were correct when they were issued.",
    ),
    p("**Part 1.** Enter the amounts for each contract in columns B and C."),
    ul(
      "Enter whole numbers. Enter a gross loss as a negative number, using a leading minus sign.",
      "Gross profit (loss) for Year 2 should include any provision for an expected loss.",
    ),
    grid("income", [320, 250, 250], [
      [head("Item"), head("Carraway ($)"), head("Dunholme ($)")],
      [
        cell("Revenue, Year 1"),
        num(
          2400000,
          "Progress is cost to date over total expected cost: $1,950,000 ÷ ($1,950,000 + $4,550,000) = 30%. In Year 1 the bonus was too uncertain to count, so the price was $8,000,000. $8,000,000 × 30% = $2,400,000.",
        ),
        num(
          1000000,
          "Progress is cost to date over total expected cost: $900,000 ÷ ($900,000 + $3,600,000) = 20%. $5,000,000 × 20% = $1,000,000. The amount billed does not measure the work done.",
        ),
      ],
      [
        cell("Revenue, Year 2"),
        num(
          3620000,
          "The bonus became probable in Year 2, so the price is now $8,600,000. Progress is $4,900,000 ÷ $7,000,000 = 70%, by the company's own cost measure and not the engineer's 75%. Revenue to date is $6,020,000, less the $2,400,000 already recognized.",
        ),
        num(
          2000000,
          "Progress is $3,120,000 ÷ $5,200,000 = 60%, so revenue to date is $5,000,000 × 60% = $3,000,000. Year 1 took $1,000,000 of it. The bonus stays out, because the work will finish after June 30, Year 3.",
        ),
      ],
      [
        cell("Gross profit (loss), Year 2"),
        num(
          670000,
          "Subtract the costs incurred in Year 2 alone, $4,900,000 - $1,950,000 = $2,950,000, from the year's revenue: $3,620,000 - $2,950,000 = $670,000.",
        ),
        num(
          -300000,
          "The contract will now lose $5,200,000 - $5,000,000 = $200,000, and the whole loss is recognized as soon as it is expected. Year 1 reported a $100,000 profit, so Year 2 must reverse that and take the full loss: -$100,000 - $200,000 = -$300,000.",
        ),
      ],
    ]),
    p("**Part 2.** Prepare the entry, if any, to record the provision for the expected loss at December 31, Year 2. The costs incurred and the revenue for Year 2 have been recorded."),
    ul(...ENTRY_RULES),
    journal(
      "provision",
      [
        "Accounts payable",
        "Accounts receivable",
        "Contract asset",
        "Contract costs",
        "Contract liability",
        "Contract revenue",
        "Liability for contract losses",
        "Retained earnings",
      ],
      [dr("Contract costs", 80000), cr("Liability for contract losses", 80000)],
      [
        "Only Dunholme has an expected loss. Its costs to date exceed its revenue to date by $3,120,000 - $3,000,000 = $120,000, so that much of the loss is already in the accounts.",
        "The total expected loss is $200,000, so $200,000 - $120,000 = $80,000 more is needed. It is the 40% of the loss that belongs to the work still to be done.",
      ],
    ),
    p("**Part 3.** Enter in column B the amount Gillmoor should report on each line of its December 31, Year 2, balance sheet for the two contracts together. Enter whole numbers. If there is no amount, enter a zero."),
    grid("balances", [560, 260], [
      [head("Balance sheet line"), head("Amount ($)")],
      [
        cell("Accounts receivable"),
        num(
          650000,
          "A receivable is what has been billed and not yet paid. Carraway owes $6,300,000 - $5,900,000 = $400,000, and Dunholme owes $2,600,000 - $2,350,000 = $250,000.",
        ),
      ],
      [
        cell("Contract assets"),
        num(
          400000,
          "Work done but not yet billed is a contract asset. Dunholme's revenue to date is $3,000,000 and its billings are $2,600,000, which leaves $400,000. Carraway's opposite balance is not netted against it, because each contract stands alone.",
        ),
      ],
      [
        cell("Contract liabilities"),
        num(
          280000,
          "Billing ahead of the work creates an obligation to perform. Carraway has been billed $6,300,000 against revenue to date of $6,020,000, so $280,000 is a contract liability.",
        ),
      ],
    ]),
    p("**Part 4.** Select from the option list how each new fact affects the financial statements for Year 1 and Year 2."),
    grid("effects", [360, 460], [
      [head("New fact"), head("Effect on the financial statements")],
      ...(() => {
        const effect = picker([
          "Restate Year 1 for its share, and report the rest in Year 2",
          "Leave Year 1 unchanged, and report the whole effect to date in Year 2",
          "Leave both years unchanged, and spread the effect over the remaining work",
          "Adjust retained earnings at January 1, Year 2",
          "No effect on either year",
        ]);
        return [
          [
            cell("The Carraway bonus became probable"),
            effect(
              "Leave Year 1 unchanged, and report the whole effect to date in Year 2",
              "New information changes an estimate, and Year 1 was right on what was known then. The contract has one performance obligation that is 70% complete, so 70% of the $600,000 bonus is caught up in Year 2 revenue.",
            ),
          ],
          [
            cell("Fuel was found deeper than planned at Dunholme"),
            effect(
              "Leave Year 1 unchanged, and report the whole effect to date in Year 2",
              "A higher cost estimate is a change in estimate, not an error, so Year 1 is not restated. Year 2 absorbs all of it, including the reversal of Year 1's profit and the whole expected loss.",
            ),
          ],
          [
            cell("The district's engineer put the Carraway plant at 75% complete"),
            effect(
              "No effect on either year",
              "An engineer's survey is an output measure. Gillmoor uses costs, an input measure, and applies one method to a contract for its whole life, so the 75% changes nothing.",
            ),
          ],
        ];
      })(),
    ]),
  ],
};

/* ---- TBS-FAR-00079: income taxes with a loss carryforward --------------- */

const lossCarryforward: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00079",
  title: "Income taxes: book-tax differences, a loss carryforward, and the year's entry",
  blueprint: "III-D",
  skill: "Application",
  reference: "/textbooks/far/special-topics-and-transactions/accounting-for-income-taxes",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "differences",
      "Year 4 Items for the Tax Return",
      fields(
        ["To:", "Senior tax accountant"],
        ["From:", "General ledger group"],
        ["Date:", "January 20, Year 5"],
        ["Subject:", "Items that may differ between the books and the return"],
      ),
      p("Pretax income in the books for Year 4 is $780,000. It reflects each item below as U.S. GAAP requires."),
      ol(
        "**Life insurance premiums.** We paid and expensed $10,000 for insurance on the lives of two officers. The company is the beneficiary.",
        "**Life insurance proceeds.** We received $24,000 when a retired officer died. The company was the beneficiary, and the policy had no cash surrender value.",
        "**Sale of land.** In May we sold land that we had held as an investment to a homebuilder for $360,000. It had cost $210,000. The buyer paid 40% of the price in Year 4. It will pay 30% in each of Years 5 and 6, plus interest at a market rate. We recognized the whole gain at the sale.",
        "**Customer accounts.** Credit loss expense was $34,000. We wrote off accounts of $20,000 as uncollectible.",
        "**Sublease.** On November 1, a coffee shop paid us $60,000 for 12 months' rent of part of our showroom, starting that day.",
        "**Depreciation.** Depreciation was $185,000 in the books and $185,000 on the return.",
      ),
    ),
    exhibit(
      "beginning",
      "Deferred Tax Schedule, Start of the Year",
      p("**Yarrowby Furniture Co.**\n**Deferred taxes at December 31, Year 3**"),
      table(
        ["Source", "Carryforward or difference ($)", "Rate", "Deferred tax asset ($)", "Deferred tax liability ($)"],
        [
          ["Net operating loss carryforward from Year 3", "700,000", "21%", "147,000", ""],
          ["Allowance for credit losses", "46,000", "21%", "9,660", ""],
          ["Equipment: book basis above tax basis", "320,000", "21%", "", "67,200"],
          ["**Total**", "", "", "**156,660**", "**67,200**"],
        ],
        { widths: [null, 150, 70, 130, 130], align: ["left", "right", "right", "right", "right"] },
      ),
      p("Management expects enough taxable income in future years to use every deferred tax asset, so there is no valuation allowance. That is still so at December 31, Year 4."),
    ),
    exhibit(
      "law",
      "Summary of Enacted Tax Law",
      p("These rules apply to every year from Year 3 on, and no change has been enacted."),
      ul(
        "The corporate income tax rate is 21%. Yarrowby pays no state income tax.",
        "A net operating loss cannot be carried back. It can be carried forward without a time limit.",
        "The deduction for a net operating loss carryforward cannot exceed 80% of the year's taxable income before that deduction.",
        "Premiums on life insurance are not deductible when the company is the beneficiary, and the proceeds are not taxable.",
        "When land held as an investment is sold for payments over several years, the gain is taxed in proportion to the price collected in each year.",
        "Losses on customers' accounts are deductible when the accounts are written off.",
        "Rent is taxable when it is received.",
      ),
    ),
  ],
  body: [
    p(
      "Yarrowby Furniture Co., a nonissuer, sells furniture and reports on the calendar year for both its books and its tax return. It lost money in Year 3 and returned to profit in Year 4. You are the senior tax accountant preparing its Year 4 income tax provision. It made no estimated tax payments for Year 4.",
    ),
    p("**Part 1.** For each item, enter in column B the amount that must be added to or subtracted from pretax book income to reach taxable income before the net operating loss deduction. In column C, select what the item is."),
    ul(
      "Enter an amount to add as a positive whole number and an amount to subtract as a negative whole number, using a leading minus sign.",
      "The first row is an example and is already complete.",
    ),
    grid("schedule", [280, 200, 340], [
      [head("Item"), head("Adjustment ($)"), head("Kind of difference")],
      ...(() => {
        const kind = picker([
          "Permanent difference",
          "Temporary difference that creates a deferred tax asset",
          "Temporary difference that creates a deferred tax liability",
        ]);
        return [
          [cell("Life insurance premiums"), cell("10,000", "right"), cell("Permanent difference")],
          [
            cell("Life insurance proceeds"),
            num(
              -24000,
              "The proceeds are in book income but are never taxed, so the full $24,000 comes out on the way to taxable income.",
            ),
            kind(
              "Permanent difference",
              "No later year will tax the proceeds, so nothing reverses. An item that counts for books alone never creates deferred taxes.",
            ),
          ],
          [
            cell("Sale of land"),
            num(
              -90000,
              "The books took the whole gain, $360,000 - $210,000 = $150,000. The return taxes the 40% collected in Year 4, which is $60,000. Subtract the other $90,000 this year.",
            ),
            kind(
              "Temporary difference that creates a deferred tax liability",
              "The other $90,000 of gain will be taxed in Years 5 and 6 as the buyer pays. Income that is taxed later than it is booked raises future taxable income, which is a liability.",
            ),
          ],
          [
            cell("Customer accounts"),
            num(
              14000,
              "The books deducted $34,000 of estimated losses, but the return allows only the $20,000 written off. Add back the $14,000 that is not deductible yet.",
            ),
            kind(
              "Temporary difference that creates a deferred tax asset",
              "The estimated losses will be deducted when the accounts are written off. A deduction still to come lowers future taxable income, which is an asset.",
            ),
          ],
          [
            cell("Sublease"),
            num(
              50000,
              "All $60,000 is taxable when it is received. The books earned two months of it in Year 4, $60,000 × 2/12 = $10,000, so $50,000 more must be added.",
            ),
            kind(
              "Temporary difference that creates a deferred tax asset",
              "The $50,000 will be rent revenue in Year 5, when it will not be taxed again. Tax paid now on later book income is a future benefit, so it is an asset.",
            ),
          ],
        ];
      })(),
    ]),
    p("**Part 2.** Enter each amount for Year 4 in column B. Enter whole numbers, as positive numbers."),
    grid("amounts", [560, 260], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Net operating loss deduction for Year 4"),
        num(
          592000,
          "Taxable income before the deduction is $780,000 + $10,000 - $24,000 - $90,000 + $14,000 + $50,000 = $740,000. The law caps the deduction at 80% of that, $592,000, even though $700,000 is available.",
        ),
      ],
      [
        cell("Total deferred tax assets, December 31, Year 4"),
        num(
          45780,
          "Take what is left to deduct in later years: $700,000 - $592,000 = $108,000 of losses, an allowance of $46,000 + $14,000 = $60,000, and $50,000 of unearned rent. ($108,000 + $60,000 + $50,000) × 21% = $45,780.",
        ),
      ],
      [
        cell("Total deferred tax liabilities, December 31, Year 4"),
        num(
          86100,
          "The equipment difference is still $320,000, because depreciation was the same for books and tax in Year 4. Add the $90,000 of land gain not yet taxed: $410,000 × 21% = $86,100.",
        ),
      ],
    ]),
    p("**Part 3.** Prepare one entry to record income taxes for Year 4."),
    ul(...ENTRY_RULES),
    journal(
      "taxes",
      [
        "Cash",
        "Deferred tax asset",
        "Deferred tax liability",
        "Income tax benefit",
        "Income tax expense",
        "Income taxes payable",
        "Income taxes receivable",
        "Retained earnings",
        "Valuation allowance",
      ],
      [
        dr("Income tax expense", 160860),
        cr("Deferred tax asset", 110880),
        cr("Deferred tax liability", 18900),
        cr("Income taxes payable", 31080),
      ],
      [
        "Record what is owed on the return and move each deferred balance to its year-end amount. The expense is the total.",
        "Taxable income is $740,000 - $592,000 = $148,000, and the tax on it is 21%, or $31,080.",
        "The deferred tax asset falls by $156,660 - $45,780 = $110,880, mostly because the loss was used. The deferred tax liability rises by $86,100 - $67,200 = $18,900.",
        "As a check, only the permanent items change the total: ($780,000 + $10,000 - $24,000) × 21% = $160,860.",
      ],
    ),
  ],
};

/* ---- TBS-FAR-00080: a lessee's three leases ----------------------------- */

const lesseeMemo: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00080",
  title: "Lessee accounting: a review of the draft memo on three new leases, and their opening balances",
  blueprint: "III-F",
  skill: "Application",
  reference: "/textbooks/far/special-topics-and-transactions/lease-accounting",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "terms",
      "Summary of Lease Contracts",
      p("**Oxcombe Logistics Inc.**\n**Leases that began on January 1, Year 1**"),
      table(
        ["Term", "Sorting line", "Refrigerated trailers", "Warehouse"],
        [
          ["Lessor", "Lynmouth Systems", "Stokeford Leasing", "Ravenhythe Properties"],
          ["Lease term", "5 years", "3 years", "6 years"],
          ["Payment each December 31", "$96,000", "$38,000", "$150,000, for the space and the lessor's security guards"],
          ["Fair value of the asset", "$500,000", "$150,000", "$2,400,000"],
          ["Remaining economic life", "12 years", "5 years", "35 years"],
          [
            "Other terms",
            "Oxcombe may buy the line for $40,000 when the lease ends",
            "Oxcombe guarantees that the trailers will be worth at least $45,000 when the lease ends",
            "Oxcombe may renew for 4 more years at the market rent on that date",
          ],
        ],
        { widths: [150, null, null, null] },
      ),
      p("Title does not pass to Oxcombe under any of the leases unless it buys the asset. All three assets are of standard design, and the lessors could lease them to others."),
    ),
    exhibit(
      "email",
      "Email from Operations Director",
      fields(
        ["From:", "Torben Haverill, Director of Operations"],
        ["To:", "Controller"],
        ["Sent:", "January 14, Year 1"],
        ["Subject:", "Our plans for the leased assets"],
      ),
      ul(
        "**Sorting line.** We will buy the line when the lease ends. It should be worth about $130,000 then, and moving to another system would stop our main depot for a month.",
        "**Trailers.** We will return them. We expect them to be worth about $37,000 at that time.",
        "**Warehouse.** We needed the building at once, so we paid its earlier tenant $18,000 to give up its lease early. We could not have signed ours otherwise. Our attorneys charged $6,500 to advise us on the terms, and they would have charged it even if we had not signed.",
        "**Warehouse renewal.** We expect to move to a larger building when this lease ends, so I do not expect to renew.",
        "**Security guards.** Similar space without guards rents for $140,000 a year. A security firm quoted $35,000 a year for the same guard service.",
      ),
    ),
    exhibit(
      "policies",
      "Lease Policies and Present Value Factors",
      ul(
        "Oxcombe treats a lease term of at least 75% of an asset's remaining economic life as a major part of that life, and a present value of at least 90% of its fair value as substantially all of the fair value.",
        "Oxcombe separates lease and nonlease components. It has not elected to combine them, and it has not elected the short-term lease exception.",
        "None of the lessors' implicit rates can be determined. Oxcombe's incremental borrowing rate is 7% for each lease.",
      ),
      table(
        ["Periods, at 7%", "Present value of $1", "Present value of an ordinary annuity of $1"],
        [
          ["3", "0.816298", "2.624316"],
          ["5", "0.712986", "4.100197"],
          ["6", "0.666342", "4.766540"],
        ],
        { widths: [170, null, null], align: ["left", "right", "right"] },
      ),
    ),
  ],
  body: [
    p(
      "Oxcombe Logistics Inc., a nonissuer, runs parcel depots and reports on the calendar year. You are the assistant controller. A staff accountant drafted a memo on the three leases that began on January 1, Year 1, and you must correct it before it goes to the controller.",
    ),
    p(
      "**Part 1.** To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
    ),
    review(
      "memo",
      rp("**MEMO: Accounting for the leases that began on January 1, Year 1 (Draft)**"),
      rp(
        "**Sorting line.** ",
        segment(
          "sorting-class",
          "This is an operating lease, because the lease term is only 42% of the line's economic life.",
          [
            "This is a finance lease, because we are reasonably certain to buy the line when the lease ends.",
            "This is a finance lease, because the present value of the payments is at least 90% of the line's fair value.",
            "This is an operating lease, because title to the line does not pass to us automatically.",
          ],
          "This is a finance lease, because we are reasonably certain to buy the line when the lease ends.",
          "Meeting any one of the five tests makes a finance lease. A $40,000 price for a line worth about $130,000, and the cost of moving to another system, make the purchase reasonably certain. The present value test fails: even with the $40,000 price included, it reaches only 84% of fair value.",
        ),
        " ",
        segment(
          "sorting-life",
          "We will amortize its right-of-use asset over 12 years, the line's economic life.",
          [
            "We will amortize its right-of-use asset over 5 years, the lease term.",
            "We will not amortize its right-of-use asset until we buy the line.",
          ],
          "original",
          "A right-of-use asset is usually amortized over the lease term. When the lessee expects to buy the asset, it will use it for the asset's whole life, so the 12 years apply.",
        ),
      ),
      rp(
        "**Trailers.** ",
        segment(
          "trailers-class",
          "This is an operating lease, because the present value of the rent and the $8,000 we expect to owe is 71% of the trailers' fair value.",
          [
            "This is a finance lease, because the present value of the rent and the $45,000 guarantee is 91% of the trailers' fair value.",
            "This is a finance lease, because the lease term is 60% of the trailers' remaining economic life.",
            "This is a finance lease, because any residual value guarantee by a lessee makes a lease a finance lease.",
          ],
          "This is a finance lease, because the present value of the rent and the $45,000 guarantee is 91% of the trailers' fair value.",
          "The 90% test counts the whole residual value that the lessee guarantees, not only what it expects to owe. ($38,000 × 2.624316) + ($45,000 × 0.816298) = $136,457, and $136,457 ÷ $150,000 = 91%.",
        ),
        " ",
        segment(
          "trailers-guarantee",
          "In measuring the lease liability, we count only the $8,000 that we expect to owe under the guarantee.",
          [
            "In measuring the lease liability, we count the full $45,000 that we guarantee.",
            "In measuring the lease liability, we leave the guarantee out until the trailers are returned.",
          ],
          "original",
          "The liability holds only what the lessee will probably owe: $45,000 - $37,000 = $8,000. The full guarantee is used to classify the lease but not to measure it.",
        ),
        " ",
        segment(
          "trailers-short",
          "We use the short-term lease exception for the trailers, because we plan to return them.",
          [
            "We use the short-term lease exception for the trailers, because the lease ends before their economic life does.",
            "We use the short-term lease exception for the trailers, because the lease has no option to buy them.",
          ],
          "delete",
          "The exception is only for leases with a term of 12 months or less, and this one runs 3 years. Oxcombe has not elected the exception in any case, so no version of the sentence can stay.",
        ),
      ),
      rp(
        "**Warehouse.** This is an operating lease. ",
        segment(
          "warehouse-parts",
          "We treat the whole $150,000 as a lease payment, because one contract covers the space and the guards.",
          [
            "We treat $115,000 of each payment as a lease payment and $35,000 as the cost of the guards.",
            "We treat $120,000 of each payment as a lease payment and $30,000 as the cost of the guards.",
            "We treat $140,000 of each payment as a lease payment and $10,000 as the cost of the guards.",
          ],
          "We treat $120,000 of each payment as a lease payment and $30,000 as the cost of the guards.",
          "The guards are a service, not part of the space, and Oxcombe has not elected to combine the two. Split the payment by standalone prices: $150,000 × $140,000 ÷ ($140,000 + $35,000) = $120,000 for the space, which leaves $30,000 for the guards.",
        ),
        " ",
        segment(
          "warehouse-costs",
          "Its right-of-use asset includes the $18,000 paid to the earlier tenant and the $6,500 of legal fees.",
          [
            "Its right-of-use asset includes the $18,000 paid to the earlier tenant, and the $6,500 of legal fees is expensed.",
            "Its right-of-use asset includes the $6,500 of legal fees, and the $18,000 paid to the earlier tenant is expensed.",
            "Its right-of-use asset includes neither amount, and both of them are expensed in Year 1.",
          ],
          "Its right-of-use asset includes the $18,000 paid to the earlier tenant, and the $6,500 of legal fees is expensed.",
          "An initial direct cost is one that would not have been incurred without the lease. The payment to the earlier tenant qualifies. The attorneys would have been paid even if the lease had not been signed, so their fee is an expense.",
        ),
        " ",
        segment(
          "warehouse-cost",
          "Its lease cost will be the same amount in each year of the lease.",
          [
            "Its lease cost will be highest in Year 1 and will fall each year as the liability is paid down.",
            "Its lease cost will be reported as interest expense and amortization expense.",
          ],
          "original",
          "An operating lease has a single lease cost, spread evenly over the term. A cost that starts high and falls, split between interest and amortization, belongs to a finance lease.",
        ),
      ),
    ),
    p("**Part 2.** Enter in column B the amount of each balance on January 1, Year 1. Round each present value to the nearest dollar, and enter whole numbers."),
    grid("balances", [560, 260], [
      [head("Balance"), head("Amount ($)")],
      [
        cell("Lease liability, sorting line"),
        num(
          422138,
          "The price of a purchase option is a lease payment when the lessee is reasonably certain to use it. $96,000 × 4.100197 = $393,619, and $40,000 × 0.712986 = $28,519, for a total of $422,138.",
        ),
      ],
      [
        cell("Lease liability, trailers"),
        num(
          106254,
          "Discount the rent and the $8,000 that Oxcombe expects to owe under the guarantee. $38,000 × 2.624316 = $99,724, and $8,000 × 0.816298 = $6,530, for a total of $106,254.",
        ),
      ],
      [
        cell("Lease liability, warehouse"),
        num(
          571985,
          "Only the $120,000 for the space is a lease payment. The renewal years stay out, because Oxcombe does not expect to renew. $120,000 × 4.766540 = $571,985.",
        ),
      ],
      [
        cell("Right-of-use asset, warehouse"),
        num(
          589985,
          "The asset starts at the lease liability and adds initial direct costs. Only the $18,000 paid to the earlier tenant qualifies: $571,985 + $18,000 = $589,985.",
        ),
      ],
    ]),
  ],
};

export const simulations: TbsQuestion[] = [
  directMethod,
  adjustingEntries,
  foreignCurrency,
  cashBalances,
  fixedAssetRegister,
  notesPayable,
  equityYear,
  contractRevenue,
  lossCarryforward,
  lesseeMemo,
];
