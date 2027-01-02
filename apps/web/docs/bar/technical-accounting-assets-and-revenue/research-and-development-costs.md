---
uid: bar-research-and-development-costs
description: "Which costs are R&D, when to expense them, funded R&D, and acquired in-process R&D. Free BAR chapter with practice questions."
---

# Research and Development Costs

<Picture name="funded-research-lab" />

Companies spend heavily on **research and development (R&D)**, but the future benefit of any single project is uncertain and hard to measure. GAAP responds with a blunt rule in ASC 730: R&D costs are **expensed as incurred**. The interesting questions are at the edges, which costs count as R&D, which assets escape the rule because they have another use, and how R&D performed for others or acquired from others is treated. The 2027 BAR blueprint (Area II, Group E) asks you to identify R&D costs, classify them as expense, and calculate the R&D expense for a period. This chapter covers the general rule, the costs included and excluded, contract and funded R&D, and acquired in-process R&D.

---

## The General Rule {/* #the-general-rule */}

ASC 730 defines the two activities this way:

- **Research** is planned search or critical investigation aimed at discovering new knowledge, in the hope that the knowledge will help develop a new product, service, process, or technique, or significantly improve an existing one.
- **Development** is turning research findings or other knowledge into a plan or design for a new product or process, or for a significant improvement to an existing one, whether it is meant for sale or for the entity's own use.

<Picture name="lab" />

Typical R&D activities include laboratory research aimed at discovering new knowledge; designing and testing product or process alternatives; designing, building, and testing **preproduction prototypes and models**; designing tools, jigs, molds, and dies that involve **new technology**; and building and operating a **pilot plant** that is not of a scale economically feasible for commercial production.

Research and development are accounted for the same way, so the exam rarely asks you to tell them apart. What matters is whether a cost falls **inside or outside** ASC 730. If it is inside, it is expensed when incurred, and the entity discloses the total R&D cost charged to expense for each period presented.

Only a few R&D-related items ever appear on the balance sheet:

1. Materials, equipment, facilities, and purchased intangibles that have an **alternative future use**.
2. **In-process R&D acquired in a business combination**.
3. Software costs capitalized under the separate software standards (ASC 350-40 for internal-use software and ASC 985-20 for software to be sold; see [Internally Developed Software](./internally-developed-software.md)). For software to be sold, the costs incurred before technological feasibility are R&D expense.

Activities unique to the extractive industries (such as oil and gas exploration) are outside ASC 730.

<MultipleChoice id="MCQ-BAR-00573">

Which of the following Year 1 costs should Panda Industries capitalize rather than charge to research and development expense as incurred?

- Building and testing a preproduction prototype of a new kitchen appliance
  > A preproduction prototype comes before commercial production, so designing, building, and testing it is R&D, expensed as incurred.
- [o] Coding software for sale after technological feasibility, before release
  > Costs of producing the product masters of software to be sold, from technological feasibility to general release, are capitalized under ASC 985-20. Only the costs before feasibility are R&D.
- Materials consumed in a pilot plant too small for economical commercial production
  > A pilot plant that is not of a scale economically feasible for commercial production is an R&D activity, and the materials it consumes are R&D expense.
- Equipment built for one experiment, with no alternative future use
  > Equipment with no alternative future use is R&D expense in full when acquired, even if it will physically last for years.

ASC 730 expenses R&D as incurred, and only a few related costs reach the balance sheet: items with an alternative future use, in-process R&D acquired in a business combination, and software costs capitalized under the software standards. Coding software to be sold after technological feasibility is the only cost listed that falls in one of those groups. Prototypes, pilot plants, and single-use equipment are classic R&D.

</MultipleChoice>

---

## Costs Included in R&D {/* #costs-included-in-rd */}

### Materials, Equipment, Facilities, and Purchased Intangibles {/* #materials-equipment-facilities-and-purchased-intangibles */}

<Picture name="product-test" />

The **alternative future use** test is the most heavily tested idea in ASC 730. An item bought for R&D has an alternative future use if the entity can use it in other R&D projects or in its regular operations. If it can, the item is capitalized, and only the depreciation or amortization for the period is R&D expense. If it cannot (for example, equipment built for one experiment), its **full cost** is R&D expense when acquired, even if the equipment will physically last for years.

```mermaid
%% FIG-BAR-00121
graph TD
    A["Item acquired for R&D"] --> B{"Alternative<br/>future use?"}
    B -->|Yes| C["Capitalize the asset"]
    C --> D["Depreciation or amortization<br/>for the period is R&D expense"]
    B -->|No| F["Expense the full cost<br/>as R&D now"]
    style B fill:#fef925,stroke:#333
    style C fill:#b4efbf,stroke:#333
    style F fill:#ffd2cc,stroke:#333
```

The same test applies to materials and supplies (consumed materials are expensed) and to intangibles purchased from others, such as a patent or license bought for use in R&D.

```drawing
id: FIG-BAR-00122
# Another use keeps the cost on the balance sheet
text: Three things bought for research and development. Equipment built for one experiment has no alternative future use, so its whole cost is expense now. Equipment that can be used in other projects or in regular operations is an asset, and its depreciation is the expense. A license bought from others that has another use is an asset too, and its amortization is the expense.
cards h=220
- ![test-once-machine] Equipment for // one experiment ;; All expense now
- ![tool-cabinet] Equipment with // other uses ;; An asset, depreciated
- ![patent-seal-vault] A license with // other uses ;; An asset, amortized
```

<MultipleChoice id="MCQ-BAR-00574">

At the start of Year 1, Kodiak Corp. acquired the following for its research department:

| Item | Cost |
|---|---:|
| Laboratory building used for all of Kodiak's research projects, 20-year life | \$1,800,000 |
| License to a patented process used in several current and future research projects, 5-year remaining life | 300,000 |
| Testing rig built for one research project, with no other use, 4-year physical life | 160,000 |
| Laboratory supplies (\$50,000 used in Year 1; the rest on hand for future projects) | 80,000 |

Kodiak uses the straight-line method with no residual values. What amount should Kodiak report as research and development expense for Year 1 from these items?

- \$240,000
  > This depreciates the testing rig over its 4-year physical life (\$40,000). With no alternative future use, its full cost is R&D expense when it is acquired, however long it will last.
- \$270,000
  > This leaves out the building's depreciation. Facilities used for R&D that have an alternative future use are capitalized, and their depreciation for the period is R&D expense.
- [o] \$360,000
  > Depreciation of the building (\$90,000), amortization of the license (\$60,000), the full cost of the testing rig (\$160,000), and the supplies used (\$50,000).
- \$600,000
  > This expenses the license in full. A purchased intangible used in several research projects has an alternative future use, so it is capitalized and only its amortization (\$60,000) is R&D expense.

Items acquired for R&D that have an alternative future use, in other research projects or in operations, are capitalized, and only their depreciation or amortization for the period is R&D expense: \$1,800,000 ÷ 20 = \$90,000 for the building and \$300,000 ÷ 5 = \$60,000 for the license. The testing rig has no other use, so its \$160,000 cost is expensed at once, and only the \$50,000 of supplies consumed is expensed. R&D expense is \$90,000 + \$60,000 + \$160,000 + \$50,000 = \$360,000.

```drawing
id: FIG-BAR-01184
# The rig for one project adds the most expense
text: A bar. Year 1 expense of $360,000: $160,000 (the whole rig), $90,000 (building, 1 year of 20), $60,000 (license, 1 of 5) and $50,000 (supplies).
stack max=360000 Year 1 expense of $360,000
- green 160000 $160,000 ;; The whole rig
- gray 90000 $90,000 ;; Building, 1 year of 20
- gray 60000 $60,000 ;; License, 1 of 5
- gray 50000 $50,000 ;; Supplies
```

</MultipleChoice>

### Personnel, Contract Services, and Indirect Costs {/* #personnel-contract-services-and-indirect-costs */}

R&D expense also includes:

- **Salaries, wages, and benefits** of employees engaged in R&D.
- **Contract services**, meaning the cost of work that outside parties (contract labs, universities) perform for the entity's own R&D.
- A **reasonable allocation of indirect costs** clearly related to R&D. General and administrative costs that are not clearly related to R&D are excluded.

