// Sample task-based simulations for the home page's preview
// (SimulationPreview.tsx), one for each exam section. They are written like the
// ones to practice with (simulations/, and its README), whose checks they pass
// too (simulations.test.ts beside this file), and shorter, so that one fits the
// preview without scrolling.

import { cell, exhibit, grid, head, ol, p, picker, table } from "@site/simulations/build";
import type { ExamSectionId } from "@cpabear/core/sections";
import type { TbsQuestion } from "@cpabear/core/simulation/types";

type Sample = TbsQuestion & { title: string };

const lease = picker(["Finance lease", "Operating lease"]);
const opinion = picker(["Unmodified opinion", "Qualified opinion", "Adverse opinion", "Disclaimer of opinion"]);
const income = picker(["Included", "Excluded"]);
const behavior = picker(["Fixed", "Variable", "Mixed"]);
const control = picker(["Preventive", "Detective", "Corrective"]);
const gift = picker(["Not taxable", "Partly taxable", "Fully taxable"]);

/** The widths of a sample's two columns, which fit the preview's column. */
const WIDTHS = [290, 220];

export const SIMULATIONS: Record<ExamSectionId, Sample> = {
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
  bar: {
    kind: "tbs",
    id: "sample-bar",
    title: "Cost Behavior",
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
      grid("costs", WIDTHS, [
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
            "The total rises by $2,000 for 2,000 more stoves, or $1 a stove. At 4,000 stoves that explains $4,000 of the $9,000, and the other $5,000 is fixed.",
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
  isc: {
    kind: "tbs",
    id: "sample-isc",
    title: "Types of Controls",
    exhibits: [
      exhibit(
        "controls",
        "Security Controls",
        ol(
          "An employee who signs in from outside the office enters a password and a code from a phone app.",
          "A system compares network traffic with the patterns of known attacks and alerts the security team to a match. It blocks nothing.",
          "After ransomware encrypts a server, the IT team wipes the server and restores its files from the last clean backup.",
          "The firewall drops any incoming traffic that is not on a list of approved connections.",
          "Each month, an analyst compares the active user accounts with the list of current employees and reports any account with no employee.",
          "When malware reaches a laptop, the security team takes the laptop off the network and removes the malware.",
        ),
      ),
      exhibit(
        "basis",
        "Basis for Classification",
        p(
          "Panda classifies each control by what the control itself does to a security event, and not by what someone may do later because of it.",
        ),
      ),
    ],
    body: [
      p(
        "Panda Industries is documenting the security controls in the exhibits. In column B, select the type of each control.",
      ),
      grid("controls", WIDTHS, [
        [head("Control"), head("Type")],
        [
          cell("1. Password and phone code"),
          control("Preventive", "A second factor stops someone with a stolen password before they get in."),
        ],
        [
          cell("2. Alerts on attack patterns"),
          control("Detective", "An intrusion detection system finds a likely attack and alerts people to it, and does not stop it."),
        ],
        [
          cell("3. Restore from backup"),
          control("Corrective", "Restoring the files brings operations back to normal after the damage is done."),
        ],
        [
          cell("4. Firewall rules"),
          control("Preventive", "The firewall keeps unapproved traffic from reaching the network at all."),
        ],
        [
          cell("5. Monthly account review"),
          control("Detective", "The comparison finds accounts that should have been closed already, and removing them is a later step."),
        ],
        [
          cell("6. Infected laptop isolated"),
          control("Corrective", "Isolating and cleaning the laptop limits the damage of an event that has already happened."),
        ],
      ]),
    ],
  },
  tcp: {
    kind: "tbs",
    id: "sample-tcp",
    title: "Taxable Gifts",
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
      grid("gifts", WIDTHS, [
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
            "The sister has a future interest, which gets no annual exclusion, so all $15,000 is taxable.",
          ),
        ],
      ]),
    ],
  },
};
