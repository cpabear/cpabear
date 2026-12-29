---
uid: reg-how-to-review-a-depreciation-schedule
description: "How to review a tax depreciation schedule step by step, with a quick reference to the rules. Free REG chapter with practice questions."
---

# How to Review a Depreciation Schedule

A depreciation schedule lists every asset a business holds, each with a cost, a placed-in-service date, a recovery period, a convention, and often an election, and it feeds Form 4562 and the return. Tax software computes flawlessly from whatever it is given, so the errors that survive are input errors, and the REG blueprint tests whether you can find them. Two of its cost recovery tasks, at the **Analysis** skill level, ask you to review a depreciation and amortization schedule against its source data and to resolve the discrepancies that automated diagnostic and validation checks identify. Both rest on the **Application** tasks of calculating MACRS depreciation, determining which property is eligible for bonus depreciation or a Section 179 deduction, and calculating amortization of intangibles.

This chapter gives you the method. It walks through a review in the order the numbers are built, shows how to work the messages tax software raises, and covers the errors that start in an earlier year or with a change in how an asset is used. A quick reference follows: recovery periods and eligibility for bonus depreciation and Section 179, amortization periods, and the rules for the year an asset is disposed of. The rules themselves are taught in [Cost Recovery, Depreciation, and Amortization](./cost-recovery-depreciation-and-amortization.md); this chapter turns them into a review. [Review Exercise: Depreciation Schedule](./reviewing-a-depreciation-schedule.md) then applies the method to a full schedule for Kodiak Coffee Inc.

---

## The Review, Step by Step {/* #how-to-review-a-depreciation-schedule */}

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

Cub Bakery Inc. ordered a new commercial oven on October 20, 2026, and paid for it on November 5. The oven was delivered on December 10, and installation and testing were finished on December 28, when it was ready to bake. Cub first used it on January 8, 2027, to launch a new product line. The draft depreciation schedule shows the oven as placed in service in January 2027. When was the oven placed in service?

- October 2026, when Cub ordered it
  > Ordering an asset does not make it ready for use. The order or contract date can decide when property is acquired, which sets the bonus depreciation rate, but not when it is placed in service.
- November 2026, when Cub paid for it
  > Payment is a cash event. Depreciation begins when the asset is ready and available for its specific use, not when it is paid for.
- [o] December 2026, when it was ready
  > The oven was installed, tested, and ready for its assigned function on December 28, so it was placed in service in December 2026, even though Cub did not use it until January.
- January 2027, when Cub first used it
  > Actual use is not required: an asset that is ready and available for its function is in service even while it sits idle. The draft's date moves the oven's first year of depreciation from 2026 to 2027.

Property is placed in service when it is in a state of readiness and availability for its specifically assigned function, whether or not it is being used. Equipment that must be installed is placed in service when installation and testing are complete. The oven was ready on December 28, 2026, so it belongs on the 2026 schedule, and as a fourth-quarter addition it also counts in the 40% test for the mid-quarter convention. Tie the date to the installation record, not to the order, the payment, or the first production run.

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

### Validation Checks and Diagnostics {/* #validation-checks-and-diagnostics */}

Tax software raises two kinds of messages. **Validation checks** test whether the return agrees with itself: the schedule total equals Form 4562, line 22; line 22 equals the depreciation on the return; the Section 179 deduction on line 12 is within the dollar limit on line 5 and the business income limit on line 11; and the carryover on line 10 equals line 13 of last year's Form 4562. Many programs also compare the schedule's ending cost with the book fixed-asset register.

**Diagnostics** flag inputs that look wrong. An asset with **no placed-in-service date** gets no depreciation, or depreciation from a default date, until the real date is entered. A **vehicle without business-use data** may default to 100% business use, which the evidence rarely supports. An **addition classed as land** is flagged so the reviewer confirms that it really is land and not a land improvement such as paving or fencing, which is depreciable 15-year property. A **39-year asset with a half-year convention** means someone overrode the mid-month convention that real property requires.

Work every message the same way: find the asset and amount, trace them to the source document, apply the rule, then correct the input that caused the problem (the date, class, business-use percentage, or election) and rerun the schedule. If the item is right as reported, leave it and write a workpaper note explaining why. Never override a computed deduction or suppress a message to make it go away. Remember too that some errors raise no message, because software cannot read a mileage log or a purchase agreement; steps 1 to 7 are what find them. And fix Section 179 **last**, because the business income limit depends on every other deduction.