<MultipleChoice id="MCQ-BAR-00575">

Grizzly Inc. incurred the following costs in Year 1 on a project to develop a new water filter:

| Cost | Amount |
|---|--:|
| Salaries of employees working on the project | \$260,000 |
| Benefits of those employees | 40,000 |
| Fees paid to a university laboratory for tests on the project | 90,000 |
| Patent bought for use on this project only, with no alternative future use (10-year remaining legal life) | 200,000 |
| Materials bought for research (\$110,000 consumed in Year 1; the rest is on hand for future research projects) | 150,000 |
| General and administrative costs not clearly related to research | 70,000 |

What amount should Grizzly report as research and development expense for Year 1?

- \$520,000
  > This capitalizes the patent and amortizes it over 10 years (\$20,000). A purchased intangible with no alternative future use is R&D expense in full when acquired.
- \$610,000
  > This leaves out the university laboratory's fees. Contract services that outside parties perform for the entity's own R&D are R&D expense.
- [o] \$700,000
  > Salaries, benefits, the university laboratory's fees, the patent, and the materials consumed: \$260,000 + \$40,000 + \$90,000 + \$200,000 + \$110,000.
- \$740,000
  > This expenses all the materials bought. Materials on hand for future research projects have an alternative future use, so only the \$110,000 consumed is R&D expense.

R&D expense includes the salaries and benefits of the people doing the work, contract services performed for the entity's own R&D, intangibles and materials with no alternative future use, and materials consumed: \$260,000 + \$40,000 + \$90,000 + \$200,000 + \$110,000 = \$700,000. The \$40,000 of materials still on hand stays an asset until used. General and administrative costs that are not clearly related to R&D are excluded; Grizzly expenses them as general and administrative expense.

</MultipleChoice>

### Nonrefundable Advance Payments {/* #nonrefundable-advance-payments */}

<Picture name="lab-paid-up-front" />

Contract research often starts with a check. A laboratory or contract research organization may require a nonrefundable payment up front before it begins work that will take months. Because the money cannot be returned, it is tempting to expense it when paid, but ASC 730-20 does not allow that. A nonrefundable advance payment for goods or services that will be used or rendered in future R&D activities is deferred and capitalized as an asset, then recognized as R&D expense as the goods are delivered or the services are performed.

The asset has to keep earning its place. If the company no longer expects the goods to be delivered or the services to be rendered, for example because it cancels the project or the supplier can no longer perform, it charges the remaining capitalized advance to expense at once.

Suppose that on October 1, Year 1, Bear Co. pays a contract laboratory a nonrefundable \$240,000 to run tests on a new product over the next year. By December 31, the laboratory has performed \$60,000 of the tests. Bear records the payment as an asset and expenses only the work performed:

```journal
Oct 1, Year 1
Dr. Prepaid Research and Development[a] 240,000
Cr. Cash[a] 240,000
```

```journal
Dec 31, Year 1
Dr. Research and Development Expense[x] 60,000
Cr. Prepaid Research and Development[a] 60,000
```

Bear's balance sheet shows \$180,000 of prepaid research and development at December 31, Year 1. The rule changes only the timing: all of the advance becomes expense, either as the tests are run or when Bear stops expecting them.

<MultipleChoice id="MCQ-BAR-00576">

On September 1, Year 1, Kodiak Corp. paid a contract research organization a nonrefundable \$450,000 advance for tests on Kodiak's own research project over the next 18 months. By December 31, Year 1, the organization had performed \$150,000 of the tests, and it expects to finish the rest. Kodiak also paid \$500,000 of salaries to its own research staff in Year 1. What amount should Kodiak report as prepaid research and development in its December 31, Year 1, balance sheet?

- \$0
  > This expenses the advance when it is paid. A nonrefundable advance for services to be rendered in future R&D activities is capitalized and expensed as the services are performed.
- [o] \$300,000
  > The \$450,000 advance less the \$150,000 of tests performed by December 31, which is R&D expense for Year 1.
- \$350,000
  > This expenses the advance evenly over the 18 months (\$450,000 × 4/18 = \$100,000). The advance is expensed as the services are actually performed, \$150,000 in Year 1.
- \$450,000
  > This keeps the whole advance as an asset until the tests are finished. The part of the advance for tests already performed is R&D expense now.

Under ASC 730-20, a nonrefundable advance payment for goods or services to be used or rendered in future R&D activities is deferred and capitalized, then expensed as the goods are delivered or the services are performed. Kodiak expenses the \$150,000 of tests performed in Year 1 and reports the remaining \$450,000 - \$150,000 = \$300,000 as prepaid research and development. The staff salaries are R&D expense and do not affect the prepaid amount.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00577">

In Year 1, Polar Inc. paid a contract research organization a nonrefundable \$400,000 advance for clinical trial services. The organization performed \$120,000 of the services in Year 1 and \$100,000 more before Polar halted the project on June 30, Year 2. Polar does not expect the remaining services to be performed and cannot recover any of the advance. What amount of expense related to the advance should Polar recognize for Year 2?

- \$100,000
  > This expenses only the services performed in Year 2 and keeps the rest of the advance as an asset. When services are no longer expected to be rendered, the remaining capitalized advance is charged to expense.
- \$180,000
  > This writes off the remaining advance but leaves out the \$100,000 of services performed in Year 2 before the project was halted, which is also Year 2 expense.
- [o] \$280,000
  > The \$100,000 of services performed in Year 2 plus the \$180,000 of the advance that will never be used (\$400,000 - \$120,000 - \$100,000).
- \$400,000
  > This charges the whole advance to Year 2. The \$120,000 for services performed in Year 1 was already expensed in Year 1.

The advance was capitalized when paid and expensed as services were performed: \$120,000 in Year 1 and \$100,000 in Year 2. When Polar halted the project, it no longer expected the remaining services to be rendered, so the remaining \$180,000 is charged to expense at once. Year 2 expense is \$100,000 + \$180,000 = \$280,000, and no asset remains.

```drawing
id: FIG-BAR-01185
# Halting the project makes the rest an expense at once
text: A bar. The $400,000 advance: $120,000 (performed in Year 1), $100,000 (performed in Year 2) and $180,000 (never to be performed). Everything after the first part is Year 2 expense.
stack max=400000 The $400,000 advance
- gray 120000 $120,000 ;; Performed in Year 1
- green 100000 $100,000 ;; Performed in Year 2
- green 180000 $180,000 ;; Never to be performed
small Everything after the first part is Year 2 expense.
```

</MultipleChoice>

---

## Costs That Are Not R&D {/* #costs-that-are-not-rd */}

Many activities around a new product look like R&D but are part of commercial production, marketing, or legal work. ASC 730 excludes them, and they are expensed (or capitalized) under other GAAP.

| Activity | Why it is not R&D |
| --- | --- |
| Routine or periodic **quality control testing** during commercial production | Supports ongoing operations |
| **Engineering follow-through** in an early phase of commercial production | Production start-up, not experimentation |
| **Troubleshooting** breakdowns during commercial production | Operations and maintenance |
| Routine design of **tools, jigs, molds, and dies** | Part of manufacturing |
| Designing, building, relocating, or starting up **production facilities or equipment** (other than pilot plants and facilities used only for one R&D project) | Builds production capacity, not new knowledge |
| **Adapting an existing capability** to a particular customer's requirements | Customization within a continuing commercial activity |
| **Seasonal or periodic design changes** and routine efforts to refine an existing product | Sustaining engineering |
| **Legal work** on patent applications or litigation | Legal cost (patent application costs may be capitalized as part of the patent) |
| **Market research and market testing** | Selling and marketing |

<Picture name="conveyor" />

Engineering follow-through and adaptation for a customer are common distractors. If the work applies a known process to production or tailors an existing product for one customer, it is not R&D. The opposite trap is a prototype or a pilot plant: both come before commercial production, so their costs are R&D.

<MultipleChoice id="MCQ-BAR-00578">

Polar Inc. incurred the following costs in Year 2:

