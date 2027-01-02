---
uid: reg-sole-proprietorship
description: "Schedule C income and deductions, self-employment tax, the QBI deduction, and hobby losses. Free REG chapter with practice questions."
---

# Sole Proprietorship

<Picture name="karen" />

A **sole proprietorship** is the default form for a business with one individual owner who has not formed a separate legal entity. Legally and for federal income tax, the owner and the business are the same person: there is no separate return, and the business's income and expenses go straight onto the owner's Form 1040.

That simplicity makes the sole proprietorship the baseline against which the exam compares partnerships, LLCs, and corporations. This chapter covers Schedule C reporting, the deductions that are limited or disallowed, self-employment tax, the business interest limit, and how losses and hobby rules apply. A single-member LLC that has not elected corporate treatment is taxed exactly the same way.

It is also very common. About 30.5 million individual returns for 2023, almost one in five, had a profit or loss from a sole proprietorship. Together, [those businesses](https://www.irs.gov/pub/irs-pdf/p4801.pdf) took in about \$2.0 trillion, and about \$377 billion of profit was left after their expenses. Only that profit is taxed, so much of this chapter is about which expenses count.

## Core legal and tax profile {/* #core-legal-and-tax-profile */}

- **Owner:** One individual.
- **Liability:** Unlimited personal liability for business debts and lawsuits.
- **Federal return:** None for the business. Activity is reported on **Schedule C** of the owner's Form 1040.
- **Tax character:** Income, deductions, gains, and losses belong directly to the owner.

---

## Schedule C reporting {/* #schedule-c-reporting */}

All business income and deductible expenses go on **Schedule C (Profit or Loss From Business)**. Net profit flows to Schedule 1 of Form 1040 and is also the starting point for self-employment tax on **Schedule SE**.

```drawing
id: FIG-REG-00215
# One profit, taxed in two ways
text: A tree. The net profit on Schedule C goes to Form 1040, through Schedule 1, for the income tax, and to Schedule SE for the self-employment tax.
slide: reg/10.3/profit/2
tree
- Schedule C ;; Net profit
  - Form 1040 ;; Income tax
  - Schedule SE ;; Self-employment tax
```

### Accounting methods {/* #accounting-methods */}

A sole proprietor may generally use either the **cash method** (reporting income when received and expenses when paid) or the **accrual method** (reporting income when earned and expenses when incurred). A business that maintains **inventory** generally must use the accrual method for purchases and sales unless it meets the **small business gross receipts test**: average annual gross receipts for the prior three tax years of **\$32,000,000 or less for 2026** (**\$33,000,000 or less for 2027**). A qualifying small business may use the cash method even if it holds inventory.

### Income {/* #income */}

<Picture name="dentist" />

Gross receipts include sales (less returns and allowances), fees for services, the fair market value of goods or services received in barter, interest on business accounts, and recoveries of amounts deducted in earlier years. All of it is income whether or not a payor issues an information return. For payments made after 2025, the threshold for a business to file Form 1099-NEC or 1099-MISC rose from \$600 to \$2,000 (indexed for inflation after 2026, to \$2,100 for payments made in 2027), and payment platforms file Form 1099-K only when a seller has more than \$20,000 of payments and more than 200 transactions. Fewer forms do not mean less income: a return preparer still reconciles gross receipts to the owner's own records.

<MultipleChoice id="MCQ-REG-00672">

Sarah operates Polar Co., a consulting business, as a sole proprietorship. Her 2026 records show the following receipts:

| Item | Amount |
|---|---:|
| Fees reported to her on Forms 1099-NEC | \$60,000 |
| Fees from small clients that issued no Form 1099 | 30,000 |
| Office furniture a client gave her in exchange for consulting services, at fair market value | 4,000 |
| Refund of business insurance premiums she deducted on her 2025 Schedule C, which reduced her 2025 tax | 1,000 |
| Proceeds of a bank loan to the business | 10,000 |

What total amount must Sarah include in gross income for 2026 from these items?

- \$65,000
  > This leaves out the fees from clients that issued no Form 1099. Income is taxable whether or not a payor files an information return.
- \$91,000
  > This leaves out the furniture received in barter. Goods or services received for services are income at their fair market value.
- \$94,000
  > This leaves out the insurance refund. A recovery of an amount deducted in an earlier year, where the deduction reduced tax, is income when it is recovered.
- [o] \$95,000
  > All of the fees, the \$4,000 fair market value of the furniture, and the \$1,000 recovery are income. Only the loan proceeds, which Sarah must repay, are excluded.

Sarah's gross income from these items is \$60,000 + \$30,000 of fees, \$4,000 for the furniture received in barter, and the \$1,000 recovery of premiums she deducted in 2025, a total of \$95,000. Fees are income whether or not a client issued a Form 1099, and the higher reporting threshold for 2026 does not change that. The \$10,000 of loan proceeds is not income, because it comes with an obligation to repay.

```drawing
id: FIG-REG-01172
# Everything that came in is income, except the loan
text: A bar. What Polar Co. received: $105,000: $65,000 (fees on a form, furniture, refund), $30,000 (fees with no form) and $10,000 (loan).
stack max=105000 What Polar Co. received: $105,000
- gray 65000 $65,000 ;; Fees on a form, furniture, refund
- green 30000 __$30,000__ ;; Fees with no form
- (hatch) 10000 $10,000 ;; Loan
```

</MultipleChoice>

### Deductible business expenses {/* #deductible-business-expenses */}

Expenses that are **ordinary and necessary** for the business are deductible on Schedule C:

| Expense | Deductibility |
|---------|--------------|
| Advertising, office rent, supplies, business insurance | Fully deductible |
| Employee wages and salaries | Deductible if reasonable |
| Depreciation | MACRS, with §179 and bonus depreciation available |
| Home office | If the space is used regularly and exclusively for the business |
| Business travel away from home | Transportation and lodging fully deductible; meals 50% |
| Vehicle expenses | Actual costs or the standard mileage rate |
| Health insurance for the owner | Not on Schedule C; deducted as an adjustment to income instead |

<MultipleChoice id="MCQ-REG-00673">

Jamie operates Bear Co. as a sole proprietorship. In 2026 she pays the following amounts:

| Item | Amount |
|---|---:|
| Office supplies | \$3,000 |
| Airfare and hotel for a trip to an out-of-town trade show | 2,000 |
| Her meals on the trade show trip | 400 |
| Expenses of a home office she uses regularly and exclusively as her principal place of business | 1,500 |
| Health insurance premiums for herself | 6,000 |

What amount may Jamie deduct on Schedule C for these items?

- \$5,200
  > This leaves out the home office. Space in the home used regularly and exclusively as the principal place of business qualifies, so its \$1,500 of expenses is deductible.
- \$6,500
  > This disallows the travel meals entirely. Meals while traveling away from home on business are 50% deductible, so \$200 of the \$400 counts.
- [o] \$6,700
  > Supplies (\$3,000), airfare and hotel (\$2,000), half of the travel meals (\$200), and the home office (\$1,500) are deductible on Schedule C.
- \$12,700
  > This adds the owner's health insurance. A self-employed owner deducts her own health insurance as an adjustment to income, not on Schedule C.

Jamie deducts \$3,000 + \$2,000 + (50% × \$400) + \$1,500 = \$6,700 on Schedule C. Her \$6,000 of health insurance premiums is deductible too, but as an adjustment to income on Schedule 1, so it reduces her AGI without reducing Schedule C net profit or her self-employment tax.

```drawing
id: FIG-REG-01173
# The return has two places for these costs
text: Schedule C: $6,700: Supplies; Airfare and hotel; Half of her meals; Home office. Schedule 1: $6,000: Her own health insurance; Not in net profit, so it does not lower SE tax.
buckets
- Schedule C: $6,700
  - Supplies
  - Airfare and hotel
  - Half of her meals
  - Home office
- Schedule 1: $6,000
  - Her own health insurance
  - __Not in net profit__, so it does not lower SE tax
```

</MultipleChoice>

#### Business travel {/* #business-travel */}

<Picture name="beach-hotel" />

Travel is a business expense when the owner has to be away from home overnight for the business. Trips often mix work with a few days of vacation, and then the first question is what the trip is **mainly** for. How the days are spent is an important part of the answer.

- **Mainly for business.** The whole cost of getting there and back is deductible. Hotels are deductible for the nights of work, and meals on those days at 50%. What the extra personal days cost is not.
- **Mainly personal.** None of the cost of getting there and back is deductible. Costs at the destination that belong to the business, such as a day's fee for a trade show, still are.

These are the rules for a trip inside the United States. A trip abroad that lasts more than a week, with a quarter or more of the days spent on personal matters, may need its airfare divided between the two.

> **Example:** Elena paints signs as a sole proprietor. She flies to another city for \$600, works at a trade show for four days, and then stays two more days at the beach. The hotel is \$200 a night. The trip is mainly for business, so she deducts the whole \$600 airfare and four nights of the hotel, \$800, for a total of \$1,400. The two nights at the beach, \$400, are personal. Had she worked for two days and spent four at the beach, the trip would be mainly personal, and none of the airfare would be deductible.

```drawing
id: FIG-REG-01418
# The work days carry the whole flight
text: A bar of the $1,800 that Elena pays for a trip with four days of work and two at the beach. She deducts the $600 airfare and $800 for four nights of the hotel. The other two nights, $400, are not deductible.
slide: reg/10.9/trip/2
stack max=1800 Elena's trip: $1,800
- green 600 $600 ;; Airfare, both ways
- green 800 $800 ;; Hotel, four nights of work
- (hatch) 400 $400 ;; Two nights at the beach
```

#### Using a car for business {/* #using-a-car-for-business */}

Driving from home to a regular workplace is **commuting**, a personal cost, however long the drive is. Driving between two workplaces or from a workplace to a client is business. When the owner's home is the principal place of business, as with a qualifying home office, the drive from home to a client is business too.

There are two ways to measure the deduction:

- **Actual costs.** Add up gas, oil, repairs, insurance, registration, and depreciation for the year, and deduct the share that the business miles are of all the miles.
- **The standard mileage rate.** Multiply the business miles by the IRS's rate for the year. For 2026 there are [two rates](https://www.irs.gov/tax-professionals/standard-mileage-rates): 72.5 cents a mile from January through June, and 76 cents a mile from July through December. The rate already covers gas, repairs, insurance, and depreciation, so none of those is added to it. For a car that the owner has bought, the rate has to be chosen in the first year the car is used in the business. In later years the owner may switch to actual costs.

Parking and tolls on business trips are deductible on top of either method.

> **Example:** In 2026 Elena drives 10,000 miles, of which 4,000 are for business, half of them in each half of the year. Her actual costs, with depreciation, are \$8,000. Under the actual cost method she deducts 4,000 / 10,000 = 40% of them, or \$3,200. The standard mileage rate would give her 2,000 × \$0.725 + 2,000 × \$0.76 = \$1,450 + \$1,520 = \$2,970.

#### Home office deduction {/* #home-office-deduction */}

The table above allows a home office used regularly and exclusively for the business. The space must also be one of three kinds of place: the owner's principal place of business, which includes a room where the owner does the business's administrative and management work if there is no other fixed location for it; a place where the owner regularly meets clients; or a separate structure, such as a detached studio, used in connection with the business. The owner then chooses between two methods each year.

<RealExample logos="etsy" title="Home businesses on Etsy">

Running a business from home is not enough by itself. In an October 2024 survey of its sellers in six countries, [Etsy](https://investors.etsy.com/_assets/_00ce1b62c9dddcc346d8c8749d03c62f/etsy/db/1016/10068/pdf/ETSY+12.31.2025+10K.pdf) found that 97% ran their business from home, and 89% were a business of one. For any of them who file a Schedule C, the deduction still depends on the space:

```drawing
id: FIG-REG-00216
# Is there a home office deduction?
text: Three questions about the space. Is it used only for the business? Is it used regularly? Is it the main place of business, a place to meet clients, or a separate building? A no to any of them means no deduction. Three yeses allow it.
slide: reg/10.3/home
stairs
- Is it used only // for the business? | No > No deduction
- Is it used // regularly? | No > No deduction
- Is it one of the three // kinds of place? | No > No deduction
- (end) A home office // deduction
```

</RealExample>

<Picture name="studio-house" />

The **simplified method** allows \$5 per square foot of office space, up to 300 square feet, for a maximum of \$1,500. It replaces the actual expenses of the home, including depreciation, so an owner who itemizes deducts all of the mortgage interest and real estate taxes on Schedule A.

The **regular method** deducts the business percentage (the office's square feet over the home's) of the actual expenses, on Form 8829, in a set order: first the business share of mortgage interest and real estate taxes, then operating expenses such as utilities, insurance, and repairs, and last depreciation on the home. Operating expenses and depreciation are allowed only up to the business's gross income less the business share of interest and taxes and the business's other expenses, and any amount disallowed carries forward to the next year. The simplified method has a similar income limit, but an amount it disallows is lost.

> **Example:** Jamie's office is 200 of her home's 2,000 square feet. Under the simplified method she deducts 200 × \$5 = \$1,000. Under the regular method she would deduct 10% of her mortgage interest, real estate taxes, utilities, insurance, and depreciation, subject to the income limit.

<MultipleChoice id="MCQ-REG-00674">

Sarah operates Polar Co. as a sole proprietorship. She uses 400 square feet of her 2,000-square-foot home regularly and exclusively as her principal place of business. For 2026, she pays mortgage interest of \$12,000, real estate taxes of \$6,000, and utilities and insurance of \$4,000 on the home, and Polar Co.'s gross income is far above its expenses. If Sarah uses the simplified method, what home office deduction may she take on Schedule C?

- [o] \$1,500
  > The simplified method allows \$5 per square foot for up to 300 square feet. Sarah's office is larger, so she deducts the \$1,500 maximum.
- \$2,000
  > This applies \$5 to all 400 square feet. The simplified method counts no more than 300 square feet.
- \$4,400
  > This applies the regular method's 20% business percentage to the home's expenses. The simplified method replaces those actual expenses with a flat rate.
- \$5,100
  > This adds the business share of the mortgage interest and real estate taxes (20% × \$18,000) to the simplified amount. Under the simplified method, those go on Schedule A instead.

The simplified method allows \$5 per square foot of office space, counting no more than 300 square feet: \$5 × 300 = \$1,500. It takes the place of the actual home expenses, including depreciation, so Sarah deducts none of the interest, taxes, utilities, or insurance on Schedule C. If she itemizes, she deducts all of the mortgage interest and real estate taxes on Schedule A.

```drawing
id: FIG-REG-01174
# The flat rate stops at 300 square feet
text: A bar. Sarah's office: 400 square feet: 300 (at $5: a $1,500 deduction) and 100 (not counted).
stack max=400 Sarah's office: 400 square feet
- green 300 300 ;; At $5: a $1,500 deduction
- (hatch) 100 100 ;; Not counted
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00675">

Ana runs a bookkeeping business as a sole proprietorship from a home office that qualifies for the deduction, and she uses the regular method. For 2026, the business's gross income is \$6,000, and its expenses other than the home office are \$3,500. The business share of her home expenses is as follows:

| Expense | Business share |
|---|---:|
| Mortgage interest and real estate taxes | \$2,000 |
| Utilities, insurance, and repairs | 1,000 |
| Depreciation on the home | 1,500 |

What home office deduction may Ana take for 2026, and what amount carries forward to 2027, respectively?

- \$2,500; \$0
  > This applies the income limit but treats the disallowed amounts as lost, which is the simplified method's rule. Under the regular method, they carry forward.
- [o] \$2,500; \$2,000
  > The interest and taxes (\$2,000) come first. Only \$500 of income is left for the rest, so \$500 of operating expenses is allowed, and \$500 of operating expenses and \$1,500 of depreciation carry forward.
- \$3,000; \$1,500
  > This allows all of the operating expenses and limits only the depreciation. Operating expenses are also limited by the remaining income, and only \$500 remains.
- \$4,500; \$0
  > This ignores the income limit. Operating expenses and depreciation cannot create or increase a loss from the business.

The limit for operating expenses and depreciation is the business's gross income less its other expenses and the business share of interest and taxes: \$6,000 - \$3,500 - \$2,000 = \$500. Ana deducts the \$2,000 of interest and taxes, then \$500 of the \$1,000 of operating expenses, and no depreciation, for a deduction of \$2,500 that brings the business to zero. The remaining \$500 of operating expenses and \$1,500 of depreciation, \$2,000 in all, carry forward to 2027.

```drawing
id: FIG-REG-01175
# Home office costs take only the income that is left
text: Bars to compare. Gross income: $6,000: $3,500 (other expenses), $2,000 (interest, taxes) and $500 (left). Home office costs: $4,500: $2,000 (interest, taxes), $500 (utilities) and $2,000 (carried to 2027).
stack max=6000 Gross income: $6,000
- gray 3500 $3,500 ;; Other expenses
- dark 2000 $2,000 ;; Interest, taxes
- green 500 $500 ;; Left
stack max=6000 Home office costs: $4,500
- dark 2000 $2,000 ;; Interest, taxes
- green 500 $500 ;; Utilities
- (hatch) 2000 __$2,000__ ;; Carried to 2027
```

</MultipleChoice>

### Business meals and entertainment {/* #business-meals-and-entertainment */}

Business meals are **50% deductible** when the meal has a clear business purpose, is not lavish, and the owner or an employee is present.

| Scenario | Deductible % |
|----------|-------------|
| Meal with a client or customer | **50%** |
| Meals while traveling away from home on business | **50%** |
| Holiday party or picnic for all employees | **100%** |
| Meals provided on the business premises for the employer's convenience (starting in 2026) | **0%** |
| Entertainment (sporting events, golf, concerts) | **0%** |
| Personal meals | **0%** |

Starting in 2026, meals an employer provides for its own convenience or through an on-site eating facility are no longer deductible at all, even though employees may still exclude them from income. Meals sold to customers are an exception.

> **Example:** Jamie operates Bear Co. as a sole proprietorship and spends \$2,400 on business lunches with clients during the year. She deducts \$1,200 (50% × \$2,400) on Schedule C. The other \$1,200 is nondeductible.

<MultipleChoice id="MCQ-REG-00676">

Jamie operates Bear Co. as a sole proprietorship. In 2026 she pays the following, each with a clear business purpose, properly documented, and not lavish:

| Item | Amount |
|---|---:|
| Meals with clients, with Jamie present | \$3,000 |
| Meals while traveling away from home on business | 1,200 |
| Holiday party for all employees | 2,500 |
| Tickets to basketball games for clients | 800 |
| Lunches provided to employees on the premises for Bear Co.'s convenience | 1,000 |

What total amount may Jamie deduct for these items on Schedule C?

- [o] \$4,600
  > Half of the client meals (\$1,500) and travel meals (\$600), plus the full \$2,500 for the holiday party. The tickets are entertainment and the on-premises lunches are disallowed from 2026, so both are \$0.
- \$5,000
  > This deducts half of the basketball tickets as if they were meals. Entertainment is not deductible at all, even with a business purpose.
- \$5,100
  > This deducts half of the on-premises lunches, the rule through 2025. Starting in 2026, meals an employer provides on its premises for its own convenience are not deductible.
- \$7,700
  > This deducts every meal in full and excludes only the tickets. Client and travel meals are 50% deductible, and the on-premises lunches are not deductible at all.

Client meals and meals while traveling are 50% deductible: \$1,500 + \$600 = \$2,100. A holiday party for all employees is fully deductible: \$2,500. Entertainment, such as sports tickets for clients, is never deductible, and from 2026 meals provided on the premises for the employer's convenience are not deductible either. The deduction is \$2,100 + \$2,500 = \$4,600.

```drawing
id: FIG-REG-01176
# Half, all, or nothing
text: Half: Meals with clients: $1,500 of $3,000; Meals on trips: $600 of $1,200. All: Party for all employees: $2,500. Nothing: Basketball tickets; Lunches on the premises, from 2026.
buckets
- Half
  - Meals with clients: $1,500 of $3,000
  - Meals on trips: $600 of $1,200
- All
  - Party for all employees: $2,500
- Nothing
  - Basketball tickets
  - Lunches on the premises, from 2026
```

</MultipleChoice>

#### Business gifts and recordkeeping {/* #business-gifts-and-recordkeeping */}

<Picture name="gift" />

Gifts to clients and customers are deductible, but only up to \$25 per recipient per year, however many gifts the recipient receives. Costs incidental to a gift, such as engraving, packaging, and shipping, do not count toward the \$25. Items that cost \$4 or less, have the business's name permanently imprinted, and are handed out widely, such as pens or calendars, are not treated as gifts at all and are fully deductible, as are signs and display racks given to a retailer to use on its premises.

Travel, gifts, and the use of a car also face strict substantiation rules. The owner needs adequate records, such as a log or account book kept at or near the time, showing the amount, the time and place, and the business purpose (for a gift, also the business relationship with the recipient). A receipt or other documentary evidence is also required for every lodging expense and for any other expense of \$75 or more. An estimate made later, however reasonable, does not meet these rules, and an expense that fails them is not deductible at all.

> **Example:** Jamie sends each of 20 clients a holiday gift basket that costs \$40, plus \$6 to ship it. She deducts \$25 + \$6 = \$31 per client, or \$620.

```drawing
id: FIG-REG-00217
# Only the gift itself has a limit
text: A bar of the $46 that Jamie spends on each client. She deducts $25 of the basket's $40 cost and all $6 of the shipping. The other $15 of the basket is not deductible.
slide: reg/10.3/costs/4
stack max=46 One client's basket: $40, and $6 to ship it
- green 25 $25 ;; The limit for the gift
- green 6 $6 ;; Shipping
- (hatch) 15 $15 ;; Not deducted
```

<MultipleChoice id="MCQ-REG-00677">

Jamie operates Bear Co. as a sole proprietorship. In December 2026 she gives each of 10 clients a gift basket that costs \$60 and ships each basket for \$8. She also gives each of the same 10 clients a \$30 restaurant gift card. Separately, she hands out 300 wall calendars with Bear Co.'s name imprinted on them, which cost \$3 each. What amount may Jamie deduct for these items?

- \$1,005
  > This applies a single \$25 limit to all of the client gifts together. The limit is \$25 for each recipient, so each of the 10 clients supports its own \$25.
- \$1,150
  > This counts the shipping toward the \$25 limit. Incidental costs such as shipping and packaging are deductible in addition to the \$25.
- [o] \$1,230
  > Each client's gifts are limited to \$25, plus the \$8 of shipping: \$33 × 10 = \$330. The imprinted calendars are fully deductible: \$900.
- \$1,880
  > This deducts every gift in full. Gifts to each client are limited to \$25 a year, however many the client receives.

Business gifts are deductible up to \$25 per recipient per year. Each client received \$90 of gifts (\$60 + \$30), so each supports a \$25 deduction, plus the \$8 of shipping, which is an incidental cost outside the limit: 10 × \$33 = \$330. The calendars cost \$4 or less, carry the business's name, and were handed out widely, so they are not gifts at all, and all \$900 is deductible. Jamie deducts \$330 + \$900 = \$1,230.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00678">

Sarah operates Polar Co. as a sole proprietorship. Each log entry described below was made when the expense was paid. Which of the following 2026 expenses is adequately substantiated for a deduction?

- A \$180 hotel bill on a business trip, logged but with no receipt
  > Lodging requires a receipt or other documentary evidence, whatever its amount, so a log entry alone is not enough.
- Business miles estimated at year end, with no mileage log
  > Car expenses need records made at or near the time showing the miles, dates, places, and business purpose. A later estimate is not enough, however reasonable.
- A \$120 airline receipt, with no record of the trip's purpose
  > The receipt shows the amount, time, and place, but travel also requires a record of its business purpose.
- [o] A \$60 cab fare on a business trip, logged with its purpose
  > An expense under \$75, other than lodging, needs no receipt. A log made at the time showing the amount, date, place, and business purpose substantiates it.

Travel, gifts, and car expenses need adequate records, made at or near the time, of the amount, the time and place, and the business purpose. A receipt is also required for all lodging and for any other expense of \$75 or more. The \$60 cab fare, logged when it was paid, meets every requirement. The hotel bill lacks a receipt, the mileage lacks records made at the time, and the airfare lacks a business purpose, so none of them is deductible.

```drawing
id: FIG-REG-01177
# Each record but one fails a test
text: Questions in order. Was it recorded at or near the time? If no: Miles estimated at year end. Does the record show a business purpose? If no: The $120 airline ticket. Is there a receipt, if it needs one? If no: The $180 hotel: lodging needs one. At the end: The $60 cab fare.
fork
- Was it recorded at or near the time? | No > Miles estimated at year end
- Does the record show a business purpose? | No > The $120 airline ticket
- Is there a receipt, if it needs one? | No > The $180 hotel: lodging needs one
- (end) The $60 cab fare
```

</MultipleChoice>

---

## Bad debts {/* #bad-debts */}

A business bad debt is an **ordinary deduction** when a specific receivable becomes wholly or partly worthless. Only an **accrual-method** taxpayer can deduct a bad debt from an uncollected sale or fee, because only an accrual-method taxpayer has already included the revenue in income.

| Accounting Method | Bad Debt Deduction for Uncollected Receivables? |
|-------------------|-------------------|
| **Accrual** | Yes, when the specific receivable becomes worthless |
| **Cash** | No; the income was never reported, so the receivable has no basis |

> **Example:** Sarah operates Polar Co. on the accrual method. She bills a client \$8,000 and includes it in income. When the client goes bankrupt and the receivable becomes worthless, she deducts \$8,000 as a business bad debt on Schedule C. A cash-method owner in the same situation would deduct nothing, because the \$8,000 was never income.

<Picture name="wallet" />

A **loan** is different from an unpaid bill. When the owner lends cash for a business reason, such as an advance to a supplier, customer, or employee, the cash itself is the basis, so a loan that becomes worthless is a business bad debt under **either** method. A personal loan to a friend or relative that goes bad is a **nonbusiness bad debt**: it is deductible only when it is wholly worthless, and only as a **short-term capital loss** on the owner's Schedule D, never on Schedule C.

<MultipleChoice id="MCQ-REG-00679">

Sarah operates Polar Co. as a sole proprietorship and uses the cash method. During 2026, three amounts owed to her become wholly worthless:

| Item | Amount |
|---|---:|
| Fee billed to a client for services, never collected | \$8,000 |
| Cash Sarah lent to a key supplier to keep it in business | 5,000 |
| Cash Sarah lent to her cousin to buy a car, under a written note | 1,000 |

What amount may Sarah deduct as a business bad debt on Schedule C for 2026?

- \$0
  > This applies the cash-method rule for unpaid bills to the supplier loan as well. A cash-method owner cannot deduct an unpaid fee, but a loan of cash has basis and is deductible under either method.
- [o] \$5,000
  > The loan to the supplier was made for a business reason and has a \$5,000 basis, so it is a business bad debt. The fee was never income, and the loan to the cousin is personal.
- \$6,000
  > This adds the loan to Sarah's cousin. A personal loan is a nonbusiness bad debt, deductible only as a short-term capital loss on Schedule D.
- \$13,000
  > This adds the uncollected fee. A cash-method owner never included the fee in income, so it has no basis and produces no deduction.

A bad debt deduction requires basis. The \$8,000 fee was never reported as income under the cash method, so it has none. The \$5,000 lent to the supplier came out of Sarah's pocket for a business purpose, so it is a business bad debt, deducted as an ordinary loss on Schedule C. The \$1,000 loan to her cousin is a nonbusiness bad debt: because it is wholly worthless, Sarah reports a \$1,000 short-term capital loss on Schedule D, not a Schedule C deduction.

```drawing
id: FIG-REG-01178
# First a basis, then a business reason
text: Questions in order. Does Sarah have a basis in the debt? If no: The $8,000 fee: never in income. Was the loan made for the business? If no: Her cousin: a $1,000 capital loss. At the end: The supplier: $5,000 on Schedule C.
fork
- Does Sarah have a basis in the debt? | No > The $8,000 fee: never in income
- Was the loan made for the business? | No > Her cousin: a $1,000 capital loss
- (end) The supplier: $5,000 on Schedule C
```

</MultipleChoice>

---

## Business interest expense limitation {/* #business-interest-expense-limitation */}

**Section 163(j)** limits the deduction for business interest expense to:

$$
\text{Business interest income} + 30\% \times \text{Adjusted taxable income (ATI)}
$$

For tax years beginning after 2024, **ATI** is again computed before depreciation, amortization, and depletion, a measure much like EBITDA, which makes the 30% limit more generous for capital-intensive businesses. Disallowed interest carries forward indefinitely. The limit applies at the owner level for a sole proprietorship.

Most sole proprietorships are exempt. A business whose average annual gross receipts for the prior three years do not exceed an indexed threshold (\$32 million for 2026, \$33 million for 2027) is not subject to §163(j).

<MultipleChoice id="MCQ-REG-00680">

Derek operates Grizzly Freight, a trucking business, as a sole proprietorship. Its average annual gross receipts for the prior three years are \$40 million, above the \$32 million threshold for 2026. For 2026, before deducting any business interest expense, the business has \$300,000 of taxable income, computed after \$200,000 of depreciation and including \$20,000 of business interest income. Its business interest expense is \$250,000. What amount of business interest expense may Derek deduct for 2026?

- \$104,000
  > This computes ATI after depreciation, the rule for 2022 through 2024. For tax years beginning after 2024, depreciation is added back, so ATI is \$480,000.
- \$144,000
  > This is 30% of ATI alone. The limit also allows interest expense up to the business's \$20,000 of business interest income.
- [o] \$164,000
  > ATI is \$300,000 - \$20,000 + \$200,000 = \$480,000. The limit is the \$20,000 of business interest income plus 30% × \$480,000, or \$164,000.
- \$250,000
  > This deducts all of the interest, as if the small business exemption applied. Grizzly Freight's average gross receipts exceed the threshold, so §163(j) applies.

ATI starts with taxable income before business interest expense, removes business interest income, and, for tax years beginning after 2024, adds back depreciation: \$300,000 - \$20,000 + \$200,000 = \$480,000. The deduction is limited to business interest income plus 30% of ATI: \$20,000 + \$144,000 = \$164,000. The other \$86,000 of interest expense carries forward indefinitely.

```drawing
id: FIG-REG-01179
# What sets the ceiling on Derek's interest deduction
text: Bars to compare. The limit: $164,000: $144,000 (30% of the $480,000 of ATI) and $20,000 (interest income). Interest expense: $250,000: $164,000 (deducted) and $86,000 (carried forward).
stack max=250000 The limit: $164,000
- dark 144000 $144,000 ;; 30% of the $480,000 of ATI
- gray 20000 $20,000 ;; Interest income
stack max=250000 Interest expense: $250,000
- green 164000 __$164,000__ ;; Deducted
- (hatch) 86000 $86,000 ;; Carried forward
```

</MultipleChoice>

---

## Nondeductible expenses {/* #nondeductible-expenses */}

Some expenses are never deductible on Schedule C:

| Expense | Reason |
|---------|--------|
| Personal, living, and family expenses | Not business related |
| Federal income taxes | Specifically disallowed |
| Fines and penalties paid to a government | Public policy |
| Political contributions and most lobbying costs | Specifically disallowed |
| Bribes and kickbacks | Illegal payments |
| Dues to country clubs and social clubs | Specifically disallowed |
| Commuting between home and a regular workplace | Personal expense |
| Life insurance premiums when the owner or family is the beneficiary | Personal expense |

<MultipleChoice id="MCQ-REG-00681">

Jamie operates Bear Co. as a sole proprietorship. In 2026 she pays the following:

| Item | Amount |
|---|---:|
| Rent on Bear Co.'s office | \$24,000 |
| Employer's share of Social Security and Medicare taxes on employees' wages | 3,000 |
| Penalty paid to the state for filing sales tax returns late | 1,500 |
| Dues to a country club where Jamie entertains clients | 4,000 |
| Estimated federal income tax payments on Bear Co.'s profit | 10,000 |

What total amount may Jamie deduct for these items on Schedule C?

- [o] \$27,000
  > Rent (\$24,000) and the employer's payroll taxes (\$3,000) are ordinary and necessary business expenses. The penalty, the club dues, and the federal income tax are not deductible.
- \$28,500
  > This adds the late-filing penalty. Fines and penalties paid to a government are not deductible, even when they arise from running the business.
- \$31,000
  > This adds the country club dues because Jamie uses the club for business. Dues to social and country clubs are specifically disallowed, whatever the business purpose.
- \$37,000
  > This adds the estimated federal income tax payments. Federal income tax is never deductible, even when it is tax on business profit.

Rent and the employer's share of payroll taxes on employees' wages are deductible business expenses: \$24,000 + \$3,000 = \$27,000. The federal income tax on Jamie's profit is specifically disallowed, unlike the payroll taxes Bear Co. owes as an employer. Penalties paid to a government are disallowed on public policy grounds, and dues to country and social clubs are disallowed whatever their business use.

</MultipleChoice>

---

## Self-employment tax {/* #self-employment-tax */}

<Picture name="receipts" />

Net earnings from the business are subject to **self-employment (SE) tax** in addition to income tax. SE tax is the owner's version of both the employer and employee halves of Social Security and Medicare.

1. Start with Schedule C net profit.
2. Multiply by **92.35%**.
3. Apply **12.4%** Social Security (up to the indexed wage base: \$184,500 for 2026, \$192,300 for 2027) and **2.9%** Medicare (no cap).
4. If combined wages and SE income exceed \$200,000 (\$250,000 MFJ), the owner also owes the **0.9%** additional Medicare tax.

The owner deducts **half** of the SE tax as an adjustment to income on Schedule 1, not on Schedule C. Adjustments to income, such as that deduction and the self-employed health insurance deduction, do not reduce net earnings from self-employment, which start from Schedule C net profit.

> **Example:** Marcus operates Salmon Entertainment as a sole proprietorship and has \$120,000 of net profit. His SE earnings are \$120,000 × 92.35% = \$110,820, and his SE tax is \$110,820 × 15.3% = **\$16,955**. He deducts half, \$8,478, as an adjustment to income. See [Other Individual Taxes](../taxation-of-individuals/other-individual-taxes.md) for the full SE tax rules.

```drawing
id: FIG-REG-00218
# SE tax leaves out a small part of the profit
text: A bar of Marcus's $120,000 net profit. SE tax applies to $110,820 of it, which is 92.35%. The other $9,180, or 7.65%, is left out.
slide: reg/10.3/se/2
stack max=120000 Marcus's net profit: $120,000
- green 110820 $110,820 ;; 92.35%: taxed at 15.3%
- gray 9180 $9,180 ;; 7.65%: left out
```

:::info

Self-employment tax is one of the biggest differences between a sole proprietorship and an S corporation. An S corporation owner who works in the business pays payroll taxes only on reasonable **wages**, not on the rest of the profit. A sole proprietor pays SE tax on **all** net earnings.

:::

<MultipleChoice id="MCQ-REG-00682">

Marcus operates Salmon Entertainment as a sole proprietorship. His 2026 Schedule C shows net profit of \$80,000. He also paid \$6,000 of health insurance premiums for himself, which he deducts as an adjustment to income, and he had no wages. The Social Security wage base for 2026 is \$184,500. What amount may Marcus deduct as an adjustment to income for one-half of his self-employment tax?

- \$5,228
  > This reduces net profit by the \$6,000 of health insurance before computing SE tax. The self-employed health insurance deduction is an adjustment to income and does not reduce net earnings from self-employment.
- [o] \$5,652
  > Net earnings are \$80,000 × 92.35% = \$73,880, SE tax is \$73,880 × 15.3% = \$11,304, and half of that is \$5,652.
- \$6,120
  > This applies 15.3% to the full \$80,000 and halves it. SE tax is computed on 92.35% of net profit, because an employee pays no FICA tax on the half the employer pays.
- \$11,304
  > This is the whole SE tax. Only half of it is deductible as an adjustment to income.

Net earnings from self-employment are 92.35% of Schedule C net profit: \$80,000 × 92.35% = \$73,880. That is below the \$184,500 wage base, so the full 15.3% applies: \$73,880 × 15.3% = \$11,304 of SE tax. Marcus deducts half, \$5,652, on Schedule 1. The health insurance premiums are a separate adjustment and do not change the SE tax computation.

</MultipleChoice>

---

## QBI deduction {/* #qbi-deduction */}

Schedule C net profit from a qualified trade or business is **qualified business income**, so a sole proprietor may claim the **Section 199A (QBI)** deduction of up to 20% of it on the same return. **OBBBA** made the 20% QBI deduction permanent. The deduction does not reduce net profit for SE tax purposes. See [Adjustments and Deductions](../taxation-of-individuals/adjustments-and-deductions.md).

### Figuring QBI from Schedule C {/* #figuring-qbi-from-schedule-c */}

<Picture name="insurance" />

For a sole proprietor, qualified business income is not simply Schedule C net profit. It is net profit reduced by the deductions attributable to the business that are taken elsewhere on the return: the deductible half of self-employment tax, the self-employed health insurance deduction, and contributions to a self-employed retirement plan such as a SEP. QBI also leaves out investment items, such as capital gains and interest not earned in the business, and any wages the owner earns as someone else's employee.

Below the taxable income threshold at which the specified service trade or business and W-2 wage limits begin, the deduction is the lesser of 20% of QBI or 20% of taxable income before the QBI deduction, minus net capital gain. The deduction reduces taxable income but not AGI, and it does not reduce self-employment tax.

> **Example:** Jamie's Schedule C shows net profit of \$100,000. She deducts \$7,065 for half of her SE tax and \$4,935 of self-employed health insurance. Her QBI is \$100,000 - \$7,065 - \$4,935 = \$88,000. If her taxable income before the deduction is \$120,000 with no capital gains, her deduction is the lesser of 20% × \$88,000 = \$17,600 or 20% × \$120,000 = \$24,000, so \$17,600.

<MultipleChoice id="MCQ-REG-00683">

Lee's sole proprietorship, Cub Landscaping, has a 2026 Schedule C net profit of \$80,000. Lee deducts \$5,652 for half of his self-employment tax, \$6,348 of self-employed health insurance, and an \$8,000 SEP contribution. He also earns \$3,000 of interest on personal savings. Lee and his spouse, who has wages, file jointly. Their taxable income before the QBI deduction is \$75,000, below the threshold for the SSTB and W-2 wage limits, with no net capital gain. What is Lee's QBI deduction for 2026?

- \$10,870
  > This subtracts the full \$11,304 of self-employment tax. Only the deductible half reduces QBI.
- [o] \$12,000
  > QBI is \$80,000 - \$5,652 - \$6,348 - \$8,000 = \$60,000, and 20% of that is less than 20% of taxable income.
- \$13,600
  > This leaves the SEP contribution in QBI. Contributions to a self-employed retirement plan are attributable to the business, so they reduce QBI.
- \$16,000
  > This is 20% of Schedule C net profit. QBI is net profit reduced by the business-related deductions taken elsewhere on the return.

Lee's QBI starts with \$80,000 of net profit and is reduced by the deductions attributable to the business that he takes as adjustments to income: half of his SE tax, his self-employed health insurance, and his SEP contribution. That leaves \$60,000. The savings account interest and his spouse's wages are not QBI. The deduction is the lesser of 20% × \$60,000 = \$12,000 or 20% × \$75,000 = \$15,000, so \$12,000.

```drawing
id: FIG-REG-01180
# Three adjustments come off before the 20%
text: A running total: Net profit, $80,000; half of SE tax, minus $5,652; health insurance, minus $6,348; SEP, minus $8,000; QBI, $60,000. The deduction is 20% of $60,000, or $12,000.
bridge h=360 min=40000 $
- (start) Net profit | 80000
- Half of // SE tax | -5652
- Health // insurance | -6348
- SEP | -8000
- (total) QBI | 60000
small The columns start at $40,000. The deduction is 20% of $60,000, or $12,000.
[phone]
table | Amount
- Net profit | $80,000
- Half of SE tax | (5,652)
- Health insurance | (6,348)
- SEP | (8,000)
- (total) QBI | $60,000
small The deduction is 20% of $60,000, or $12,000.
```

</MultipleChoice>

---

## Losses and hobby activities {/* #losses-and-hobby-activities */}

A Schedule C loss can offset the owner's other income, subject to the at-risk limit, the passive activity rules (if the owner does not materially participate), and the **excess business loss** limit, which OBBBA made permanent (\$256,000 single / \$512,000 MFJ for 2026; \$264,000 / \$528,000 for 2027). Any excess business loss becomes an NOL carryforward. See [Loss Limitations](../taxation-of-individuals/loss-limitations.md).

If the activity is not engaged in for profit, it is a **hobby**. Hobby gross income is fully taxable as other income on Schedule 1. For a hobby that sells goods, **cost of goods sold (COGS)** still reduces gross receipts in computing hobby gross income, because COGS is a recovery of capital rather than a deduction. All other hobby expenses are permanently disallowed (they were formerly miscellaneous itemized deductions subject to the 2% floor, which OBBBA permanently eliminated), so a hobby can produce tax on its gross income with no offsetting deductions. Whether an activity is a business depends on nine factors, and a profit in 3 of the last 5 years creates a presumption of a profit motive; both are covered in [Loss Limitations](../taxation-of-individuals/loss-limitations.md).

<MultipleChoice id="MCQ-REG-00684">

Derek is a dentist who also plays guitar in a band. The band is not an activity engaged in for profit. In 2026, Derek receives \$9,000 for performances and pays \$12,000 of band expenses for equipment repairs, travel, and rehearsal space. His AGI is \$150,000, and he itemizes deductions. What amount of the band expenses may Derek deduct for 2026?

- [o] \$0
  > Hobby expenses are not deductible at all, so Derek reports the \$9,000 as income and deducts none of the \$12,000 of expenses.
- \$6,000
  > This applies the rule before 2018: expenses up to hobby income as a miscellaneous itemized deduction, less 2% of AGI (\$9,000 - \$3,000). That deduction is no longer allowed.
- \$9,000
  > This lets the expenses offset the hobby income. Hobby income is fully taxable, and the expenses cannot be netted against it.
- \$12,000
  > This treats the band as a business, whose expenses would be deductible on Schedule C. An activity not engaged in for profit is a hobby.

Because the band is not engaged in for profit, it is a hobby. Derek includes the \$9,000 of performance income in gross income, but none of the \$12,000 of expenses is deductible, either against that income or as an itemized deduction. His AGI and his itemizing do not change the answer.

</MultipleChoice>

---

## Basis and sale of the business {/* #basis-and-sale-of-the-business */}

There is no ownership interest separate from the business assets, so the owner tracks the **basis of each asset**. A sale of the business is treated as a sale of its individual assets, which can produce a mix of ordinary income (for example, on inventory and depreciation recapture), §1231 gain, and capital gain.

<MultipleChoice id="MCQ-REG-00685">

In 2026, Marcus sells the assets of Salmon Entertainment, the sole proprietorship he has run for ten years, for \$300,000, allocated among the assets as follows:

| Asset | Sale price | Adjusted basis |
|---|---:|---:|
| Inventory | \$60,000 | \$45,000 |
| Equipment (original cost \$120,000) | 90,000 | 50,000 |
| Goodwill Marcus built up himself | 150,000 | 0 |

What amount of Marcus's gain on the sale is ordinary income?

- \$0
  > This treats the sale as the sale of one capital asset, like a share of stock. A sole proprietor has no ownership interest apart from the assets, so each asset is treated as sold separately.
- \$15,000
  > This counts only the inventory gain and treats the equipment gain as §1231 gain. Gain on equipment is ordinary income to the extent of the depreciation taken.
- \$40,000
  > This counts only the depreciation recapture on the equipment. Inventory is not a capital or §1231 asset, so its \$15,000 gain is ordinary income too.
- [o] \$55,000
  > The \$15,000 inventory gain is ordinary, and the \$40,000 equipment gain is all §1245 recapture, because Marcus took \$70,000 of depreciation on it.

The sale is treated as a sale of each asset. Inventory produces \$60,000 - \$45,000 = \$15,000 of ordinary income. The equipment's \$40,000 gain is less than the \$70,000 of depreciation taken (\$120,000 - \$50,000), so all of it is recaptured as ordinary income under §1245. Self-created goodwill held for years is a capital asset with no basis, so its \$150,000 gain is long-term capital gain. Ordinary income is \$15,000 + \$40,000 = \$55,000.

```drawing
id: FIG-REG-01181
# One sale, three gains, two kinds of income
text: A bar. Marcus's gain: $205,000: $150,000 (goodwill: capital gain), $40,000 (equipment) and $15,000 (inventory). Equipment and inventory bring ordinary income: $55,000.
stack max=205000 Marcus's gain: $205,000
- gray 150000 $150,000 ;; Goodwill: capital gain
- green 40000 $40,000 ;; Equipment
- green 15000 $15,000 ;; Inventory
small Equipment and inventory bring ordinary income: $55,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00686">

In 2026, Nora sells the assets of Polar Supply, the sole proprietorship she has run for eight years, for \$240,000, allocated among the assets as follows:

| Asset | Sale price | Adjusted basis |
|---|---:|---:|
| Inventory | \$40,000 | \$30,000 |
| Equipment (original cost \$60,000) | 70,000 | 35,000 |
| Land used as the customer parking lot, bought six years ago | 80,000 | 50,000 |
| Goodwill Nora built up herself | 50,000 | 0 |

What amount of Nora's gain on the sale is Section 1231 gain?

- \$30,000
  > This counts only the land and treats the whole equipment gain as depreciation recapture. Recapture is limited to the \$25,000 of depreciation taken; the \$10,000 by which the price exceeds cost is §1231 gain.
- [o] \$40,000
  > The equipment's gain above its \$25,000 of recapture (\$10,000) and the \$30,000 gain on the business land are §1231 gain.
- \$65,000
  > This treats the whole \$35,000 equipment gain as §1231 gain. Gain on equipment is ordinary income under §1245 up to the depreciation taken.
- \$90,000
  > This adds the \$50,000 goodwill gain. Goodwill Nora built up herself is a capital asset, so its gain is long-term capital gain, not §1231 gain.

The sale is treated as a sale of each asset. The inventory's \$10,000 gain is ordinary income. The equipment's \$35,000 gain is ordinary §1245 recapture up to the \$60,000 - \$35,000 = \$25,000 of depreciation taken, and the remaining \$10,000 is §1231 gain. The land is business property held more than a year and was never depreciated, so its \$30,000 gain is all §1231 gain. The self-created goodwill produces \$50,000 of long-term capital gain. Section 1231 gain is \$10,000 + \$30,000 = \$40,000.

```drawing
id: FIG-REG-01182
# The equipment sold for more than it ever cost
text: Bars to compare. Equipment: sold for $70,000, cost $60,000: $35,000 (basis), $25,000 (recapture, up to cost) and $10,000 (over cost). Land: sold for $80,000: $50,000 (basis) and $30,000 (all of the gain).
stack max=80000 Equipment: sold for $70,000, cost $60,000
- gray 35000 $35,000 ;; Basis
- dark 25000 $25,000 ;; Recapture, up to cost
- green 10000 __$10,000__ ;; Over cost
stack max=80000 Land: sold for $80,000
- gray 50000 $50,000 ;; Basis
- green 30000 __$30,000__ ;; All of the gain
```

</MultipleChoice>

## Advantages and disadvantages {/* #advantages-and-disadvantages */}

| Topic | Sole Proprietorship |
| --- | --- |
| Formation | Easiest and least expensive structure |
| Tax filing | Simple reporting on the owner's return |
| Liability protection | None |
| Raising capital | Limited; there is no ownership interest to sell |
| Continuity | Tied closely to the owner |

## REG quick hits {/* #reg-quick-hits */}

- No separate tax return; report on **Schedule C**.
- Cash or accrual method allowed; businesses with inventory generally need accrual unless 3-year average gross receipts are at or below \$32,000,000 (2026) / \$33,000,000 (2027).
- SE tax: multiply net profit by 92.35%, then apply 12.4% Social Security (up to \$184,500 for 2026 / \$192,300 for 2027) and 2.9% Medicare; deduct half as an adjustment.
- Business meals are **50%** deductible; entertainment is **0%**; on-premises meals for the employer's convenience are **0%** starting in 2026.
- Bad debts from uncollected receivables are deductible only by **accrual-method** taxpayers.
- Business interest is limited to 30% of ATI (computed before depreciation and amortization), but small businesses under the gross receipts threshold are exempt.
- Fines, penalties, political contributions, club dues, personal expenses, and federal income taxes are **never** deductible.
- Hobby gross income (sales less COGS) is taxable; other hobby expenses are permanently disallowed.
- Selling the business is a sale of its assets, not of an ownership interest.

## Bottom line {/* #bottom-line */}

A sole proprietorship is easy to start and easy to report, but it offers no liability protection and no way to bring in investors. On the REG exam, expect Schedule C deductions, the meals rules, SE tax, the hobby rules, and the line between deductible and nondeductible expenses.

## Summary {/* #summary */}

| Topic | Key Rule |
|---|---|
| **Tax reporting** | No separate business return; report on **Schedule C** (Form 1040); same rules apply to a disregarded single-member LLC |
| **Accounting method** | Cash or accrual; inventory requires accrual unless 3-year average gross receipts are \$32,000,000 or less (2026) / \$33,000,000 or less (2027) |
| **Home office** | Regular and exclusive use; simplified (\$5/sq ft, max 300 sq ft = \$1,500, no carryover) or regular (Form 8829, disallowed expenses carry forward) |
| **Meals, gifts, and entertainment** | Client/travel meals 50%; employee holiday party 100%; entertainment 0%; employer-convenience on-premises meals 0% (from 2026); gifts max \$25 per recipient per year |
| **Bad debts** | Uncollected receivables deductible only on accrual method; business cash loans deductible under either method; nonbusiness bad debts are short-term capital losses when wholly worthless |
| **Section 163(j) interest limit** | Business interest income + 30% of ATI (EBITDA-like base); exempt if 3-year average gross receipts do not exceed \$32M (2026) / \$33M (2027) |
| **Self-employment tax** | Schedule C net profit × 92.35% × 15.3% (12.4% up to \$184,500 for 2026 / \$192,300 for 2027; 2.9% uncapped); deduct half on Schedule 1 |
| **Section 199A (QBI)** | Up to 20% of QBI (net profit minus deductible half of SE tax, self-employed health insurance, and SEP/retirement contributions); permanent under OBBBA |
| **Losses and hobbies** | Schedule C losses face at-risk, passive, and excess business loss limits (\$256k/\$512k for 2026; \$264k/\$528k for 2027); hobby COGS reduces gross income, other hobby expenses permanently disallowed |
| **Sale of business** | Treated as a sale of each individual asset (ordinary on inventory and §1245 recapture, §1231 on business property, capital on goodwill) |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00687">

Jamie operates Bear Co., a design studio, as a sole proprietorship and has no wages. Her 2026 records show \$60,000 of fees reported on Forms 1099-NEC, \$25,000 of fees not reported on any Form 1099, a used car worth \$5,000 received for design work, \$10,000 of business loan proceeds, and \$20,000 of deductible business expenses. The Social Security wage base for 2026 is \$184,500. What is Jamie's 2026 self-employment tax?

- \$4,946
  > This is half of the self-employment tax, the part Jamie deducts as an adjustment to income. She owes the whole tax.
- \$9,184
  > This leaves out the car received in exchange for services. Property received in barter is income at its fair market value, and it is self-employment income too.
- [o] \$9,891
  > Net profit is \$60,000 + \$25,000 + \$5,000 - \$20,000 = \$70,000. SE tax is \$70,000 × 92.35% × 15.3%.
- \$11,304
  > This counts the \$10,000 of loan proceeds as income. Borrowed money must be repaid, so it is not income.

Jamie's gross income includes every fee, whether or not a Form 1099 was issued, and the \$5,000 fair market value of the car received for her services, but not the loan proceeds: \$90,000. Less \$20,000 of expenses, net profit is \$70,000. Net earnings from self-employment are \$70,000 × 92.35% = \$64,645, below the wage base, so SE tax is \$64,645 × 15.3% = \$9,891. She deducts half, \$4,946, as an adjustment to income.

```drawing
id: FIG-REG-01183
# Two trims before the 15.3% applies
text: Bars to compare. Income: $85,000 of fees and a $5,000 car: $70,000 (net profit) and $20,000 (expenses). Net profit: $70,000: $64,645 (92.35%: taxed at 15.3%) and $5,355 (left out).
stack max=90000 Income: $85,000 of fees and a $5,000 car
- gray 70000 $70,000 ;; Net profit
- (hatch) 20000 $20,000 ;; Expenses
stack max=90000 Net profit: $70,000
- green 64645 __$64,645__ ;; 92.35%: taxed at 15.3%
- (hatch) 5355 $5,355 ;; Left out
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00688">

Marcus operates Salmon Entertainment as a sole proprietorship. He uses 250 square feet of his home regularly and exclusively as his principal place of business and uses the simplified method for the home office. In 2026 he also pays the following, all adequately documented:

| Item | Amount |
|---|---:|
| Meals with clients, with Marcus present | \$2,000 |
| Basketball tickets for clients | 1,500 |
| Gift baskets for 12 clients, \$50 each | 600 |
| Dues to a professional association in his field | 400 |
| Dues to a country club where he meets clients | 1,200 |

Salmon Entertainment's gross income is far above its expenses. What total amount may Marcus deduct on Schedule C for the home office and these items?

- \$1,950
  > This disallows the client meals along with the tickets. Entertainment is not deductible, but business meals with clients remain 50% deductible.
- \$2,550
  > This disallows the professional association dues along with the country club dues. Only club dues are specifically disallowed; dues to professional and trade associations are ordinary business expenses.
- \$2,650
  > This disallows the gifts entirely. Business gifts are deductible up to \$25 per recipient per year.
- [o] \$2,950
  > Home office \$1,250 (250 × \$5), half of the meals \$1,000, gifts \$300 (12 × \$25), and the professional dues \$400.

The simplified method gives 250 × \$5 = \$1,250 for the home office. Client meals are 50% deductible (\$1,000), entertainment such as basketball tickets is not deductible, and gifts are limited to \$25 for each of the 12 clients (\$300). Professional association dues are deductible (\$400), but country club dues are disallowed whatever their business use. The total is \$1,250 + \$1,000 + \$300 + \$400 = \$2,950.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00689">

Sarah operates Polar Co. as a sole proprietorship and uses the accrual method. During 2026, the following occur:

1. A client that owes \$10,000, which Sarah included in 2025 income, settles in bankruptcy for 70 cents on the dollar, and she charges off the other \$3,000.
2. A \$5,000 loan to a key supplier, made to keep it in business, becomes wholly worthless.
3. A \$2,000 personal loan to a friend becomes wholly worthless.

What amounts may Sarah deduct for 2026 as business bad debts on Schedule C and as a short-term capital loss on Schedule D, respectively?

- \$5,000; \$2,000
  > This allows no deduction for the receivable because it is only partly worthless. A business bad debt is deductible when it becomes wholly or partly worthless, to the extent charged off.
- \$8,000; \$0
  > This disallows the loan to the friend. A nonbusiness bad debt is deductible once it is wholly worthless, as a short-term capital loss.
- [o] \$8,000; \$2,000
  > The \$3,000 charged off and the \$5,000 supplier loan are business bad debts. The wholly worthless personal loan is a short-term capital loss.
- \$10,000; \$0
  > This treats the loan to the friend as a business bad debt. A personal loan is a nonbusiness bad debt, which never goes on Schedule C.

Because Sarah uses the accrual method, the \$10,000 receivable was included in income and has basis, so the \$3,000 she charged off when it became partly worthless is a business bad debt. The supplier loan was made for a business reason, so its \$5,000 is a business bad debt as well, for \$8,000 on Schedule C. The \$2,000 personal loan is a nonbusiness bad debt; because it is wholly worthless, it is a \$2,000 short-term capital loss on Schedule D. Had it been only partly worthless, it would not be deductible yet.

```drawing
id: FIG-REG-01184
# A business debt does not have to be a total loss
text: A table. In part, Business debt: Deducted; Personal loan: Not yet. Wholly, Business debt: Deducted; Personal loan: Deducted. Where, Business debt: Schedule C; Personal loan: Schedule D. Sarah's, Business debt: $3,000 + $5,000; Personal loan: $2,000.
table Worthless | Business debt | Personal loan
- In part | __Deducted__ | Not yet
- Wholly | Deducted | Deducted
- Where | Schedule C | Schedule D
- (total) Sarah's | $3,000 + $5,000 | $2,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00690">

Ana operates Panda Cleaning, a cleaning service, as a sole proprietorship. For 2026, its Schedule C net profit is \$100,000, and Ana deducts \$7,065 for half of her self-employment tax; she has no other business-related adjustments. Her taxable income before the QBI deduction is \$80,000, which includes \$30,000 of net long-term capital gain from selling stock and is below the threshold at which the SSTB and W-2 wage limits begin. What is Ana's QBI deduction for 2026?

- [o] \$10,000
  > The taxable income limit binds: 20% × (\$80,000 - \$30,000 of net capital gain) is less than 20% of her \$92,935 of QBI.
- \$12,587
  > This subtracts the net capital gain from QBI: 20% × (\$92,935 - \$30,000). The capital gain was never part of QBI; it is subtracted from taxable income in computing the limit.
- \$16,000
  > This applies 20% to taxable income without first removing the net capital gain. The limit is 20% of taxable income minus net capital gain.
- \$18,587
  > This is 20% of QBI (\$100,000 - \$7,065 = \$92,935) with no limit. The deduction cannot exceed 20% of taxable income minus net capital gain.

Ana's QBI is her net profit reduced by the deductible half of her SE tax: \$100,000 - \$7,065 = \$92,935, and 20% of that is \$18,587. The deduction cannot exceed 20% of taxable income before the deduction, minus net capital gain: 20% × (\$80,000 - \$30,000) = \$10,000. Her deduction is the lesser amount, \$10,000. The capital gain is taxed at its own rates and is never part of QBI.

```drawing
id: FIG-REG-01185
# Taxable income, without the stock gain, sets the cap
text: Bars to compare. Qualified business income: $92,935: 20% is $18,587. Taxable income: $80,000: 20% is $10,000 and $30,000 (capital gain).
stack max=92935 Qualified business income: $92,935
- gray 92935 20% is $18,587
stack max=92935 Taxable income: $80,000
- green 50000 __20% is $10,000__
- (hatch) 30000 $30,000 ;; Capital gain
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00691">

Nora breeds and sells show dogs as a sole proprietorship and materially participates. The activity had net profits in 2022, 2024, and 2025 and net losses in 2023 and 2026, and no other facts show that she lacks a profit motive. In 2026, it has \$9,000 of income and \$12,000 of expenses. Nora's other income is \$150,000, and the at-risk and excess business loss limits do not restrict her. What amount of the 2026 expenses may Nora deduct?

- \$0
  > This treats the activity as a hobby, whose expenses are not deductible. A profit in 3 of the last 5 years creates a presumption that the activity is engaged in for profit.
- \$3,000
  > This deducts only the net loss. On Schedule C, all \$12,000 of expenses is deducted against the \$9,000 of income, which produces the \$3,000 net loss.
- \$9,000
  > This limits the expenses to the activity's income, as if the hobby rules allowed expenses up to hobby income. A business's expenses are deductible in full, even when they create a loss.
- [o] \$12,000
  > The activity is presumed to be a business, so all of its expenses are deducted on Schedule C, and the \$3,000 net loss offsets Nora's other income.

The activity showed a profit in 3 of the 5 years ending with 2026, so it is presumed to be engaged in for profit, and nothing rebuts the presumption. It is therefore a business reported on Schedule C, not a hobby. Nora reports the \$9,000 of income and deducts all \$12,000 of expenses, and the \$3,000 net loss offsets her other income because she materially participates and neither the at-risk nor the excess business loss limit applies. Had the activity been a hobby, she would have reported the \$9,000 of income and deducted nothing.

```drawing
id: FIG-REG-01186
# A profit in three of five years is enough
text: A timeline. 
timeline 0..5
- year green 0..1 2022: profit
- year gray 1..2 2023: loss
- year green 2..3 2024: profit
- year green 3..4 2025: profit
- year gray 4..5 2026: loss
```

</MultipleChoice>
