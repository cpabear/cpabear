---
uid: reg-reviewing-a-depreciation-schedule
description: "A review exercise: find and correct the errors in a company's tax depreciation schedule. Free REG chapter with practice questions."
---

# Review Exercise: Depreciation Schedule

<Picture name="exhibits" />

A depreciation schedule holds many of the judgment calls on a business return. Every asset on it carries a cost, a placed-in-service date, a recovery period, a convention, and often an election, and a mistake in any of them changes the deduction this year and in later years. Tax software computes flawlessly from whatever it is given, so the errors that survive are input errors: land coded as a building, a used asset coded as ineligible for bonus depreciation, a vehicle with no mileage, a date copied from the wrong document.

That is why the REG blueprint includes two cost recovery tasks at the **Analysis** skill level: "Review a tax depreciation and amortization schedule for the current year and supporting documentation, including any source data used to create the schedule, to determine the completeness and accuracy of the expense amounts deducted for tax purposes," and "Review and resolve discrepancies identified by automated diagnostic and validation checks to ensure the completeness and accuracy of the depreciation and amortization expense reported on a tax return based on the source data used to prepare the return." Both rest on three **Application** tasks: calculating MACRS depreciation with the right recovery period and convention, determining which property is eligible for bonus depreciation or a Section 179 deduction, and calculating amortization of intangibles. A task-based simulation can hand you a fixed-asset schedule, invoices, a mileage log, and a list of software messages, and ask which deductions are wrong and by how much.

<Picture name="notes" />

This chapter works a full exercise for Kodiak Coffee Inc., a C corporation, for tax year 2026: source data, a draft schedule prepared by someone else, the software's messages, and a worked solution with the corrected schedule and Form 4562. A checklist, exam tips, and a summary close the chapter. The exercise applies the review method and the quick reference in [How to Review a Depreciation Schedule](./how-to-review-a-depreciation-schedule.md), including the 2026 indexed amounts given under [Recovery Periods and Eligibility](./how-to-review-a-depreciation-schedule.md#recovery-periods-and-eligibility), so read that chapter first. The rules themselves are taught in [Cost Recovery, Depreciation, and Amortization](./cost-recovery-depreciation-and-amortization.md); this chapter applies them.

---

## Exercise: Kodiak Coffee Inc. {/* #exercise-kodiak-coffee-inc */}

{/* #EX-REG-00001 */}

Kodiak Coffee Inc. is a calendar-year C corporation that roasts coffee and sells it wholesale to cafes and grocers. Its roasting and handling equipment is 7-year property (asset class 20.4, manufacture of other food products). Kodiak deducts all of its depreciation on Form 1120, line 20; none is included in cost of goods sold. Its controller prepared the 2026 depreciation schedule, and you are the reviewer.

### Source Data {/* #source-data */}

The assets carried forward from the 2025 schedule all used the half-year convention:

| Asset | Placed in service | Cost | Bonus claimed | MACRS basis |
|---|---|---:|---:|---:|
| Office furniture (7-year) | March 2024 | \$50,000 | \$30,000 | \$20,000 |
| Computers (5-year) | June 2024 | \$40,000 | \$24,000 | \$16,000 |
| Roaster (7-year) | May 2023 | \$200,000 | \$160,000 | \$40,000 |

<Picture name="filing-cabinet" />

Notes from the client file for 2026:

1. **Roaster sale.** Kodiak sold the 2023 roaster to a used-equipment dealer on December 15, 2026, and the book fixed-asset register shows it as retired. The sale is correctly reported on Form 4797.
2. **SUV.** Kodiak bought a new crossover SUV with a gross vehicle weight rating of 5,200 pounds for \$52,000 in February 2026. It is driven by Kodiak's president, who owns all of its stock. The written mileage log shows 20,000 miles for the year: 14,000 for business and 6,000 for commuting and personal trips.
3. **Warehouse.** On April 15, 2026, Kodiak closed on a warehouse built in 1998 for \$1,500,000. An appraisal allocates \$300,000 of the price to the land and \$1,200,000 to the building.
4. **Office build-out.** Contractor invoices show \$240,000 for interior walls, ceilings, lighting, and flooring for new offices inside the warehouse, with no enlargement, elevator, or structural work. The offices were placed in service in November 2026.
5. **Forklift.** In June 2026, Kodiak bought a used forklift from an unrelated equipment dealer for \$40,000. Kodiak had never used it before.
6. **Customer list.** Kodiak signed a letter of intent in January 2026 to buy the wholesale customer list of Sun Bear Roasters, a retiring competitor, and paid a \$20,000 deposit. The purchase closed on August 3, 2026, for a total price of \$180,000.
7. **Roasting line.** Kodiak signed a written binding contract for a new roasting line on December 10, 2024. The contract has no cancellation clause. The line was installed and placed in service in November 2026 at a cost of \$500,000, and Kodiak elected to expense \$300,000 of it under Section 179, about the amount of taxable income it projected for the year.
8. **Elections and income.** Kodiak did not elect out of bonus depreciation for any class of property in 2026. Its taxable income before depreciation, amortization, and the Section 179 deduction is \$640,000, and it has no net operating loss carryforward, charitable contributions, or dividends received.

<MultipleChoice id="MCQ-REG-00371">

In April 2026, Bear Co. buys a new SUV with a gross vehicle weight rating of 5,800 pounds for \$48,000. Its president, a 30% shareholder, logs 20,000 miles in it in 2026: 15,000 for business and the rest for commuting and personal trips. Bear makes no Section 179 election and does not elect out of bonus depreciation. The first-year cap for a passenger automobile is \$20,300 with bonus depreciation and \$12,300 without it, and the first-year MACRS rate for 5-year property is 20%. What is Bear's 2026 depreciation deduction for the SUV?

- \$7,200
  > This applies only regular MACRS, 20% of the \$36,000 business-use basis. Business use is more than 50% and Bear did not elect out, so bonus depreciation applies.
- [o] \$15,225
  > Bonus depreciation on the \$36,000 business-use basis is more than the cap, so the cap controls, reduced to the 75% business-use share: \$20,300 × 75%.
- \$20,300
  > This applies the full cap without reducing it for personal use. The cap is multiplied by the business-use percentage.
- \$36,000
  > This deducts the whole business-use basis with no cap. A vehicle with a gross vehicle weight rating of 6,000 pounds or less is a passenger automobile, so the cap applies.

The log shows 15,000 ÷ 20,000 = 75% business use, and because the president owns more than 5% of Bear, the commuting and personal miles cannot count as business use. Business use is more than 50%, so the SUV qualifies for bonus depreciation on its business-use basis of \$48,000 × 75% = \$36,000. At 5,800 pounds it is a passenger automobile, so the first-year cap of \$20,300, reduced to \$20,300 × 75% = \$15,225, limits the deduction.