| Cost | Amount |
|---|---:|
| Salaries of laboratory staff searching for a new battery material | \$250,000 |
| Designing, building, and testing preproduction prototypes | 180,000 |
| Operating a pilot plant too small for economical commercial production | 120,000 |
| Engineering follow-through in an early phase of commercial production | 90,000 |
| Modifying an existing product to meet one customer's specifications | 70,000 |
| Routine quality control testing of products in commercial production | 45,000 |

What amount should Polar report as research and development expense for Year 2?

- [o] \$550,000
  > The laboratory research (\$250,000), the prototypes (\$180,000), and the pilot plant (\$120,000) all come before commercial production and aim at new knowledge or a new product.
- \$595,000
  > This adds the quality control testing. Routine testing during commercial production supports ongoing operations and is not R&D.
- \$620,000
  > This adds the customer modification. Adapting an existing product to one customer's requirements is part of a continuing commercial activity, not R&D.
- \$640,000
  > This adds the engineering follow-through. Engineering work in an early phase of commercial production is production start-up, not R&D.

ASC 730 covers the search for new knowledge and the work of turning it into a design for a new product or process, up to the start of commercial production: laboratory research, preproduction prototypes, and a pilot plant that is not of a scale economically feasible for commercial production. R&D expense is \$250,000 + \$180,000 + \$120,000 = \$550,000. The other \$205,000 supports production or serves one customer. Polar expenses it too, but as production or contract costs, not as R&D.

