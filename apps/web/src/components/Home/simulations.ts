// Sample task-based simulations for the home page's preview
// (SimulationPreview.tsx), one for each core section: exhibits on the left, a
// response for each row on the right, and an explanation for each answer once
// the reader checks them. They are shorter than the ones to practice with,
// which are in simulations/ at the top of the repository.

export type Exhibit = {
  title: string;
  /** Paragraphs, then an optional table. */
  paragraphs: string[];
  table?: { head: string[]; rows: string[][] };
};

export type ResponseRow = {
  label: string;
  text: string;
  answer: string;
  why: string;
};

export type Simulation = {
  section: "far" | "aud" | "reg";
  title: string;
  instructions: string;
  options: string[];
  exhibits: Exhibit[];
  rows: ResponseRow[];
};

export const SIMULATIONS: Simulation[] = [
  {
    section: "far",
    title: "Lease classification",
    instructions:
      "Polar Inc., the lessee, signed each lease in Exhibit 1 on January 1, Year 1. For each lease, select how Polar should classify it.",
    options: ["Finance lease", "Operating lease"],
    exhibits: [
      {
        title: "Lease terms",
        paragraphs: [
          "None of the leased assets is so specialized that it has no other use to the lessor at the end of the lease term.",
        ],
        table: {
          head: ["Lease", "Asset", "Term", "Economic life", "PV of payments", "Other terms"],
          rows: [
            ["A", "Delivery truck", "7 years", "8 years", "70% of fair value", "None"],
            ["B", "Office floor", "5 years", "40 years", "22% of fair value", "None"],
            ["C", "Forklift", "3 years", "6 years", "55% of fair value", "Ownership transfers to Polar at the end of the term"],
            ["D", "Packaging line", "4 years", "10 years", "95% of fair value", "None"],
            ["E", "Copier", "2 years", "5 years", "40% of fair value", "Option to buy at fair value, which Polar is not reasonably certain to exercise"],
          ],
        },
      },
      {
        title: "Policy",
        paragraphs: [
          "Polar uses the common thresholds when it applies the lease classification criteria: a lease term of 75% or more of the asset's remaining economic life is a major part of it, and a present value of 90% or more of the asset's fair value is substantially all of it.",
        ],
      },
    ],
    rows: [
      {
        label: "Lease A",
        text: "Delivery truck",
        answer: "Finance lease",
        why: "A 7-year term is 87.5% of the truck's 8-year life, a major part of it.",
      },
      {
        label: "Lease B",
        text: "Office floor",
        answer: "Operating lease",
        why: "No criterion is met: 5 of 40 years is 12.5% of the life, 22% is well short of substantially all, and there is no transfer, option, or specialized asset.",
      },
      {
        label: "Lease C",
        text: "Forklift",
        answer: "Finance lease",
        why: "Ownership transfers to Polar by the end of the term, which is enough on its own.",
      },
      {
        label: "Lease D",
        text: "Packaging line",
        answer: "Finance lease",
        why: "The present value of the payments is 95% of fair value, substantially all of it.",
      },
      {
        label: "Lease E",
        text: "Copier",
        answer: "Operating lease",
        why: "An option Polar is not reasonably certain to exercise does not count, and 2 of 5 years and 40% of fair value fall short of the thresholds.",
      },
    ],
  },
  {
    section: "aud",
    title: "The auditor's opinion",
    instructions:
      "Each finding in Exhibit 1 comes from the audit of a different nonissuer, and each matter is material. For each, select the opinion the auditor should express.",
    options: ["Unmodified opinion", "Qualified opinion", "Adverse opinion", "Disclaimer of opinion"],
    exhibits: [
      {
        title: "Findings",
        paragraphs: [
          "1. Inventory is overstated. The misstatement is confined to inventory and cost of sales, and management will not correct it.",
          "2. The client capitalized its research costs for several years, which misstates most of the financial statements, and will not correct them.",
          "3. The auditor could not observe the year-end count at one of several warehouses and found no other way to test its inventory. The possible effects are confined to inventory.",
          "4. A fire destroyed the client's records for most of the year, so the auditor cannot obtain sufficient appropriate evidence for most accounts.",
          "5. The auditor concludes that there is substantial doubt about the client's ability to continue as a going concern. The notes disclose it adequately.",
        ],
      },
      {
        title: "Engagements",
        paragraphs: [
          "All five audits are of nonissuers, performed under generally accepted auditing standards (GAAS), on financial statements prepared under U.S. GAAP.",
          "In each, the auditor has completed every other procedure and has no other findings.",
        ],
      },
    ],
    rows: [
      {
        label: "Finding 1",
        text: "Inventory overstated",
        answer: "Qualified opinion",
        why: "A material misstatement confined to a few accounts is not pervasive, so the opinion is qualified.",
      },
      {
        label: "Finding 2",
        text: "Research costs capitalized",
        answer: "Adverse opinion",
        why: "A misstatement that runs through most of the statements is both material and pervasive.",
      },
      {
        label: "Finding 3",
        text: "One warehouse not observed",
        answer: "Qualified opinion",
        why: "The auditor lacks evidence, but the possible effects are material and not pervasive.",
      },
      {
        label: "Finding 4",
        text: "Records destroyed",
        answer: "Disclaimer of opinion",
        why: "Without evidence for most accounts, the possible effects are material and pervasive, so the auditor does not express an opinion.",
      },
      {
        label: "Finding 5",
        text: "Going concern doubt, disclosed",
        answer: "Unmodified opinion",
        why: "Adequately disclosed substantial doubt does not change the opinion. The report adds a section on going concern.",
      },
    ],
  },
  {
    section: "reg",
    title: "Gross income",
    instructions:
      "Ivy, a single taxpayer, received each item in Exhibit 1 during Year 1. For each, select whether she includes it in gross income.",
    options: ["Included", "Excluded"],
    exhibits: [
      {
        title: "Items received",
        paragraphs: [],
        table: {
          head: ["Item", "Description", "Amount"],
          rows: [
            ["1", "Interest on general obligation bonds issued by her state", "$800"],
            ["2", "Pay for jury duty", "$300"],
            ["3", "Life insurance proceeds, in one sum, on her father's death", "$100,000"],
            ["4", "State unemployment compensation", "$4,200"],
            ["5", "Child support from her former spouse", "$6,000"],
            ["6", "State lottery winnings", "$5,000"],
          ],
        },
      },
      {
        title: "Background",
        paragraphs: [
          "Ivy is a U.S. citizen, is not anyone's dependent, and files her own return.",
          "Her divorce decree requires her former spouse to pay child support for their daughter, who lives with Ivy.",
        ],
      },
    ],
    rows: [
      {
        label: "Item 1",
        text: "State bond interest",
        answer: "Excluded",
        why: "Interest on obligations of a state or its political subdivisions is excluded from gross income.",
      },
      {
        label: "Item 2",
        text: "Jury duty pay",
        answer: "Included",
        why: "Jury duty pay is income from any source and is not excluded.",
      },
      {
        label: "Item 3",
        text: "Life insurance proceeds",
        answer: "Excluded",
        why: "Life insurance proceeds paid because of the insured's death are excluded.",
      },
      {
        label: "Item 4",
        text: "Unemployment compensation",
        answer: "Included",
        why: "Unemployment compensation is included in gross income.",
      },
      {
        label: "Item 5",
        text: "Child support",
        answer: "Excluded",
        why: "Child support is not income to the parent who receives it.",
      },
      {
        label: "Item 6",
        text: "Lottery winnings",
        answer: "Included",
        why: "Gambling and lottery winnings are included in gross income.",
      },
    ],
  },
];
