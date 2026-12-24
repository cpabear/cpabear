---
chapter: bar-investment-alternatives
---

## present-value-of-lump-sum
title: Present value of a single sum
section: present-value-and-future-value

\$100,000 due in 5 years, 8% discount rate. Factors: 0.680583 for \$1, 3.992710 for an annuity.

Present value?

???

**\$68,058:** \$100,000 × 0.680583.

The annuity factor is for equal payments every year, not one payment at the end.

## annuity-due
title: Ordinary annuity vs. annuity due
section: annuities

\$1,000 a year for 4 years at 10%, first payment today. Ordinary annuity factor 3.169865.

Present value?

???

**\$3,487.** Payments at the **beginning** of each period are an annuity due, so multiply the ordinary annuity value by (1 + rate): \$1,000 × 3.169865 × 1.10.

Using the factor as given (\$3,170) treats the payments as coming at the end of each year.

## perpetuity-value
title: Value of a perpetuity
section: perpetuities

\$6,000 at the end of every year, forever. Discount rate 8%.

Present value?

???

**\$75,000:** \$6,000 ÷ 0.08. This is how a fixed preferred dividend is valued.

## growing-perpetuity
title: Terminal value of growing cash flows
section: perpetuities

Cash flow \$200,000 in Year 4, then 2% growth forever. Discount rate 12%.

Value of cash flows from Year 5 on, and as of when?

???

**\$2,040,000 at the end of Year 4.** Use the **next** payment: \$200,000 × 1.02 ÷ (12% - 2%).

It is a Year 4 value, so it must still be discounted four years to bring it to today.

## npv-computation
title: Computing net present value
section: net-present-value-npv

Cost \$35,000, after-tax inflows \$10,000 a year for 5 years. Annuity factor at the required 10%: 3.790787.

NPV, and buy or not?

???

**\$2,908, so buy.** \$10,000 × 3.790787 = \$37,908, less the \$35,000 investment.

A positive NPV means the project earns more than the required return. At zero, it earns exactly the required return.

## npv-of-zero
title: Meaning of a zero NPV
section: net-present-value-npv

NPV of exactly zero: IRR, profitability index, and value created

???

IRR **equals the required return**, the profitability index **equals 1.0**, and the project adds **no value**. It earns exactly what investors require.

## npv-assumption-changes
title: Changes in NPV assumptions
section: net-present-value-npv

Effect on NPV: higher discount rate, lower salvage value, longer life

???

- Higher discount rate: **falls**
- Lower salvage value: **falls**
- Longer life, with the same annual inflows: **rises**

## relevant-npv-items
title: Items that belong in NPV
section: net-present-value-npv

Belongs in NPV? Paid study, depreciation, working capital, salvage

???

- **Feasibility study:** no. It is a sunk cost.
- **Depreciation:** only its tax savings (depreciation × tax rate).
- **Working capital:** yes, as an outflow at the start and a recovery at the end.
- **Salvage value:** yes, after tax.

## annual-after-tax-cash-flow
title: Annual after-tax cash flow
section: estimating-the-cash-flows

Cash revenue \$150,000, cash expenses \$70,000, depreciation \$40,000, tax rate 25%.

Annual after-tax cash flow?

???

**\$70,000.** (\$150,000 - \$70,000) × 75% + \$40,000 × 25% = \$60,000 + \$10,000.

Check: net income of \$30,000 (\$40,000 pretax × 75%) + depreciation of \$40,000 = \$70,000.

## replacement-initial-outlay
title: Initial outlay of a replacement
section: estimating-the-cash-flows

New machine \$100,000, plus \$5,000 to install. Old one sells for \$20,000, tax basis \$12,000. Tax rate 25%.

Initial outlay?

???

**\$87,000:** \$105,000 less after-tax sale proceeds of \$18,000.

The \$8,000 gain costs \$2,000 of tax, so the sale brings in \$20,000 - \$2,000.

## terminal-cash-flow
title: Terminal cash flow
section: estimating-the-cash-flows

Last year: machine sells for \$20,000, tax basis zero, and \$15,000 of working capital is recovered. Tax rate 25%.

Terminal cash flow?

???

**\$30,000:** \$20,000 × 75% + \$15,000.

The sale is a taxable gain. Recovering working capital is not income, so it isn't taxed.

## accelerated-tax-depreciation
title: Accelerated tax depreciation and NPV
section: tax-depreciation-and-the-timing-of-tax-savings

Accelerated vs. straight-line tax depreciation: effect on NPV

???

Total undiscounted tax savings are **the same**, because the total deduction is the asset's cost either way. NPV is **higher**, because the savings come sooner and are worth more today.

Book depreciation does not matter. Only the tax return's depreciation creates the tax shield.

## irr-definition
title: Internal rate of return
section: internal-rate-of-return-irr

