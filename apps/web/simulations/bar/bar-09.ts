import type { TbsQuestion } from "@cpabear/core/simulation/types";
import { cell, drawing, exhibit, grid, head, p, picker, table } from "../build";

// The home page's sample for BAR (src/components/Home/simulations.ts), which
// is shorter than the others: it fits the preview there without scrolling.

const behavior = picker(["Fixed", "Variable", "Mixed"]);

export const simulations: TbsQuestion[] = [
  {
    kind: "tbs",
    id: "TBS-BAR-00081",
    title: "Cost behavior",
    blueprint: "I-A-3",
    skill: "Application",
    reference: "/textbooks/bar/business-analysis-historical/managerial-and-cost-accounting",
    exhibits: [
      exhibit(
        "costs",
        "Monthly Costs",
        p("Grizzly makes one product, a camp stove. These are its total costs in two months, in dollars."),
        table(
          ["Cost", "Description", "March (4,000 stoves)", "April (6,000 stoves)"],
          [
            ["1", "Sheet steel", "48,000", "72,000"],
            ["2", "Factory rent", "20,000", "20,000"],
            ["3", "Electricity", "9,000", "11,000"],
            ["4", "Sales commissions", "16,000", "24,000"],
            ["5", "Equipment maintenance", "7,000", "8,000"],
            ["6", "Plant manager's salary", "8,500", "8,500"],
          ],
          { align: ["center", "left", "right", "right"] },
        ),
      ),
      exhibit(
        "assumptions",
        "Assumptions",
        p(
          "Both months are within Grizzly's relevant range, where each cost has one pattern and no cost moves in steps.",
        ),
        p("Prices, wages, and rates were the same in both months, and Grizzly sold every stove in the month it was made."),
      ),
    ],
    body: [
      p(
        "Grizzly Inc. is budgeting from the costs in the exhibits. In column B, select how each total cost behaves as volume changes.",
      ),
      grid("costs", [290, 220], [
        [head("Cost"), head("Behavior")],
        [
          cell("1. Sheet steel"),
          behavior("Variable", "The cost is $12 a stove in both months, so the total moves in proportion to volume."),
        ],
        [cell("2. Factory rent"), behavior("Fixed", "The total is $20,000 at either volume.")],
        [
          cell("3. Electricity"),
          behavior(
            "Mixed",
            [
              "The total rises by $2,000 for 2,000 more stoves, or $1 a stove. At 4,000 stoves that explains $4,000 of the $9,000, and the other $5,000 is fixed.",
              drawing(`
id: FIG-BAR-01482
# Electricity starts at $5,000 and adds $1 a stove
text: A line chart of the monthly cost of electricity as Grizzly makes more stoves. The line starts at $5,000 with no stoves, which is the fixed part, and rises by $1 a stove through March, $9,000 for 4,000 stoves, and April, $11,000 for 6,000 stoves.
chart h=480 x=0..7500 y=0..15000:5000 $ xt="0 0, 4000 March, 6000 April"
- area gray 0,0 0,5000 7200,5000 7200,0 at=3600,2100 ;; Fixed: $5,000
- line green 0,5000 7200,12200
- dot dark 4000,9000 at=2500,10600 ;; $9,000
- dot dark 6000,11000 at=4500,12900 ;; $11,000
small March: 4,000 stoves. April: 6,000 stoves.
`),
            ],
          ),
        ],
        [
          cell("4. Sales commissions"),
          behavior("Variable", "The cost is $4 a stove in both months, so the total moves in proportion to volume."),
        ],
        [
          cell("5. Equipment maintenance"),
          behavior(
            "Mixed",
            "The total rises by $1,000 for 2,000 more stoves, or $0.50 a stove. At 4,000 stoves that explains $2,000 of the $7,000, and the other $5,000 is fixed.",
          ),
        ],
        [cell("6. Plant manager's salary"), behavior("Fixed", "The total is $8,500 at either volume.")],
      ]),
    ],
  },
];