```drawing
id: FIG-BAR-01186
# The start of production ends research and development
text: A timeline. A period: Research and development: $550,000. A period: Production: $135,000. Search for a material. Prototypes. Pilot plant. Follow-through. Quality control. Changing a product for one customer, $70,000, is a contract cost.
timeline 0..6
- span green 0..3.6 Research and development: $550,000
- span gray 3.6..6 Production: $135,000
- 0.6 w=300 Search for a material
- 1.8 ^ w=300 Prototypes
- 3 w=300 Pilot plant
- 4.3 ^ w=300 Follow-through
- 5.5 w=300 Quality control
small Changing a product for one customer, $70,000, is a contract cost.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00579">

Kodiak Corp. manufactures industrial pumps. Which of the following Year 2 activities should Kodiak classify as research and development?

- Designing a new factory to produce an approved pump model
  > Designing and building production facilities adds production capacity rather than new knowledge. Only pilot plants and facilities used for a single R&D project are R&D.
- Making a seasonal design change to an existing pump
  > Seasonal or periodic design changes and routine efforts to refine an existing product are sustaining engineering, not R&D.
- Troubleshooting a breakdown on the production line
  > Troubleshooting breakdowns during commercial production is part of operations and maintenance, not R&D.
- [o] Designing molds that involve a new casting technology
  > Designing tools, jigs, molds, and dies that involve new technology is an R&D activity. Only the routine design of such tools is excluded.

ASC 730 covers activities aimed at new knowledge or at turning knowledge into a design for a new product or process. Designing molds around a new casting technology does that. Designing production facilities, seasonal design changes, and troubleshooting on the production line all support commercial production of existing or approved products, so they are excluded from R&D and accounted for under other GAAP.

</MultipleChoice>

---

## Example: Bear Co. Computes R&D Expense {/* #example-bear-co-computes-rd-expense */}

Bear Co. incurs these costs in Year 1 while developing a new product.

| Cost | Amount | In R&D expense? |
| --- | --: | --- |
| Salaries of R&D lab staff | \$400,000 | Yes |
| Materials consumed in experiments | \$120,000 | Yes |
| Equipment bought solely for this project (no alternative future use) | \$250,000 | Yes, full cost |
| Equipment with alternative future use (5-year life, no residual value, used in R&D all year) | \$300,000 | Depreciation only |
| Fees paid to an outside testing laboratory | \$85,000 | Yes |
| Overhead clearly related to R&D | \$60,000 | Yes |
| Quality control testing during regular production | \$45,000 | No |
| Legal fees for a patent application | \$30,000 | No |

Depreciation on the multi-use equipment is \$300,000 / 5 = \$60,000. Total R&D expense is:

| Component | Amount |
| --- | --: |
| R&D salaries | \$400,000 |
| Materials consumed | \$120,000 |
| Equipment with no alternative future use | \$250,000 |
| Depreciation on equipment with alternative future use | \$60,000 |
| Outside testing laboratory | \$85,000 |
| Overhead | \$60,000 |
| **Total R&D expense** | **\$975,000** |

The \$300,000 of multi-use equipment was recorded as equipment when purchased. The R&D entry for the year is:

```journal
Dr. Research and Development Expense[x] 975,000
Cr. Cash[a] 915,000
Cr. Accumulated Depreciation (Equipment)[ca] 60,000
```

The two pieces of equipment show why the alternative future use test matters: the single-use equipment adds \$250,000 to R&D expense this year, while the multi-use equipment adds only \$60,000.

```drawing
id: FIG-BAR-00123
# The costlier machine adds less expense this year
text: Two pieces of equipment that Bear Co. buys in Year 1. The $250,000 of equipment for one project is all research and development expense. Of the $300,000 of equipment with other uses, $60,000 is expense for the year, as depreciation, and $240,000 is still an asset at year-end.
stack max=300000 For one project: $250,000
- dark 250000 $250,000 ;; Expense in Year 1
stack max=300000 With other uses: $300,000
- dark 60000 $60,000 ;; Expense
- green 240000 $240,000 ;; Still an asset
```

<MultipleChoice id="MCQ-BAR-00580">

Panda Industries incurred the following costs in Year 2 while developing a new line of cookware:

| Cost | Amount |
|---|---:|
| Salaries of research and development staff | \$300,000 |
| Materials consumed in experiments | 60,000 |
| Overhead clearly related to research and development | 40,000 |
| Legal fees to file a patent application on the new cookware | 25,000 |
| Market research on consumer demand for the new cookware | 35,000 |
| General corporate administrative costs not clearly related to research | 55,000 |

What amount should Panda report as research and development expense for Year 2?

- [o] \$400,000
  > The R&D salaries, materials consumed, and overhead clearly related to R&D: \$300,000 + \$60,000 + \$40,000.
- \$425,000
  > This adds the legal fees for the patent application. Legal work on patents is a legal cost, not R&D; patent application costs may be capitalized as part of the patent.
- \$435,000
  > This adds the market research. Market research and market testing are selling and marketing activities, not R&D.
- \$455,000
  > This adds the general administrative costs. Only a reasonable allocation of indirect costs clearly related to R&D is included.

R&D expense includes the salaries of the people doing the work, materials consumed, and indirect costs clearly related to R&D: \$300,000 + \$60,000 + \$40,000 = \$400,000. The patent legal fees, the market research, and the general administrative costs are not R&D, even though they relate to the same new product.

</MultipleChoice>

---

## R&D Performed for Others and Funded R&D {/* #rd-performed-for-others-and-funded-rd */}

<Picture name="contract" />

When a company performs R&D **under contract for someone else**, and the other party owns the results, the work is not the company's own R&D. Its costs are contract costs (cost of services) matched with the contract revenue under the revenue guidance, and they are not reported as R&D expense.

A related case is an **R&D funding arrangement** (ASC 730-20), in which outside investors provide money for the company's R&D. The key question is who bears the risk that the project fails:

- If the company is **obligated to repay** the funds regardless of the outcome, the funding is in substance a **borrowing**. The company records a liability for the amount it must repay, and it still charges its R&D costs to **R&D expense** as incurred.
- If the company **does not have to repay** unless the project succeeds (the funders bear the risk), the company is in substance performing R&D **for others**, and it accounts for its obligation as a contract to perform services.

<MultipleChoice id="MCQ-BAR-00581">

In Year 2, Grizzly Inc. worked on its own new-product research and also performed a research project for Bear Co. under a contract. Bear owns the results and pays Grizzly a fixed fee of \$300,000. Grizzly's Year 2 costs were:

| Cost | Own research | Contract for Bear |
|---|---:|---:|
| Personnel | \$260,000 | \$140,000 |
| Materials consumed | 70,000 | 50,000 |
| Depreciation on shared research equipment | 30,000 | 10,000 |
| Equipment bought for the contract only, with no alternative future use | 0 | 40,000 |

What amount should Grizzly report as research and development expense for Year 2?

- \$60,000
  > This subtracts Bear's \$300,000 fee from Grizzly's own R&D. The fee is contract revenue for work Grizzly performs for Bear, not a recovery of Grizzly's R&D costs.
- [o] \$360,000
  > Only Grizzly's own research is R&D: \$260,000 + \$70,000 + \$30,000.
- \$400,000
  > This adds the equipment bought for the contract because it has no alternative future use. That test applies to Grizzly's own R&D; equipment bought for work performed for Bear is a cost of the contract.
- \$600,000
  > This includes the contract costs. R&D that a company performs under contract for another party, which owns the results, is a cost of contract services, not R&D expense.

When a company performs R&D for someone else who owns the results, the work is not its own R&D. Its costs are contract costs matched with the contract revenue under the revenue guidance. Grizzly's R&D expense is its own research, \$260,000 + \$70,000 + \$30,000 = \$360,000. The \$240,000 spent on Bear's project is cost of contract services, matched against the \$300,000 fee.

</MultipleChoice>

### Example: Contract R&D Alongside the Company's Own Projects {/* #example-contract-rd-alongside-the-companys-own-projects */}

In Year 2, Bear Co. runs two of its own projects and performs one project for a client that owns the results and pays a fixed \$200,000.

| Cost | Project Alpha | Project Beta | Client contract |
| --- | --: | --: | --: |
| Personnel | \$200,000 | \$150,000 | \$100,000 |
| Materials consumed | \$50,000 | \$70,000 | \$40,000 |
| Depreciation on shared R&D equipment | \$30,000 | \$20,000 | \$10,000 |
| Equipment with no alternative future use | \$80,000 | \$0 | \$0 |
| Allocated overhead | \$15,000 | \$10,000 | \$5,000 |
| **Total** | **\$375,000** | **\$250,000** | **\$155,000** |

R&D expense includes only Alpha and Beta: \$375,000 + \$250,000 = \$625,000. The \$155,000 for the client is cost of contract services, matched against the \$200,000 of contract revenue.

```journal
Dr. Research and Development Expense[x] 625,000
Cr. Cash[a] 575,000
Cr. Accumulated Depreciation (Equipment)[ca] 50,000
```

```journal
Dr. Cost of Contract Services[x] 155,000
Cr. Cash[a] 145,000
Cr. Accumulated Depreciation (Equipment)[ca] 10,000
```

<MultipleChoice id="MCQ-BAR-00582">

Polar Inc. worked on three research projects in Year 2. Investors provided money for two of them:

| Project | Funding terms | Polar's Year 2 costs |
|---|---|--:|
| Own project | No outside funding | \$400,000 |
| Project Gamma | Investors provided \$350,000, which Polar must repay with interest whether or not the project succeeds | 500,000 |
| Project Delta | Investors provided \$400,000, which Polar repays only if the project succeeds | 300,000 |

What amount should Polar report as research and development expense for Year 2?

- \$400,000
  > This treats both funded projects as R&D performed for others. Polar must repay Gamma's funding whatever the outcome, so Polar bears the risk, the funding is a borrowing, and Gamma's costs are Polar's own R&D.
- \$550,000
  > This nets Gamma's \$350,000 of funding against its \$500,000 of costs. Funding that must be repaid is a liability, not a reduction of R&D expense.
- \$700,000
  > This reverses the risk test. Gamma's investors are repaid regardless of outcome, so Gamma is Polar's own R&D; Delta's investors bear the risk, so Delta is R&D performed for others.
- [o] \$900,000
  > Polar's own project (\$400,000) plus Project Gamma (\$500,000), whose funding is a borrowing because Polar must repay it regardless of the outcome.

Under ASC 730-20, the question is who bears the risk that the project fails. Polar must repay Gamma's investors whatever happens, so the \$350,000 is a liability and Gamma's costs are R&D expense. Delta's investors are repaid only if the project succeeds, so they bear the risk; Polar is performing R&D for them and accounts for Delta as a contract to perform services, not as R&D expense. R&D expense is \$400,000 + \$500,000 = \$900,000.

```drawing
id: FIG-BAR-01187
# Who loses the money if the project fails?
text: A table. Own project, Who loses: Polar; Polar's expense: $400,000. Gamma, Who loses: Polar, which must repay; Polar's expense: 500,000. Delta, Who loses: The investors; Polar's expense: None. Total, Polar's expense: $900,000.
table Project | Who loses | Polar's expense
- Own project | Polar | $400,000
- Gamma | Polar, which must repay | 500,000
- Delta | __The investors__ | None
- (total) Total | | $900,000
[phone]
table Project | Who loses | Expense
- Own | Polar | $400,000
- Gamma | Polar | 500,000
- Delta | __Investors__ | None
- (total) Total | | $900,000
```

</MultipleChoice>

### When Repayment Is Presumed {/* #when-repayment-is-presumed */}

<Picture name="loan" />

The written agreement is not the last word in a funding arrangement. ASC 730-20 looks at substance: a company avoids recording a liability only if the financial risk of the research has really passed to the funders. So even when the contract says the funds are repaid only if the project succeeds, the company is presumed to have an obligation to repay when surrounding conditions make it probable that it will repay regardless of the outcome. Conditions that lead to this presumption include:

1. The company has indicated that it intends to repay all or part of the funds regardless of the outcome.
2. The company would suffer a severe economic penalty if it did not repay, one serious enough that in the normal course of business it would probably choose to pay rather than bear it.
3. A significant related party relationship exists between the company and the funders when the company enters into the arrangement.
4. The company has essentially completed the project before entering into the arrangement.

The presumption can be overcome only by substantial evidence to the contrary. When it applies, the company accounts for the funds as a borrowing: it records a liability and charges its R&D costs to expense as incurred.

Suppose Bear Co. receives \$500,000 from a limited partnership to develop a new adhesive, and the agreement says Bear repays the partners only if the adhesive succeeds. The partnership is controlled by Bear's chief executive, who is also Bear's majority shareholder. That related party relationship creates the presumption that Bear will repay, and nothing rebuts it, so Bear records a liability, and the \$420,000 it spends on the adhesive during the year is R&D expense.

```journal
Dr. Cash[a] 500,000
Cr. Obligation Under R&D Funding Arrangement[l] 500,000
```

```drawing
id: FIG-BAR-00124
# A related funder turns the money into a loan
text: Bear Co. receives $500,000 for a new adhesive from a partnership that its chief executive controls. The agreement asks for repayment only if the adhesive succeeds, but because of the relationship Bear is presumed to repay in any case, so it records a liability.
svg h=330
<picture name="two-partners" x="235" y="176" width="200" height="176" /><text x="235" y="230" text-anchor="middle" font-weight="500">Partnership</text><text class="ax" x="235" y="276" text-anchor="middle"><tspan x="235">Controlled by Bear's</tspan><tspan x="235" dy="42">chief executive</tspan></text>
<picture name="office" x="1485" y="176" width="200" height="176" /><text x="1485" y="230" text-anchor="middle" font-weight="500">Bear Co.</text><text class="ax" x="1485" y="276" text-anchor="middle">Records a liability</text>
<arrow x="420" y="14" width="880" height="84" class="green" text="$500,000 for the adhesive" />
<arrow x="420" y="116" width="880" height="84" class="gray" way="back" text="Presumed repayment" />
[phone]
svg h=506 w=760
<picture name="two-partners" x="178" y="150" width="180" height="150" /><text x="178" y="200" text-anchor="middle" font-weight="500">Partnership</text><text class="ax" x="178" y="244" text-anchor="middle"><tspan x="178">Controlled by Bear's</tspan><tspan x="178" dy="42">chief executive</tspan></text>
<picture name="office" x="605" y="150" width="180" height="150" /><text x="605" y="200" text-anchor="middle" font-weight="500">Bear Co.</text><text class="ax" x="605" y="244" text-anchor="middle">Records a liability</text>
<arrow x="0" y="314" width="760" height="86" class="green" text="$500,000 for the adhesive" />
<arrow x="0" y="416" width="760" height="86" class="gray" way="back" text="Presumed repayment" />
```

<MultipleChoice id="MCQ-BAR-00583">

On July 1, Year 1, with a new process essentially complete, Kodiak Corp. received \$800,000 from unrelated investors under a written agreement to repay them only if the process is commercially successful. No evidence rebuts the presumption that Kodiak will repay. In Year 1, Kodiak spent \$100,000 finishing the process and \$400,000 on other research projects. What amounts should Kodiak report as research and development expense for Year 1 and as a liability at December 31, Year 1, respectively?

- \$400,000; \$0
  > This follows the written terms and treats the arrangement as R&D performed for others. Because Kodiak had essentially completed the project before entering into it, Kodiak is presumed to have an obligation to repay.
- \$400,000; \$800,000
  > This records the liability but treats the cost of finishing the funded process as a contract cost. When the funding is a borrowing, the project is Kodiak's own R&D, and its costs are R&D expense.
- \$500,000; \$0
  > This expenses the project costs but records no liability for the funds. Because repayment is presumed, the \$800,000 is a liability.
- [o] \$500,000; \$800,000
  > Kodiak is presumed to repay, so the \$800,000 is a liability, and all of its R&D costs, \$100,000 + \$400,000, are R&D expense.

A company that had essentially completed the project before entering into a funding arrangement is presumed to have an obligation to repay the funders, whatever the written terms say, unless substantial evidence shows otherwise. Kodiak therefore accounts for the \$800,000 as a borrowing and reports it as a liability. Its own R&D costs, including the \$100,000 spent finishing the funded process, are R&D expense: \$100,000 + \$400,000 = \$500,000.

```drawing
id: FIG-BAR-01188
# The investors came after the risk was gone
text: A timeline. A period: Kodiak takes the risk. A period: $100,000 to finish. July 1: $800,000 arrives: a loan. December 31.
timeline 0..12
- span gray 0..6 Kodiak takes the risk
- span green 6..12 $100,000 to finish
- 6 w=420 July 1 ;; $800,000 arrives: __a loan__
- 12 w=340 December 31
```

</MultipleChoice>

---

## Acquired In-Process R&D {/* #acquired-in-process-rd */}

**In-process R&D (IPR&D)** is a research project that is under way but not finished when it is acquired. Its treatment depends on how it is acquired, so the first question is whether the buyer acquired a **business** (a business combination under ASC 805) or only a group of assets (an asset acquisition). That test, including the screen for deals in which substantially all of the value sits in one asset, is covered in [Business Combinations](../technical-accounting-combinations-and-reporting/business-combinations.md).

| How IPR&D is acquired | Treatment |
| --- | --- |
| In a **business combination** | Recognize as an intangible asset at fair value, whether or not it has an alternative future use. Classify it as **indefinite-lived** until the project is completed or abandoned. |
| In an **asset acquisition**, no alternative future use | Expense immediately as R&D |
| In an **asset acquisition**, with an alternative future use | Capitalize and amortize |

<Picture name="unfinished-invention" />

While IPR&D from a business combination is indefinite-lived, it is not amortized and is tested for impairment at least annually. When the project is **completed**, the asset becomes finite-lived and is amortized over its useful life. When the project is **abandoned**, the carrying amount is written off.

:::warning[Common Trap]

IPR&D acquired in a **business combination** is capitalized even if it has no alternative future use. That is the main exception to the expense-as-incurred rule, and it does not extend to IPR&D bought in an asset acquisition.

:::

<MultipleChoice id="MCQ-BAR-00584">

On January 1, Year 1, Grizzly Inc. acquired Kodiak Biotech in a business combination, recognizing \$600,000 for its in-process research and development project. In an asset acquisition that day, it paid \$200,000 for an unfinished compound with a 4-year useful life that several of its other research programs can use. The project was completed on January 1, Year 2, with a 5-year useful life. Neither asset is impaired or has a residual value, and Grizzly uses the straight-line method. What total carrying amount should Grizzly report for the two assets at December 31, Year 2?

- \$460,000
  > This amortizes Kodiak's project from the acquisition date. While the project was in process, it was an indefinite-lived intangible and was not amortized; amortization began when it was completed.
- \$480,000
  > This expenses the compound. In-process R&D bought in an asset acquisition is expensed only when it has no alternative future use; this compound can be used in other programs, so it is capitalized and amortized.
- [o] \$580,000
  > Kodiak's project, \$600,000 less one year of amortization (\$120,000), plus the compound, \$200,000 less two years of amortization (\$100,000).
- \$700,000
  > This leaves Kodiak's project unamortized after completion. When the project is completed, the asset becomes finite-lived and is amortized over its useful life.

In-process R&D acquired in a business combination is capitalized at fair value as an indefinite-lived intangible until the project is completed or abandoned. Kodiak's project was not amortized in Year 1, and Year 2 amortization is \$600,000 ÷ 5 = \$120,000, leaving \$480,000. In-process R&D bought in an asset acquisition is capitalized when it has an alternative future use, so the compound is amortized at \$200,000 ÷ 4 = \$50,000 a year, leaving \$100,000 after two years. The total is \$480,000 + \$100,000 = \$580,000.

```drawing
id: FIG-BAR-01189
# Only the unfinished project waits to be amortized
text: A table. January 1, Year 1, Project: $600,000; Compound: $200,000. Year 1, Project: 0; Compound: (50,000). Year 2, Project: (120,000); Compound: (50,000). December 31, Year 2, Project: $480,000; Compound: $100,000.
table | Project | Compound
- January 1, Year 1 | $600,000 | $200,000
- Year 1 | __0__ | (50,000)
- Year 2 | (120,000) | (50,000)
- (total) December 31, Year 2 | $480,000 | $100,000
[phone]
table | Project | Compound
- Acquired | $600,000 | $200,000
- Year 1 | __0__ | (50,000)
- Year 2 | (120,000) | (50,000)
- (total) Left | $480,000 | $100,000
```

</MultipleChoice>

### Example: Polar Inc. Acquires a Biotech Company {/* #example-polar-inc-acquires-a-biotech-company */}

Polar Inc. acquires 100% of Kodiak Biotech in a business combination for \$8,000,000 cash. The acquisition-date fair values of the identifiable net assets are:

| Item | Fair value |
| --- | --: |
| Tangible net assets | \$4,500,000 |
| Customer relationships (finite-lived) | \$800,000 |
| IPR&D (a drug in Phase II clinical trials) | \$1,200,000 |
| **Total identifiable net assets** | **\$6,500,000** |

Goodwill is \$8,000,000 - \$6,500,000 = \$1,500,000. If the drug project were left out, its \$1,200,000 would not disappear: it would end up in goodwill, which is whatever the price leaves over. Recognizing it apart shows what Polar Inc. bought.

```journal
Dr. Tangible Net Assets[a] 4,500,000
Dr. Customer Relationships[a] 800,000
Dr. In-Process R&D[a] 1,200,000
Dr. Goodwill[a] 1,500,000
Cr. Cash[a] 8,000,000
```

If the drug is later approved and has a 10-year useful life, Polar Inc. begins amortizing \$1,200,000 / 10 = \$120,000 per year:

```journal
Dr. Amortization Expense[x] 120,000
Cr. Accumulated Amortization (Patent and Technology)[ca] 120,000
```

If instead the project is abandoned, the whole carrying amount is written off:

```journal
Dr. Impairment Loss (IPR&D)[lo] 1,200,000
Cr. In-Process R&D[a] 1,200,000
```

Compare an **asset acquisition**. Suppose Polar Inc. instead bought only the rights to the Phase II drug from Kodiak Biotech for \$1,200,000, with no employees or processes, so the deal is not a business. The drug project has no alternative future use, so its cost is R&D expense on the purchase date, and no goodwill is recorded:

```journal
Dr. Research and Development Expense[x] 1,200,000
Cr. Cash[a] 1,200,000
```

```drawing
id: FIG-BAR-00125
# The same drug project, an asset or an expense
text: Polar Inc. acquires a $1,200,000 drug project in two ways. When it buys the whole company for $8,000,000, the project is an asset, beside $5,300,000 of other net assets and $1,500,000 of goodwill. When it buys the drug rights alone for $1,200,000, the whole cost is research and development expense at once.
stack max=8000000 The whole company: $8,000,000
- green 1200000 $1,200,000 ;; Drug: asset
- gray 5300000 $5,300,000 ;; Other net assets
- dark 1500000 $1,500,000 ;; Goodwill
stack max=8000000 The drug rights alone: $1,200,000
- (hatch) 1200000 $1,200,000 ;; Drug: expense
```

<MultipleChoice id="MCQ-BAR-00585">

In Year 1, Bear Co. acquired Kodiak Biotech in a business combination, including an in-process research and development project with a fair value of \$900,000. In an asset acquisition, it paid \$400,000 for an unfinished drug compound. Neither has an alternative future use. On January 1, Year 1, Bear paid \$250,000 for laboratory equipment, with a 5-year life and no residual value, to use on this and future research projects. What amount should Bear report as research and development expense for Year 1?

- \$50,000
  > This capitalizes the \$400,000 compound as if it had been acquired in a business combination. In-process R&D bought in an asset acquisition with no alternative future use is expensed at once.
- [o] \$450,000
  > The \$400,000 compound, bought outside a business combination with no alternative future use, plus a year's depreciation on the multi-use equipment (\$250,000 ÷ 5 = \$50,000).
- \$650,000
  > This expenses the full \$250,000 cost of the equipment. Equipment with an alternative future use is capitalized, and only its depreciation is R&D expense.
- \$1,350,000
  > This also expenses Kodiak's \$900,000 project. In-process R&D acquired in a business combination is capitalized at fair value as an indefinite-lived intangible, whether or not it has an alternative future use.

Three rules apply. In-process R&D acquired in a business combination is recognized at its \$900,000 fair value as an indefinite-lived intangible asset, tested for impairment until the project is completed (then amortized) or abandoned (then written off). In-process R&D bought in an asset acquisition is expensed at once if it has no alternative future use, so the \$400,000 is R&D expense. Equipment with an alternative future use is capitalized, and its \$50,000 of depreciation for Year 1 is R&D expense. The total is \$400,000 + \$50,000 = \$450,000.

</MultipleChoice>

### Impairment Testing and Costs to Complete {/* #impairment-testing-and-costs-to-complete */}

<Picture name="medicine" />

In-process R&D recognized in a business combination stays on the balance sheet as an indefinite-lived intangible asset while the project is under way, and two more rules govern it in that period.

The first is how it is tested for impairment. Like other indefinite-lived intangibles, the asset is tested at least annually, and sooner if events suggest it may be impaired, such as a failed clinical trial, a competitor's breakthrough, or a cut in the project's budget. The quantitative test is a single step: compare the asset's fair value with its carrying amount, and recognize a loss for any excess of carrying amount over fair value. There is no recoverability step using undiscounted cash flows, as there is for finite-lived assets under ASC 360. The written-down amount becomes the new basis, and the loss is never reversed.

The second is what happens to the work done after the acquisition. Recognizing the acquired project as an asset does not change the accounting for the buyer's own effort. Salaries, materials, and other costs the buyer incurs to continue or complete the project are R&D expense as incurred under ASC 730; they are not added to the asset.

Return to Polar Inc.'s \$1,200,000 drug project. In Year 2, Polar spends \$400,000 on further trials, all R&D expense. At December 31, Year 2, delays in the trials cut the project's fair value to \$900,000, although its undiscounted expected cash flows are still \$2,000,000. Polar recognizes a \$300,000 impairment loss, and the asset's carrying amount becomes \$900,000:

```journal
Dec 31, Year 2
Dr. Impairment Loss (IPR&D)[lo] 300,000
Cr. In-Process R&D[a] 300,000
```

<MultipleChoice id="MCQ-BAR-00586">

Grizzly Inc. recognized \$1,000,000 for an in-process research and development project acquired in a Year 1 business combination, and in Year 2 it spent \$250,000 to continue the project. At December 31, Year 2, the project's fair value is \$600,000 and its undiscounted expected future cash flows are \$1,400,000, and Grizzly will continue it. What impairment loss should Grizzly recognize on the project for Year 2?

- \$0
  > This applies the recoverability step of the ASC 360 model for finite-lived assets. In-process R&D is indefinite-lived, so its fair value is compared directly with its carrying amount.
- [o] \$400,000
  > The carrying amount of \$1,000,000 less the \$600,000 fair value.
- \$650,000
  > This adds the Year 2 costs to the asset (\$1,250,000 - \$600,000). Costs to continue an acquired project are R&D expense as incurred, so the carrying amount stays \$1,000,000.
- \$1,000,000
  > This writes off the whole project as if it had been abandoned. Grizzly will continue the project, so the asset is written down only to its fair value.

In-process R&D acquired in a business combination is an indefinite-lived intangible until the project is completed or abandoned, and it is tested for impairment by comparing its fair value with its carrying amount, with no recoverability step. The \$250,000 spent in Year 2 is R&D expense, so the carrying amount is still \$1,000,000. The impairment loss is \$1,000,000 - \$600,000 = \$400,000, and \$600,000 becomes the asset's new basis.

```drawing
id: FIG-BAR-01190
# Large cash flows do not save the project
text: Columns. Carrying amount: $1,000,000. Fair value: $600,000. Undiscounted cash flows: $1,400,000. The loss is the gap between the first two, $400,000.
columns h=360 $
- Carrying // amount | 1000000
- green Fair value | 600000
- Undiscounted // cash flows | 1400000
small The loss is the gap between the first two, $400,000.
[phone]
table December 31, Year 2 |
- Carrying amount | $1,000,000
- Fair value | (600,000)
- (total) Loss | $400,000
small The undiscounted cash flows of $1,400,000 are not part of the test.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00587">