<Logos of="wm" />

A schedule can also add up perfectly and still be wrong, because of what somebody put into it. In March 2002, the SEC [sued six former officers of Waste Management](https://www.sec.gov/newsroom/press-releases/2002-44-waste-management-founder-five-other-former-top-officers-sued-massive-fraud) over its financial statements for 1992 to 1997. Among other things, the SEC said that they had "avoided depreciation expenses on their garbage trucks by both assigning unsupported and inflated salvage values and extending their useful lives." The company had already corrected its profits in 1998, by about \$1.7 billion, for this and other items. A tax schedule is not open to those two changes, because MACRS sets the years and ignores salvage value. The rest of what goes into it still comes from a person.

```drawing
# What the law sets, and what people enter
text: Two lists. The law sets the recovery period for each class, and there is no salvage value. Somebody enters the dates, the classes, the business-use percentages, and the elections.
slide: reg/7.4/hook/4
buckets h=220
- ![law-books] The law sets
  - The years for each class
  - No salvage value
- ![exhibits] Somebody enters
  - Dates and classes
  - Business use
  - Elections
```

<MultipleChoice id="MCQ-REG-00342">

Tax software flags a 2026 addition on Polar Co.'s depreciation schedule: \$90,000 classed as land, with no recovery period. The contractor's invoice shows that the amount was paid in 2026 for paving a customer parking lot, installing curbs, and fencing the lot, on land Polar has owned since 2015. Polar did not elect out of bonus depreciation for any class of property. How should the reviewer resolve the message?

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

Tax software flags a new sedan that Polar Co., a calendar-year corporation, bought for \$45,000 and placed in service in March 2026: no business-use percentage was entered, so 100% was assumed. The car is driven by Polar's president, who owns all of its stock, and the mileage log shows 9,000 of the year's 20,000 miles for business and the rest for commuting and personal trips. Polar did not elect out of bonus depreciation, and the car is its only addition for 2026. For a passenger automobile placed in service in 2026, the first-year depreciation cap is \$20,300 with bonus depreciation and \$12,300 without it. The ADS recovery period for automobiles is 5 years. What is Polar's 2026 depreciation deduction for the sedan?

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

The error does not protect basis. Basis is reduced by the depreciation **allowed or allowable**: the amount claimed, but never less than the amount the taxpayer was entitled to claim. An asset left off the schedule still loses basis every year, so if it is sold before the missed depreciation is recovered, the taxpayer is taxed on a gain computed as if the depreciation had been taken, without ever having deducted it.

> **Example:** Panda Industries placed a \$60,000 machine in service in 2024 and depreciated it correctly that year, but left it off its 2025 return. Only one return is wrong, so Panda can amend its 2025 return to claim the missing depreciation. If the machine had been missing from both its 2024 and 2025 returns, Panda would instead file Form 3115 with its 2026 return and deduct the depreciation allowable for both years as a negative §481(a) adjustment in 2026.

```drawing
# How many returns have the mistake?
text: Panda's machine in two cases. If only the 2025 return left it out, Panda amends the 2025 return. If the 2024 and 2025 returns both left it out, Panda files Form 3115 with its 2026 return.
slide: reg/7.4/older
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

In March 2024, Kodiak Corp. bought a machine for \$100,000 and placed it in service. It is 7-year property, Kodiak elected out of bonus depreciation for 7-year property that year, and the half-year convention applies. Kodiak claimed \$14,290 of depreciation for 2024 but left the machine off its 2025 schedule, so it claimed nothing for 2025, when \$24,490 was allowable. In July 2026, Kodiak sells the machine for \$85,000, and it will claim \$8,745 of depreciation for 2026, half of the full year's amount under the half-year convention. What is Kodiak's gain on the sale?

- \$8,035
  > This reduces basis only by the depreciation Kodiak claimed. Basis is reduced by depreciation allowed or allowable, so the \$24,490 that Kodiak could have claimed for 2025 reduces it anyway.
- \$23,780
  > This leaves out the 2026 depreciation. In the year of a sale, the asset gets depreciation under its convention, here half a year, and that depreciation also reduces basis.
- [o] \$32,525
  > Adjusted basis is \$100,000 - \$14,290 - \$24,490 - \$8,745 = \$52,475, so the gain is \$85,000 - \$52,475.
- \$41,270
  > This takes a full year's 2026 depreciation (\$17,490). Under the half-year convention, an asset sold during the year gets only half of that year's amount.

Basis is reduced by the depreciation allowed or allowable: the amount claimed, but not less than the amount allowable. Kodiak's adjusted basis reflects all three years: \$100,000 - \$14,290 for 2024 - \$24,490 for 2025 (allowable, though not claimed) - \$8,745 for 2026 (half a year) = \$52,475. The gain is \$85,000 - \$52,475 = \$32,525. Kodiak can still recover the missed \$24,490: because the error appears on only one return, it can amend its 2025 return.

</MultipleChoice>

### Correcting a Section 179 Election {/* #correcting-a-section-179-election */}

Sometimes a review shows that the problem with an earlier year was the election, not the arithmetic: the taxpayer could have expensed an asset and did not, or expensed one it would rather have depreciated. The two first-year elections are corrected very differently.

Section 179 is flexible. It is elected asset by asset for the year the property is placed in service, and the taxpayer may make, change, or revoke the election on an amended return for that year without the IRS's consent, as long as the year is still open. A revocation is final: once revoked, the election for that property cannot be made again. The deduction also belongs only to the placed-in-service year. An asset that was not expensed in that year cannot be expensed on a later return; its remaining basis is simply depreciated. The fix is an amended return, not Form 3115.

The election out of bonus depreciation is rigid by comparison. It is made on a timely filed return (including extensions) for the placed-in-service year and covers every asset in the class, and once made, it generally can be revoked only with the IRS's consent.

> **Example:** Polar Co. placed a \$60,000 machine (7-year property) in service in 2025, elected out of bonus depreciation for 7-year property, and claimed \$8,574 of MACRS (14.29%). Reviewing the 2026 schedule, its controller sees that Polar's 2025 taxable income could easily have absorbed the machine's full cost. Polar can amend its 2025 return to expense the \$60,000 under Section 179, which replaces the 2025 MACRS and leaves nothing to depreciate in 2026. Claiming Section 179 on the 2026 return would not work, and dropping the election out would need the IRS's consent.

<MultipleChoice id="MCQ-REG-00346">

In June 2025, Bear Co., a calendar-year C corporation, placed in service a \$90,000 packaging machine (7-year property). On its timely filed 2025 return, Bear elected out of bonus depreciation for 7-year property and claimed \$12,861 of MACRS on the machine. In March 2027, while reviewing the 2026 schedule, Bear's controller finds that Bear's 2025 taxable income was large enough to absorb the machine's full cost, and Bear would like to deduct that cost in the year the machine was placed in service. The 2025 return is still open for amendment. What should Bear do?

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

A sole proprietor's schedule often includes property the owner used personally before putting it to work in the business: a car, a computer, or part of a home. Two inputs need checking. The placed-in-service date is the date of conversion, not the date of purchase. And the depreciable basis is the **lesser** of the property's adjusted basis and its fair market value on the date of conversion, so a decline in value while the property was personal is never deducted as depreciation. Software usually takes cost as the basis, so the reviewer enters the lower value when there is one.

A **home office** adds a classification trap. The business part of a home is nonresidential real property, depreciated straight-line over 39 years under the mid-month convention, even though the home itself is residential; the 27.5-year period is for buildings rented out as dwellings. Only the building is depreciated, so the land is split out of both the adjusted basis and the fair market value before the lesser one is chosen.

> **Example:** Morgan bought a home for \$330,000, of which \$50,000 was for the land. In March 2026 she began using a converted bedroom, 10% of the home, regularly and exclusively as her office. The home was then worth \$300,000, including land worth \$60,000.
>
> 1. **Building's adjusted basis:** \$330,000 - \$50,000 = \$280,000
> 2. **Building's value:** \$300,000 - \$60,000 = \$240,000, which is lower, so depreciation starts from it
> 3. **Office's depreciable basis:** 10% × \$240,000 = \$24,000
> 4. **Depreciation for 2026,** over 39 years from the middle of March: \$24,000 ÷ 39 × 9.5/12 = **\$487**

<MultipleChoice id="MCQ-REG-00347">

Sam, a self-employed graphic designer, began using a spare room as a regular and exclusive home office on August 1, 2026. The room is 10% of the home. Sam bought the home in 2018 for \$464,000, of which \$100,000 was for the land, and has made no improvements. On August 1, 2026, the home was worth \$422,000, including land worth \$110,000. Sam figures the home office deduction under the regular method, and his business income is far more than his home office expenses. Computing depreciation directly rather than from the IRS tables, what is Sam's 2026 depreciation deduction for the home office?

- [o] \$300
  > The basis is 10% of the lesser of the building's adjusted basis (\$364,000) and its value (\$312,000), or \$31,200, depreciated over 39 years for 4.5 months: \$31,200 ÷ 39 × 4.5/12.
- \$350
  > This uses the building's adjusted basis, \$36,400 for the office. For property converted from personal use, the depreciable basis is the lesser of adjusted basis and fair market value at conversion.
- \$425
  > This uses the 27.5-year period for residential rental property. The business part of a home is nonresidential real property, depreciated over 39 years.
- \$800
  > This is a full year's depreciation. The office was placed in service in August, and the mid-month convention allows half of August plus September through December.

The building's adjusted basis is \$464,000 - \$100,000 = \$364,000, and its value at conversion is \$422,000 - \$110,000 = \$312,000. The lesser, \$312,000, times the 10% business part gives a depreciable basis of \$31,200. A home office is nonresidential real property, depreciated straight-line over 39 years under the mid-month convention: \$31,200 ÷ 39 = \$800 a year, times 4.5/12 for half of August and all of September through December, or \$300.

</MultipleChoice>

### Business Use That Falls to 50% or Less {/* #business-use-that-falls-to-50-or-less */}

The more-than-50% test for listed property is not passed once and forgotten. It applies in every year of the recovery period, so each year's schedule needs that year's business-use percentage from that year's log. Tax software usually carries last year's percentage forward until someone changes it, which is how a vehicle that has drifted into mostly personal use keeps getting accelerated depreciation.

When business use of listed property falls to 50% or less after the first year, two things happen. First, the taxpayer **recaptures** the excess depreciation: the depreciation claimed in earlier years, including bonus depreciation and any Section 179 deduction, minus the depreciation ADS straight-line would have allowed for those years at their actual business use. The excess is ordinary income in the year business use drops, figured on Form 4797, Part IV, and it is added to the property's basis. Second, from that year on, the property is depreciated under ADS straight-line, as if ADS had applied from the start, on each year's business-use percentage.

> **Example:** In 2025 Rowan, a self-employed electrician, bought a new pickup truck with a gross vehicle weight rating of 7,500 pounds for \$40,000. It is listed property but not a passenger automobile, so no dollar cap applies. Business use was 90%, and Rowan claimed 100% bonus depreciation on the business portion, \$36,000. In 2026 business use falls to 40%.
>
> 1. **What ADS would have allowed for 2025:** \$36,000 × 10% = \$3,600
> 2. **Recapture in 2026 income:** \$36,000 - \$3,600 = **\$32,400**
> 3. **Depreciation for 2026,** at the second-year ADS rate on the 2026 business portion: \$40,000 × 40% × 20% = **\$3,200**

<MultipleChoice id="MCQ-REG-00348">

Jordan, a self-employed home inspector, bought a new pickup truck with a gross vehicle weight rating of 7,000 pounds for \$50,000 in May 2025. Business use was 80% in 2025, and Jordan claimed 100% bonus depreciation on the business portion, \$40,000. In 2026, Jordan's mileage log shows 40% business use. The truck is 5-year property; the ADS rates for 5-year property under the half-year convention are 10% for the first year and 20% for the second, and the regular MACRS rates are 20% and 32%. What amount of excess depreciation must Jordan include in income for 2026?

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

In March 2025, Bear Co., a calendar-year corporation, bought a new sport utility vehicle with a gross vehicle weight rating of 6,500 pounds for \$60,000. It is driven by Bear's president, who owns 60% of Bear's stock. Business use was 75% in 2025; Bear elected out of bonus depreciation for 5-year property, made no Section 179 election, and claimed \$9,000 of MACRS. The draft 2026 schedule carries the 75% forward, but the 2026 log shows 45% business use. For 5-year property under the half-year convention, the rates for the first two years are 20% and 32% under MACRS and 10% and 20% under ADS. What is Bear's 2026 depreciation deduction for the vehicle?

- \$2,700
  > This applies the first-year ADS rate (\$60,000 × 45% × 10%). The vehicle is depreciated as if ADS had applied from the start, so 2026, its second year, takes the second-year rate.
- [o] \$5,400
  > Business use is now 50% or less, so the vehicle switches to ADS, at the second-year rate on the 2026 business-use basis: \$60,000 × 45% × 20%.
- \$8,640
  > This keeps regular MACRS at the second-year rate (\$60,000 × 45% × 32%). Once business use is 50% or less, only ADS straight-line is allowed.
- \$14,400
  > This is the draft's figure: regular MACRS on the 75% carried forward from 2025 (\$60,000 × 75% × 32%). The log shows 45%, which also ends MACRS.

Business use fell from 75% to 45%, so for 2026 and later years the vehicle is depreciated under ADS straight-line on each year's business-use basis: \$60,000 × 45% × 20% = \$5,400. Bear also recaptures the excess of the \$9,000 it claimed for 2025 over the \$4,500 ADS would have allowed (\$60,000 × 75% × 10%), including \$4,500 in 2026 income and adding it to the vehicle's basis. Because the president owns more than 5% of Bear, his personal miles cannot count as business use.

</MultipleChoice>

---

## Quick Reference {/* #quick-reference */}

### Recovery Periods and Eligibility {/* #recovery-periods-and-eligibility */}

| Asset | Recovery period and method | Convention | Bonus | §179 |
|---|---|---|---|---|
| Computers, cars, light trucks | 5-year, 200% DB | HY or MQ | Yes | Yes |
| Office furniture; machinery in many industries (food processing, for example) | 7-year, 200% DB | HY or MQ | Yes | Yes |
| Land improvements (paving, fences, sidewalks) | 15-year, 150% DB | HY or MQ | Yes | No |
| Qualified improvement property (QIP) | 15-year, straight-line | HY or MQ | Yes | Yes |
| Nonresidential building | 39-year, straight-line | Mid-month | No | No |
| Roof or rooftop HVAC unit on a nonresidential building | 39-year, straight-line | Mid-month | No | Yes |
| Land | Not depreciable | None | No | No |

**QIP** is an improvement to the interior of a nonresidential building made after the building was first placed in service (by anyone), other than an enlargement, an elevator or escalator, or the internal structural framework. Location matters for building systems. Section 179 covers HVAC, fire protection, alarm, and security systems added to a nonresidential building wherever they are, but only interior work, such as new ductwork or sprinklers inside an existing office building, can be QIP and get bonus depreciation. A roof or a rooftop HVAC unit is outside, so it stays 39-year property.

Bonus depreciation is **100%** for property acquired after January 19, 2025, new or used, as long as a used asset was not previously used by the taxpayer and was not bought from a related party. Property acquired earlier, including property bought under a written binding contract signed before January 20, 2025, stays on the old phase-down: **20%** if placed in service in 2026 and nothing after that. Listed property used 50% or less for business gets neither bonus depreciation nor Section 179.

The exercise in [Review Exercise: Depreciation Schedule](./reviewing-a-depreciation-schedule.md#exercise-kodiak-coffee-inc) uses three indexed amounts for 2026, which an exam question would give you. The Section 179 dollar limit is \$2,560,000, reduced dollar for dollar by the cost of Section 179 property placed in service above \$4,090,000, and a sport utility vehicle over 6,000 pounds is limited to \$32,000 of Section 179 expense (Rev. Proc. 2025-32). A passenger automobile placed in service in 2026 may be depreciated by no more than \$20,300 in its first year if bonus depreciation applies, or \$12,300 if it does not (Rev. Proc. 2026-15), with each cap multiplied by the business-use percentage.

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

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00351">

In 2026, Grizzly Inc. builds a customer parking lot next to the office building it has owned and used since 2012. It pays \$50,000 for the land under the lot, \$100,000 for paving, curbs, and fencing, and \$200,000 for a new HVAC unit on the roof of the office building. Grizzly signed every contract in 2026, did not elect out of bonus depreciation, and elects Section 179 for any of these costs that qualify for it but not for bonus depreciation. Neither Section 179 limit binds. What total amount may Grizzly deduct for 2026 through bonus depreciation and Section 179?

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

</MultipleChoice>

#### Section 179 Property Must Be Purchased {/* #section-179-property-must-be-purchased */}

The table's last column says which classes qualify for Section 179, but how an asset was acquired matters too. Section 179 covers only property acquired by **purchase**, and the Code defines purchase narrowly. Property does not qualify if it was acquired:

- from a related person whose losses on a sale to the taxpayer would be disallowed, with an individual's family limited for this purpose to a spouse, ancestors, and lineal descendants;
- by one member of a controlled group of corporations from another member;
- with a basis carried over from the transferor, as with a gift or a tax-free contribution to a corporation or partnership; or
- from a decedent, with a basis equal to fair market value at death.

Used property qualifies, as long as it was purchased. Brothers and sisters are not on the family list, so a sole proprietor may expense equipment bought from a sibling but not from a parent or a child. Used property must meet the same purchase test to qualify for bonus depreciation, which is why a used asset bought from a related party gets neither deduction.

> **Example:** Nora, a sole proprietor, buys a used truck from her son for \$30,000 and a used trailer from her sister for \$10,000. Her son is a lineal descendant, so the truck is not purchased property: it gets regular MACRS, with no Section 179 deduction and no bonus depreciation. Her sister is not on the family list, so Nora may expense the trailer.

<MultipleChoice id="MCQ-REG-00353">

Dana, a sole proprietor who runs a cabinet shop, acquired four pieces of used equipment in 2026 and placed each of them in service in her shop. Which of them qualifies for a Section 179 deduction?

- A drill press she bought from her father
  > Her father is an ancestor, and property acquired from an ancestor is not purchased for Section 179 purposes, whatever price she paid.
- A table saw she inherited from her aunt
  > Inherited property takes a basis equal to its fair market value at the decedent's death, and property with that basis is not purchased for Section 179, even though an aunt is not a related person.
- A sander she received as a gift from a friend
  > A gift takes its basis from the donor, and property whose basis carries over from the transferor is not purchased for Section 179.
- [o] A lathe she bought from her brother
  > A brother is not on the family list for this rule, which includes only a spouse, ancestors, and lineal descendants, so the lathe is purchased property and qualifies.

Section 179 applies only to property acquired by purchase. A purchase excludes property acquired from a related person (for an individual's family, only a spouse, ancestors, and lineal descendants count), property whose basis carries over from the transferor, such as a gift, and property inherited from a decedent. The drill press (from an ancestor), the sander (a gift), and the table saw (an inheritance) all fail. A sibling is outside the family list, so the lathe bought from her brother qualifies even though it is used. The same test decides whether used property qualifies for bonus depreciation.

</MultipleChoice>

#### The Business Income Limit for Individuals {/* #the-business-income-limit-for-individuals */}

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

</MultipleChoice>

### Amortization Periods {/* #amortization-periods */}

| Intangible or cost | Period | Amortization begins |
|---|---|---|
| §197 intangibles (goodwill, customer lists, trade names, covenants not to compete in a business purchase) | 15 years (180 months) | Month acquired |
| Start-up and organizational costs (after the first-year deduction of up to \$5,000 each) | 180 months | Month the business begins |
| Domestic research costs (§174A) | Deductible currently, or elect at least 60 months | Month benefits are first realized, if elected |
| Foreign research costs (§174) | 15 years | Midpoint of the year paid or incurred |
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

</MultipleChoice>

#### Computer Software {/* #computer-software */}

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

</MultipleChoice>

### Year of Disposition {/* #year-of-disposition */}

An asset sold, scrapped, or retired during the year still gets depreciation for that year, but only for the part of the year its convention allows. Start with a full year's depreciation for the asset's current recovery year, then take the share the convention gives:

| Convention | Asset treated as disposed of at | Share of the year's depreciation |
|---|---|---|
| Half-year | Midpoint of the year | 50% |
| Mid-quarter | Midpoint of the quarter of disposition | 12.5%, 37.5%, 62.5%, or 87.5% for a disposal in the first, second, third, or fourth quarter |
| Mid-month | Midpoint of the month of disposition | Full months before the month of disposition, plus half a month, divided by 12 |

An asset keeps the convention it was placed in service under. Equipment that went in under the mid-quarter convention uses the mid-quarter rule in the year it is sold, whatever convention that year's additions use. A schedule that still shows a full year's depreciation for an asset sold during the year, as in [Review Exercise: Depreciation Schedule](./reviewing-a-depreciation-schedule.md#exercise-kodiak-coffee-inc), overstates the deduction. If the gain on the sale is figured from the schedule's adjusted basis, the gain is overstated by the same amount, because the extra depreciation lowers basis.

```drawing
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

In November 2024, Panda Industries placed in service \$80,000 of new 5-year equipment. The mid-quarter convention applied to its 2024 additions, and Panda elected out of bonus depreciation for 5-year property that year. Panda sells the equipment on May 10, 2026, and places no other property in service in 2026. Under the MACRS table for 5-year property placed in service in the fourth quarter, the rate for the third recovery year is 22.80%. What amount, if any, may Panda deduct as 2026 depreciation on the equipment?

- \$0
  > Depreciation is allowed for the year of disposition. The convention decides how much of that year counts, not whether any of it does.
- [o] \$6,840
  > A full year's depreciation is \$80,000 × 22.80% = \$18,240. Under the mid-quarter convention, equipment sold in the second quarter is treated as sold at its midpoint, after 4.5 months: \$18,240 × 37.5%.
- \$9,120
  > This applies the half-year convention to the sale. The equipment was placed in service under the mid-quarter convention, so it keeps that convention when it is sold.
- \$18,240
  > This is a full year's depreciation. An asset sold during the year gets depreciation only up to the point at which the convention treats it as sold.

Start with the full-year amount for the third recovery year: \$80,000 × 22.80% = \$18,240. The equipment was placed in service under the mid-quarter convention, so in the year of disposition it is treated as disposed of at the midpoint of the quarter in which it is sold. May falls in the second quarter, whose midpoint is 4.5 months into the year, so Panda deducts \$18,240 × 4.5/12 = \$6,840. The convention for the year's additions does not matter; the equipment keeps its own.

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

</MultipleChoice>

#### Idle and Abandoned Assets {/* #idle-and-abandoned-assets */}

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

Grizzly Inc., a calendar-year corporation, signs a contract on July 15, 2026, to buy an office building for its own use. The purchase closes on October 3, and Grizzly moves in the same week. The \$2,000,000 price is allocated \$400,000 to the land and \$1,600,000 to the building. The draft schedule shows the full \$2,000,000 as nonresidential real property placed in service in July. Under the IRS table for 39-year property, the first-year rate is 1.177% for property placed in service in July and 0.535% for October, and the rate for a full year is 2.564%. What is Grizzly's correct 2026 depreciation deduction for the building?

- [o] \$8,560
  > The building was placed in service in October, when the purchase closed and Grizzly moved in, and only the \$1,600,000 building is depreciable: \$1,600,000 × 0.535%.
- \$10,700
  > This uses the right month but depreciates the land too (\$2,000,000 × 0.535%). Land is never depreciable.
- \$18,832
  > This starts depreciation in July, when the contract was signed. A building is placed in service when it is ready and available for use, here after the October closing.
- \$41,024
  > This takes a full year at 2.564%. Under the mid-month convention, a building placed in service in October gets only half of October plus November and December.

Two inputs on the draft are wrong. The placed-in-service date comes from the closing and move-in, October, not from the contract, and the price must be split, with only the \$1,600,000 building depreciable. A building uses the mid-month convention, and the table's October rate gives \$1,600,000 × 0.535% = \$8,560. (Computed directly, \$1,600,000 ÷ 39 × 2.5/12 = \$8,547; the table's rounded rate gives slightly more.)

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

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00366">

