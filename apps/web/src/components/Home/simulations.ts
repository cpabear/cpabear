// Sample task-based simulations for the home page's preview
// (SimulationPreview.tsx), one for each core section. They are written like the
// ones to practice with (simulations/, and its README), whose checks they pass
// too (simulations.test.ts beside this file), and shorter, so that one fits the
// preview without scrolling.

import { cell, exhibit, grid, head, ol, p, picker, table } from "@site/simulations/build";
import type { TbsQuestion } from "@cpabear/core/simulation/types";

export type SampleSection = "far" | "aud" | "reg";

type Sample = TbsQuestion & { title: string };

const lease = picker(["Finance lease", "Operating lease"]);
const opinion = picker(["Unmodified opinion", "Qualified opinion", "Adverse opinion", "Disclaimer of opinion"]);
const income = picker(["Included", "Excluded"]);

/** The widths of a sample's two columns, which fit the preview's column. */
const WIDTHS = [290, 220];

export const SIMULATIONS: Record<SampleSection, Sample> = {
  far: {
    kind: "tbs",
    id: "sample-far",
    title: "Lease Classification",
    exhibits: [
      exhibit(
        "lease-terms",
        "Lease Terms",
        p(
          "Life is the asset's remaining economic life, and Payments is the present value of the lease payments as a share of the asset's fair value.",
        ),
        p(
          "None of the leased assets is so specialized that it has no other use to the lessor at the end of the lease term.",
        ),
        table(
          ["Lease", "Asset", "Term (years)", "Life (years)", "Payments", "Other terms"],
          [
            ["A", "Delivery truck", "7", "8", "70%", "None"],
            ["B", "Office floor", "5", "40", "22%", "None"],
            ["C", "Forklift", "3", "6", "55%", "Ownership transfers to Polar at the end of the term"],
            ["D", "Packaging line", "4", "10", "95%", "None"],
            [
              "E",
              "Copier",
              "2",
              "5",
              "40%",
              "Option to buy at fair value, which Polar is not reasonably certain to exercise",
            ],
          ],
          { align: ["center", "left", "center", "center", "center", "left"] },
        ),
      ),
      exhibit(
        "policy",
        "Lease Policy",
        p(
          "Polar uses the common thresholds when it applies the lease classification criteria: a lease term of 75% or more of the asset's remaining economic life is a major part of it, and a present value of 90% or more of the asset's fair value is substantially all of it.",
        ),
      ),
    ],
    body: [
      p(
        "Polar Inc., the lessee, signed the leases in the exhibits on January 1, Year 1. In column B, select how Polar should classify each lease.",
      ),
      grid("leases", WIDTHS, [
        [head("Lease"), head("Classification")],
        [
          cell("A. Delivery truck"),
          lease("Finance lease", "A 7-year term is 87.5% of the truck's 8-year life, a major part of it."),
        ],
        [
          cell("B. Office floor"),
          lease(
            "Operating lease",
            "No criterion is met: 5 of 40 years is 12.5% of the life, 22% is well short of substantially all, and there is no transfer, option, or specialized asset.",
          ),
        ],
        [
          cell("C. Forklift"),
          lease("Finance lease", "Ownership transfers to Polar by the end of the term, which is enough on its own."),
        ],
        [
          cell("D. Packaging line"),
          lease(
            "Finance lease",
            "The present value of the payments is 95% of fair value, substantially all of it.",
          ),
        ],
        [
          cell("E. Copier"),
          lease(
            "Operating lease",
            "An option Polar is not reasonably certain to exercise does not count, and 2 of 5 years and 40% of fair value fall short of the thresholds.",
          ),
        ],
      ]),
    ],
  },
  aud: {
    kind: "tbs",
    id: "sample-aud",
    title: "The Auditor's Opinion",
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
      grid("opinions", WIDTHS, [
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
            "Without evidence for most accounts, the possible effects are material and pervasive, so the auditor does not express an opinion.",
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
  reg: {
    kind: "tbs",
    id: "sample-reg",
    title: "Gross Income",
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
      grid("items", WIDTHS, [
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
          income("Included", "Gambling and lottery winnings are included in gross income."),
        ],
      ]),
    ],
  },
};
