---
chapter: bar-investment-alternatives
---

## annuity-due
title: Ordinary annuity vs. annuity due
section: annuities

The present value factor for an ordinary annuity of 4 payments at 10% is 3.169865. What is the present value of \$1,000 a year for 4 years, with the first payment today?

???

**\$3,487.** Payments at the **beginning** of each period are an annuity due, so multiply the ordinary annuity value by (1 + rate): \$1,000 × 3.169865 × 1.10.

Using the factor as given (\$3,170) treats the payments as coming at the end of each year.

## growing-perpetuity
title: Terminal value of growing cash flows
section: perpetuities

A business's cash flow is \$200,000 in Year 4 and will grow 2% a year forever. At a 12% discount rate, what are the cash flows from Year 5 on worth, and as of when?

???

**\$2,040,000 at the end of Year 4.** Use the **next** payment: \$200,000 × 1.02 ÷ (12% - 2%).

It is a Year 4 value, so it must still be discounted four years to bring it to today.

## npv-computation
title: Computing net present value
section: net-present-value-npv

A \$35,000 machine brings in \$10,000 a year after tax for 5 years. The required return is 10%, and the ordinary annuity factor is 3.790787. What is the net present value, and should the company buy?

???

**\$2,908, so buy.** \$10,000 × 3.790787 = \$37,908, less the \$35,000 investment.

A positive NPV means the project earns more than the required return. At zero, it earns exactly the required return.

## relevant-npv-items
title: Items that belong in NPV
section: net-present-value-npv

Which of these belong in a project's NPV: a feasibility study already paid for, depreciation, added working capital, and salvage value?

???

- **Feasibility study:** no. It is a sunk cost.
- **Depreciation:** only its tax savings (depreciation × tax rate).
- **Working capital:** yes, as an outflow at the start and a recovery at the end.
- **Salvage value:** yes, after tax.

## annual-after-tax-cash-flow
title: Annual after-tax cash flow
section: estimating-the-cash-flows

A project adds \$150,000 of cash revenue, \$70,000 of cash expenses, and \$40,000 of depreciation a year. The tax rate is 25%. What is its annual after-tax cash flow?

???

**\$70,000.** (\$150,000 - \$70,000) × 75% + \$40,000 × 25% = \$60,000 + \$10,000.

Check: net income of \$30,000 (\$40,000 pretax × 75%) + depreciation of \$40,000 = \$70,000.

## accelerated-tax-depreciation
title: Accelerated tax depreciation and NPV
section: tax-depreciation-and-the-timing-of-tax-savings

How does using accelerated instead of straight-line depreciation on the tax return change a project's total tax savings and its NPV?

???

Total undiscounted tax savings are **the same**, because the total deduction is the asset's cost either way. NPV is **higher**, because the savings come sooner and are worth more today.

Book depreciation does not matter. Only the tax return's depreciation creates the tax shield.

## irr-definition
title: Internal rate of return
section: internal-rate-of-return-irr

What is a project's internal rate of return, and when is the project accepted under it?

???

The discount rate that makes the project's **NPV exactly zero**. Accept the project if its internal rate of return **exceeds the required rate of return**.

## npv-irr-conflict
title: When NPV and IRR disagree
section: internal-rate-of-return-irr

NPV and internal rate of return rank two mutually exclusive projects differently. Which one do you follow, and why?

???

**NPV.** It measures the dollars of value added, and it assumes reinvestment at the required rate of return, which is more realistic than reinvestment at the project's own internal rate of return.

The rankings can differ when the projects differ in size or in the timing of their cash flows.

## equivalent-annual-annuity
title: Projects with unequal lives
section: mutually-exclusive-projects-with-unequal-lives

At 10%, Machine A has an NPV of \$25,000 over 3 years (annuity factor 2.486852), and Machine B has \$35,000 over 6 years (factor 4.355261). The job is ongoing. Which machine is better?

???

**Machine A.** Divide each NPV by the annuity factor for its own life to get the **equivalent annual annuity**, and choose the higher.

- A: \$25,000 ÷ 2.486852 = about \$10,053 a year.
- B: \$35,000 ÷ 4.355261 = about \$8,036 a year.

## payback-period-computation
title: Payback period
section: payback-period

A \$50,000 project returns \$20,000 in Year 1, \$20,000 in Year 2, and \$40,000 in Year 3. What is its simple payback period, and what two things does the method ignore?

???

**2.25 years.** After two years, \$10,000 is unrecovered, and \$10,000 ÷ \$40,000 = 0.25.

It ignores cash flows **after payback** and the **time value of money**. Discounted payback fixes only the second.

## accounting-rate-of-return
title: Accounting rate of return
section: accounting-rate-of-return-arr

Equipment costs \$90,000 and has a \$10,000 salvage value. Average annual net income is \$6,000. What is the accounting rate of return on average investment?

???

**12%.** Average investment is (\$90,000 + \$10,000) ÷ 2 = \$50,000, and \$6,000 ÷ \$50,000 = 12%.

**Add** the salvage value; do not subtract it. The method uses income rather than cash and ignores the time value of money.

## profitability-index-from-npv
title: Profitability index
section: profitability-index-pi

A project costs \$150,000 and has an NPV of \$30,000. What is its profitability index?

???

**1.2.** The numerator is the present value of the future cash flows, not the NPV: (\$150,000 + \$30,000) ÷ \$150,000.

An index above 1.0 is the same as a positive NPV.

## capital-rationing
title: Choosing projects under a budget
section: profitability-index-pi