On January 1, Year 1, Panda Industries recognized \$750,000 in a business combination for an in-process research and development project with no alternative future use. During Year 1, it spent \$200,000 to complete the project, which was finished on December 31. The resulting technology has a 5-year useful life with no residual value. What amount should Panda report as the carrying amount of the technology in its December 31, Year 1, balance sheet?

- \$0
  > This applies the asset acquisition rule and expenses the project because it has no alternative future use. In-process R&D acquired in a business combination is capitalized whether or not it has an alternative future use.
- \$600,000
  > This amortizes the project from the acquisition date (\$750,000 ÷ 5). In-process R&D is not amortized while the project is under way; amortization begins when the project is completed on December 31.
- [o] \$750,000
  > The acquisition-date fair value of the project, with no amortization yet because it was completed on the last day of Year 1.
- \$950,000
  > This adds the \$200,000 spent to complete the project. Costs incurred after the acquisition to continue or complete the project are R&D expense as incurred.

Panda recognized the project at its \$750,000 fair value as an indefinite-lived intangible asset, so it was not amortized during Year 1. The \$200,000 Panda spent to finish the project is R&D expense, not part of the asset. The project became a finite-lived asset when it was completed on December 31, Year 1, so amortization of \$750,000 ÷ 5 = \$150,000 a year begins in Year 2. The carrying amount at December 31, Year 1, is \$750,000.

