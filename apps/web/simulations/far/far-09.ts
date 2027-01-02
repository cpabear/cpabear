import type { TbsQuestion } from "@cpabear/core/simulation/types";
import { cell, drawing, exhibit, grid, head, p, picker, table } from "../build";

// The home page's sample for FAR (src/components/Home/simulations.ts), which
// is shorter than the others: it fits the preview there without scrolling.

const lease = picker(["Finance lease", "Operating lease"]);

export const simulations: TbsQuestion[] = [
  {
    kind: "tbs",
    id: "TBS-FAR-00081",
    title: "Lease classification",
    blueprint: "III-F",
    skill: "Application",
    reference: "/textbooks/far/special-topics-and-transactions/lease-accounting",
    exhibits: [
      exhibit(
        "lease-terms",
        "Lease Terms",
        p(
          "Term and Life, the asset's remaining economic life, are in years. Payments is the present value of the lease payments as a share of the asset's fair value.",
        ),
        p(
          "None of the leased assets is so specialized that it has no other use to the lessor at the end of the lease term.",
        ),
        table(
          ["Lease", "Term", "Life", "Payments", "Other terms"],
          [
            ["A. Delivery truck", "7", "8", "70%", "None"],
            ["B. Office floor", "5", "40", "22%", "None"],
            ["C. Forklift", "3", "6", "55%", "Ownership transfers to Polar at the end of the term"],
            ["D. Packaging line", "4", "10", "95%", "None"],
            [
              "E. Copier",
              "2",
              "5",
              "40%",
              "Option to buy at fair value; Polar is not reasonably certain to exercise it",
            ],
          ],
          { widths: [139, 50, 46, 90, null], align: ["left", "center", "center", "center", "left"] },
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
      grid("leases", [290, 220], [
        [head("Lease"), head("Classification")],
        [
          cell("A. Delivery truck"),
          lease("Finance lease", [
            "A 7-year term is 87.5% of the truck's 8-year life, a major part of it.",
            drawing(`
id: FIG-FAR-01673
# Seven of its eight years is past the 75% line
text: A bar of the truck's remaining life, 8 years. The lease takes 7 of them, 87.5%, which is past the line at 75%, or 6 years.
stack max=8 The truck's 8-year life
- green 7 7 years ;; The lease term
- (hatch) 1 1 year
- (mark) 6 75%: 6 years
`),
          ]),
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
];
