---
uid: reg-cost-recovery-depreciation-and-amortization
description: "MACRS, conventions, bonus depreciation, Section 179, listed property, and amortization. Free REG chapter with practice questions."
---

# Cost Recovery, Depreciation, and Amortization

## Introduction {/* #introduction */}

A business that buys an asset lasting more than a year generally cannot deduct the cost right away. It recovers the cost over time through **depreciation** (for tangible property) or **amortization** (for intangibles). For most tangible property, the rules come from the **Modified Accelerated Cost Recovery System (MACRS)**. Two provisions let a business deduct much more in the first year: **bonus depreciation** and the **Section 179** election. Both were expanded by the One Big Beautiful Bill Act (OBBBA) in 2025, so they matter more on the exam than ever.

This chapter covers MACRS recovery periods, methods, and conventions; then bonus depreciation and Section 179 and how they fit together; then listed property, amortization of intangibles, and research expenditures. The blueprint also tests reviewing a depreciation schedule against its source data, which has two chapters of its own, [How to Review a Depreciation Schedule](./how-to-review-a-depreciation-schedule.md) and [Review Exercise: Depreciation Schedule](./reviewing-a-depreciation-schedule.md).

---

## MACRS Depreciation {/* #macrs-depreciation */}

### Recovery Periods {/* #recovery-periods */}

MACRS assigns each asset a **recovery period** based on its class. The **General Depreciation System (GDS)** applies unless the taxpayer must or chooses to use the Alternative Depreciation System (ADS) described below.

| Recovery Period | Examples |
|---|---|
| **3-year** | Tractor units for over-the-road use, certain racehorses |
| **5-year** | Automobiles, light trucks, computers, copiers and other office equipment, research equipment, new farm machinery |
| **7-year** | Office furniture and fixtures, used farm machinery, farm fences, and any property with no assigned class |
| **10-year** | Vessels and barges, single-purpose agricultural structures |
| **15-year** | Land improvements (sidewalks, parking lots, and fences other than farm fences) and qualified improvement property (QIP), meaning interior improvements to nonresidential buildings |
| **20-year** | Farm buildings, municipal sewers |
| **27.5-year** | Residential rental property |
| **39-year** | Nonresidential real property, such as offices, warehouses, and stores |

Land is never depreciable.

> **Example:** Polar Co. buys office furniture for \$70,000 and a warehouse for \$500,000. The furniture is 7-year property, and the warehouse is 39-year property.

<Logos of="amazon" />