Polar Co., a calendar-year corporation, bought a warehouse in 2024 and depreciated it as 15-year property on its 2024 and 2025 returns. The correct recovery period is 39 years, and the depreciation Polar claimed for the two years exceeded the allowable amount by \$80,000. With its 2026 return, Polar files Form 3115 to change to the correct method under the automatic consent procedures. How much of the resulting adjustment for the change in method must Polar include in its 2026 income?

- \$0
  > The excess depreciation is not simply left in place when the method changes. The §481(a) adjustment brings the cumulative difference into income.
- [o] \$20,000
  > The adjustment increases income, so it is spread over four years: \$80,000 ÷ 4 = \$20,000 a year, beginning in 2026.
- \$40,000
  > This spreads the adjustment over the two years the error ran. An adjustment that increases income is generally spread over four years.
- \$80,000
  > This takes the whole adjustment in the year of change, which is the rule for an adjustment that reduces income. One that increases income is generally spread over four years.

Using the wrong recovery period on two consecutive returns adopted an impermissible method of accounting, so Polar cannot amend; it files Form 3115 with its 2026 return. The cumulative excess of \$80,000 is a positive §481(a) adjustment, because it increases income. A positive adjustment is generally taken into account ratably over four years, so Polar includes \$20,000 in each of 2026 through 2029. A negative adjustment, such as depreciation never claimed, would be deducted in full in 2026.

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