```drawing
id: FIG-REG-00955
# The president's personal miles shrink the cap too
text: Bars to compare. Bonus on the business part: $36,000: $36,000 (75% of $48,000). The cap: $20,300: $15,225 (75%: deductible).
stack max=36000 Bonus on the business part: $36,000
- gray 36000 $36,000 ;; 75% of $48,000
stack max=36000 The cap: $20,300
- green 15225 __$15,225__ ;; 75%: deductible
- (hatch) 5075
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00372">

In February 2026, Cub Bakery Inc., a calendar-year corporation, signed a letter of intent to buy the wholesale customer list of a retiring competitor and paid a \$25,000 deposit. The purchase closed on September 10, 2026, for a total price of \$270,000, including the deposit. The draft depreciation schedule amortizes the list from February. What is Cub's 2026 amortization deduction for the customer list?

- [o] \$6,000
  > The list is amortized at \$1,500 a month from September, the month the purchase closed, through December: 4 months.
- \$9,000
  > This takes half a year, as if the half-year convention applied. Section 197 intangibles are amortized monthly from the month they are acquired, with no convention.
- \$16,500
  > This starts amortization in February, the month of the letter of intent and the deposit, as the draft did. The list is acquired when the purchase closes.
- \$18,000
  > This claims a full year of amortization, \$270,000 ÷ 15. Amortization starts in the month the intangible is acquired, so 2026 gets only 4 months.

A customer list is a Section 197 intangible, amortized straight-line over 180 months beginning with the month it is acquired. The \$270,000 cost, which includes the deposit, gives \$270,000 ÷ 180 = \$1,500 a month. Cub acquired the list when the purchase closed on September 10, so it amortizes September through December: \$1,500 × 4 = \$6,000. Only the purchase agreement shows this; the reviewer corrects the start month on the schedule.

```drawing
id: FIG-REG-00956
# Seven months of the draft came before the purchase
text: A timeline. February: Letter of intent, deposit. September 10: The purchase closes. A period: 4 months: $6,000.
timeline 0..12 pad=0
- 1.5 w=420 February ;; Letter of intent, deposit
- 8.3 w=420 September 10 ;; The purchase closes
- span green 8..12 4 months: $6,000
- year gray 0..12 2026
```

</MultipleChoice>

### Draft Schedule {/* #draft-schedule */}

| No. | Asset | In service | Cost | As prepared | 2026 deduction |
|---:|---|---|---:|---|---:|
| 1 | Office furniture | Mar 2024 | \$50,000 | 7-year, HY | \$3,498 |
| 2 | Computers | Jun 2024 | \$40,000 | 5-year, HY | \$3,072 |
| 3 | Roaster (2023) | May 2023 | \$200,000 | 7-year, HY | \$4,996 |
| 4 | SUV | Feb 2026 | \$52,000 | 5-year, HY, 100% bonus, capped | \$20,300 |
| 5 | Warehouse building | Apr 2026 | \$1,200,000 | 39-year, HY | \$15,385 |
| 6 | Land, warehouse site | Apr 2026 | \$300,000 | 39-year, HY | \$3,846 |
| 7 | Office build-out (QIP) | Nov 2026 | \$240,000 | 15-year, HY, 100% bonus | \$240,000 |
| 8 | Forklift (used) | Jun 2026 | \$40,000 | 7-year, HY | \$5,716 |
| 9 | Customer list | Jan 2026 | \$180,000 | Section 197, 180 months | \$12,000 |
| 10 | Roasting line | Nov 2026 | \$500,000 | 7-year, HY; Section 179 \$300,000; 20% bonus | \$362,864 |
| | **Total** | | **\$2,802,000** | | **\$671,677** |

The roasting line's \$362,864 is the \$300,000 Section 179 deduction, a 20% bonus of \$40,000 on the remaining \$200,000, and \$22,864 of MACRS on the last \$160,000.

| Draft Form 4562 and Form 1120 | Amount |
|---|---:|
| Form 4562, line 11, business income limitation | \$640,000 |
| Form 4562, line 12, Section 179 expense deduction | \$300,000 |
| Form 4562, line 14a, special depreciation allowance | \$280,000 |
| Form 4562, line 17, MACRS on assets placed in service before 2026 | \$11,566 |
| Form 4562, line 19c, 7-year property | \$28,580 |
| Form 4562, line 19j, nonresidential real property | \$19,231 |
| Form 4562, line 21, listed property | \$20,300 |
| **Form 4562, line 22, total (Form 1120, line 20)** | **\$659,677** |
| Form 4562-B, line 3, amortization (in Form 1120, line 26) | \$12,000 |
| Form 1120, line 28, taxable income before NOL and special deductions | (\$31,677) |

<MultipleChoice id="MCQ-REG-00373">

Under a written binding contract signed on November 15, 2024, Panda Industries bought a new machine, 7-year property, for \$400,000 and placed it in service in June 2026, its only addition for the year. It expenses \$100,000 under Section 179, within both limits, and does not elect out of bonus depreciation. The first-year MACRS rate under the half-year convention is 14.29%. What is Panda's total 2026 deduction for the machine?

- [o] \$194,296
  > Section 179 takes \$100,000 first, bonus depreciation takes 20% of the remaining \$300,000, or \$60,000, and MACRS applies to the last \$240,000: \$34,296.
- \$202,870
  > This applies MACRS to \$300,000 without first subtracting the \$60,000 of bonus depreciation. Bonus depreciation reduces the basis that MACRS depreciates.
- \$211,438
  > This takes the 20% bonus on the full \$400,000 before Section 179. Section 179 comes first, and bonus depreciation applies only to the basis left after it.
- \$400,000
  > This uses the 100% bonus rate. Property bought under a binding contract signed before January 20, 2025, is acquired on the contract date, so it gets 20% when placed in service in 2026.

Because Panda signed the binding contract before January 20, 2025, the machine was acquired then, and the old phase-down schedule gives it a 20% bonus rate when placed in service in 2026. The provisions apply in order. Section 179 expenses \$100,000, leaving \$300,000. Bonus depreciation is 20% × \$300,000 = \$60,000, leaving \$240,000. MACRS for the first year is \$240,000 × 14.29% = \$34,296. The total is \$100,000 + \$60,000 + \$34,296 = \$194,296.

```drawing
id: FIG-REG-00957
# Each rule works on what the one before it left
text: A running total: Cost, $400,000; Section 179, minus $100,000; bonus, 20%, minus $60,000; MACRS, 14.29%, minus $34,296; for later years, $205,704. Panda deducts $194,296 in 2026.
bridge h=380 $
- (start) Cost | 400000
- Section 179 | -100000
- Bonus, 20% | -60000
- MACRS, // 14.29% | -34296
- (total) For later // years | 205704
small Panda deducts $194,296 in 2026.
[phone]
table | Amount
- Cost | $400,000
- Section 179 | (100,000)
- Bonus, 20% | (60,000)
- MACRS, 14.29% | (34,296)
- (total) For later years | $205,704
small Panda deducts $194,296 in 2026.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00374">

