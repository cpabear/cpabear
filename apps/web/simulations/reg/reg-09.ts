import type { TbsQuestion } from "@cpabear/core/simulation/types";
import { cell, drawing, exhibit, grid, head, p, picker, table } from "../build";

// The home page's sample for REG (src/components/Home/simulations.ts), which
// is shorter than the others: it fits the preview there without scrolling.

const income = picker(["Included", "Excluded"]);

export const simulations: TbsQuestion[] = [
  {
    kind: "tbs",
    id: "TBS-REG-00081",
    title: "Gross income",
    blueprint: "IV-A",
    skill: "Application",
    reference: "/textbooks/reg/taxation-of-individuals/gross-income",
    exhibits: [
      exhibit(
        "items",
        "Items Received",
        table(
          ["Item", "Description", "Amount ($)"],
          [
            ["1", "Interest on general obligation bonds issued by her state", "800"],
            ["2", "Pay for jury duty", "300"],
            ["3", "Life insurance proceeds, in one sum, on her father's death", "100,000"],
            ["4", "State unemployment compensation", "4,200"],
            ["5", "Child support from her former spouse", "6,000"],
            ["6", "State lottery winnings", "5,000"],
          ],
          { widths: [60, null, 110], align: ["center", "left", "right"] },
        ),
      ),
      exhibit(
        "background",
        "Background",
        p("Ivy is a U.S. citizen, is not anyone's dependent, and files her own return."),
        p(
          "Her divorce decree requires her former spouse to pay child support for their daughter, who lives with Ivy.",
        ),
      ),
    ],
    body: [
      p(
        "Ivy, a single taxpayer, received each item in the exhibits during Year 1. In column B, select whether she includes it in gross income.",
      ),
      grid("items", [290, 220], [
        [head("Item"), head("Gross income")],
        [
          cell("1. State bond interest"),
          income(
            "Excluded",
            "Interest on obligations of a state or its political subdivisions is excluded from gross income.",
          ),
        ],
        [cell("2. Jury duty pay"), income("Included", "Jury duty pay is income from any source and is not excluded.")],
        [
          cell("3. Life insurance proceeds"),
          income("Excluded", "Life insurance proceeds paid because of the insured's death are excluded."),
        ],
        [
          cell("4. Unemployment compensation"),
          income("Included", "Unemployment compensation is included in gross income."),
        ],
        [cell("5. Child support"), income("Excluded", "Child support is not income to the parent who receives it.")],
        [
          cell("6. Lottery winnings"),
          income("Included", [
            "Gambling and lottery winnings are included in gross income.",
            drawing(`
id: FIG-REG-01391
# It is income unless a rule leaves it out
text: Questions in order. Is it interest on a state's bonds? If yes: excluded, $800. Was it life insurance, paid because of a death? If yes: excluded, $100,000. Is it child support? If yes: excluded, $6,000. At the end, everything else is included: $9,500.
fork
- Is it interest on a state's bonds? | Yes > Excluded: $800
- Is it life insurance paid at a death? | Yes > Excluded: $100,000
- Is it child support? | Yes > Excluded: $6,000
- (end) Everything else is income: $9,500
`),
          ]),
        ],
      ]),
    ],
  },
];
