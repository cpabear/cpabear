---
uid: reg-cost-recovery-depreciation-and-amortization
description: "MACRS, conventions, bonus depreciation, Section 179, listed property, and amortization. Free REG chapter with practice questions."
---

# Cost Recovery, Depreciation, and Amortization

## Introduction {/* #introduction */}

<Picture name="factory-machine" />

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

<RealExample logos="amazon" title="Useful lives in the books, not in the tax law">

The class comes from the law, not from how long the taxpayer expects an asset to last. Financial statements work the other way. On January 1, 2024, Amazon decided that its servers would last six years rather than five, which cut its depreciation for 2024 by \$3.2 billion. A year later, it went back to five years for some of them, because technology was moving faster, and that added \$1.4 billion to its depreciation for 2025. Those are the numbers in its financial statements, from its [2024](https://www.sec.gov/Archives/edgar/data/1018724/000101872425000004/amzn-20241231.htm) and [2025](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm) annual reports. For tax, a computer is 5-year property whatever its owner expects.

</RealExample>

<MultipleChoice id="MCQ-REG-00314">

Panda Industries buys a strip shopping center to lease to retail tenants. The price is allocated \$400,000 to the land, \$1,500,000 to the store building, and \$200,000 to the paved parking lot, curbs, and sidewalks. Panda also buys \$30,000 of office furniture. What recovery periods apply to the store building and to the parking lot, curbs, and sidewalks, respectively?

- 27.5 years; 15 years
  > This treats the building as residential rental property because Panda rents it out. Stores leased to businesses are nonresidential real property; 27.5 years is for buildings rented as homes.
- 39 years; 39 years
  > This treats the parking lot, curbs, and sidewalks as part of the building. Land improvements are a separate class with a 15-year recovery period.
- 39 years; not depreciable
  > This treats the paving as part of the land. Land is never depreciable, but improvements to it, such as parking lots and sidewalks, are 15-year property.
- [o] 39 years; 15 years
  > A store building is nonresidential real property, 39-year property, and parking lots, curbs, and sidewalks are land improvements, 15-year property.

MACRS assigns each asset a recovery period by its class. A building leased to businesses, such as a store, is nonresidential real property with a 39-year recovery period; only residential rental property uses 27.5 years. Land improvements such as parking lots, curbs, sidewalks, and fences are 15-year property. The \$400,000 allocated to the land is never depreciable, and the office furniture is 7-year property.

```drawing
id: FIG-REG-00900
# One price, and each part on its own clock
text: A bar. The shopping center: $2,100,000: $400,000 (land: never), $1,500,000 (store building: 39 years) and $200,000 (parking lot: 15 years).
stack max=2100000 The shopping center: $2,100,000
- gray 400000 $400,000 ;; Land: never
- dark 1500000 $1,500,000 ;; Store building: 39 years
- green 200000 $200,000 ;; Parking lot: 15 years
```

</MultipleChoice>

#### Residential or Nonresidential: The 80% Test {/* #residential-or-nonresidential-the-80-test */}

<Picture name="shop-flats" />

Many buildings mix homes and businesses, such as a building with shops on the ground floor and apartments above. MACRS does not split such a building between two classes. It puts the whole building in one class, based on where the rent comes from.

A building is **residential rental property**, depreciated over 27.5 years, only if **80% or more** of its gross rental income for the year is rent from **dwelling units**: houses or apartments that provide living accommodations. Otherwise the entire building is nonresidential real property, depreciated over 39 years. The test looks at rent, not floor space. If the owner lives in part of the building, the fair rental value of that part counts as rent from a dwelling unit. A unit in a hotel, motel, or similar establishment is not a dwelling unit if more than half of its units are rented on a transient basis, so a motel is 39-year property even though people sleep there.

> **Example:** Grizzly Inc. owns a building with three floors of apartments above a ground-floor restaurant. For 2026, the apartments bring in \$170,000 of rent and the restaurant \$30,000. Rent from dwelling units is \$170,000 ÷ \$200,000 = 85% of the total, so the entire building, restaurant space included, is 27.5-year residential rental property. Had the restaurant paid \$50,000, the apartments' share would have been \$170,000 ÷ \$220,000, about 77%, and the whole building would be 39-year property.

```drawing
id: FIG-REG-00109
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

Kodiak Corp. owns four buildings that it rents out. The rent described for each is its gross rental income for 2026. Which of the following buildings is 27.5-year residential rental property?

- A motel whose rooms are mostly rented to travelers for a night or two
  > A unit in a motel is not a dwelling unit when more than half of the motel's units are rented on a transient basis. None of its rent comes from dwelling units, so the motel is 39-year nonresidential real property.
- A building whose stores earn 25% of the rent and its apartments the rest
  > The apartments earn only 75% of the rent. Residential rental property needs at least 80% from dwelling units, so the whole building, apartments included, is 39-year property.
- A building whose apartments fill 90% of the space but earn 70% of the rent
  > This applies the test to floor space. The test uses gross rental income, and 70% is below 80%, so the building is 39-year property.
- [o] A building whose apartments earn 85% of the rent and a shop the rest
  > Rent from dwelling units is at least 80% of the building's gross rental income, so the entire building, including the shop's space, is residential rental property.

A building is residential rental property, with a 27.5-year recovery period, only if 80% or more of its gross rental income for the year comes from dwelling units. The building is classified as a whole, not split into residential and nonresidential parts. Floor space does not matter, and units in a motel or hotel that rents more than half of its units on a transient basis are not dwelling units. Only the building whose apartments earn 85% of the rent passes the test; the other three are 39-year nonresidential real property.

```drawing
id: FIG-REG-00901
# Count the apartments' share of the rent, not of the space
text: Bars to compare. Apartments and a shop: 85% of the rent (27.5 years) and 80%. Apartments and stores: 75% of the rent (39 years) and 80%. Apartments: 90% of the space: 70% of the rent (39 years) and 80%.
stack max=100 Apartments and a shop
- green 85 85% of the rent ;; 27.5 years
- (hatch) 15
- (mark) 80 80%
stack max=100 Apartments and stores
- gray 75 75% of the rent ;; 39 years
- (hatch) 25
- (mark) 80 80%
stack max=100 Apartments: 90% of the space
- gray 70 70% of the rent ;; 39 years
- (hatch) 30
- (mark) 80 80%
```

</MultipleChoice>

#### Improvements Inside a Store or an Office {/* #improvements-inside-a-store-or-an-office */}

Most work on a building is depreciated like the building. A new roof on a store is 39-year property, and so is a new wing. Work on the inside is treated better. **Qualified improvement property (QIP)** is an improvement that the taxpayer makes to the interior of a nonresidential building after the building was first placed in service, such as new walls, floors, lighting, or plumbing in a store. It is 15-year property and eligible for bonus depreciation, although its method is straight-line, like the building's. Three kinds of work never count, even when they are inside: enlarging the building, elevators and escalators, and the building's internal structural framework. Improvements to apartments do not count either, because the building is residential.

The building itself uses the mid-month convention, described below. QIP does not, and neither do land improvements such as a parking lot. They follow the half-year or the mid-quarter convention with the year's equipment, and their cost counts in the 40% test.

> **Example:** Panda Industries owns an office building that has been in use for years. In June 2026 it spends \$90,000 on new interior walls and lighting and \$75,000 on an elevator. The walls and lighting are QIP, and the elevator is 39-year property. If Panda elects out of bonus depreciation for 15-year property and the half-year convention applies, its 2026 depreciation on the QIP is \$90,000 ÷ 15 × 1/2 = **\$3,000**.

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

<Picture name="big-copier" />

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

```drawing
id: FIG-REG-00902
# The 2026 rate works on what 2025 left
text: Bars to compare. 2025: half a year at 2/7 of $245,000: $35,000 and $210,000 (left). 2026: a full year at 2/7 of $210,000: $60,000 and $150,000 (left).
stack max=245000 2025: half a year at 2/7 of $245,000
- gray 35000 $35,000
- (hatch) 210000 $210,000 ;; Left
stack max=245000 2026: a full year at 2/7 of $210,000
- green 60000 $60,000
- (hatch) 150000 $150,000 ;; Left
```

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

```drawing
id: FIG-REG-00903
# Table rates always apply to the same $100,000
text: A table. 2025, Rate: 20.00%; Applies to: $100,000; Deduction: $20,000. 2026, Rate: 32.00%; Applies to: 100,000; Deduction: 32,000. 2027, Rate: 19.20%; Applies to: 100,000; Deduction: $19,200. $150,000 - $50,000 of Section 179 = $100,000.
table Year | Rate | Applies to | Deduction
- 2025 | 20.00% | $100,000 | $20,000
- 2026 | 32.00% | 100,000 | 32,000
- 2027 | 19.20% | 100,000 | __$19,200__
small $150,000 - $50,000 of Section 179 = $100,000
[phone]
table Year | Rate | Deduction
- 2025 | 20.00% | $20,000
- 2026 | 32.00% | 32,000
- 2027 | 19.20% | __$19,200__
small All three apply to $150,000 - $50,000 = $100,000.
```

</MultipleChoice>

### The Alternative Depreciation System {/* #the-alternative-depreciation-system */}

<Picture name="hourglass" />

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

```drawing
id: FIG-REG-00904
# E&P takes the slow road
text: Bars to compare. On the tax return: $100,000 (bonus depreciation). In E&P: $5,000 (half a year of ADS).
stack max=100000 On the tax return
- gray 100000 $100,000 ;; Bonus depreciation
stack max=100000 In E&P
- green 5000 $5,000 ;; Half a year of ADS
- (hatch) 95000
```

</MultipleChoice>

#### When ADS Is Required, and When It Is Chosen {/* #when-ads-is-required-and-when-it-is-chosen */}

The difference decides what happens to the faster deductions. Property that **must** use ADS gets **no bonus depreciation**, and Section 179 is not allowed either for property used mainly outside the United States. A taxpayer that only **chooses** ADS for a class of property still gets bonus depreciation on it, so a taxpayer that wants the slower deductions has to elect out of bonus depreciation as well.

The election to use ADS covers every asset in the class that is placed in service that year, except that for buildings it is made one building at a time. It cannot be undone. Besides the property listed above, ADS is required for equipment leased to a government or another tax-exempt organization, unless the lease is short, and for property with a recovery period of 10 years or more held by a farming business that elects out of the business interest limit.

ADS changes the method and the recovery period, not the convention. An ADS asset follows the half-year, mid-quarter, or mid-month convention described below, like any other asset, and personal property under ADS counts in the 40% test for the mid-quarter convention.

<MultipleChoice id="MCQ-REG-01417">

In 2026, Polar Co. buys the following new property and places it in service. It does not elect out of bonus depreciation for any class of property. On which of the following may Polar claim bonus depreciation?

- Equipment that it leases to a city for ten years
  > Equipment leased to a government must be depreciated under ADS unless the lease is short, and property that must use ADS gets no bonus depreciation.
- Equipment financed with tax-exempt bonds
  > ADS is required for property financed with tax-exempt bonds, so the equipment gets no bonus depreciation.
- Equipment used mainly at its plant in Mexico
  > ADS is required for property used mainly outside the United States, so the equipment gets no bonus depreciation, and Section 179 is not allowed for it either.
- [o] Office furniture for which it elects ADS
  > Only property that must use ADS loses bonus depreciation. Polar chose ADS for the furniture, so bonus depreciation still applies.

Whether ADS is required or chosen decides what happens to bonus depreciation. Property that must use ADS gets none: here, the equipment used mainly in Mexico, the equipment financed with tax-exempt bonds, and the equipment on a long lease to a city. A taxpayer that only elects ADS for a class still gets bonus depreciation on that class, so Polar may claim it on the furniture. If Polar wants slower deductions for the furniture, it has to elect out of bonus depreciation as well.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01418">

During 2026, Kodiak Corp., a calendar-year company, placed in service two computers and a delivery van, all 5-year property, and office furniture, which is 7-year property. On its 2026 return, it elects the Alternative Depreciation System for its 5-year property. To which property does the election apply, and for how long?

- The computers and the van, until Kodiak revokes it
  > The property is right, but the election cannot be revoked. The computers and the van stay on ADS until they are written off or disposed of.
- [o] The computers and the van, permanently
  > The election covers every asset in the class that was placed in service that year, and it cannot be undone.
- The computers, the van, and the furniture, permanently
  > The election is made class by class. The furniture is 7-year property, so an election for 5-year property does not reach it.
- All 5-year property bought from 2026 on, permanently
  > The election covers one year's property. For 5-year property placed in service in 2027 or later, Kodiak decides again each year.

A taxpayer may elect ADS for any class of property. The election covers all of the property in that class placed in service during the year, so Kodiak cannot pick only some of its 5-year assets, and it cannot be revoked. It does not reach other classes, such as the furniture, or the property of later years. Buildings are the exception to the class rule: for them, the election is made one building at a time.

</MultipleChoice>

#### One Asset Under Both Systems {/* #one-asset-under-both-systems */}

<Picture name="canada-shop" />

Ursa Pies Inc. sells pies from its own shops. In 2026 it buys two identical sets of ovens for \$90,000 each and puts one in a shop in Ohio and the other in a shop in Canada. Equipment used in retail trade is 5-year property, with an ADS period of 9 years. The half-year convention applies, and Ursa elects out of bonus depreciation for its 5-year property.

- **Ohio:** regular MACRS. The first year is \$90,000 × 20% = \$18,000.
- **Canada:** ADS, because the ovens are used mainly outside the United States. A full year is \$90,000 ÷ 9 = \$10,000, and the first year is half of that, **\$5,000**.

| Year | Ohio, Regular MACRS | Canada, ADS |
|---|---:|---:|
| 2026 | \$18,000 | \$5,000 |
| 2027 | 28,800 | 10,000 |
| 2028 | 17,280 | 10,000 |
| 2029 | 10,368 | 10,000 |
| 2030 | 10,368 | 10,000 |
| 2031 | 5,184 | 10,000 |
| 2032 to 2034 | 0 | 30,000 |
| 2035 | 0 | 5,000 |
| **Total** | **\$90,000** | **\$90,000** |

```drawing
id: FIG-REG-00110
# Both reach $90,000, four years apart
text: A line for each set of ovens, showing its total depreciation by the end of each year. The Ohio ovens reach $18,000 in 2026, $64,080 in 2028, and the full $90,000 in 2031. The Canadian ovens reach $5,000 in 2026, $25,000 in 2028, $55,000 in 2031, and the full $90,000 in 2035.
slide: reg/7.3/ads/2
chart h=460 x=2025..2035 y=0..90000:30000 $ xt="2026 2026, 2028 2028, 2031 2031, 2035 2035"
- line gray 2025,0 2026,18000 2027,46800 2028,64080 2029,74448 2030,84816 2031,90000 2035,90000 at=2026.2,76000 to=2028 ;; Ohio
- line green 2025,0 2026,5000 2027,15000 2028,25000 2029,35000 2030,45000 2031,55000 2032,65000 2033,75000 2034,85000 2035,90000 at=2032.4,38000 to=2031 ;; Canada
small Total depreciation by the end of each year
[phone]
chart h=460 x=2025..2035 y=0..90000:30000 $ xt="2026 2026, 2031 2031, 2035 2035"
- line gray 2025,0 2026,18000 2027,46800 2028,64080 2029,74448 2030,84816 2031,90000 2035,90000 at=2025.4,79000 to=2029 ;; Ohio
- line green 2025,0 2026,5000 2027,15000 2028,25000 2029,35000 2030,45000 2031,55000 2032,65000 2033,75000 2034,85000 2035,90000 at=2031.6,28000 to=2030 ;; Canada
small Total depreciation by the end of each year
```

Both sets are written off in full. ADS takes ten tax years to do it, and regular MACRS six. If Ursa had not elected out, it could have deducted all \$90,000 of the Ohio ovens in 2026 as bonus depreciation, and still only \$5,000 of the Canadian ones. On Form 4562, the Ohio ovens go on line 19b, with the other 5-year property, and the Canadian ones on line 20a, in the section for ADS.

<MultipleChoice id="MCQ-REG-01419">

In May 2026, Kodiak Corp. buys two identical machines for \$120,000 each, its only property placed in service that year. One goes to its plant in Texas and the other to its plant in Canada. The machines are 5-year property, with an ADS recovery period of 6 years and a first-year rate of 20% under regular MACRS. Kodiak makes no elections, and the half-year convention applies. What is its total 2026 depreciation deduction for the machines?

- [o] \$130,000
  > The Texas machine gets 100% bonus depreciation, \$120,000. The Canadian one must use ADS, with half a year in 2026: \$120,000 ÷ 6 × 1/2 = \$10,000.
- \$140,000
  > This takes a full year of ADS depreciation on the Canadian machine, \$20,000. ADS follows the half-year convention too, so 2026 gets half of that.
- \$144,000
  > This gives the Canadian machine regular MACRS, \$120,000 × 20% = \$24,000. Property used mainly outside the United States must use ADS.
- \$240,000
  > This claims bonus depreciation on both machines. Property that must use ADS gets no bonus depreciation, so only the Texas machine qualifies.

Bonus depreciation is automatic for eligible property, and Kodiak has not elected out, so it deducts all \$120,000 of the Texas machine. The machine in Canada is used mainly outside the United States, so ADS is required and bonus depreciation is not allowed. ADS is straight-line over the 6-year period: \$120,000 ÷ 6 = \$20,000 a year, and the half-year convention allows \$10,000 for 2026. The total is \$120,000 + \$10,000 = \$130,000.

```drawing
id: FIG-REG-00905
# The same machine, on two sides of the border
text: Bars to compare. In Texas: $120,000 (bonus depreciation). In Canada: $10,000 (half a year of ADS).
stack max=120000 In Texas
- green 120000 $120,000 ;; Bonus depreciation
stack max=120000 In Canada
- green 10000 $10,000 ;; Half a year of ADS
- (hatch) 110000
```

</MultipleChoice>

---

## Conventions {/* #conventions */}

A **convention** sets how much depreciation is allowed in the year an asset is placed in service and the year it is disposed of.

### Half-Year Convention {/* #half-year-convention */}

The default for every asset except 27.5- and 39-year real property, which uses the mid-month convention below. It covers machinery, furniture, and vehicles, and also 15-year land improvements such as a parking lot. Each such asset placed in service or disposed of during the year is treated as if it happened at the **midpoint of the year**, so the first year gets half a year of depreciation.

### Mid-Quarter Convention {/* #mid-quarter-convention */}

<Picture name="last-minute" />

The mid-quarter convention replaces the half-year convention for **all** property placed in service during the year, other than 27.5- and 39-year real property, if **more than 40%** of the year's depreciable basis in that property was placed in service in the **last quarter**. Each asset is then treated as placed in service at the midpoint of its quarter, so an asset placed in service in the first quarter gets 10.5 months of depreciation, and one placed in service in the fourth quarter gets only 1.5 months. Cost expensed under Section 179 comes off before the 40% test, but cost deducted as bonus depreciation stays in it.

```drawing
id: FIG-REG-00111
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

In 2026, Polar Co., a calendar-year corporation, placed in service \$100,000 of 5-year equipment in February and \$120,000 in November, its only depreciable property for the year. Polar elects to expense \$60,000 of the November equipment under Section 179 and elects out of bonus depreciation. Its business income is well above \$60,000. First-year MACRS rates for 5-year property are:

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

```drawing
id: FIG-REG-00906
# The election pulls November under 40%
text: Bars to compare. Before: $120,000 (november: 54.5%), $100,000 (February) and 40%. After: $60,000 (november: 37.5%), $100,000 (February), $60,000 (Section 179) and 40%.
stack max=220000 Before
- green 120000 $120,000 ;; November: 54.5%
- gray 100000 $100,000 ;; February
- (mark) 88000 40%
stack max=220000 After
- green 60000 $60,000 ;; November: 37.5%
- gray 100000 $100,000 ;; February
- (hatch) 60000 $60,000 ;; Section 179
- (mark) 64000 40%
```

</MultipleChoice>

#### The Date That Counts {/* #the-date-that-counts */}

An asset enters the 40% test in the quarter in which it is **placed in service**, not the one in which it was ordered, paid for, or delivered. Property is placed in service when it is **ready and available** for the job it was bought to do.

<Picture name="cabin-table" />

On December 30, 2003, an insurance salesman took ownership of a \$22 million jet in Portland, Oregon, and flew in it the same day to Seattle, to Chicago, and back. A few days later the plane went to a plant in Illinois for a conference table and larger screens, which took until the end of January 2004. He deducted almost \$11.2 million of bonus depreciation, then 50% of the cost, for 2003. The IRS agreed to the deduction, but for 2004. In 2013 the Tax Court agreed with the IRS, because he had testified that his business needed the table and the screens ([*Brown v. Commissioner*](https://dawson.ustaxcourt.gov/case-detail/1097-07)). The case was about bonus depreciation, but the same date decides an asset's quarter for the 40% test.

Property can also be ready without being in use yet. Stine, a chain of building supply stores, had finished two new stores by December 31, 2008. It was allowed to put in shelves and goods, but not yet to let customers in. In 2015 a federal judge in Louisiana held that the stores were in service in 2008, because "whether a building is open for business is of no moment" ([Stine, LLC v. United States](https://cases.justia.com/federal/district-courts/louisiana/lawdce/2:2013cv03224/134839/43/0.pdf)). That is one trial court's decision, and the IRS has said that it [will not follow it](https://www.irs.gov/irb/2017-15_IRB) elsewhere. A store building stays out of the 40% test, so the case helps only with the question of when property is ready.

<MultipleChoice id="MCQ-REG-01420">

Polar Co., a calendar-year company, pays for a new machine on June 15, 2026, and the machine is delivered on September 28. Polar installs and tests it, and it is ready for use on November 10. Because orders are slow, Polar does not use it in production until January 8, 2027. On which date is the machine placed in service?

- June 15, 2026
  > This is the date of payment. Paying for property does not place it in service.
- September 28, 2026
  > This is the date of delivery. The machine still had to be installed and tested, so it was not yet ready for its job.
- [o] November 10, 2026
  > Property is placed in service when it is ready and available for the job it was bought to do, and that was on November 10.
- January 8, 2027
  > This waits for the first actual use. A machine that is ready and available is in service even if it stands idle for a while.

Property is placed in service when it is ready and available for its intended use, not when it is ordered, paid for, or delivered, and not when it is first used. Polar's machine met that test on November 10, 2026, once it had been installed and tested. Its depreciation therefore starts in 2026, and its cost counts as fourth-quarter property when Polar tests whether more than 40% of the year's property was placed in service in the last quarter.

```drawing
id: FIG-REG-00907
# Ready for use is the date that counts
text: A timeline. June 15: Paid for. September 28: Delivered. November 10: Installed, tested, ready. January 8: First used.
timeline 5.5..12.5
- 5.5 w=330 June 15 ;; Paid for
- 8.9 w=330 September 28 ;; Delivered
- 10.3 ^ w=400 __November 10__ ;; Installed, tested, ready
- 12.25 w=330 January 8 ;; First used
```

</MultipleChoice>

#### A Year of Purchases, Tested {/* #a-year-of-purchases-tested */}

Ursa Pies Inc., a calendar-year company, makes six purchases in 2026. All but the building are 5-year property.

| Month | Purchase | Cost | In the 40% Test? |
|---|---|---:|---|
| February | Ovens for its first shop | \$60,000 | Yes |
| April | Food truck, sold in September | 80,000 | No: bought and sold in the same year |
| May | Delivery truck | 40,000 | Yes |
| July | Building for its second shop | 900,000 | No: 39-year property |
| August | Freezers | 20,000 | Yes |
| November | Kitchen equipment for the second shop | 120,000 | Yes |

<Picture name="food-truck" />

The property in the test cost \$240,000, and \$120,000 ÷ \$240,000 = **50%** of it was placed in service in the last quarter. That is more than 40%, so the mid-quarter convention applies to all four purchases. Counting the food truck by mistake would give \$120,000 ÷ \$320,000 = 37.5% and the wrong convention. Land, software, and purchased goodwill stay out of the test too, because MACRS does not cover them.

```drawing
id: FIG-REG-00112
# Counting the food truck changes the answer
text: Two bars of the property placed in service in 2026, each with a mark at 40%. Of the four purchases that count, $240,000, November holds $120,000, or 50%, which passes the mark. If the $80,000 food truck is counted by mistake, November holds $120,000 of $320,000, or 37.5%, which falls short of it.
slide: reg/7.3/test/5
stack max=320000 The four that count: 50%
- green 120000 $120,000 ;; November
- gray 120000 $120,000 ;; The rest of the year
- (mark) 96000 40%
stack max=320000 With the food truck: 37.5%
- green 120000 $120,000 ;; November
- gray 200000 $200,000 ;; The rest of the year
- (mark) 128000 40%
[phone]
stack max=320000 50%
- green 120000 $120,000 ;; November
- gray 120000 $120,000 ;; The other three
- (mark) 96000 40%
stack max=320000 37.5%
- green 120000 $120,000 ;; November
- gray 200000 $200,000 ;; The other three, and the food truck
- (mark) 128000 40%
```

Ursa elects out of bonus depreciation for 5-year property and makes no Section 179 election. Each purchase then gets the first-year rate for its own quarter, which is the annual rate of 40% for the months from the middle of that quarter to the end of the year:

| Quarter | Months | First-Year Rate | Basis | Deduction |
|---|---:|---:|---:|---:|
| First | 10.5 | 35% | \$60,000 | \$21,000 |
| Second | 7.5 | 25% | 40,000 | 10,000 |
| Third | 4.5 | 15% | 20,000 | 3,000 |
| Fourth | 1.5 | 5% | 120,000 | 6,000 |
| **Total** | | | **\$240,000** | **\$40,000** |

The half-year convention would have given \$240,000 × 20% = \$48,000. On Form 4562, the \$40,000 goes on line 19b, with "MQ" as the convention.

- **The last quarter is the last three months of the tax year.** For a company whose year ends on June 30, that is April through June.
- **The mid-quarter convention is not always smaller.** An asset from the first quarter gets 35% instead of 20%. With \$55,000 of 5-year property placed in service in February and \$45,000 in November, 45% falls in the last quarter, and the deduction is \$55,000 × 35% + \$45,000 × 5% = \$21,500, more than the \$20,000 under the half-year convention.

<MultipleChoice id="MCQ-REG-01421">

Grizzly Inc., a calendar-year company, places the following property in service in 2026:

| Month | Property | Cost |
|---|---|---:|
| February | Machinery | \$70,000 |
| April | Forklift, sold in September 2026 | 50,000 |
| June | Office building, not counting the land | 750,000 |
| August | Computers | 40,000 |
| December | Office furniture | 90,000 |

Grizzly makes no Section 179 election. In the 40% test for the mid-quarter convention, what share of the property was placed in service in the last quarter?

- 9.0%
  > This divides by all \$1,000,000 of purchases. The office building is 39-year property and the forklift was bought and sold in the same year, so neither is in the test.
- 36.0%
  > This leaves out the building but keeps the forklift: \$90,000 ÷ \$250,000. Property bought and sold in the same year does not count.
- [o] 45.0%
  > The test counts the machinery, the computers, and the furniture, \$200,000 in all: \$90,000 ÷ \$200,000.
- 81.8%
  > This compares the last quarter with the other quarters, \$90,000 ÷ \$110,000. The share is of the whole year's property, the last quarter's included.

The 40% test compares the basis placed in service in the last quarter with the basis placed in service during the whole year. It leaves out 27.5- and 39-year real property, which removes the office building, and property bought and sold in the same year, which removes the forklift. That leaves \$70,000 + \$40,000 + \$90,000 = \$200,000, and \$90,000 ÷ \$200,000 = 45%. This is more than 40%, so the mid-quarter convention applies to the machinery, the computers, and the furniture.

```drawing
id: FIG-REG-00908
# Two purchases never enter the 40% test
text: A bar. The test: $90,000 (december: 45%), $40,000 (august), $70,000 (february) and 40%. Left out: the office building, and the forklift sold in the same year.
stack max=200000 The test
- green 90000 $90,000 ;; December: 45%
- gray 40000 $40,000 ;; August
- gray 70000 $70,000 ;; February
- (mark) 80000 40%
small Left out: the office building, and the forklift sold in the same year.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01422">

Polar Co.'s tax year ends on June 30. In the tax year ended June 30, 2027, it places in service \$110,000 of 5-year equipment in August 2026 and \$90,000 in May 2027, its only property. It elects out of bonus depreciation and makes no Section 179 election. First-year rates for 5-year property are:

| Convention | First-Year Rate |
|---|---:|
| Half-year | 20% |
| Mid-quarter, first quarter | 35% |
| Mid-quarter, second quarter | 25% |
| Mid-quarter, third quarter | 15% |
| Mid-quarter, fourth quarter | 5% |

What is Polar's depreciation deduction for that tax year?

- \$10,000
  > This applies the fourth-quarter rate to all \$200,000. Under the mid-quarter convention, each asset gets the rate for its own quarter, and August is in the first quarter.
- \$26,500
  > This applies the mid-quarter convention to the May equipment alone and leaves the August equipment at 20%. When the convention applies, it covers all of the year's property.
- \$40,000
  > This uses the half-year convention, as if the last quarter were October through December. Polar's last quarter is April through June, and it holds 45% of the property.
- [o] \$43,000
  > May falls in the last quarter of Polar's tax year, with 45% of the property. The deduction is \$110,000 × 35% + \$90,000 × 5%.

The last quarter is the last three months of the tax year, not of the calendar year. For a year that ends on June 30, that is April through June, so \$90,000 ÷ \$200,000 = 45% of the property was placed in service in the last quarter, and the mid-quarter convention applies to all of it. August is in the first quarter: \$110,000 × 35% = \$38,500. May is in the fourth: \$90,000 × 5% = \$4,500. The total is \$43,000, which is more than the \$40,000 that the half-year convention would give, because so much of the property came in the first quarter.

```drawing
id: FIG-REG-00909
# The last quarter is the tax year's own
text: A timeline. August: $110,000 at 35%. May: $90,000 at 5%. $38,500 + $4,500 = $43,000.
timeline 0..12 pad=0
- year gray 0..3 First quarter
- year gray 3..6 Second
- year gray 6..9 Third
- year green 9..12 Last quarter
- 1.5 w=400 August ;; $110,000 at 35%
- 10.5 w=400 May ;; $90,000 at 5%
small $38,500 + $4,500 = $43,000
```

</MultipleChoice>

#### Choosing Where Section 179 Goes {/* #choosing-where-section-179-goes */}

A taxpayer chooses which assets to expense under Section 179, and how much of the cost of each. Because that cost comes off before the 40% test, the choice can decide the convention for the whole year. Suppose that Ursa decides to expense \$40,000:

```drawing
id: FIG-REG-00113
# The same $40,000, in two places
text: Two bars of the $200,000 left for the year after $40,000 of Section 179, each with a mark at 40%. When the election goes on the February ovens, November still holds $120,000, or 60%. When it goes on the November equipment, November holds $80,000, exactly 40%.
slide: reg/7.3/choice/2
stack max=240000 On the February ovens
- green 120000 $120,000 ;; November: __=yellow 60%__
- gray 80000 $80,000 ;; The rest of the year
- (mark) 80000 40%
stack max=240000 On the November equipment
- green 80000 $80,000 ;; November: __40%__
- gray 120000 $120,000 ;; The rest of the year
- (mark) 80000 40%
[phone]
stack max=240000 Ovens
- green 120000 $120,000 ;; November: __=yellow 60%__
- gray 80000 $80,000 ;; The rest
- (mark) 80000 40%
stack max=240000 Kitchen
- green 80000 $80,000 ;; November: __40%__
- gray 120000 $120,000 ;; The rest
- (mark) 80000 40%
```

| | On the November Equipment | On the February Ovens |
|---|---:|---:|
| Basis left in the last quarter | \$80,000 | \$120,000 |
| Basis left for the year | \$200,000 | \$200,000 |
| Share in the last quarter | 40% | 60% |
| Convention | Half-year | Mid-quarter |
| MACRS for 2026 | \$40,000 | \$26,000 |
| Section 179 | 40,000 | 40,000 |
| **Total for 2026** | **\$80,000** | **\$66,000** |

<Picture name="second-kitchen" />

On the November equipment, the same \$40,000 election is worth \$14,000 more in the first year. The share there is exactly 40%, and the test asks for **more than** 40%, so the half-year convention applies: \$200,000 × 20% = \$40,000. An election of \$39,000 would not be enough, since \$81,000 ÷ \$201,000 is 40.3%. On the February ovens, the mid-quarter convention stays: \$20,000 × 35% + \$40,000 × 25% + \$20,000 × 15% + \$120,000 × 5% = \$26,000. The \$14,000 is a matter of timing, because each plan deducts the full \$240,000 in the end.

<MultipleChoice id="MCQ-REG-01423">

Bear Co., a calendar-year company, places in service \$120,000 of equipment in March 2026 and \$130,000 in December, its only property for the year. It elects out of bonus depreciation, and its business income is far above the cost of the equipment. What is the smallest amount of the December equipment's cost that Bear must expense under Section 179 for the half-year convention to apply?

- \$30,000
  > This brings December down to 40% of the original \$250,000. The amount expensed comes out of the year's total too, so \$100,000 ÷ \$220,000 is still 45.5%.
- [o] \$50,000
  > December is left with \$80,000 of the year's \$200,000. That is exactly 40%, and the mid-quarter convention needs more than 40%.
- \$80,000
  > This is the December cost that may stay in the test, not the amount to expense. Expensing \$80,000 would work, but \$50,000 is enough.
- \$130,000
  > This expenses all of the December equipment. The half-year convention does not require the last quarter to be empty, only to hold no more than 40%.

Cost expensed under Section 179 comes off before the 40% test, from the last quarter and from the year's total alike. With \$50,000 of the December equipment expensed, the last quarter has \$130,000 - \$50,000 = \$80,000, and the year has \$250,000 - \$50,000 = \$200,000. The share is exactly 40%. The mid-quarter convention applies only when the share is more than 40%, so the half-year convention applies. Any smaller amount leaves the share above 40%.

```drawing
id: FIG-REG-00910
# Each dollar expensed brings December's share down
text: A line of December's share of the year's property, by the cost expensed under Section 179. It is 52% with nothing expensed, exactly 40% at $50,000, where the half-year convention applies, and zero at $130,000.
chart h=440 x=0..130 y=0..60:20 % xt="0 $0, 50 $50 thousand, 130 $130 thousand" left=110 right=110
- hline gray 40
- line green 0,52 10,50 20,47.8 30,45.5 40,42.9 50,40 60,36.8 70,33.3 80,29.4 90,25 100,20 110,14.3 120,7.7 130,0
- dot dark 50,40 at=56,49 ;; Exactly 40%: half-year
small December's share, by the cost expensed under Section 179
[phone]
chart h=440 x=0..130 y=0..60:20 % xt="0 $0, 50 $50, 130 $130 thousand" left=110 right=60
- hline gray 40
- line green 0,52 10,50 20,47.8 30,45.5 40,42.9 50,40 60,36.8 70,33.3 80,29.4 90,25 100,20 110,14.3 120,7.7 130,0
- dot dark 50,40 at=56,49 ;; Exactly 40%
small December's share, by the cost expensed under Section 179
```

</MultipleChoice>

#### Later Years, and a Sale {/* #later-years-and-a-sale */}

An asset keeps its convention until it is disposed of, whatever convention applies to the purchases of later years. With no Section 179 election, Ursa's four purchases have \$240,000 - \$40,000 = \$200,000 of basis left after 2026, so the 2027 deduction is \$200,000 × 40% = **\$80,000**. The half-year convention would have given \$240,000 × 32% = \$76,800, so \$3,200 of the \$8,000 that the mid-quarter convention held back comes in the second year, and the rest later. The IRS tables give the same \$80,000, with a second-year rate for each quarter: 26%, 30%, 34%, and 38%.

<Picture name="delivery-truck" />

In the year of a sale, a mid-quarter asset is treated as sold in the **middle of the quarter** in which it is sold. The third-year table rate for property placed in service in the second quarter is 18%, so a full year of depreciation on the delivery truck for 2028 is \$40,000 × 18% = \$7,200. If Ursa sells the truck during 2028, it deducts only part of that:

| Quarter of Sale | Months | 2028 Deduction |
|---|---:|---:|
| First | 1.5 | \$900 |
| Second | 4.5 | 2,700 |
| Third | 7.5 | 4,500 |
| Fourth | 10.5 | 6,300 |

Say that the truck is sold in November 2028. The deduction is \$7,200 × 10.5/12 = \$6,300, which leaves an adjusted basis of \$40,000 - \$10,000 - \$12,000 - \$6,300 = **\$11,700** for figuring the gain or loss. Under the half-year convention, a sale in any month of the year would get half of that year's depreciation.

<MultipleChoice id="MCQ-REG-01424">

In November 2026, Grizzly Inc., a calendar-year company, placed in service \$200,000 of 5-year equipment, its only property that year. It elected out of bonus depreciation and made no Section 179 election. Its only purchase in 2027 is \$50,000 of 5-year equipment in March. Computing depreciation directly rather than from the IRS percentage tables, what is Grizzly's 2027 depreciation deduction for the 2026 equipment?

- \$38,000
  > This takes only half a year for 2027: \$190,000 × 40% × 1/2. A convention shortens the year an asset is placed in service and the year it is disposed of, not the years between.
- \$64,000
  > This assumes that the half-year convention applied in 2026, so that \$40,000 was deducted then. All of the property was placed in service in the last quarter, so the mid-quarter convention applied.
- [o] \$76,000
  > The first year gave 1.5 months, \$200,000 × 40% × 1.5/12 = \$10,000. In 2027, the 40% rate applies to the \$190,000 left.
- \$80,000
  > This applies 40% to the full \$200,000. When depreciation is computed directly, the declining balance rate applies to the basis not yet recovered.

All of Grizzly's 2026 property was placed in service in the last quarter, so the mid-quarter convention applied, and the equipment got 1.5 months of depreciation: \$200,000 × 40% × 1.5/12 = \$10,000. The basis left is \$190,000, and the second year gets the full 40% rate: \$76,000. An asset keeps its convention for its whole life, so the 2027 purchase in March, which falls under the half-year convention, changes nothing for the 2026 equipment.

```drawing
id: FIG-REG-00911
# A short first year leaves more for the second
text: Bars to compare. 2026: $200,000, for 1.5 months: $10,000. 2027: $190,000, for a full year: $76,000 (40%).
stack max=200000 2026: $200,000, for 1.5 months
- gray 10000 $10,000
- (hatch) 190000
stack max=200000 2027: $190,000, for a full year
- green 76000 $76,000 ;; 40%
- (hatch) 114000
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01425">

In May 2026, Kodiak Corp., a calendar-year company, placed in service \$60,000 of 5-year equipment. The mid-quarter convention applied to its 2026 property, and it took no bonus depreciation or Section 179 deduction. In August 2028, Kodiak sells the equipment for \$25,000. The third-year table rate for 5-year property placed in service in the second quarter is 18%. What is Kodiak's 2028 depreciation deduction for the equipment?

- \$0
  > This allows nothing for the year of sale. An asset gets depreciation up to its disposal, which its convention places in the middle of the quarter.
- \$4,050
  > This counts the 4.5 months after the middle of the third quarter. In the year of sale, the months before that point count.
- \$5,400
  > This allows half a year, as under the half-year convention. Equipment placed in service under the mid-quarter convention keeps that convention when it is sold.
- [o] \$6,750
  > A full third year is \$60,000 × 18% = \$10,800. The sale counts as made in the middle of August, after 7.5 months: \$10,800 × 7.5/12.

An asset under the mid-quarter convention is treated as sold in the middle of the quarter in which it is sold. August is in the third quarter, whose middle is the middle of August, so the equipment gets 7.5 months of 2028. A full year at the third-year rate is \$60,000 × 18% = \$10,800, and \$10,800 × 7.5/12 = \$6,750. The sale price matters for the gain or loss on the sale, not for depreciation.

```drawing
id: FIG-REG-00912
# The year stops in the middle of August's quarter
text: A timeline. Mid-August: Middle of the third quarter. A period: 7.5 months: $6,750.
timeline 0..12 pad=0
- 7.5 w=420 Mid-August ;; Middle of the third quarter
- span green 0..7.5 7.5 months: $6,750
- year gray 0..12 2028: $10,800 for a full year
```

</MultipleChoice>

#### Why It Still Matters With 100% Bonus {/* #why-it-still-matters-with-100-bonus */}

An asset that takes 100% [bonus depreciation](#bonus-depreciation) has no basis left to depreciate, so the convention changes nothing for it. The mid-quarter convention still decides the deduction in two situations:

- **The taxpayer elects out.** A business that expects more income in later years may prefer to spread its deductions. A question that needs this fact says so.
- **The property gets no bonus depreciation, or only part.** It was bought from a related party, the taxpayer had used it before, it must use ADS, or a contract for it was signed before January 20, 2025, which leaves 20% in 2026.

<Picture name="desk" />

Cost deducted as bonus depreciation stays in the test, so it can change the convention for other property. Say that a company claims bonus depreciation on \$300,000 of furniture placed in service in November and elects out for \$200,000 of 5-year property placed in service in February. The last quarter holds \$300,000 ÷ \$500,000 = 60%, so the 5-year property gets the mid-quarter rate of 35%, not 20%.

Companies plan around this test. In an ordinary year they have to live with the result, but in November 2001 the IRS allowed an exception. After September 11 of that year, many businesses could not put equipment to use when they had planned to. The IRS let those whose third quarter included that day use the half-year convention for the whole year, and later those whose fourth quarter did. Its [guidance](https://www.irs.gov/pub/irs-drop/n-01-70.pdf) explained: "Many taxpayers time the acquisition and placing in service of property within a taxable year to avoid application of the mid-quarter convention." The relief covered that tax year only.

<MultipleChoice id="MCQ-REG-01426">

In 2026, Panda Industries, a calendar-year company, places in service \$240,000 of 5-year equipment in March and \$260,000 of office furniture in December, its only property. It claims 100% bonus depreciation on the furniture, elects out for 5-year property, and makes no Section 179 election. The first-year rate for 5-year property is 20% under the half-year convention and 35% for the first quarter under the mid-quarter convention. What is Panda's total 2026 deduction?

- \$84,000
  > This is the depreciation on the equipment alone. The \$260,000 of bonus depreciation on the furniture is part of the 2026 deduction too.
- \$260,000
  > This stops after bonus depreciation on the furniture. The equipment, for which Panda elected out, still gets regular MACRS.
- \$308,000
  > This gives the equipment the half-year rate, \$48,000. Cost deducted as bonus depreciation stays in the 40% test, so the December furniture brings in the mid-quarter convention.
- [o] \$344,000
  > The furniture is 52% of the year's property, so the equipment gets the first-quarter rate: \$240,000 × 35% = \$84,000, plus \$260,000 of bonus depreciation.

Cost expensed under Section 179 is left out of the 40% test, but cost deducted as bonus depreciation stays in it. The last quarter therefore holds \$260,000 of the year's \$500,000, or 52%, and the mid-quarter convention applies to all of the property. It changes nothing for the furniture, which has no basis left after 100% bonus depreciation. The equipment gets the first-quarter rate: \$240,000 × 35% = \$84,000. The total is \$260,000 + \$84,000 = \$344,000.

```drawing
id: FIG-REG-00913
# Bonus depreciation stays in the 40% test
text: Bars to compare. In the test: $260,000 (December furniture: 52%), $240,000 (March equipment) and 40%. Deducted in 2026: $344,000: $260,000 (all of it, as bonus), $84,000 (35%) and $156,000 (later years).
stack max=500000 In the test
- green 260000 $260,000 ;; December furniture: 52%
- gray 240000 $240,000 ;; March equipment
- (mark) 200000 40%
stack max=500000 Deducted in 2026: $344,000
- green 260000 $260,000 ;; All of it, as bonus
- gray 84000 $84,000 ;; 35%
- (hatch) 156000 $156,000 ;; Later years
```

</MultipleChoice>

### Mid-Month Convention {/* #mid-month-convention */}

<Picture name="office" />

Real property (27.5-year and 39-year) uses the **mid-month** convention: the property is treated as placed in service, or disposed of, in the middle of the month.

> **Example:** Panda Industries places a commercial building in service on March 8. Under the mid-month convention, depreciation begins in mid-March, so the first year includes 9.5 months (half of March plus April through December). If the building cost \$390,000 (not counting the land), a full year's depreciation is \$390,000 ÷ 39 = \$10,000, and the first year's is \$10,000 × 9.5/12 = **\$7,917**.

```drawing
id: FIG-REG-00114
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

```drawing
id: FIG-REG-00914
# August 20 counts as the middle of August
text: A timeline. Mid-August: Any day in August. A period: 4.5 months: $9,375.
timeline 0..12 pad=0
- 7.5 w=420 Mid-August ;; Any day in August
- span green 7.5..12 4.5 months: $9,375
- year gray 0..12 2026: $25,000 for a full year
```

</MultipleChoice>

---

## Bonus Depreciation {/* #bonus-depreciation */}

### The Rule {/* #the-rule */}

**Bonus depreciation**, also called the special depreciation allowance, lets a business deduct a percentage of an eligible asset's cost in the year it is placed in service, before regular MACRS depreciation. OBBBA restored a **permanent 100%** rate for eligible property **acquired and placed in service** after January 19, 2025. Property counts as acquired before that date if a written binding contract for it was entered into before January 20, 2025.

<Picture name="harvester" />

Property acquired **before** January 20, 2025 stays on the old phase-down schedule: 40% if placed in service in 2025, 20% in 2026, and nothing after that. For the first tax year ending after January 19, 2025, a taxpayer may also elect a reduced 40% rate on property acquired and placed in service after January 19, 2025.

Say that Grizzly Inc. signed a binding contract for a harvester in December 2024, and the harvester arrived and went to work in June 2026. It counts as acquired in December 2024, so its rate is 20%, the old schedule's rate for 2026, and not 100%.

```drawing
id: FIG-REG-00115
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

```drawing
id: FIG-REG-00915
# The 2024 contract keeps the old 20% rate
text: A bar. The machine: $100,000: $20,000 (bonus, 20%), $11,432 (MACRS) and $68,568 (later years).
stack max=100000 The machine: $100,000
- green 20000 $20,000 ;; Bonus, 20%
- gray 11432 $11,432 ;; MACRS
- (hatch) 68568 $68,568 ;; Later years
```

</MultipleChoice>

### Eligible Property {/* #eligible-property */}

- MACRS property with a recovery period of **20 years or less**, such as equipment, vehicles, furniture, and land improvements
- **Qualified improvement property**
- Off-the-shelf computer software
- **Used** property, if the taxpayer did not use it before and did not buy it from a related party

Buildings themselves (27.5-year and 39-year property) are not eligible for regular bonus depreciation (though OBBBA added a separate elective allowance for qualified production property, explained below).

Bonus depreciation has **no dollar limit** and **no taxable income limit**, so it can create or increase a net operating loss.

<RealExample logos="amazon" title="The year the 100% rate came back">

With no limit, bonus depreciation matters most to the companies that buy the most. Amazon paid \$12.3 billion of income taxes worldwide, after refunds, in 2024 and \$8.3 billion in 2025, the year the 100% rate came back, and its [2025 annual report](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm) says that the new law "significantly decreased our cash taxes in 2025." The law changed other rules too, so bonus depreciation is not the whole of the difference.

</RealExample>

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

#### Qualified Production Property {/* #qualified-production-property */}

<Picture name="factory" />

Although 39-year buildings do not qualify for regular bonus depreciation, OBBBA added a separate, **elective 100% special depreciation allowance** for **qualified production property (QPP)**: the portion of U.S. nonresidential real property used as an integral part of a qualified manufacturing, production, or refining activity. To qualify, construction must begin after January 19, 2025 and before 2029, and the property must be placed in service before 2031. Unlike regular bonus depreciation, which broadly covers used equipment, QPP must **generally be new** property whose original use begins with the taxpayer (with a narrow exception for an existing building that the taxpayer buys, if nobody used it in a qualified production activity from January 1, 2021 to May 12, 2025).

Non-production space inside the same facility does not qualify:

- **Excluded space:** offices, administrative areas, lodging, parking, sales, research, software development, and engineering spaces do not qualify and stay 39-year property.
- **Retail food and beverage exclusion:** facilities that prepare or sell food or beverages at retail, such as **restaurants, grocery stores, and retail bakeries**, do not qualify as qualified production property.
- **Recapture:** if the property stops being used in a qualified production activity within 10 years of being placed in service, the deduction is recaptured as ordinary income. On a later sale, QPP is also subject to ordinary-income depreciation recapture (tested in TCP under Section 1245 rather than the general real estate recapture rules).

<MultipleChoice id="MCQ-REG-01495">

In 2026, Grizzly Corp. begins constructing four new nonresidential facilities in the United States, each expected to be placed in service in 2028. Grizzly wants to elect the 100% special depreciation allowance for qualified production property. Which of the following facilities qualifies?

- A new restaurant kitchen and dining hall selling freshly baked bread directly to retail customers
  > Facilities that prepare food or beverages for retail sale, such as restaurants, grocery stores, and retail bakeries, are excluded from qualified production property.
- [o] A new factory floor used directly to assemble machinery
  > The portion of a newly constructed U.S. nonresidential building used as an integral part of manufacturing, production, or refining qualifies when construction begins after January 19, 2025 and before 2029 and it is placed in service before 2031.
- A new corporate headquarters housing the company's executive offices, accounting team, and legal staff
  > Offices and administrative spaces are excluded from qualified production property and remain 39-year nonresidential real property.
- A new retail grocery store that cuts meat and prepares deli meals for walk-in shoppers
  > Retail food and beverage operations, including grocery stores, do not qualify as a qualified production activity.

OBBBA created a separate, elective 100% special depreciation allowance for qualified production property: the portion of generally new U.S. nonresidential real property used as an integral part of manufacturing, production, or refining, when construction begins after January 19, 2025 and before 2029 and the building is placed in service before 2031. The factory assembly floor qualifies. Offices, administrative space, and retail food and beverage facilities such as restaurants, retail bakeries, and grocery stores are excluded.

```drawing
id: FIG-REG-00916
# The floor qualifies for what is done on it
text: Questions in order. Is it used directly in manufacturing or production? If no: Offices: no. Does it prepare food for retail sale? If yes: Restaurant, grocery store: no. Does construction begin before 2029, and service before 2031? If no: Too late. At the end: The assembly floor qualifies.
fork
- Is it used directly in manufacturing // or production? | No > Offices: no
- Does it prepare food for retail sale? | Yes > Restaurant, grocery store: no
- Does construction begin before 2029, // and service before 2031? | No > Too late
- (end) The assembly floor qualifies
```

</MultipleChoice>

---

## Section 179 Expensing {/* #section-179-expensing */}

### The Election {/* #the-election */}

<Picture name="machine-row" />

**Section 179** lets a taxpayer elect to **expense** the cost of eligible property in the year it is placed in service instead of depreciating it. Unlike bonus depreciation, it is chosen asset by asset, and it is subject to two limits.

Eligible property includes:

- Tangible personal property bought for use in the active conduct of a trade or business (more than 50% business use)
- Off-the-shelf computer software
- **Qualified improvement property**
- Certain improvements to nonresidential buildings: roofs, HVAC systems, fire protection and alarm systems, and security systems

Because Section 179 covers these building improvements, which bonus depreciation does not (except for QIP), it remains useful even with 100% bonus depreciation.

The property also has to be **bought**, new or used. Property that came as a gift or an inheritance does not qualify, and neither does property bought from a spouse, a parent, or a child. If Grizzly's owner buys a used tractor for \$50,000 from a neighbor, the owner can expense it, but the same tractor bought from the owner's father cannot be expensed. [Section 179 Property Must Be Purchased](./how-to-review-a-depreciation-schedule.md#section-179-property-must-be-purchased) has the full list.

```drawing
id: FIG-REG-00116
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

```drawing
id: FIG-REG-00917
# Each rule has its own list
text: A table. Furniture, $80,000, Section 179: Yes; Bonus: Yes. Rooftop HVAC unit, $90,000, Section 179: Yes; Bonus: No. Parking lot, $50,000, Section 179: No; Bonus: Yes. Warehouse, $1,500,000, Section 179: No; Bonus: No.
table Asset | Section 179 | Bonus
- Furniture, $80,000 | __Yes__ | Yes
- Rooftop HVAC unit, $90,000 | __Yes__ | No
- Parking lot, $50,000 | No | Yes
- Warehouse, $1,500,000 | No | No
[phone]
table Asset | Sec. 179 | Bonus
- Furniture | __Yes__ | Yes
- HVAC unit | __Yes__ | No
- Parking lot | No | Yes
- Warehouse | No | No
```

</MultipleChoice>

### The Limits {/* #the-limits */}

1. **Dollar limit with phase-out.** The deduction is capped at a maximum amount, and the cap is reduced **dollar for dollar** by the cost of Section 179 property placed in service during the year above an investment threshold. OBBBA set the cap at **\$2,500,000** and the threshold at **\$4,000,000** for 2025; both are indexed after 2025 (\$2,560,000 and \$4,090,000 for 2026; \$2,640,000 and \$4,230,000 for 2027).
2. **Business income limit.** The deduction cannot exceed the taxpayer's taxable income from all active trades or businesses, figured after bonus depreciation and regular MACRS but before the Section 179 deduction itself. Any amount disallowed by this limit carries forward indefinitely.

> **Example:** In 2026, Grizzly Partners places \$4,290,000 of equipment in service. The cost exceeds the \$4,090,000 threshold by \$200,000, so the maximum Section 179 deduction is \$2,560,000 - \$200,000 = **\$2,360,000**. If the partnership's business income is only \$2,000,000, the deduction is limited to \$2,000,000, and \$360,000 carries forward.

```drawing
id: FIG-REG-00117
# The cap falls as purchases pass $4.09 million
text: A line of the 2026 dollar limit, by the cost of Section 179 property placed in service. It is $2.56 million for costs up to $4.09 million, then falls dollar for dollar to zero at $6.65 million. Grizzly Partners, at $4.29 million, has a limit of $2.36 million.
slide: reg/7.2/dollar/2
chart h=520 x=0..7.5 y=0..3:1 $ xt="0 $0, 2 $2, 4.09 $4.09, 6.65 $6.65 million" right=60
- line green 0,2.56 4.09,2.56
- line green 4.09,2.56 6.65,0
- line gray 6.65,0 7.5,0
- dot dark 4.29,2.36 at=4.65,2.60 ;; Grizzly Partners: $2.36 million
small The dollar limit for 2026, in millions, by the cost of the property placed in service
[phone]
chart h=520 x=2..7 y=0..3:1 $ xt="2 $2, 4.09 $4.09, 6.65 $6.65 million" right=60
- line green 2,2.56 4.09,2.56
- line green 4.09,2.56 6.65,0
- line gray 6.65,0 7,0
- dot dark 4.29,2.36 at=4.65,2.60 ;; $2.36 million
small Grizzly Partners' 2026 limit, in millions, by the cost of property placed in service
```

A taxpayer may revoke a Section 179 election for any property on an amended return, but a revocation cannot later be undone.

<MultipleChoice id="MCQ-REG-00325">

In 2027, Polar Co., a C corporation, places in service \$4,300,000 of new Section 179 property and elects to expense the largest amount allowed. The 2027 Section 179 dollar limit is \$2,640,000, reduced dollar for dollar by the cost of Section 179 property above \$4,230,000. Polar's taxable income from its active business before the deduction is \$2,000,000, and it has no Section 179 carryover. What is Polar's Section 179 deduction for 2027?

- [o] \$2,000,000
  > The dollar limit is \$2,640,000 - (\$4,300,000 - \$4,230,000) = \$2,570,000, and the business income limit then holds the deduction to Polar's \$2,000,000 of business income.
- \$2,570,000
  > This applies the phase-out correctly but stops there. The deduction also cannot exceed taxable income from the active conduct of a trade or business, which is \$2,000,000.
- \$2,640,000
  > This is the full dollar limit. Polar placed \$70,000 of property in service above the \$4,230,000 threshold, which reduces the limit dollar for dollar, and the business income limit is lower still.
- \$4,300,000
  > This expenses the entire cost, as bonus depreciation could. Section 179 has its own dollar limit and business income limit; cost it does not expense is left for bonus depreciation or MACRS.

Section 179 applies two limits in turn. The dollar limit comes first: \$4,300,000 of property exceeds the \$4,230,000 threshold by \$70,000, so the limit is \$2,640,000 - \$70,000 = \$2,570,000. Then the business income limit: the deduction cannot exceed the \$2,000,000 of taxable income from Polar's active business. Polar deducts \$2,000,000, and the other \$570,000 it elected carries forward indefinitely. Unlike bonus depreciation, Section 179 can never create a loss.

```drawing
id: FIG-REG-00918
# The lower limit wins, and the rest waits
text: Bars to compare. Dollar limit for 2027: $2,640,000: $2,570,000 (elected) and $70,000 (over the threshold). Business income: $2,000,000: $2,000,000 (deducted) and $570,000 (carried forward).
stack max=2640000 Dollar limit for 2027: $2,640,000
- gray 2570000 $2,570,000 ;; Elected
- (hatch) 70000 $70,000 ;; Over the threshold
stack max=2640000 Business income: $2,000,000
- green 2000000 $2,000,000 ;; Deducted
- (hatch) 570000 $570,000 ;; Carried forward
```

</MultipleChoice>

#### Wages and the Business Income Limit {/* #wages-and-the-business-income-limit */}

<Picture name="farmer" />

For an individual, the business income limit is broader than its name suggests. It counts the taxable income from every trade or business the individual actively conducts, figured before the Section 179 deduction itself, and it also counts **wages and salary** the individual earns as an employee, because working as an employee is treated as actively conducting a trade or business. Investment income, such as dividends and interest on savings, does not count. Married taxpayers filing a joint return combine their business income and wages.

> **Example:** Jordan runs a landscaping business as a sole proprietor and also works part-time as an employee of Polar Co. In 2026, his business earns \$30,000 before any Section 179 deduction, he earns \$45,000 of wages, and he receives \$5,000 of dividends. He places \$100,000 of equipment in service and elects to expense all of it under Section 179. His business income limit is \$30,000 + \$45,000 = \$75,000, so he deducts **\$75,000** and carries \$25,000 forward. The dividends do not count.

<MultipleChoice id="MCQ-REG-00326">

In 2026, Ray, who is single, earns \$35,000 of wages from Grizzly Inc., \$8,000 of interest on savings, and \$40,000, before any Section 179 deduction, from a repair business he owns and manages. He places in service \$120,000 of new equipment for the business and elects to expense all of it under Section 179. The dollar limit is far above \$120,000. What is Ray's 2026 Section 179 deduction?

- \$40,000
  > This counts only the repair business. Wages earned as an employee also count as taxable income from the active conduct of a trade or business.
- [o] \$75,000
  > The business income limit is the \$40,000 from the repair business plus the \$35,000 of wages. The interest on savings is investment income and does not count.
- \$83,000
  > This adds the \$8,000 of interest on a savings account. Investment income is not income from the active conduct of a trade or business.
- \$120,000
  > This is the amount Ray elected. Section 179 also cannot exceed his business income, \$75,000, and the excess carries forward.

The Section 179 deduction cannot exceed the taxpayer's taxable income from the active conduct of trades or businesses, figured before the deduction. For an individual, that includes net income from businesses the individual actively conducts and wages earned as an employee, but not investment income. Ray's limit is \$40,000 + \$35,000 = \$75,000, so he deducts \$75,000 for 2026 and carries the other \$45,000 forward indefinitely.

```drawing
id: FIG-REG-00919
# His wages count, and his interest does not
text: Bars to compare. Ray's equipment: $120,000: $120,000. Income that counts: $75,000: $40,000 (repair business), $35,000 (wages) and $45,000 (carried forward).
stack max=120000 Ray's equipment: $120,000
- gray 120000 $120,000
stack max=120000 Income that counts: $75,000
- green 40000 $40,000 ;; Repair business
- green 35000 $35,000 ;; Wages
- (hatch) 45000 $45,000 ;; Carried forward
```

</MultipleChoice>

### Combining Section 179, Bonus, and MACRS {/* #combining-section-179-bonus-and-macrs */}

<Picture name="obbba-cost-recovery-flow" />

When a taxpayer uses more than one cost-recovery provision on the same asset, the rules apply in a strict three-step order:

1. **Section 179** first, on the dollar amount elected for that asset
2. **Bonus depreciation** second, on the remaining basis
3. **Regular MACRS** last, on whatever basis is left over

Each step reduces the depreciable basis passed to the next step, so no dollar of cost is ever deducted twice. Because Section 179 is chosen asset by asset and capped by dollar and business-income limits, businesses often apply Section 179 to assets that do not qualify for 100% bonus depreciation (such as nonresidential roofs, HVAC units, or property bought under pre-2025 binding contracts) and let bonus depreciation or regular MACRS recover the rest.

> **Example:** In June 2026, Salmon Entertainment places in service \$200,000 of 5-year studio equipment it bought that year (its only purchase of the year, so the half-year convention applies), and it elects to expense \$50,000 under Section 179.
>
> - **With 100% bonus depreciation**, bonus covers the remaining \$150,000. The first-year deduction is \$50,000 + \$150,000 = **\$200,000**, the entire cost.
> - **If Salmon elects out of bonus depreciation** for 5-year property, the remaining \$150,000 is depreciated under MACRS at the first-year rate of 20%, or \$30,000. The first-year deduction is \$50,000 + \$30,000 = **\$80,000**.

```drawing
id: FIG-REG-00118
# MACRS works on what Section 179 leaves
text: A bar of the $200,000 cost when Salmon elects out of bonus depreciation. Section 179 takes $50,000. MACRS takes 20% of the $150,000 left, or $30,000. The other $120,000 is deducted in later years.
slide: reg/7.2/order/2
stack max=200000 The studio equipment: $200,000
- green 50000 $50,000 ;; Section 179
- gray 30000 $30,000 ;; MACRS
- (hatch) 120000 $120,000 ;; MACRS in later years
```

<MultipleChoice id="MCQ-REG-00327">

In May 2026, Kodiak Corp. places in service new machinery costing \$300,000, its only property placed in service that year. Kodiak elects to expense \$100,000 of the cost under Section 179, elects out of bonus depreciation, and has business income far above \$100,000. The first-year MACRS rate for the machinery, 7-year property, is 14.29% under the half-year convention. What is Kodiak's total 2026 deduction for the machinery?

- \$28,580
  > This is only the MACRS on the \$200,000 left after Section 179. The \$100,000 expensed under Section 179 is also part of the first-year deduction.
- \$42,870
  > This applies 14.29% to the full \$300,000 and ignores the Section 179 election. The \$100,000 expensed comes first and reduces the basis left for MACRS.
- \$100,000
  > This stops after Section 179. The remaining \$200,000 of basis is still depreciated under MACRS in the first year.
- [o] \$128,580
  > Section 179 expenses \$100,000, bonus depreciation is zero because Kodiak elected out, and MACRS on the remaining \$200,000 is \$200,000 × 14.29% = \$28,580.

The provisions apply in order: Section 179 first (\$100,000), then bonus depreciation on the remaining basis (none, because Kodiak elected out for the class), then regular MACRS on whatever basis is left (\$200,000 × 14.29% = \$28,580). The first-year deduction is \$100,000 + \$28,580 = \$128,580. Had Kodiak not elected out, 100% bonus depreciation would have deducted the remaining \$200,000, for a total of \$300,000.

```drawing
id: FIG-REG-00920
# Each step works on what the one before it left
text: A table. Section 179, Works on: $300,000; Deducts: $100,000. Bonus, elected out, Works on: 200,000; Deducts: 0. MACRS, 14.29%, Works on: 200,000; Deducts: 28,580. 2026 deduction, Deducts: $128,580.
table In this order | Works on | Deducts
- Section 179 | $300,000 | $100,000
- Bonus, elected out | 200,000 | 0
- MACRS, 14.29% | 200,000 | 28,580
- (total) 2026 deduction | | $128,580
[phone]
table Step | Works on | Deducts
- Section 179 | $300,000 | $100,000
- No bonus | 200,000 | 0
- MACRS | 200,000 | 28,580
- (total) 2026 | | $128,580
```

</MultipleChoice>

---

## Listed Property and Vehicles {/* #listed-property-and-vehicles */}

<Picture name="smallcar" />

**Listed property** is property that lends itself to personal use, mainly **passenger automobiles** and other vehicles. Two rules apply:

1. If business use is **50% or less**, the taxpayer must use **ADS straight-line** depreciation and may not claim Section 179 or bonus depreciation. If business use later drops to 50% or less, excess depreciation claimed in earlier years is recaptured as income. Whatever the business use, only the business-use percentage of the cost is depreciated.
2. **Passenger automobiles** are subject to annual dollar caps on depreciation (often called the luxury auto limits), including a higher first-year cap when bonus depreciation is claimed. The caps are indexed each year, so an exam question will give them.

A sport utility vehicle with a gross vehicle weight rating of more than **6,000 pounds** is not a passenger automobile, so the annual caps do not apply. Its Section 179 deduction, however, is limited to a separate indexed amount (\$32,000 for 2026, \$33,100 for 2027).

<Picture name="farmtruck" />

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

<Picture name="familytrip" />

Second, when business use falls to **50% or less** in a later year, the taxpayer must **recapture excess depreciation**: all the depreciation claimed on the property in earlier years, including bonus depreciation and Section 179, minus the ADS straight-line depreciation that would have been allowed for those years. The excess is ordinary income in the first year business use is 50% or less, and the property is depreciated under ADS from then on.

> **Example:** In 2025, Taylor bought a \$40,000 SUV with a gross vehicle weight rating over 6,000 pounds and used it 75% for business. She claimed 100% bonus depreciation on the business portion, \$30,000. In 2026, her business use falls to 45%.
>
> - **What ADS would have allowed for 2025:** \$30,000 × 10% = \$3,000 (straight-line over 5 years, half a year)
> - **Recapture:** \$30,000 - \$3,000 = **\$27,000** of ordinary income for 2026

```drawing
id: FIG-REG-00119
# When use falls, the excess comes back
text: A line of Taylor's business use by year, against a line at 50%. It is 75% in 2025, when she deducts $30,000. It falls to 45% in 2026, so $27,000 goes back into her income, and she uses ADS from then on.
slide: reg/7.4/years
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

In March 2026, Dana, a sole proprietor, buys a new passenger automobile for \$60,000 and uses it 70% for business. She places no other property in service in 2026 and neither elects out of bonus depreciation nor claims Section 179. For 2026, the first-year depreciation cap for a passenger automobile is \$20,300 with bonus depreciation and \$12,300 without it. What is Dana's 2026 depreciation deduction for the car?

- \$8,610
  > This uses the cap for a car without bonus depreciation, \$12,300 × 70%. Dana did not elect out, so the higher cap with bonus depreciation applies.
- [o] \$14,210
  > Bonus depreciation on the business portion would be \$42,000, but the cap is reduced for personal use to \$20,300 × 70% = \$14,210, the smaller amount.
- \$20,300
  > This is the full cap. The cap assumes 100% business use, so it is multiplied by Dana's 70% business use.
- \$42,000
  > This is 100% bonus depreciation on the business portion, \$60,000 × 70%, without the cap. A passenger automobile's first-year depreciation cannot exceed the cap.

Dana uses the car more than 50% for business, so bonus depreciation is available on the business portion of the cost, \$60,000 × 70% = \$42,000. A passenger automobile's depreciation is also limited by the annual cap, and the cap is multiplied by the business-use percentage: \$20,300 × 70% = \$14,210. Dana deducts the smaller amount, \$14,210, and recovers the rest of the business portion in later years, subject to the caps for those years.

```drawing
id: FIG-REG-00921
# The cap shrinks with the business use
text: Bars to compare. Bonus on the business part: $42,000: $42,000. The $20,300 cap: $14,210 (70%: deducted) and $6,090 (30% personal).
stack max=42000 Bonus on the business part: $42,000
- gray 42000 $42,000
stack max=42000 The $20,300 cap
- green 14210 $14,210 ;; 70%: deducted
- (hatch) 6090 $6,090 ;; 30% personal
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00330">

In May 2025, Priya, a sole proprietor, bought a new SUV with a gross vehicle weight rating of 6,500 pounds for \$50,000. She used it 80% for business and claimed 100% bonus depreciation of \$40,000. In 2026, her business use falls to 30%. The first-year rate for 5-year property is 10% under ADS and 20% under regular MACRS. What amount of excess depreciation must Priya include in her 2026 income?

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

<Picture name="customer-cards" />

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

#### One Purchase, Item by Item {/* #one-purchase-item-by-item */}

On September 14, 2026, Kodiak Media Inc. buys a local radio station for \$3,000,000. The price is divided among everything that comes with the station, under the rules in [Determination of Basis](./determination-of-basis.md#allocating-the-price-of-a-business):

| What Kodiak Media Buys | Cost | How the Cost Is Recovered |
|---|---:|---|
| Broadcast license, granted by the government | \$900,000 | Section 197, 15 years |
| Goodwill | 720,000 | Section 197, 15 years |
| List of advertisers | 180,000 | Section 197, 15 years |
| Station's name | 180,000 | Section 197, 15 years |
| Seller's 2-year promise not to compete | 90,000 | Section 197, 15 years |
| Workforce in place | 90,000 | Section 197, 15 years |
| Custom software | 90,000 | Section 197, 15 years |
| Off-the-shelf software | 36,000 | 36 months |
| Studio equipment | 300,000 | MACRS |
| Land under the tower | 300,000 | None |
| Stock in a podcast company | 114,000 | None |
| **Total** | **\$3,000,000** | |

- **Section 197 total:** \$900,000 + \$720,000 + \$180,000 + \$180,000 + \$90,000 + \$90,000 + \$90,000 = \$2,250,000.
- **A month:** \$2,250,000 ÷ 180 = \$12,500.
- **2026:** September counts in full, although the purchase closed on September 14. Four months give \$12,500 × 4 = **\$50,000**.
- **Each full year:** \$12,500 × 12 = \$150,000, through August 2041.

```drawing
id: FIG-REG-00120
# September counts as a whole month
text: A timeline of 2026. Kodiak Media Inc. buys the station on September 14. Amortization starts at the beginning of September and runs for four months of 2026, $50,000 in all.
slide: reg/7.5/month/2
timeline 0..12 pad=0
- year gray 0..12 2026
- 8.47 ^ w=460 September 14 ;; The station is bought
- span green 8..12 4 months: $50,000
```

How long an item will really last does not matter. The promise not to compete ends after two years, and its cost is still spread over 15.

<MultipleChoice id="MCQ-REG-01427">

On November 3, 2026, Grizzly Inc., a calendar-year company, buys the assets of a restaurant business. The price is allocated as follows:

| Asset | Amount |
|---|---:|
| Kitchen equipment | \$90,000 |
| Land | 180,000 |
| Liquor license, granted by the state | 120,000 |
| Restaurant's name | 60,000 |
| Workforce in place | 45,000 |
| Goodwill | 135,000 |

What is Grizzly's 2026 amortization deduction for Section 197 intangibles?

- \$2,000
  > This starts in December, the first full month. Amortization begins with the month of purchase, so November counts in full.
- \$3,500
  > This leaves out the workforce in place: \$315,000 ÷ 180 × 2. A workforce acquired with a business is a Section 197 intangible.
- [o] \$4,000
  > The license, the name, the workforce, and the goodwill total \$360,000. That is \$2,000 a month for November and December.
- \$6,000
  > This includes the land: \$540,000 ÷ 180 × 2. Land is not an intangible, and its cost is never depreciated or amortized.

The Section 197 intangibles are the liquor license, the restaurant's name, the workforce in place, and the goodwill: \$120,000 + \$60,000 + \$45,000 + \$135,000 = \$360,000. Each is amortized straight-line over 15 years, or 180 months, however long it will really last: \$360,000 ÷ 180 = \$2,000 a month. The month of purchase counts in full, although the purchase closed on November 3, so 2026 has two months, or \$4,000. The kitchen equipment is depreciated under MACRS, and the land is not depreciated at all.

```drawing
id: FIG-REG-00922
# Three ways out of one purchase price
text: A bar. The restaurant business: $630,000: $360,000 (intangibles: 180 months), $90,000 (equipment) and $180,000 (land: never). $2,000 a month for November and December is $4,000.
stack max=630000 The restaurant business: $630,000
- green 360000 $360,000 ;; Intangibles: 180 months
- gray 90000 $90,000 ;; Equipment
- (hatch) 180000 $180,000 ;; Land: never
small $2,000 a month for November and December is $4,000.
```

</MultipleChoice>

#### What Section 197 Leaves Out {/* #what-section-197-leaves-out */}

Being hard to touch does not make something a Section 197 intangible. These items are left out:

| Item | What Happens to Its Cost |
|---|---|
| Stock or a partnership interest | No amortization. The cost is basis when the interest is sold |
| Land, and rights in land such as an easement | No amortization under Section 197 |
| A lease of a building or equipment | A tenant spreads the cost of getting the lease over its term |
| Off-the-shelf software | 36 months from the month it is placed in service, or bonus depreciation or Section 179 |
| Custom software bought on its own, not with a business | 36 months or bonus depreciation, but not Section 179 |
| A patent or copyright bought on its own, not with a business | Generally its remaining useful life |

Kodiak Media's off-the-shelf software costs \$36,000 ÷ 36 = \$1,000 a month, or \$4,000 for 2026, if Kodiak Media takes neither bonus depreciation nor Section 179 on it.

<MultipleChoice id="MCQ-REG-01428">

In October 2026, Panda Industries, a calendar-year company, buys a custom inventory program, already written, from a software developer for \$54,000. It places the program in service the same month and buys nothing else from the developer. Panda elects out of bonus depreciation for software. What is Panda's 2026 deduction for the program?

- \$900
  > This amortizes the program over 15 years: \$54,000 ÷ 180 × 3. Custom software takes 15 years only when it is bought as part of a business.
- [o] \$4,500
  > Custom software bought on its own is written off over 36 months from the month it is placed in service: \$54,000 ÷ 36 × 3.
- \$9,000
  > This takes half of a year's deduction, as the half-year convention would for equipment. Software is not MACRS property, and its 36 months are counted from the month it is placed in service.
- \$18,000
  > This takes a full year, \$54,000 ÷ 3. The program was placed in service in October, so 2026 has only three of the 36 months.

Custom software is a Section 197 intangible only when it is acquired as part of a business. Panda bought the program on its own, so it deducts the cost straight-line over 36 months, starting with the month in which the program is placed in service: \$54,000 ÷ 36 = \$1,500 a month. October through December is three months, or \$4,500. The program would also have qualified for bonus depreciation, but Panda elected out. Section 179 was not open to it, because Section 179 covers only off-the-shelf software.

```drawing
id: FIG-REG-00923
# How the software was bought sets its period
text: A table. Spread over, On its own: 36 months; With a business: 180 months. A month, On its own: $1,500; With a business: $300. 3 months of 2026, On its own: $4,500; With a business: $900.
table Custom software | On its own | With a business
- Spread over | 36 months | 180 months
- A month | $1,500 | $300
- (total) 3 months of 2026 | __$4,500__ | $900
[phone]
table Software | Alone | With a business
- Months | 36 | 180
- A month | $1,500 | $300
- (total) 3 months | __$4,500__ | $900
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01429">

In January 2026, Polar Co. buys a patent from an inventor for \$270,000 to use in its own products. The patent has nine years left, and Polar expects it to be useful for all of them. Polar does not acquire any business from the inventor. How should Polar recover the cost of the patent?

- Over 15 years, as a Section 197 intangible
  > A patent is a Section 197 intangible when it is acquired as part of a business. This one was bought on its own.
- Over 20 years, the full term of a patent
  > This uses the term of a new patent. Polar will have the patent for only nine years, so its cost is spread over those.
- Over 36 months, the period for software
  > The 36-month period is for off-the-shelf software and for custom software bought without a business. It does not apply to a patent.
- [o] Over the nine years that are left
  > A patent bought on its own, not with a business, is generally amortized over its remaining useful life.

A patent or copyright is a Section 197 intangible, amortized over 15 years, when it comes with the purchase of a business. One that is bought on its own is left out of Section 197, and its cost is generally recovered over its remaining useful life. Polar bought only the patent, and it expects nine years of use, so it deducts \$270,000 ÷ 9 = \$30,000 a year. Had the same patent come with the inventor's business, it would take 15 years, or \$18,000 a year.

```drawing
id: FIG-REG-00924
# The same patent, bought two ways
text: Bars to compare. On its own, as Polar did: 9 years ($30,000 a year). With the inventor's business: 15 years ($18,000 a year).
stack max=15 On its own, as Polar did
- green 9 9 years ;; $30,000 a year
stack max=15 With the inventor's business
- gray 15 15 years ;; $18,000 a year
```

</MultipleChoice>

#### When One Item Is Dropped Early {/* #when-one-item-is-dropped-early */}

<Picture name="radio-studio" />

In September 2029, after 36 months, Kodiak Media stops using the station's custom software and replaces it. An intangible gets no amortization for the month in which it is given up, so the software's last month is August.

- **Amortized so far:** \$90,000 ÷ 180 × 36 = \$18,000.
- **Left:** \$72,000. None of it is a loss, because Kodiak Media still has the other six intangibles from the same purchase.
- **Where it goes:** the \$72,000 is added to the basis of the six, in proportion to the basis of each.
- **From September on:** \$72,000 over the 144 months that are left is \$500 a month, the same as the software alone was giving. The total stays at **\$12,500** a month.

```drawing
id: FIG-REG-00121
# The software's cost moves, and nothing is lost
text: A bar of the custom software's $90,000 cost. $18,000 was deducted in the first 36 months. The other $72,000 is not a loss. It moves to the basis of the other six intangibles and is deducted with them over the 144 months that are left.
slide: reg/7.5/drop
stack max=90000 The custom software: $90,000
- gray 18000 $18,000 ;; Deducted
- (hatch) 72000 $72,000 ;; Moves to the other six
```

A loss is allowed when the last of the intangibles from the purchase goes, or when an intangible was bought on its own and is sold or given up as a whole. Losing a few customers from a purchased list is not enough.

<Picture name="leaving" />

A **covenant not to compete** has a stricter rule. It is not treated as worthless until the buyer's entire interest in the business is gone, even if the promise ended years earlier and even if it was the only intangible that came with the purchase. In 2002, one of the founders of Recovery Group, a consulting firm, left. The company bought back that founder's 23% of the stock for \$255,908 and paid \$400,000 for a promise not to compete for one year. It deducted the \$400,000 over those 12 months. The IRS said 15 years, and the Tax Court and, in 2011, the federal appeals court in Boston agreed, because the promise came with the purchase of an interest in a business, and stock is enough ([Recovery Group, Inc. v. Commissioner](https://static.case.law/f3d/652/html/0122-01.html)). That makes \$400,000 ÷ 15 = \$26,667 a year, not \$400,000 in one.

<MultipleChoice id="MCQ-REG-01430">

In 2026, Cub Records bought a record label, with its name, customer list, and goodwill, and a covenant not to compete from its former owner. In an unrelated deal, Cub bought a trademark from another company. In 2030, Cub still runs the label and has its goodwill. Which of the following events gives Cub a deductible loss in 2030?

- [o] Cub abandons the trademark
  > The trademark was bought on its own and is given up as a whole, so no other intangible from the same purchase is left to take its basis.
- Cub drops the label's name
  > The name came with the label's goodwill, which Cub still has. The basis that is left moves to the other intangibles from that purchase.
- The covenant not to compete expires
  > A covenant is not treated as worthless until the buyer's entire interest in the business is gone, and Cub still runs the label.
- A third of the customers on the list leave
  > Losing some of the customers on a purchased list is not a disposition of the list, so Cub goes on amortizing it.

No loss is allowed on a Section 197 intangible while the taxpayer keeps others from the same purchase. The basis that is left is added to theirs. The label's name and its goodwill came together, so dropping the name gives no loss. A covenant not to compete is stricter still: it is not worthless until the whole interest in the business is gone, even after the promise has ended. The trademark was the only intangible in its deal, so when Cub abandons it, Cub can deduct the basis that has not been amortized.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01431">

On January 1, 2026, Kodiak Corp., a calendar-year company, buys all of the stock of a competitor for \$2,000,000. It also pays the seller \$450,000 for a covenant not to compete, which lasts three years and is the only intangible that Kodiak itself acquires. The covenant expires at the end of 2028, and Kodiak still owns the competitor. What is Kodiak's 2029 deduction for the covenant?

- \$0
  > This assumes that the cost was written off over the covenant's three years. A covenant entered into in buying a business takes 15 years, whatever its own term.
- [o] \$30,000
  > The covenant is amortized over 15 years, \$450,000 ÷ 15, and that goes on after the promise ends.
- \$150,000
  > This is a year's part of a three-year write-off, \$450,000 ÷ 3. The covenant's own term does not set the period.
- \$360,000
  > This deducts the basis that is left after three years, as if the covenant had become worthless. It is not treated as worthless while Kodiak still has its interest in the competitor.

A covenant not to compete entered into in connection with buying an interest in a business is a Section 197 intangible, and buying stock is enough. Its cost is amortized over 15 years, although the promise lasts only three: \$450,000 ÷ 15 = \$30,000 a year. When the covenant expires, the \$360,000 not yet deducted is not a loss. A covenant is not treated as worthless until the buyer's entire interest in the business is gone, even when it was the only intangible acquired. Kodiak goes on deducting \$30,000 a year through 2040.

```drawing
id: FIG-REG-00925
# The promise ends, and the deductions go on
text: A timeline. A period: The covenant. A period: $30,000 a year. End of 2028: $360,000 not yet deducted: no loss. End of 2040.
timeline 2026..2041 pad=0
- span gray row=1 2026..2029 The covenant
- span green row=2 2026..2041 $30,000 a year
- 2029 w=480 End of 2028 ;; $360,000 not yet deducted: no loss
- 2041 w=300 End of 2040
```

</MultipleChoice>

#### Why the Split Used to Matter {/* #why-the-split-used-to-matter */}

Before Section 197, a buyer could write off an intangible only if it could show how long the intangible would last, and goodwill could not be written off at all. So buyers put as much of the price as they could on things with a short life, and the IRS fought them over it.

<RealExample logos="milwaukee-brewers" title="A team that was almost all players">

<Picture name="baseball" />

On April 1, 1970, a group led by Bud Selig bought the Seattle Pilots, a bankrupt baseball team, for \$10.8 million. Six days later the team played its first game as the Milwaukee Brewers. The contract put \$10.2 million of the price on 149 players, \$500,000 on the franchise, and \$100,000 on equipment and supplies. The players' contracts were written off over five years, about \$2 million a year, and the franchise not at all. The IRS said that the players were worth nothing. In 1984 a federal appeals court let the \$10.2 million stand ([Selig v. United States](https://static.case.law/f2d/740/html/0572-01.html)).

Congress ended most of these fights in 1993 by giving nearly every purchased intangible the same 15 years. Sports teams were left out at first and came in for teams bought after October 22, 2004. Under today's rule, the players and the franchise would both take 15 years: \$10.7 million ÷ 15, or about \$713,000 a year, however the price was split between them.

</RealExample>

#### What a Company Builds Itself {/* #what-a-company-builds-itself */}

<Picture name="megaphone" />

A company amortizes the goodwill it buys, not the goodwill it earns. What it spends to build a good name, such as wages and advertising, is generally deducted as it is paid, so there is no cost left to amortize. The costs of a patent that it develops, including the lawyers' fees to get the patent, are research costs, under the rules below.

Three kinds take 15 years even when the taxpayer creates them or gets them without buying a business:

- A **license or permit** from a government, such as a broadcast or liquor license, when it is issued or renewed. One that does not come with a business and lasts for a fixed term of less than 15 years, counting any renewals that can reasonably be expected, is spread over that term instead
- A **covenant not to compete** entered into in connection with buying an interest in a business
- A **franchise, trademark, or trade name**, including the capitalized cost of registering or defending one

<MultipleChoice id="MCQ-REG-01432">

Bear Co. makes outdoor gear and has never bought a business. In 2026, it pays \$40,000 for each of the following, all in the United States, and expects each to help its business for years to come. Which of the costs must Bear amortize over 15 years?

- Advertising that makes its name better known
  > What a company spends to build its own goodwill, such as advertising, is generally deducted as it is paid.
- Lawyers' fees to patent a tent that it developed
  > The costs of a patent that a company develops, lawyers' fees included, are research costs. For work in the United States, those can be deducted currently.
- Wages of the employees who look after its customers
  > Wages are deducted as they are paid. There is no cost left to amortize, even if they win customers for the future.
- [o] Lawyers' fees to register a new trademark
  > A trademark takes 15 years even when the taxpayer creates it, and the capitalized cost of registering it is part of its cost.

Most self-created intangibles are not Section 197 intangibles, and what a company spends on wages and advertising to build its own goodwill is generally deducted as it is paid. Three kinds take 15 years even when the taxpayer creates them or gets them without buying a business: government licenses and permits, covenants not to compete entered into in buying an interest in a business, and franchises, trademarks, and trade names. The lawyers' fees to register Bear's trademark are a cost of the trademark, so they are amortized over 15 years.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01433">

On September 1, 2026, Bear City grants Polar Co., a calendar-year company, a permit to run food stands in its parks for eight years. Polar pays \$144,000 for the permit, which cannot be renewed. Polar did not get the permit in buying a business. What is Polar's 2026 deduction for the cost of the permit?

- \$3,200
  > This uses 15 years: \$144,000 ÷ 180 × 4. That is the period for a government permit that comes with a business or has no fixed term under 15 years.
- [o] \$6,000
  > The permit has a fixed term of less than 15 years and did not come with a business, so its cost is spread over its 96 months: \$1,500 a month for four months.
- \$9,000
  > This takes half of a year's amortization, \$18,000 × 1/2. The half-year convention is for MACRS property; the permit is counted by the month.
- \$18,000
  > This takes a full year, \$144,000 ÷ 8. The permit covers only four months of 2026.

A license or permit from a government generally takes 15 years, even when the taxpayer gets it without buying a business. The exception is one that does not come with a business and lasts for a fixed term of less than 15 years, counting any renewals that can reasonably be expected. Its cost is spread over the term. Polar's permit lasts eight years, or 96 months, and cannot be renewed: \$144,000 ÷ 96 = \$1,500 a month. September through December is four months, or \$6,000.

```drawing
id: FIG-REG-00926
# A short permit on its own follows its term
text: Questions in order. Did it come with a business? If yes: 15 years. Is the term 15 years or more, renewals included? If yes: 15 years. At the end: 8 years: $1,500 a month.
fork
- Did it come with a business? | Yes > 15 years
- Is the term 15 years or more, // renewals included? | Yes > 15 years
- (end) 8 years: $1,500 a month
```

</MultipleChoice>

### Research and Experimental Expenditures {/* #research-and-experimental-expenditures */}

<Picture name="lab" />

Starting with tax years beginning after 2024, **domestic** research and experimental expenditures, including software development costs, can again be **deducted currently** under OBBBA. A taxpayer may instead elect to capitalize them and amortize them over at least 60 months. **Foreign** research costs must still be amortized over **15 years**, starting at the **midpoint** of the tax year in which they are paid or incurred, so the first year gets half a year's amortization. A taxpayer that capitalized domestic research costs in 2022 through 2024, as the law then required (over 5 years, also from the midpoint of the year), may deduct the unamortized balance in its first tax year beginning after 2024 or spread it over two years. A business that claims the research credit must coordinate it with the deduction.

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

Domestic research or experimental expenditures paid or incurred in tax years beginning after 2024 are deductible currently unless the taxpayer elects to capitalize them. Foreign research costs must still be amortized over 15 years, beginning at the midpoint of the tax year in which they are paid or incurred. Bear deducts \$600,000 for its U.S. research and \$300,000 ÷ 15 × 1/2 = \$10,000 of amortization for the research done in Germany, a total of \$610,000.

```drawing
id: FIG-REG-00927
# Where the research is done decides how fast it comes off
text: Bars to compare. In the United States: $600,000: $600,000 (deducted now). In Germany: $300,000: $10,000 (2026, half a year).
stack max=600000 In the United States: $600,000
- green 600000 $600,000 ;; Deducted now
stack max=600000 In Germany: $300,000
- green 10000 $10,000 ;; 2026, half a year
- (hatch) 290000
```

</MultipleChoice>

#### The Choices for Research Costs {/* #the-choices-for-research-costs */}

In 2026 Kodiak Media Inc. develops an app for its radio stations. It pays \$300,000 to developers in the United States and \$180,000 to developers in Canada. The app is released in October 2026, the month in which Kodiak Media first benefits from it. Developing software counts as research for both amounts.

| Choice for the \$300,000 of U.S. Costs | Computation | 2026 Deduction |
|---|---|---:|
| Deduct the costs now, the general rule | All of it | \$300,000 |
| Elect 60 months, from the month of first benefit | \$300,000 ÷ 60 × 3 | 15,000 |
| Elect 10 years, from the year of the costs | \$300,000 ÷ 10 | 30,000 |

<Picture name="app-phone" />

The 60-month election can also be for a longer period, and it is made by the due date of the return, including extensions. It then applies to later years too, unless the IRS approves a change.

There is no choice for the \$180,000 of Canadian costs, which give \$180,000 ÷ 15 × 1/2 = **\$6,000** for 2026. If Kodiak Media gives up on the Canadian work, it still gets no deduction for what is left. The amortization simply goes on.

<MultipleChoice id="MCQ-REG-01434">

In 2026, Grizzly Inc., a calendar-year company, pays \$480,000 to employees in the United States who develop a new app. Grizzly first benefits from the app in August 2026. On its 2026 return, it elects to capitalize these costs and amortize them over 60 months. It claims no research credit. What is Grizzly's 2026 deduction for the costs?

- [o] \$40,000
  > The 60 months start with the month in which Grizzly first benefits from the app: \$480,000 ÷ 60 = \$8,000 a month for August through December.
- \$48,000
  > This starts at the midpoint of the year: \$480,000 ÷ 5 × 1/2. That was the rule for U.S. research costs paid in 2022 through 2024.
- \$96,000
  > This takes a full year, \$480,000 ÷ 5. The period starts in August, so 2026 has only five of the 60 months.
- \$480,000
  > This is the general rule for U.S. research costs, a current deduction. Grizzly elected to capitalize the costs instead.

Developing software counts as research. For tax years beginning after 2024, U.S. research costs are deducted currently unless the taxpayer elects to capitalize them and amortize them over at least 60 months. Under that election, amortization starts with the month in which the taxpayer first benefits from the costs. Grizzly's monthly amount is \$480,000 ÷ 60 = \$8,000, and August through December is five months, so it deducts \$40,000 for 2026.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01435">

In 2026, Panda Industries, a calendar-year company, paid \$300,000 to a laboratory in Spain for research on a new material. In 2028, the research fails, and Panda abandons the project. At the start of 2028, \$270,000 of the cost has not been amortized. How should Panda treat the \$270,000?

- Deduct all of it as a loss in 2028
  > An abandoned project usually gives a loss, but not here. No deduction is allowed for the unamortized cost of foreign research when the project is given up.
- Deduct it in equal parts over 2028 and 2029
  > The two-year choice was for U.S. research costs from 2022 through 2024, starting with the first tax year beginning after 2024.
- [o] Go on amortizing it on the 15-year schedule
  > Foreign research costs are amortized over 15 years, and that does not change when the project is abandoned.
- Amortize it over 60 months from the abandonment
  > The 60-month election is for U.S. research costs, and its period starts when the taxpayer first benefits from them.

Costs of research performed outside the United States must be amortized over 15 years, starting at the midpoint of the year in which they are paid. If the property that the research was for is disposed of, retired, or abandoned, the taxpayer still gets no deduction for the balance, and the amortization goes on. Panda keeps deducting \$300,000 ÷ 15 = \$20,000 a year, in 2028 as in other full years.

```drawing
id: FIG-REG-00928
# The project stops in 2028, and the schedule does not
text: A timeline. Mid-2026: Starts. 2028: Abandoned. Mid-2041: Ends. A period: $20,000 a year.
timeline 2026..2042
- 2026.5 w=360 Mid-2026 ;; Starts
- 2028 ^ w=360 2028 ;; Abandoned
- 2041.5 w=360 Mid-2041 ;; Ends
- span green 2026.5..2041.5 $20,000 a year
```

</MultipleChoice>

#### What Is Left From 2022 to 2024 {/* #what-is-left-from-2022-to-2024 */}

Kodiak Media also spent \$240,000 on U.S. research in 2023, under the old 5-year rule.

- **2023:** \$240,000 ÷ 5 × 1/2 = \$24,000
- **2024:** \$240,000 ÷ 5 = \$48,000
- **Left at the start of 2025:** \$168,000

It may deduct the \$168,000 in 2025, or \$84,000 in 2025 and \$84,000 in 2026. If it elects neither, it goes on deducting \$48,000 a year until the five years end in the middle of 2028. Small businesses could instead go back and amend their returns for 2022 through 2024, but only until July 6, 2026. Foreign research costs from those years stay on their 15-year schedule.

<MultipleChoice id="MCQ-REG-01436">

In 2022, Kodiak Corp., a calendar-year company, paid \$400,000 of research costs in the United States and began to amortize them over five years, as the law then required. In 2025, it made no election to deduct the balance faster, and it never amended an earlier return. What is Kodiak's 2027 deduction for the 2022 costs?

- \$0
  > This treats 2022 through 2026 as the five years. Amortization started at the midpoint of 2022, so the last half year falls in 2027.
- [o] \$40,000
  > The five years run from the middle of 2022 to the middle of 2027, so 2027 gets the last half year: \$400,000 ÷ 5 × 1/2.
- \$80,000
  > This takes a full year, \$400,000 ÷ 5. The five years end in the middle of 2027.
- \$200,000
  > This is the balance at the start of 2025, which Kodiak could have deducted then. It made no such election, so the 5-year amortization went on.

U.S. research costs paid in 2022 through 2024 were amortized over five years from the midpoint of the year. A taxpayer could deduct the balance in its first tax year beginning after 2024 or spread it over two years. Kodiak chose neither, so it stays on the old schedule: \$40,000 for 2022, \$80,000 a year for 2023 through 2026, and \$40,000 for 2027. That adds up to \$400,000.

```drawing
id: FIG-REG-00929
# Five years, with a half year at each end
text: Columns. 2022: $40,000. 2023: $80,000. 2024: $80,000. 2025: $80,000. 2026: $80,000. 2027: $40,000.
columns h=340 $
- gray 2022 | 40000
- gray 2023 | 80000
- gray 2024 | 80000
- gray 2025 | 80000
- gray 2026 | 80000
- green 2027 | 40000
[phone]
table Year | Deduction
- 2022, half a year | $40,000
- 2023 through 2026 | 80,000 a year
- 2027, half a year | __$40,000__
- (total) Six tax years | $400,000
```

</MultipleChoice>

### Years, Start, and Form {/* #years-start-and-form */}

| Cost | Period | Starts | Form |
|---|---|---|---|
| Section 197 intangibles | 15 years | Month of purchase, or the month the business begins if later | Amortization |
| Off-the-shelf software | 36 months | Month placed in service | Form 4562, line 16 |
| U.S. research, deducted | At once | Year of the costs | Not amortization |
| U.S. research, 60-month election | 60 months or more | Month of first benefit | Amortization |
| Foreign research | 15 years | Middle of the year | Amortization |
| Land and stock | None | | None |

On returns for 2025, amortization goes in Part VI of Form 4562: line 42 for costs whose amortization starts that year, line 43 for earlier ones, and line 44 for the total. For 2026, the IRS has drafted a separate form for amortization that keeps the same three lines under other numbers, so take the numbers from the final form.

<MultipleChoice id="MCQ-REG-01437">

On March 10, 2026, Kodiak Corp., a new calendar-year company, buys a restaurant franchise for \$324,000. Kodiak then spends several months on building and hiring. The restaurant, its first business, opens on August 1, 2026. What is Kodiak's 2026 amortization deduction for the franchise?

- [o] \$9,000
  > Amortization starts in August, when the business begins: \$324,000 ÷ 180 = \$1,800 a month for five months.
- \$10,800
  > This takes half a year, as the half-year convention would for equipment. Section 197 intangibles are amortized by the month.
- \$18,000
  > This starts in March, the month of purchase. The business did not begin until August, and amortization waits for the later of the two.
- \$21,600
  > This takes a full year, \$324,000 ÷ 15. In 2026, the franchise is amortized only from August.

A franchise is a Section 197 intangible, amortized straight-line over 15 years, or 180 months. The period usually begins with the month of purchase. When the buyer's business has not started yet, it begins with the month in which the business does. Kodiak bought the franchise in March and opened in August, so 2026 has five months, August through December: \$324,000 ÷ 180 × 5 = \$9,000.

```drawing
id: FIG-REG-00930
# The months count from the opening, not the purchase
text: A timeline. March 10: Franchise bought. August 1: Restaurant opens. A period: 5 months: $9,000.
timeline 0..12 pad=0
- 2.3 w=360 March 10 ;; Franchise bought
- 7 w=360 August 1 ;; Restaurant opens
- span green 7..12 5 months: $9,000
- year gray 0..12 2026
```

</MultipleChoice>

---

## Reviewing a Depreciation Schedule {/* #reviewing-a-depreciation-schedule */}

<Picture name="two-forms" />

The blueprint asks candidates to review a depreciation and amortization schedule against its source data and to resolve the discrepancies that tax software flags. A reviewer ties each addition to its invoice and placed-in-service date, checks every class, convention, and election against the rules in this chapter, and agrees the schedule to Form 4562 and the return. [How to Review a Depreciation Schedule](./how-to-review-a-depreciation-schedule.md) walks through that review, and [Review Exercise: Depreciation Schedule](./reviewing-a-depreciation-schedule.md) works a full exercise with planted errors, software messages, and a worked solution.

---

## Summary {/* #summary */}

| Topic | Key Rule |
|---|---|
| MACRS methods | 200% declining balance for 3- to 10-year property; 150% declining balance for 15- and 20-year property (except 15-year qualified improvement property, which uses straight-line); straight-line for 27.5- and 39-year real property |
| Half-year convention | Default for all property except 27.5- and 39-year real property |
| Mid-quarter convention | Required when more than 40% of the year's basis in property other than 27.5- and 39-year real property is placed in service in the fourth quarter |
| Mid-month convention | Real property |
| Bonus depreciation | 100% for eligible property acquired and placed in service after January 19, 2025; no dollar or income limit; election out by class |
| Qualified production property | Elective 100% special depreciation allowance for generally new U.S. nonresidential real property used integrally in manufacturing, production, or refining (construction after January 19, 2025 and before 2029; placed in service before 2031); excludes offices and retail food/beverage facilities; 10-year change-of-use recapture |
| Section 179 | Elective; dollar cap with phase-out (\$2,560,000 cap / \$4,090,000 phase-out for 2026; \$2,640,000 / \$4,230,000 for 2027; heavy SUV cap \$32,000 for 2026, \$33,100 for 2027); limited to active business income |
| Order | Section 179, then bonus, then MACRS |
| Listed property | 50% or less business use requires ADS straight-line; passenger auto caps apply |
| Section 197 | 15-year straight-line amortization |
| Domestic research costs | Deductible currently (or elect 60-month amortization); foreign research amortized over 15 years from year's midpoint |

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

Taylor, a sole proprietor, places four assets in service in 2026. Which of the following must she depreciate under the Alternative Depreciation System?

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

In 2026, Panda Industries places in service \$200,000 of new 5-year equipment in May and an office building, with a basis of \$1,560,000 not counting the land, in November. It has no other acquisitions, elects out of bonus depreciation, and makes no Section 179 election. The first-year MACRS rate for the equipment is 20% under the half-year convention and 25% under the mid-quarter convention. Computing the building's depreciation directly, what is Panda's total 2026 depreciation?

- [o] \$45,000
  > The 40% test leaves out 27.5- and 39-year real property, so the half-year convention applies to the equipment, \$200,000 × 20% = \$40,000. The building gets 1.5 months: \$1,560,000 ÷ 39 × 1.5/12 = \$5,000.
- \$46,667
  > This gives the building all of November and December. Under the mid-month convention, a building placed in service in November gets only half of November.
- \$55,000
  > This applies the mid-quarter convention to the equipment because the building went into service in the fourth quarter. The 40% test leaves out 27.5- and 39-year real property, so the building does not count.
- \$60,000
  > This applies the half-year convention to the building, \$40,000 × 6/12. Real property uses the mid-month convention.

The mid-quarter convention applies only if more than 40% of the year's depreciable basis in property other than 27.5- and 39-year real property is placed in service in the fourth quarter; the building is 39-year property and does not enter the test. All of the property that does enter it, the equipment, went into service in May, so the half-year convention applies: \$200,000 × 20% = \$40,000. The building is 39-year property under the mid-month convention: a full year's depreciation is \$1,560,000 ÷ 39 = \$40,000, and half of November plus December, 1.5 months, gives \$5,000. The total is \$45,000.

```drawing
id: FIG-REG-00931
# The November building stays out of the 40% test
text: A table. Placed in service, Equipment: May; Building: November. In the 40% test?, Equipment: Yes; Building: No. Convention, Equipment: Half-year; Building: Mid-month. 2026 depreciation, Equipment: $40,000; Building: $5,000.
table | Equipment | Building
- Placed in service | May | November
- In the 40% test? | Yes | __=yellow No__
- Convention | Half-year | Mid-month
- (total) 2026 depreciation | $40,000 | $5,000
[phone]
table | Equipment | Building
- In service | May | November
- In the test? | Yes | __=yellow No__
- Convention | Half-year | Mid-month
- (total) 2026 | $40,000 | $5,000
```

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

```drawing
id: FIG-REG-00932
# The election out reaches one class only
text: Bars to compare. Computers, 5-year property: $40,000: $40,000 (bonus). Furniture, 7-year property: $70,000: $10,003 (MACRS) and $59,997 (later years).
stack max=70000 Computers, 5-year property: $40,000
- green 40000 $40,000 ;; Bonus
stack max=70000 Furniture, 7-year property: $70,000
- green 10003 $10,003 ;; MACRS
- (hatch) 59997 $59,997 ;; Later years
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00337">

In April 2026, Polar Co., which has ample business income, buys a new SUV with a gross vehicle weight rating of 6,800 pounds for \$75,000, its only acquisition that year, and uses it only for business. Polar elects the largest Section 179 expense allowed for such an SUV, \$32,000, and elects out of bonus depreciation. The first-year MACRS rate for 5-year property is 20% under the half-year convention. What is Polar's total 2026 deduction for the SUV?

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

In January 2024, Cub Records bought the assets of another label, including a customer list and goodwill. In 2026, the customer list becomes worthless, and Cub abandons it when its adjusted basis is \$150,000. Cub still owns the goodwill. How should Cub treat the list's \$150,000 adjusted basis?

- [o] Add it to the basis of the goodwill
  > When one Section 197 intangible is disposed of while others from the same acquisition are kept, the loss is not deductible and is added to the basis of the intangibles kept.
- Deduct it as a capital loss in 2026
  > No loss of any character is allowed on one Section 197 intangible while Cub keeps others acquired in the same purchase.
- Deduct it as an ordinary loss in 2026
  > No loss is allowed on disposing of one Section 197 intangible while others acquired in the same transaction are kept.
- Never recover it through any deduction
  > The basis is not lost. It is added to the goodwill's basis and recovered through the goodwill's amortization or a later disposition.

Section 197 intangibles acquired together are treated as a package. If one is sold, abandoned, or becomes worthless while others from the same transaction are kept, the loss is not recognized; it is added to the basis of the intangibles kept. Cub adds the list's \$150,000 adjusted basis to the goodwill, which keeps amortizing over the rest of its 15-year period. Had Cub disposed of all the intangibles from the purchase, it could have deducted the remaining basis.

```drawing
id: FIG-REG-00933
# The list goes, and its basis stays with the goodwill
text: A timeline. A period: The list. A period: Goodwill. In 2026: The list's $150,000 joins the goodwill. End of 2038.
timeline 2024..2039 pad=0
- span gray row=1 2024..2026.5 The list
- span green row=2 2024..2039 Goodwill
- 2026.5 w=520 In 2026 ;; The list's $150,000 joins the goodwill
- 2039 w=340 End of 2038
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00339">

In 2024, Bear Co., a calendar-year C corporation, paid \$400,000 of domestic research costs and began amortizing them over 5 years from the midpoint of 2024. For 2025, its first tax year beginning after 2024, Bear elected to deduct the unamortized balance ratably over two years. In 2026, Bear pays \$250,000 of new domestic research costs, which it deducts currently. What is Bear's 2026 deduction for the research costs paid in 2024?

- \$0
  > This assumes Bear deducted the whole balance in 2025. That was the other choice; Bear elected to spread the balance over 2025 and 2026.
- \$80,000
  > This continues the 5-year amortization, \$400,000 ÷ 5. Bear elected to accelerate the unamortized balance instead.
- \$160,000
  > This takes a full year of amortization for 2024, leaving \$320,000. Amortization started at the midpoint of 2024, so only \$40,000 was deducted that year.
- [o] \$180,000
  > The unamortized balance at the start of 2025 was \$400,000 - \$40,000 = \$360,000, deducted ratably over 2025 and 2026: \$180,000 a year.

Domestic research costs paid in 2022 through 2024 had to be capitalized and amortized over 5 years from the midpoint of the year they were paid, so Bear deducted \$400,000 ÷ 5 × 1/2 = \$40,000 for 2024. For its first tax year beginning after 2024, a taxpayer may deduct the unamortized balance all at once or spread it over that year and the next. Bear's balance was \$360,000, so it deducts \$180,000 in 2025 and \$180,000 in 2026. The \$250,000 of new 2026 domestic research costs is deducted separately under OBBBA.

```drawing
id: FIG-REG-00934
# Two equal halves of what 2024 left
text: A bar. The 2024 research: $400,000: $40,000 (2024), $180,000 (2025) and $180,000 (2026).
stack max=400000 The 2024 research: $400,000
- gray 40000 $40,000 ;; 2024
- gray 180000 $180,000 ;; 2025
- green 180000 $180,000 ;; 2026
```

</MultipleChoice>