Sun Bear Foods Inc.'s only 2026 additions are \$100,000 of new 7-year machinery, placed in service in February, and \$150,000 of qualified improvement property, placed in service in November. It makes no Section 179 election and elects out of bonus depreciation for 7-year but not 15-year property. First-year MACRS rates for 7-year property are 14.29% under the half-year convention and, under the mid-quarter convention, 25.00% for the first quarter and 3.57% for the fourth. What is Sun Bear's 2026 depreciation deduction for the machinery?

- \$3,570
  > This applies the fourth-quarter rate to the machinery. Under the mid-quarter convention, each asset uses the rate for the quarter it was placed in service, and the machinery went into service in the first quarter.
- \$14,290
  > This subtracts the bonus depreciation on the qualified improvement property before the 40% test, which leaves no fourth-quarter basis. The test uses basis before bonus depreciation.
- [o] \$25,000
  > The fourth quarter holds \$150,000 of the \$250,000 of basis, 60%, so the mid-quarter convention applies, and machinery placed in service in the first quarter gets 25.00%.
- \$28,571
  > This claims a full year of 200% declining balance depreciation, \$100,000 × 2/7, as if no convention applied. Every MACRS asset uses a convention in its first year.

Qualified improvement property is 15-year property, not nonresidential real property, so it counts in the 40% test, at its basis before bonus depreciation. The fourth quarter holds \$150,000 ÷ (\$100,000 + \$150,000) = 60% of the basis, more than 40%, so the mid-quarter convention applies to all property placed in service during the year other than residential rental and nonresidential real property. The machinery, placed in service in the first quarter, gets 25.00%: \$100,000 × 25.00% = \$25,000. The qualified improvement property is fully deducted by bonus depreciation.

</MultipleChoice>

### Messages Raised by the Software {/* #messages-raised-by-the-software */}

| No. | Message |
|---|---|
| 1 | Asset 6, "Land, warehouse site," is assigned a 39-year recovery period. |
| 2 | Asset 5 is nonresidential real property (39-year) using the half-year convention. |
| 3 | 82.7% of the depreciable basis of property other than buildings placed in service in 2026 was placed in service in the fourth quarter. The half-year convention was entered manually for assets 4, 7, 8, and 10. |
| 4 | Asset 10 was placed in service in 2026 with a 20% special depreciation allowance. Qualified property acquired after January 19, 2025 is eligible for 100%. |
| 5 | Asset 8 is coded as used property, and no special depreciation allowance was computed. No election out is on file for 7-year property. |
| 6 | Asset 4 is a passenger automobile with no business-use percentage; 100% was assumed. Form 4562, lines 24a and 24b are blank. |
| 7 | Ending cost on the tax schedule (\$2,802,000) exceeds the book fixed-asset register (\$2,602,000) by \$200,000. |
| 8 | Form 4562, line 11 (\$640,000) was entered manually. Taxable income before the Section 179 deduction is \$268,323, and Form 1120, line 28 shows a loss. |

Before reading the solution, work each message against the source data, and check the rows that raised no message as well. Decide what each deduction should be.

<MultipleChoice id="MCQ-REG-00375">

In March 2026, Polar Co. bought a used forklift, 7-year property that it had never used, from Grizzly Inc., which owns 90% of its stock. Tax software flags Polar's draft 2026 depreciation schedule because it shows no special depreciation allowance or election out for the forklift. How should the reviewer resolve the message?

- Add 100% bonus depreciation, because Polar had never used the forklift
  > This checks only Polar's own prior use. Used property also fails to qualify when it is bought from a related party, and Grizzly owns 90% of Polar.
- Add 20% bonus depreciation, the rate for used property placed in service in 2026
  > Qualifying used property gets the same rate as new property. The 20% rate is for property acquired before January 20, 2025, and this forklift does not qualify at any rate.
- [o] Leave regular MACRS and note that the seller is a related party
  > Used property qualifies for bonus depreciation only if it was not bought from a related party. Grizzly's 90% ownership makes it one, so the schedule is right as reported.
- Elect out of bonus depreciation for 7-year property to clear the message
  > An election out covers every 7-year asset placed in service during the year, so it would give up the allowance on any other 7-year additions. It is not needed, because the forklift does not qualify anyway.

Used property qualifies for bonus depreciation only if the taxpayer did not use it before and did not acquire it from a related party. Polar meets the first condition but not the second: Grizzly owns 90% of Polar, so the two corporations are related. The forklift gets regular MACRS with no special allowance, which is what the draft shows. The reviewer clears the message with a workpaper note citing the seller's relationship to Polar.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00376">

Tax software flags Grizzly Inc.'s draft 2026 depreciation schedule because its ending cost is \$75,000 more than the book register's. The register and Form 4797 show the September 2026 sale of a \$75,000 truck placed in service in 2024 under the half-year convention, but the schedule claims a full year of depreciation on it. How should the reviewer resolve the message?

- Adjust the book register to agree with the tax schedule's ending cost
  > The book register already reflects the sale, which Form 4797 confirms. The tax schedule is the one that missed the disposition.
- Leave the truck on the schedule, because the year of sale gets depreciation
  > The truck does get depreciation in the year of sale, but only half a year, and it must come off the schedule's ending cost.
- Remove the truck from the schedule and claim no 2026 depreciation for it
  > This drops the depreciation for the year of sale. Under the half-year convention, an asset disposed of during its recovery period gets half a year of depreciation in that year.
- [o] Mark the truck as disposed of and allow half of its 2026 depreciation
  > The \$75,000 difference is the truck's cost. Marking it as disposed brings ending cost into agreement with the book register, and the half-year convention allows half a year of depreciation for the year of sale.

A difference between the tax schedule's ending cost and the book register that equals one asset's cost points to a disposition recorded in one place but not the other. Here the register and Form 4797 both show the September sale, so the tax schedule is wrong. The truck, 5-year property in its third recovery year, gets half of the full year's 2026 depreciation under the half-year convention. The reviewer also confirms that the adjusted basis on Form 4797 reflects the corrected depreciation.

</MultipleChoice>