```drawing
id: FIG-BAR-01191
# Amortization waits until the project is finished
text: A timeline. A period: Not yet. A period: $150,000 a year for 5 years. January 1, Year 1: $750,000. December 31: Finished: $750,000. End of Year 6: $0. The $200,000 spent to finish it is expense in Year 1.
timeline 0..6
- span gray 0..1 Not yet
- span green 1..6 $150,000 a year for 5 years
- 0 w=340 January 1, Year 1 ;; $750,000
- 1 ^ w=340 December 31 ;; Finished: __$750,000__
- 6 w=340 End of Year 6 ;; $0
small The $200,000 spent to finish it is expense in Year 1.
```

</MultipleChoice>

### In-Process R&D Bought with Other Assets {/* #in-process-rd-bought-with-other-assets */}

<Picture name="lab-bundle-price" />

An asset acquisition rarely brings a single asset. A buyer may pay one price for a research project together with laboratory equipment and a patent on a finished process, and the deal is still an asset acquisition if the group is not a business. An asset acquisition is measured at cost: the consideration paid plus the transaction costs, such as legal and appraisal fees. That total cost is allocated to the assets acquired in proportion to their relative fair values, and no goodwill arises, even when the price exceeds the total fair value. The in-process R&D then follows the rule in the table above: the cost allocated to it is R&D expense at once if the project has no alternative future use.

