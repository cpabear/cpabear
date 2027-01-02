---
uid: reg-how-to-review-a-depreciation-schedule
description: "How to review a tax depreciation schedule step by step, with a quick reference to the rules. Free REG chapter with practice questions."
---

# How to Review a Depreciation Schedule

<Picture name="ledger" />

A depreciation schedule lists every asset a business holds, each with a cost, a placed-in-service date, a recovery period, a convention, and often an election, and it feeds Form 4562 and the return. Tax software computes flawlessly from whatever it is given, so the errors that survive are input errors, and the REG blueprint tests whether you can find them. Two of its cost recovery tasks, at the **Analysis** skill level, ask you to review a depreciation and amortization schedule against its source data and to resolve the discrepancies that automated diagnostic and validation checks identify. Both rest on the **Application** tasks of calculating MACRS depreciation, determining which property is eligible for bonus depreciation or a Section 179 deduction, and calculating amortization of intangibles.

This chapter gives you the method. It walks through a review in the order the numbers are built, shows how to work the messages tax software raises, and covers the errors that start in an earlier year or with a change in how an asset is used. A worked example then clears seven messages on one small business's schedule. A quick reference follows: recovery periods and eligibility for bonus depreciation and Section 179, amortization periods, and the rules for the year an asset is disposed of. The rules themselves are taught in [Cost Recovery, Depreciation, and Amortization](./cost-recovery-depreciation-and-amortization.md); this chapter turns them into a review. [Review Exercise: Depreciation Schedule](./reviewing-a-depreciation-schedule.md) then applies the method to a full schedule for Kodiak Coffee Inc.

---

## The Review, Step by Step {/* #how-to-review-a-depreciation-schedule */}

<Picture name="checklist" />

A **depreciation schedule** (also called a fixed-asset report) lists every asset the business holds, with its cost, placed-in-service date, class, method, convention, and the current year's deduction. The schedule feeds **Form 4562**, Depreciation and Amortization, and Form 4562 feeds the return. Review it in the order the numbers are built:

1. **Roll the schedule forward.** Start from last year's final schedule. Beginning cost plus additions minus disposals should equal ending cost, and ending cost should agree with the book fixed-asset register. An asset sold during the year must come off; an asset on the books but missing from the tax schedule is a deduction nobody is taking.
2. **Tie each addition to its source.** Agree the cost to the invoice or closing statement, and the placed-in-service date to the delivery or installation record, not the order or payment date. An asset is placed in service when it is ready and available for its specific use, even if the business has not started using it; equipment that must be installed is placed in service when installation and testing are complete. When land and a building are bought together, the price must be [allocated between them](./determination-of-basis.md#cost-basis), and only the building is depreciable.
3. **Check the class and method.** Confirm the [recovery period](./cost-recovery-depreciation-and-amortization.md#recovery-periods) from the kind of asset or the business activity it serves, and confirm the method matches the class: 200% declining balance for 3- to 10-year property, 150% for 15- and 20-year property, and straight-line for buildings and for qualified improvement property.
4. **Check the convention.** Buildings use the mid-month convention. For everything else, run the [40% test](./cost-recovery-depreciation-and-amortization.md#mid-quarter-convention): if more than 40% of the depreciable basis of the property placed in service during the year, other than buildings, was placed in service in the last quarter, the mid-quarter convention applies to all of that property. Measure basis after any Section 179 deduction and any personal-use portion but **before** bonus depreciation, and leave out buildings, land, intangibles, and assets from earlier years.
5. **Check bonus depreciation and Section 179.** [Bonus depreciation](./cost-recovery-depreciation-and-amortization.md#bonus-depreciation) applies automatically unless the taxpayer elected out for an entire class, so an eligible asset with no allowance and no election out on file is an error. The rate depends on when the property was acquired, which for property bought under a written binding contract is the date of the contract. Section 179 is elected asset by asset and cannot exceed either the dollar limit or the [business income limit](./cost-recovery-depreciation-and-amortization.md#the-limits); any excess carries forward.
6. **Check listed property.** For each vehicle, business use must come from a mileage log or other written evidence. Business use of more than 50% allows MACRS, bonus depreciation, and Section 179 on the business portion; 50% or less requires ADS straight-line. [Passenger automobiles](./cost-recovery-depreciation-and-amortization.md#listed-property-and-vehicles) are also subject to annual dollar caps, which are reduced by personal use.
7. **Check amortization.** Each intangible needs the right Code section, period, and start month. A [Section 197 intangible](./cost-recovery-depreciation-and-amortization.md#section-197-intangibles) is amortized from the month it is acquired; start-up and organizational costs from the month the business begins.
8. **Agree the totals to the forms.** The schedule's depreciation and Section 179 total should equal Form 4562, line 22, and line 22 should equal the depreciation deducted on the return (for a C corporation, Form 1120, line 20, plus any depreciation included in cost of goods sold). Amortization is totaled separately and deducted with other deductions (Form 1120, line 26).

Line numbers in this chapter and in [Review Exercise: Depreciation Schedule](./reviewing-a-depreciation-schedule.md) follow the IRS's draft 2026 Form 4562, which splits the special depreciation allowance line into lines 14a to 14d and moves amortization from Form 4562, Part VI (lines 42 to 44), to a new **Form 4562-B**, Amortization, whose line 3 is the total. On the exam, use the form excerpt you are given.

<MultipleChoice id="MCQ-REG-00340">

Cub Bakery Inc. ordered a new oven on October 20, 2026, and paid for it on November 5. The oven was delivered on December 10, and installation and testing were finished on December 28, when it was ready to bake. Cub first used it on January 8, 2027. When was the oven placed in service?

- October 2026, when Cub ordered it
  > Ordering an asset does not make it ready for use. The order or contract date can decide when property is acquired, which sets the bonus depreciation rate, but not when it is placed in service.
- November 2026, when Cub paid for it
  > Payment is a cash event. Depreciation begins when the asset is ready and available for its specific use, not when it is paid for.
- [o] December 2026, when it was ready
  > The oven was installed, tested, and ready for its assigned function on December 28, so it was placed in service in December 2026, even though Cub did not use it until January.
- January 2027, when Cub first used it
  > Actual use is not required: an asset that is ready and available for its function is in service even while it sits idle.

Property is placed in service when it is in a state of readiness and availability for its specifically assigned function, whether or not it is being used. Equipment that must be installed is placed in service when installation and testing are complete. The oven was ready on December 28, 2026, so it belongs on the 2026 schedule, and as a fourth-quarter addition it also counts in the 40% test for the mid-quarter convention. Tie the date to the installation record, not to the order, the payment, or the first production run.

```drawing
id: FIG-REG-00935
# Of the five dates, only one counts
text: A timeline. October 20: Ordered. November 5: Paid for. December 10: Delivered. December 28: Tested and ready. January 8: First used.
timeline 9.5..12.4
- 9.65 w=320 October 20 ;; Ordered
- 10.17 ^ w=320 November 5 ;; Paid for
- 11.33 w=320 December 10 ;; Delivered
- 11.9 ^ w=420 __December 28__ ;; Tested and ready
- 12.25 w=320 January 8 ;; First used
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00341">

Bear Co., a calendar-year C corporation that manufactures furniture, is reviewing its draft 2026 Form 1120. Form 4562, line 22, shows \$310,000 of depreciation, of which \$120,000 is for factory machinery and is included in cost of goods sold on Form 1125-A. Form 4562-B shows \$18,000 of amortization of a purchased customer list. Depreciation expense on Bear's books is \$250,000. What amount should Bear report as depreciation on Form 1120, line 20?

- [o] \$190,000
  > Line 20 takes the Form 4562 depreciation that is not claimed elsewhere on the return: \$310,000 less the \$120,000 already deducted through cost of goods sold.
- \$208,000
  > This adds the \$18,000 of amortization. Amortization is totaled separately on Form 4562-B and deducted with other deductions on line 26, not with depreciation.
- \$250,000
  > This is book depreciation. The return deducts tax depreciation from Form 4562; the difference between the two is a book-tax difference reconciled on Schedule M-1.
- \$310,000
  > This is the full Form 4562 total. The \$120,000 for factory machinery is already deducted through cost of goods sold, so including it on line 20 would deduct it twice.

Form 4562, line 22, should equal the depreciation deducted on the return, wherever it is deducted. For a manufacturer, part of it is a production cost that flows through cost of goods sold on Form 1125-A, and only the rest goes on Form 1120, line 20: \$310,000 - \$120,000 = \$190,000. Amortization from Form 4562-B is a separate deduction on line 26. When the totals do not tie, look first for depreciation in cost of goods sold and for amortization mixed in with depreciation.

</MultipleChoice>

### When the Two Lists Do Not Agree {/* #when-the-two-lists-do-not-agree */}

<Picture name="canoe-shop" />

Step 1 compares two lists of the same assets, and a difference between them is the most useful thing a review can find, because it says that an input is wrong before anyone looks at a rate. Keep going until the whole difference is explained. Two errors can partly hide each other, so the first asset that looks odd is seldom the whole answer.

> **Example:** Tundra Canoes Inc. makes wooden canoes. Its final 2025 schedule had two machines that cost \$90,000. The 2026 draft adds \$215,000 of purchases and takes nothing off, so it ends at \$305,000. The book fixed-asset register says \$265,000. Three papers explain the \$40,000:
>
> 1. **A forklift sold in September.** It cost \$40,000 in 2024 and comes off the list. It is on the half-year convention, so it gets half of its third year: \$40,000 × 17.49% × ½ = **\$3,498**, not the draft's \$6,996.
> 2. **A copier bought in February and sold in July.** Its \$10,000 comes off too. Property placed in service and disposed of in the same year gets no depreciation, so the draft's \$10,000 of bonus depreciation becomes **\$0**, and the full cost is its basis in the sale.
> 3. **A second bill for a router.** The draft has the machine's price, \$110,000, and not the \$10,000 for freight and setup. Its cost is **\$120,000**.

```drawing
id: FIG-REG-01397
# Three papers explain the whole difference
text: The draft's ending cost is $305,000. Take off $40,000 for the forklift that was sold and $10,000 for the copier that was sold, and add $10,000 for the router's second bill. That leaves $265,000, which is the book register.
slide: reg/7.6/papers/5
bridge h=360 $
- (start) The draft | 305000
- Forklift, // sold | -40000
- Copier, // sold | -10000
- Router's // second bill | +10000
- (total) The register | 265000
[phone]
table | Cost
- The draft | $305,000
- Forklift, sold | (40,000)
- Copier, sold | (10,000)
- Router's second bill | 10,000
- (total) The register | $265,000
```

The same papers can change more than the asset they belong to. The router's bill is dated September 15, and the draft uses that date, but the installer's report says that the machine was tested and ready on October 20. Tundra's other purchases that count in the [40% test](./cost-recovery-depreciation-and-amortization.md#mid-quarter-convention) cost \$80,000, all before October. So the last quarter goes from 0% of the total to \$120,000 ÷ \$200,000 = 60%, and the mid-quarter convention applies to everything Tundra placed in service in 2026 instead of the half-year convention. That is why step 2 comes before step 4: one wrong date can change the rate of every asset bought that year. The two machines from 2024 keep the half-year convention.

### Validation Checks and Diagnostics {/* #validation-checks-and-diagnostics */}

<Picture name="invoice" />

Tax software raises two kinds of messages. **Validation checks** test whether the return agrees with itself: the schedule total equals Form 4562, line 22; line 22 equals the depreciation on the return; the Section 179 deduction on line 12 is within the dollar limit on line 5 and the business income limit on line 11; and the carryover on line 10 equals line 13 of last year's Form 4562. Many programs also compare the schedule's ending cost with the book fixed-asset register.

**Diagnostics** flag inputs that look wrong. An asset with **no placed-in-service date** gets no depreciation, or depreciation from a default date, until the real date is entered. A **vehicle without business-use data** may default to 100% business use, which the evidence rarely supports. An **addition classed as land** is flagged so the reviewer confirms that it really is land and not a land improvement such as paving or fencing, which is depreciable 15-year property. A **39-year asset with a half-year convention** means someone overrode the mid-month convention that real property requires.

Work every message the same way: find the asset and amount, trace them to the source document, apply the rule, then correct the input that caused the problem (the date, class, business-use percentage, or election) and rerun the schedule. If the item is right as reported, leave it and write a workpaper note explaining why. Never override a computed deduction or suppress a message to make it go away. Remember too that some errors raise no message, because software cannot read a mileage log or a purchase agreement; steps 1 to 7 are what find them. And fix Section 179 **last**, because the business income limit depends on every other deduction.

<RealExample logos="wm" title="Garbage trucks and their salvage values">

<Picture name="garbage-truck" />

A schedule can also add up perfectly and still be wrong, because of what somebody put into it. In March 2002, the SEC [sued six former officers of Waste Management](https://www.sec.gov/newsroom/press-releases/2002-44-waste-management-founder-five-other-former-top-officers-sued-massive-fraud) over its financial statements for 1992 to 1997. Among other things, the SEC said that they had "avoided depreciation expenses on their garbage trucks by both assigning unsupported and inflated salvage values and extending their useful lives." The company had already corrected its profits in 1998, by about \$1.7 billion, for this and other items. A tax schedule is not open to those two changes, because MACRS sets the years and ignores salvage value. The rest of what goes into it still comes from a person.

```drawing
id: FIG-REG-00122
# What the law sets, and what people enter
text: Two lists. The law sets the recovery period for each class, and there is no salvage value. Somebody enters the dates, the classes, the business-use percentages, and the elections.
slide: reg/7.6/hook/4
buckets h=220
- ![law-books] The law sets
  - The years for each class
  - No salvage value
- ![exhibits] Somebody enters
  - Dates and classes
  - Business use
  - Elections
```

</RealExample>

<MultipleChoice id="MCQ-REG-00342">

Tax software flags a 2026 addition on Polar Co.'s depreciation schedule: \$90,000 classed as land. The contractor's invoice shows that Polar paid the amount for paving, curbs, and fencing for a customer parking lot on land it already owned. Polar did not elect out of bonus depreciation. How should the reviewer resolve the message?

- Keep it as land with no depreciation
  > Land is never depreciable, but paving, curbs, and fences are land improvements, which wear out and are depreciable. Leaving them coded as land loses the deduction.
- [o] Recode it as 15-year land improvements
  > Paving, curbs, and fences are land improvements: 15-year property under the 150% declining balance method. Acquired in 2026, they qualify for 100% bonus depreciation, since Polar did not elect out.
- Recode it as 39-year nonresidential real property
  > Land improvements have their own 15-year class. The 39-year class is for buildings and their structural components, and a parking lot is not part of a building.
- Recode it as qualified improvement property
  > Qualified improvement property is an improvement to the interior of a nonresidential building. A parking lot is outside any building.

A message on an addition classed as land asks the reviewer to confirm that it really is land. Paving, curbs, fences, sidewalks, and landscaping are land improvements: depreciable 15-year property that, like other property with a recovery period of 20 years or less, is eligible for bonus depreciation. Because Polar acquired them in 2026 and did not elect out for 15-year property, the full \$90,000 is deductible in 2026. The reviewer corrects the class code and reruns the schedule rather than suppressing the message.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00343">

Tax software assumed 100% business use for a new \$45,000 sedan that Polar Co. placed in service in March 2026, its only addition for the year. The mileage log shows that Polar's president, who owns all of its stock, drove 9,000 of 20,000 miles for business and the rest for commuting and personal trips. Polar did not elect out of bonus depreciation. A passenger automobile's 2026 first-year cap is \$20,300 with bonus depreciation and \$12,300 without it, and its ADS recovery period is 5 years. What is Polar's 2026 depreciation deduction for the sedan?

- [o] \$2,025
  > Business use of 45% is not more than 50%, so the car must use ADS straight-line with no bonus depreciation: \$45,000 × 45% = \$20,250, depreciated over 5 years with half a year in the first year, or 10%.
- \$4,050
  > This applies the regular 200% declining balance rate for 5-year property (20% in the first year). Listed property used 50% or less for business must use ADS straight-line.
- \$9,135
  > This claims bonus depreciation up to the cap, reduced for personal use (\$20,300 × 45%). Bonus depreciation and Section 179 require more than 50% business use.
- \$20,300
  > This is the software's default: 100% business use with bonus depreciation, capped. The log supports only 45%.

The log puts business use at 45%, and because the driver owns more than 5% of Polar, the personal miles cannot be counted as business use. Listed property used 50% or less for business gets no bonus depreciation and no Section 179 and must be depreciated under ADS straight-line. The business-use basis is \$45,000 × 45% = \$20,250, and the first-year ADS rate for 5-year property under the half-year convention is 10%, so the deduction is \$2,025. The cap without bonus depreciation, \$12,300 × 45% = \$5,535, is higher and does not bind. The reviewer enters 45% on the schedule and answers the evidence questions in Part V of Form 4562.

</MultipleChoice>

### Errors From Earlier Years {/* #errors-from-earlier-years */}

Some errors began before the current year: an asset that was never entered, a wrong recovery period, a convention someone overrode. Fixing the current year is not enough, and how to fix the earlier years depends on how long the error has run. If the wrong depreciation was claimed on only **one** return, the taxpayer generally corrects it on an amended return for that year. If an impermissible method, including not depreciating an asset at all, was used on **two or more consecutive** returns, the taxpayer has adopted it as a method of accounting, and amending those returns is not allowed. Instead the taxpayer changes to a permissible method by filing **Form 3115**, Application for Change in Accounting Method, with the current year's return under the IRS's automatic consent procedures. The cumulative difference between the depreciation allowable and the depreciation claimed is taken into account as a **§481(a) adjustment**. An adjustment that reduces income, such as depreciation never claimed, is deducted in full in the year of the change; one that increases income is generally spread over four years.

<Picture name="hourglass" />

The error does not protect basis. Basis is reduced by the depreciation **allowed or allowable**: the amount claimed, but never less than the amount the taxpayer was entitled to claim. An asset left off the schedule still loses basis every year, so if it is sold before the missed depreciation is recovered, the taxpayer is taxed on a gain computed as if the depreciation had been taken, without ever having deducted it.

The Supreme Court said so in 1943, in [Virginian Hotel Corp. v. Helvering](https://static.case.law/us/319/html/0523-01.html): "the depreciation basis is reduced by the amount 'allowable' each year whether or not it is claimed." Only the hotel's own result is out of date. It had deducted too much in years when the extra saved it no tax, and it lost basis for the extra anyway. Congress has since changed that part: a deduction above the allowable amount now reduces basis only as far as it saved tax. A year that was skipped still costs its full allowable amount.

> **Example:** Panda Industries placed a \$60,000 machine in service in 2024 and depreciated it correctly that year, but left it off its 2025 return. Only one return is wrong, so Panda can amend its 2025 return to claim the missing depreciation. If the machine had been missing from both its 2024 and 2025 returns, Panda would instead file Form 3115 with its 2026 return and deduct the depreciation allowable for both years as a negative §481(a) adjustment in 2026.

```drawing
id: FIG-REG-00123
# How many returns have the mistake?
text: Panda's machine in two cases. If only the 2025 return left it out, Panda amends the 2025 return. If the 2024 and 2025 returns both left it out, Panda files Form 3115 with its 2026 return.
slide: reg/7.6/older
buckets h=220
- ![tax-return] Only 2025
  - Amend the 2025 return
- ![filing-pile] Both 2024 and 2025
  - File Form 3115 with the 2026 return
```

<MultipleChoice id="MCQ-REG-00344">

While reviewing Grizzly Inc.'s 2026 depreciation schedule, a reviewer finds that a \$70,000 packaging machine placed in service in June 2024 was never entered on the schedule. Grizzly claimed no depreciation for it on its timely filed 2024 and 2025 returns, and the statute of limitations is open for both years. How should Grizzly recover the depreciation it missed?

- Amend the 2024 and 2025 returns to claim it
  > Amending corrects an error on a single return. Omitting the machine on two consecutive returns means Grizzly adopted an impermissible method, which only a change in accounting method can fix.
- Spread it over the machine's remaining recovery years
  > Depreciation for later years comes from the MACRS tables; it is not increased to absorb past omissions. The missed amount is recovered through a §481(a) adjustment in the year of change.
- Forgo it, since basis is not reduced for depreciation never claimed
  > Basis is reduced by depreciation allowed or allowable, so the machine loses basis whether or not Grizzly claims it. Forgoing the deduction leaves Grizzly with the lower basis and no deduction.
- [o] File Form 3115 and deduct the catch-up amount in 2026
  > Using an impermissible method on two or more consecutive returns adopts a method of accounting. Grizzly changes it with Form 3115 and deducts the missed depreciation as a negative §481(a) adjustment in 2026.

Not depreciating an asset is an impermissible method of accounting, and a taxpayer adopts a method by using it on two or more consecutive returns. So Grizzly may not amend. It files Form 3115 with its 2026 return under the automatic consent procedures, claims the correct 2026 depreciation, and deducts the depreciation allowable for 2024 and 2025 as a negative §481(a) adjustment, all in 2026. Had the machine been missing from only the 2025 return, an amended 2025 return would have fixed it.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00345">

In March 2024, Kodiak Corp. placed in service a \$100,000 machine (7-year property) under the half-year convention, electing out of bonus depreciation. It claimed \$14,290 of depreciation for 2024 but nothing for 2025, when \$24,490 was allowable. In July 2026, Kodiak sells the machine for \$85,000, and it will claim \$8,745 of depreciation for 2026, half of the full year's amount. What is Kodiak's gain on the sale?

- \$8,035
  > This reduces basis only by the depreciation Kodiak claimed. Basis is reduced by depreciation allowed or allowable, so the \$24,490 that Kodiak could have claimed for 2025 reduces it anyway.
- \$23,780
  > This leaves out the 2026 depreciation. In the year of a sale, the asset gets depreciation under its convention, here half a year, and that depreciation also reduces basis.
- [o] \$32,525
  > Adjusted basis is \$100,000 - \$14,290 - \$24,490 - \$8,745 = \$52,475, so the gain is \$85,000 - \$52,475.
- \$41,270
  > This takes a full year's 2026 depreciation (\$17,490). Under the half-year convention, an asset sold during the year gets only half of that year's amount.

Basis is reduced by the depreciation allowed or allowable: the amount claimed, but not less than the amount allowable. Kodiak's adjusted basis reflects all three years: \$100,000 - \$14,290 for 2024 - \$24,490 for 2025 (allowable, though not claimed) - \$8,745 for 2026 (half a year) = \$52,475. The gain is \$85,000 - \$52,475 = \$32,525. Kodiak can still recover the missed \$24,490: because the error appears on only one return, it can amend its 2025 return.

```drawing
id: FIG-REG-00936
# The year that Kodiak skipped comes off basis too
text: A running total: Cost, $100,000; 2024, minus $14,290; 2025, not claimed, minus $24,490; 2026, half a year, minus $8,745; basis, $52,475. $85,000 - $52,475 = a gain of $32,525.
bridge h=380 $
- (start) Cost | 100000
- 2024 | -14290
- 2025, // not claimed | -24490
- 2026, // half a year | -8745
- (total) Basis | 52475
small $85,000 - $52,475 = a gain of $32,525
[phone]
table | Amount
- Cost | $100,000
- 2024 | (14,290)
- 2025, not claimed | (24,490)
- 2026, half a year | (8,745)
- (total) Basis | $52,475
small $85,000 - $52,475 = a gain of $32,525
```

</MultipleChoice>

#### When Too Much Was Deducted {/* #when-too-much-was-deducted */}

<Picture name="cafe" />

An error can run the other way. An asset in too short a class is written off too fast, and the change to the right class then adds income: a positive §481(a) adjustment. It is generally spread evenly over four years, the year of the change and the next three, as other income of the business. A taxpayer whose whole adjustment is less than \$50,000 may elect on Form 3115 to report all of it in the year of the change instead ([Publication 946](https://www.irs.gov/pub/irs-pdf/p946.pdf)), which makes sense in a year with a low tax rate or a loss to absorb it.

> **Example:** In June 2024, Polar Co. paid \$40,000 for a stone patio at its cafe. It elected out of bonus depreciation and entered the patio as 7-year property. A patio is a land improvement, 15-year property, and the reviewer of the 2026 schedule finds the error after two returns.
>
> 1. **Deducted for 2024 and 2025:** \$40,000 × (14.29% + 24.49%) = \$15,512
> 2. **Allowable:** \$40,000 × (5.00% + 9.50%) = \$5,800
> 3. **Too much:** \$15,512 - \$5,800 = \$9,712
> 4. **Added to income:** \$9,712 ÷ 4 = **\$2,428** in each year from 2026 through 2029
> 5. **Depreciation for 2026:** \$40,000 × 8.55% = \$3,420, not the \$6,996 that the 7-year table gives

```drawing
id: FIG-REG-00124
# Too much comes back over four years
text: Polar's positive adjustment of $9,712 is added to its income in four equal parts of $2,428, for 2026, 2027, 2028, and 2029.
slide: reg/7.7/other/2
columns h=360 $
- (legend) green Added to Polar's income
- 2026 | 2,428
- 2027 | 2,428
- 2028 | 2,428
- 2029 | 2,428
```

Had Polar built the patio in June 2025, only one return would be wrong. Polar could then simply amend its 2025 return and give back \$40,000 × (14.29% - 5.00%) = \$3,716 of the deduction, all of it in that one year.

<MultipleChoice id="MCQ-REG-01460">

In April 2024, Grizzly Inc. put in \$80,000 of sidewalks, 15-year property. It elected out of bonus depreciation and depreciated them as 7-year property for 2024 and 2025. The rates for those years are 14.29% and 24.49% for 7-year property and 5.00% and 9.50% for 15-year property. With its 2026 return, Grizzly files Form 3115 and elects to report the whole adjustment for 2026. What amount does it add to Grizzly's 2026 income?

- \$4,856
  > This spreads the adjustment over four years (\$19,424 ÷ 4). That is the general rule for an adjustment that adds to income, but Grizzly elected a single year, as a taxpayer may when the whole adjustment is less than \$50,000.
- \$11,992
  > This corrects only the 2025 return: \$80,000 × (24.49% - 9.50%). The adjustment reaches back over every year that used the wrong class.
- [o] \$19,424
  > Grizzly deducted \$31,024 for the two years, and only \$11,600 was allowable. The difference is less than \$50,000, so Grizzly may elect to report all of it in 2026.
- \$31,024
  > This is everything that Grizzly deducted for the sidewalks in the two years. The \$11,600 that the 15-year class allows was a proper deduction, so it does not come back.

A class that is too short is a wrong method, and two returns in a row used it, so Grizzly changes it with Form 3115 rather than amended returns. The §481(a) adjustment is the cumulative difference: \$80,000 × (14.29% + 24.49%) = \$31,024 deducted, less \$80,000 × (5.00% + 9.50%) = \$11,600 allowable, or \$19,424. An adjustment that adds to income is generally spread over the year of the change and the next three. Because the whole amount is less than \$50,000, Grizzly may elect to report it all in 2026, which can make sense in a year with a loss to absorb it.

</MultipleChoice>

#### Errors That Are Not a Method {/* #errors-that-are-not-a-method */}

<Picture name="receipts" />

Form 3115 is for a method, and not every depreciation error is one. Some are corrected on amended returns instead, however many years they ran, and with no §481(a) adjustment ([Publication 946](https://www.irs.gov/pub/irs-pdf/p946.pdf)):

- **An arithmetic or posting error,** such as a cost entered as \$52,000 instead of \$25,000.
- **A wrong placed-in-service date.** Under the [regulations](https://www.law.cornell.edu/cfr/text/26/1.446-1), correcting the date is not a change in method. They also let a taxpayer who finds the mistake leave the old returns alone and correct it by adjustments on this year's return and later ones.
- **A late or revoked election,** such as an election out of bonus depreciation that the taxpayer now regrets. This one generally needs the IRS's approval.

A wrong class, method, or convention is a method, and so is not depreciating an asset at all or leaving out bonus depreciation that no one elected out of. So the reviewer asks two questions about an old error: is it a method, and on how many returns in a row does it appear?

The second question has one exception. When the asset was placed in service only last year, so that just one return is wrong, the taxpayer may choose. It can amend that return, as long as it does so before it files this year's, or it can file Form 3115 with this year's return as if it had already adopted the method under [IRS automatic change procedures](https://www.irs.gov/irb/2025-24_IRB).

<MultipleChoice id="MCQ-REG-01461">

A review of Kodiak Corp.'s 2026 depreciation schedule turns up four problems. Each concerns a different asset, and each affected both the 2024 and the 2025 return. Which of them should Kodiak correct by filing Form 3115 with its 2026 return?

- A machine's cost was entered as \$68,000 instead of \$86,000
  > An arithmetic or posting error is not a method of accounting, however many returns repeat it. Kodiak corrects it on amended returns.
- A packaging line placed in service in January 2025 was entered as December 2024
  > Correcting a placed-in-service date is not a change in method. Kodiak may amend the old returns or correct the date by adjustments on this year's return and later ones.
- Bonus depreciation was elected out of for 2024 furniture, a choice that Kodiak now regrets
  > Nothing was computed wrongly. Taking back an election is not a change in method, and it generally needs the IRS's approval.
- [o] A delivery truck was depreciated as 7-year property instead of 5-year property
  > A wrong class is a method of accounting. Two returns in a row used it, so Kodiak changes it with Form 3115 and an adjustment for the earlier years.

Form 3115 changes a method of accounting: a wrong class, depreciation method, or convention, not depreciating an asset at all, or leaving out bonus depreciation that no one elected out of. Once two or more returns in a row have used the wrong method, the taxpayer files Form 3115 instead of amending. A posting error, a wrong placed-in-service date, and an election that the taxpayer regrets are not methods, however long they ran, so they get no Form 3115 and no §481(a) adjustment.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01462">

In March 2025, Dana, a sole proprietor, bought and placed in service a \$90,000 machine. She did not elect out of bonus depreciation, but her 2025 return deducted only regular MACRS. She has not yet filed her 2026 return, and she wants the missed deduction for 2026, when her tax rate is higher. What should Dana do?

- Amend her 2025 return, because only one return is wrong
  > Dana may amend, but that puts the deduction in 2025, the year with the lower rate. For an asset placed in service only last year, amending is one of two choices.
- [o] File Form 3115 with her 2026 return
  > The machine was placed in service only last year, so Dana may treat the error as a method that she has already adopted. The missed amount is then deducted in full for 2026.
- Add the missed amount to the machine's 2026 MACRS deduction
  > A later year's depreciation is never increased to make up for an earlier one. The missed amount is an adjustment of its own, and it takes Form 3115 to claim it.
- Wait until two returns have the error, and then file Form 3115
  > Dana does not have to wait. Waiting would mean filing a 2026 return that she knows is wrong, and it would move the deduction to 2027.

Leaving out bonus depreciation that no one elected out of is a wrong method, and a taxpayer generally adopts a method only by using it on two returns in a row. So one wrong return is usually amended. There is an exception for an asset placed in service in the year just before: the taxpayer may amend that one return before filing this year's, or file Form 3115 with this year's return as if the method had been adopted. The missed deduction lowers income, so with Form 3115 all of it falls in 2026, the year that Dana prefers.

</MultipleChoice>

### Correcting a Section 179 Election {/* #correcting-a-section-179-election */}

<Picture name="form" />

Sometimes a review shows that the problem with an earlier year was the election, not the arithmetic: the taxpayer could have expensed an asset and did not, or expensed one it would rather have depreciated. The two first-year elections are corrected very differently.

Section 179 is flexible. It is elected asset by asset for the year the property is placed in service, and the taxpayer may make, change, or revoke the election on an amended return for that year without the IRS's consent, as long as the year is still open. A revocation is final: once revoked, the election for that property cannot be made again. The deduction also belongs only to the placed-in-service year. An asset that was not expensed in that year cannot be expensed on a later return; its remaining basis is simply depreciated. The fix is an amended return, not Form 3115.

The election out of bonus depreciation is rigid by comparison. It is made on a timely filed return (including extensions) for the placed-in-service year and covers every asset in the class, and once made, it generally can be revoked only with the IRS's consent.

> **Example:** Polar Co. placed a \$60,000 machine (7-year property) in service in 2025, elected out of bonus depreciation for 7-year property, and claimed \$8,574 of MACRS (14.29%). Reviewing the 2026 schedule, its controller sees that Polar's 2025 taxable income could easily have absorbed the machine's full cost. Polar can amend its 2025 return to expense the \$60,000 under Section 179, which replaces the 2025 MACRS and leaves nothing to depreciate in 2026. Claiming Section 179 on the 2026 return would not work, and dropping the election out would need the IRS's consent.

<MultipleChoice id="MCQ-REG-00346">

On its timely filed 2025 return, Bear Co. elected out of bonus depreciation for 7-year property and claimed \$12,861 of MACRS on a \$90,000 machine placed in service that year. In March 2027, with the 2025 return still open, Bear wants to deduct the machine's full cost for 2025, when its taxable income was large enough to absorb it. What should Bear do?

- Elect Section 179 on its 2026 return for the machine's remaining basis
  > Section 179 is available only for the year the property is placed in service. The machine went into service in 2025, so an election on the 2026 return cannot reach it.
- Amend its 2025 return to revoke the election out of bonus depreciation
  > Once made, an election out of bonus depreciation generally can be revoked only with the IRS's consent, so Bear cannot simply undo it on an amended return.
- File Form 3115 to change its depreciation method for the machine
  > Form 3115 changes a method of accounting, such as an impermissible method used on two or more returns. Bear's MACRS was correct given its election; what it wants is a Section 179 election, which is made on an amended return.
- [o] Amend its 2025 return to elect Section 179 for the machine
  > A Section 179 election can be made on an amended return for the placed-in-service year without the IRS's consent while that year is open, so Bear can expense the \$90,000 for 2025.

Section 179 is elected for the year property is placed in service, and the regulations let a taxpayer make, change, or revoke the election on an amended return for that year without the IRS's consent. Bear amends its 2025 return to expense the \$90,000, which its 2025 business income can absorb; that replaces the \$12,861 of 2025 MACRS and leaves no basis to depreciate on the 2026 schedule. The election out of bonus depreciation, by contrast, generally needs the IRS's consent to revoke, and Section 179 cannot be claimed in a year after the property was placed in service.

</MultipleChoice>

### Property Converted From Personal Use {/* #property-converted-from-personal-use */}

<Picture name="car" />

A sole proprietor's schedule often includes property the owner used personally before putting it to work in the business: a car, a computer, or part of a home. Two inputs need checking. The placed-in-service date is the date of conversion, not the date of purchase. And the depreciable basis is the **lesser** of the property's adjusted basis and its fair market value on the date of conversion, so a decline in value while the property was personal is never deducted as depreciation. Software usually takes cost as the basis, so the reviewer enters the lower value when there is one.

A **home office** adds a classification trap. The business part of a home is nonresidential real property, depreciated straight-line over 39 years under the mid-month convention, even though the home itself is residential; the 27.5-year period is for buildings rented out as dwellings. Only the building is depreciated, so the land is split out of both the adjusted basis and the fair market value before the lesser one is chosen.

> **Example:** Morgan bought a home for \$330,000, of which \$50,000 was for the land. In March 2026 she began using a converted bedroom, 10% of the home, regularly and exclusively as her office. The home was then worth \$300,000, including land worth \$60,000.
>
> 1. **Building's adjusted basis:** \$330,000 - \$50,000 = \$280,000
> 2. **Building's value:** \$300,000 - \$60,000 = \$240,000, which is lower, so depreciation starts from it
> 3. **Office's depreciable basis:** 10% × \$240,000 = \$24,000
> 4. **Depreciation for 2026,** over 39 years from the middle of March: \$24,000 ÷ 39 × 9.5/12 = **\$487**

<MultipleChoice id="MCQ-REG-00347">

Sam, a self-employed designer, began using 10% of a home as a regular and exclusive home office on August 1, 2026. Sam bought the home in 2018 for \$464,000, including \$100,000 for the land. On August 1, 2026, it was worth \$422,000, including land worth \$110,000. Sam uses the regular method, and business income far exceeds the office's expenses. Computing depreciation directly rather than from the IRS tables, what is Sam's 2026 depreciation deduction for the home office?

- [o] \$300
  > The basis is 10% of the lesser of the building's adjusted basis (\$364,000) and its value (\$312,000), or \$31,200, depreciated over 39 years for 4.5 months: \$31,200 ÷ 39 × 4.5/12.
- \$350
  > This uses the building's adjusted basis, \$36,400 for the office. For property converted from personal use, the depreciable basis is the lesser of adjusted basis and fair market value at conversion.
- \$425
  > This uses the 27.5-year period for residential rental property. The business part of a home is nonresidential real property, depreciated over 39 years.
- \$800
  > This is a full year's depreciation. The office was placed in service in August, and the mid-month convention allows half of August plus September through December.

The building's adjusted basis is \$464,000 - \$100,000 = \$364,000, and its value at conversion is \$422,000 - \$110,000 = \$312,000. The lesser, \$312,000, times the 10% business part gives a depreciable basis of \$31,200. A home office is nonresidential real property, depreciated straight-line over 39 years under the mid-month convention: \$31,200 ÷ 39 = \$800 a year, times 4.5/12 for half of August and all of September through December, or \$300.

```drawing
id: FIG-REG-00937
# Take out the land first, and then compare
text: Bars to compare. Sam's adjusted basis: $364,000 (building) and $100,000 (land). Value on August 1: $312,000 (building: lower, so it counts) and $110,000 (land).
stack max=464000 Sam's adjusted basis
- gray 364000 $364,000 ;; Building
- (hatch) 100000 $100,000 ;; Land
stack max=464000 Value on August 1
- green 312000 __$312,000__ ;; Building: lower, so it counts
- (hatch) 110000 $110,000 ;; Land
```

</MultipleChoice>

### Business Use That Falls to 50% or Less {/* #business-use-that-falls-to-50-or-less */}

<Picture name="calendar" />

The more-than-50% test for listed property is not passed once and forgotten. It applies in every year of the recovery period, so each year's schedule needs that year's business-use percentage from that year's log. Tax software usually carries last year's percentage forward until someone changes it, which is how a vehicle that has drifted into mostly personal use keeps getting accelerated depreciation.

When business use of listed property falls to 50% or less after the first year, two things happen. First, the taxpayer **recaptures** the excess depreciation: the depreciation claimed in earlier years, including bonus depreciation and any Section 179 deduction, minus the depreciation ADS straight-line would have allowed for those years at their actual business use. The excess is ordinary income in the year business use drops, figured on Form 4797, Part IV, and it is added to the property's basis. Second, from that year on, the property is depreciated under ADS straight-line, as if ADS had applied from the start, on each year's business-use percentage.

> **Example:** In 2025 Rowan, a self-employed electrician, bought a new pickup truck with a gross vehicle weight rating of 7,500 pounds for \$40,000. It is listed property but not a passenger automobile, so no dollar cap applies. Business use was 90%, and Rowan claimed 100% bonus depreciation on the business portion, \$36,000. In 2026 business use falls to 40%.
>
> 1. **What ADS would have allowed for 2025:** \$36,000 × 10% = \$3,600
> 2. **Recapture in 2026 income:** \$36,000 - \$3,600 = **\$32,400**
> 3. **Depreciation for 2026,** at the second-year ADS rate on the 2026 business portion: \$40,000 × 40% × 20% = **\$3,200**

<MultipleChoice id="MCQ-REG-00348">

In May 2025, Jordan, who is self-employed, bought a new pickup truck with a gross vehicle weight rating of 7,000 pounds for \$50,000. Business use was 80% in 2025, and Jordan claimed 100% bonus depreciation on the business portion, \$40,000. The 2026 mileage log shows 40% business use. For 5-year property under the half-year convention, the rates for the first two years are 10% and 20% under ADS and 20% and 32% under regular MACRS. What amount of excess depreciation must Jordan include in income for 2026?

- \$32,000
  > This compares the bonus depreciation with regular MACRS for 2025 (\$40,000 × 20% = \$8,000). Excess depreciation is measured against ADS straight-line.
- [o] \$36,000
  > Jordan claimed \$40,000 for 2025, and ADS would have allowed \$40,000 × 10% = \$4,000, so \$36,000 is recaptured.
- \$38,000
  > This figures 2025 ADS on the 2026 business-use percentage (\$50,000 × 40% × 10% = \$2,000). The comparison uses each earlier year's actual business use, 80% for 2025.
- \$40,000
  > This recaptures all of the bonus depreciation. Only the excess over what ADS would have allowed is recaptured.

Listed property must stay above 50% business use in every year of its recovery period. When business use falls to 50% or less, the taxpayer includes in income the depreciation claimed in earlier years, here \$40,000 of bonus depreciation, minus the depreciation ADS would have allowed for those years: \$50,000 × 80% × 10% = \$4,000. Jordan includes \$36,000 in 2026 income, adds it to the truck's basis, and depreciates the truck under ADS from 2026 on: \$50,000 × 40% × 20% = \$4,000 for 2026.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00349">

In March 2025, Bear Co. bought a \$60,000 sport utility vehicle with a gross vehicle weight rating of 6,500 pounds for its president, who owns 60% of its stock. Business use was 75% in 2025, and Bear claimed \$9,000 of MACRS, with no bonus depreciation or Section 179 expense. The draft 2026 schedule still uses 75%, but the mileage log shows 45%. For 5-year property under the half-year convention, the rates for the first two years are 20% and 32% under MACRS and 10% and 20% under ADS. What is Bear's 2026 depreciation deduction for the vehicle?

- \$2,700
  > This applies the first-year ADS rate (\$60,000 × 45% × 10%). The vehicle is depreciated as if ADS had applied from the start, so 2026, its second year, takes the second-year rate.
- [o] \$5,400
  > Business use is now 50% or less, so the vehicle switches to ADS, at the second-year rate on the 2026 business-use basis: \$60,000 × 45% × 20%.
- \$8,640
  > This keeps regular MACRS at the second-year rate (\$60,000 × 45% × 32%). Once business use is 50% or less, only ADS straight-line is allowed.
- \$14,400
  > This is the draft's figure: regular MACRS on the 75% carried forward from 2025 (\$60,000 × 75% × 32%). The log shows 45%, which also ends MACRS.

Business use fell from 75% to 45%, so for 2026 and later years the vehicle is depreciated under ADS straight-line on each year's business-use basis: \$60,000 × 45% × 20% = \$5,400. Bear also recaptures the excess of the \$9,000 it claimed for 2025 over the \$4,500 ADS would have allowed (\$60,000 × 75% × 10%), including \$4,500 in 2026 income and adding it to the vehicle's basis. Because the president owns more than 5% of Bear, his personal miles cannot count as business use.

```drawing
id: FIG-REG-00938
# One log changes the basis and the method
text: A table. Business use, 2025: 75%; 2026: 45%. Basis, 2025: $45,000; 2026: $27,000. Method, 2025: MACRS, 20%; 2026: ADS, 20%. Depreciation, 2025: $9,000; 2026: $5,400.
table | 2025 | 2026
- Business use | 75% | 45%
- Basis | $45,000 | $27,000
- Method | MACRS, 20% | ADS, 20%
- (total) Depreciation | $9,000 | __$5,400__
[phone]
table | 2025 | 2026
- Business use | 75% | 45%
- Basis | $45,000 | $27,000
- Method | MACRS | ADS
- Rate | 20% | 20%
- (total) Deduction | $9,000 | __$5,400__
```

</MultipleChoice>

### Worked Example: Bram's Cider House {/* #worked-example-brams-cider-house */}

<Picture name="reg/7.7/bram" />

Bram presses apples and sells the cider from a small building he owns. He is a sole proprietor, so his depreciation goes from Form 4562 to Schedule C, line 13. His profit for 2026, before any depreciation, is \$290,000. The draft return deducts \$433,641 of depreciation, which turns the profit into a loss of \$143,641, and the software raises seven messages about the schedule.

Three facts apply to every asset. Bram ordered everything he bought in 2026 during that year. He wants bonus depreciation on whatever qualifies. And he elected out of it for every class of property in 2023, when he bought the old press and the truck.

| Asset | What the draft enters | Draft deduction |
|---|---|---:|
| Old press, June 2023 | \$40,000, 7-year, fourth year | \$4,996 |
| Refrigerated truck, June 2023 | \$50,000, 7-year, fourth year | 6,245 |
| New press, September 2026 | \$52,000, bonus | 52,000 |
| Bottling line, December 2026 | \$160,000, bonus | 160,000 |
| Extension of the building, May 2026 | \$117,000, QIP, bonus | 117,000 |
| Pickup truck, March 2026 | \$48,000, 80% business use, bonus | 38,400 |
| Garden fence, June 2026 | \$24,000, Section 179 | 24,000 |
| Cider tank, April 2026 | \$31,000, bonus | 31,000 |
| **Total, Form 4562, line 22** | | **\$433,641** |

#### Six Messages and the Papers That Answer Them {/* #six-messages-and-the-papers-that-answer-them */}

No rule settles a message until a document has settled the fact. Take the date first, because it can change the convention for everything bought in the year, and leave Section 179 until the other deductions are right.

1. **"The bottling line was placed in service in the last month of the year."** The invoice is dated November 20, and the line was delivered on December 18. The installer's report says that it was put together and tested on January 14, 2027. It was not ready for use in 2026, so the draft's \$160,000 becomes **\$0**, and the line goes on the 2027 schedule. It was acquired after January 19, 2025, so it gets 100% bonus depreciation then. Moving it also settles the convention. In December 2026, it would have been about 52% of the property that counts in the [40% test](./cost-recovery-depreciation-and-amortization.md#mid-quarter-convention). Without it, nothing was placed in service in the last quarter, so the half-year convention applies.
2. **"Confirm that this improvement is inside the building."** The builder's invoice reads "extension," with \$30,000 for a foundation, \$52,000 for outside walls, and \$35,000 for a roof. An enlargement is not QIP. It is part of the building: 39-year property, with no bonus depreciation and no Section 179. The elective 100% allowance for [qualified production property](./cost-recovery-depreciation-and-amortization.md#qualified-production-property) does not help, because it excludes facilities that prepare and sell food or beverages at retail in the same building. The first-year rate for May is 1.605%, so \$117,000 becomes **\$1,878**.
3. **"Business use is 80%. Is there written evidence?"** The mileage log shows 15,000 miles: 7,200 for deliveries and supplies, 4,800 between home and the cider house, and 3,000 for personal trips. Bram had counted the drive to work, but commuting is personal. Business use is 7,200 ÷ 15,000 = 48%, which is not more than half, so the pickup gets no bonus depreciation, only ADS straight-line over 5 years. The pickup is rated at more than 6,000 pounds, so the dollar caps on passenger automobiles do not apply to it. The first year's rate under the half-year convention is 10%: \$48,000 × 48% × 10% = **\$2,304**.
4. **"The old press takes a full year of depreciation. Is it still in use?"** The dealer's invoice of September 9 shows a new press for \$70,000, less \$18,000 for the old one, and \$52,000 due in cash. Bram traded the old press in. A tax-free like-kind exchange applies only to real property now, so a trade-in of equipment is treated as a sale and a purchase. The new press cost what Bram gave for it, cash and old press together: **\$70,000**, all of it bonus depreciation. The old press gets half of its fourth-year depreciation for 2026, **\$2,498** (\$40,000 × 12.49% × ½). Its prior 2023-2025 MACRS depreciation totaled **\$22,508** (\$40,000 × 56.27%, the sum of the 7-year half-year rates of 14.29%, 24.49%, and 17.49%), leaving an adjusted basis of \$40,000 - \$22,508 - \$2,498 = \$14,994. On Form 4797, the \$18,000 trade-in produces a \$3,006 gain, taxed as ordinary income under depreciation recapture rules (Section 1245 recapture details are tested in TCP).
5. **"Section 179 is elected on a 15-year asset."** Some 15-year property qualifies for Section 179, such as QIP. A fence around the tasting garden is a land improvement, and it does not. But a land improvement does get bonus depreciation, so the deduction is still **\$24,000**. It moves from line 12 of Form 4562 to line 14a.
6. **"The tank's cost is more than its invoice."** The tank's invoice is for \$27,500. The file also has a \$1,300 freight bill and \$2,200 from the plumber who installed it. Freight and installation are part of an asset's cost, so **\$31,000** is right. Change nothing, and write a note that names the three papers.

```drawing
id: FIG-REG-00125
# A trade-in is a sale and a purchase
text: The two halves of the trade-in on September 9, 2026. The sale: the old press goes for $18,000, less its adjusted basis of $14,994, for an ordinary gain of $3,006 on Form 4797. The purchase: the new press costs $70,000, which is $52,000 in cash and $18,000 in value, and all of it gets bonus depreciation on Form 4562.
slide: reg/7.7/trade/3
buckets h=190
- ![truck-key] The sale of the old press
  - $18,000, less a basis of $14,994
  - __$3,006 of ordinary gain__, Form 4797
- ![new-chest] The purchase of the new one
  - $52,000 in cash and $18,000 in value
  - __$70,000 of bonus__, Form 4562
```

The fifth message changes no total, but it still matters. Section 179 is limited to the income of Bram's businesses and wages, and bonus depreciation is not, so the same \$24,000 on the wrong line could have been carried forward instead of deducted.

<MultipleChoice id="MCQ-REG-01463">

In September 2026, Polar Co. buys a new machine priced at \$90,000. The dealer takes Polar's old machine at its fair market value, \$22,000, and Polar pays the other \$68,000 in cash. The old machine's adjusted basis, after its 2026 depreciation, is \$15,000. Polar did not elect out of bonus depreciation. What are Polar's bonus depreciation on the new machine and its gain on the old one, respectively?

- \$68,000; \$0
  > This treats the \$22,000 as a discount. It is what Polar received for the old machine, so it is the price of a sale and part of the new machine's cost.
- \$68,000; \$7,000
  > The gain is right, but the cost is not. Polar gave up a machine worth \$22,000 as well as the cash, and both are part of what the new one cost.
- \$83,000; \$0
  > This puts off the gain and adds the old machine's \$15,000 basis to the cash, as in a like-kind exchange. That treatment is now only for real property.
- [o] \$90,000; \$7,000
  > The new machine cost \$68,000 in cash plus \$22,000 in value, all of it eligible for bonus depreciation. The old one was sold for \$22,000 against a basis of \$15,000.

A trade-in of equipment is a sale and a purchase, because a like-kind exchange is now only for real property. The sale: \$22,000 less an adjusted basis of \$15,000 is a gain of \$7,000, reported on Form 4797. The purchase: the new machine costs \$68,000 + \$22,000 = \$90,000, and since Polar acquired it after January 19, 2025, all of it is deductible as bonus depreciation. An entry for only the cash on the dealer's invoice misses both halves.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01464">

In March 2026, Leo, a sole proprietor, buys a new pickup truck for \$60,000, his only addition for the year. Its gross vehicle weight rating is 7,000 pounds, so no dollar cap applies. Leo's log shows 20,000 miles: 9,000 to customers, 4,000 between his home and his shop, and 7,000 on personal trips. The first-year rates are 20% under MACRS and 10% under ADS. What is Leo's 2026 depreciation deduction for the truck?

- [o] \$2,700
  > Driving between home and the shop is commuting, which is personal. Business use is 9,000 ÷ 20,000 = 45%, not more than half, so the truck gets only ADS: \$60,000 × 45% × 10%.
- \$5,400
  > This has the right business use, 45%, but applies the MACRS rate (\$60,000 × 45% × 20%). Listed property used 50% or less for business must use ADS straight-line.
- \$27,000
  > This takes bonus depreciation on the 45% used for business. Bonus depreciation on listed property requires business use of more than 50%.
- \$39,000
  > This counts the 4,000 miles to and from the shop as business, which makes 65% and would allow bonus depreciation (\$60,000 × 65%). Commuting is personal.

The log decides this one, not the software. The miles to customers are business, and the miles between home and a regular workplace are commuting, which is personal however necessary it is. So business use is 9,000 ÷ 20,000 = 45%. A pickup truck is listed property, and at 50% or less it gets no bonus depreciation and no Section 179, only ADS straight-line over 5 years. With a half year in the first year, the deduction is \$60,000 × 45% × 10% = \$2,700.

```drawing
id: FIG-REG-00939
# Driving to his shop does not count
text: A bar. Leo's 20,000 miles: 9,000 (to customers: 45%), 4,000 (home to shop), 7,000 (personal) and Half. $60,000 × 45% × 10% = $2,700.
stack max=20000 Leo's 20,000 miles
- green 9000 9,000 ;; To customers: 45%
- (hatch) 4000 4,000 ;; Home to shop
- gray 7000 7,000 ;; Personal
- (mark) 10000 Half
small $60,000 × 45% × 10% = $2,700
```

</MultipleChoice>

#### The Truck's Three Wrong Years {/* #the-trucks-three-wrong-years */}

The seventh message says that a truck is in the 7-year class. Trucks are 5-year property, so Bram has deducted too little since 2023:

| Year | Deducted, 7-year | Allowable, 5-year | Missed |
|---|---:|---:|---:|
| 2023 | \$7,145 | \$10,000 | \$2,855 |
| 2024 | 12,245 | 16,000 | 3,755 |
| 2025 | 8,745 | 9,600 | 855 |
| **Total** | **\$28,135** | **\$35,600** | **\$7,465** |

<Picture name="delivery-truck" />

A wrong class is a method, and three returns in a row have used it. So Bram does not amend them. He files Form 3115 with his 2026 return and makes two corrections:

- **This year's depreciation** uses the 5-year table: \$50,000 × 11.52% = \$5,760, which is \$485 less than the draft's \$6,245.
- **The three earlier years** come in at once, as a negative §481(a) adjustment of \$7,465. It is not depreciation for 2026, so it stays off Form 4562. A sole proprietor deducts it with other expenses, in Part V of Schedule C ([Instructions for Schedule C](https://www.irs.gov/pub/irs-pdf/i1040sc.pdf)).

<MultipleChoice id="MCQ-REG-01465">

In May 2023, Nora, a sole proprietor, placed \$40,000 of computers in service. She elected out of bonus depreciation and depreciated them as 7-year property for 2023 through 2025. They are 5-year property.

| Year | 5-year rate | 7-year rate |
|---|---:|---:|
| 2023 | 20.00% | 14.29% |
| 2024 | 32.00% | 24.49% |
| 2025 | 19.20% | 17.49% |
| 2026 | 11.52% | 12.49% |

With her 2026 return, Nora files Form 3115 to correct the class. What amounts should she deduct for 2026 as depreciation on the computers and as the adjustment for the earlier years, respectively?

- \$4,608; \$1,493
  > This spreads the adjustment over four years (\$5,972 ÷ 4). Only an adjustment that adds to income is spread. One that lowers income is deducted in full in the year of the change.
- [o] \$4,608; \$5,972
  > Depreciation for 2026 uses the 5-year table, \$40,000 × 11.52%. The \$5,972 that the 7-year class missed in 2023 through 2025 is deducted all at once.
- \$4,996; \$5,972
  > The adjustment is right, but the depreciation still uses the 7-year table (\$40,000 × 12.49%). The change to the correct class covers 2026 too.
- \$10,580; \$0
  > This adds the missed amounts to the year's depreciation. They are not depreciation for 2026, so they are deducted separately and stay off Form 4562.

A wrong class on three returns in a row takes Form 3115 and two corrections. This year's depreciation comes from the right table: \$40,000 × 11.52% = \$4,608. The earlier years come in as a §481(a) adjustment: \$40,000 × (20.00% + 32.00% + 19.20%) = \$28,480 allowable, less \$40,000 × (14.29% + 24.49% + 17.49%) = \$22,508 deducted, or \$5,972. It lowers income, so all of it is deducted in 2026, with the other expenses on Schedule C rather than on Form 4562.

</MultipleChoice>

#### The Corrected Schedule {/* #the-corrected-schedule */}

| Asset | Draft | Corrected | Form 4562 |
|---|---:|---:|---|
| Old press | \$4,996 | \$2,498 | Line 17 |
| Refrigerated truck | 6,245 | 5,760 | Line 17 |
| New press | 52,000 | 70,000 | Line 14a |
| Bottling line | 160,000 | 0 | None in 2026 |
| Extension | 117,000 | 1,878 | Line 19j |
| Pickup truck | 38,400 | 2,304 | Lines 27 and 21 |
| Garden fence | 24,000 | 24,000 | Line 14a, not line 12 |
| Cider tank | 31,000 | 31,000 | Line 14a |
| **Total, line 22** | **\$433,641** | **\$137,440** | |

```drawing
id: FIG-REG-00126
# From the draft to the corrected total
text: The draft's depreciation of $433,641, less $160,000 for the bottling line, less $115,122 for the extension, less $36,096 for the pickup truck, plus $15,502 for the two presses together, less $485 for the refrigerated truck, is $137,440.
slide: reg/7.7/sum
bridge h=430 $
- (start) Draft | 433,641
- Bottling // line | -160,000
- Extension | -115,122
- Pickup | -36,096
- Presses | +15,502
- Truck | -485
- (total) Correct | 137,440
[phone]
table Depreciation for 2026 |
- Draft | $433,641
- Bottling line | (160,000)
- Extension | (115,122)
- Pickup | (36,096)
- Presses | 15,502
- Truck | (485)
- (total) Correct | $137,440
```

Schedule C now shows a profit of \$290,000 - \$137,440 - \$7,465 = **\$145,095**, where the draft showed a loss of \$143,641, and the \$3,006 gain on the old press comes in separately, through Form 4797. Not one of the errors was in the software's arithmetic. Each came from something a person had typed in, and each was settled by a paper that the software had never seen.

<MultipleChoice id="MCQ-REG-01466">

Grizzly Inc.'s draft 2026 Form 4562 shows total depreciation of \$260,000, including its Section 179 expense. The reviewer finds errors in three of the assets. Everything else in the draft is right, and Grizzly did not elect out of bonus depreciation.

| Asset | Draft deduction | What the documents show |
|---|---|---|
| Machine | \$90,000, bonus | Installed and tested in January 2027 |
| Used van | \$8,000, a full year | Sold in August 2026; half-year convention |
| Fence | \$30,000, Section 179 | 15-year land improvement, bought new in 2026 |

What total should the corrected Form 4562 show?

- \$136,000
  > This takes the fence's \$30,000 off. A land improvement does not qualify for Section 179, but it gets bonus depreciation, so the same amount moves to another line.
- \$162,000
  > This takes the van's whole \$8,000 off. An asset sold during the year still gets half of the year's depreciation under the half-year convention.
- [o] \$166,000
  > The machine's \$90,000 comes off, and so does half of the van's \$8,000. The fence's \$30,000 only moves from Section 179 to bonus depreciation.
- \$170,000
  > This leaves the van's full \$8,000 in. In the year of a sale, the half-year convention allows only half of the year's amount.

Three findings make two changes to the total. The machine was not ready for use until January 2027, so its \$90,000 leaves the 2026 schedule and goes on the next one. The van was sold, so it keeps half of its \$8,000. The fence is on the wrong line but at the right amount: land improvements do not qualify for Section 179, and they do get 100% bonus depreciation. So the total is \$260,000 - \$90,000 - \$4,000 = \$166,000. The fence's correction still matters, because Section 179 is limited to business income and bonus depreciation is not.

```drawing
id: FIG-REG-00940
# The fence changes lines, not the total
text: A table. Machine, Draft: $90,000; Corrected: $0. Used van, Draft: 8,000; Corrected: 4,000. Fence, Draft: 30,000; Corrected: 30,000. All others, Draft: 132,000; Corrected: 132,000. Total, Draft: $260,000; Corrected: $166,000. The fence moves from Section 179 to bonus.
table Asset | Draft | Corrected
- Machine | $90,000 | $0
- Used van | 8,000 | 4,000
- Fence | 30,000 | __30,000__
- All others | 132,000 | 132,000
- (total) Total | $260,000 | $166,000
small The fence moves from Section 179 to bonus.
```

</MultipleChoice>

---

## Quick Reference {/* #quick-reference */}

### Recovery Periods and Eligibility {/* #recovery-periods-and-eligibility */}

| Asset | Recovery period and method | Convention | Bonus | Section 179 |
|---|---|---|---|---|
| Computers, cars, light trucks | 5-year, 200% DB | HY or MQ | Yes | Yes |
| Office furniture; machinery in many industries (food processing, for example) | 7-year, 200% DB | HY or MQ | Yes | Yes |
| Land improvements (paving, fences, sidewalks) | 15-year, 150% DB | HY or MQ | Yes | No |
| Qualified improvement property (QIP) | 15-year, straight-line | HY or MQ | Yes | Yes |
| Nonresidential building | 39-year, straight-line | Mid-month | No | No |
| [Qualified production property (QPP)](./cost-recovery-depreciation-and-amortization.md#qualified-production-property) | 39-year, straight-line (or elective 100% special allowance) | Mid-month | Separate 100% election | No |
| Roof or rooftop HVAC unit on a nonresidential building | 39-year, straight-line | Mid-month | No | Yes |
| Land | Not depreciable | None | No | No |

<Picture name="wall-paint" />

**QIP** is an improvement to the interior of a nonresidential building made after the building was first placed in service (by anyone), other than an enlargement, an elevator or escalator, or the internal structural framework. Location matters for building systems. Section 179 covers HVAC, fire protection, alarm, and security systems added to a nonresidential building wherever they are, but only interior work, such as new ductwork or sprinklers inside an existing office building, can be QIP and get bonus depreciation. A roof or a rooftop HVAC unit is outside, so it stays 39-year property.

Bonus depreciation is **100%** for eligible property acquired and placed in service after January 19, 2025, new or used, as long as a used asset was not previously used by the taxpayer and was not bought from a related party. Property acquired earlier, including property bought under a written binding contract signed before January 20, 2025, stays on the old phase-down: **20%** if placed in service in 2026 and nothing after that. Listed property used 50% or less for business gets neither bonus depreciation nor Section 179.

<Picture name="cash" />

The exercise in [Review Exercise: Depreciation Schedule](./reviewing-a-depreciation-schedule.md#exercise-kodiak-coffee-inc) uses indexed amounts for 2026, which an exam question would give you. For 2026, the Section 179 dollar limit is \$2,560,000, reduced dollar for dollar by the cost of Section 179 property placed in service above \$4,090,000, and a sport utility vehicle over 6,000 pounds is limited to \$32,000 of Section 179 expense. For 2027, those indexed Section 179 amounts increase to a \$2,640,000 dollar limit, a \$4,230,000 phase-out threshold, and a \$33,100 heavy SUV cap. A passenger automobile placed in service in 2026 may be depreciated by no more than \$20,300 in its first year if bonus depreciation applies, or \$12,300 if it does not, with each cap multiplied by the business-use percentage.

<MultipleChoice id="MCQ-REG-00350">

In 2026, Grizzly Inc. makes four improvements to the office building it has owned and used since 2015. Grizzly signed every contract in 2026 and did not elect out of bonus depreciation for any class of property. Which of the following improvements is eligible for bonus depreciation?

- A replacement roof over the whole building
  > A roof is a structural part of the building, so it is 39-year property, which bonus depreciation does not cover. It can, however, be expensed under Section 179.
- A new passenger elevator for the lobby
  > Elevators and escalators are expressly excluded from qualified improvement property, so the elevator is 39-year property with no bonus depreciation.
- A two-story addition that enlarges the building
  > An enlargement is excluded from qualified improvement property. The addition is part of the building and is depreciated over 39 years.
- [o] New interior walls, ceilings, and lighting
  > Interior, nonstructural improvements to a nonresidential building made after it was first placed in service are qualified improvement property: 15-year property eligible for 100% bonus depreciation.

Qualified improvement property is an improvement to the interior of a nonresidential building made after the building was first placed in service, other than an enlargement, an elevator or escalator, or the internal structural framework. QIP is 15-year property, so it qualifies for bonus depreciation, which is 100% for property acquired after January 19, 2025. The roof, the elevator, and the addition are all 39-year property, which bonus depreciation does not reach. Of the three, only the roof can be expensed under Section 179, which covers roofs, HVAC, fire protection and alarm systems, and security systems on nonresidential buildings.

```drawing
id: FIG-REG-00941
# Three exits before an improvement gets 15 years
text: Questions in order. Is it inside the building? If no: The roof: 39 years. Does it enlarge the building? If yes: The addition: 39 years. Is it an elevator or part of the frame? If yes: The elevator: 39 years. At the end: Walls, ceilings, lighting: bonus.
fork
- Is it inside the building? | No > The roof: 39 years
- Does it enlarge the building? | Yes > The addition: 39 years
- Is it an elevator or part of the frame? | Yes > The elevator: 39 years
- (end) Walls, ceilings, lighting: bonus
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00351">

In 2026, under contracts signed that year, Grizzly Inc. builds a customer parking lot next to the office building it has used since 2012. It pays \$50,000 for the land, \$100,000 for paving, curbs, and fencing, and \$200,000 for a new HVAC unit on the building's roof. Grizzly did not elect out of bonus depreciation and elects Section 179 for any cost that qualifies for it but not for bonus depreciation. Neither Section 179 limit binds. What total amount may Grizzly deduct for 2026 through bonus depreciation and Section 179?

- \$100,000
  > This takes bonus depreciation on the land improvements but leaves the HVAC unit to 39-year depreciation with the building. A rooftop unit gets no bonus depreciation, but it qualifies for Section 179.
- \$200,000
  > This expenses the HVAC unit but misses the land improvements. Paving, curbs, and fencing are 15-year property, which qualifies for 100% bonus depreciation.
- [o] \$300,000
  > Bonus depreciation of \$100,000 on the land improvements, plus Section 179 expense of \$200,000 on the HVAC unit. The land is never depreciable.
- \$350,000
  > This includes the \$50,000 for the land. Land is not depreciable and qualifies for neither bonus depreciation nor Section 179.

Sort each cost into its class before computing. The land is not depreciable. The paving, curbs, and fencing are land improvements: 15-year property that qualifies for 100% bonus depreciation because it was acquired after January 19, 2025. The rooftop HVAC unit is a component of a nonresidential building and is not an interior improvement, so it is not qualified improvement property. It is 39-year property with no bonus depreciation, but Section 179 covers HVAC property on a nonresidential building placed in service after the building itself. The total is \$100,000 + \$200,000 = \$300,000.

</MultipleChoice>

#### Residential Rental Property {/* #residential-rental-property */}

The table covers business property, but many schedules also carry rental buildings, and a building with both apartments and commercial tenants has to be classified before it can be depreciated. A building is **residential rental property**, depreciated straight-line over 27.5 years, if 80% or more of its gross rental income for the year comes from dwelling units: houses or apartments used to provide living accommodations. A unit in a hotel, motel, or other establishment where more than half of the units are used on a transient basis is not a dwelling unit. If the owner lives in one of the units, its fair rental value counts as rent from a dwelling unit. A building that fails the 80% test is nonresidential real property, depreciated over 39 years. Either way, the building uses the mid-month convention and gets no bonus depreciation, because its recovery period is longer than 20 years, and the land under it is not depreciable.

> **Example:** Bear Co. owns two buildings, each with apartments above a ground-floor shop. In the first, the apartments bring in \$170,000 of the year's \$200,000 of rent, or 85%, so the building is residential rental property, depreciated over 27.5 years. In the second, they bring in \$150,000 of \$200,000, or 75%, so that building is nonresidential real property, depreciated over 39 years, even though most of its space is apartments.

<MultipleChoice id="MCQ-REG-00352">

In May 2026, Polar Co. buys a three-story building for \$1,058,000, of which \$200,000 is allocated to the land. The upper floors are apartments, and a pharmacy leases the ground floor. For 2026, Polar collects \$123,000 of rent from the apartments and \$27,000 from the pharmacy. Polar did not elect out of bonus depreciation for any class of property. Computing depreciation directly rather than from the IRS tables, what is Polar's 2026 depreciation deduction for the building?

- \$13,750
  > This uses 39 years. The apartments produce 82% of the rent, at least 80%, so the building is residential rental property, depreciated over 27.5 years.
- \$15,600
  > This applies the half-year convention. Residential rental buildings, like other buildings, use the mid-month convention.
- \$18,200
  > This counts June through December, 7 months, and leaves out May. Under the mid-month convention, the month the building is placed in service counts as half a month.
- [o] \$19,500
  > The building is residential rental property: \$858,000 ÷ 27.5 = \$31,200 a year, for 7.5 months (half of May plus June through December).

Rent from dwelling units is \$123,000 ÷ (\$123,000 + \$27,000) = 82% of the building's gross rental income, so it is residential rental property, depreciated straight-line over 27.5 years under the mid-month convention. The depreciable basis excludes the land: \$1,058,000 - \$200,000 = \$858,000. A full year is \$858,000 ÷ 27.5 = \$31,200, and May through December under the mid-month convention is 7.5 months: \$31,200 × 7.5/12 = \$19,500. No bonus depreciation applies, because the recovery period is longer than 20 years.

```drawing
id: FIG-REG-00942
# The pharmacy is small enough
text: A bar. 2026 rent: $150,000: $123,000 (apartments: 82%), $27,000 (pharmacy) and 80%. $858,000 over 27.5 years is $31,200 a year, and 7.5 months are $19,500.
stack max=150000 2026 rent: $150,000
- green 123000 $123,000 ;; Apartments: 82%
- gray 27000 $27,000 ;; Pharmacy
- (mark) 120000 80%
small $858,000 over 27.5 years is $31,200 a year, and 7.5 months are $19,500.
```

</MultipleChoice>

#### Section 179 Property Must Be Purchased {/* #section-179-property-must-be-purchased */}

<Picture name="reg/7.6/pickup" />

The table's last column says which classes qualify for Section 179, but how an asset was acquired matters too. Section 179 covers only property acquired by **purchase**, and the Code defines purchase narrowly. Property does not qualify if it was acquired:

- from a related person whose losses on a sale to the taxpayer would be disallowed, with an individual's family limited for this purpose to a spouse, ancestors, and lineal descendants;
- by one member of a controlled group of corporations from another member;
- with a basis carried over from the transferor, as with a gift or a tax-free contribution to a corporation or partnership; or
- from a decedent, with a basis equal to fair market value at death.

Used property qualifies, as long as it was purchased. Brothers and sisters are not on the family list, so a sole proprietor may expense equipment bought from a sibling but not from a parent or a child. Used property must meet the same purchase test to qualify for bonus depreciation, which is why a used asset bought from a related party gets neither deduction.

> **Example:** Nora, a sole proprietor, buys a used truck from her son for \$30,000 and a used trailer from her sister for \$10,000. Her son is a lineal descendant, so the truck is not purchased property: it gets regular MACRS, with no Section 179 deduction and no bonus depreciation. Her sister is not on the family list, so Nora may expense the trailer.

<MultipleChoice id="MCQ-REG-00353">

Dana, a sole proprietor who runs a cabinet shop, acquired four pieces of used equipment in 2026 and placed each of them in service in her shop. Which of the following qualifies for a Section 179 deduction?

- A drill press she bought from her father
  > Her father is an ancestor, and property acquired from an ancestor is not purchased for Section 179 purposes, whatever price she paid.
- A table saw she inherited from her aunt
  > Inherited property takes a basis equal to its fair market value at the decedent's death, and property with that basis is not purchased for Section 179, even though an aunt is not a related person.
- A sander she received as a gift from a friend
  > A gift takes its basis from the donor, and property whose basis carries over from the transferor is not purchased for Section 179.
- [o] A lathe she bought from her brother
  > A brother is not on the family list for this rule, which includes only a spouse, ancestors, and lineal descendants, so the lathe is purchased property and qualifies.

Section 179 applies only to property acquired by purchase. A purchase excludes property acquired from a related person (for an individual's family, only a spouse, ancestors, and lineal descendants count), property whose basis carries over from the transferor, such as a gift, and property inherited from a decedent. The drill press (from an ancestor), the sander (a gift), and the table saw (an inheritance) all fail. A sibling is outside the family list, so the lathe bought from her brother qualifies even though it is used. The same test decides whether used property qualifies for bonus depreciation.

```drawing
id: FIG-REG-00943
# A brother is not on the family list
text: Questions in order. Did she buy it? If no: The gift and the inheritance fail. Was the seller her spouse, an ancestor, or a descendant? If yes: Her father's drill press fails. At the end: Her brother's lathe qualifies.
fork
- Did she buy it? | No > The gift and the inheritance fail
- Was the seller her spouse, an ancestor, // or a descendant? | Yes > Her father's drill press fails
- (end) Her brother's lathe qualifies
```

</MultipleChoice>

#### The Business Income Limit for Individuals {/* #the-business-income-limit-for-individuals */}

<Picture name="coins" />

The exercise in [Review Exercise: Depreciation Schedule](./reviewing-a-depreciation-schedule.md#exercise-kodiak-coffee-inc) works the business income limit for a corporation. For an individual, the limit draws on a different set of income, and drafts often get it wrong. It is the taxable income from all the trades or businesses the individual actively conducts during the year, added together, so a loss from one active business reduces the income from another. Wages, salaries, and tips earned as an employee count too, because working as an employee is treated as a trade or business. Investment income does not: interest on personal savings, dividends, and gains from a brokerage account are left out. The total is figured before the Section 179 deduction itself, the deduction for one-half of self-employment tax, and any net operating loss carryover, and on a joint return both spouses' amounts are combined. As for a corporation, any amount elected above the limit carries forward.

> **Example:** Lena has \$20,000 of profit before Section 179 from her catering business, \$45,000 of wages from a part-time job, and \$3,000 of interest on her personal savings. She elects to expense \$80,000 of kitchen equipment. Her business income limit is \$20,000 + \$45,000 = \$65,000, so she deducts \$65,000 and carries \$15,000 forward. The interest is left out.

<MultipleChoice id="MCQ-REG-00354">

Mateo, who files single, elects to expense \$90,000 of new equipment for his landscaping business in 2026. Before the Section 179 deduction, the landscaping business shows a \$35,000 profit. Mateo also actively runs a small snow-removal business, which had a \$10,000 loss, earned \$40,000 of wages as a part-time employee of a nursery, and received \$6,000 of dividends from his brokerage account. The Section 179 dollar limit does not bind. What is Mateo's 2026 Section 179 deduction?

- \$25,000
  > This nets the two businesses but leaves out the wages. Wages, salaries, and tips earned as an employee count toward the business income limit.
- \$35,000
  > This uses only the business that bought the equipment. The limit combines all of the taxpayer's active trades or businesses, including a loss from one of them, plus wages.
- [o] \$65,000
  > The limit is \$35,000 - \$10,000 + \$40,000 = \$65,000. The dividends are investment income and do not count, and the other \$25,000 carries forward.
- \$75,000
  > This leaves out the snow-removal loss. Income and losses from all active businesses are netted in figuring the limit.

For an individual, the business income limit is the net taxable income from all actively conducted trades or businesses plus wages earned as an employee, figured before the Section 179 deduction. Mateo's limit is \$35,000 - \$10,000 + \$40,000 = \$65,000; the \$6,000 of dividends is investment income and is left out. He deducts \$65,000 and carries the remaining \$25,000 to 2027, where it is deductible subject to that year's limits.

```drawing
id: FIG-REG-00944
# What Mateo works for counts, dividends do not
text: A running total: Landscaping, $35,000; snow removal, minus $10,000; wages, plus $40,000; limit, $65,000. Of the $90,000 elected, $25,000 carries to 2027.
bridge h=380 $
- (start) Landscaping | 35000
- Snow // removal | -10000
- Wages | +40000
- (total) Limit | 65000
small Of the $90,000 elected, $25,000 carries to 2027.
[phone]
table | Amount
- Landscaping | $35,000
- Snow removal | (10,000)
- Wages | 40,000
- (total) Limit | $65,000
small Of the $90,000 elected, $25,000 carries to 2027.
```

</MultipleChoice>

### Amortization Periods {/* #amortization-periods */}

| Intangible or cost | Period | Amortization begins |
|---|---|---|
| Section 197 intangibles (goodwill, customer lists, trade names, covenants not to compete in a business purchase) | 15 years (180 months) | Month acquired |
| Start-up and organizational costs (after the first-year deduction of up to \$5,000 each) | 180 months | Month the business begins |
| Domestic research costs | Deductible currently, or elect at least 60 months | Month benefits are first realized, if elected |
| Foreign research costs | 15 years | Midpoint of the year paid or incurred |
| Loan costs | Term of the loan | Month the loan begins |

A covenant not to compete signed in connection with buying a business is amortized over 15 years even if it lasts only five. The rules behind the start-up, organizational, and loan cost rows are in [Determination of Basis](./determination-of-basis.md#organizational-and-start-up-costs), and the research rules in [Cost Recovery](./cost-recovery-depreciation-and-amortization.md#research-and-experimental-expenditures).

<MultipleChoice id="MCQ-REG-00355">

On October 1, 2026, Polar Co., a calendar-year corporation, buys the assets of a competing distributor. Of the purchase price, \$300,000 is allocated to goodwill and \$60,000 to the seller's agreement not to compete with Polar for four years. What is Polar's 2026 amortization deduction for the goodwill and the covenant not to compete?

- [o] \$6,000
  > Both are Section 197 intangibles amortized over 180 months from the month acquired: \$360,000 ÷ 180 = \$2,000 a month for October through December.
- \$8,750
  > This amortizes the covenant over its four-year term (\$60,000 ÷ 48 × 3 = \$3,750) and adds \$5,000 for the goodwill. A covenant signed in connection with buying a business is amortized over 15 years, however short its term.
- \$12,000
  > This applies a half-year convention to a full year's amortization (\$24,000 × ½). Section 197 amortization runs by the month, starting with the month of acquisition.
- \$24,000
  > This is a full year's amortization (\$360,000 ÷ 15). Polar acquired the intangibles on October 1, so 2026 includes only three months.

Goodwill and a covenant not to compete entered into in connection with buying a business are both Section 197 intangibles. Each is amortized straight-line over 180 months beginning with the month it is acquired, whatever its legal or useful life. Together they cost \$360,000, or \$2,000 a month, and Polar held them for October, November, and December: 3 × \$2,000 = \$6,000. On the schedule, they belong with amortization, not depreciation.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00356">

Cub Bakery Inc., a calendar-year corporation, incurred \$41,000 of start-up costs in 2025 for market research, pre-opening advertising, and training its first employees. It opened for business on April 1, 2026, and did not elect to forgo the first-year deduction. What amount, if any, may Cub deduct for start-up costs on its 2026 return?

- \$0
  > This assumes the costs belonged to 2025, when they were paid. Start-up costs are deducted and amortized only from the year the active business begins, which is 2026.
- [o] \$6,800
  > The first-year deduction is \$5,000 (the costs are under \$50,000, so it is not reduced), and the remaining \$36,000 is amortized from April: \$36,000 ÷ 180 × 9 = \$1,800.
- \$7,050
  > This amortizes the full \$41,000 (\$41,000 ÷ 180 × 9 = \$2,050) on top of the \$5,000 deduction. Only the costs left after the first-year deduction are amortized.
- \$7,400
  > This amortizes for 12 months (\$36,000 ÷ 15 = \$2,400). Amortization begins in the month the business begins, so 2026 has 9 months.

Start-up costs are deductible only once the active trade or business begins, even if they were paid in an earlier year. In that year the business deducts up to \$5,000, reduced dollar for dollar by costs above \$50,000 (not the case here), and amortizes the rest over 180 months beginning with the month it opens. Cub deducts \$5,000 + (\$41,000 - \$5,000) ÷ 180 × 9 = \$5,000 + \$1,800 = \$6,800 for 2026. A schedule that starts the amortization in the month the costs were paid, or in January, needs correcting.

```drawing
id: FIG-REG-00945
# Nothing is deducted until the doors open
text: A timeline. In 2025: Spends $41,000, deducts nothing. April 1, 2026: Opens: $5,000 at once. A period: 9 months: $1,800.
timeline 0..24 pad=0
- 6 w=420 In 2025 ;; Spends $41,000, deducts nothing
- 15 w=420 April 1, 2026 ;; Opens: $5,000 at once
- span green 15..24 9 months: $1,800
- year gray 0..12 2025
- year gray 12..24 2026
```

</MultipleChoice>

#### Computer Software {/* #computer-software */}

<Picture name="laptop" />

Purchased software is either depreciated over 36 months or amortized over 15 years, and drafts often do neither, treating it as 5-year property like the computer it runs on. Which treatment applies depends on how the software was acquired. **Off-the-shelf software**, meaning software that is readily available to the general public, licensed on a nonexclusive basis, and not substantially modified, is never a Section 197 intangible, even when it comes with the purchase of a business, and neither is other software bought on its own. It is depreciated straight-line over **36 months**, beginning with the month it is placed in service, and it qualifies for bonus depreciation; off-the-shelf software also qualifies for Section 179. Software acquired as part of buying a business, other than off-the-shelf software, is a Section 197 intangible, amortized over 180 months from the month acquired like the goodwill that comes with it.

> **Example:** In April 2026, Polar Co. buys off-the-shelf inventory software for \$18,000. It elects out of bonus depreciation for computer software, which is a class of its own for the election, and makes no Section 179 election. Polar deducts \$18,000 ÷ 36 = \$500 a month for April through December, or \$4,500. Treating the software as 5-year property would give \$3,600, and amortizing it as a Section 197 intangible would give only \$900.

<MultipleChoice id="MCQ-REG-00357">

In May 2026, Bear Co., a calendar-year corporation, buys off-the-shelf accounting software for \$27,000 under a nonexclusive license and installs it without modification on new laptops it placed in service the same month. Bear elects out of bonus depreciation for computer software and makes no Section 179 election. What is Bear's 2026 deduction for the software?

- \$1,200
  > This amortizes the software over 180 months as a Section 197 intangible. Off-the-shelf software is never a Section 197 intangible.
- \$5,400
  > This treats the software as 5-year property, like the laptops, at the 20% first-year rate. Software is depreciated over 36 months, not under MACRS.
- [o] \$6,000
  > The software is depreciated straight-line over 36 months from May: \$27,000 ÷ 36 = \$750 a month for 8 months.
- \$9,000
  > This takes 12 months. Depreciation of software begins with the month it is placed in service, May.

Off-the-shelf software is excluded from Section 197 and is depreciated straight-line over 36 months, beginning with the month it is placed in service. With bonus depreciation elected out and no Section 179 election, Bear deducts \$27,000 ÷ 36 × 8 = \$6,000 for 2026. The laptops are 5-year MACRS property, but the software on them is not.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00358">

On July 1, 2026, Polar Co., a calendar-year corporation, buys all the assets of a competing distributor. The purchase price allocation includes \$90,000 for an order-management system the seller developed for its own use and \$36,000 for transferable licenses of off-the-shelf office software. Polar elects out of bonus depreciation for every class of property and makes no Section 179 election. What is Polar's 2026 deduction for the two kinds of software?

- \$4,200
  > This amortizes both over 180 months (\$126,000 ÷ 180 × 6). Off-the-shelf software is excluded from Section 197 even when it comes with a business.
- [o] \$9,000
  > The custom system is a Section 197 intangible (\$90,000 ÷ 180 × 6 = \$3,000), and the off-the-shelf software is depreciated over 36 months (\$36,000 ÷ 36 × 6 = \$6,000).
- \$16,200
  > This reverses the two treatments. Custom software acquired with a business is the Section 197 intangible; the off-the-shelf software is the one depreciated over 36 months.
- \$21,000
  > This depreciates both over 36 months (\$126,000 ÷ 36 × 6). Software acquired as part of a business, other than off-the-shelf software, is a Section 197 intangible.

Software acquired with a business is a Section 197 intangible unless it is off-the-shelf software. The \$90,000 order-management system was developed by the seller and came with the business, so it is amortized over 180 months from July: \$90,000 ÷ 180 × 6 = \$3,000. The \$36,000 of off-the-shelf software is depreciated over 36 months from July: \$36,000 ÷ 36 × 6 = \$6,000. The total is \$9,000.

```drawing
id: FIG-REG-00946
# The cheaper software gives the larger deduction
text: Bars to compare. Came with the business: 180 months: $3,000 (2026). Off-the-shelf: 36 months: $6,000 (2026).
stack max=90000 Came with the business: 180 months
- green 3000 $3,000 ;; 2026
- (hatch) 87000
stack max=90000 Off-the-shelf: 36 months
- green 6000 $6,000 ;; 2026
- (hatch) 30000
```

</MultipleChoice>

### Year of Disposition {/* #year-of-disposition */}

An asset sold, scrapped, or retired during the year still gets depreciation for that year, but only for the part of the year its convention allows. Start with a full year's depreciation for the asset's current recovery year, then take the share the convention gives:

| Convention | Asset treated as disposed of at | Share of the year's depreciation |
|---|---|---|
| Half-year | Midpoint of the year | 50% |
| Mid-quarter | Midpoint of the quarter of disposition | 12.5%, 37.5%, 62.5%, or 87.5% for a disposal in the first, second, third, or fourth quarter |
| Mid-month | Midpoint of the month of disposition | Full months before the month of disposition, plus half a month, divided by 12 |

<Picture name="loader" />

An asset keeps the convention it was placed in service under. Equipment that went in under the mid-quarter convention uses the mid-quarter rule in the year it is sold, whatever convention that year's additions use. A schedule that still shows a full year's depreciation for an asset sold during the year, as in [Review Exercise: Depreciation Schedule](./reviewing-a-depreciation-schedule.md#exercise-kodiak-coffee-inc), overstates the deduction. If the gain on the sale is figured from the schedule's adjusted basis, the gain is overstated by the same amount, because the extra depreciation lowers basis.

```drawing
id: FIG-REG-00127
# Under mid-quarter, a later sale keeps more of the year
text: Four bars, one for a sale in each quarter, across the four quarters of the year. Each is green from January 1 to the middle of the quarter of the sale. A sale in the first quarter keeps 12.5% of the year's depreciation, one in the second quarter 37.5%, one in the third 62.5%, and one in the last 87.5%.
svg w=1800 h=624
<g><text class="ax" x="684" y="36" text-anchor="middle">Jan to Mar</text><text class="ax" x="931" y="36" text-anchor="middle">Apr to Jun</text><text class="ax" x="1179" y="36" text-anchor="middle">Jul to Sep</text><text class="ax" x="1426" y="36" text-anchor="middle">Oct to Dec</text></g>
<g><text x="0" y="126" font-weight="500">Sold in the first quarter</text></g><bar x="560" y="86" width="115" class="green" /><bar x="693" y="86" width="857" class="hatch" /><g><text x="1800" y="126" text-anchor="end" font-weight="500">12.5%</text></g>
<g><text x="0" y="280" font-weight="500">Sold in the second quarter</text></g><bar x="560" y="240" width="362" class="green" /><bar x="940" y="240" width="610" class="hatch" /><g><text x="1800" y="280" text-anchor="end" font-weight="500">37.5%</text></g>
<g><text x="0" y="434" font-weight="500">Sold in the third quarter</text></g><bar x="560" y="394" width="610" class="green" /><bar x="1188" y="394" width="362" class="hatch" /><g><text x="1800" y="434" text-anchor="end" font-weight="500">62.5%</text></g>
<g><text x="0" y="588" font-weight="500">Sold in the last quarter</text></g><bar x="560" y="548" width="857" class="green" /><bar x="1435" y="548" width="115" class="hatch" /><g><text x="1800" y="588" text-anchor="end" font-weight="500">87.5%</text></g>
[phone]
svg w=820 h=805
<g><text class="ax" x="102" y="36" text-anchor="middle">Jan-Mar</text><text class="ax" x="308" y="36" text-anchor="middle">Apr-Jun</text><text class="ax" x="512" y="36" text-anchor="middle">Jul-Sep</text><text class="ax" x="718" y="36" text-anchor="middle">Oct-Dec</text></g>
<g><text x="0" y="120" font-weight="500">Sold in the first quarter</text><text x="820" y="120" text-anchor="end" font-weight="500">12.5%</text></g><bar x="0" y="144" width="94" class="green" /><bar x="110" y="144" width="710" class="hatch" />
<g><text x="0" y="310" font-weight="500">Sold in the second quarter</text><text x="820" y="310" text-anchor="end" font-weight="500">37.5%</text></g><bar x="0" y="334" width="300" class="green" /><bar x="316" y="334" width="504" class="hatch" />
<g><text x="0" y="500" font-weight="500">Sold in the third quarter</text><text x="820" y="500" text-anchor="end" font-weight="500">62.5%</text></g><bar x="0" y="524" width="504" class="green" /><bar x="520" y="524" width="300" class="hatch" />
<g><text x="0" y="690" font-weight="500">Sold in the last quarter</text><text x="820" y="690" text-anchor="end" font-weight="500">87.5%</text></g><bar x="0" y="714" width="710" class="green" /><bar x="726" y="714" width="94" class="hatch" />
```

> **Example:** Polar Co. sells a 7-year machine in its fourth recovery year. It was placed in service under the half-year convention, and a full fourth year's depreciation would be \$10,000. Polar deducts \$10,000 × 50% = \$5,000. Had the machine been placed in service under the mid-quarter convention and sold in October, Polar would deduct 87.5% of the full fourth year's amount under the mid-quarter table.

<MultipleChoice id="MCQ-REG-00359">

In November 2024, Panda Industries placed in service \$80,000 of new 5-year equipment under the mid-quarter convention, electing out of bonus depreciation. It sells the equipment on May 10, 2026, and places no other property in service that year. The third-year MACRS rate for 5-year property placed in service in the fourth quarter is 22.80%. What amount, if any, may Panda deduct as 2026 depreciation on the equipment?

- \$0
  > Depreciation is allowed for the year of disposition. The convention decides how much of that year counts, not whether any of it does.
- [o] \$6,840
  > A full year's depreciation is \$80,000 × 22.80% = \$18,240. Under the mid-quarter convention, equipment sold in the second quarter is treated as sold at its midpoint, after 4.5 months: \$18,240 × 37.5%.
- \$9,120
  > This applies the half-year convention to the sale. The equipment was placed in service under the mid-quarter convention, so it keeps that convention when it is sold.
- \$18,240
  > This is a full year's depreciation. An asset sold during the year gets depreciation only up to the point at which the convention treats it as sold.

Start with the full-year amount for the third recovery year: \$80,000 × 22.80% = \$18,240. The equipment was placed in service under the mid-quarter convention, so in the year of disposition it is treated as disposed of at the midpoint of the quarter in which it is sold. May falls in the second quarter, whose midpoint is 4.5 months into the year, so Panda deducts \$18,240 × 4.5/12 = \$6,840. The convention for the year's additions does not matter; the equipment keeps its own.

```drawing
id: FIG-REG-00947
# A May sale ends the year in the middle of its quarter
text: A timeline. Mid-May: Middle of the second quarter. A period: 4.5 months: $6,840.
timeline 0..12 pad=0
- 4.5 w=440 Mid-May ;; Middle of the second quarter
- span green 0..4.5 4.5 months: $6,840
- year gray 0..12 2026: $18,240 for a full year
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00360">

On September 12, 2026, Polar Co. sells a warehouse it placed in service in 2015. The building's depreciable basis, excluding the land, is \$936,000, and Polar has depreciated it straight-line over 39 years. Computing depreciation directly rather than from the IRS tables, what is Polar's 2026 depreciation deduction for the building?

- \$12,000
  > This applies the half-year convention. Real property uses the mid-month convention in the year of sale, just as it does in the year it is placed in service.
- [o] \$17,000
  > A full year is \$936,000 ÷ 39 = \$24,000. The building is treated as sold in the middle of September, after 8.5 months: \$24,000 × 8.5/12.
- \$18,000
  > This counts all of September, 9 months. Under the mid-month convention, the month of sale counts as half a month.
- \$24,000
  > This is a full year's depreciation. A building sold in September gets depreciation only through the middle of that month.

Nonresidential real property uses the mid-month convention in the year of disposition: the building is treated as disposed of at the midpoint of the month of sale. Polar gets January through August (8 months) plus half of September, so its deduction is \$936,000 ÷ 39 × 8.5/12 = \$17,000. The same 8.5 months would apply to a residential rental building sold in September, over 27.5 years instead of 39.

```drawing
id: FIG-REG-00948
# The warehouse gets half of its last month
text: A timeline. Mid-September: Any day in September. A period: 8.5 months: $17,000.
timeline 0..12 pad=0
- 8.5 w=420 Mid-September ;; Any day in September
- span green 0..8.5 8.5 months: $17,000
- year gray 0..12 2026: $24,000 for a full year
```

</MultipleChoice>

#### Assets Bought and Sold in the Same Year {/* #assets-bought-and-sold-in-the-same-year */}

The table assumes the asset was placed in service in an earlier year. An asset placed in service and disposed of in the **same** year gets no depreciation at all: no MACRS, and no bonus depreciation either. Its basis on the sale is its full cost, so any decline in value shows up as a loss on the sale rather than as depreciation. The asset is also left out of the 40% test for the mid-quarter convention, which can change the convention for every other addition. A draft that depreciates such an asset, or counts it in the test, needs correcting.

> **Example:** In February 2026, Bear Co. buys a \$60,000 delivery truck, and in November it sells the truck for \$55,000 after changing its delivery routes. The truck gets no 2026 depreciation, so its basis is still \$60,000 and Bear reports a \$5,000 loss on Form 4797. The truck is not counted in Bear's 2026 40% test.

<MultipleChoice id="MCQ-REG-00361">

In 2026, Bear Co., a calendar-year corporation, places the following new property in service. It elects out of bonus depreciation for every class of property and makes no Section 179 election.

| Asset | Placed in service | Cost |
|---|---|---:|
| Machinery (7-year) | March | \$150,000 |
| Delivery truck (5-year), sold in October | February | 90,000 |
| Packaging equipment (7-year) | November | 120,000 |

First-year MACRS rates for 7-year property are 14.29% under the half-year convention and, under the mid-quarter convention, 25.00%, 17.85%, 10.71%, and 3.57% for property placed in service in the first, second, third, and fourth quarters. What is Bear's 2026 depreciation deduction for the machinery?

- \$5,355
  > This applies the fourth-quarter rate to the machinery. Under the mid-quarter convention, each asset uses the rate for the quarter it was placed in service, and March is in the first quarter.
- \$21,435
  > This counts the truck in the 40% test, which puts \$120,000 of \$360,000, a third, in the fourth quarter and leads to the half-year convention. An asset placed in service and sold in the same year is left out of the test.
- [o] \$37,500
  > Without the truck, the fourth quarter holds \$120,000 of \$270,000, about 44%, so the mid-quarter convention applies, and machinery placed in service in the first quarter gets 25.00%.
- \$42,857
  > This claims a full year of 200% declining balance depreciation, \$150,000 × 2/7, as if no convention applied. Every MACRS asset uses a convention in its first year.

The truck was placed in service and sold in 2026, so it gets no depreciation and is left out of the 40% test. The test then compares \$120,000 of fourth-quarter basis with \$270,000 of total basis: 44.4%, more than 40%, so the mid-quarter convention applies to the machinery and the packaging equipment. The machinery went into service in March, the first quarter: \$150,000 × 25.00% = \$37,500. The packaging equipment gets \$120,000 × 3.57% = \$4,284.

```drawing
id: FIG-REG-00949
# Leaving the truck out tips the test
text: Bars to compare. With the truck: $120,000 (november: 33.3%), $150,000 (March), $90,000 (truck) and 40%. Without it: $120,000 (november: 44.4%), $150,000 (March) and 40%.
stack max=360000 With the truck
- green 120000 $120,000 ;; November: 33.3%
- gray 150000 $150,000 ;; March
- gray 90000 $90,000 ;; Truck
- (mark) 144000 40%
stack max=360000 Without it
- green 120000 $120,000 ;; November: 44.4%
- gray 150000 $150,000 ;; March
- (mark) 108000 40%
```

</MultipleChoice>

#### Idle and Abandoned Assets {/* #idle-and-abandoned-assets */}

<Picture name="excavator" />

Two kinds of assets sit on a schedule without being used, and they are treated in opposite ways. An asset that is **temporarily idle**, such as a machine shut down for a slow season or while the business waits for orders, is still in service, so its depreciation continues for the full year. Skipping that depreciation saves nothing, because basis is reduced by the depreciation allowable whether or not it is claimed. An asset that is **abandoned**, permanently retired by scrapping or junking it with nothing received in return, has been disposed of. It gets depreciation for the year of abandonment under its convention, like an asset that is sold, and its remaining adjusted basis is deducted as an ordinary loss, because an abandonment is not a sale or exchange. The reviewer needs evidence of which it is: an idle asset the business intends to use again stays on the schedule, and a scrapped one comes off.

> **Example:** Panda Industries' 7-year mixer, placed in service in 2023 under the half-year convention, sits idle all of 2026 while Panda waits for a new contract. Panda claims the full fourth-year depreciation for 2026. Had Panda scrapped the mixer in June instead, it would claim half of that year's depreciation and deduct the mixer's remaining basis as a loss.

<MultipleChoice id="MCQ-REG-00362">

Polar Co.'s packaging line, 7-year property placed in service in 2024, was shut down for all of 2026 because orders fell. Polar kept the line maintained and expects to restart it when a new contract begins in 2027. The draft 2026 schedule shows no depreciation for the line. How should the reviewer correct the schedule?

- Leave it with no depreciation until the line runs again
  > An idle asset is still in service. Skipping its depreciation does not save it for later, because basis is reduced by the depreciation allowable either way.
- Claim half a year's depreciation, as in a year of disposal
  > A partial year applies when an asset is sold, scrapped, or abandoned. The line was not disposed of; Polar plans to use it again.
- Remove the line and deduct its remaining basis as a loss
  > A loss on abandonment requires a permanent retirement. Polar is keeping the line and expects to restart it.
- [o] Claim the full year's depreciation for 2026
  > A temporarily idle asset stays in service, so its depreciation continues for the full year.

Depreciation continues on property that is temporarily idle, because it remains in service: it is ready and available for its function, and Polar intends to use it again. The schedule should show the line's full 2026 depreciation. Leaving it out would not preserve the deduction, since basis is reduced by the depreciation allowable whether or not it is claimed. Only a permanent retirement, such as scrapping the line, would end depreciation and allow a loss on the remaining basis.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00363">

In 2023, Grizzly Inc. placed in service a \$50,000 machine (5-year property) under the half-year convention and elected out of bonus depreciation. In August 2026, the machine broke down beyond repair, and Grizzly junked it, receiving nothing. The MACRS rates for 5-year property under the half-year convention are 20.00%, 32.00%, 19.20%, and 11.52% for the first four years. What is Grizzly's 2026 loss on abandoning the machine?

- \$0
  > A loss is allowed on abandonment, not only on a sale. Grizzly deducts the basis left after the year's depreciation.
- \$8,640
  > This takes a full year of 2026 depreciation (\$5,760). In the year an asset under the half-year convention is disposed of, it gets half a year.
- [o] \$11,520
  > Basis at the start of 2026 is \$14,400. Half of the fourth-year depreciation, \$2,880, leaves \$11,520 to deduct as a loss.
- \$14,400
  > This claims no depreciation for 2026. An asset abandoned during the year still gets depreciation for that year under its convention, which reduces the loss.

Abandonment is a disposition. Through 2025, Grizzly deducted \$50,000 × (20.00% + 32.00% + 19.20%) = \$35,600, leaving a basis of \$14,400. For 2026, the fourth recovery year, a full year would be \$50,000 × 11.52% = \$5,760, and the half-year convention allows half: \$2,880. The remaining basis, \$14,400 - \$2,880 = \$11,520, is an ordinary loss, since an abandonment is not a sale or exchange.

</MultipleChoice>

---

## Summary {/* #summary */}

Review a depreciation schedule in the order its numbers are built: roll it forward, tie each addition to its source documents, check the class, method, and convention, then bonus depreciation and Section 179, listed property, and amortization, and agree the totals to Form 4562 and the return. Work each software message back to its source and fix the input that caused it, remembering that some errors raise no message at all, and leave Section 179 for last, because its business income limit depends on every other deduction. An error that ran on one earlier return is generally fixed by amending it; one that ran on two or more consecutive returns is a method of accounting, changed with Form 3115 and a §481(a) adjustment. Either way, basis falls by the depreciation allowed or allowable. In the year of a disposal, an asset gets only the part of a year its convention allows, and an asset bought and sold in the same year gets none.

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00364">

On July 15, 2026, Grizzly Inc. signs a contract to buy an office building. The \$2,000,000 price is \$400,000 for the land and \$1,600,000 for the building. The purchase closes on October 3, and Grizzly moves in that week. The draft schedule shows \$2,000,000 placed in service in July. Under the IRS table for 39-year property, the first-year rate is 1.177% for July and 0.535% for October, and the full-year rate is 2.564%. What is Grizzly's correct 2026 depreciation deduction for the building?

- [o] \$8,560
  > The building was placed in service in October, when the purchase closed and Grizzly moved in, and only the \$1,600,000 building is depreciable: \$1,600,000 × 0.535%.
- \$10,700
  > This uses the right month but depreciates the land too (\$2,000,000 × 0.535%). Land is never depreciable.
- \$18,832
  > This starts depreciation in July, when the contract was signed. A building is placed in service when it is ready and available for use, here after the October closing.
- \$41,024
  > This takes a full year at 2.564%. Under the mid-month convention, a building placed in service in October gets only half of October plus November and December.

Two inputs on the draft are wrong. The placed-in-service date comes from the closing and move-in, October, not from the contract, and the price must be split, with only the \$1,600,000 building depreciable. A building uses the mid-month convention, and the table's October rate gives \$1,600,000 × 0.535% = \$8,560. (Computed directly, \$1,600,000 ÷ 39 × 2.5/12 = \$8,547; the table's rounded rate gives slightly more.)

```drawing
id: FIG-REG-00950
# Two wrong inputs, and both make the draft too high
text: A table. In service, Draft: July, the contract; Corrected: October, the closing. Cost, Draft: With the land; Corrected: Building only. Basis, Draft: $2,000,000; Corrected: $1,600,000. Rate, Draft: 1.177%; Corrected: 0.535%. Depreciation, Draft: $23,540; Corrected: $8,560.
table | Draft | Corrected
- In service | July, the contract | __October, the closing__
- Cost | With the land | __Building only__
- Basis | $2,000,000 | $1,600,000
- Rate | 1.177% | 0.535%
- (total) Depreciation | $23,540 | $8,560
[phone]
table | Draft | Corrected
- In service | July | __October__
- Basis | $2,000,000 | __$1,600,000__
- Rate | 1.177% | 0.535%
- (total) Deduction | $23,540 | $8,560
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00365">

Chen, a sole proprietor, places the following new property in service in 2026. Chen elects out of bonus depreciation for every class of property and makes no Section 179 election.

| Asset | Placed in service | Cost |
|---|---|---:|
| Car (5-year), 60% business use per Chen's log | February | \$80,000 |
| Office equipment (5-year) | May | 30,000 |
| Machinery (7-year) | November | 60,000 |

First-year MACRS rates for 5-year property are 20% under the half-year convention and, under the mid-quarter convention, 35%, 25%, 15%, and 5% for property placed in service in the first, second, third, and fourth quarters. What is Chen's 2026 depreciation deduction for the office equipment?

- \$1,500
  > This applies the fourth-quarter rate to the office equipment. Under the mid-quarter convention, each asset uses the rate for its own quarter, and May is in the second.
- \$6,000
  > This applies the half-year convention, which follows from counting the car at its full \$80,000 cost (\$60,000 ÷ \$170,000 is about 35%). The test counts only the car's business-use basis.
- [o] \$7,500
  > Counting the car at its \$48,000 business-use basis, the fourth quarter holds \$60,000 of \$138,000, about 43%, so the mid-quarter convention applies: \$30,000 × 25%.
- \$12,000
  > This takes a full year of 200% declining balance depreciation (40%) with no convention. Every MACRS asset uses a convention in its first year.

The 40% test measures basis after any personal-use portion. The car counts at \$80,000 × 60% = \$48,000, so total basis is \$48,000 + \$30,000 + \$60,000 = \$138,000, and the November machinery is \$60,000 ÷ \$138,000 = 43.5% of it. That is more than 40%, so the mid-quarter convention applies to all three assets. The office equipment went into service in the second quarter: \$30,000 × 25% = \$7,500. The car's own deduction is also limited by the passenger automobile caps, but the caps do not change its basis for the test.

```drawing
id: FIG-REG-00951
# Chen's personal miles come out of the test
text: Bars to compare. Car: 100%: $60,000 (machinery: 35.3%), $80,000 (car), $30,000 (office) and 40%. Car: 60%: $60,000 (machinery: 43.5%), $48,000 (car), $30,000 (office) and 40%.
stack max=170000 Car: 100%
- green 60000 $60,000 ;; Machinery: 35.3%
- gray 80000 $80,000 ;; Car
- gray 30000 $30,000 ;; Office
- (mark) 68000 40%
stack max=170000 Car: 60%
- green 60000 $60,000 ;; Machinery: 43.5%
- gray 48000 $48,000 ;; Car
- gray 30000 $30,000 ;; Office
- (mark) 55200 40%
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00366">

On its 2024 and 2025 returns, Polar Co. depreciated a warehouse as 15-year property instead of over the correct 39 years, claiming \$80,000 more than the allowable amount. With its 2026 return, Polar files Form 3115 to change to the correct method under the automatic consent procedures. How much of the resulting adjustment must Polar include in its 2026 income?

- \$0
  > The excess depreciation is not simply left in place when the method changes. The §481(a) adjustment brings the cumulative difference into income.
- [o] \$20,000
  > The adjustment increases income, so it is spread over four years: \$80,000 ÷ 4 = \$20,000 a year, beginning in 2026.
- \$40,000
  > This spreads the adjustment over the two years the error ran. An adjustment that increases income is generally spread over four years.
- \$80,000
  > This takes the whole adjustment in the year of change, which is the rule for an adjustment that reduces income. One that increases income is generally spread over four years.

Using the wrong recovery period on two consecutive returns adopted an impermissible method of accounting, so Polar cannot amend; it files Form 3115 with its 2026 return. The cumulative excess of \$80,000 is a positive §481(a) adjustment, because it increases income. A positive adjustment is generally taken into account ratably over four years, so Polar includes \$20,000 in each of 2026 through 2029. A negative adjustment, such as depreciation never claimed, would be deducted in full in 2026.

```drawing
id: FIG-REG-00952
# More income is spread out, less income comes at once
text: Bars to compare. Deducted too much: four years: $20,000 (2026), $20,000 (2027), $20,000 (2028) and $20,000 (2029). Deducted too little: one year: $80,000 (2026).
stack max=80000 Deducted too much: four years
- green 20000 $20,000 ;; 2026
- gray 20000 $20,000 ;; 2027
- gray 20000 $20,000 ;; 2028
- gray 20000 $20,000 ;; 2029
stack max=80000 Deducted too little: one year
- gray 80000 $80,000 ;; 2026
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00367">

In June 2026, Polar Co. pays \$100,000 to pave, curb, and fence a new parking lot on land it already owns, its only addition for the year. Polar elects out of bonus depreciation for 15-year property. The draft schedule shows the full \$100,000 as a Section 179 deduction. Computing depreciation directly rather than from the IRS tables, what is Polar's correct 2026 deduction for the parking lot?

- \$3,333
  > This uses the straight-line method (\$100,000 ÷ 15 × ½). Land improvements use the 150% declining balance method.
- [o] \$5,000
  > Land improvements are 15-year property under the 150% declining balance method: a 10% annual rate (1.5 ÷ 15), halved for the first year under the half-year convention.
- \$6,667
  > This uses the 200% declining balance method (2 ÷ 15 × ½). That method is for 3- to 10-year property; 15-year property uses 150%.
- \$100,000
  > This keeps the draft's Section 179 deduction. Land improvements are not Section 179 property, and Polar elected out of bonus depreciation, so only MACRS applies.

Paving, curbs, and fencing are land improvements: 15-year property depreciated under the 150% declining balance method. They qualify for bonus depreciation but not for Section 179, and Polar elected out of bonus depreciation for the class. The lot is the year's only addition, so the half-year convention applies, and the first-year deduction is \$100,000 × 1.5/15 × ½ = \$5,000, the same 5.00% the IRS table gives.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00368">

In 2026, Panda Industries, a calendar-year C corporation, pays \$500,000 for research conducted in the United States and \$300,000 for research conducted abroad. It makes no election to amortize its domestic research costs and claims no research credit. What is Panda's 2026 deduction for these research costs?

- \$60,000
  > This applies the rule for 2022 through 2024, which amortized domestic research costs over 5 years from the midpoint of the year (\$500,000 ÷ 5 × ½ = \$50,000). Domestic research costs paid in 2026 are deductible currently.
- [o] \$510,000
  > The domestic costs are deducted in full (\$500,000), and the foreign costs are amortized over 15 years from the midpoint of the year: \$300,000 ÷ 15 × ½ = \$10,000.
- \$520,000
  > This takes a full year of amortization on the foreign costs (\$20,000). Amortization begins at the midpoint of the year the costs are paid, so 2026 gets half a year.
- \$800,000
  > This deducts the foreign research costs too. Only domestic research costs may be deducted currently; foreign research costs are amortized over 15 years.

Domestic research costs paid in 2026 are deductible in full unless the taxpayer elects to amortize them over at least 60 months, and Panda makes no election, so it deducts \$500,000. Foreign research costs are amortized over 15 years beginning at the midpoint of the year they are paid: \$300,000 ÷ 15 × ½ = \$10,000. The total is \$510,000. The \$10,000 is amortization, so on the schedule it belongs with the intangibles, not with depreciation.

```drawing
id: FIG-REG-00953
# The same work, much slower abroad
text: Bars to compare. In the United States: $500,000: $500,000 (deducted now). Abroad: $300,000: $10,000 (half of the first of 15 years).
stack max=500000 In the United States: $500,000
- green 500000 $500,000 ;; Deducted now
stack max=500000 Abroad: $300,000
- green 10000 $10,000 ;; Half of the first of 15 years
- (hatch) 290000
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00369">

Sun Bear Foods Inc., a calendar-year corporation, was organized in 2026 and opened for business on October 1, 2026. Before opening, it incurred \$53,000 of start-up costs (market surveys, pre-opening advertising, and employee training) and \$4,000 of organizational costs (legal fees for drafting its charter and state incorporation fees). It does not elect to forgo either first-year deduction. What is Sun Bear's total 2026 deduction for its start-up and organizational costs?

- \$950
  > This applies one \$5,000 deduction and one \$50,000 threshold to the combined \$57,000, leaving no first-year deduction and amortization of \$57,000 ÷ 180 × 3. Start-up and organizational costs each have their own deduction and threshold.
- \$2,850
  > This treats the organizational costs as capital costs recovered only when the corporation dissolves. Organizational costs have their own first-year deduction of up to \$5,000, so the \$4,000 is deducted in full.
- [o] \$6,850
  > Start-up costs give a \$2,000 first-year deduction (\$5,000 reduced by the \$3,000 above \$50,000) plus \$51,000 ÷ 180 × 3 = \$850. The \$4,000 of organizational costs is deducted in full.
- \$9,800
  > This takes the full \$5,000 start-up deduction (plus \$48,000 ÷ 180 × 3 = \$800). The deduction is reduced dollar for dollar by start-up costs above \$50,000.

Start-up costs and organizational costs are figured separately, each with a first-year deduction of up to \$5,000, reduced dollar for dollar by costs above \$50,000, and the rest amortized over 180 months from the month the business begins. Start-up costs of \$53,000 exceed \$50,000 by \$3,000, so their deduction is \$2,000, and the remaining \$51,000 is amortized for October through December: \$51,000 ÷ 180 × 3 = \$850. The \$4,000 of organizational costs is under \$5,000 and deducted in full. The total is \$2,000 + \$850 + \$4,000 = \$6,850.

```drawing
id: FIG-REG-00954
# Two kinds of costs, each with its own $5,000
text: A table. Cost, Start-up: $53,000; Organizational: $4,000. Over $50,000, Start-up: 3,000; Organizational: 0. Deducted at once, Start-up: 2,000; Organizational: 4,000. 3 of 180 months, Start-up: 850; Organizational: 0. 2026 deduction, Start-up: $2,850; Organizational: $4,000.
table | Start-up | Organizational
- Cost | $53,000 | $4,000
- Over $50,000 | 3,000 | 0
- Deducted at once | 2,000 | 4,000
- 3 of 180 months | 850 | 0
- (total) 2026 deduction | $2,850 | $4,000
[phone]
table | Start-up | Organizing
- Cost | $53,000 | $4,000
- Over $50,000 | 3,000 | 0
- At once | 2,000 | 4,000
- 3 months | 850 | 0
- (total) 2026 | $2,850 | $4,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00370">

In November 2024, Kodiak Corp. placed in service \$200,000 of new 7-year equipment, its only addition for 2024, so the mid-quarter convention applied; Kodiak elected out of bonus depreciation for 7-year property that year. Under the MACRS table for 7-year property placed in service in the fourth quarter, the rates for the first three recovery years are 3.57%, 27.55%, and 19.68%. Kodiak sells the equipment on March 5, 2026, for \$150,000. What is Kodiak's gain on the sale?

- \$12,240
  > This claims no 2026 depreciation, leaving basis at \$137,760. The year of sale gets depreciation under the asset's convention, which lowers basis.
- [o] \$17,160
  > Depreciation for 2026 is \$200,000 × 19.68% × 1.5/12 = \$4,920 for a first-quarter sale, so adjusted basis is \$200,000 - \$7,140 - \$55,100 - \$4,920 = \$132,840.
- \$31,920
  > This takes half of the 2026 amount (\$19,680), as under the half-year convention. Equipment placed in service under the mid-quarter convention keeps it in the year of sale.
- \$51,600
  > This takes a full year of 2026 depreciation (\$39,360). An asset sold during the year gets depreciation only to the midpoint of the quarter of sale.

Equipment placed in service under the mid-quarter convention keeps it in the year of sale and is treated as sold at the midpoint of that quarter. March is in the first quarter, whose midpoint is 1.5 months into the year, so 2026 depreciation is \$200,000 × 19.68% × 1.5/12 = \$4,920. Adjusted basis is \$200,000 less \$7,140 for 2024, \$55,100 for 2025, and \$4,920 for 2026, or \$132,840, and the gain is \$150,000 - \$132,840 = \$17,160. A schedule that kept a full year's depreciation would overstate both the deduction and, through the lower basis, the gain.

</MultipleChoice>