The class comes from the law, not from how long the taxpayer expects an asset to last. Financial statements work the other way. On January 1, 2024, Amazon decided that its servers would last six years rather than five, which cut its depreciation for 2024 by \$3.2 billion. A year later, it went back to five years for some of them, because technology was moving faster, and that added \$1.4 billion to its depreciation for 2025. Those are the numbers in its financial statements, from its [2024](https://www.sec.gov/Archives/edgar/data/1018724/000101872425000004/amzn-20241231.htm) and [2025](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm) annual reports. For tax, a computer is 5-year property whatever its owner expects.

<MultipleChoice id="MCQ-REG-00314">

Panda Industries buys a strip shopping center that it will lease to retail tenants. The price is allocated \$400,000 to the land, \$1,500,000 to the store building, and \$200,000 to the paved parking lot, curbs, and sidewalks. Panda also buys \$30,000 of new furniture for its leasing office. What recovery periods apply to the store building and to the parking lot, curbs, and sidewalks, respectively?

- 27.5 years; 15 years
  > This treats the building as residential rental property because Panda rents it out. Stores leased to businesses are nonresidential real property; 27.5 years is for buildings rented as homes.
- 39 years; 39 years
  > This treats the parking lot, curbs, and sidewalks as part of the building. Land improvements are a separate class with a 15-year recovery period.
- 39 years; not depreciable
  > This treats the paving as part of the land. Land is never depreciable, but improvements to it, such as parking lots and sidewalks, are 15-year property.
- [o] 39 years; 15 years
  > A store building is nonresidential real property, 39-year property, and parking lots, curbs, and sidewalks are land improvements, 15-year property.

MACRS assigns each asset a recovery period by its class. A building leased to businesses, such as a store, is nonresidential real property with a 39-year recovery period; only residential rental property uses 27.5 years. Land improvements such as parking lots, curbs, sidewalks, and fences are 15-year property. The \$400,000 allocated to the land is never depreciable, and the office furniture is 7-year property.

</MultipleChoice>

#### Residential or Nonresidential: The 80% Test {/* #residential-or-nonresidential-the-80-test */}

Many buildings mix homes and businesses, such as a building with shops on the ground floor and apartments above. MACRS does not split such a building between two classes. It puts the whole building in one class, based on where the rent comes from.

A building is **residential rental property**, depreciated over 27.5 years, only if **80% or more** of its gross rental income for the year is rent from **dwelling units**: houses or apartments that provide living accommodations. Otherwise the entire building is nonresidential real property, depreciated over 39 years. The test looks at rent, not floor space. If the owner lives in part of the building, the fair rental value of that part counts as rent from a dwelling unit. A unit in a hotel, motel, or similar establishment is not a dwelling unit if more than half of its units are rented on a transient basis, so a motel is 39-year property even though people sleep there.

> **Example:** Grizzly Inc. owns a building with three floors of apartments above a ground-floor restaurant. For 2026, the apartments bring in \$170,000 of rent and the restaurant \$30,000. Rent from dwelling units is \$170,000 ÷ \$200,000 = 85% of the total, so the entire building, restaurant space included, is 27.5-year residential rental property. Had the restaurant paid \$50,000, the apartments' share would have been \$170,000 ÷ \$220,000, about 77%, and the whole building would be 39-year property.

```drawing
# A little more rent downstairs changes the whole building
text: Two bars of a year's rent. When the restaurant pays $30,000, the apartments' $170,000 passes the 80% mark, at 85%, so the building is 27.5-year property. When it pays $50,000, the apartments' $170,000 falls short of the mark, at about 77%, so the building is 39-year property.
slide: reg/7.1/mixed/2
stack max=220000 85%: 27.5 years
- green 170000 $170,000 ;; Apartments
- gray 30000 $30,000 ;; Restaurant
- (mark) 160000 80%
stack max=220000 About 77%: 39 years
- green 170000 $170,000 ;; Apartments
- gray 50000 $50,000 ;; Restaurant
- (mark) 176000 80%
```

<MultipleChoice id="MCQ-REG-00315">

Kodiak Corp. owns four buildings that it rents out. The rent described for each is its gross rental income for 2026. Which building is 27.5-year residential rental property?

- A motel whose rooms are mostly rented to travelers for a night or two
  > A unit in a motel is not a dwelling unit when more than half of the motel's units are rented on a transient basis. None of its rent comes from dwelling units, so the motel is 39-year nonresidential real property.
- A building whose stores earn 25% of the rent and its apartments the rest
  > The apartments earn only 75% of the rent. Residential rental property needs at least 80% from dwelling units, so the whole building, apartments included, is 39-year property.
- A building whose apartments fill 90% of the space but earn 70% of the rent
  > This applies the test to floor space. The test uses gross rental income, and 70% is below 80%, so the building is 39-year property.
- [o] A building whose apartments earn 85% of the rent and a shop the rest
  > Rent from dwelling units is at least 80% of the building's gross rental income, so the entire building, including the shop's space, is residential rental property.

A building is residential rental property, with a 27.5-year recovery period, only if 80% or more of its gross rental income for the year comes from dwelling units. The building is classified as a whole, not split into residential and nonresidential parts. Floor space does not matter, and units in a motel or hotel that rents more than half of its units on a transient basis are not dwelling units. Only the building whose apartments earn 85% of the rent passes the test; the other three are 39-year nonresidential real property.

</MultipleChoice>

### Methods {/* #methods */}

| Property | Method |
|---|---|
| 3-, 5-, 7-, and 10-year property | **200% declining balance**, switching to straight-line when that gives a larger deduction |
| 15- and 20-year property, other than qualified improvement property | **150% declining balance**, switching to straight-line |
| Qualified improvement property (15-year), and 27.5- and 39-year real property | **Straight-line** |

On the exam, you will usually be given a MACRS percentage table. The first-year rate for 5-year property under the half-year convention, for example, is 20%: the 200% declining balance rate of 2 ÷ 5 = 40%, for half a year.

<MultipleChoice id="MCQ-REG-00316">

In July 2026, Kodiak Corp. places in service new fences and sidewalks around its plant at a cost of \$200,000, its only depreciable property for the year. It also buys the adjoining land for \$90,000. Kodiak elects out of bonus depreciation for 15-year property and makes no Section 179 election. Computing depreciation directly rather than from the IRS percentage tables, what is Kodiak's 2026 depreciation deduction for the fences and sidewalks?

- \$6,667
  > This uses straight-line, \$200,000 ÷ 15 × 1/2. Straight-line is for 27.5- and 39-year real property; 15-year property uses 150% declining balance.
- [o] \$10,000
  > The 150% declining balance rate is 1.5 ÷ 15 = 10%, and the half-year convention allows half of that in the first year: \$200,000 × 10% × 1/2.
- \$13,333
  > This uses the 200% declining balance rate (2 ÷ 15) that applies to 3-, 5-, 7-, and 10-year property. Fifteen-year property uses 150% declining balance.
- \$20,000
  > This takes a full year at the 150% rate. The half-year convention treats the property as placed in service at the midpoint of the year, so 2026 gets half a year.

Fences and sidewalks are land improvements, 15-year property, which MACRS depreciates using the 150% declining balance method. The annual rate is 150% ÷ 15 = 10%, and under the half-year convention the first year gets half of it: \$200,000 × 10% × 1/2 = \$10,000, which matches the IRS table's first-year rate of 5% for 15-year property. The adjoining land is never depreciable.

</MultipleChoice>

#### Depreciation After the First Year {/* #depreciation-after-the-first-year */}

After the first year, a declining balance method applies its rate to the basis **not yet recovered** at the start of each year, so the deductions shrink as the asset ages. MACRS switches to straight-line, spreading the remaining basis evenly over the remaining recovery period, when that gives a larger deduction. And because the half-year convention allows only half a year at the start, the last half year falls in an extra tax year: 5-year property is depreciated over six tax years, and 7-year property over eight.

Suppose Bear Co. places a \$10,000 machine, 5-year property, in service in 2026, elects out of bonus depreciation, and uses the half-year convention. The 200% declining balance rate is 40%:

| Year | Computation | Depreciation |
|---|---|---:|
| 2026 | \$10,000 × 40% × 1/2 | \$2,000 |
| 2027 | (\$10,000 - \$2,000) × 40% | 3,200 |
| 2028 | (\$8,000 - \$3,200) × 40% | 1,920 |
| 2029 | \$2,880 left ÷ 2.5 years left (straight-line) | 1,152 |
| 2030 | Straight-line | 1,152 |
| 2031 | The final half year | 576 |

In 2029, straight-line and declining balance give the same \$1,152 (\$2,880 × 40%), and from 2030 on straight-line is larger. The deductions total \$10,000.

The IRS percentage tables build all of this in. For 5-year property under the half-year convention, the rates are 20%, 32%, 19.20%, 11.52%, 11.52%, and 5.76%: the deductions above as percentages of the cost. A table rate is always applied to the asset's **unadjusted basis**, its cost less any Section 179 deduction and bonus depreciation, never to the basis left after earlier years' depreciation, because the table has already accounted for the decline.

<MultipleChoice id="MCQ-REG-00317">

In 2025, Polar Co. placed in service \$245,000 of new 7-year equipment, its only depreciable property that year. It elected out of bonus depreciation for 7-year property and made no Section 179 election, and the half-year convention applied. In 2026, Polar also bought a parcel of land for \$120,000. Computing depreciation directly rather than from the IRS percentage tables, what is Polar's 2026 depreciation deduction for the equipment?

- \$30,000
  > This applies the half-year convention again: \$210,000 × 2/7 × 1/2. The convention affects only the first year (and the year of disposition), so 2026 gets a full year.
- \$35,000
  > This is straight-line, \$245,000 ÷ 7, which happens to equal the first year's deduction. Seven-year property uses 200% declining balance until straight-line gives more.
- \$45,000
  > This uses the 150% declining balance rate, 1.5 ÷ 7, which is for 15- and 20-year property. Seven-year property uses 200% declining balance.
- [o] \$60,000
  > The 200% declining balance rate of 2/7 applies to the basis not yet recovered: (\$245,000 - \$35,000) × 2/7 = \$60,000.

Under 200% declining balance, each year's deduction is the rate (2 ÷ 7 for 7-year property) times the basis not yet recovered at the start of the year. Polar recovered \$245,000 × 2/7 × 1/2 = \$35,000 in 2025, leaving \$210,000, so its 2026 deduction is \$210,000 × 2/7 = \$60,000. Straight-line over the 6.5 years left would give only about \$32,300, so declining balance continues. The result matches the IRS table's second-year rate for 7-year property, 24.49% of \$245,000. The land is not depreciable.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00318">

In March 2025, Kodiak Corp. bought and placed in service new 5-year equipment costing \$150,000, its only depreciable property that year. It elected to expense \$50,000 of the cost under Section 179 and elected out of bonus depreciation for 5-year property. The MACRS percentage table for 5-year property under the half-year convention gives these rates:

| Recovery Year | Rate |
|---|---:|
| 1 | 20.00% |
| 2 | 32.00% |
| 3 | 19.20% |

What is Kodiak's depreciation deduction for the equipment for 2027?

- \$9,216
  > This applies the third-year rate to the \$48,000 of basis left after two years. Table rates already allow for the decline, so they apply to the \$100,000 unadjusted basis every year.
- [o] \$19,200
  > The unadjusted basis is \$150,000 less the \$50,000 Section 179 deduction, or \$100,000, and 2027 is the third recovery year: \$100,000 × 19.20%.
- \$28,800
  > This applies the rate to the full \$150,000 cost. The \$50,000 expensed under Section 179 comes out of the basis before MACRS.
- \$32,000
  > This uses the second-year rate. The equipment's recovery years are 2025, 2026, and 2027, so 2027 is the third.

The table rates apply to the unadjusted basis: cost less any Section 179 deduction and bonus depreciation, but not less earlier MACRS depreciation. Kodiak's unadjusted basis is \$150,000 - \$50,000 = \$100,000. Its recovery years are 2025 (20%, or \$20,000), 2026 (32%, or \$32,000), and 2027 (19.20%), so the 2027 deduction is \$100,000 × 19.20% = \$19,200. Computed directly, the same amount is 40% of the \$48,000 not yet recovered at the start of 2027.

</MultipleChoice>

### The Alternative Depreciation System {/* #the-alternative-depreciation-system */}

**ADS** uses the **straight-line method** over longer recovery periods. It is **required** for listed property used 50% or less for business, property used mainly outside the United States, property financed with tax-exempt bonds, and the buildings and QIP of a real property business that elects out of the business interest limit. A taxpayer may also elect it for any class of property. ADS is also used to compute earnings and profits.

| Property | ADS Recovery Period |
|---|---|
| Automobiles and computers | 5 years |
| Office furniture | 10 years |
| Qualified improvement property | 20 years |
| Residential rental property | 30 years |
| Nonresidential real property | 40 years |

<MultipleChoice id="MCQ-REG-00319">

In May 2026, Bear Co., a calendar-year C corporation, buys new office furniture for \$100,000, its only depreciable property for the year. On its tax return, it claims 100% bonus depreciation on the furniture. Bear must also compute its earnings and profits (E&P) for 2026. Assume the half-year convention applies. What depreciation on the furniture should Bear use in computing its 2026 E&P?

- [o] \$5,000
  > E&P uses ADS: straight-line over 10 years for office furniture, with half a year in 2026: \$100,000 ÷ 10 × 1/2.
- \$7,143
  > This uses straight-line over the regular 7-year recovery period: \$100,000 ÷ 7 × 1/2. ADS uses its own, longer recovery periods; for office furniture it is 10 years.
- \$10,000
  > This takes a full year of ADS depreciation. Under the half-year convention, the furniture gets half a year in 2026.
- \$100,000
  > This is the bonus depreciation claimed on the return. E&P is computed with ADS straight-line depreciation, not the faster recovery used for taxable income.

ADS uses the straight-line method over longer recovery periods, and it is the system used to compute earnings and profits. Office furniture has a 10-year ADS recovery period, so a full year's E&P depreciation is \$100,000 ÷ 10 = \$10,000, and the half-year convention allows \$5,000 for 2026. The other \$95,000 of the furniture's cost is recovered in E&P over the following years.

</MultipleChoice>

---

## Conventions {/* #conventions */}

A **convention** sets how much depreciation is allowed in the year an asset is placed in service and the year it is disposed of.

### Half-Year Convention {/* #half-year-convention */}

The default for every asset except 27.5- and 39-year real property, which uses the mid-month convention below. It covers machinery, furniture, and vehicles, and also 15-year land improvements such as a parking lot. Each such asset placed in service or disposed of during the year is treated as if it happened at the **midpoint of the year**, so the first year gets half a year of depreciation.

### Mid-Quarter Convention {/* #mid-quarter-convention */}

The mid-quarter convention replaces the half-year convention for **all** property placed in service during the year, other than 27.5- and 39-year real property, if **more than 40%** of the year's depreciable basis in that property was placed in service in the **last quarter**. Each asset is then treated as placed in service at the midpoint of its quarter, so an asset placed in service in the first quarter gets 10.5 months of depreciation, and one placed in service in the fourth quarter gets only 1.5 months. Cost expensed under Section 179 comes off before the 40% test, but cost deducted as bonus depreciation stays in it.

```drawing
# Each asset starts in the middle of its quarter
text: Two bars across the four quarters of a year. An asset placed in service in the first quarter is depreciated from the middle of February, for 10.5 months. One placed in service in the last quarter is depreciated from the middle of November, for 1.5 months.
slide: reg/7.1/quarter
svg w=1800 h=475
<g><text class="ax" x="672" y="36" text-anchor="middle">Jan to Mar</text><text class="ax" x="988" y="36" text-anchor="middle">Apr to Jun</text><text class="ax" x="1312" y="36" text-anchor="middle">Jul to Sep</text><text class="ax" x="1638" y="36" text-anchor="middle">Oct to Dec</text></g>
<g><text x="0" y="126" font-weight="500">First-quarter asset</text></g>
<bar x="510" y="86" width="143" class="hatch" /><bar x="671" y="86" width="1129" class="green" />
<g><text x="671" y="222">10.5 months, from mid-February</text></g>
<g><text x="0" y="356" font-weight="500">Last-quarter asset</text></g>
<bar x="510" y="316" width="1110" class="hatch" /><bar x="1639" y="316" width="161" class="green" />
<g><text x="1800" y="452" text-anchor="end">1.5 months, from mid-November</text></g>
[phone]
svg w=820 h=610
<g><text class="ax" x="102" y="36" text-anchor="middle">Jan-Mar</text><text class="ax" x="307" y="36" text-anchor="middle">Apr-Jun</text><text class="ax" x="512" y="36" text-anchor="middle">Jul-Sep</text><text class="ax" x="717" y="36" text-anchor="middle">Oct-Dec</text></g>
<g><text x="0" y="120" font-weight="500">First-quarter asset</text></g>
<bar x="0" y="146" width="90" class="hatch" /><bar x="108" y="146" width="712" class="green" />
<g><text x="108" y="278">10.5 months, from mid-February</text></g>
<g><text x="0" y="400" font-weight="500">Last-quarter asset</text></g>
<bar x="0" y="426" width="694" class="hatch" /><bar x="712" y="426" width="108" class="green" />
<g><text x="820" y="560" text-anchor="end">1.5 months, from mid-November</text></g>
```

> **Example:** Kodiak Inc. places \$30,000 of equipment in service in March and \$50,000 in November. Because \$50,000 ÷ \$80,000 = 62.5% of the year's basis was placed in service in the fourth quarter, more than 40%, the mid-quarter convention applies to **both** purchases.
>
> If Kodiak elects out of bonus depreciation and the equipment is 7-year property (a 200% declining balance rate of 2 ÷ 7), the March purchase gets 10.5 months and the November purchase 1.5 months: \$30,000 × 2/7 × 10.5/12 = \$7,500, plus \$50,000 × 2/7 × 1.5/12 = \$1,786, for a total of **\$9,286**. The half-year convention would have allowed \$80,000 × 2/7 × 6/12 = \$11,429.

<MultipleChoice id="MCQ-REG-00320">

Polar Co., a calendar-year corporation, placed two pieces of 5-year equipment in service in 2026: one costing \$100,000 in February and one costing \$120,000 in November. They were its only depreciable acquisitions for the year. Polar elects to expense \$60,000 of the November equipment under Section 179 and elects out of bonus depreciation for all 5-year property. Its business income is well above \$60,000. First-year MACRS rates for 5-year property are:

| Convention | First-Year Rate |
|---|---:|
| Half-year | 20% |
| Mid-quarter, placed in service in the first quarter | 35% |
| Mid-quarter, placed in service in the fourth quarter | 5% |

What is Polar's total 2026 deduction for the equipment?

- \$32,000
  > This is only the MACRS depreciation on the \$160,000 left after Section 179. The \$60,000 expensed under Section 179 is part of the first-year deduction too.
- [o] \$92,000
  > Section 179 expenses \$60,000. Without it, \$60,000 of the remaining \$160,000 basis, 37.5%, was placed in service in the fourth quarter, so the half-year convention applies: \$160,000 × 20% = \$32,000.
- \$98,000
  > This applies the mid-quarter convention (\$100,000 × 35% + \$60,000 × 5%) because \$120,000 of \$220,000 was bought in the fourth quarter. Property expensed under Section 179 is left out of the 40% test.
- \$104,000
  > This applies the 20% rate to the full \$220,000 cost. The \$60,000 expensed under Section 179 comes out of the basis before MACRS.

The mid-quarter convention applies only if more than 40% of the year's depreciable basis was placed in service in the fourth quarter, and amounts expensed under Section 179 are left out of that test. After the election, the November equipment has \$60,000 of basis left, which is \$60,000 ÷ \$160,000 = 37.5% of the total, not more than 40%. The half-year convention therefore applies to both pieces: \$160,000 × 20% = \$32,000 of MACRS, plus the \$60,000 Section 179 deduction, for a total of \$92,000. Choosing the fourth-quarter asset for the election is what kept Polar out of the mid-quarter convention.

</MultipleChoice>

### Mid-Month Convention {/* #mid-month-convention */}

Real property (27.5-year and 39-year) uses the **mid-month** convention: the property is treated as placed in service, or disposed of, in the middle of the month.

> **Example:** Panda Industries places a commercial building in service on March 8. Under the mid-month convention, depreciation begins in mid-March, so the first year includes 9.5 months (half of March plus April through December). If the building cost \$390,000 (not counting the land), a full year's depreciation is \$390,000 ÷ 39 = \$10,000, and the first year's is \$10,000 × 9.5/12 = **\$7,917**.

```drawing
# March 8 counts as the middle of March
text: A timeline of the building's first year. The building is placed in service on March 8 and counts as placed in service in the middle of March, so the first year has 9.5 months of depreciation.
slide: reg/7.1/month/2
timeline 0..12 pad=0
- 2.5 Mid-March ;; Any day in March
- span green 2.5..12 9.5 months
- year gray 0..12 First year
```

<MultipleChoice id="MCQ-REG-00321">

On August 20, 2026, Panda Industries buys an office building for \$1,170,000 and places it in service the same day. An appraisal allocates \$195,000 of the price to the land. Panda also spends \$12,000 that month on new office furniture for the building. Computing depreciation directly rather than from the IRS percentage tables, what is Panda's 2026 depreciation deduction for the building?

- \$8,333
  > This starts depreciation in September, the first full month. The mid-month convention treats the building as placed in service in the middle of August, so the first year also gets half of August.
- [o] \$9,375
  > The building's basis is \$975,000 (\$1,170,000 less \$195,000 for the land). A full year's depreciation is \$975,000 ÷ 39 = \$25,000, and 4.5 months gives \$25,000 × 4.5/12 = \$9,375.
- \$11,250
  > This depreciates the land too: \$1,170,000 ÷ 39 × 4.5/12. Land is never depreciable, so the \$195,000 allocated to it comes out first.
- \$12,500
  > This applies the half-year convention, which does not apply to 27.5- and 39-year real property. A nonresidential building uses the mid-month convention.

An office building is 39-year nonresidential real property, depreciated straight-line under the mid-month convention. Only the building is depreciable: \$1,170,000 - \$195,000 = \$975,000, so a full year's depreciation is \$975,000 ÷ 39 = \$25,000. Placed in service in August, the building gets half of August plus September through December, or 4.5 months: \$25,000 × 4.5/12 = \$9,375. The furniture is 7-year personal property with its own convention and does not affect the building's deduction.

</MultipleChoice>

---

## Bonus Depreciation {/* #bonus-depreciation */}

### The Rule {/* #the-rule */}

**Bonus depreciation** (§168(k)), also called the special depreciation allowance, lets a business deduct a percentage of an eligible asset's cost in the year it is placed in service, before regular MACRS depreciation. OBBBA restored a **permanent 100%** rate for property **acquired after January 19, 2025**. Property counts as acquired before that date if a written binding contract for it was entered into before January 20, 2025.

Property acquired **before** January 20, 2025 stays on the old phase-down schedule: 40% if placed in service in 2025, 20% in 2026, and nothing after that. For the first tax year ending after January 19, 2025, a taxpayer may also elect a reduced 40% rate on property acquired after January 19, 2025.

Say that Grizzly Inc. signed a binding contract for a harvester in December 2024, and the harvester arrived and went to work in June 2026. It counts as acquired in December 2024, so its rate is 20%, the old schedule's rate for 2026, and not 100%.

```drawing
# The contract sets the schedule, and the first use sets the rate
text: A timeline from July 2024 to December 2026. Contracts signed before January 20, 2025, stay on the old schedule, and later ones get 100%. Grizzly Inc. signs in December 2024, on the old schedule. The harvester goes to work in June 2026, when the old schedule's rate is 20%.
slide: reg/7.2/date/2
timeline 0..30 pad=0
- span gray 0..6.6 Old schedule
- span green 6.6..30 100% if acquired after January 19, 2025
- 5.4 w=330 December 2024 ;; Signs the contract
- 23.4 w=330 June 2026 ;; At work: 20%
- year gray 0..6 2024
- year gray 6..18 2025
- year gray 18..30 2026
```

Bonus depreciation applies automatically. A taxpayer that does not want it must **elect out** for an entire class of property for the year (for example, all 5-year property).

<MultipleChoice id="MCQ-REG-00322">

On December 10, 2024, Kodiak Corp. signed a written binding contract to buy a new machine for \$100,000. The machine, 7-year property, was delivered and placed in service in March 2026, and it was the only property Kodiak placed in service that year. Kodiak does not elect Section 179 and does not elect out of bonus depreciation. The first-year MACRS rate for 7-year property under the half-year convention is 14.29%. What is Kodiak's 2026 depreciation deduction for the machine?

- \$14,290
  > This allows no bonus depreciation, only \$100,000 × 14.29%. Property acquired before January 20, 2025, still gets 20% bonus depreciation when placed in service in 2026; the phase-down ends after 2026.
- \$20,000
  > This stops after the 20% bonus depreciation. Regular MACRS then applies to the \$80,000 of basis that remains.
- [o] \$31,432
  > Bonus depreciation is 20% × \$100,000 = \$20,000, and MACRS on the remaining \$80,000 is \$80,000 × 14.29% = \$11,432.
- \$100,000
  > The permanent 100% rate is only for property acquired after January 19, 2025. Kodiak's binding contract dates the acquisition to December 2024.

Property is treated as acquired before January 20, 2025, if a written binding contract for it was entered into before that date, even if it is delivered and placed in service later. Such property stays on the old phase-down schedule: 20% bonus depreciation for property placed in service in 2026. Kodiak deducts \$20,000 of bonus depreciation and then MACRS on the remaining \$80,000 at 14.29%, or \$11,432, for a total of \$31,432. Had Kodiak signed the contract after January 19, 2025, it could have deducted the full \$100,000.

</MultipleChoice>

### Eligible Property {/* #eligible-property */}

- MACRS property with a recovery period of **20 years or less**, such as equipment, vehicles, furniture, and land improvements
- **Qualified improvement property**
- Off-the-shelf computer software
- **Used** property, if the taxpayer did not use it before and did not buy it from a related party

Buildings themselves (27.5-year and 39-year property) are not eligible. OBBBA added a separate, elective 100% allowance for **qualified production property**: the part of a new nonresidential building used as an integral part of manufacturing, production, or refining, if construction begins after January 19, 2025 and before 2029 and the building is placed in service before 2031. Offices and other non-production space in the building do not qualify, and the deduction is recaptured if the use changes within 10 years. Qualified production property is also treated as §1245 property, so on a sale the deduction is recaptured as ordinary income, not just the excess over straight-line.

Bonus depreciation has **no dollar limit** and **no taxable income limit**, so it can create or increase a net operating loss.

<Logos of="amazon" />

With no limit, bonus depreciation matters most to the companies that buy the most. Amazon paid \$12.3 billion of income taxes worldwide, after refunds, in 2024 and \$8.3 billion in 2025, the year the 100% rate came back, and its [2025 annual report](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm) says that the new law "significantly decreased our cash taxes in 2025." The law changed other rules too, so bonus depreciation is not the whole of the difference.

<MultipleChoice id="MCQ-REG-00323">

In 2026, Grizzly Inc. placed the following in service, all acquired after January 19, 2025:

| Asset | Cost |
|---|---:|
| Used forklift, bought from an unrelated dealer | \$80,000 |
| New roof on its office building | 150,000 |
| Qualified improvement property in the office building | 60,000 |
| New parking lot | 40,000 |
| New warehouse building | 900,000 |

Grizzly had never used the forklift before buying it, and it does not elect out of bonus depreciation. What amount of bonus depreciation may Grizzly claim for 2026?

- \$100,000
  > This leaves out the forklift. Used property qualifies if the taxpayer did not use it before and did not buy it from a related party.
- \$120,000
  > This leaves out the qualified improvement property. Interior improvements to a nonresidential building are QIP, 15-year property eligible for bonus depreciation.
- [o] \$180,000
  > The forklift (\$80,000), the QIP (\$60,000), and the parking lot (\$40,000), a 15-year land improvement, all have recovery periods of 20 years or less.
- \$330,000
  > This adds the roof. A roof is part of the 39-year building and is not QIP, which covers only interior improvements. It can be expensed under Section 179 instead.

Bonus depreciation covers MACRS property with a recovery period of 20 years or less, qualified improvement property, and used property the taxpayer did not use before and did not buy from a related party. The forklift, the QIP, and the parking lot qualify: \$80,000 + \$60,000 + \$40,000 = \$180,000. The warehouse is 39-year property, and the new roof is a structural component of the office building, also 39-year property. A roof is one of the building improvements Section 179 allows, so Grizzly could still expense it that way.

</MultipleChoice>

---

## Section 179 Expensing {/* #section-179-expensing */}

### The Election {/* #the-election */}

**Section 179** lets a taxpayer elect to **expense** the cost of eligible property in the year it is placed in service instead of depreciating it. Unlike bonus depreciation, it is chosen asset by asset, and it is subject to two limits.

Eligible property includes:

- Tangible personal property bought for use in the active conduct of a trade or business (more than 50% business use)
- Off-the-shelf computer software
- **Qualified improvement property**
- Certain improvements to nonresidential buildings: roofs, HVAC systems, fire protection and alarm systems, and security systems

Because Section 179 covers these building improvements, which bonus depreciation does not (except for QIP), it remains useful even with 100% bonus depreciation.

```drawing
# What a store can deduct at once, and under which rule
text: Four parts of a store. The parking lot, 15-year property, qualifies for bonus depreciation only. A new roof on the existing building qualifies for Section 179 only. Interior improvements qualify for both. The building itself qualifies for neither.
slide: reg/7.2/covers/2
cards h=220
- ![parking-lot] Parking lot ;; Bonus only
- ![new-roof] New roof ;; Section 179 only
- ![inside-walls] Interior walls ;; Both
- ![shop] Building ;; Neither
```

<MultipleChoice id="MCQ-REG-00324">

In 2026, Polar Co. places in service the following, all new and bought for use in its business:

| Asset | Cost |
|---|---:|
| Office furniture | \$80,000 |
| Rooftop HVAC unit for its existing office building | 90,000 |
| Paved parking lot for customers | 50,000 |
| New warehouse building | 1,500,000 |

Polar's taxable income from its business is well above \$1,000,000. What is the largest amount Polar may expense under Section 179 for 2026?

- \$80,000
  > This expenses only the furniture. Section 179 also covers certain improvements to nonresidential buildings, including HVAC systems, even though they are part of the building.
- \$130,000
  > This applies the bonus depreciation rules: it includes the parking lot and leaves out the rooftop unit, which is not an interior improvement and so is not qualified improvement property. Section 179 is the reverse: it covers the HVAC unit but not a land improvement such as a parking lot.
- [o] \$170,000
  > The furniture is tangible personal property used in the business, and an HVAC unit is one of the building improvements Section 179 allows.
- \$220,000
  > This includes the parking lot. A parking lot is a land improvement, real property rather than tangible personal property, and it is not one of the building improvements Section 179 lists.

Section 179 property includes tangible personal property used more than 50% in an active business, off-the-shelf software, qualified improvement property, and roofs, HVAC, fire protection and alarm, and security systems for nonresidential buildings. The furniture (\$80,000) and the rooftop HVAC unit (\$90,000) qualify, for \$170,000, well within the dollar limit and Polar's business income. The warehouse is 39-year real property, and the parking lot is a land improvement; neither is on the list, although the parking lot can take bonus depreciation instead.

</MultipleChoice>

### The Limits {/* #the-limits */}

1. **Dollar limit with phase-out.** The deduction is capped at a maximum amount, and the cap is reduced **dollar for dollar** by the cost of Section 179 property placed in service during the year above an investment threshold. OBBBA set the cap at **\$2,500,000** and the threshold at **\$4,000,000** for 2025; both are indexed after 2025 (\$2,560,000 and \$4,090,000 for 2026; \$2,640,000 and \$4,230,000 for 2027).
2. **Business income limit.** The deduction cannot exceed the taxpayer's taxable income from all active trades or businesses, figured after bonus depreciation and regular MACRS but before the Section 179 deduction itself. Any amount disallowed by this limit carries forward indefinitely.

> **Example:** In 2025, Grizzly Partners places \$4,050,000 of equipment in service. The cost exceeds the \$4,000,000 threshold by \$50,000, so the maximum Section 179 deduction is \$2,500,000 - \$50,000 = **\$2,450,000**. If the partnership's business income is only \$1,000,000, the deduction is limited to \$1,000,000, and \$1,450,000 carries forward.

```drawing
# The cap falls as purchases pass $4 million
text: A line of the 2025 dollar limit, by the cost of Section 179 property placed in service. It is $2.5 million for costs up to $4 million, then falls dollar for dollar to zero at $6.5 million. Grizzly Partners, at $4.05 million, has a limit of $2.45 million.
slide: reg/7.2/dollar/2
chart h=520 x=0..7.5 y=0..3:1 $ xt="0 $0, 2 $2, 4 $4, 6.5 $6.5 million" right=60
- line green 0,2.5 4,2.5
- line green 4,2.5 6.5,0
- line gray 6.5,0 7.5,0
- dot dark 4.05,2.45 at=4.35,2.55 ;; Grizzly Partners: $2.45 million
small The dollar limit for 2025, in millions, by the cost of the property placed in service
[phone]
chart h=520 x=2..7 y=0..3:1 $ xt="2 $2, 4 $4, 6.5 $6.5 million" right=60
- line green 2,2.5 4,2.5
- line green 4,2.5 6.5,0
- line gray 6.5,0 7,0
- dot dark 4.05,2.45 at=4.4,2.55 ;; $2.45 million
small Grizzly Partners' 2025 limit, in millions, by the cost of property placed in service
```

A taxpayer may revoke a Section 179 election for any property on an amended return, but a revocation cannot later be undone.

<MultipleChoice id="MCQ-REG-00325">

In 2027, Polar Co., a calendar-year C corporation, buys and places in service \$4,300,000 of new equipment, all of it Section 179 property, and elects to expense the largest amount Section 179 allows. For 2027, the Section 179 dollar limit is \$2,640,000, reduced dollar for dollar by the cost of Section 179 property placed in service above \$4,230,000. Polar's taxable income from the active conduct of its business, computed before the Section 179 deduction, is \$2,000,000, and it has no Section 179 carryover from earlier years. What is Polar's Section 179 deduction for 2027?

- [o] \$2,000,000
  > The dollar limit is \$2,640,000 - (\$4,300,000 - \$4,230,000) = \$2,570,000, and the business income limit then holds the deduction to Polar's \$2,000,000 of business income.
- \$2,570,000
  > This applies the phase-out correctly but stops there. The deduction also cannot exceed taxable income from the active conduct of a trade or business, which is \$2,000,000.
- \$2,640,000
  > This is the full dollar limit. Polar placed \$70,000 of property in service above the \$4,230,000 threshold, which reduces the limit dollar for dollar, and the business income limit is lower still.
- \$4,300,000
  > This expenses the entire cost, as bonus depreciation could. Section 179 has its own dollar limit and business income limit; cost it does not expense is left for bonus depreciation or MACRS.

Section 179 applies two limits in turn. The dollar limit comes first: \$4,300,000 of property exceeds the \$4,230,000 threshold by \$70,000, so the limit is \$2,640,000 - \$70,000 = \$2,570,000. Then the business income limit: the deduction cannot exceed the \$2,000,000 of taxable income from Polar's active business. Polar deducts \$2,000,000, and the other \$570,000 it elected carries forward indefinitely. Unlike bonus depreciation, Section 179 can never create a loss.

</MultipleChoice>

#### Wages and the Business Income Limit {/* #wages-and-the-business-income-limit */}

For an individual, the business income limit is broader than its name suggests. It counts the taxable income from every trade or business the individual actively conducts, figured before the Section 179 deduction itself, and it also counts **wages and salary** the individual earns as an employee, because working as an employee is treated as actively conducting a trade or business. Investment income, such as dividends and interest on savings, does not count. Married taxpayers filing a joint return combine their business income and wages.

> **Example:** Jordan runs a landscaping business as a sole proprietor and also works part-time as an employee of Polar Co. In 2026, his business earns \$30,000 before any Section 179 deduction, he earns \$45,000 of wages, and he receives \$5,000 of dividends. He places \$100,000 of equipment in service and elects to expense all of it under Section 179. His business income limit is \$30,000 + \$45,000 = \$75,000, so he deducts **\$75,000** and carries \$25,000 forward. The dividends do not count.

<MultipleChoice id="MCQ-REG-00326">

Ray, who is single, works as an employee of Grizzly Inc. and earns \$35,000 of wages. He also runs a small engine repair business as a sole proprietor and manages it himself; in 2026 the business earns \$40,000 before any Section 179 deduction. Ray also receives \$8,000 of interest on a savings account. In 2026, he places in service \$120,000 of new equipment for the repair business, elects to expense all of it under Section 179, and elects out of bonus depreciation. The Section 179 dollar limit is far above \$120,000. What is Ray's 2026 Section 179 deduction?

- \$40,000
  > This counts only the repair business. Wages earned as an employee also count as taxable income from the active conduct of a trade or business.
- [o] \$75,000
  > The business income limit is the \$40,000 from the repair business plus the \$35,000 of wages. The interest on savings is investment income and does not count.
- \$83,000
  > This adds the \$8,000 of interest on a savings account. Investment income is not income from the active conduct of a trade or business.
- \$120,000
  > This is the amount Ray elected. Section 179 also cannot exceed his business income, \$75,000, and the excess carries forward.

The Section 179 deduction cannot exceed the taxpayer's taxable income from the active conduct of trades or businesses, figured before the deduction. For an individual, that includes net income from businesses the individual actively conducts and wages earned as an employee, but not investment income. Ray's limit is \$40,000 + \$35,000 = \$75,000, so he deducts \$75,000 for 2026 and carries the other \$45,000 forward indefinitely.

</MultipleChoice>

### Combining Section 179, Bonus, and MACRS {/* #combining-section-179-bonus-and-macrs */}

When a taxpayer uses more than one provision on the same asset, they apply in this order:

1. **Section 179** first, on the amount elected
2. **Bonus depreciation** on the remaining basis
3. **Regular MACRS** on whatever basis is left

> **Example:** In June 2026, Salmon Entertainment places in service \$200,000 of 5-year studio equipment it bought that year (its only purchase of the year, so the half-year convention applies), and it elects to expense \$50,000 under Section 179.
>
> - **With 100% bonus depreciation**, bonus covers the remaining \$150,000. The first-year deduction is \$50,000 + \$150,000 = **\$200,000**, the entire cost.
> - **If Salmon elects out of bonus depreciation** for 5-year property, the remaining \$150,000 is depreciated under MACRS at the first-year rate of 20%, or \$30,000. The first-year deduction is \$50,000 + \$30,000 = **\$80,000**.

```drawing
# MACRS works on what Section 179 leaves
text: A bar of the $200,000 cost when Salmon elects out of bonus depreciation. Section 179 takes $50,000. MACRS takes 20% of the $150,000 left, or $30,000. The other $120,000 is deducted in later years.
slide: reg/7.2/order/2
stack max=200000 The studio equipment: $200,000
- green 50000 $50,000 ;; Section 179
- gray 30000 $30,000 ;; MACRS
- (hatch) 120000 $120,000 ;; MACRS in later years
```

<MultipleChoice id="MCQ-REG-00327">

In May 2026, Kodiak Corp. buys and places in service new machinery costing \$300,000. The machinery is 7-year property and is the only property Kodiak places in service during the year. Kodiak elects to expense \$100,000 of the cost under Section 179 and elects out of bonus depreciation for all 7-year property placed in service in 2026. Kodiak's business income is far above \$100,000. The first-year MACRS rate for 7-year property under the half-year convention is 14.29%. What is Kodiak's total 2026 deduction for the machinery?

- \$28,580
  > This is only the MACRS on the \$200,000 left after Section 179. The \$100,000 expensed under Section 179 is also part of the first-year deduction.
- \$42,870
  > This applies 14.29% to the full \$300,000 and ignores the Section 179 election. The \$100,000 expensed comes first and reduces the basis left for MACRS.
- \$100,000
  > This stops after Section 179. The remaining \$200,000 of basis is still depreciated under MACRS in the first year.
- [o] \$128,580
  > Section 179 expenses \$100,000, bonus depreciation is zero because Kodiak elected out, and MACRS on the remaining \$200,000 is \$200,000 × 14.29% = \$28,580.

The provisions apply in order: Section 179 first (\$100,000), then bonus depreciation on the remaining basis (none, because Kodiak elected out for the class), then regular MACRS on whatever basis is left (\$200,000 × 14.29% = \$28,580). The first-year deduction is \$100,000 + \$28,580 = \$128,580. Had Kodiak not elected out, 100% bonus depreciation would have deducted the remaining \$200,000, for a total of \$300,000.

</MultipleChoice>

---

## Listed Property and Vehicles {/* #listed-property-and-vehicles */}

**Listed property** is property that lends itself to personal use, mainly **passenger automobiles** and other vehicles. Two rules apply:

1. If business use is **50% or less**, the taxpayer must use **ADS straight-line** depreciation and may not claim Section 179 or bonus depreciation. If business use later drops to 50% or less, excess depreciation claimed in earlier years is recaptured as income. Whatever the business use, only the business-use percentage of the cost is depreciated.
2. **Passenger automobiles** are subject to annual dollar caps on depreciation (often called the luxury auto limits), including a higher first-year cap when bonus depreciation is claimed. The caps are indexed each year, so an exam question will give them.

A sport utility vehicle with a gross vehicle weight rating of more than **6,000 pounds** is not a passenger automobile, so the annual caps do not apply. Its Section 179 deduction, however, is limited to a separate indexed amount (\$32,000 for 2026, \$33,100 for 2027).

The separate limit has a history. The annual caps leave out heavy vehicles because Congress had working trucks in mind, such as those used in farming and construction, but big sport utility vehicles can weigh as much. In 2003, a new law raised the Section 179 limit from \$25,000 to \$100,000, so a business could deduct the whole cost of most of them at once. Critics called it the ["SUV tax loophole"](https://www.everycrsreport.com/files/20050321_RL32173_8dbfd41bdc36d1eb83051569f956b01aa31667a4.html). In October 2004, Congress put a limit of \$25,000 on heavy sport utility vehicles.

> **Example:** Honey Security buys a \$55,000 sedan used 100% for business. Assume the first-year cap for a passenger automobile with bonus depreciation is \$20,000. Honey Security's first-year depreciation is limited to **\$20,000**, even though the full cost would otherwise qualify for bonus depreciation. The unrecovered cost is deducted in later years, subject to the caps for those years.

<MultipleChoice id="MCQ-REG-00328">

In May 2026, Marcus, a sole proprietor, buys a sport utility vehicle with a gross vehicle weight rating of 7,000 pounds for \$60,000. He uses it 40% for business and 60% for personal purposes. It is the only property he places in service in 2026. For 5-year property under the half-year convention, the first-year rate is 10% under ADS and 20% under regular MACRS. What is Marcus's 2026 depreciation deduction for the vehicle?

- [o] \$2,400
  > Business use of 50% or less requires ADS straight-line on the business portion: \$60,000 × 40% = \$24,000, and \$24,000 × 10% = \$2,400.
- \$4,800
  > This applies the regular MACRS rate: \$24,000 × 20%. Listed property used 50% or less for business must use ADS straight-line.
- \$6,000
  > This applies the ADS rate to the full cost: \$60,000 × 10%. Only the 40% business-use portion is depreciable.
- \$24,000
  > This claims 100% bonus depreciation on the \$24,000 business portion. Listed property used 50% or less for business does not qualify for bonus depreciation or Section 179.

The SUV weighs more than 6,000 pounds, so the passenger automobile caps do not apply, but it is still listed property because it is used for transportation. With business use of only 40%, Marcus must use ADS straight-line depreciation and may not claim Section 179 or bonus depreciation. He depreciates only the business portion, \$60,000 × 40% = \$24,000, at the first-year ADS rate of 10%, for a deduction of \$2,400. If business use had been more than 50%, regular MACRS, bonus depreciation, and Section 179 would all have been available.

</MultipleChoice>

### Partial Business Use and Recapture {/* #partial-business-use-and-recapture */}

Two more rules apply when listed property is used partly for personal purposes.

First, the passenger automobile caps are set for a car used 100% for business, so each year's cap is **multiplied by the business-use percentage**. The deduction is the smaller of the depreciation figured on the business portion of the cost and the reduced cap.

> **Example:** Taylor, a sole proprietor, buys a \$50,000 car in 2026 and uses it 60% for business. Assume the first-year cap with bonus depreciation is \$20,000. Bonus depreciation on the business portion would be \$50,000 × 60% = \$30,000, but the cap drops to \$20,000 × 60% = \$12,000, so Taylor deducts **\$12,000**.

Second, when business use falls to **50% or less** in a later year, the taxpayer must **recapture excess depreciation**: all the depreciation claimed on the property in earlier years, including bonus depreciation and Section 179, minus the ADS straight-line depreciation that would have been allowed for those years. The excess is ordinary income in the first year business use is 50% or less, and the property is depreciated under ADS from then on.

> **Example:** In 2025, Taylor bought a \$40,000 SUV with a gross vehicle weight rating over 6,000 pounds and used it 75% for business. She claimed 100% bonus depreciation on the business portion, \$30,000. In 2026, her business use falls to 45%.
>
> - **What ADS would have allowed for 2025:** \$30,000 × 10% = \$3,000 (straight-line over 5 years, half a year)
> - **Recapture:** \$30,000 - \$3,000 = **\$27,000** of ordinary income for 2026

```drawing
# When use falls, the excess comes back
text: A line of Taylor's business use by year, against a line at 50%. It is 75% in 2025, when she deducts $30,000. It falls to 45% in 2026, so $27,000 goes back into her income, and she uses ADS from then on.
slide: reg/7.3/years
chart h=440 x=0..4 y=0..100:50 % left=120 xt="0.7 2025, 2.4 2026"
- hline gray 50
- line dark 0.7,75 2.4,45
- dot green 0.7,75 at=0.85,82 ;; 75%: she deducts $30,000
- dot dark 2.4,45 at=2.5,30 ;; 45%: $27,000 of income, // and ADS from now on
[phone]
chart h=440 x=0..4 y=0..100:50 % left=120 xt="0.6 2025, 2.6 2026"
- hline gray 50
- line dark 0.6,75 2.6,45
- dot green 0.6,75 at=0.8,82 ;; 75%: $30,000 deducted
- dot dark 2.6,45 at=0.9,30 ;; 45%: $27,000 of income
```

<MultipleChoice id="MCQ-REG-00329">

In March 2026, Dana, a sole proprietor, buys a new car, a passenger automobile, for \$60,000 and uses it 70% for business. It is the only property she places in service in 2026, and she neither elects out of bonus depreciation nor claims Section 179. For a passenger automobile placed in service in 2026, the first-year depreciation cap is \$20,300 if bonus depreciation is claimed and \$12,300 if it is not. What is Dana's 2026 depreciation deduction for the car?

- \$8,610
  > This uses the cap for a car without bonus depreciation, \$12,300 × 70%. Dana did not elect out, so the higher cap with bonus depreciation applies.
- [o] \$14,210
  > Bonus depreciation on the business portion would be \$42,000, but the cap is reduced for personal use to \$20,300 × 70% = \$14,210, the smaller amount.
- \$20,300
  > This is the full cap. The cap assumes 100% business use, so it is multiplied by Dana's 70% business use.
- \$42,000
  > This is 100% bonus depreciation on the business portion, \$60,000 × 70%, without the cap. A passenger automobile's first-year depreciation cannot exceed the cap.

Dana uses the car more than 50% for business, so bonus depreciation is available on the business portion of the cost, \$60,000 × 70% = \$42,000. A passenger automobile's depreciation is also limited by the annual cap, and the cap is multiplied by the business-use percentage: \$20,300 × 70% = \$14,210. Dana deducts the smaller amount, \$14,210, and recovers the rest of the business portion in later years, subject to the caps for those years.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00330">

In May 2025, Priya, a sole proprietor, bought a new sport utility vehicle with a gross vehicle weight rating of 6,500 pounds for \$50,000. She used it 80% for business in 2025 and claimed 100% bonus depreciation of \$40,000 on the business portion. In 2026, her business use of the SUV falls to 30%. For 5-year property under the half-year convention, the first-year rate is 10% under ADS and 20% under regular MACRS. What amount of excess depreciation must Priya include in her 2026 income?

- \$32,000
  > This subtracts regular MACRS depreciation, \$40,000 × 20% = \$8,000. Excess depreciation is measured against ADS straight-line, the method listed property must use when business use is 50% or less.
- \$35,000
  > This computes the ADS depreciation on the full \$50,000 cost. Only the 80% business portion could have been depreciated in 2025, so ADS would have allowed \$40,000 × 10% = \$4,000.
- [o] \$36,000
  > Priya claimed \$40,000 for 2025, and ADS would have allowed \$40,000 × 10% = \$4,000, so the excess is \$36,000.
- \$40,000
  > This recaptures all of the bonus depreciation. The recapture is only the excess over the ADS depreciation that would have been allowed for 2025.

When business use of listed property falls to 50% or less, the taxpayer includes in income the excess of the depreciation claimed in earlier years, including bonus depreciation and Section 179, over the ADS straight-line depreciation that would have been allowed for those years. Priya claimed \$40,000 on the 80% business portion in 2025. ADS on that portion would have been \$40,000 × 10% = \$4,000, so she includes \$36,000 in ordinary income for 2026 and depreciates the SUV under ADS from then on.

</MultipleChoice>

---

## Amortization of Intangibles {/* #amortization-of-intangibles */}

### Section 197 Intangibles {/* #section-197-intangibles */}

Most intangibles acquired in the purchase of a business are **Section 197 intangibles**, amortized **straight-line over 15 years** (180 months) beginning in the month of acquisition. They include:

- Goodwill and going-concern value
- Customer lists, supplier relationships, and workforce in place
- Covenants not to compete entered into in connection with buying a business
- Franchises, trademarks, and trade names
- Patents, copyrights, and custom software acquired as part of a business (off-the-shelf software is not a Section 197 intangible)
- Licenses and permits granted by a government

**Self-created** intangibles, such as a patent the taxpayer develops, generally are not Section 197 intangibles. If the taxpayer sells or abandons one Section 197 intangible at a loss while keeping others acquired in the same transaction, the loss is not deductible; it is added to the basis of the intangibles kept.

> **Example:** Cub Records buys a competitor's business for \$1,500,000, and \$300,000 of the price is allocated to a customer list. Cub Records amortizes the customer list over 15 years, or \$300,000 ÷ 15 = **\$20,000** for each full year.

Organizational costs, start-up costs, and loan costs have their own amortization rules, covered in [Determination of Basis](./determination-of-basis.md#organizational-and-start-up-costs).

<MultipleChoice id="MCQ-REG-00331">

On April 10, 2026, Cub Records, a calendar-year business, buys the assets of a competing record label. Of the price, \$360,000 is allocated to customer lists, \$180,000 to a 3-year covenant not to compete signed by the seller, and \$90,000 to goodwill. What is Cub Records' 2026 amortization deduction for these intangibles?

- \$21,000
  > This takes half a year of amortization, \$630,000 ÷ 15 × 1/2, as the half-year convention would for equipment. Section 197 amortization runs by the month, starting with the month of acquisition.
- \$27,000
  > This leaves out the goodwill: \$540,000 ÷ 180 × 9. Goodwill is not amortized for financial reporting, but for tax it is a Section 197 intangible amortized over 15 years.
- \$28,000
  > This starts amortization in May, the first full month: \$3,500 × 8. It begins with the month of acquisition, so April counts.
- [o] \$31,500
  > All three intangibles total \$630,000 and are amortized over 180 months: \$3,500 a month for the 9 months from April through December.

Customer lists, a covenant not to compete entered into in connection with buying a business, and goodwill are all Section 197 intangibles. Each is amortized straight-line over 15 years (180 months) beginning with the month of acquisition, including the covenant, even though its term is only 3 years. The total of \$630,000 gives \$630,000 ÷ 180 = \$3,500 a month, and April through December is 9 months: \$31,500.

</MultipleChoice>

### Research and Experimental Expenditures {/* #research-and-experimental-expenditures */}

Starting with tax years beginning after 2024, **domestic** research and experimental expenditures, including software development costs, can again be **deducted currently** under new §174A. A taxpayer may instead elect to capitalize them and amortize them over at least 60 months. **Foreign** research costs must still be amortized over **15 years**, starting at the **midpoint** of the tax year in which they are paid or incurred, so the first year gets half a year's amortization. A taxpayer that capitalized domestic research costs in 2022 through 2024, as the law then required (over 5 years, also from the midpoint of the year), may deduct the unamortized balance in its first tax year beginning after 2024 or spread it over two years. A business that claims the research credit must coordinate it with the deduction.

> **Example:** In 2026, Grizzly Inc. incurs \$450,000 of research costs at its U.S. laboratory and \$150,000 for research performed in Canada. It deducts the \$450,000 of domestic costs in 2026. The foreign costs are amortized at \$150,000 ÷ 15 = \$10,000 a year, and the first year gets half of that, \$5,000, for a 2026 deduction of **\$455,000**.

<MultipleChoice id="MCQ-REG-00332">

In 2026, Bear Co., a calendar-year C corporation, pays \$600,000 of wages to employees who perform research in its U.S. laboratory and \$300,000 to a contractor that performs research for Bear in Germany. Both amounts are research or experimental expenditures. Bear does not elect to capitalize its domestic research costs and claims no research credit. What is Bear's 2026 deduction for these costs?

- \$70,000
  > This applies the 2022 through 2024 rule, amortizing domestic costs over 5 years from the midpoint (\$60,000), plus the foreign amortization. Domestic costs incurred after 2024 are deductible currently.
- [o] \$610,000
  > The \$600,000 of domestic costs is deducted currently, and the foreign costs are amortized over 15 years from the midpoint of 2026: \$300,000 ÷ 15 × 1/2 = \$10,000.
- \$620,000
  > This takes a full year of amortization on the foreign costs. Their 15-year period starts at the midpoint of the year they are incurred, so 2026 gets half a year.
- \$900,000
  > This deducts the foreign research costs currently too. Only domestic research costs can be deducted currently; foreign costs must be amortized over 15 years.

Under §174A, domestic research or experimental expenditures paid or incurred in tax years beginning after 2024 are deductible currently unless the taxpayer elects to capitalize them. Foreign research costs remain under §174 and must be amortized over 15 years, beginning at the midpoint of the tax year in which they are paid or incurred. Bear deducts \$600,000 for its U.S. research and \$300,000 ÷ 15 × 1/2 = \$10,000 of amortization for the research done in Germany, a total of \$610,000.

</MultipleChoice>

---

## Reviewing a Depreciation Schedule {/* #reviewing-a-depreciation-schedule */}

The blueprint asks candidates to review a depreciation and amortization schedule against its source data and to resolve the discrepancies that tax software flags. A reviewer ties each addition to its invoice and placed-in-service date, checks every class, convention, and election against the rules in this chapter, and agrees the schedule to Form 4562 and the return. [How to Review a Depreciation Schedule](./how-to-review-a-depreciation-schedule.md) walks through that review, and [Review Exercise: Depreciation Schedule](./reviewing-a-depreciation-schedule.md) works a full exercise with planted errors, software messages, and a worked solution.

---

## Summary {/* #summary */}

| Topic | Key Rule |
|---|---|
| MACRS methods | 200% declining balance for 3- to 10-year property; 150% for 15- and 20-year; straight-line for real property |
| Half-year convention | Default for all property except 27.5- and 39-year real property |
| Mid-quarter convention | Required when more than 40% of the year's basis in property other than 27.5- and 39-year real property is placed in service in the fourth quarter |
| Mid-month convention | Real property |
| Bonus depreciation | 100% for property acquired after January 19, 2025; no dollar or income limit; election out by class |
| Section 179 | Elective; dollar cap with phase-out (\$2,500,000 and \$4,000,000 for 2025, then indexed); limited to business income |
| Order | Section 179, then bonus, then MACRS |
| Listed property | 50% or less business use requires ADS straight-line; passenger auto caps apply |
| Section 197 | 15-year straight-line amortization |
| Domestic research costs | Deductible currently under §174A (or elect 60-month amortization); foreign research over 15 years |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00333">

In June 2026, Bear Co. places in service \$84,000 of new equipment that has no class life and is not assigned to any other MACRS class. It is the only property Bear places in service in 2026. Bear elects out of bonus depreciation for the equipment's class and makes no Section 179 election. Computing depreciation directly rather than from the IRS percentage tables, what is Bear's 2026 depreciation deduction for the equipment?

- \$6,000
  > This uses straight-line, \$84,000 ÷ 7 × 1/2. Straight-line is the method for 27.5- and 39-year real property; 7-year property uses 200% declining balance.
- \$9,000
  > This uses the 150% declining balance rate, 1.5 ÷ 7, which is for 15- and 20-year property. Seven-year property uses 200% declining balance.
- [o] \$12,000
  > Property with no class life is 7-year property, depreciated at 2 ÷ 7 under 200% declining balance, with half a year in 2026: \$84,000 × 2/7 × 1/2.
- \$16,800
  > This treats the equipment as 5-year property, at 40% for half a year. Property with no assigned class is 7-year property.

Property that has no class life and is not otherwise classified is 7-year property. MACRS depreciates 7-year property using 200% declining balance, an annual rate of 2 ÷ 7, and because the equipment is the only property placed in service in 2026 and went into service in June, the half-year convention applies. The 2026 deduction is \$84,000 × 2/7 × 1/2 = \$12,000, which is what the IRS table's first-year rate of 14.29% gives, apart from rounding.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00334">

Taylor, a sole proprietor, places four assets in service in 2026. Which of them must she depreciate under the Alternative Depreciation System?

- [o] Equipment used mainly at her branch office in Canada
  > ADS is required for tangible property used predominantly outside the United States.
- A car she uses 70% for business
  > Listed property must use ADS only when its business use is 50% or less. At 70%, the car uses regular MACRS, subject to the passenger automobile caps.
- Office furniture on which she claims bonus depreciation
  > Claiming bonus depreciation does not call for ADS. Furniture used in the United States is depreciated under the General Depreciation System.
- A store building financed with a bank mortgage
  > ADS is required for property financed with tax-exempt bonds, not for property bought with an ordinary loan. The store is 39-year property under the General Depreciation System.

ADS is required for listed property used 50% or less for business, property used mainly outside the United States, property financed with tax-exempt bonds, and the buildings and qualified improvement property of a real property business that elects out of the business interest limit; any taxpayer may also elect it. Of Taylor's assets, only the equipment used mainly in Canada falls in a required category. The other three are depreciated under the General Depreciation System.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00335">

In 2026, Panda Industries places in service \$200,000 of new 5-year equipment in May and a new office building in November. The building's basis, not counting the land, is \$1,560,000. These are Panda's only depreciable acquisitions for the year. Panda elects out of bonus depreciation for 5-year property and makes no Section 179 election. The first-year MACRS rate for 5-year property is 20% under the half-year convention and 25% under the mid-quarter convention for property placed in service in the second quarter. Computing the building's depreciation directly, what is Panda's total 2026 depreciation for the equipment and the building?

- [o] \$45,000
  > The 40% test leaves out 27.5- and 39-year real property, so the half-year convention applies to the equipment, \$200,000 × 20% = \$40,000. The building gets 1.5 months: \$1,560,000 ÷ 39 × 1.5/12 = \$5,000.
- \$46,667
  > This gives the building all of November and December. Under the mid-month convention, a building placed in service in November gets only half of November.
- \$55,000
  > This applies the mid-quarter convention to the equipment because the building went into service in the fourth quarter. The 40% test leaves out 27.5- and 39-year real property, so the building does not count.
- \$60,000
  > This applies the half-year convention to the building, \$40,000 × 6/12. Real property uses the mid-month convention.

The mid-quarter convention applies only if more than 40% of the year's depreciable basis in property other than 27.5- and 39-year real property is placed in service in the fourth quarter; the building is 39-year property and does not enter the test. All of the property that does enter it, the equipment, went into service in May, so the half-year convention applies: \$200,000 × 20% = \$40,000. The building is 39-year property under the mid-month convention: a full year's depreciation is \$1,560,000 ÷ 39 = \$40,000, and half of November plus December, 1.5 months, gives \$5,000. The total is \$45,000.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00336">

In April 2026, Grizzly Inc. buys and places in service new computers costing \$40,000 (5-year property) and new office furniture costing \$70,000 (7-year property). These are its only acquisitions for the year. Grizzly elects out of bonus depreciation for 7-year property only and makes no Section 179 election. First-year MACRS rates under the half-year convention are 20% for 5-year property and 14.29% for 7-year property. What is Grizzly's total 2026 deduction for these assets?

- \$18,003
  > This applies the election out to the computers too: \$8,000 + \$10,003. An election out covers only the class for which it is made.
- \$40,000
  > This stops after bonus depreciation on the computers. The furniture, for which Grizzly elected out, is still depreciated under regular MACRS.
- [o] \$50,003
  > The computers get 100% bonus depreciation, \$40,000, and the furniture gets regular MACRS, \$70,000 × 14.29% = \$10,003.
- \$110,000
  > This gives bonus depreciation to both assets. Grizzly elected out for 7-year property, so the furniture gets regular MACRS instead.

Bonus depreciation applies automatically, and a taxpayer that does not want it elects out class by class. Grizzly's computers, 5-year property acquired after January 19, 2025, get 100% bonus depreciation, \$40,000. Because Grizzly elected out for 7-year property, the furniture gets no bonus depreciation and is depreciated under regular MACRS: \$70,000 × 14.29% = \$10,003. The total is \$50,003.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00337">

In April 2026, Polar Co. buys a new sport utility vehicle with a gross vehicle weight rating of 6,800 pounds for \$75,000. Polar's employees use it only for business, and it is the only property Polar places in service in 2026. Polar elects to expense the largest amount Section 179 allows for the SUV and elects out of bonus depreciation for 5-year property. For 2026, Section 179 expense for such an SUV is limited to \$32,000, and Polar's business income is well above that. The first-year MACRS rate for 5-year property under the half-year convention is 20%. What is Polar's total 2026 deduction for the SUV?

- \$15,000
  > This applies the 20% MACRS rate to the full cost and leaves out Section 179. The \$32,000 expensed comes first, and MACRS applies to the \$43,000 left.
- \$32,000
  > This stops after Section 179. The remaining \$43,000 of basis is depreciated under MACRS in the first year.
- [o] \$40,600
  > Section 179 is limited to \$32,000 for the SUV, and MACRS on the remaining \$43,000 is \$43,000 × 20% = \$8,600.
- \$75,000
  > This expenses the whole cost under Section 179. An SUV over 6,000 pounds is limited to \$32,000 of Section 179 expense, and Polar elected out of the bonus depreciation that could have covered the rest.

The SUV weighs more than 6,000 pounds, so it is not a passenger automobile and the annual depreciation caps do not apply, but its Section 179 deduction is limited to \$32,000. The provisions apply in order: Section 179 first (\$32,000), then bonus depreciation (none, because Polar elected out for 5-year property), then MACRS on the \$43,000 left, \$8,600. The total is \$40,600. Had Polar not elected out, 100% bonus depreciation would have covered the remaining \$43,000.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00338">

In January 2024, Cub Records bought the assets of a competing label, allocating \$180,000 of the price to a customer list and \$540,000 to goodwill. In 2026, the customer list loses all its value, and Cub abandons it. After amortization through the date of abandonment, the list's adjusted basis is \$150,000. Cub still owns the goodwill. How should Cub treat the list's \$150,000 adjusted basis?

- [o] Add it to the basis of the goodwill
  > When one Section 197 intangible is disposed of while others from the same acquisition are kept, the loss is not deductible and is added to the basis of the intangibles kept.
- Deduct it as a capital loss in 2026
  > No loss of any character is allowed on one Section 197 intangible while Cub keeps others acquired in the same purchase.
- Deduct it as an ordinary loss in 2026
  > No loss is allowed on disposing of one Section 197 intangible while others acquired in the same transaction are kept.
- Never recover it through any deduction
  > The basis is not lost. It is added to the goodwill's basis and recovered through the goodwill's amortization or a later disposition.

Section 197 intangibles acquired together are treated as a package. If one is sold, abandoned, or becomes worthless while others from the same transaction are kept, the loss is not recognized; it is added to the basis of the intangibles kept. Cub adds the list's \$150,000 adjusted basis to the goodwill, which keeps amortizing over the rest of its 15-year period. Had Cub disposed of all the intangibles from the purchase, it could have deducted the remaining basis.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00339">

In 2024, Bear Co., a calendar-year C corporation, paid \$400,000 of domestic research and experimental expenditures and, as the law then required, began amortizing them over 5 years from the midpoint of 2024. For 2025, its first tax year beginning after 2024, Bear elected to deduct the unamortized balance of these costs ratably over two years. In 2026, Bear also pays \$250,000 of new domestic research costs, which it deducts currently. What is Bear's 2026 deduction for the research costs paid in 2024?

- \$0
  > This assumes Bear deducted the whole balance in 2025. That was the other choice; Bear elected to spread the balance over 2025 and 2026.
- \$80,000
  > This continues the 5-year amortization, \$400,000 ÷ 5. Bear elected to accelerate the unamortized balance instead.
- \$160,000
  > This takes a full year of amortization for 2024, leaving \$320,000. Amortization started at the midpoint of 2024, so only \$40,000 was deducted that year.
- [o] \$180,000
  > The unamortized balance at the start of 2025 was \$400,000 - \$40,000 = \$360,000, deducted ratably over 2025 and 2026: \$180,000 a year.

Domestic research costs paid in 2022 through 2024 had to be capitalized and amortized over 5 years from the midpoint of the year they were paid, so Bear deducted \$400,000 ÷ 5 × 1/2 = \$40,000 for 2024. For its first tax year beginning after 2024, a taxpayer may deduct the unamortized balance all at once or spread it over that year and the next. Bear's balance was \$360,000, so it deducts \$180,000 in 2025 and \$180,000 in 2026. The \$250,000 of new 2026 research costs is deducted separately under §174A.

</MultipleChoice>