Suppose Polar Inc. pays \$2,900,000 plus \$100,000 of legal fees for a group of assets that is not a business. The fair values are \$750,000 for equipment, \$500,000 for a patent, and \$1,250,000 for a research project with no alternative future use, \$2,500,000 in all. Each asset receives 120% of its fair value (\$3,000,000 ÷ \$2,500,000):

```journal
Dr. Equipment[a] 900,000
Dr. Patent[a] 600,000
Dr. Research and Development Expense[x] 1,500,000
Cr. Cash[a] 3,000,000
```

```drawing
id: FIG-BAR-00126
# Each asset costs 120% of its fair value
text: The assets that Polar Inc. buys together for $3,000,000, at their fair values and at the cost each receives. The equipment has a fair value of $750,000 and receives $900,000. The patent, at $500,000, receives $600,000. The research project, at $1,250,000, receives $1,500,000, which is expense at once. The fair values come to $2,500,000.
columns h=360 $
- (legend) gray Fair value
- (legend) green Share of the cost
- Equipment | 750000 | 900000
- Patent | 500000 | 600000
- Research project | 1250000 | 1500000
[phone]
table Asset | Fair value | Cost
- Equipment | $750,000 | $900,000
- Patent | 500,000 | 600,000
- Research project | 1,250,000 | 1,500,000
- (total) Total | $2,500,000 | $3,000,000
```

<MultipleChoice id="MCQ-BAR-00588">

Kodiak Corp. paid \$2,880,000 in cash and \$120,000 of legal and appraisal fees to buy a group of assets from a biotech company. The group is not a business. The acquisition-date fair values of the assets were:

| Asset | Fair value |
|---|---:|
| Laboratory equipment | \$400,000 |
| Patent on a finished manufacturing process | 400,000 |
| In-process research project with no alternative future use | 1,600,000 |

What amount should Kodiak report as research and development expense from the acquisition?

- \$0
  > This capitalizes the project as if it had been acquired in a business combination. In-process R&D bought in an asset acquisition is expensed at once when it has no alternative future use.
- \$1,600,000
  > This expenses the project's fair value and leaves the excess of cost over fair value unallocated, as if it were goodwill. An asset acquisition gives rise to no goodwill; the whole cost is allocated by relative fair value.
- \$1,920,000
  > This leaves out the legal and appraisal fees (\$2,880,000 ÷ \$2,400,000 = 120%). Transaction costs are part of the cost of an asset acquisition.
- [o] \$2,000,000
  > The total cost of \$3,000,000 is 125% of the \$2,400,000 total fair value, so the project receives \$1,600,000 × 125%, all of it R&D expense.

An asset acquisition is measured at cost, including transaction costs: \$2,880,000 + \$120,000 = \$3,000,000. The cost is allocated by relative fair value, \$3,000,000 ÷ \$2,400,000 = 125% of each asset's fair value, and no goodwill is recognized. The equipment and the patent are capitalized at \$500,000 each, and the \$2,000,000 allocated to the in-process project, which has no alternative future use, is R&D expense.

</MultipleChoice>

---

## Presentation and Summary {/* #presentation-and-summary */}

<Picture name="microscope-on-books" />

Total R&D expense is shown on the face of the income statement or disclosed in the notes for each period. Equipment with an alternative future use is reported in property, plant, and equipment, and acquired IPR&D is a separate intangible asset until the project is completed or abandoned.

| Question | Answer |
| --- | --- |
| General rule for R&D costs? | Expense as incurred |
| Equipment or intangible with no alternative future use? | Expense the full cost immediately |
| Equipment or intangible with an alternative future use? | Capitalize; the period's depreciation or amortization is R&D expense |
| R&D performed under contract for others? | Cost of contract services, not R&D expense |
| Funded R&D the company must repay regardless of outcome? | Liability for the repayment; costs are still R&D expense |
| IPR&D acquired in a business combination? | Capitalize at fair value as indefinite-lived until completed or abandoned |
| IPR&D acquired in an asset acquisition, no alternative future use? | Expense immediately |
| Prototypes, pilot plants, tools involving new technology? | R&D expense |
| Quality control, engineering follow-through, patent legal fees? | Not R&D |

<MultipleChoice id="MCQ-BAR-00589">

At December 31, Year 2, Polar Inc. holds laboratory equipment that it uses in several research projects. It also holds an in-process research and development project that it acquired in a business combination and that is still under way. How should Polar report the equipment and the project in its balance sheet, respectively?

- [o] Property, plant, and equipment; a separate intangible asset
  > Equipment with an alternative future use is capitalized and reported with property, plant, and equipment, and acquired in-process R&D is a separate intangible asset until the project is completed or abandoned.
- Property, plant, and equipment; included in goodwill
  > In-process R&D acquired in a business combination is an identifiable intangible asset, recognized at fair value apart from goodwill.
- Not an asset, because it was expensed; a separate intangible asset
  > Equipment is expensed in full only when it has no alternative future use. Equipment used in several research projects is capitalized, and only its depreciation is R&D expense.
- Property, plant, and equipment; not an asset, because it was expensed
  > In-process R&D acquired in a business combination is capitalized even if it has no alternative future use. Immediate expensing applies to in-process R&D bought in an asset acquisition with no alternative future use.

Few R&D items reach the balance sheet. Equipment with an alternative future use is reported in property, plant, and equipment, and its depreciation is R&D expense. In-process R&D acquired in a business combination is a separate intangible asset, not part of goodwill, until the project is completed (then amortized) or abandoned (then written off).

</MultipleChoice>

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00590">

Grizzly Inc. incurred the following costs in Year 1:

| Cost | Amount |
|---|---:|
| Coding a software product to sell, before technological feasibility | \$150,000 |
| Coding the software product after technological feasibility, before general release | 200,000 |
| Designing, building, and testing preproduction prototypes of a new sensor | 120,000 |
| Equipment built for the sensor project only, with no alternative future use and a 4-year physical life | 80,000 |
| Legal fees to defend Grizzly's existing patents | 40,000 |

What amount should Grizzly report as research and development expense for Year 1?

- \$200,000
  > This capitalizes the coding before technological feasibility. For software to be sold, costs incurred before feasibility are R&D expense; only the later costs are capitalized under ASC 985-20.
- \$230,000
  > This leaves out the prototypes. Designing, building, and testing preproduction prototypes comes before commercial production, so it is R&D.
- \$290,000
  > This depreciates the equipment over its 4-year physical life (\$20,000). Equipment with no alternative future use is R&D expense in full when acquired.
- [o] \$350,000
  > The software coding before technological feasibility, the prototypes, and the single-use equipment: \$150,000 + \$120,000 + \$80,000.

R&D costs are expensed as incurred, and only a few related costs reach the balance sheet. Software coding after technological feasibility is capitalized under ASC 985-20, but the \$150,000 before feasibility is R&D. Prototypes are a classic R&D activity, and equipment with no alternative future use is expensed in full. Legal work on patents is not R&D. R&D expense is \$150,000 + \$120,000 + \$80,000 = \$350,000.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00591">

Polar Inc. explores for and produces oil and gas, and its laboratory develops new battery technology. Polar incurred the following costs in Year 2:

| Cost | Amount |
|---|---:|
| Geological and geophysical studies to find new oil and gas reserves | \$500,000 |
| Salaries of laboratory staff researching new battery chemistry | 300,000 |
| Designing jigs that involve a new battery assembly technology | 90,000 |
| Routine design of dies for an existing battery model | 40,000 |
| Laboratory building used for all of Polar's battery research, bought January 1, Year 2, with a 20-year life and no residual value | 1,200,000 |