A company can spend \$500,000 on projects that cannot be split: A (cost \$300,000, NPV \$90,000), B (\$250,000, \$60,000), and C (\$250,000, \$55,000). Which should it fund?

???

**B and C**, for a total NPV of \$115,000. A has the highest profitability index, but it leaves too little to fund B or C, and its NPV alone is \$90,000.

The goal is the largest **total NPV** the budget can buy, not the highest ratio.

## economic-value-added-computation
title: Economic value added
section: economic-value-added-eva

Operating income is \$800,000, interest expense \$100,000, invested capital \$4,000,000, the weighted average cost of capital 10%, and the tax rate 25%. What is economic value added?

???

**\$200,000.** Net operating profit after taxes is \$800,000 × 75% = \$600,000, less a capital charge of 10% × \$4,000,000 = \$400,000.

Do **not** deduct interest. The capital charge already covers the return lenders require.

## eva-vs-roi
title: EVA vs. return on investment
section: eva-versus-return-on-investment

A division earns a 20% return on investment, and the company's cost of capital is 10%. A new project would earn 14%. What would a manager judged on return on investment do, and one judged on economic value added?

???

**Return on investment: reject it**, because 14% pulls the division's average down. **Economic value added: accept it**, because 14% exceeds the 10% cost of capital.

The company is better off with the project, so economic value added promotes **goal congruence**.

## which-capital-budgeting-method
title: Matching the method to the purpose
section: comparison-of-capital-budgeting-methods

Which method fits each purpose: choosing between mutually exclusive projects, ranking when capital is limited, screening for liquidity, and judging existing operations?

???

- Mutually exclusive (and accept-or-reject) choices: **NPV**.
- Ranking when capital is limited: **profitability index**.
- Liquidity and risk screening: **payback**.
- Performance of existing operations: **economic value added**.

## make-or-buy-relevant-cost
title: Relevant cost to make
section: relevant-costs-make-buy-or-replace

A part costs \$6 in materials, \$9 in labor, \$3 in variable overhead, and \$8 in fixed overhead, of which \$2 is avoidable. A supplier offers it for \$21. Should the company make it or buy it?

???

**Make it.** The relevant cost to make is \$6 + \$9 + \$3 + \$2 = \$20, less than the \$21 price.

The other \$6 of fixed overhead continues either way. Comparing \$21 with the full cost of \$26 leads to the wrong choice.

## make-or-buy-highest-price
title: Highest price to pay a supplier
section: relevant-costs-make-buy-or-replace

The relevant cost to make a part is \$20 a unit, and 10,000 units are needed a year. Buying would free space that rents for \$30,000 a year. What is the highest price the company could pay without lowering operating income?

???

**\$23.** The forgone rent is an opportunity cost of making the part: \$30,000 ÷ 10,000 = \$3 a unit, added to \$20.

## old-asset-book-value
title: Book value of a replaced asset
section: relevant-costs-make-buy-or-replace

In a decision to replace an old system, how does the old system's book value matter?

???

It is a **sunk cost** and does not matter, **except for the tax effect** of selling the old system. The sale proceeds, after tax, are relevant.

## replacement-annual-cash-flow
title: Annual cash flow of a replacement
section: annual-and-terminal-cash-flows-in-a-replacement-decision

A new machine saves \$60,000 of cash costs a year. Its depreciation is \$50,000 a year; the old machine's would have been \$10,000. The tax rate is 25%. What is the annual incremental cash flow?

???

**\$55,000.** \$60,000 × 75% + (\$50,000 - \$10,000) × 25% = \$45,000 + \$10,000.

Only the **increase** in depreciation adds to the tax shield. Counting all \$50,000 gives \$57,500, which is too high.

## lease-or-buy-rate
title: Discount rate for lease or buy
section: lease-or-buy-decisions

A company can lease equipment or buy it with an 8% loan. Its tax rate is 25%. What discount rate does the analysis usually use, and how is the choice made?

???

**6%**, the after-tax cost of debt (8% × 75%), because leasing is a substitute for borrowing.

Discount the after-tax cash flows of each alternative and choose the **lower present value of cost**.

## black-scholes-call-inputs
title: Inputs that move a call's value
section: black-scholes-option-pricing-model

Of the six inputs to the Black-Scholes model, which raise a call option's value when they increase, and which lower it?

???

**Raise it:** stock price, time to expiration, risk-free rate, and volatility.

**Lower it:** strike price and expected dividends.

## calls-vs-puts
title: Volatility and interest rates on puts
section: black-scholes-option-pricing-model

How does an increase in volatility change the value of a call and of a put? How about an increase in the risk-free rate?

???

**Volatility** raises the value of **both**.

**The risk-free rate** moves them in opposite directions: a higher rate raises call values and lowers put values.

## intrinsic-and-time-value
title: Intrinsic value and time value
section: intrinsic-value-and-time-value

A stock trades at \$35. A call with a \$30 exercise price sells for \$7. What are its intrinsic value and time value, and what is each at expiration if the stock is still at \$35?

???

**Now:** intrinsic value \$5 (\$35 - \$30), time value \$2 (\$7 - \$5).

**At expiration:** intrinsic value \$5, time value zero. Intrinsic value is never negative; an option that is out of the money has an intrinsic value of zero.

## discount-rate-sensitivity
title: Cash flows most exposed to the rate
section: worked-example-grizzly-industries

Two projects have the same cost and the same NPV. One returns most of its cash early, the other most of its cash late. Which NPV falls more when the required return rises?

???

The one whose cash arrives **late**. A higher discount rate shrinks distant cash flows the most.
