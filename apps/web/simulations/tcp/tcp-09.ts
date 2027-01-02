import type { TbsQuestion } from "@cpabear/core/simulation/types";
import { cell, drawing, exhibit, grid, head, p, picker, table } from "../build";

// The home page's sample for TCP (src/components/Home/simulations.ts), which
// is shorter than the others: it fits the preview there without scrolling.

const gift = picker(["Not taxable", "Partly taxable", "Fully taxable"]);

export const simulations: TbsQuestion[] = [
  {
    kind: "tbs",
    id: "TBS-TCP-00081",
    title: "Taxable gifts",
    blueprint: "I-C",
    skill: "Application",
    reference: "/textbooks/tcp/gift-taxation",
    exhibits: [
      exhibit(
        "transfers",
        "Transfers in 2026",
        table(
          ["Item", "Description", "Amount ($)"],
          [
            ["1", "Cash to a nephew", "19,000"],
            ["2", "Tuition for a niece, paid directly to her university", "30,000"],
            ["3", "Cash to a friend", "25,000"],
            ["4", "A neighbor's surgery, paid directly to the hospital", "22,000"],
            ["5", "Cash to a cousin, to pay him back for tuition that he had already paid", "24,000"],
            [
              "6",
              "Cash to an irrevocable trust for a sister, age 40, who has no right to any of it until 2036",
              "15,000",
            ],
          ],
          { widths: [60, null, 110], align: ["center", "left", "right"] },
        ),
      ),
      exhibit(
        "background",
        "Background",
        p("Rowan is an unmarried U.S. citizen and made no other transfers to these people in 2026."),
        p("The annual exclusion for 2026 is $19,000 for each donee."),
      ),
    ],
    body: [
      p(
        "Rowan made each transfer in the exhibits during 2026. In column B, select how much of it is a taxable gift, before any unified credit.",
      ),
      grid("gifts", [290, 220], [
        [head("Transfer"), head("Taxable gift")],
        [cell("1. Cash to a nephew"), gift("Not taxable", "The gift is no more than the $19,000 annual exclusion.")],
        [
          cell("2. Niece's tuition"),
          gift("Not taxable", "Tuition paid directly to a school is not a gift, whatever the amount."),
        ],
        [
          cell("3. Cash to a friend"),
          gift("Partly taxable", "The gift is $6,000 more than the $19,000 annual exclusion, and the $6,000 is taxable."),
        ],
        [
          cell("4. Neighbor's surgery"),
          gift("Not taxable", "Medical care paid directly to the provider is not a gift, and the patient need not be a relative."),
        ],
        [
          cell("5. Cousin paid back for tuition"),
          gift(
            "Partly taxable",
            "The money went to the cousin and not to the school, so it is a gift of $24,000. After the $19,000 annual exclusion, $5,000 is taxable.",
          ),
        ],
        [
          cell("6. Trust for a sister"),
          gift(
            "Fully taxable",
            [
              "The sister has a future interest, which gets no annual exclusion, so all $15,000 is taxable.",
              drawing(`
id: FIG-TCP-01151
# The smallest of three gifts is the one taxed in full
text: Three bars. The nephew's $19,000 is all covered by the annual exclusion. Of the friend's $25,000, the exclusion covers $19,000 and $6,000 is taxable. All $15,000 of the trust for a sister is taxable, since a future interest gets no exclusion.
stack max=25000 The nephew: $19,000
- gray 19000 $19,000 ;; Annual exclusion
stack max=25000 The friend: $25,000
- gray 19000 $19,000 ;; Annual exclusion
- green 6000 $6,000 ;; Taxable
stack max=25000 The trust for a sister: $15,000
- green 15000 $15,000 ;; Taxable, with no exclusion
`),
            ],
          ),
        ],
      ]),
    ],
  },
];