What amount should Polar report as research and development expense for Year 2?

- [o] \$450,000
  > The laboratory salaries, the jig design involving new technology, and a year's depreciation on the laboratory building: \$300,000 + \$90,000 + \$60,000.
- \$490,000
  > This adds the routine die design. Designing tools, jigs, molds, and dies is R&D only when it involves new technology; routine design is part of manufacturing.
- \$950,000
  > This adds the geological and geophysical studies. Activities unique to the extractive industries, such as oil and gas exploration, are outside ASC 730.
- \$1,590,000
  > This expenses the full cost of the building. A facility used in all of Polar's research has an alternative future use, so it is capitalized and only its depreciation (\$1,200,000 ÷ 20 = \$60,000) is R&D expense.

ASC 730 excludes activities unique to the extractive industries, so the exploration studies are accounted for under the oil and gas rules. Within the battery work, laboratory research and the design of tools involving new technology are R&D, while routine die design is not. The laboratory building has an alternative future use, so only its \$60,000 of depreciation is R&D expense. The total is \$300,000 + \$90,000 + \$60,000 = \$450,000.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00592">

In Year 2, Panda Industries paid its engineers salaries of \$800,000. They spent 50% of their time designing and testing preproduction prototypes, 30% on engineering follow-through in an early phase of commercial production, and 20% on routine quality control testing during commercial production. Depreciation of \$100,000 on their building is allocated by their time, and materials consumed in the prototypes cost \$60,000. What amount should Panda report as research and development expense for Year 2?

- \$460,000
  > This leaves out the building depreciation. R&D includes a reasonable allocation of indirect costs clearly related to it, here 50% of the \$100,000.
- [o] \$510,000
  > Half of the salaries (\$400,000) and of the depreciation (\$50,000) for the prototype work, plus the \$60,000 of materials consumed.
- \$690,000
  > This adds the quality control share of salaries and depreciation (\$160,000 + \$20,000). Routine quality control testing during commercial production supports operations and is not R&D.
- \$780,000
  > This adds the engineering follow-through share of salaries and depreciation (\$240,000 + \$30,000). Engineering follow-through in an early phase of commercial production is not R&D.

Only the prototype work is R&D. Its share of salaries is \$800,000 × 50% = \$400,000, its share of the building depreciation is \$100,000 × 50% = \$50,000, and the materials it consumed cost \$60,000, for a total of \$510,000. Engineering follow-through and quality control testing support commercial production, so their shares are production costs, not R&D.

```drawing
id: FIG-BAR-01192
# Half of the engineers' time is research and development
text: A bar. Salaries and depreciation: $900,000: $450,000 (prototypes, 50%), $270,000 (follow-through, 30%) and $180,000 (quality control, 20%). The prototypes' materials add $60,000, for $510,000 in all.
stack max=900000 Salaries and depreciation: $900,000
- green 450000 $450,000 ;; Prototypes, 50%
- gray 270000 $270,000 ;; Follow-through, 30%
- gray 180000 $180,000 ;; Quality control, 20%
small The prototypes' materials add $60,000, for $510,000 in all.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00593">

Bear Co. incurred the following research costs in Year 2:

| Cost | Amount |
|---|---:|
| Salaries of Bear's research staff working on Bear's own projects | \$400,000 |
| Fees paid to a university for research on one of Bear's own projects | 150,000 |
| Costs of research Bear performed for Polar Inc. under a contract; Polar owns the results | 200,000 |

Polar paid Bear a fixed fee of \$250,000 for the contract research. What amount should Bear report as research and development expense for Year 2?

- \$300,000
  > This subtracts Polar's \$250,000 fee from Bear's own R&D. The fee is revenue from the contract, matched with the contract costs, not a recovery of Bear's R&D.
- \$400,000
  > This leaves out the university's fees. Contract services that outside parties perform for the entity's own R&D are R&D expense.
- [o] \$550,000
  > Bear's own research staff and the university's work on Bear's project: \$400,000 + \$150,000.
- \$750,000
  > This adds the research Bear performed for Polar. R&D performed under contract for another party that owns the results is a cost of contract services, not R&D expense.

Who owns the results decides the treatment. Research that others perform for Bear's own projects is Bear's R&D, so the university's fees are R&D expense along with Bear's staff salaries: \$400,000 + \$150,000 = \$550,000. Research Bear performs for Polar, which owns the results, is a contract cost matched with the \$250,000 of contract revenue.

```drawing
id: FIG-BAR-01193
# The owner of the results has the research expense
text: A table. Bear's staff, Who owns the results: Bear; Bear's expense: $400,000. The university, Who owns the results: Bear; Bear's expense: 150,000. Bear's staff, Who owns the results: Polar; Bear's expense: None. Total, Bear's expense: $550,000.
table Who does the work | Who owns the results | Bear's expense
- Bear's staff | Bear | $400,000
- The university | __Bear__ | 150,000
- Bear's staff | __Polar__ | None
- (total) Total | | $550,000
[phone]
table Work by | Owned by | Expense
- Bear | Bear | $400,000
- University | __Bear__ | 150,000
- Bear | __Polar__ | None
- (total) Total | | $550,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00594">

On January 1, Year 1, Kodiak Corp. recognized two in-process research and development projects in a business combination: Project North at \$900,000 and Project South at \$400,000. In Year 2, it abandoned Project South and spent \$150,000 to complete Project North. The North technology, completed on July 1, Year 2, has a 5-year useful life with no residual value. What total carrying amount should Kodiak report for the two projects in its December 31, Year 2, balance sheet?

- [o] \$810,000
  > Project North less six months of amortization (\$900,000 ÷ 5 × 6/12 = \$90,000); Project South was written off when it was abandoned.
- \$900,000
  > This leaves Project North unamortized after completion. When a project is completed, the asset becomes finite-lived and is amortized over its useful life.
- \$945,000
  > This adds the \$150,000 spent to complete Project North and amortizes \$1,050,000. Costs incurred after the acquisition to complete a project are R&D expense.
- \$1,210,000
  > This keeps Project South on the books. When a project is abandoned, its carrying amount is written off.

In-process R&D acquired in a business combination is an indefinite-lived intangible until the project is completed or abandoned. Project North was not amortized until July 1, Year 2, and then was amortized for six months: \$900,000 ÷ 5 × 6/12 = \$90,000, leaving \$810,000. The \$150,000 spent to complete it is R&D expense. Project South's \$400,000 was written off when Kodiak abandoned it. The total carrying amount is \$810,000.

```drawing
id: FIG-BAR-01194
# One project is written off, and the other is in use
text: A running total: Both projects, $1,300,000; South, abandoned, minus $400,000; North, half of a year, minus $90,000; end of Year 2, $810,000.
bridge h=360 $
- (start) Both projects | 1300000
- South, // abandoned | -400000
- North, half // of a year | -90000
- (total) End of // Year 2 | 810000
[phone]
table | Amount
- Both projects | $1,300,000
- South, abandoned | (400,000)
- North, half of a year | (90,000)
- (total) End of Year 2 | $810,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00595">

Panda Industries charges all of its research and development costs to expense as incurred. Which of the following must Panda disclose in its financial statements for each period for which it presents an income statement?

- [o] The total R&D costs charged to expense
  > ASC 730 requires disclosure of the total research and development costs charged to expense in each period for which an income statement is presented.
- R&D costs capitalized as assets during the period
  > R&D costs within ASC 730 are expensed as incurred, so there is no capitalized amount to disclose. Items with an alternative future use are reported as ordinary assets.
- Expected future revenue from each R&D project
  > ASC 730 does not require a forecast of revenue from research projects. The future benefits of R&D are too uncertain to measure, which is why the costs are expensed.
- Research costs and development costs separately
  > Research and development are accounted for the same way, and the required disclosure is a single total of R&D costs charged to expense.

Because R&D costs are expensed as incurred, the balance sheet says little about a company's research effort. ASC 730 fills the gap with one disclosure: the total research and development costs charged to expense for each period for which an income statement is presented, shown on the face of the income statement or in the notes.

</MultipleChoice>
