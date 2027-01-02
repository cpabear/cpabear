import type { TbsQuestion } from "@cpabear/core/simulation/types";
import {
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

/**
 * TCP Areas I to IV: harvesting losses at year end, restricted stock and an
 * employee stock purchase plan, a draft gift tax return, property
 * distributions and constructive dividends, current distributions from a
 * partnership, a complex trust with two tiers of beneficiaries, getting cash
 * out of a C corporation, a retiring partner's exit, a deferred like-kind
 * exchange, and the character of a year's dispositions. Written for this
 * project, under the law in force for 2026 (the Code as amended by H.R. 1,
 * P.L. 119-21).
 */
const individual = "/textbooks/tcp/individual-compliance-and-tax-planning";
const compliance = "/textbooks/tcp/entity-tax-compliance";
const planning = "/textbooks/tcp/entity-tax-planning";
const property = "/textbooks/tcp/property-transactions";

const MONEY2: ("left" | "right")[] = ["left", "right"];
const MONEY3: ("left" | "right")[] = ["left", "right", "right"];
const MONEY4: ("left" | "right")[] = ["left", "right", "right", "right"];

const REVISE =
  "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].";

/* ---- TBS-TCP-00071: harvesting losses before year end -------------------- */

const lossTerm = picker(["Short-term capital loss", "Long-term capital loss", "Ordinary loss", "No loss allowed for 2026"]);

const lossHarvest: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00071",
  title: "Year-end planning: which losing positions to sell, wash sales and a gift of appreciated shares",
  blueprint: "I-A",
  skill: "Analysis",
  reference: `${individual}/year-end-planning-for-investments-and-retirement`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "positions",
      "Position Report",
      p("**Merrivane Securities**\n**Casimir and Averill Brandvold, joint taxable account**\n**Selected positions at the close of December 8, 2026**"),
      table(
        ["Stock", "Shares", "Acquired", "Basis ($)", "Value ($)"],
        [
          ["Corriden Biologics", "800", "Mar. 16, 2026", "46,000", "28,000"],
          ["Tresk Robotics", "500", "Feb. 9, 2026", "39,000", "25,000"],
          ["Velmara Freight", "600", "Dec. 11, 2025", "41,000", "30,000"],
          ["Alderbrook Timber", "1,000", "May 6, 2019", "72,000", "47,000"],
          ["Alderbrook Timber (reinvested dividend)", "100", "Nov. 30, 2026", "4,800", "4,700"],
          ["Pellmoor Instruments", "300", "Aug. 22, 2016", "9,000", "33,000"],
        ],
        { align: ["left", "right", "left", "right", "right"] },
      ),
      p("All five are common stocks. The account also holds a money market fund of $210,000."),
    ),
    exhibit(
      "call",
      "Notes from Client Call",
      p("**Fenwright Tax Advisors**\n**Call with Casimir and Averill Brandvold, December 9, 2026**"),
      ul(
        "On November 25, 2026, Averill's traditional IRA bought 500 shares of Tresk Robotics. The IRA is at another firm, so the purchase is not on the position report.",
        "The Alderbrook Timber dividend paid on November 30 was reinvested in 100 shares. The Brandvolds have since turned reinvestment off.",
        "Neither spouse, and none of their accounts, made any other purchase of these stocks in the past three months. They will buy none of them for at least 31 days after any sale.",
        "The Brandvolds would like to help their daughter, Linnea, with a down payment. Linnea is 27, single, and supports herself. Linnea's projected 2026 taxable income is $38,450, all from wages.",
        "They are thinking of giving Linnea the 300 Pellmoor shares, for Linnea to sell before the end of December. A gift of shares from the joint account is treated as made half by each spouse, and they have given Linnea nothing else in 2026.",
      ),
    ),
    exhibit(
      "projection",
      "2026 Projection and Rates",
      p("**Casimir and Averill Brandvold: projection of the 2026 joint return, before any December sale**"),
      table(
        ["Item", "Amount ($)"],
        [
          ["Wages", "655,000"],
          ["Taxable interest", "18,000"],
          ["Qualified dividends", "22,000"],
          ["Net short-term capital gain on sales to date", "31,000"],
          ["Net long-term capital gain on sales to date", "64,000"],
          ["**Adjusted gross income**", "**790,000**"],
          ["Standard deduction", "(32,200)"],
          ["**Taxable income**", "**757,800**"],
        ],
        { widths: [null, 150], align: MONEY2 },
      ),
      p("**2026 rates and amounts**"),
      table(
        ["Item", "Joint return", "Single"],
        [
          ["35% bracket for ordinary income: taxable income over", "$512,450", "$256,225"],
          ["37% bracket: taxable income over", "768,700", "640,600"],
          ["0% rate on long-term gain: taxable income up to", "98,900", "49,450"],
          ["15% rate on long-term gain: taxable income up to", "613,700", "545,500"],
          ["Gift tax annual exclusion, per donor and donee", "19,000", "19,000"],
        ],
        { widths: [null, 130, 110], align: MONEY3 },
      ),
      p("A 20% rate applies to long-term gain above the 15% range. Ignore state taxes and the alternative minimum tax."),
    ),
  ],
  body: [
    p(
      "Casimir and Averill Brandvold are married and file jointly. You are a tax senior at Fenwright Tax Advisors. It is December 9, 2026, and the Brandvolds ask which of their losing positions to sell before year end, and whether to give some shares to their daughter.",
    ),
    p(
      "**Part 1.** Assume that the Brandvolds sell the four blocks of stock in column A on December 10, 2026, at the values in the position report. For each sale, enter in column B the loss they can deduct against gains for 2026, and select its character in column C.",
    ),
    ul("Enter each loss as a positive whole number. If no loss is allowed, enter 0.", "Treat each sale as made of the exact block named, with no commissions."),
    grid("losses", [330, 180, 300], [
      [head("Block sold on December 10"), head("Loss allowed ($)"), head("Character")],
      [
        cell("Corriden Biologics, 800 shares"),
        num(
          18000,
          "Nothing disallows this loss, because no Corriden shares were bought within 30 days before the sale and none will be bought within 30 days after it. The loss is the basis less the value: $46,000 - $28,000 = $18,000.",
        ),
        lossTerm(
          "Short-term capital loss",
          "Corriden is a capital asset held as an investment. The shares were bought on March 16, 2026, and sold less than nine months later. A holding period of one year or less makes the loss short-term.",
        ),
      ],
      [
        cell("Tresk Robotics, 500 shares"),
        num(
          0,
          "This is a wash sale. Averill's IRA bought 500 identical shares on November 25, only 15 days before the sale, and purchases by a spouse or in an IRA count. All 500 shares sold were replaced, so none of the $14,000 loss is allowed.",
        ),
        lossTerm(
          "No loss allowed for 2026",
          "The wash sale rule disallows the whole loss, so there is no character to report. The rule looks 30 days before the sale as well as 30 days after it, and it reaches purchases in either spouse's IRA.",
        ),
      ],
      [
        cell("Velmara Freight, 600 shares"),
        num(
          11000,
          "No Velmara shares were bought near the sale date, so the whole loss is allowed. It is the basis less the value: $41,000 - $30,000 = $11,000.",
        ),
        lossTerm(
          "Short-term capital loss",
          "The shares were bought on December 11, 2025. On December 10, 2026, they have been held just under one year, and a loss is long-term only when the property was held more than one year.",
        ),
      ],
      [
        cell("Alderbrook Timber, the 1,000 shares bought in 2019"),
        num(
          22500,
          "The reinvested dividend bought 100 identical shares on November 30, 10 days before the sale. Only the loss on the 100 shares replaced is disallowed. The loss is $72,000 - $47,000 = $25,000, or $25 a share, so $2,500 is disallowed and $22,500 is allowed.",
        ),
        lossTerm(
          "Long-term capital loss",
          "The shares sold were bought in 2019, so they were held for more than one year. The $2,500 that is disallowed does not change the character of the rest.",
        ),
      ],
    ]),
    p("**Part 2.** For each item in column A, enter the amount in column B. Tax means the regular income tax plus the 3.8% net investment income tax. Enter whole numbers."),
    grid("amounts", [600, 210], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Reduction in the Brandvolds' 2026 tax from the four sales in Part 1, taken together"),
        num(
          16607,
          "The short-term losses net against the $31,000 short-term gain, which is taxed at 35% + 3.8% = 38.8%. The long-term loss nets against long-term gain taxed at 20% + 3.8% = 23.8%, since ordinary income alone passes $613,700. The tax falls by $29,000 × 38.8% = $11,252, plus $22,500 × 23.8% = $5,355.",
        ),
      ],
      [
        cell("Further reduction in 2026 tax if the Tresk shares are sold on December 28, 2026, instead of December 10, still for $25,000"),
        num(
          3632,
          "December 28 is 33 days after the IRA's purchase, so the $14,000 loss is allowed. Only $31,000 - $29,000 = $2,000 of short-term gain is left to absorb it, at 38.8%. The other $12,000 crosses over to long-term gain, at 23.8%: $776 + $2,856 = $3,632.",
        ),
      ],
      [
        cell("Linnea's tax on the gain, if the Brandvolds give Linnea the Pellmoor shares and Linnea sells them in December for $33,000"),
        num(
          1950,
          "Linnea takes the Brandvolds' $9,000 basis and holding period, so the $24,000 gain is long-term. The first $49,450 - $38,450 = $11,000 falls in the 0% range, and the other $13,000 is taxed at 15%, or $1,950. Linnea's income is far below the $200,000 threshold for the 3.8% tax.",
        ),
      ],
    ]),
    p("**Part 3.** For each question in column A, select the best answer in column B."),
    grid("questions", [330, 480], [
      [head("Question"), head("Answer")],
      [
        cell("The other three sales take place as in Part 1. What changes if the Velmara shares are sold on December 14, 2026, instead of December 10, at the same price?"),
        pick(
          [
            "Nothing, because the shares will not have been held for more than one year",
            "The loss becomes long-term, but it saves the same amount of tax",
            "The loss becomes long-term, and it saves $1,650 less tax",
            "The loss becomes long-term, and it saves $2,618 less tax",
          ],
          "The loss becomes long-term, and it saves $1,650 less tax",
          "On December 14, the shares have been held more than one year, so the loss is long-term. It then offsets gain taxed at 23.8% instead of 38.8%, which costs 15% × $11,000 = $1,650. The $2,618 is the tax a long-term loss would still save.",
        ),
      ],
      [
        cell("Why is it a mistake to give Linnea the Corriden shares, instead of the Pellmoor shares, to sell?"),
        pick(
          [
            "Linnea's basis for a loss would be the value on the gift date, so the $18,000 decline would never be deducted",
            "Linnea could deduct the $18,000 loss, but only at the rate of $3,000 a year",
            "The gift would be a sale to a related party, so the loss would be deferred until Linnea sold the shares",
            "Linnea's holding period would start the day after the gift, so the $18,000 loss would be worth less than a long-term loss",
          ],
          "Linnea's basis for a loss would be the value on the gift date, so the $18,000 decline would never be deducted",
          "When gifted property is worth less than the donor's basis, the donee measures a loss from the value on the gift date. The $18,000 decline before the gift is lost to both sides. The Brandvolds should sell the shares, deduct the loss, and give the cash.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00072: restricted stock and an ESPP ------------------------- */

const stockAwards: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00072",
  title: "Equity compensation: restricted stock, a section 83(b) election, RSUs and an employee stock purchase plan",
  blueprint: "I-A",
  skill: "Application",
  reference: individual,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "awards",
      "Stock Award Summary",
      p("**Ludwell Optics Corp.**\n**Awards to Cressida Vantongeren, employee since 2022**"),
      table(
        ["Award", "RS-1", "RS-2", "RSU-1"],
        [
          ["Kind", "Restricted stock", "Restricted stock", "Restricted stock units"],
          ["Number", "3,000 shares", "1,500 shares", "400 units"],
          ["Transfer or grant date", "Feb. 10, 2023", "June 5, 2024", "Mar. 4, 2025"],
          ["Price paid by employee", "$1 a share", "None", "None"],
          ["Vesting", "All on Feb. 10, 2026", "750 shares on June 5, 2026, and 750 on June 5, 2027", "All on Nov. 2, 2026"],
          ["Section 83(b) election mailed to the IRS", "Mar. 8, 2023", "July 12, 2024", "None"],
        ],
      ),
      ul(
        "Shares or units that have not vested are forfeited if the employee leaves Ludwell for any reason. For forfeited shares, Ludwell pays back whichever is less, the price paid or the value on that date.",
        "Restricted shares carry votes and dividends from the transfer date. No dividends have been paid.",
        "One share is delivered for each vested unit within 30 days after vesting. The RSU-1 shares were delivered on November 16, 2026.",
      ),
    ),
    exhibit(
      "espp",
      "Employee Stock Purchase Plan Statement",
      p("**Ludwell Optics Corp. Employee Stock Purchase Plan (a qualified plan under section 423)**\n**Participant: Cressida Vantongeren**"),
      p("Purchase price: 85% of the stock's value on the first day of the offering period (the grant date) or on the purchase date, whichever value is lower."),
      table(
        ["Item", "First offering", "Second offering"],
        [
          ["First day of the offering period", "Jan. 2, 2024", "July 1, 2025"],
          ["Purchase date", "June 28, 2024", "Dec. 31, 2025"],
          ["Purchase price per share", "$8.50", "$20.40"],
          ["Shares bought", "1,000", "500"],
          ["Shares sold on Sept. 14, 2026", "600", "500"],
        ],
        { align: MONEY3 },
      ),
    ),
    exhibit(
      "prices",
      "Ludwell Share Prices",
      p("**Fair market value of one share of Ludwell Optics Corp. common stock**"),
      table(
        ["Date", "Value ($)", "Date", "Value ($)"],
        [
          ["Feb. 10, 2023", "6.00", "Dec. 31, 2025", "29.00"],
          ["Jan. 2, 2024", "10.00", "Feb. 10, 2026", "31.00"],
          ["June 5, 2024", "13.00", "June 5, 2026", "32.00"],
          ["June 28, 2024", "14.00", "Sept. 14, 2026", "34.00"],
          ["Mar. 4, 2025", "22.00", "Nov. 2, 2026", "36.00"],
          ["July 1, 2025", "24.00", "Nov. 16, 2026", "35.00"],
        ],
        { align: ["left", "right", "left", "right"] },
      ),
      p("On September 14, 2026, Cressida sold all 3,000 RS-1 shares, the 750 vested RS-2 shares, and the plan shares listed on the plan statement, all for $34.00 a share. There were no commissions. Cressida sold no other shares in 2026."),
    ),
  ],
  body: [
    p(
      "Cressida Vantongeren, an engineer at Ludwell Optics Corp., is a client of your firm, Cordwainer Tax Group. You are preparing Cressida's 2026 individual income tax return and a reply to questions about the stock awards.",
    ),
    p(
      "**Part 1.** For each award or offering in column A, enter in column B the ordinary compensation income Cressida reports for 2026, and in column C the capital gain on the shares sold in 2026.",
    ),
    ul("Enter whole numbers.", "If an amount is zero, enter 0."),
    grid("income", [370, 220, 220], [
      [head("Award or offering"), head("Ordinary income ($)"), head("Capital gain ($)")],
      [
        cell("RS-1 restricted stock"),
        num(
          0,
          "The election for RS-1 was mailed 26 days after the transfer, within the 30-day limit. It moved the ordinary income to 2023: ($6 - $1) × 3,000 = $15,000. Nothing more is ordinary income when the shares vest in 2026.",
        ),
        num(
          84000,
          "Basis is what Cressida paid plus the income reported in 2023: $3,000 + $15,000 = $18,000. The shares sold for 3,000 × $34 = $102,000, so the capital gain is $102,000 - $18,000 = $84,000.",
        ),
      ],
      [
        cell("RS-2 restricted stock"),
        num(
          24000,
          "The RS-2 election was mailed 37 days after the transfer, which is too late to count. The shares are therefore taxed as they vest, at their value that day: 750 × $32 = $24,000 on June 5, 2026. The other 750 shares have not vested.",
        ),
        num(
          1500,
          "The $32 a share taxed at vesting became the basis of the 750 shares. Cressida sold them for $34, so the gain is $2 × 750 = $1,500. It is short-term, because the holding period began at vesting.",
        ),
      ],
      [
        cell("RSU-1 restricted stock units"),
        num(
          14000,
          "A unit is only a promise of shares, so the income comes when the shares are delivered, at their value on that date. On November 16, 2026, that is 400 × $35 = $14,000. The $36 price on the vesting date does not set the income.",
        ),
        cell("No sale in 2026"),
      ],
      [
        cell("Purchase plan, first offering (600 shares sold)"),
        num(
          900,
          "The sale came more than two years after the grant date and more than one year after the purchase, so it is a qualifying disposition. Ordinary income is the lesser of the actual gain ($25.50 a share) or the grant-date discount ($10.00 - $8.50 = $1.50): $1.50 × 600 = $900.",
        ),
        num(
          14400,
          "The rest of the gain is long-term capital gain. The ordinary income raises the basis from $8.50 to $10.00 a share, so the gain is ($34 - $10) × 600 = $14,400.",
        ),
      ],
      [
        cell("Purchase plan, second offering (500 shares sold)"),
        num(
          4300,
          "The shares were sold less than two years after July 1, 2025, and less than one year after the purchase, so this is a disqualifying disposition. Ordinary income is the full discount on the purchase date: ($29.00 - $20.40) × 500 = $4,300.",
        ),
        num(
          2500,
          "After the discount is taxed, basis is the $29 value on the purchase date. The gain is ($34 - $29) × 500 = $2,500, and it is short-term because the shares were held less than one year.",
        ),
      ],
    ]),
    p("**Part 2.** A staff member drafted the reply below. " + REVISE),
    review(
      "reply",
      rfields(
        ["To:", "Cressida Vantongeren"],
        ["From:", "Cordwainer Tax Group"],
        ["Date:", "February 3, 2027"],
        ["Subject:", "Your Ludwell stock (DRAFT)"],
      ),
      rp("Thank you for sending your award and plan records. Our answers to your questions follow."),
      rp(
        "**Your elections.** You asked why the two restricted stock awards are taxed differently. ",
        segment(
          "late-election",
          "Your election for the RS-2 shares has no effect, because you mailed it more than 30 days after the shares were transferred to you.",
          [
            "Your election for the RS-2 shares fixed your income at the value of the shares on July 12, 2024, the day you mailed it.",
            "Your election for the RS-2 shares applies only to the 750 shares that had not vested when you filed your 2024 return.",
            "Your election for the RS-2 shares will take effect if we attach a copy of it to your 2026 return.",
          ],
          "original",
          "A section 83(b) election must be filed within 30 days after the stock is transferred, and there is no late election. The RS-2 shares were transferred on June 5, 2024, and the election was mailed 37 days later. The passage is right as written.",
        ),
      ),
      rp(
        "**The RS-1 sale.** ",
        segment(
          "holding",
          "Your gain on the RS-1 shares is short-term, because you sold them only seven months after they vested.",
          [
            "Your gain on the RS-1 shares is ordinary income, because the shares came to you as pay for services.",
            "Your gain on the RS-1 shares is long-term up to their value on the vesting date, and short-term above it.",
            "Your gain on the RS-1 shares is long-term, because your election started the holding period in February 2023.",
          ],
          "Your gain on the RS-1 shares is long-term, because your election started the holding period in February 2023.",
          "The holding period starts when the income is recognized. With a timely election, that is the transfer date in February 2023, so the shares were held for more than three years. Without an election, it would have started at vesting.",
        ),
        " ",
        segment(
          "forfeit",
          "If you had left Ludwell in 2025, before the shares vested, you could have deducted the $15,000 you reported in 2023 as an ordinary loss.",
          [
            "If you had left Ludwell in 2025, before the shares vested, your only loss would have been a capital loss for any part of the $3,000 you paid that Ludwell did not return.",
            "If you had left Ludwell in 2025, before the shares vested, you could have deducted $18,000 as a capital loss: the $3,000 you paid for them and the $15,000 you reported in 2023.",
            "If you had left Ludwell in 2025, before the shares vested, you could have amended your 2023 return to take out the $15,000 of income, because the shares never became yours.",
          ],
          "If you had left Ludwell in 2025, before the shares vested, your only loss would have been a capital loss for any part of the $3,000 you paid that Ludwell did not return.",
          "The risk of the election is forfeiture. No deduction is allowed for income already reported under it. The only loss allowed is a capital loss for whatever the employee paid for the shares and did not get back.",
        ),
      ),
      rp(
        "**The purchase plan.** ",
        segment(
          "amt",
          "The discount on your plan shares is also an adjustment for the alternative minimum tax in the year you bought them.",
          [
            "The discount on your plan shares is also an adjustment for the alternative minimum tax in the year you sold them.",
            "The discount on your plan shares is also an adjustment for the alternative minimum tax, but only for the shares from the second offering.",
          ],
          "delete",
          "Buying shares under a qualified employee stock purchase plan creates no adjustment for the alternative minimum tax. That adjustment belongs to incentive stock options, which Cressida does not have. Every version of the sentence is wrong, so it should be removed.",
        ),
        " ",
        segment(
          "wait",
          "If you had kept the shares from the second offering until July 2, 2027, and sold them for the same $34 a share, your ordinary income on them would have been $1,800 instead of $4,300.",
          [
            "If you had kept the shares from the second offering until January 2, 2027, and sold them for the same $34 a share, your ordinary income on them would have been $1,800 instead of $4,300.",
            "If you had kept the shares from the second offering until July 2, 2027, and sold them for the same $34 a share, you would have had no ordinary income on them.",
            "If you had kept the shares from the second offering until July 2, 2027, and sold them for the same $34 a share, your ordinary income on them would have been $6,800 instead of $4,300.",
          ],
          "original",
          "By July 2, 2027, the shares pass both tests: more than two years after the July 1, 2025, grant date and more than one year after the purchase. Ordinary income is then the lesser of the $13.60 gain or the grant-date discount of $24.00 - $20.40 = $3.60 a share: $3.60 × 500 = $1,800.",
        ),
      ),
      rp("Please call us before you sell the rest of your shares."),
    ),
  ],
};

/* ---- TBS-TCP-00073: reviewing a draft Form 709 --------------------------- */

const giftReview: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00073",
  title: "Gift tax: correcting a draft Form 709 and computing the tax when the unified credit runs out",
  blueprint: "I-C",
  skill: "Application",
  reference: "/textbooks/tcp/gift-taxation",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "draft",
      "Draft Schedule A",
      p("**Lorcan Threlkeld: Form 709 for 2026, computation of taxable gifts (staff draft)**"),
      table(
        ["Donee", "Gifts in draft ($)", "Exclusions and deductions ($)", "Taxable gift ($)"],
        [
          ["Rowena (spouse)", "300,000", "(19,000)", "281,000"],
          ["Eskil (son)", "0", "0", "0"],
          ["Solveig (daughter)", "1,015,000", "(34,000)", "981,000"],
          ["Trust for Ignatius (nephew)", "400,000", "(19,000)", "381,000"],
          ["Dashiell (brother)", "0", "0", "0"],
          ["Kestevan Museum of Craft", "500,000", "(500,000)", "0"],
          ["Ondine Carrowmore (neighbor)", "31,000", "(19,000)", "12,000"],
          ["**Total**", "**2,246,000**", "**(591,000)**", "**1,655,000**"],
        ],
        { align: MONEY4 },
      ),
      p("Preparer's notes: The lake lot went to Eskil by sale, so it is left off this return. Solveig received two gifts, so two exclusions are taken: $19,000 for the LLC interest and $15,000 for the check. The check to Dashiell was for tuition, so it is excluded."),
    ),
    exhibit(
      "file",
      "Client Gift File",
      p("**Notes from Lorcan Threlkeld's records for 2026**"),
      ol(
        "February 12: $300,000 of cash to my wife, Rowena, for her own account. We are both U.S. citizens.",
        "April 6: Sold a lake lot to my son, Eskil, for $250,000 in cash. An appraiser valued the lot at $620,000 that month. I paid $240,000 for it in 2012.",
        "June 1: Transferred a 10% interest in Threlkeld Quarry LLC to my daughter, Solveig. See the appraisal.",
        "June 15: $400,000 to a new irrevocable trust for my nephew, Ignatius, age 9. The trustee adds all income to the trust until Ignatius is 35, and then pays everything to Ignatius. Until then, Ignatius may not withdraw anything.",
        "August 20: A $64,000 check to my brother, Dashiell, to repay Dashiell for the tuition that Dashiell had paid to a university for a daughter's senior year.",
        "October 9: $500,000 of cash to the Kestevan Museum of Craft, a public charity. My 2026 adjusted gross income will be about $700,000.",
        "November 3: Paid $31,000 to Harrow Vale Hospital for surgery for a neighbor, Ondine Carrowmore. The hospital billed me directly.",
        "December 20: A $15,000 check to Solveig.",
      ),
      p("Rowena made no gifts in 2026. We have not agreed to split gifts, in this year or any other."),
    ),
    exhibit(
      "appraisal",
      "Appraisal Summary",
      p("**Thessaly Valuation Group**\n**10% membership interest in Threlkeld Quarry LLC, as of June 1, 2026**"),
      table(
        ["Step", "Amount ($)"],
        [
          ["Fair market value of the whole company", "10,000,000"],
          ["10% share of that value", "1,000,000"],
          ["Combined discount for lack of control and lack of marketability, 30%", "(300,000)"],
          ["**Fair market value of the 10% interest**", "**700,000**"],
        ],
        { widths: [null, 160], align: MONEY2 },
      ),
      p("Lorcan's adjusted basis in the interest was $120,000. After the transfer, Lorcan owns the other 90% of the company and remains its manager. The discount is supported by a qualified appraisal."),
    ),
    exhibit(
      "history",
      "Prior Returns and 2026 Amounts",
      p("**Taxable gifts reported on Lorcan's earlier Forms 709**"),
      table(
        ["Year", "Taxable gifts ($)", "Gift tax paid ($)"],
        [
          ["2018", "4,200,000", "0"],
          ["2021", "5,900,000", "0"],
          ["2025", "3,500,000", "0"],
          ["**Total**", "**13,600,000**", "**0**"],
        ],
        { align: MONEY3 },
      ),
      p("**Amounts for 2026**"),
      table(
        ["Item", "Amount"],
        [
          ["Annual exclusion, per donee", "$19,000"],
          ["Basic exclusion amount", "$15,000,000"],
          ["Unified credit (the tax on the basic exclusion amount)", "$5,945,800"],
          ["Gift tax on cumulative taxable gifts over $1,000,000", "$345,800 plus 40% of the excess over $1,000,000"],
        ],
        { widths: [null, 250], align: MONEY2 },
      ),
    ),
  ],
  body: [
    p(
      "You are reviewing a staff member's draft of the 2026 gift tax return (Form 709) for Lorcan Threlkeld. The draft used the client's file but did not apply every rule correctly. Some of its amounts are right.",
    ),
    p("**Part 1.** For each donee in column A, enter in column C the correct 2026 taxable gift. If the draft is right, enter the draft's amount. If there is no taxable gift, enter 0."),
    grid("gifts", [330, 220, 260], [
      [head("Donee"), head("Draft taxable gift ($)"), head("Correct taxable gift ($)")],
      [
        cell("Rowena (spouse)"),
        cell("281,000", "right"),
        num(
          0,
          "Gifts to a spouse who is a U.S. citizen qualify for the unlimited marital deduction, which the draft left out. After the $19,000 annual exclusion, the deduction covers the other $281,000, so nothing is taxable.",
        ),
      ],
      [
        cell("Eskil (son)"),
        cell("0", "right"),
        num(
          351000,
          "A sale for less than full value is a gift of the difference. The lot was worth $620,000 and Eskil paid $250,000, so the gift is $370,000. After the $19,000 exclusion, $351,000 is taxable. What Lorcan paid for the lot does not matter here.",
        ),
      ],
      [
        cell("Solveig (daughter)"),
        cell("981,000", "right"),
        num(
          696000,
          "The interest is valued at what a buyer would pay for that 10%, which is the appraised $700,000 after discounts. The exclusion applies once for each donee in a year, not once for each gift: $700,000 + $15,000 - $19,000 = $696,000.",
        ),
      ],
      [
        cell("Trust for Ignatius (nephew)"),
        cell("381,000", "right"),
        num(
          400000,
          "Ignatius cannot use or withdraw anything until age 35, so the gift is a future interest. The annual exclusion covers only present interests. The whole $400,000 is taxable.",
        ),
      ],
      [
        cell("Dashiell (brother)"),
        cell("0", "right"),
        num(
          45000,
          "The tuition exclusion requires payment straight to the school. Lorcan paid Dashiell instead, so the check is an ordinary gift: $64,000 - $19,000 = $45,000.",
        ),
      ],
      [
        cell("Kestevan Museum of Craft"),
        cell("0", "right"),
        num(
          0,
          "The draft is right. Gifts to a public charity are deductible in full for gift tax. The percentage limits based on adjusted gross income apply to the income tax deduction, not to this one.",
        ),
      ],
      [
        cell("Ondine Carrowmore (neighbor)"),
        cell("12,000", "right"),
        num(
          0,
          "Medical care paid for directly to the provider is not a gift, whatever the amount, and the patient need not be a relative. Lorcan paid the hospital, so the $31,000 comes off the return altogether.",
        ),
      ],
    ]),
    p("**Part 2.** Use your corrected gifts to complete the computation of the 2026 gift tax. Enter whole numbers."),
    grid("tax", [550, 260], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Tax on the 2026 taxable gifts, before the unified credit"),
        num(
          596800,
          "The tax is cumulative, so it is figured on all gifts and then reduced by the tax on earlier gifts. The 2026 gifts total $1,492,000. Tax on $15,092,000 is $5,982,600, and tax on the earlier $13,600,000 is $5,385,800. The difference is $596,800, or 40% of $1,492,000.",
        ),
      ],
      [
        cell("Unified credit still available for 2026"),
        num(
          560000,
          "Credit used against earlier gifts is not available again. The tax on the earlier $13,600,000 was $5,385,800, all of it covered by the credit, so $5,945,800 - $5,385,800 = $560,000 is left. That shelters another $1,400,000 of gifts.",
        ),
      ],
      [
        cell("Gift tax due for 2026"),
        num(
          36800,
          "The remaining credit does not cover all of the tax: $596,800 - $560,000 = $36,800. As a check, cumulative gifts of $15,092,000 exceed the $15,000,000 exclusion by $92,000, and 40% × $92,000 = $36,800.",
        ),
      ],
    ]),
    p("**Part 3.** Lorcan asks about the choices still open. For the first row, enter the amount. For the others, select the best answer."),
    grid("choices", [400, 410], [
      [head("Question"), head("Answer")],
      [
        cell("If Lorcan and Rowena both elect to split their 2026 gifts, what will Lorcan's total 2026 taxable gifts be ($)?"),
        num(
          717500,
          "Splitting makes each spouse the donor of half of every gift to a third party, with an exclusion of their own. Lorcan's halves are Eskil $185,000 - $19,000 = $166,000, Solveig $357,500 - $19,000 = $338,500, the trust $200,000, and Dashiell $32,000 - $19,000 = $13,000, or $717,500 in all. The museum gift is still fully deductible.",
        ),
      ],
      [
        cell("Without splitting, what happens to the 2026 gift tax if Lorcan pays it in April 2027 and dies in 2028?"),
        pick(
          [
            "It is added to the gross estate, because the gifts were made within three years of death",
            "It is refunded to the estate, because the gifts are taxed again at death",
            "It is left out of the gross estate, because it was paid before death",
            "It is added to the gross estate only if the gifts have risen in value since 2026",
          ],
          "It is added to the gross estate, because the gifts were made within three years of death",
          "Gift tax paid on a gift made within three years of death is added back to the gross estate. This takes away the saving that comes from the gift tax being figured only on what the donee receives.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00074: property distributions and constructive dividends ---- */

const propertyDistributions: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00074",
  title: "C corporation: property distributions, a bargain sale to a shareholder and constructive dividends",
  blueprint: "II-A-2",
  skill: "Application",
  reference: `${compliance}/c-corporations`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "transfers",
      "Transactions with the Shareholder",
      p("**Bramblecote Millworks Inc.**\n**2026 transactions with Isaura Philbrook, sole shareholder**"),
      ol(
        "**March 9: storage land.** The board distributed a parcel of land to Isaura. Bramblecote had held it since 2014. Isaura assumed the $100,000 mortgage on it.",
        "**May 22: delivery vans.** The board distributed three used delivery vans to Isaura, free of debt.",
        "**August 14: lake lot.** Bramblecote sold a vacant lot it held as an investment to Isaura for $120,000 in cash. The board did not get an outside offer.",
        "**October 2: kitchen.** Bramblecote paid a contractor $28,000 to remodel the kitchen in Isaura's home. The invoice was recorded as repairs expense.",
        "**All year: storage yard.** Bramblecote paid Isaura $5,500 a month, $66,000 in all, to rent a storage yard that Isaura owns.",
      ),
      p("Bramblecote declared no cash dividends in 2026. Isaura's basis in the Bramblecote stock was $75,000 at the start of the year."),
    ),
    exhibit(
      "values",
      "Appraiser's Letter",
      p("**Ashdene Appraisal Co.**\n**To the board of Bramblecote Millworks Inc.**"),
      p("We estimate the following fair market values, each as of the date of the 2026 transaction. The adjusted tax bases come from your tax records."),
      table(
        ["Property", "Fair market value ($)", "Adjusted tax basis ($)"],
        [
          ["Storage land", "240,000", "90,000"],
          ["Three delivery vans", "35,000", "52,000"],
          ["Lake lot", "180,000", "110,000"],
        ],
        { align: MONEY3 },
      ),
      p("The fair rental value of the storage yard for 2026 is $4,000 a month."),
    ),
    exhibit(
      "income",
      "Draft Taxable Income",
      p("**Bramblecote Millworks Inc.: 2026 taxable income (staff draft)**"),
      table(
        ["Item", "Amount ($)"],
        [
          ["Operating income before the items below", "535,000"],
          ["Rent paid to Isaura for the storage yard", "(66,000)"],
          ["Repairs: kitchen", "(28,000)"],
          ["Loss on the delivery vans", "(17,000)"],
          ["Gain on the sale of the lake lot", "10,000"],
          ["**Draft taxable income**", "**434,000**"],
        ],
        { widths: [null, 160], align: MONEY2 },
      ),
      ul(
        "The draft reports nothing for the storage land.",
        "Accumulated earnings and profits (E&P) were $60,000 on January 1, 2026.",
        "The federal income tax rate is 21%. For 2026, the only difference between corrected taxable income and current E&P, before distributions, is the federal income tax on corrected taxable income.",
      ),
    ),
  ],
  body: [
    p(
      "Bramblecote Millworks Inc. is a calendar-year C corporation, and Isaura Philbrook owns all of its stock. You are reviewing the draft of Bramblecote's 2026 return and preparing the information Isaura needs for an individual return.",
    ),
    p("**Part 1.** For each transfer of property in column A, enter the amounts in columns B to D. Enter whole numbers. If an amount is zero, enter 0."),
    grid("property", [210, 190, 210, 200], [
      [
        head("Property"),
        head("Gain Bramblecote recognizes ($)"),
        head("Amount distributed to Isaura ($)"),
        head("Isaura's basis in the property ($)"),
      ],
      [
        cell("Storage land"),
        num(
          150000,
          "A corporation that distributes appreciated property recognizes gain as if it had sold the property for its value. The gain is $240,000 - $90,000 = $150,000. The mortgage does not change it, because the mortgage is less than the land's value.",
        ),
        num(
          140000,
          "A shareholder's distribution is the value of the property less any debt the shareholder takes over with it: $240,000 - $100,000 = $140,000.",
        ),
        num(
          240000,
          "The shareholder takes distributed property at its full fair market value, $240,000. The mortgage reduces the amount distributed but not the basis, because Isaura will pay it.",
        ),
      ],
      [
        cell("Delivery vans"),
        num(
          0,
          "A corporation recognizes no loss when it distributes property worth less than its basis, unless it is liquidating. The $17,000 decline ($52,000 - $35,000) is never deducted, so the draft is wrong to take it.",
        ),
        num(
          35000,
          "The distribution is measured by what the shareholder receives, the vans' $35,000 value. No debt came with them. Bramblecote's $52,000 basis does not matter to Isaura.",
        ),
        num(
          35000,
          "Isaura's basis is the vans' fair market value, $35,000. It does not carry over from the corporation, so the $17,000 loss does not pass to Isaura either.",
        ),
      ],
      [
        cell("Lake lot"),
        num(
          70000,
          "The bargain part of the sale is a distribution of property, so Bramblecote recognizes the lot's whole gain, $180,000 - $110,000 = $70,000. The draft counted only the $10,000 of gain on the cash received.",
        ),
        num(
          60000,
          "A sale to a shareholder below value is a constructive dividend for the difference: $180,000 - $120,000 = $60,000. The $120,000 that Isaura paid is not part of the distribution.",
        ),
        num(
          180000,
          "Isaura paid $120,000 and is taxed on the other $60,000 as a distribution, so basis is the full value of $180,000. Using only the price paid would tax the same $60,000 again on a later sale.",
        ),
      ],
    ]),
    p("**Part 2.** Enter the amount for each item in column A. Enter whole numbers."),
    grid("totals", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Bramblecote's corrected 2026 taxable income"),
        num(
          707000,
          "Start with operating income and count each item as the tax law does. The deductible rent is the fair $48,000, the kitchen and the van loss are not deductible, and both property gains are taxed in full: $535,000 - $48,000 + $70,000 + $150,000 = $707,000.",
        ),
      ],
      [
        cell("Total dividend income Isaura reports from Bramblecote for 2026"),
        num(
          281000,
          "Add the constructive dividends to the property distributions: land $140,000, vans $35,000, lot $60,000, kitchen $28,000, and excess rent $66,000 - $48,000 = $18,000. The total is $281,000. Current E&P is far more than that, so all of it is a dividend and none reduces stock basis.",
        ),
      ],
      [
        cell("Bramblecote's accumulated E&P on January 1, 2027"),
        num(
          320530,
          "Current E&P is $707,000 less tax of $148,470, or $558,530. Distributions reduce E&P by their amounts, but the vans reduce it by their higher $52,000 basis: $140,000 + $52,000 + $60,000 + $28,000 + $18,000 = $298,000. So $60,000 + $558,530 - $298,000 = $320,530.",
        ),
      ],
    ]),
    p("**Part 3.** For each question in column A, select the best answer in column B."),
    grid("questions", [330, 480], [
      [head("Question"), head("Answer")],
      [
        cell("What should Bramblecote have done with the vans to get value to Isaura and still deduct the $17,000 loss?"),
        pick(
          [
            "Sold the vans to Isaura for $35,000 in cash",
            "Sold the vans to an unrelated buyer and distributed the cash",
            "Contributed the vans to a new subsidiary and distributed its stock",
            "Distributed the vans subject to a new loan of $52,000",
          ],
          "Sold the vans to an unrelated buyer and distributed the cash",
          "A sale to an outsider lets the corporation recognize the loss, and Isaura still receives the value as a cash dividend. Selling to Isaura would not work, because a loss on a sale to a shareholder who owns more than 50% is disallowed.",
        ),
      ],
      [
        cell("If the mortgage on the storage land had been $260,000 instead of $100,000, what gain would Bramblecote have recognized on it?"),
        pick(
          ["$0", "$20,000", "$150,000", "$170,000", "$260,000"],
          "$170,000",
          "Distributed property is treated as worth no less than the debt on it. With a $260,000 mortgage on land worth $240,000, the gain is $260,000 - $90,000 = $170,000.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00075: current distributions from a partnership ------------- */

const landReport = picker([
  "$20,000 of long-term capital gain",
  "$29,000 of long-term capital gain",
  "$29,000 of short-term capital gain",
  "$25,000 of long-term capital gain",
]);

const currentDistributions: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00075",
  title: "Partnership: current distributions of cash and several properties, and a debt paid off the same day",
  blueprint: "II-C-3",
  skill: "Application",
  reference: `${compliance}/partnerships`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "minutes",
      "Members' Resolution",
      p("**Ravensholt Orchards LLC**\n**Resolution of the members, December 31, 2026**"),
      p("The members approved these transactions, all completed today:"),
      ol(
        "Ravensholt repaid the whole $24,000 balance of its equipment loan with cash on hand.",
        "Orsolya received $63,000 in cash.",
        "Oswin received $10,000 in cash, the bottled cider, Parcel A, and Parcel B.",
        "Wendeline received the delivery truck.",
      ),
      p("Every member stays in the company with the same percentage interest as before. The values were agreed after an appraisal, and the members' capital accounts were adjusted for them."),
    ),
    exhibit(
      "property",
      "Property Distributed",
      p("**Ravensholt Orchards LLC**\n**Property distributed to members on December 31, 2026**"),
      table(
        ["Property", "Acquired", "Adjusted basis ($)", "Fair market value ($)"],
        [
          ["Bottled cider, held for sale to customers", "2026", "14,000", "20,000"],
          ["Parcel A, held for investment", "2019", "36,000", "30,000"],
          ["Parcel B, held for investment", "2012", "20,000", "45,000"],
          ["Delivery truck, used in the business", "2024", "22,000", "31,000"],
        ],
        { align: ["left", "left", "right", "right"] },
      ),
      p("Ravensholt bought all of this property. None of it was contributed by a member. A section 754 election has been in effect since 2023."),
    ),
    exhibit(
      "members",
      "Member Basis Records",
      p("**Ravensholt Orchards LLC, taxed as a partnership**\n**Outside basis of each member's interest**"),
      table(
        ["Item", "Orsolya ($)", "Oswin ($)", "Wendeline ($)"],
        [
          ["Share of profits, losses, and debt", "25%", "25%", "50%"],
          ["Basis on January 1, 2026", "42,000", "51,000", "112,000"],
          ["Capital account at fair value, January 1, 2026", "95,000", "104,000", "215,000"],
          ["Share of 2026 ordinary income", "18,000", "18,000", "36,000"],
          ["Share of 2026 tax-exempt interest", "1,000", "1,000", "2,000"],
        ],
        { align: MONEY4 },
      ),
      p("Basis on January 1 includes each member's share of Ravensholt's debt. That debt did not change during 2026 until the loan was repaid on December 31. A $60,000 orchard mortgage remains, and the members share it as before."),
    ),
  ],
  body: [
    p(
      "Ravensholt Orchards LLC has three members, Orsolya, Oswin, and Wendeline, who are not related. You are working out how its year-end distributions affect the members and the company. Assume that the special rule for uneven distributions of receivables and inventory (section 751(b)) does not apply.",
    ),
    p("**Part 1.** For each member, enter the amounts for 2026. Enter whole numbers. If an amount is zero, enter 0."),
    grid("members", [345, 155, 155, 155], [
      [head("Item"), head("Orsolya ($)"), head("Oswin ($)"), head("Wendeline ($)")],
      [
        cell("Gain recognized on the distributions"),
        num(
          8000,
          "A partner has gain only when cash exceeds outside basis. Orsolya's basis before the distribution is $42,000 + $18,000 + $1,000 = $61,000. The $6,000 drop in Orsolya's share of debt counts as cash, so cash is $63,000 + $6,000 = $69,000, which is $8,000 more.",
        ),
        num(
          0,
          "Oswin's cash is $10,000 plus the $6,000 drop in the share of debt, or $16,000. That is less than Oswin's basis of $51,000 + $18,000 + $1,000 = $70,000, so there is no gain. Receiving property never causes gain here, however valuable it is.",
        ),
        num(
          0,
          "Wendeline's only cash is the $12,000 drop in the share of the loan, far less than Wendeline's basis of $150,000. The truck is property, not cash, so it causes no gain.",
        ),
      ],
      [
        cell("Outside basis right after the distributions"),
        num(
          0,
          "Cash used up all $61,000 of Orsolya's basis. Outside basis never goes below zero, and the $8,000 of cash above it was taxed as gain instead.",
        ),
        num(
          0,
          "Oswin's basis of $70,000 fell by the $16,000 of cash to $54,000. Ravensholt's basis in the three properties, $70,000, is more than that, so the properties took all of it.",
        ),
        num(
          116000,
          "Wendeline's basis before the distribution is $112,000 + $36,000 + $2,000 = $150,000. It falls by the $12,000 drop in debt and by the $22,000 basis the truck takes: $150,000 - $12,000 - $22,000 = $116,000.",
        ),
      ],
    ]),
    p("**Part 2.** Enter the basis that each member takes in the property received."),
    grid("basis", [560, 250], [
      [head("Property"), head("Member's basis ($)")],
      [
        cell("Bottled cider, to Oswin"),
        num(
          14000,
          "Inventory and receivables take their basis first, at the partnership's own figure. Oswin has $54,000 left after the cash, enough to cover Ravensholt's $14,000 basis in the cider.",
        ),
      ],
      [
        cell("Parcel A, to Oswin"),
        num(
          24000,
          "After the cider, $40,000 is left for two parcels with bases of $56,000, a $16,000 decrease. The first $6,000 goes to Parcel A, the only one worth less than its basis, bringing it to $30,000. The other $10,000 is split 30:20, so Parcel A loses $6,000 more and ends at $24,000.",
        ),
      ],
      [
        cell("Parcel B, to Oswin"),
        num(
          16000,
          "Parcel B is worth more than its basis, so it takes none of the first $6,000 of the decrease. It takes 20/50 of the remaining $10,000, or $4,000, and ends at $20,000 - $4,000 = $16,000. The two parcels together use Oswin's last $40,000.",
        ),
      ],
      [
        cell("Delivery truck, to Wendeline"),
        num(
          22000,
          "The partner takes the lesser of the partnership's basis or the outside basis left after cash. Ravensholt's $22,000 is less than Wendeline's $138,000, so it carries over. The $31,000 value plays no part.",
        ),
      ],
    ]),
    p("**Part 3.** For the first row, enter a whole number. For the others, select the best answer."),
    grid("after", [420, 390], [
      [head("Question"), head("Answer")],
      [
        cell("By how much does Ravensholt increase the basis of its remaining property because of these distributions ($)?"),
        num(
          24000,
          "With a section 754 election in effect, remaining property goes up by the gain a member recognizes and by any basis lost when property passes to a member. That is Orsolya's $8,000 of gain plus Oswin's $56,000 - $40,000 = $16,000. The cider and the truck kept their basis, so they add nothing.",
        ),
      ],
      [
        cell("Oswin sells Parcel B in March 2027 for $45,000, having held it for investment. What does Oswin report?"),
        landReport(
          "$29,000 of long-term capital gain",
          "Oswin's basis is $16,000, so the gain is $45,000 - $16,000 = $29,000. Oswin's holding period includes the time Ravensholt held the land, since 2012, so the gain is long-term only three months after the distribution.",
        ),
      ],
      [
        cell("Oswin keeps the cider as an investment and sells it to a collector in 2029 for $21,000. What does Oswin report?"),
        pick(
          [
            "$7,000 of ordinary income",
            "$7,000 of long-term capital gain",
            "$1,000 of long-term capital gain",
            "$6,000 of ordinary income and $1,000 of long-term capital gain",
          ],
          "$7,000 of ordinary income",
          "Inventory received from a partnership keeps its ordinary character for five years after the distribution, however the partner holds it. A sale in 2029 is inside that period, so the whole $21,000 - $14,000 = $7,000 is ordinary income.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00076: a complex trust with two tiers ----------------------- */

const twoTierTrust: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00076",
  title: "Complex trust: two tiers of beneficiaries and distributions made after year end",
  blueprint: "II-D-2",
  skill: "Application",
  reference: `${compliance}/trusts`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "instrument",
      "Trust Instrument Excerpts",
      p("**Nettleby Family Trust**\n**Agreement dated April 18, 2014 (excerpts)**"),
      ul(
        "Section 3.1. In each calendar year the Trustee shall pay $40,000 of the trust's income to Marisela Nettleby and $20,000 of the trust's income to Jocasta Nettleby.",
        "Section 3.2. The Trustee may also pay to Jocasta Nettleby or Emeric Nettleby as much of the remaining income, or of the corpus, as the Trustee thinks best.",
        "Section 5.4. Capital gains are allocated to corpus. The Trustee's fee is charged to corpus.",
      ),
    ),
    exhibit(
      "receipts",
      "2026 Receipts and Expenses",
      p("**Nettleby Family Trust**\n**Year ended December 31, 2026**"),
      table(
        ["Item", "Amount ($)"],
        [
          ["Taxable interest", "53,000"],
          ["Qualified dividends", "27,000"],
          ["Tax-exempt municipal bond interest", "20,000"],
          ["Long-term capital gain on the sale of stock", "35,000"],
          ["Trustee's fee", "(10,000)"],
        ],
        { widths: [null, 160], align: MONEY2 },
      ),
      p("For tax purposes, the trustee's fee is allocated among the three kinds of income (not the capital gain) in proportion to their amounts. The part of the fee that is deductible is then taken against the taxable interest. The trust made no gifts to charity."),
    ),
    exhibit(
      "payments",
      "Payment Log",
      p("**Eddering Trust Company, Trustee**\n**Payments to beneficiaries, January 1, 2026, to March 31, 2027**"),
      table(
        ["Date paid", "Beneficiary", "Amount ($)", "Trustee's note"],
        [
          ["Quarterly, 2026", "Marisela", "40,000", "Section 3.1"],
          ["Quarterly, 2026", "Jocasta", "20,000", "Section 3.1"],
          ["Sept. 15, 2026", "Jocasta", "16,000", "Section 3.2, for a new roof"],
          ["Dec. 20, 2026", "Emeric", "14,000", "Section 3.2, for tuition"],
          ["Feb. 24, 2027", "Emeric", "10,000", "Section 3.2, for tuition"],
          ["Mar. 10, 2027", "Jocasta", "12,000", "Section 3.2, for medical bills"],
        ],
        { align: ["left", "left", "right", "left"] },
      ),
      p("The Trustee will elect, on the trust's timely 2026 Form 1041, to treat payments made after year end as made on December 31, 2026, to the extent the law allows. Payments under Section 3.1 for 2027 are not shown."),
    ),
  ],
  body: [
    p(
      "The Nettleby Family Trust is a calendar-year complex trust. You are preparing its 2026 Form 1041 and the Schedules K-1 for its three beneficiaries.",
    ),
    p("**Part 1.** Enter the amount for each item in column A. Enter whole numbers."),
    grid("trust", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Distributable net income (DNI)"),
        num(
          90000,
          "DNI counts all of the income in the beneficiaries' reach, tax-exempt interest included, less the trustee's fee, even though the fee is charged to corpus: $53,000 + $27,000 + $20,000 - $10,000 = $90,000. The $35,000 gain is allocated to corpus and is not paid out, so it stays out.",
        ),
      ],
      [
        cell("Total second-tier distributions treated as made in 2026"),
        num(
          40000,
          "The second tier is every payment the trustee was free to make or not. Payments in the first 65 days of 2027, through March 6, can count for 2026, so February 24 qualifies and March 10 does not: $16,000 + $14,000 + $10,000 = $40,000.",
        ),
      ],
      [
        cell("Income distribution deduction"),
        num(
          72000,
          "The deduction is the lesser of the $100,000 distributed or DNI of $90,000, less the tax-exempt income in DNI. Tax-exempt interest is 20% of the income, so it bears $2,000 of the fee and leaves $18,000: $90,000 - $18,000 = $72,000.",
        ),
      ],
    ]),
    p("**Part 2.** For each beneficiary, enter the amounts from the trust for 2026. Taxable income means all of the trust's income that the beneficiary must include in gross income. If an amount is zero, enter 0."),
    grid("beneficiaries", [180, 210, 210, 210], [
      [head("Beneficiary"), head("Taxable income ($)"), head("Qualified dividends included in column B ($)"), head("Payments above DNI, free of tax ($)")],
      [
        cell("Marisela"),
        num(
          32000,
          "Marisela's $40,000 is a required payment, so it is first tier and carries out $40,000 of DNI. Each dollar of DNI is 50% taxable interest, 30% dividends, and 20% tax-exempt interest, so 80% is taxable: 80% × $40,000 = $32,000.",
        ),
        num(
          12000,
          "Income keeps its character in the beneficiary's hands. Dividends are $27,000 ÷ $90,000 = 30% of DNI, and 30% × $40,000 = $12,000. The dividends bear none of the deductible fee, which the trustee takes against the interest.",
        ),
        num(
          0,
          "First-tier payments of $60,000 are less than the $90,000 of DNI, so DNI covers all of Marisela's $40,000. Nothing Marisela received is above DNI.",
        ),
      ],
      [
        cell("Jocasta"),
        num(
          25600,
          "Jocasta is in both tiers. The required $20,000 carries out $20,000 of DNI. The $30,000 of DNI left covers three-fourths of the $40,000 second tier, so the $16,000 payment carries out $12,000. In all, 80% × $32,000 = $25,600 is taxable.",
        ),
        num(
          9600,
          "Jocasta's DNI is $20,000 from the first tier and $12,000 from the second. Dividends are 30% of DNI in each tier: 30% × $32,000 = $9,600.",
        ),
        num(
          4000,
          "DNI covers only three-fourths of the second tier. The rest of Jocasta's discretionary payment, $16,000 - $12,000 = $4,000, carries out no income and is not taxed. The March 10 payment belongs to 2027.",
        ),
      ],
      [
        cell("Emeric"),
        num(
          14400,
          "Emeric's second-tier payments for 2026 are $14,000 + $10,000 = $24,000, and DNI covers three-fourths of each second-tier dollar. They carry out $18,000 of DNI, of which 80%, or $14,400, is taxable.",
        ),
        num(
          5400,
          "Emeric's $18,000 of DNI has the same mix as the other beneficiaries' shares. Dividends are 30% of it: 30% × $18,000 = $5,400.",
        ),
        num(
          6000,
          "Emeric received $24,000 for 2026, and only $18,000 of DNI goes with it. The rest, $6,000, carries out no income and is not taxed.",
        ),
      ],
    ]),
    p("**Part 3.** For each question in column A, select the best answer in column B."),
    grid("questions", [330, 480], [
      [head("Question"), head("Answer")],
      [
        cell("What would change for 2026 if the Trustee did not make the election?"),
        pick(
          [
            "The trust's taxable income would rise by $8,000, and Emeric's would fall by $8,000",
            "The trust's taxable income would stay the same, and Jocasta would be taxed on more",
            "The trust's taxable income would stay the same, and Marisela would be taxed on more",
            "Nothing, because Emeric was paid after the year ended either way",
          ],
          "The trust's taxable income would stay the same, and Jocasta would be taxed on more",
          "Without the February payment, the second tier is $30,000, which still uses all $30,000 of the DNI left for it, so the trust's deduction does not change. But Jocasta's $16,000 no longer shares that DNI with the $10,000 payment, so all of it is DNI instead of $12,000.",
        ),
      ],
      [
        cell("Suppose the trust had paid Marisela's last $10,000 for 2026 in April 2027. How much DNI would Marisela's first-tier share carry out for 2026?"),
        pick(
          [
            "$30,000, because only amounts paid during 2026 count",
            "$30,000, because April is past the 65th day of 2027",
            "$40,000, because the income had to be paid for 2026",
            "$40,000, but only if the Trustee includes the $10,000 in the election",
          ],
          "$40,000, because the income had to be paid for 2026",
          "Income that the instrument requires the trustee to distribute currently is taxed to the beneficiary for that year, whether or not it has been paid. The 65-day election matters only for payments that count when they are made.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00077: getting cash out of a C corporation ------------------ */

const cashOut: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00077",
  title: "C corporation planning: five ways to pay cash to a shareholder and the combined tax on each",
  blueprint: "III-B",
  skill: "Analysis",
  reference: `${planning}/tax-planning-for-c-corporations`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "plans",
      "Five Proposals",
      p("**Ferreby Kilnworks Inc.**\n**Ways to pay Ludmila Ferreby $150,000 in 2026, for discussion on December 12, 2025**"),
      table(
        ["Plan", "Terms"],
        [
          ["A. Bonus", "A cash bonus of $150,000 for 2026, on top of Ludmila's regular 2026 salary of $260,000."],
          ["B. Dividend", "A cash dividend of $250 a share on all 1,000 shares."],
          ["C. Rent", "$150,000 of rent for 2026 for the clay warehouse that Ludmila owns and Ferreby will use all year."],
          ["D. Redemption", "Ferreby buys back 150 of Ludmila's shares for $1,000 each, their fair market value."],
          ["E. Loan", "Ferreby lends Ludmila $150,000 on January 1, 2026, payable on demand. Ludmila pays 1% interest each December 31 and will spend the money on a sailboat."],
        ],
        { widths: [150, null] },
      ),
      p("Ferreby will carry out only one of the plans."),
    ),
    exhibit(
      "study",
      "Pay and Rent Study",
      p("**Dunmoor Valuation Partners**\n**Report to Ferreby Kilnworks Inc., November 2025**"),
      ul(
        "Pay for presidents with similar duties, at companies of similar size in the same industry, supports total 2026 compensation for Ludmila Ferreby of up to $360,000.",
        "The fair rental value of the clay warehouse is $5,000 a month. The tenant pays the utilities.",
        "The value of Ferreby's common stock is $1,000 a share.",
      ),
    ),
    exhibit(
      "facts",
      "Company and Tax Facts",
      p("**Ferreby Kilnworks Inc., a calendar-year C corporation**"),
      table(
        ["Shareholder", "Shares", "Basis per share", "Held since"],
        [
          ["Ludmila Ferreby, president", "600", "$200", "2009"],
          ["Bertil Ferreby, Ludmila's brother", "400", "$350", "2017"],
        ],
        { align: ["left", "right", "right", "right"] },
      ),
      p("All shares are voting common stock. Ludmila has no spouse, children, or living parents. Ferreby has $2,400,000 of accumulated E&P and expects a profitable 2026."),
      table(
        ["2026 rates and assumptions", "Rate"],
        [
          ["Ferreby's federal income tax rate", "21%"],
          ["Ludmila's rate on wages and on rent from Ferreby", "35%"],
          ["Ludmila's rate on qualified dividends and long-term capital gain, with the net investment income tax", "23.8%"],
          ["Applicable federal rate for demand loans, all of 2026", "4%"],
        ],
        { widths: [null, 110], align: MONEY2 },
      ),
      p("Ignore payroll taxes, state taxes, and the qualified business income deduction. Ludmila has no other deduction that these plans would affect. Treat the loan as made to Ludmila as a shareholder."),
    ),
  ],
  body: [
    p(
      "Ferreby Kilnworks Inc. has cash to spare, and Ludmila Ferreby would like $150,000 of it. You are advising Ferreby and Ludmila on what each plan would cost in federal income tax for 2026, compared with doing nothing.",
    ),
    p("**Part 1.** For each plan, enter the change in Ferreby's 2026 tax in column B and the added 2026 tax for Ludmila in column C."),
    ul(
      "Enter whole numbers. If an amount is zero, enter 0.",
      "Enter a decrease in Ferreby's tax as a negative number, using a leading minus sign.",
    ),
    grid("plans", [290, 260, 260], [
      [head("Plan"), head("Change in Ferreby's tax ($)"), head("Ludmila's added tax ($)")],
      [
        cell("A. Bonus"),
        num(
          -21000,
          "Pay is deductible only while the total is reasonable. The study supports $360,000, and salary already uses $260,000, so only $100,000 of the bonus is deductible. That saves Ferreby 21% × $100,000 = $21,000.",
        ),
        num(
          46900,
          "The reasonable $100,000 is wages, and the other $50,000 is a constructive dividend, since Ferreby has ample E&P. The tax is 35% × $100,000 = $35,000, plus 23.8% × $50,000 = $11,900, or $46,900.",
        ),
      ],
      [
        cell("B. Dividend"),
        num(
          0,
          "Dividends are paid from earnings that have already been taxed, and a corporation cannot deduct them. Ferreby's tax does not change, even though it pays out $250,000 in all, including $100,000 to Bertil.",
        ),
        num(
          35700,
          "Ludmila receives $250 × 600 = $150,000. It is all a qualified dividend, because Ferreby's E&P is far larger than the total paid: 23.8% × $150,000 = $35,700.",
        ),
      ],
      [
        cell("C. Rent"),
        num(
          -12600,
          "Rent is deductible up to the fair amount. That is $5,000 × 12 = $60,000, so Ferreby saves 21% × $60,000 = $12,600. The other $90,000 is a constructive dividend and is not deductible.",
        ),
        num(
          42420,
          "Ludmila has $60,000 of rent at 35%, or $21,000. The $90,000 above the fair rent is a constructive dividend at 23.8%, or $21,420. Together that is $42,420.",
        ),
      ],
      [
        cell("D. Redemption"),
        num(
          0,
          "Ferreby pays cash for its own stock. It deducts nothing, and paying out cash does not produce a gain. Its tax does not change.",
        ),
        num(
          35700,
          "After the redemption, Ludmila owns 450 of 850 shares, or 52.9%. That is still control, so no exchange test is met and the whole $150,000 is a dividend: 23.8% × $150,000 = $35,700. The $200 basis of each share gives no reduction.",
        ),
      ],
      [
        cell("E. Loan"),
        num(
          1260,
          "The loan charges 3% less than the applicable federal rate. Ferreby reports the $1,500 of interest Ludmila pays and $4,500 of forgone interest (3% × $150,000) that is treated as paid: 21% × $6,000 = $1,260.",
        ),
        num(
          1071,
          "The $150,000 itself is not income, because Ludmila must pay it back. The $4,500 of forgone interest is treated as a dividend to Ludmila: 23.8% × $4,500 = $1,071. Interest on a personal loan is not deductible.",
        ),
      ],
    ]),
    p("**Part 2.** A staff member drafted the memo below from the same facts. " + REVISE),
    review(
      "memo",
      rfields(
        ["To:", "Ludmila Ferreby"],
        ["From:", "Tancred & Pickerel CPAs"],
        ["Date:", "December 19, 2025"],
        ["Subject:", "Paying you $150,000 in 2026 (DRAFT)"],
      ),
      rp(
        "**The cheapest plan.** We looked at your tax and Ferreby's tax together, since you own most of the company. ",
        segment(
          "cheapest",
          "Apart from the loan, which must be repaid, the dividend costs the least, because your own tax on it is $35,700.",
          [
            "Apart from the loan, which must be repaid, the rent costs the least, at $29,820 for you and Ferreby together.",
            "Apart from the loan, which must be repaid, the bonus costs the least, at $25,900 for you and Ferreby together.",
            "Apart from the loan, which must be repaid, the redemption costs the least, because it returns your $30,000 basis first.",
          ],
          "Apart from the loan, which must be repaid, the bonus costs the least, at $25,900 for you and Ferreby together.",
          "Compare the two taxes together. The bonus costs $46,900 - $21,000 = $25,900, and the rent costs $42,420 - $12,600 = $29,820. The dividend and the redemption cost $35,700 each. A deduction at 21% is worth more than the higher rate Ludmila pays on wages.",
        ),
      ),
      rp(
        "**A larger redemption.** As planned, the redemption would be taxed as a dividend. ",
        segment(
          "shares",
          "To be sure of capital gain treatment, Ferreby would have to buy at least 201 of your shares, which would bring you below 50%.",
          [
            "To be sure of capital gain treatment, Ferreby would have to buy at least 121 of your shares, which would leave you less than 80% of what you own now.",
            "To be sure of capital gain treatment, Ferreby would have to buy at least 231 of your shares, which would bring you below 48%.",
            "To be sure of capital gain treatment, Ferreby would have to buy all 600 of your shares, because Bertil is your brother.",
          ],
          "To be sure of capital gain treatment, Ferreby would have to buy at least 231 of your shares, which would bring you below 48%.",
          "A substantially disproportionate redemption must leave less than 50% and less than 80% of the old percentage: 80% × 60% = 48%. The total shrinks too, so count both. Buying 230 leaves 370 of 770, or 48.05%. Buying 231 leaves 369 of 769, or 47.98%.",
        ),
        " ",
        segment(
          "brother",
          "Bertil's shares are not counted as yours in that test.",
          [
            "Bertil's shares are counted as yours in that test, because brothers and sisters are family.",
            "Bertil's shares are counted as yours in that test unless you file an agreement to waive the family rules.",
          ],
          "original",
          "The constructive ownership rules for redemptions reach a spouse, children, grandchildren, and parents. They leave out brothers and sisters. The passage is right as written, and no waiver is needed.",
        ),
      ),
      rp(
        "**The loan.** Ferreby should have a signed note, collect the interest each year, and expect to be repaid. ",
        segment(
          "forgive",
          "Ferreby could then forgive the loan in 2027, which would give you the $150,000 with no tax.",
          [
            "Ferreby could then forgive the loan in 2027 and deduct the $150,000 as a bad debt.",
            "Ferreby could then forgive the loan in 2027, and you would have a $150,000 long-term capital gain.",
          ],
          "delete",
          "If Ferreby forgives a shareholder's debt, the shareholder has a $150,000 dividend and Ferreby has no deduction. A plan to forgive it also suggests that it was never a real loan. Every version of the sentence is wrong, so it should be removed.",
        ),
      ),
      rp("Please call us before the board meets to choose a plan."),
    ),
  ],
};

/* ---- TBS-TCP-00078: a partner's exit ------------------------------------- */

const partnerExit: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00078",
  title: "Partnership planning: reviewing a letter that compares a sale to the other partners with a buyout by the firm",
  blueprint: "III-D",
  skill: "Analysis",
  reference: `${planning}/tax-planning-for-partnerships`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "balance",
      "Projected Balance Sheet",
      p("**Cobblewick Land Surveyors, a general partnership (cash method)**\n**Tax basis and fair market value projected for December 31, 2026, before Zadie Frayne leaves**"),
      table(
        ["Item", "Tax basis ($)", "Fair market value ($)"],
        [
          ["Cash", "150,000", "150,000"],
          ["Accounts receivable from clients", "0", "180,000"],
          ["Survey equipment", "90,000", "90,000"],
          ["Land held for investment since 2015", "120,000", "240,000"],
          ["Goodwill, created by the firm", "0", "270,000"],
          ["**Total assets**", "**360,000**", "**930,000**"],
          ["Bank note payable", "(90,000)", "(90,000)"],
          ["**Net assets**", "**270,000**", "**840,000**"],
        ],
        { align: MONEY3 },
      ),
      p("The firm has never made a section 754 election. The equipment has no depreciation recapture, because it is worth no more than its basis."),
    ),
    exhibit(
      "proposals",
      "Two Proposals",
      p("**Zadie Frayne's exit on December 31, 2026**"),
      table(
        ["Term", "Proposal 1: sale", "Proposal 2: buyout by the firm"],
        [
          ["Who pays", "Ansgar Cobblewick and Mirela Dorn, $140,000 each", "The partnership, from a new bank loan"],
          ["Cash to Zadie", "$280,000 on December 31, 2026", "$280,000 on December 31, 2026"],
          ["What it pays for", "Zadie's whole one-third interest, half to each buyer", "Zadie's one-third share of the value of each asset, less one-third of the note"],
          ["Bank note", "Zadie is released from all liability", "Zadie is released from all liability"],
          ["Afterward", "Ansgar and Mirela are equal partners", "Ansgar and Mirela are equal partners"],
        ],
      ),
    ),
    exhibit(
      "facts",
      "Partnership Agreement and Facts",
      p("**Partnership agreement, Article 9**"),
      p("\"A retiring partner shall be paid the fair market value of the partner's share of the partnership's assets, less the partner's share of its liabilities.\" The agreement does not mention goodwill anywhere. The partners may amend it at any time if all of them agree."),
      p("**Other facts**"),
      ul(
        "Zadie, Ansgar, and Mirela are general partners. Each has a one-third interest in profits, losses, and capital, and in the note. They are not related.",
        "The firm earns its fees from the work of its partners and staff. Capital is not a material income-producing factor.",
        "Zadie joined the firm in 2011. The basis of Zadie's interest is projected to be $120,000 on December 31, 2026, with Zadie's share of the note included.",
        "All three partners pay 35% on ordinary income. Zadie pays 20% on long-term capital gain.",
        "Ignore the net investment income tax, self-employment tax, and state taxes.",
      ),
    ),
  ],
  body: [
    p(
      "Zadie Frayne will leave Cobblewick Land Surveyors at the end of 2026. The three partners have agreed on the amount but not on the form. You are reviewing a letter to Zadie that a staff member drafted. Some passages are right and others are not.",
    ),
    p("Using the exhibits, revise the letter. " + REVISE),
    review(
      "letter",
      rfields(
        ["To:", "Zadie Frayne"],
        ["From:", "Hesper Ridge CPAs"],
        ["Date:", "November 16, 2026"],
        ["Subject:", "Leaving the partnership (DRAFT)"],
      ),
      rp("You asked how each proposal would be taxed. The cash is the same in both, but the tax is not."),
      rp(
        "**Proposal 1, the sale.** ",
        segment(
          "realized",
          "Your amount realized would be $280,000, the cash that you receive.",
          [
            "Your amount realized would be $250,000, the cash less your share of the note.",
            "Your amount realized would be $310,000, the cash plus your share of the note.",
            "Your amount realized would be $370,000, the cash plus the whole bank note.",
          ],
          "Your amount realized would be $310,000, the cash plus your share of the note.",
          "A selling partner's amount realized includes the debt the partner is freed from. Zadie's share of the note is $90,000 ÷ 3 = $30,000, so the amount realized is $280,000 + $30,000 = $310,000. That share is in Zadie's basis too, so leaving it out would understate the gain.",
        ),
        " ",
        segment(
          "sale-gain",
          "Your gain would be $190,000.",
          ["Your gain would be $160,000.", "Your gain would be $130,000.", "Your gain would be $220,000."],
          "original",
          "Gain is the amount realized less the basis of the interest: $310,000 - $120,000 = $190,000. The $160,000 figure leaves out the note, and $130,000 subtracts it.",
        ),
        " ",
        segment(
          "sale-character",
          "All of the gain would be long-term capital gain, because you have been a partner since 2011.",
          [
            "Of the gain, $60,000 would be ordinary income, for your share of the receivables, and the rest long-term capital gain.",
            "Of the gain, $150,000 would be ordinary income, for the receivables and the goodwill, and the rest long-term capital gain.",
            "Of the gain, $40,000 would be ordinary income, for your share of the land's appreciation, and the rest long-term capital gain.",
          ],
          "Of the gain, $60,000 would be ordinary income, for your share of the receivables, and the rest long-term capital gain.",
          "A partner cannot turn ordinary income into capital gain by selling the interest. The receivables have not been taxed yet, because the firm uses the cash method. Zadie's third of them is $180,000 ÷ 3 = $60,000 of ordinary income, which leaves $130,000 of long-term capital gain.",
        ),
      ),
      rp(
        "**Proposal 2, the buyout.** ",
        segment(
          "ordinary",
          "If the firm buys you out, $150,000 would be ordinary income to you: $60,000 for the receivables and $90,000 for the goodwill.",
          [
            "If the firm buys you out, $60,000 would be ordinary income to you, for the receivables. The payment for goodwill would be for partnership property.",
            "If the firm buys you out, $90,000 would be ordinary income to you, for the goodwill. The payment for receivables would be for partnership property.",
            "If the firm buys you out, none of the payment would be ordinary income to you, because a liquidating distribution is taxed only as capital gain.",
          ],
          "original",
          "In a firm where capital is not a material income-producing factor, a general partner's payments for receivables are ordinary income. So are payments for goodwill when the agreement does not provide for them, and Article 9 is silent. That is $60,000 + $270,000 ÷ 3 = $150,000.",
        ),
        " ",
        segment(
          "distribution",
          "The rest would be a distribution to you, and it would produce a long-term capital gain of $130,000.",
          [
            "The rest would be a distribution to you, and it would produce a long-term capital gain of $10,000.",
            "The rest would be a distribution to you, and it would produce a long-term capital gain of $40,000.",
            "The rest would be a distribution to you, and it would produce a long-term capital gain of $160,000.",
          ],
          "The rest would be a distribution to you, and it would produce a long-term capital gain of $40,000.",
          "The distribution is the other $130,000 of cash plus the $30,000 of debt Zadie is freed from, or $160,000. Cash above basis is gain: $160,000 - $120,000 = $40,000, Zadie's share of the land's appreciation. Leaving out the note gives $10,000.",
        ),
        " ",
        segment(
          "others",
          "Ansgar and Mirela would each report $75,000 less ordinary income because of the buyout.",
          [
            "Ansgar and Mirela would each report $140,000 less ordinary income because of the buyout.",
            "Ansgar and Mirela would each report $30,000 less ordinary income because of the buyout.",
            "Ansgar and Mirela would each report the same ordinary income with or without the buyout.",
          ],
          "original",
          "The payments that are ordinary income to Zadie reduce the income of the partners who stay. Half of $150,000 is $75,000 each. Payments for Zadie's share of partnership property are a distribution, and they reduce no one's income.",
        ),
      ),
      rp(
        "**Which is better for you.** ",
        segment(
          "compare",
          "The two proposals would cost you the same federal income tax, because your income is $190,000 either way.",
          [
            "The sale would cost you $13,500 more federal income tax than the buyout.",
            "The buyout would cost you $13,500 more federal income tax than the sale.",
            "The buyout would cost you $22,500 more federal income tax than the sale.",
          ],
          "The buyout would cost you $13,500 more federal income tax than the sale.",
          "The total income is the same, but more of it is ordinary in the buyout. The sale costs $60,000 × 35% + $130,000 × 20% = $47,000. The buyout costs $150,000 × 35% + $40,000 × 20% = $60,500. The $90,000 for goodwill is taxed at 15 points more.",
        ),
        " ",
        segment(
          "amend",
          "Amending Article 9 before the buyout to provide for a payment for goodwill would not change your tax.",
          [
            "Amending Article 9 before the buyout to provide for a payment for goodwill would make all $150,000 a capital gain to you.",
            "Amending Article 9 before the buyout to provide for a payment for goodwill would bring your tax down to what the sale would cost.",
            "Amending Article 9 before the buyout to provide for a payment for goodwill would lower your tax and the tax of the other partners.",
          ],
          "Amending Article 9 before the buyout to provide for a payment for goodwill would bring your tax down to what the sale would cost.",
          "If the agreement provides for goodwill, that $90,000 becomes a payment for partnership property. Zadie then has $60,000 of ordinary income and $130,000 of capital gain, as in the sale. Ansgar and Mirela would lose the $90,000 reduction in their income, so they may ask for something in return.",
        ),
        " ",
        segment(
          "exchange",
          "You could also put off the tax on the sale by using the cash to buy an interest in another surveying partnership within 180 days.",
          [
            "You could also put off the tax on the sale by using the cash to buy an interest in another surveying firm within 45 days.",
            "You could also put off the tax on the sale by having an intermediary hold the cash until you buy another partnership interest.",
          ],
          "delete",
          "Like-kind exchange treatment covers only real property held for business or investment. A partnership interest does not qualify, whatever the timing and whoever holds the cash. Every version is wrong, so the sentence should be removed.",
        ),
      ),
      rp("Please call us before the partners meet on December 1."),
    ),
  ],
};

/* ---- TBS-TCP-00079: deferred like-kind exchanges ------------------------- */

const exchangeStatus = picker([
  "Qualifies: no rule was broken",
  "Fails: identified too late",
  "Fails: too many properties identified",
  "Fails: replacement received too late",
  "Fails: a related party was paid cash",
  "Fails: the owner received the proceeds",
]);

const deferredExchanges: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00079",
  title: "Like-kind exchanges: testing five deferred exchanges against the deadlines and the identification and related party rules",
  blueprint: "IV-A",
  skill: "Analysis",
  reference: `${property}/nontaxable-disposition-of-assets`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "given",
      "Properties Given Up",
      p("**Corbinian Thorvald**\n**Real property transferred in 2026, all rented to tenants for more than three years and free of debt**"),
      table(
        ["Exchange", "Property", "Transferred", "Net price ($)", "Adjusted basis ($)"],
        [
          ["1", "Warehouse", "Feb. 11, 2026", "800,000", "430,000"],
          ["2", "Duplex", "Mar. 4, 2026", "500,000", "260,000"],
          ["3", "Farmland", "Oct. 20, 2026", "640,000", "210,000"],
          ["4", "Office condominium", "June 3, 2026", "420,000", "180,000"],
          ["5", "Parking lot", "May 6, 2026", "350,000", "140,000"],
        ],
        { align: ["left", "left", "left", "right", "right"] },
      ),
      p("The buyers are not related to Corbinian. Net price is after all selling costs."),
    ),
    exhibit(
      "replacement",
      "Identification and Replacement",
      p("**From the signed identification notices and closing statements**"),
      table(
        ["Exchange", "Notice delivered", "Properties named, and their total value", "Replacement received", "Price paid ($)"],
        [
          ["1", "Mar. 20, 2026", "3 properties, $2,430,000", "Retail building, July 30, 2026", "750,000"],
          ["2", "Apr. 9, 2026", "4 properties, $1,250,000", "Fourplex, June 25, 2026", "500,000"],
          ["3", "Dec. 1, 2026", "1 property, $660,000", "Orchard, Apr. 16, 2027", "660,000"],
          ["4", "July 8, 2026", "1 property, $420,000", "Medical office, Sept. 14, 2026", "420,000"],
          ["5", "June 2, 2026", "2 properties, $780,000", "Storage units, Aug. 21, 2026", "350,000"],
        ],
        { align: ["left", "left", "left", "left", "right"] },
      ),
      p("Each replacement was one of the properties named in its notice, and Corbinian holds each one for rent. Prices equal fair market values."),
    ),
    exhibit(
      "notes",
      "File Notes",
      ul(
        "Tilden Exchange Services, an independent qualified intermediary, held the proceeds of exchanges 1 to 4 from each transfer until it bought the replacement.",
        "Exchange 1: On July 31, 2026, Tilden paid Corbinian the $50,000 it had left after buying the retail building.",
        "Exchange 3: Corbinian added $20,000 of savings to the price of the orchard.",
        "Exchange 4: Tilden bought the medical office from Hesper Thorvald, Corbinian's sister. Hesper kept the $420,000. The other sellers are not related to Corbinian.",
        "Exchange 5: The buyer wired the $350,000 to Corbinian's bank account on May 6. Corbinian sent it to Tilden on May 11, before naming any replacement.",
        "A 2025 swap: On January 15, 2025, Corbinian and Hesper traded properties directly, with no cash. Corbinian gave a vacant lot held for investment (adjusted basis $95,000, value $240,000) and received a rental cottage worth $240,000. Hesper sold the lot to a builder for $255,000 on November 9, 2026. Corbinian still owns the cottage.",
        "Corbinian filed the 2026 Form 1040 on April 10, 2027. No extension was requested. The return treats all five exchanges as qualifying and reports no gain from them.",
      ),
    ),
  ],
  body: [
    p(
      "It is May 2027. Corbinian Thorvald, an individual who files on a calendar-year basis, has asked you to check the exchanges on the 2026 return before the IRS does. Ignore the exception for a taxpayer who receives at least 95% of the value of all the properties named.",
    ),
    p("**Part 1.** For each exchange, select its status in column B, and enter in column C the total gain Corbinian must recognize on it, in whatever year it is taxed. Enter whole numbers. If no gain is recognized, enter 0."),
    grid("exchanges", [250, 340, 220], [
      [head("Exchange"), head("Status"), head("Gain recognized ($)")],
      [
        cell("1. Warehouse"),
        exchangeStatus(
          "Qualifies: no rule was broken",
          "The notice came 37 days after the transfer and the building came 169 days after it, both on time. An owner may name up to three properties of any value, so their $2,430,000 total does not matter. The 200% limit applies only to a longer list.",
        ),
        num(
          50000,
          "The gain realized is $800,000 - $430,000 = $370,000. In a qualifying exchange, only the boot is taxed, and the boot is the $50,000 of cash Tilden paid out after the purchase.",
        ),
      ],
      [
        cell("2. Duplex"),
        exchangeStatus(
          "Fails: too many properties identified",
          "Naming more than three properties is allowed only if their total value is no more than 200% of the value given up. Here the limit is $1,000,000, and the four properties total $1,250,000. The owner is then treated as having named none.",
        ),
        num(
          240000,
          "A failed exchange is a taxable sale, so the whole gain is recognized: $500,000 - $260,000 = $240,000. Putting all of the money into the fourplex does not help.",
        ),
      ],
      [
        cell("3. Farmland"),
        exchangeStatus(
          "Fails: replacement received too late",
          "The exchange period ends on day 180 or on the due date of the return for the year of the transfer, whichever comes first. Day 180 was April 18, 2027, but the 2026 return was due April 15 with no extension. The orchard came on April 16.",
        ),
        num(
          430000,
          "The exchange failed by one day, so it is a taxable sale: $640,000 - $210,000 = $430,000. The $20,000 of savings is part of the orchard's cost and does not reduce the gain. The installment rules may let Corbinian report it in 2027, since Tilden held the cash until then, but the amount is the same.",
        ),
      ],
      [
        cell("4. Office condominium"),
        exchangeStatus(
          "Fails: a related party was paid cash",
          "The dates are fine, but Corbinian's sister sold the replacement and kept the cash. The IRS treats this as a way around the related party rules: in effect, Hesper cashed out while Corbinian deferred the gain.",
        ),
        num(
          240000,
          "Because the exchange fails, all of the gain is recognized: $420,000 - $180,000 = $240,000. It would have been deferred if the seller of the medical office had not been related.",
        ),
      ],
      [
        cell("5. Parking lot"),
        exchangeStatus(
          "Fails: the owner received the proceeds",
          "The buyer paid Corbinian directly, and Corbinian had the money for five days. Once the owner has the proceeds, there has been a sale. Handing the money to an intermediary afterward does not undo it.",
        ),
        num(
          210000,
          "The transfer was a sale for cash, so the whole gain is recognized: $350,000 - $140,000 = $210,000. The later purchase of the storage units is a separate transaction.",
        ),
      ],
    ]),
    p("**Part 2.** For the first three rows, enter a whole number. For the last row, select the best answer."),
    grid("more", [430, 380], [
      [head("Question"), head("Answer")],
      [
        cell("What is Corbinian's basis in the retail building from exchange 1 ($)?"),
        num(
          430000,
          "The basis is the building's value less the gain put off: $750,000 - ($370,000 - $50,000) = $430,000. The other way: old basis $430,000, less $50,000 of cash received, plus $50,000 of gain recognized.",
        ),
      ],
      [
        cell("What is Corbinian's basis in the medical office from exchange 4 ($)?"),
        num(
          420000,
          "All of the gain on the condominium is taxed now, so nothing is put off into the new property. The medical office was simply bought, and its basis is its cost of $420,000.",
        ),
      ],
      [
        cell("What gain must Corbinian recognize in 2026 because of the 2025 swap with Hesper ($)?"),
        num(
          145000,
          "Both related parties must keep what they received for two years. Hesper sold the lot after about 22 months, so the gain put off in 2025 is taxed in 2026, the year of the later sale: $240,000 - $95,000 = $145,000. Hesper's own $255,000 price does not change it.",
        ),
      ],
      [
        cell("What could Corbinian have done to save exchange 3, with the orchard still closing on April 16, 2027?"),
        pick(
          [
            "Named a second property by December 4, 2026",
            "Requested an extension of time to file the 2026 return",
            "Reported the exchange on the 2027 return instead",
            "Had Tilden agree in writing to a longer exchange period",
          ],
          "Requested an extension of time to file the 2026 return",
          "An extension moves the return's due date to October 2027, so the 180-day limit of April 18, 2027, comes first. April 16 is then on time. The 180 days themselves cannot be lengthened by agreement.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00080: the character of a year's dispositions --------------- */

const itemCharacter = picker([
  "Ordinary",
  "Section 1231",
  "Long-term capital",
  "Short-term capital",
  "None: personal loss, not deductible",
]);

const yearDispositions: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00080",
  title: "Character of gain and loss: a craftsperson's van, copyright, subdivided land, former home, inherited stock and boat",
  blueprint: "IV-B",
  skill: "Application",
  reference: `${property}/gains-and-losses-on-asset-disposition`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "sales",
      "2026 Sales",
      p("**Ysolde Gethin**\n**Property sold in 2026**"),
      table(
        ["Property sold", "Date sold", "Price ($)", "Selling costs ($)"],
        [
          ["Delivery van", "Mar. 27", "19,000", "0"],
          ["Copyright to a book of furniture patterns", "May 14", "25,000", "0"],
          ["Nine building lots at Pickerel Lane", "Apr. to Nov.", "216,000", "12,000"],
          ["House on Averne Street", "Oct. 2", "225,000", "0"],
          ["500 shares of Mossgate Corp.", "Sept. 30", "47,000", "0"],
          ["Sailboat", "July 18", "22,000", "0"],
        ],
        { align: ["left", "left", "right", "right"] },
      ),
      p("All of the buyers paid in cash, and none of them is related to Ysolde."),
    ),
    exhibit(
      "history",
      "Property History",
      p("**Notes from Ysolde's records**"),
      ul(
        "**Van.** Bought in 2022 for $48,000 and used only in my furniture workshop. I have deducted $40,000 of depreciation.",
        "**Copyright.** I wrote and drew the patterns myself and registered the copyright in 2023. I paid $3,000 for photographs and have not deducted it.",
        "**Pickerel Lane.** I bought the tract in 2019 for $140,000. In 2025, I spent $84,000 on a road and utilities and divided the tract into 14 equal lots. I advertise the lots every week, show them myself, and plan to do the same with another tract.",
        "**House.** I bought it in 2015 for $310,000 and lived in it. On March 1, 2023, when it was worth $270,000, I moved out and began to rent it. I have deducted $28,000 of depreciation since then.",
        "**Mossgate shares.** Left to me by my aunt, who died on July 14, 2026. My aunt paid $2,000 for them in 1991. They were worth $41,000 at the date of death, the value used for the estate.",
        "**Sailboat.** Bought in 2020 for $31,000 and used only by my family.",
      ),
    ),
    exhibit(
      "carryovers",
      "Carryover Schedule",
      p("**From Ysolde's 2025 return**"),
      table(
        ["Item", "Amount ($)"],
        [
          ["Long-term capital loss carried to 2026", "10,000"],
          ["Net section 1231 loss deducted in 2023, not yet recaptured", "5,000"],
          ["Suspended passive losses", "0"],
        ],
        { widths: [null, 160], align: MONEY2 },
      ),
      p("Ysolde is single, runs the furniture workshop as a sole proprietor, and actively manages the rental. No passive loss limit applies to the sale of the house."),
    ),
  ],
  body: [
    p(
      "Ysolde Gethin makes and sells furniture. You are preparing Ysolde's 2026 individual income tax return, and you need the amount and the character of the gain or loss on each sale.",
    ),
    p("**Part 1.** For each sale, enter in column B the gain or loss that Ysolde recognizes and can take into account for 2026, and select its character in column C."),
    ul(
      "Enter a loss as a negative number, using a leading minus sign.",
      "If a loss is not deductible, enter 0.",
      "Select Section 1231 only for an amount that goes into the section 1231 netting.",
    ),
    grid("items", [320, 200, 290], [
      [head("Property sold"), head("Gain or loss ($)"), head("Character")],
      [
        cell("Delivery van"),
        num(
          11000,
          "The van's adjusted basis is its cost less depreciation: $48,000 - $40,000 = $8,000. The gain is $19,000 - $8,000 = $11,000.",
        ),
        itemCharacter(
          "Ordinary",
          "Gain on business equipment is ordinary up to the depreciation taken. The $11,000 gain is less than the $40,000 of depreciation, so all of it is recapture, and none is left for the section 1231 netting.",
        ),
      ],
      [
        cell("Copyright to the furniture patterns"),
        num(
          22000,
          "Ysolde's basis is only the $3,000 paid for photographs and not deducted. The time spent writing has no basis. The gain is $25,000 - $3,000 = $22,000.",
        ),
        itemCharacter(
          "Ordinary",
          "A copyright held by the person who created the work is not a capital asset or section 1231 property. The gain is like pay for the author's own work, however long the author held it.",
        ),
      ],
      [
        cell("Nine lots at Pickerel Lane"),
        num(
          60000,
          "Spread the whole cost over the 14 lots: ($140,000 + $84,000) ÷ 14 = $16,000 a lot, or $144,000 for nine. The gain is $216,000 - $12,000 of selling costs - $144,000 = $60,000.",
        ),
        itemCharacter(
          "Ordinary",
          "Ysolde improved and divided the land, advertises it, and sells lot after lot. That is holding property mainly for sale to customers, so the lots are inventory in effect. Buying the tract in 2019 does not make the gain capital.",
        ),
      ],
      [
        cell("House on Averne Street"),
        num(
          -17000,
          "For a loss on a home changed to a rental, basis starts at the lower of cost or value on the date of the change: $270,000. Less $28,000 of depreciation, it is $242,000. The loss is $225,000 - $242,000 = -$17,000. The earlier $40,000 drop in value was personal.",
        ),
        itemCharacter(
          "Section 1231",
          "When sold, the house was real property used in a rental business and held for more than one year. The loss goes into the section 1231 netting. It is not a personal loss, because the house was no longer Ysolde's home.",
        ),
      ],
      [
        cell("Mossgate shares"),
        num(
          6000,
          "Inherited property takes its value at the date of death as its basis, not what the aunt paid. The gain is $47,000 - $41,000 = $6,000.",
        ),
        itemCharacter(
          "Long-term capital",
          "Inherited property is treated as held for more than one year, however soon it is sold. Ysolde sold the shares less than three months after the death, and the gain is still long-term.",
        ),
      ],
      [
        cell("Sailboat"),
        num(
          0,
          "The boat sold for $31,000 - $22,000 = $9,000 less than it cost, but it was used only by the family. A loss on personal-use property is not deductible, so nothing reaches the return.",
        ),
        itemCharacter(
          "None: personal loss, not deductible",
          "The boat is a capital asset, but an individual can deduct a loss only from a business, an investment, or a casualty. This loss is personal, so it cannot offset the gain on the shares either. A gain on the boat would have been taxed.",
        ),
      ],
    ]),
    p("**Part 2.** Using your answers in Part 1 and the carryover schedule, enter the amount for each item. Enter whole numbers."),
    grid("totals", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Net increase in Ysolde's 2026 ordinary income from all six sales, before any capital loss is deducted"),
        num(
          76000,
          "The house is the only item in the section 1231 netting, so the result is a net loss, which is fully ordinary: $11,000 + $22,000 + $60,000 - $17,000 = $76,000. The unrecaptured 2023 loss matters only in a year with a net section 1231 gain.",
        ),
      ],
      [
        cell("Capital loss deducted against ordinary income for 2026"),
        num(
          3000,
          "The $10,000 loss carried from 2025 first offsets the $6,000 gain on the shares, which leaves a $4,000 net capital loss. An individual may deduct up to $3,000 of it against ordinary income. The last $1,000 carries to 2027.",
        ),
      ],
    ]),
  ],
};

export const simulations: TbsQuestion[] = [
  lossHarvest,
  stockAwards,
  giftReview,
  propertyDistributions,
  currentDistributions,
  twoTierTrust,
  cashOut,
  partnerExit,
  deferredExchanges,
  yearDispositions,
];