Internal rate of return

???

The discount rate that makes the project's **NPV exactly zero**. Accept the project if its internal rate of return **exceeds the required rate of return**.

## irr-from-annuity-factor
title: IRR from an annuity factor
section: internal-rate-of-return-irr
calculation: yes

Cost \$37,908, inflows \$10,000 a year for 5 years. Annuity factors: 3.7908 at 10%, 3.6048 at 12%.

IRR?

???

**10%.** Cost ÷ annual inflow = 3.7908, the 10% factor, so NPV is zero at that rate.

## irr-weaknesses
title: Weaknesses of IRR
section: internal-rate-of-return-irr

Internal rate of return: three weaknesses

???

- Ignores the project's **size**
- Assumes cash flows are **reinvested at the IRR** itself
- Can give **more than one answer** when cash flows change sign more than once

## npv-irr-conflict
title: When NPV and IRR disagree
section: internal-rate-of-return-irr

Mutually exclusive projects, NPV and IRR conflict: follow which?

???

**NPV.** It measures the dollars of value added, and it assumes reinvestment at the required rate of return, which is more realistic than reinvestment at the project's own internal rate of return.

The rankings can differ when the projects differ in size or in the timing of their cash flows.

## equivalent-annual-annuity
title: Projects with unequal lives
section: mutually-exclusive-projects-with-unequal-lives

Ongoing job. Machine A: NPV \$25,000, 3 years, factor 2.486852. B: \$35,000, 6 years, factor 4.355261.

Better machine?

???

**Machine A.** Divide each NPV by the annuity factor for its own life to get the **equivalent annual annuity**, and choose the higher.

- A: \$25,000 ÷ 2.486852 = about \$10,053 a year.
- B: \$35,000 ÷ 4.355261 = about \$8,036 a year.

## payback-period-computation
title: Payback period
section: payback-period

Cost \$50,000. Returns \$20,000, \$20,000, then \$40,000 in Year 3.

Simple payback period, and two things it ignores?

???

**2.25 years.** After two years, \$10,000 is unrecovered, and \$10,000 ÷ \$40,000 = 0.25.

It ignores cash flows **after payback** and the **time value of money**. Discounted payback fixes only the second.

## accounting-rate-of-return
title: Accounting rate of return
section: accounting-rate-of-return-arr

Equipment \$90,000, salvage \$10,000, average net income \$6,000 a year.

Accounting rate of return on average investment?

???

**12%.** Average investment is (\$90,000 + \$10,000) ÷ 2 = \$50,000, and \$6,000 ÷ \$50,000 = 12%.

**Add** the salvage value; do not subtract it. The method uses income rather than cash and ignores the time value of money.

## profitability-index-from-npv
title: Profitability index
section: profitability-index-pi

Project cost \$150,000, NPV \$30,000.

Profitability index?

???

**1.2.** The numerator is the present value of the future cash flows, not the NPV: (\$150,000 + \$30,000) ÷ \$150,000.

An index above 1.0 is the same as a positive NPV.

## capital-rationing
title: Choosing projects under a budget
section: profitability-index-pi

Budget \$500,000, no splitting. Cost, NPV: A \$300,000, \$90,000; B \$250,000, \$60,000; C \$250,000, \$55,000.

Which to fund?

???

**B and C**, for a total NPV of \$115,000. A has the highest profitability index, but it leaves too little to fund B or C, and its NPV alone is \$90,000.

The goal is the largest **total NPV** the budget can buy, not the highest ratio.

## economic-value-added-computation
title: Economic value added
section: economic-value-added-eva

Operating income \$800,000, interest \$100,000, invested capital \$4,000,000, WACC 10%, tax rate 25%.

Economic value added?

???

**\$200,000.** Net operating profit after taxes is \$800,000 × 75% = \$600,000, less a capital charge of 10% × \$4,000,000 = \$400,000.

Do **not** deduct interest. The capital charge already covers the return lenders require.

## negative-economic-value-added
title: Profit with negative economic value added
section: economic-value-added-eva

Accounting profit positive, economic value added negative: meaning

???

The company earned **less than its investors require**, so it is destroying value.

Accounting profit deducts the cost of debt (interest) but charges nothing for shareholders' capital.

## eva-vs-roi
title: EVA vs. return on investment
section: eva-versus-return-on-investment

Division ROI 20%, cost of capital 10%, new project 14%.

Manager's choice if judged on ROI, and on economic value added?

???

**Return on investment: reject it**, because 14% pulls the division's average down. **Economic value added: accept it**, because 14% exceeds the 10% cost of capital.

The company is better off with the project, so economic value added promotes **goal congruence**.

## which-capital-budgeting-method
title: Matching the method to the purpose
section: comparison-of-capital-budgeting-methods