### Solution {/* #solution */}

**Message 1: land depreciated.** Land is never depreciable. The appraisal in note 3 puts \$300,000 of the price on the land, so asset 6 stays on the schedule (its cost is part of the property's basis for a later sale) but is recoded as land with no recovery period. Depreciation **decreases \$3,846**. The reverse check also passes: nothing in the closing statement is a land improvement that should have been depreciated.

<Picture name="calendar" />

**Message 2: building on the half-year convention.** A nonresidential building is 39-year straight-line property under the [mid-month convention](./cost-recovery-depreciation-and-amortization.md#mid-month-convention), so a building placed in service in April gets 8.5 months in its first year (half of April plus May through December). The IRS 39-year mid-month table gives 1.819% for the fourth month, so \$1,200,000 × 1.819% = **\$21,828**. (Computing \$1,200,000 ÷ 39 × 8.5/12 directly gives \$21,795; software uses the table's rounded rates.) The draft's half-year convention allowed only 6 months, \$1,200,000 ÷ 39 × 6/12 = \$15,385. Depreciation **increases \$6,443**. Fixing a convention error does not always lower the deduction.

**Message 3: the mid-quarter convention.** Recheck the 40% test with the corrected facts. Only four additions count: the building is 39-year real property, the land is not depreciable, the customer list is amortized, and the first three assets were placed in service in earlier years. The build-out counts even though it is part of the building, because QIP is 15-year property, not 39-year real property.

| Additions counted in the 40% test | Quarter | Basis for the test |
|---|---|---:|
| SUV, business portion (\$52,000 × 70%) | First | \$36,400 |
| Forklift | Second | \$40,000 |
| Office build-out (QIP) | Fourth | \$240,000 |
| Roasting line, after the \$300,000 elected under Section 179 | Fourth | \$200,000 |
| **Total** | | **\$516,400** |

The fourth quarter holds \$440,000 ÷ \$516,400 = **85.2%** of the basis, far more than 40%, so the mid-quarter convention applies to all four assets. (The software's 82.7% used the SUV's full \$52,000; the conclusion is the same.) Bonus depreciation is not subtracted in this test, so the build-out counts at its full \$240,000.

The convention changes the 2026 deduction only where basis remains after Section 179 and bonus depreciation. The build-out and, once message 5 is fixed, the forklift are fully deducted by bonus depreciation, and the SUV is held to its dollar cap either way. That leaves the roasting line's \$160,000 of MACRS basis, which as 7-year property placed in service in the fourth quarter gets 1.5 months of depreciation: \$160,000 × 3.57% = **\$5,712**, against \$22,864 at 14.29% under the half-year convention. Depreciation **decreases \$17,152**, and the mid-quarter tables apply to the line in every later year too.

<Picture name="stamp" />

**Message 4: the 20% bonus rate.** No change. The 100% rate applies to eligible property **acquired and placed in service** after January 19, 2025, and property bought under a written binding contract is acquired when the contract is signed. Note 7 shows a binding contract signed December 10, 2024, so the line stays on the old phase-down schedule and gets 20% when placed in service in 2026. The draft applied the provisions in the [right order](./cost-recovery-depreciation-and-amortization.md#combining-section-179-bonus-and-macrs): Section 179 on \$300,000 first, then 20% of the remaining \$200,000, or \$40,000, then MACRS on \$160,000. The reduced bonus rate is also why Kodiak elected Section 179 for this asset rather than for property that already qualifies for 100%. Clear the message with a workpaper note citing the contract date.

**Message 5: no bonus depreciation on the used forklift.** Used property qualifies for bonus depreciation if the taxpayer did not use it before and did not buy it from a related party. Note 5 shows an unrelated dealer and no prior use by Kodiak, and the forklift was acquired in 2026, so it qualifies for 100%. Because bonus depreciation applies unless the taxpayer elects out for the whole class, and note 8 shows no election out, the allowance is required. The deduction is the full **\$40,000**, against \$5,716 of regular MACRS in the draft. Depreciation **increases \$34,284**.

<Picture name="car" />

**Message 6: the SUV's business use.** The log in note 2 shows 14,000 of 20,000 miles for business, or **70%**. Because the president owns more than 5% of Kodiak, the commuting and personal miles cannot be counted as business use, even if their value is reported as wages (that relief is only for employees who are not 5% owners or related persons). Because business use is more than 50%, the SUV gets MACRS and bonus depreciation on its business-use basis of \$36,400. With a gross vehicle weight rating of 5,200 pounds, it is a passenger automobile, so the first-year cap of \$20,300 applies, reduced to the business-use share: \$20,300 × 70% = **\$14,210**. Bonus depreciation on \$36,400 is more than that, so the cap controls. The draft assumed 100% business use and claimed the full \$20,300. Depreciation **decreases \$6,090**. Enter the 70% on the schedule and answer lines 24a and 24b (evidence supporting business use, and whether it is written) in Part V of Form 4562. Had the SUV's gross vehicle weight rating been over 6,000 pounds, no cap would apply: bonus depreciation would deduct the whole \$36,400, and only a Section 179 election would be limited, to \$32,000.

<Picture name="ledger" />

**Message 7: the cost roll-forward.** The \$200,000 difference is exactly the cost of the 2023 roaster, which note 1 shows was sold in December. The draft left it on the schedule and depreciated it for a full year. In the year of a disposition under the half-year convention, the asset gets half a year: the fourth-year rate is 12.49%, so \$40,000 × 12.49% × ½ = **\$2,498**, against \$4,996 in the draft. Depreciation **decreases \$2,498**. Marking the asset as disposed brings ending cost to \$2,602,000, in agreement with the book register. The gain is already on Form 4797; its taxation is covered in TCP under [Section 1245 Depreciation Recapture](../../tcp/property-transactions/gains-and-losses-on-asset-disposition.md#section-1245-depreciation-recapture).

**No message: the customer list.** Rows 1, 2, and 7 raised no message, and checking them against the source data confirms them. The furniture is in its third year (\$20,000 × 17.49% = \$3,498), the computers are in their third year (\$16,000 × 19.20% = \$3,072), and the build-out is interior, nonstructural work placed in service after the building was first placed in service, so it is QIP eligible for 100% bonus depreciation. Row 9 also raised no message, but it is wrong. The draft started amortization in January, the month of the letter of intent and the deposit, and claimed 12 months. A Section 197 intangible is amortized from the month it is **acquired**, and note 6 shows the purchase closed on August 3. The \$180,000 list is amortized at \$180,000 ÷ 180 = \$1,000 a month for August through December, or **\$5,000**, against \$12,000 in the draft. Amortization **decreases \$7,000**. No software check could catch this; only the purchase agreement shows it.

<Picture name="new-chest" />

**Message 8: Section 179 above the business income limit.** Leave this for last. For a corporation, the business income limit on line 11 is taxable income before the Section 179 deduction, the net operating loss deduction, and special deductions. The controller entered taxable income before **all** depreciation and amortization, \$640,000. The message's \$268,323 is no better, because it uses the draft's wrong deductions. With every other correction made, depreciation other than Section 179 is \$370,818 and amortization is \$5,000, so:

$$\text{Business income} = \$640{,}000 - \$370{,}818 - \$5{,}000 = \$264{,}182$$

The dollar limit does not bind, since Kodiak's Section 179 property is far below the \$4,090,000 threshold, so line 5 is the full \$2,560,000 and line 9 is the \$300,000 elected. Line 12 is line 9 plus any carryover from 2025 on line 10 (Kodiak has none), limited to line 11, or **\$264,182**, and the remaining **\$35,818** goes on line 13 as a carryover to 2027, where it will be deductible on line 10 subject to that year's limits. The deduction **decreases \$35,818**. The full \$300,000 elected still reduces the roasting line's basis, so its bonus and MACRS amounts above do not change; if Kodiak sold the line before using the carryover, the unused amount would be added back to the line's basis.

The corrected schedule, with the roasting line split between its Section 179 deduction and its other depreciation:

| No. | Asset | Draft | Corrected | Change |
|---:|---|---:|---:|---:|
| 1 | Office furniture | \$3,498 | \$3,498 | \$0 |
| 2 | Computers | \$3,072 | \$3,072 | \$0 |
| 3 | Roaster (2023, sold) | \$4,996 | \$2,498 | (\$2,498) |
| 4 | SUV | \$20,300 | \$14,210 | (\$6,090) |
| 5 | Warehouse building | \$15,385 | \$21,828 | \$6,443 |
| 6 | Land | \$3,846 | \$0 | (\$3,846) |
| 7 | Office build-out (QIP) | \$240,000 | \$240,000 | \$0 |
| 8 | Forklift (used) | \$5,716 | \$40,000 | \$34,284 |
| 10 | Roasting line, bonus and MACRS | \$62,864 | \$45,712 | (\$17,152) |
| | **Depreciation other than Section 179** | **\$359,677** | **\$370,818** | **\$11,141** |
| 10 | Roasting line, Section 179 | \$300,000 | \$264,182 | (\$35,818) |
| | **Form 4562, line 22** | **\$659,677** | **\$635,000** | **(\$24,677)** |
| 9 | Customer list (amortization) | \$12,000 | \$5,000 | (\$7,000) |
| | **Total deductions** | **\$671,677** | **\$640,000** | **(\$31,677)** |

The corrected amounts flow to the forms as follows:

| Form line | Draft | Corrected |
|---|---:|---:|
| Form 4562, line 11, business income limitation | \$640,000 | \$264,182 |
| Form 4562, line 12, Section 179 expense deduction | \$300,000 | \$264,182 |
| Form 4562, line 13, carryover to 2027 | \$0 | \$35,818 |
| Form 4562, line 14a, special depreciation allowance | \$280,000 | \$320,000 |
| Form 4562, line 17, assets placed in service before 2026 | \$11,566 | \$9,068 |
| Form 4562, line 19c, 7-year property | \$28,580 | \$5,712 |
| Form 4562, line 19j, nonresidential real property | \$19,231 | \$21,828 |
| Form 4562, line 21, listed property | \$20,300 | \$14,210 |
| **Form 4562, line 22 (Form 1120, line 20)** | **\$659,677** | **\$635,000** |
| Form 4562-B, line 3 (in Form 1120, line 26) | \$12,000 | \$5,000 |
| **Form 1120, line 28** | **(\$31,677)** | **\$0** |

Line 14a now holds the bonus depreciation on the build-out (\$240,000), the forklift (\$40,000), and the roasting line (\$40,000). The forklift has left line 19c, so the only 2026 MACRS on that line is the roasting line's \$5,712. The SUV's deduction is reported in Part V and carried to line 21.

<Picture name="tax-return" />

Three things stand out. First, corrected taxable income before the NOL deduction is exactly zero. That is the signature of a binding business income limit: Section 179 can bring taxable income down to zero but never below, while bonus depreciation can create a loss, so the draft's \$31,677 loss was itself a sign that something was wrong. Second, the six depreciation corrections net to only \$11,141, although they range from \$2,498 to \$34,284. Comparing the total with last year's would miss almost all of them; only an asset-by-asset review against source documents finds them. Third, several corrections carry into later years: the land comes off for good, the roasting line follows the mid-quarter tables until it is fully depreciated, and the \$35,818 carryover goes on line 10 of the 2027 Form 4562.

<MultipleChoice id="MCQ-REG-00377">

In 2026, Grizzly Inc. places in service the following new property, all acquired during the year. It elects to expense \$60,000 of the computers under Section 179 and elects out of bonus depreciation for every class of property.

| Asset | Placed in service | Cost |
|---|---|---:|
| Machinery (7-year) | February | \$150,000 |
| Computers (5-year) | November | 140,000 |
| Warehouse building | December | 800,000 |

Which convention applies to the machinery and the computers?

- The mid-month convention for both assets
  > The mid-month convention is only for residential rental and nonresidential real property. Machinery and computers are personal property, which uses the half-year or mid-quarter convention.
- The mid-quarter convention for both assets
  > This result comes from counting the \$60,000 expensed under Section 179 (\$140,000 of \$290,000 is 48%) or the warehouse (\$880,000 of \$1,030,000 is 85%) in the test. Both are left out.
- The mid-quarter convention for the computers only
  > When the mid-quarter convention applies, it applies to all property placed in service during the year other than residential rental and nonresidential real property, not just the fourth-quarter assets. In any case, the 40% test is not met here.
- [o] The half-year convention for both assets
  > After the Section 179 expense, only \$80,000 of the \$230,000 of basis in the test was placed in service in the fourth quarter, about 35%. That is not more than 40%, so the half-year convention applies.

The 40% test compares the basis placed in service in the fourth quarter with the basis of all property placed in service during the year, leaving out residential rental and nonresidential real property and measuring basis after any Section 179 expense (but before bonus depreciation). The warehouse is left out, and the computers count at \$140,000 - \$60,000 = \$80,000. The fourth quarter holds \$80,000 ÷ (\$150,000 + \$80,000) = 34.8%, which is not more than 40%, so the machinery and computers both use the half-year convention. The warehouse uses the mid-month convention.

```drawing
id: FIG-REG-00958
# Section 179 takes the computers back under the line
text: Bars to compare. Before: $140,000 (computers: 48.3%), $150,000 (machinery) and 40%. After: $80,000 (computers: 34.8%), $150,000 (machinery) and 40%. The warehouse is in neither bar: buildings stay out of the test.
stack max=290000 Before
- green 140000 $140,000 ;; Computers: 48.3%
- gray 150000 $150,000 ;; Machinery
- (mark) 116000 40%
stack max=290000 After
- green 80000 $80,000 ;; Computers: 34.8%
- gray 150000 $150,000 ;; Machinery
- (mark) 92000 40%
small The warehouse is in neither bar: buildings stay out of the test.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00378">

For 2026, Bear Co., a C corporation, elects to expense \$150,000 of new equipment under Section 179, and its 2025 Form 4562 shows a \$30,000 Section 179 carryover. Its taxable income before depreciation and the Section 179 deduction is \$400,000, and its other depreciation is \$210,000 of bonus depreciation and \$50,000 of regular MACRS. The Section 179 dollar limit does not bind. What are Bear's 2026 Section 179 deduction and its carryover to 2027, respectively?

- \$140,000; \$0
  > The deduction is right, but the amount above the business income limit is not lost. It carries forward indefinitely and goes on line 13 of Form 4562.
- \$140,000; \$10,000
  > This leaves out the \$30,000 carried over from 2025. The carryover joins the current year's election on line 10, and whatever the business income limit does not allow carries forward again.
- [o] \$140,000; \$40,000
  > The business income limit is \$400,000 - \$210,000 - \$50,000 = \$140,000. Bear has \$180,000 available (\$150,000 elected plus the \$30,000 carryover), so \$40,000 carries to 2027.
- \$180,000; \$0
  > This measures business income before bonus depreciation. The limit is taxable income after every other deduction, including bonus depreciation, so only \$140,000 is deductible.

Section 179 is computed last. The business income limit is taxable income from the active business after every other deduction, including bonus depreciation and regular MACRS: \$400,000 - \$210,000 - \$50,000 = \$140,000. On Form 4562, line 9 is the \$150,000 elected, line 10 the \$30,000 carryover, line 11 the \$140,000 limit, and line 12 the lesser of \$180,000 and \$140,000. The remaining \$40,000 goes on line 13 and carries to 2027. Bonus depreciation can create a loss; Section 179 can only bring taxable income down to zero.

```drawing
id: FIG-REG-00959
# Section 179 gets only the income that the others leave
text: A running total: Income before these three, $400,000; bonus, minus $210,000; MACRS, minus $50,000; limit, $140,000. Bear has $180,000 to deduct, so $40,000 carries to 2027.
bridge h=380 $
- (start) Income before // these three | 400000
- Bonus | -210000
- MACRS | -50000
- (total) Limit | 140000
small Bear has $180,000 to deduct, so $40,000 carries to 2027.
[phone]
table | Amount
- Income before these three | $400,000
- Bonus | (210,000)
- MACRS | (50,000)
- (total) Limit | $140,000
small Bear has $180,000 to deduct, so $40,000 carries to 2027.
```

</MultipleChoice>

---

## Review Checklist {/* #review-checklist */}

- **Roll forward.** Beginning cost plus additions minus disposals equals ending cost, which agrees with the book register.
- **Additions.** Cost and placed-in-service date agree with the invoice or closing statement and the installation record; land is split out and not depreciated.
- **Class and convention.** Each asset has the right recovery period and method, buildings use mid-month, and the 40% test is run on basis after Section 179 and before bonus depreciation.
- **Bonus depreciation and Section 179.** Every eligible asset, new or used, has the allowance at the rate its acquisition date sets, unless its class was elected out. Section 179 stays within the dollar limit and the business income limit, with any excess on line 13.
- **Vehicles.** Business use comes from a written log, and passenger automobile caps are reduced for personal use.
- **Disposals and intangibles.** Assets sold or retired come off with a partial year's depreciation; each intangible is amortized from the right month and reported as amortization.
- **Forms.** The schedule agrees with Form 4562, line 22, and the return; amortization agrees with Form 4562-B (Part VI of Form 4562 before 2026); last year's carryover is on line 10.

:::tip[Exam Tips]

Diagnostic flags in a simulation often point to a handful of errors: depreciating land, using the half-year convention on a building or when the mid-quarter test was met, claiming bonus depreciation on a building, missing bonus depreciation on used property, a vehicle at 100% business use, and Section 179 above the business income limit. Check those first, then read the source documents for errors that raise no message, such as an amortization start date or a disposal still on the schedule. Expect at least one message that is right as reported, like 20% bonus depreciation on property bought under a binding contract signed before January 20, 2025; the correct response is an explanation, not a change. Work Section 179 last, because its business income limit depends on every other correction.

:::

<MultipleChoice id="MCQ-REG-00379">

Tax software raises four messages on Grizzly Inc.'s draft 2026 depreciation schedule. Each message concerns property Grizzly acquired in 2026, and Grizzly did not elect out of bonus depreciation for any class of property. Which of the following messages should the reviewer clear with a workpaper note rather than a change to the schedule?

- A warehouse placed in service in May is set to the half-year convention
  > A nonresidential building must use the mid-month convention, so the convention has to be corrected.
- New fencing around the parking lot has no bonus depreciation
  > Fencing is a 15-year land improvement, which qualifies for 100% bonus depreciation unless the taxpayer elected out for the class. Grizzly did not, so the allowance is missing.
- New interior walls in its 2010 office building are coded as 39-year property
  > Interior, nonstructural improvements made after a building was first placed in service are qualified improvement property: 15-year property eligible for bonus depreciation.
- [o] A new roof on the office building has Section 179 expense and no bonus
  > A roof is a structural component of a nonresidential building, 39-year property that bonus depreciation does not cover but Section 179 does. The schedule is right as reported.

Expect at least one message that is right as reported. A roof is a structural component of a nonresidential building, so it is 39-year property with no bonus depreciation, but Section 179 expressly covers roofs, HVAC, fire protection and alarm systems, and security systems on nonresidential buildings. The reviewer leaves it and documents why. Each of the other messages points to a real error: the warehouse needs the mid-month convention, the fencing needs its 100% allowance, and the interior walls are QIP, which is 15-year property.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00380">

In February 2026, Polar Co. buys and places in service new computers for \$30,000, new copiers for \$40,000, and new office furniture for \$50,000, its only additions for the year. With its 2026 return, Polar attaches an election out of bonus depreciation for 5-year property, and it makes no Section 179 election. The first-year MACRS rates under the half-year convention are 20% for 5-year property and 14.29% for 7-year property. What is Polar's 2026 depreciation deduction for these assets?

- \$21,145
  > This applies the election out to the furniture too. An election out covers only the class it names, so the 7-year furniture still gets 100% bonus depreciation.
- [o] \$64,000
  > The election covers all 5-year property, so the computers and copiers get regular MACRS (\$70,000 × 20% = \$14,000), and the 7-year furniture gets 100% bonus depreciation (\$50,000).
- \$78,000
  > This uses the full-year 200% declining balance rate of 40% on the 5-year property. The half-year convention allows half of that, 20%, in the first year.
- \$120,000
  > This ignores the election out. An election out of bonus depreciation for a class applies to every asset in that class placed in service during the year.

A taxpayer elects out of bonus depreciation by class, not asset by asset: Polar's election removes the allowance from all 5-year property placed in service in 2026 and from nothing else. The computers and copiers, \$70,000 of 5-year property, get regular MACRS of \$70,000 × 20% = \$14,000, and the furniture keeps its 100% allowance of \$50,000, for a total of \$64,000. In a review, check that every asset in an elected-out class has no allowance and that every other eligible asset has one.

</MultipleChoice>

---

## Summary {/* #summary */}

| Check | Rule applied in the exercise |
|---|---|
| Land | Never depreciable; split a combined price from the building |
| Buildings | 39-year straight-line, mid-month convention; no bonus depreciation |
| Mid-quarter test | More than 40% of the year's basis (other than buildings; after Section 179, before bonus) in the fourth quarter |
| Bonus depreciation | Automatic unless elected out by class; 100% if acquired and placed in service after January 19, 2025; 20% in 2026 if acquired earlier |
| Section 179 | Limited to business income after all other deductions; excess carries forward |
| Vehicles | Business use from the log; caps multiplied by business use |
| Disposals | Half a year's depreciation under the half-year convention |
| Section 197 | 180 months from the month acquired, reported as amortization |

<MultipleChoice id="MCQ-REG-00381">

Under a written binding contract signed on November 4, 2024, Kodiak Corp. bought a new packaging machine, 7-year property, for \$250,000 and placed it in service in February 2027, its only addition for the year. Kodiak made no Section 179 election and did not elect out of bonus depreciation. The first-year MACRS rate under the half-year convention is 14.29%. What is Kodiak's 2027 depreciation deduction for the machine?

- [o] \$35,725
  > The contract date makes the machine property acquired before January 20, 2025, and the old phase-down schedule allows no bonus depreciation for such property placed in service after 2026. Only MACRS applies: \$250,000 × 14.29% = \$35,725.
- \$78,580
  > This applies the 20% rate, which covers property acquired before January 20, 2025, and placed in service in 2026. The machine went into service in 2027, after the phase-down ended.
- \$121,435
  > This applies the 40% rate, which covered property acquired before January 20, 2025, and placed in service in 2025. The rate follows the year the machine was placed in service, here 2027.
- \$250,000
  > This applies the 100% rate based on the 2027 in-service date. Property bought under a written binding contract is acquired when the contract is signed, here in 2024.

The bonus rate depends on when the property was acquired and when it was placed in service. A written binding contract fixes the acquisition date on the day it is signed, so the 2024 contract leaves the machine on the old phase-down schedule: 40% for property placed in service in 2025, 20% in 2026, and nothing after 2026. The permanent 100% rate is only for property acquired after January 19, 2025. Placed in service in 2027, the machine gets no bonus depreciation, and regular MACRS gives \$250,000 × 14.29% = \$35,725. A schedule that wrote off the full cost at the 100% rate would overstate the deduction by \$214,275.

```drawing
id: FIG-REG-00960
# The 2024 contract leaves nothing for 2027
text: A table. 2025, Acquired by January 19, 2025: 40%; Acquired later: 100%. 2026, Acquired by January 19, 2025: 20%; Acquired later: 100%. 2027, Acquired by January 19, 2025: 0%; Acquired later: 100%.
table Bonus rate if placed in service in | Acquired by January 19, 2025 | Acquired later
- 2025 | 40% | 100%
- 2026 | 20% | 100%
- 2027 | __0%__ | 100%
[phone]
table In service | 2024 contract | New contract
- 2025 | 40% | 100%
- 2026 | 20% | 100%
- 2027 | __0%__ | 100%
small New: signed after January 19, 2025
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00382">

In June 2026, Grizzly Inc. buys a new SUV with a gross vehicle weight rating of 6,500 pounds for \$70,000 and uses it 80% for business. It makes no Section 179 election and does not elect out of bonus depreciation. The first-year cap for a passenger automobile is \$20,300 with bonus depreciation and \$12,300 without it, and the Section 179 limit for an SUV over 6,000 pounds is \$32,000. What is Grizzly's 2026 depreciation deduction for the SUV?

- \$9,840
  > This applies the passenger automobile cap without bonus depreciation, reduced for personal use (\$12,300 × 80%). The vehicle is not a passenger automobile, and bonus depreciation applies to it.
- \$16,240
  > This applies the passenger automobile cap with bonus depreciation (\$20,300 × 80%). A vehicle rated over 6,000 pounds is not a passenger automobile, so the caps do not apply.
- \$32,000
  > This is the limit for heavy sport utility vehicles, which applies only to a Section 179 election. Bonus depreciation has no such limit.
- [o] \$56,000
  > Business use is more than 50%, so the business-use basis of \$70,000 × 80% = \$56,000 qualifies for 100% bonus depreciation, with no dollar cap.

A vehicle with a gross vehicle weight rating over 6,000 pounds is not a passenger automobile, so the annual depreciation caps do not apply. Because business use is more than 50%, Grizzly claims 100% bonus depreciation on the business-use portion of the cost, \$70,000 × 80% = \$56,000. The \$32,000 limit applies only to a Section 179 election on such a vehicle. Had the rating been 6,000 pounds or less, the cap would have held the deduction to \$20,300 × 80% = \$16,240.

```drawing
id: FIG-REG-00961
# Past 6,000 pounds, the cap is gone
text: Bars to compare. As rated, 6,500 pounds: $56,000 (all of the business part). At 6,000 pounds or less: $16,240 (80% of the $20,300 cap).
stack max=56000 As rated, 6,500 pounds
- green 56000 $56,000 ;; All of the business part
stack max=56000 At 6,000 pounds or less
- gray 16240 $16,240 ;; 80% of the $20,300 cap
- (hatch) 39760
```

</MultipleChoice>

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00383">

In April 2026, Grizzly Inc. buys a new SUV with a gross vehicle weight rating of 6,400 pounds for \$70,000, its only addition for the year, and uses it 100% for business. It elects out of bonus depreciation and elects the largest Section 179 deduction allowed, \$32,000 for an SUV over 6,000 pounds. The first-year MACRS rate for 5-year property under the half-year convention is 20%. What is Grizzly's total 2026 deduction for the SUV?

- [o] \$39,600
  > Section 179 takes \$32,000, and MACRS applies to the remaining \$38,000: \$38,000 × 20% = \$7,600.
- \$46,000
  > This applies MACRS to the full \$70,000 cost (\$14,000) on top of the \$32,000 Section 179 deduction. Section 179 reduces the basis that MACRS depreciates.
- \$47,200
  > This applies the full-year 200% declining balance rate of 40% to the remaining \$38,000. The half-year convention allows 20% in the first year.
- \$70,000
  > This expenses the whole cost under Section 179. A sport utility vehicle over 6,000 pounds is limited to \$32,000 of Section 179 expense.

The vehicle is rated over 6,000 pounds, so it is not a passenger automobile and the annual depreciation caps do not apply, but its Section 179 deduction is limited to \$32,000. The provisions apply in order: Section 179 first, leaving \$70,000 - \$32,000 = \$38,000; no bonus depreciation, because Grizzly elected out for 5-year property; then MACRS of \$38,000 × 20% = \$7,600. The total is \$32,000 + \$7,600 = \$39,600.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00384">

In March 2026, Polar Co. buys a new \$50,000 sedan for its sales manager, who neither owns Polar stock nor is related to an owner. The manager uses it 40% for business, and Polar includes the value of the personal use in the manager's wages, with income tax withheld. Polar does not elect out of bonus depreciation. The first-year cap for a passenger automobile is \$20,300 with bonus depreciation and \$12,300 without it, and the first-year ADS rate for 5-year property is 10%. What is Polar's 2026 depreciation deduction for the sedan?

- \$2,000
  > This treats business use as 40%, so the car falls to ADS (\$50,000 × 40% × 10%). The manager's personal use counts as qualified business use for Polar, because its value is reported as wages and the manager is neither an owner nor a related person.
- \$8,120
  > This reduces the cap to 40% (\$20,300 × 40%). Polar's qualified business use is 100%, so the cap is not reduced.
- \$12,300
  > This applies the cap for a car without bonus depreciation. With more than 50% qualified business use and no election out, bonus depreciation applies, so the higher cap controls.
- [o] \$20,300
  > Personal use by an unrelated employee, reported as wages with withholding, is qualified business use for Polar. At 100%, bonus depreciation on \$50,000 is held to the full \$20,300 cap.

For an employer, an employee's personal use of a company car counts as qualified business use if its value is included in the employee's income, with withholding, and the employee is not a 5% owner or a related person. Polar's qualified business use is therefore 100%, the car qualifies for bonus depreciation, and the deduction is limited only by the first-year cap of \$20,300. Had the driver owned more than 5% of Polar, only the 40% of business miles would count, and the car would be limited to ADS straight-line.

```drawing
id: FIG-REG-00962
# Who drives decides whether personal miles count
text: Bars to compare. The manager: 40% (business), 60% (personal, taxed as wages) and Half. An owner: 40% (business), 60% (personal: does not count) and Half. An owner here is anyone with more than 5% of Polar.
stack max=100 The manager
- green 40 40% ;; Business
- green 60 60% ;; Personal, taxed as wages
- (mark) 50 Half
stack max=100 An owner
- green 40 40% ;; Business
- (hatch) 60 60% ;; Personal: does not count
- (mark) 50 Half
small An owner here is anyone with more than 5% of Polar.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00385">

A reviewer is told that the tax software's validation checks and diagnostics raised no messages on Polar Co.'s 2026 depreciation schedule. Which of the following errors could still be on the schedule?

- A building depreciated under the half-year convention
  > Diagnostics flag a 39-year asset with a half-year convention, because buildings must use the mid-month convention.
- A Section 179 deduction above the dollar limit on line 5
  > A validation check compares the Section 179 deduction on line 12 with the dollar limit on line 5 and the business income limit on line 11.
- Form 4562 depreciation that differs from the return
  > A validation check ties Form 4562, line 22, to the depreciation deducted on the return.
- [o] A customer list amortized from the letter of intent
  > Only the purchase agreement shows when the list was acquired. The software cannot tell that amortization began before the purchase closed.

Validation checks test whether the return agrees with itself, and diagnostics flag inputs that look wrong, such as a building on the half-year convention. Neither can read a purchase agreement. A Section 197 intangible is amortized from the month it is acquired, which for a purchase is the closing, and a schedule that starts with the month of a letter of intent or deposit looks perfectly normal to the software. That is why the review goes back to the source documents rather than stopping when the messages are cleared.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00386">

In May 2026, Grizzly Inc. places in service a new \$250,000 machine, 7-year property and its only addition for the year. It elects out of bonus depreciation and elects to expense \$100,000 of the machine under Section 179. Its taxable income after every deduction but Section 179, including MACRS on the machine, is \$60,000. The first-year MACRS rate under the half-year convention is 14.29%. What is Grizzly's total 2026 deduction for the machine?

- [o] \$81,435
  > Section 179 is limited to the \$60,000 of business income, and MACRS applies to the cost less the full \$100,000 elected: \$150,000 × 14.29% = \$21,435.
- \$87,151
  > This reduces basis only by the \$60,000 deducted (\$190,000 × 14.29% = \$27,151). The full amount elected reduces basis; the \$40,000 carryover will be deducted later, not depreciated.
- \$95,725
  > This applies MACRS to the full \$250,000 cost (\$35,725). The amount elected under Section 179 reduces the basis that MACRS depreciates.
- \$121,435
  > This deducts the full \$100,000 elected. Section 179 cannot exceed the taxable income from the business, \$60,000; the other \$40,000 carries forward.

The business income limit holds the Section 179 deduction to \$60,000, and the remaining \$40,000 goes on Form 4562, line 13, as a carryover to 2027. Basis for MACRS is reduced by the full \$100,000 elected, not just the amount deducted, so MACRS is (\$250,000 - \$100,000) × 14.29% = \$21,435. The total is \$60,000 + \$21,435 = \$81,435.

```drawing
id: FIG-REG-00963
# The $40,000 that waits comes off the basis too
text: A bar. The machine: $250,000: $60,000 (deducted), $40,000 (waits) and $150,000 (MACRS: $21,435 in 2026).
stack max=250000 The machine: $250,000
- green 60000 $60,000 ;; Deducted
- (hatch) 40000 $40,000 ;; Waits
- gray 150000 $150,000 ;; MACRS: $21,435 in 2026
```

</MultipleChoice>
