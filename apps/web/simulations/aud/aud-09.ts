import type { TbsQuestion } from "@cpabear/core/simulation/types";
import { cell, drawing, exhibit, grid, head, ol, p, picker } from "../build";

// The home page's sample for AUD (src/components/Home/simulations.ts), which
// is shorter than the others: it fits the preview there without scrolling.

const opinion = picker(["Unmodified opinion", "Qualified opinion", "Adverse opinion", "Disclaimer of opinion"]);

export const simulations: TbsQuestion[] = [
  {
    kind: "tbs",
    id: "TBS-AUD-00081",
    title: "The auditor's opinion",
    blueprint: "IV-A",
    skill: "Application",
    reference: "/textbooks/aud/completing-the-audit-and-reporting/audit-reports-unmodified-and-modified-opinions",
    exhibits: [
      exhibit(
        "findings",
        "Findings",
        ol(
          "Inventory is overstated. The misstatement is confined to inventory and cost of sales, and management will not correct it.",
          "The client capitalized its research costs for several years, which misstates most of the financial statements, and will not correct them.",
          "The auditor could not observe the year-end count at one of several warehouses and found no other way to test its inventory. The possible effects are confined to inventory.",
          "A fire destroyed the client's records for most of the year, so the auditor cannot obtain sufficient appropriate evidence for most accounts.",
          "The auditor concludes that there is substantial doubt about the client's ability to continue as a going concern. The notes disclose it adequately.",
        ),
      ),
      exhibit(
        "engagements",
        "Engagements",
        p(
          "All five audits are of nonissuers, performed under generally accepted auditing standards (GAAS), on financial statements prepared under U.S. GAAP.",
        ),
        p("In each, the auditor has completed every other procedure and has no other findings."),
      ),
    ],
    body: [
      p(
        "Each finding in the exhibits comes from the audit of a different nonissuer, and each matter is material. In column B, select the opinion the auditor should express.",
      ),
      grid("opinions", [290, 220], [
        [head("Finding"), head("Opinion")],
        [
          cell("1. Inventory overstated"),
          opinion(
            "Qualified opinion",
            "A material misstatement confined to a few accounts is not pervasive, so the opinion is qualified.",
          ),
        ],
        [
          cell("2. Research costs capitalized"),
          opinion(
            "Adverse opinion",
            "A misstatement that runs through most of the statements is both material and pervasive.",
          ),
        ],
        [
          cell("3. One warehouse not observed"),
          opinion(
            "Qualified opinion",
            "The auditor lacks evidence, but the possible effects are material and not pervasive.",
          ),
        ],
        [
          cell("4. Records destroyed"),
          opinion(
            "Disclaimer of opinion",
            [
              "Without evidence for most accounts, the possible effects are material and pervasive, so the auditor does not express an opinion.",
              drawing(`
id: FIG-AUD-01707
# What is wrong, and how far it reaches
text: A table for a material matter. A misstatement calls for a qualified opinion when it is not pervasive and an adverse opinion when it is. Missing evidence calls for a qualified opinion when the possible effects are not pervasive and a disclaimer when they are.
table Material matter | Not pervasive | Pervasive
- A misstatement | Qualified | Adverse
- Missing evidence | Qualified | __Disclaimer__
`),
            ],
          ),
        ],
        [
          cell("5. Going concern doubt, disclosed"),
          opinion(
            "Unmodified opinion",
            "Adequately disclosed substantial doubt does not change the opinion. The report adds a section on going concern.",
          ),
        ],
      ]),
    ],
  },
];