Best method: mutually exclusive, limited capital, liquidity, existing operations

???

- Mutually exclusive (and accept-or-reject) choices: **NPV**.
- Ranking when capital is limited: **profitability index**.
- Liquidity and risk screening: **payback**.
- Performance of existing operations: **economic value added**.

## make-or-buy-relevant-cost
title: Relevant cost to make
section: relevant-costs-make-buy-or-replace

Unit cost: materials \$6, labor \$9, variable overhead \$3, fixed overhead \$8 (\$2 avoidable). Supplier's price \$21.

Make or buy?

???

**Make it.** The relevant cost to make is \$6 + \$9 + \$3 + \$2 = \$20, less than the \$21 price.

The other \$6 of fixed overhead continues either way. Comparing \$21 with the full cost of \$26 leads to the wrong choice.

## make-or-buy-highest-price
title: Highest price to pay a supplier
section: relevant-costs-make-buy-or-replace

Relevant cost to make \$20 a unit, 10,000 units a year. Buying frees space that rents for \$30,000 a year.

Highest price to pay?

???

**\$23.** The forgone rent is an opportunity cost of making the part: \$30,000 ÷ 10,000 = \$3 a unit, added to \$20.

## old-asset-book-value
title: Book value of a replaced asset
section: relevant-costs-make-buy-or-replace

Old asset's book value in a replacement decision

???

It is a **sunk cost** and does not matter, **except for the tax effect** of selling the old system. The sale proceeds, after tax, are relevant.

## replacement-annual-cash-flow
title: Annual cash flow of a replacement
section: annual-and-terminal-cash-flows-in-a-replacement-decision

New machine saves \$60,000 cash a year. Depreciation \$50,000, old machine's \$10,000. Tax rate 25%.

Annual incremental cash flow?

???

**\$55,000.** \$60,000 × 75% + (\$50,000 - \$10,000) × 25% = \$45,000 + \$10,000.

Only the **increase** in depreciation adds to the tax shield. Counting all \$50,000 gives \$57,500, which is too high.

## lease-or-buy-rate
title: Discount rate for lease or buy
section: lease-or-buy-decisions

Lease, or buy with an 8% loan. Tax rate 25%.

Discount rate, and how to choose?

???

**6%**, the after-tax cost of debt (8% × 75%), because leasing is a substitute for borrowing.

Discount the after-tax cash flows of each alternative and choose the **lower present value of cost**.

## lease-present-value
title: Present value of leasing
section: lease-or-buy-decisions

Lease: \$20,000 at each year-end for 5 years. Tax rate 25%, after-tax borrowing rate 6%, annuity factor 4.212364.

Present value of the cost?

???

**\$63,185:** after-tax payment of \$15,000 (\$20,000 × 75%) × 4.212364.

Compare it with the present value of the cost of buying, and choose the lower.

## black-scholes-assumptions
title: Assumptions of Black-Scholes
section: black-scholes-option-pricing-model

Black-Scholes model: four assumptions

???

- Stock prices follow a **lognormal** distribution
- Exercise **only at expiration**
- **Constant** volatility and risk-free rate
- **Frictionless** markets

## black-scholes-call-inputs
title: Inputs that move a call's value
section: black-scholes-option-pricing-model

Black-Scholes: inputs that raise vs. lower a call's value

???

**Raise it:** stock price, time to expiration, risk-free rate, and volatility.

**Lower it:** strike price and expected dividends.

## calls-vs-puts
title: Volatility and interest rates on puts
section: black-scholes-option-pricing-model

Higher volatility, higher risk-free rate: call vs. put value

???

**Volatility** raises the value of **both**.

**The risk-free rate** moves them in opposite directions: a higher rate raises call values and lowers put values.

## intrinsic-and-time-value
title: Intrinsic value and time value
section: intrinsic-value-and-time-value

Stock \$35. Call at \$7, exercise price \$30.

Intrinsic and time value now, and at expiration with the stock still at \$35?

???

**Now:** intrinsic value \$5 (\$35 - \$30), time value \$2 (\$7 - \$5).

**At expiration:** intrinsic value \$5, time value zero. Intrinsic value is never negative; an option that is out of the money has an intrinsic value of zero.

## put-intrinsic-value
title: Value of a put option
section: intrinsic-value-and-time-value

Stock \$44. A put with a \$50 exercise price sells for \$8.

In the money? Intrinsic and time value?

???

**Yes.** Intrinsic value is **\$6** (\$50 - \$44), because the holder can sell a \$44 share for \$50. The other **\$2** is time value.

## discount-rate-sensitivity
title: Cash flows most exposed to the rate
section: worked-example-grizzly-industries

Higher discount rate: which NPV falls more, early or late cash?

???

The one whose cash arrives **late**. A higher discount rate shrinks distant cash flows the most.
