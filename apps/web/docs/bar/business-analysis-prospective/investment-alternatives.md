---
uid: bar-investment-alternatives
description: "Capital budgeting: NPV, IRR, payback, accounting rate of return, and the profitability index. Free BAR chapter with practice questions."
---

# Investment Alternatives and Financial Valuation Decision Models

<Picture name="coin-sprout" />

Should the company buy the new machine, replace the old system, make the part or buy it, lease the equipment or own it? Each question is a choice between investment alternatives, and each is answered the same basic way: estimate the cash flows of each choice, adjust for the time value of money, and compare. This process of evaluating long-term investments is called **capital budgeting**.

The BAR section tests whether you can calculate present values and net present value, compare alternatives with several metrics (payback, NPV, internal rate of return, economic value added, and cash flow analysis), and explain how a change in assumptions changes a valuation, including the inputs to the Black-Scholes option pricing model. This chapter reviews the time value of money, works through each decision model, applies them to make-or-buy and lease-or-buy decisions, and ends with a full comparison of two projects.

---

## Time Value of Money Review {/* #time-value-of-money-review */}

A dollar today is worth more than a dollar next year, because today's dollar can be invested to earn a return. Every capital budgeting technique except simple payback and the accounting rate of return builds on that idea.

### Present Value and Future Value {/* #present-value-and-future-value */}

$$
FV = PV \times (1 + r)^n
$$

$$
PV = \frac{FV}{(1 + r)^n}
$$

Here $r$ is the discount rate per period and $n$ is the number of periods.

**Example (Bear Co.):** What is \$10,000 received in five years worth today at a 10% discount rate?

$$
PV = \frac{10{,}000}{(1.10)^5} = \frac{10{,}000}{1.6105} = \$6{,}209
$$

<MultipleChoice id="MCQ-BAR-00297">

Bear Co. deposits \$300,000 today in an account that earns 8% interest, compounded annually, to help pay for a plant expansion it plans to start in five years. Factors at 8% are:

| Factor | 4 periods | 5 periods |
|---|---:|---:|
| Future value of \$1 | 1.360489 | 1.469328 |
| Present value of \$1 | 0.735030 | 0.680583 |

How much will the account hold at the end of five years?

- \$204,175
  > This multiplies by the present value factor, which discounts a future amount back to today. Growing today's deposit forward uses the future value factor.
- \$408,147
  > This uses the four-period factor. The deposit earns interest for five years.
- \$420,000
  > This adds simple interest of 8% × 5 = 40%. With annual compounding, each year's interest also earns interest in the years that follow.
- [o] \$440,798
  > The future value is \$300,000 × 1.469328 = \$440,798.

The future value is the deposit times $(1.08)^5$: \$300,000 × 1.469328 = \$440,798. The account earns \$140,798 of interest, \$20,798 more than simple interest of \$120,000, because interest compounds. The present value factor answers the opposite question: how much must be deposited today to have a given amount in five years.

```drawing
id: FIG-BAR-00287
# Interest on interest adds the last $20,798
text: A bar. The account after five years: $440,798: $300,000 (deposit), $120,000 (8% a year on the deposit) and $20,798.
stack max=440798 The account after five years: $440,798
- gray 300000 $300,000 ;; Deposit
- dark 120000 $120,000 ;; 8% a year on the deposit
- green 20798 $20,798
```

</MultipleChoice>

### Annuities {/* #annuities */}

An **ordinary annuity** is a series of equal payments at the **end** of each period. Its present value is:

$$
PV_{\text{annuity}} = PMT \times \frac{1 - (1 + r)^{-n}}{r}
$$

**Example (Bear Co.):** Bear Co. expects to receive \$3,000 a year for four years. At an 8% discount rate:

$$
PV_{\text{annuity}} = 3{,}000 \times \frac{1 - (1.08)^{-4}}{0.08} = 3{,}000 \times 3.3121 = \$9{,}936
$$

An **annuity due** has payments at the **beginning** of each period, so each payment is discounted one period less. To convert, multiply the ordinary annuity PV by $(1 + r)$. Watch for which one a question describes.

<MultipleChoice id="MCQ-BAR-00298">

Polar Inc. licenses a patent to another company for five annual payments of \$40,000. The first payment is received today, and the rest at the start of each of the next four years. Polar discounts the payments at 8%. Present value factors for an ordinary annuity of \$1 at 8% are 3.312127 for four periods and 3.992710 for five periods. What is the present value of the license payments?

- \$132,485
  > This values the four later payments with the four-period factor but leaves out the \$40,000 received today, which needs no discounting.
- \$147,878
  > This divides the ordinary annuity value by 1.08. Payments at the start of each period are discounted one period less, so the conversion multiplies by (1 + r).
- \$159,708
  > This treats the payments as an ordinary annuity, received at the end of each year. The first payment comes today, so this is an annuity due.
- [o] \$172,485
  > The ordinary annuity value, \$40,000 × 3.992710 = \$159,708, times 1.08 gives \$172,485.

Payments at the beginning of each period form an annuity due, and each one is discounted one period less than in an ordinary annuity. Convert by multiplying: \$40,000 × 3.992710 × 1.08 = \$172,485. A check gives the same answer: the payment today is worth \$40,000, and the four later payments form a four-year ordinary annuity worth \$40,000 × 3.312127 = \$132,485, for a total of \$172,485.

```drawing
id: FIG-BAR-00288
# The first payment is already worth its full $40,000
text: A timeline. Today: $40,000. Year 1: $40,000. Year 2: $40,000. Year 3: $40,000. Year 4: $40,000. A period: The last four: worth $132,485 today.
timeline 0..4
- 0 Today ;; $40,000
- 1 Year 1 ;; $40,000
- 2 Year 2 ;; $40,000
- 3 Year 3 ;; $40,000
- 4 Year 4 ;; $40,000
- span green 1..4 The last four: worth $132,485 today
```

</MultipleChoice>

### Perpetuities {/* #perpetuities */}

<Picture name="land-deal" />

A **perpetuity** is an annuity that never ends: the same payment at the end of every period, forever. It is how analysts value a fixed preferred dividend, a ground lease with no end date, or the cash flows of a business beyond the years they forecast one by one. Payments far in the future are worth almost nothing today, so an endless stream has a finite present value:

$$
PV_{\text{perpetuity}} = \frac{PMT}{r}
$$

**Example (Bear Co.):** Land that Bear Co. leases to a neighbor brings in \$24,000 at the end of every year, with no end date. At an 8% discount rate, the payments are worth \$24,000 ÷ 0.08 = \$300,000 today.

When the payment grows at a constant rate $g$ each period, the **growing perpetuity** formula applies, provided $r$ is greater than $g$:

$$
PV_{\text{growing perpetuity}} = \frac{PMT_1}{r - g}
$$

$PMT_1$ is the payment one period from now, not the one just received, and the result is a value one period before that payment. Both points matter for the **terminal value** of a forecast. If a business's cash flow is \$100,000 in Year 5 and will grow 3% a year after that, then at a 10% discount rate, all of the cash flows from Year 6 on are worth \$100,000 × 1.03 ÷ (0.10 - 0.03) = \$1,471,429 at the end of Year 5. That amount is a Year 5 value, so it is discounted five years to bring it to today, like any other Year 5 cash flow.

<MultipleChoice id="MCQ-BAR-00299">

Grizzly Inc. can buy the right to receive \$45,000 at the end of every year, forever. Grizzly plans to hold the right for 20 years and then sell it to another investor who also requires a 9% return. Grizzly's required return is 9%, and the present value of an ordinary annuity of \$1 for 20 periods at 9% is 9.128546. What is the most Grizzly should pay for the right today?

- \$410,785
  > This values only the 20 payments Grizzly will collect, \$45,000 × 9.128546. It leaves out the price Grizzly will receive when it sells the right, which is worth \$89,215 today.
- [o] \$500,000
  > The payments form a perpetuity worth \$45,000 ÷ 0.09 = \$500,000, however long Grizzly plans to hold the right.
- \$545,000
  > This adds a payment received today, as if the stream were an annuity due. The first payment comes at the end of the first year, so the perpetuity formula applies as it is.
- \$910,785
  > This adds the \$500,000 sale price at the end of Year 20 without discounting it. Received 20 years from now, it is worth only \$89,215 today.

A perpetuity is worth its payment divided by the discount rate: \$45,000 ÷ 0.09 = \$500,000. The plan to sell after 20 years does not change the value. The 20 payments are worth \$410,785, and at the end of Year 20 the buyer will pay the value of the payments that remain, again \$45,000 ÷ 0.09 = \$500,000, which is worth \$89,215 today. Together they total \$500,000, the value of the whole perpetuity.

```drawing
id: FIG-BAR-00289
# Selling in Year 20 changes nothing in the $500,000
text: A bar. What the right is worth today: $410,785 (the 20 payments to Grizzly) and $89,215 (the sale). The buyer will pay $500,000 in Year 20, which is worth $89,215 today.
stack max=500000 What the right is worth today
- gray 410785 $410,785 ;; The 20 payments to Grizzly
- green 89215 $89,215 ;; The sale
small The buyer will pay $500,000 in Year 20, which is worth $89,215 today.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00300">

Kodiak Partners is valuing a business at a 12% required return. The free cash flows for Years 1 through 4 have a present value of \$1,200,000, and the Year 4 cash flow of \$200,000 is expected to grow 4% a year forever after that. Present value of \$1 factors at 12% are 0.635518 for four periods and 0.567427 for five periods. What is the value today of the business's cash flows?

- \$2,301,565
  > This divides the Year 5 cash flow by the 12% required return alone. A growing perpetuity is divided by the rate less the growth rate, 12% - 4% = 8%.
- \$2,675,310
  > This discounts the terminal value for five periods. The growing perpetuity formula gives a value at the end of Year 4, one period before the first cash flow it covers, so it is discounted four periods.
- \$2,788,795
  > This divides the Year 4 cash flow, \$200,000, by 8%. The formula uses the next period's cash flow, \$200,000 × 1.04 = \$208,000.
- [o] \$2,852,347
  > The terminal value at the end of Year 4 is \$208,000 ÷ (0.12 - 0.04) = \$2,600,000, worth \$1,652,347 today, and \$1,200,000 + \$1,652,347 = \$2,852,347.

The cash flows after Year 4 form a growing perpetuity whose first payment is the Year 5 cash flow, \$200,000 × 1.04 = \$208,000. Its value at the end of Year 4 is \$208,000 ÷ (0.12 - 0.04) = \$2,600,000. Discounted four periods, that is \$2,600,000 × 0.635518 = \$1,652,347. Adding the \$1,200,000 present value of the Year 1 to 4 cash flows gives \$2,852,347.

```drawing
id: FIG-BAR-00290
# The value of Year 5 and on lands at the end of Year 4
text: A timeline. Today: $2,852,347. End of Year 4: $2,600,000, or $1,652,347 today. A period: $1,200,000 today. A period: $208,000, and 4% more each year.
timeline 0..8
- 0 w=300 Today ;; $2,852,347
- 4 w=520 End of Year 4 ;; $2,600,000, or $1,652,347 today
- span gray 0..4 $1,200,000 today
- span green 4..8 $208,000, and 4% more each year
```

</MultipleChoice>

---

## Net Present Value (NPV) {/* #net-present-value-npv */}

NPV measures how much value a project creates. Discount every expected cash flow at the required rate of return, then subtract the initial investment.

$$
NPV = \sum_{t=1}^{n} \frac{CF_t}{(1 + r)^t} - C_0
$$

<Picture name="npv-cash-ladder" />

$CF_t$ is the cash flow in period $t$, $r$ is the required rate of return (often the company's WACC), and $C_0$ is the initial investment. A positive NPV means the project earns more than the required return and should be accepted. A negative NPV means it should be rejected. At zero, the project earns exactly the required return.

**Example (Polar Inc.):** Polar Inc. is considering a \$50,000 equipment purchase that will generate cash flows of \$15,000 a year for five years. The required rate of return is 10%.

$$
NPV = 15{,}000 \times \frac{1 - (1.10)^{-5}}{0.10} - 50{,}000 = 15{,}000 \times 3.7908 - 50{,}000 = 56{,}862 - 50{,}000 = \$6{,}862
$$

The NPV is positive, so Polar Inc. should accept the project.

```drawing
id: FIG-BAR-00063
# Each later $15,000 is worth less today
text: What each of Polar Inc.'s five receipts of $15,000 is worth today at 10%: $13,636 for Year 1, $12,397 for Year 2, $11,270 for Year 3, $10,245 for Year 4, and $9,314 for Year 5. Together they are worth $56,862, which is $6,862 more than the $50,000 cost.
columns h=400 $
- gray Year 1 | 13636
- gray Year 2 | 12397
- gray Year 3 | 11270
- gray Year 4 | 10245
- green Year 5 | 9314
small Together worth $56,862, against a cost of $50,000
```

:::warning[Common Exam Pitfall]

NPV uses **incremental after-tax cash flows**, not accounting income. Depreciation is not a cash flow, but it reduces taxes, so include its tax savings (depreciation × tax rate). Also include changes in working capital and the after-tax salvage value. **Sunk costs** (money already spent) are irrelevant.

:::

<MultipleChoice id="MCQ-BAR-00301">

Cub Entertainment is considering a \$120,000 sound system that would produce after-tax operating cash flows of \$32,000 a year for five years, including depreciation tax savings, and be sold, fully depreciated, for \$10,000 at the end of Year 5. Last year Cub spent \$8,000 on an acoustic study for it. Its income tax rate is 25%, and the five-period factors at its 10% required return are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.620921 |
| Present value of an ordinary annuity of \$1 | 3.790787 |

What is the net present value of the sound system?

- (\$2,038)
  > This also subtracts the \$8,000 acoustic study. That cost is sunk: Cub has spent it whether or not it buys the system.
- \$1,305
  > This leaves out the salvage value. The \$7,500 Cub keeps after tax from selling the system is a terminal cash flow worth \$4,657 today.
- [o] \$5,962
  > The annual cash flows are worth \$32,000 × 3.790787 = \$121,305, and the after-tax salvage of \$7,500 is worth \$4,657, for \$125,962 against the \$120,000 cost.
- \$7,514
  > This discounts the full \$10,000 sale price. The system is fully depreciated, so the whole price is a taxable gain, and Cub keeps only \$7,500 after tax.

The after-tax salvage value is \$10,000 × (1 - 25%) = \$7,500, received at the end of Year 5. NPV = \$32,000 × 3.790787 + \$7,500 × 0.620921 - \$120,000 = \$121,305 + \$4,657 - \$120,000 = \$5,962. The NPV is positive, so Cub should buy the system. Charging the sunk study to the project would turn the NPV negative and reject a project that creates value.

```drawing
id: FIG-BAR-00291
# A system worth $5,962, with the old study left out
text: A running total: Five years of cash, $121,305; sale, after tax, plus $4,657; cost, minus $120,000; net present value, $5,962.
bridge h=360 $
- (start) Five years // of cash | 121305
- Sale, // after tax | +4657
- Cost | -120000
- (total) Net present // value | 5962
[phone]
table | Amount
- Five years of cash | $121,305
- Sale, after tax | 4,657
- Cost | (120,000)
- (total) Net present value | $5,962
```

</MultipleChoice>

### Estimating the Cash Flows {/* #estimating-the-cash-flows */}

<Picture name="half-line" />

Exam questions often give revenues, costs, and depreciation instead of cash flows, so you have to build the cash flows yourself. They fall into three groups. The **initial outlay** is the purchase price, installation, and any added working capital, less the after-tax proceeds from selling an asset being replaced. The **annual operating cash flows** are the incremental cash revenues less cash expenses, after tax, plus the tax saved by depreciation. The **terminal cash flows** at the end are the after-tax salvage value and the recovery of working capital.

$$
\text{Annual After-Tax Cash Flow} = (\text{Cash Revenues} - \text{Cash Expenses}) \times (1 - T) + \text{Depreciation} \times T
$$

**Example (Panda Industries):** A \$100,000 machine with a five-year life and no salvage value would add \$60,000 a year of revenue and \$20,000 of cash operating costs. Straight-line depreciation is \$20,000 a year, and the tax rate is 25%. The annual after-tax cash flow is (\$60,000 - \$20,000) × 0.75 + \$20,000 × 0.25 = \$30,000 + \$5,000 = **\$35,000**. Adding depreciation back to net income gives the same answer: net income is (\$60,000 - \$20,000 - \$20,000) × 0.75 = \$15,000, and \$15,000 + \$20,000 = \$35,000.

<MultipleChoice id="MCQ-BAR-00302">

Kodiak Partners is considering a \$200,000 machine with a four-year life and no salvage value, depreciated straight-line. It would add \$150,000 a year of cash revenue, \$70,000 a year of cash operating costs, and \$20,000 of inventory at the start, recovered at the end of Year 4. Kodiak's income tax rate is 25%, and the four-period factors at its 10% required return are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.683013 |
| Present value of an ordinary annuity of \$1 | 3.169865 |

What is the net present value of the machine?

- \$9,815
  > This counts the \$20,000 of inventory as an outlay at the start but leaves out its recovery at the end of Year 4, which is worth \$20,000 × 0.683013 = \$13,660 today.
- [o] \$23,475
  > The annual cash flow is \$80,000 × 75% + \$50,000 × 25% = \$72,500, with a present value of \$229,815. Adding \$13,660 for the recovered inventory and subtracting the \$220,000 invested at the start leaves \$23,475.
- \$29,815
  > This leaves out the working capital, or recovers it at the end without discounting it. Tying up \$20,000 for four years has a cost, because the recovery is worth only \$13,660 today.
- \$47,249
  > This ignores income taxes. The \$80,000 a year of added pretax cash flow is taxed at 25%, and the depreciation tax shield offsets only part of that tax.

The initial outlay is the \$200,000 machine plus \$20,000 of working capital, \$220,000 in all. The annual after-tax cash flow is (\$150,000 - \$70,000) × (1 - 25%) + \$50,000 × 25% = \$60,000 + \$12,500 = \$72,500. NPV = \$72,500 × 3.169865 + \$20,000 × 0.683013 - \$220,000 = \$229,815 + \$13,660 - \$220,000 = \$23,475. Working capital is neither depreciated nor taxed: it goes out at the start and comes back at the end, so its cost is the time value of the money tied up.

```drawing
id: FIG-BAR-00292
# Working capital goes out first and comes back last
text: A timeline. Today: pays $220,000: $20,000 of it for inventory. End of Year 4: $20,000 comes back. A period: $72,500 a year after tax.
timeline 0..4
- 0 w=440 Today: pays $220,000 ;; $20,000 of it for inventory
- 4 w=440 End of Year 4 ;; __$20,000__ comes back
- span green 0..4 $72,500 a year after tax
```

</MultipleChoice>

### Which Cash Flows Count {/* #which-cash-flows-count */}

<Picture name="machine-comes-back" />

One test settles most questions about what belongs in an NPV. Ask what happens to the cash if the company says yes, then ask what happens if it says no, and count only the difference. A feasibility study that is already paid for costs the same either way, so it is a sunk cost and stays out. So does a manager's salary that the company will pay whatever it decides. Rent that the company would lose by using its own building for the project is an **opportunity cost**, and it counts, because saying yes ends it.

Two items often go wrong:

- **Interest stays out.** If the company borrows to pay for the project, leave the interest and the loan payments out of the cash flows. The discount rate is the company's cost of capital, which already covers what lenders and shareholders require. Subtracting interest as well would charge for the money twice.
- **The sale of an old asset counts after tax.** The cash from the sale is the price. The asset's tax basis is not cash, but it decides the tax. A price above the basis is a gain that is taxed, and a price below it is a loss that saves tax.

| Kodiak Partners sells an old machine for \$24,000 | Tax basis of \$10,000 | Tax basis of \$40,000 |
|---|--:|--:|
| Gain or (loss) | \$14,000 | (\$16,000) |
| Tax (paid) or saved at 25% | (\$3,500) | \$4,000 |
| **Cash that Kodiak keeps** | **\$20,500** | **\$28,000** |

The buyer pays the same price in both cases. Kodiak comes out ahead when the basis is higher, because the loss reduces its tax bill.

### Tax Depreciation and the Timing of Tax Savings {/* #tax-depreciation-and-the-timing-of-tax-savings */}

<Picture name="tax-return" />

The depreciation tax shield comes from the depreciation a company deducts on its **tax return**, which need not match the depreciation in its financial statements. A company can use straight-line depreciation for its books and an accelerated method for taxes (in the United States, MACRS). Either way, the total deduction over the asset's life is its cost, so the undiscounted tax savings are the same. What changes is timing. Accelerated depreciation moves deductions, and the tax they save, into the early years, and money saved sooner is worth more. Faster tax depreciation therefore raises the present value of the tax shield, and with it the project's NPV, without changing the pretax cash flows at all.

**Example (Polar Inc.):** Polar Inc. buys a \$240,000 machine with a three-year life and no salvage value. Its tax rate is 25%, and its required return is 10%. Straight-line depreciation of \$80,000 a year saves \$20,000 of tax a year, worth \$20,000 × 2.486852 = \$49,737 today. If Polar instead deducts \$120,000, \$80,000, and \$40,000 in Years 1 to 3, it saves \$30,000, \$20,000, and \$10,000 of tax:

$$
\$30{,}000 \times 0.909091 + \$20{,}000 \times 0.826446 + \$10{,}000 \times 0.751315 = \$51{,}315
$$

Both schedules save \$60,000 of tax in total, but the accelerated one is worth \$1,578 more today, and the machine's NPV rises by the same amount.

```drawing
id: FIG-BAR-00064
# The same tax saved, only sooner
text: The tax that depreciation saves Polar Inc. each year. Straight-line saves $20,000 in each of Years 1 to 3. Accelerated depreciation saves $30,000, $20,000, and $10,000. Both save $60,000, but the accelerated savings are worth $1,578 more today.
columns h=400 $
- (legend) gray Straight-line
- (legend) green Accelerated
- Year 1 | 20000 | 30000
- Year 2 | 20000 | 20000
- Year 3 | 20000 | 10000
[phone]
columns h=400 $
- (legend) gray Straight-line
- (legend) green Accelerated
- Year 1 | 20 | 30
- Year 2 | 20 | 20
- Year 3 | 20 | 10
small In thousands
```

<MultipleChoice id="MCQ-BAR-00303">

Sun Bear Co. is buying a \$400,000 machine with no salvage value that will save \$130,000 a year of cash operating costs for four years. It will depreciate the machine straight-line in its financial statements but deduct \$160,000, \$120,000, \$80,000, and \$40,000 on its tax returns for Years 1 through 4. Its income tax rate is 25%. Present value factors at its 10% required return are:

| Period | Present value of \$1 |
|---|---:|
| 1 | 0.909091 |
| 2 | 0.826446 |
| 3 | 0.751315 |
| 4 | 0.683013 |

The present value of an ordinary annuity of \$1 for four periods is 3.169865. What is the present value of the tax the machine's depreciation will save?

- \$79,247
  > This uses the straight-line depreciation in the financial statements, \$100,000 a year, which would save \$25,000 of tax a year. The tax savings come from the deductions on the tax return.
- [o] \$83,013
  > The deductions save \$40,000, \$30,000, \$20,000, and \$10,000 of tax in Years 1 to 4, worth \$36,364 + \$24,793 + \$15,026 + \$6,830 = \$83,013 today.
- \$100,000
  > This adds up the tax savings without discounting them. The savings arrive over four years, so each one is discounted for its year.
- \$332,054
  > This is the present value of the deductions themselves. Depreciation is not a cash flow; what Sun Bear keeps is the tax it saves, 25% of each deduction.

The tax shield depends on the deductions on the tax return. Each year's saving is 25% of that year's deduction: \$40,000, \$30,000, \$20,000, and \$10,000. Discounted at 10%, they are worth \$83,013. Straight-line deductions would save the same \$100,000 in total but would be worth only \$25,000 × 3.169865 = \$79,247, because more of the savings would come later. The \$130,000 of operating savings is part of the machine's cash flows but not of its tax shield.

```drawing
id: FIG-BAR-00293
# The deductions on the tax return set the savings
text: A table. 1, Deduction: $160,000; Tax saved, 25%: $40,000; Worth today: $36,364. 2, Deduction: 120,000; Tax saved, 25%: 30,000; Worth today: 24,793. 3, Deduction: 80,000; Tax saved, 25%: 20,000; Worth today: 15,026. 4, Deduction: 40,000; Tax saved, 25%: 10,000; Worth today: 6,830. Total, Deduction: $400,000; Tax saved, 25%: $100,000; Worth today: $83,013.
table Year | Deduction | Tax saved, 25% | Worth today
- 1 | $160,000 | $40,000 | $36,364
- 2 | 120,000 | 30,000 | 24,793
- 3 | 80,000 | 20,000 | 15,026
- 4 | 40,000 | 10,000 | 6,830
- (total) Total | $400,000 | $100,000 | $83,013
[phone]
table Year | Tax saved | Worth today
- 1 | $40,000 | $36,364
- 2 | 30,000 | 24,793
- 3 | 20,000 | 15,026
- 4 | 10,000 | 6,830
- (total) Total | $100,000 | $83,013
```

</MultipleChoice>

### A Whole Project from Start to Finish {/* #a-whole-project-from-start-to-finish */}

<Picture name="worker-and-machine" />

**Example (Bear Co.):** Bear Co. is considering a machine that costs \$150,000 installed and will last three years. Last year it paid \$8,000 for a study of the idea. The machine needs \$12,000 of extra inventory, which Bear will use up at the end of Year 3. It would add \$110,000 a year of cash revenue and \$34,000 of cash costs. Tax depreciation is \$50,000 a year, and Bear expects to sell the machine for \$10,000 at the end, when its tax basis is zero. The tax rate is 25%, and the required return is 10%.

- **Today:** \$150,000 + \$12,000 = **\$162,000** out. The study is a sunk cost.
- **Each year:** (\$110,000 - \$34,000) × 75% + \$50,000 × 25% = \$57,000 + \$12,500 = **\$69,500** in.
- **At the end of Year 3, in addition:** \$10,000 × 75% + \$12,000 = \$7,500 + \$12,000 = **\$19,500** in. Getting the working capital back is not income, so it is not taxed.

| Cash flow | Factor at 10% | Present value |
|---|--:|--:|
| \$69,500 a year for three years | 2.486852 | \$172,836 |
| \$19,500 at the end of Year 3 | 0.751315 | 14,651 |
| \$162,000 today | 1.000000 | (162,000) |
| **NPV** | | **\$25,487** |

Bear should buy the machine. Subtracting the \$8,000 study would understate the NPV, and in a closer case it could turn a good project down.

**How wrong could the estimates be?** Divide the NPV by the annuity factor to find how much annual after-tax cash the project could lose before its NPV falls to zero: \$25,487 ÷ 2.486852 = \$10,249. Before tax, that is \$10,249 ÷ 75% = \$13,665 a year, about 12% of the \$110,000 of revenue that Bear expects. A project with little room deserves a second look at its sales forecast, even when its NPV is positive.

---

## Internal Rate of Return (IRR) {/* #internal-rate-of-return-irr */}

The IRR is the discount rate that makes a project's NPV exactly zero. It is the project's expected rate of return.

$$
0 = \sum_{t=1}^{n} \frac{CF_t}{(1 + IRR)^t} - C_0
$$

<Picture name="rate-finder" />

Accept the project if its IRR exceeds the required rate of return, and reject it if the IRR is lower. When the cash flows are an even annuity, you can find the IRR from the annuity factor. For Polar Inc.'s project, the factor is \$50,000 ÷ \$15,000 = 3.3333. The five-year annuity factors are 3.3522 at 15% and 3.2743 at 16%, so the IRR is a little over 15% (about 15.2%). That beats the 10% required return, which agrees with the positive NPV.

IRR is easy to communicate, but it has weaknesses:

| Limitation | Explanation |
|---|---|
| Multiple IRRs | Cash flows that change sign more than once can produce more than one IRR |
| Scale | IRR ignores the size of the investment; a small project can have a higher IRR but a lower NPV |
| Reinvestment assumption | IRR assumes cash flows are reinvested at the IRR itself, which may be unrealistic |
| Mutually exclusive projects | IRR can rank projects differently from NPV when they differ in size or timing |

When NPV and IRR rank mutually exclusive projects differently, **follow NPV**. It measures the dollars of value added and assumes reinvestment at the required rate of return, which is more realistic.

<MultipleChoice id="MCQ-BAR-00304">

Bear Co. must choose one of two mutually exclusive projects. Both have five-year lives and the same risk, and Bear's required return is 12%. Bear has enough capital for either one.

| Project | Initial investment | NPV at 12% | IRR |
|---|---:|---:|---:|
| North | \$100,000 | \$34,042 | 25% |
| South | 400,000 | 61,091 | 18% |

Which project should Bear choose, and why?

- North, because its IRR is higher
  > IRR ignores the size of the investment: North's higher rate is earned on only \$100,000. When IRR and NPV rank mutually exclusive projects differently, follow NPV.
- [o] South, because it adds more value
  > NPV measures the dollars of value a project adds, \$61,091 for South against \$34,042 for North, and assumes reinvestment at the required return.
- North, because it costs less to undertake
  > A smaller outlay matters only when capital is limited, and Bear can fund either project. What matters is the value each one adds.
- Both, because each IRR exceeds the required return
  > Accepting every project whose IRR beats the required return works for independent projects. These are mutually exclusive, so Bear can take only one.

Both projects clear the 12% required return, so the question is which one to take. IRR favors North, but a percentage says nothing about scale: North earns 25% on \$100,000, while South earns 18% on four times as much. NPV measures the dollars of value added, and South adds \$27,049 more. IRR also assumes that cash flows are reinvested at the IRR itself, which is less realistic than NPV's assumption of reinvestment at the required return. When the two rank mutually exclusive projects differently, follow NPV.

</MultipleChoice>

### Why IRR and NPV Can Disagree {/* #why-irr-and-npv-can-disagree */}

<Picture name="two-ways-up-the-hill" />

Two projects with the same cost can trade places because of **timing**. A higher discount rate takes the most from cash that arrives late, so the NPV of a project that pays late falls faster as the rate rises. Draw each project's NPV against the discount rate, and the two lines may cross.

**Example (Cub Entertainment):** Cub Entertainment can build an arcade or a theater, but not both. Each costs \$50,000, and the required return is 10%.

| | Arcade | Theater |
|---|--:|--:|
| Year 1 cash flow | \$40,000 | \$5,000 |
| Year 2 cash flow | \$15,000 | \$15,000 |
| Year 3 cash flow | \$5,500 | \$50,000 |
| IRR | **14.6%** | 13.7% |
| NPV at 10% | \$2,893 | **\$4,508** |

The arcade has the higher IRR, and the theater has the higher NPV. The lines cross at about 12.8%. If Cub's money cost more than that, the arcade would be worth more. Because it costs 10%, the theater is.

```drawing
id: FIG-BAR-01508
# Below 12.8%, the theater is worth more
text: The net present value of Cub Entertainment's two projects at discount rates from 0% to 20%. At 10%, the theater is worth $4,508 and the arcade $2,893. The theater's line falls faster, and the two cross at about 12.8%. The arcade's value reaches zero at 14.6%, and the theater's at 13.7%.
chart h=520 x=0..20 y=-10000..20000:10000 $ xt="0 0%, 5 5%, 10 10%, 15 15%, 20 20%"
- hline gray 0
- line dark 0,10500 2,8816 4,7219 6,5704 8,4263 10,2893 12,1587 14,342 16,-846 18,-1981 20,-3067 at=1.2,5200 ;; Arcade
- line green 0,20000 2,16436 4,13126 6,10048 8,7181 10,4508 12,2011 14,-323 16,-2509 18,-4558 20,-6481 at=4.6,15600 ;; Theater
- dot green 10,4508 at=10.4,8600 ;; $4,508
- dot dark 10,2893 at=8.2,-2600 ;; $2,893
small Net present value, by discount rate
```

**Why believe NPV?** The arcade returns \$40,000 after one year, and Cub has to put that money somewhere. IRR assumes that it goes on earning 14.6%. NPV assumes that it earns 10%, the return that Cub can really count on. At 10%, the arcade's cash grows to \$40,000 × 1.21 + \$15,000 × 1.10 + \$5,500 = \$70,400 by the end of Year 3, and the theater's to \$5,000 × 1.21 + \$15,000 × 1.10 + \$50,000 = \$72,550. The higher rate did not leave more money.

**Two IRRs.** A project whose cash flows change direction twice can break even at two rates. Suppose a quarry costs \$40,000 today, brings in \$94,000 after one year, and costs \$54,600 to clean up after two. Its NPV is zero at 5% and again at 30%, so comparing "the" IRR with the required return tells Cub nothing. Its NPV at 10%, \$94,000 ÷ 1.10 - \$54,600 ÷ 1.21 - \$40,000 = \$331, still gives a clear answer.

### Mutually Exclusive Projects with Unequal Lives {/* #mutually-exclusive-projects-with-unequal-lives */}

<Picture name="hourglass" />

Comparing NPVs assumes that the alternatives cover the same span of time. Suppose two machines can do the same job, one lasting three years and the other six, and the company will keep doing the job, replacing whichever machine it picks when it wears out. The six-year machine's NPV looks bigger partly because it runs twice as long. To compare the two fairly, convert each NPV into an **equivalent annual annuity** (EAA): the level amount, received every year of the project's own life, whose present value equals the NPV.

$$
EAA = \frac{NPV}{\text{Annuity factor for the project's life}}
$$

Choose the alternative with the higher EAA. When the alternatives produce the same benefits and differ only in cost, the same idea gives an **equivalent annual cost**: divide each alternative's present value of costs by its own annuity factor, and choose the lower.

**Example (Panda Industries):** At 10%, Machine Short has an NPV of \$20,000 over three years, and Machine Long an NPV of \$28,000 over six. Their EAAs are \$20,000 ÷ 2.486852 = \$8,042 and \$28,000 ÷ 4.355261 = \$6,429, so Short is the better choice even though its NPV is lower. To check, buying Short now and again in three years gives \$20,000 + \$20,000 × 0.751315 = \$35,026 of NPV over six years, more than Long's \$28,000.

<MultipleChoice id="MCQ-BAR-00305">

Polar Inc. needs a pump for a process it will run indefinitely. Pump X costs \$50,000 plus \$8,000 a year to operate and lasts three years. Pump Y costs \$80,000 plus \$6,000 a year and lasts six years. Neither has a salvage value. Annuity factors at Polar's 10% required return are 2.486852 for three periods and 4.355261 for six. Ignoring income taxes, what is the equivalent annual cost of the pump Polar should choose?

- \$18,369
  > This spreads Pump Y's \$80,000 price over its six years but leaves out its \$6,000 a year of operating cost.
- \$19,333
  > This divides each pump's price by its life in years, \$80,000 ÷ 6 + \$6,000 for Pump Y. Spreading a cost paid today over later years must allow for interest, so divide by the annuity factor.
- [o] \$24,369
  > Pump Y's costs have a present value of \$80,000 + \$6,000 × 4.355261 = \$106,132, and \$106,132 ÷ 4.355261 = \$24,369 a year, less than Pump X's \$28,106.
- \$28,106
  > This is Pump X's equivalent annual cost, chosen because its present value of costs, \$69,895, is lower than Pump Y's \$106,132. That comparison ignores that Pump Y serves twice as long.

Pump X's costs have a present value of \$50,000 + \$8,000 × 2.486852 = \$69,895, an equivalent annual cost of \$69,895 ÷ 2.486852 = \$28,106. Pump Y's have a present value of \$106,132, an equivalent annual cost of \$106,132 ÷ 4.355261 = \$24,369. Comparing the present values directly would favor Pump X, but they cover different periods. Per year of service, Pump Y costs \$3,737 less, so Polar should choose it.

```drawing
id: FIG-BAR-00295
# Spread over the years it lasts, Pump Y costs less
text: Bars to compare. Pump X, for each of its three years: $28,106: $20,106 (its price) and $8,000 (operating cost). Pump Y, for each of its six years: $24,369: $18,369 (its price) and $6,000 (operating cost).
stack max=28106 Pump X, for each of its three years: $28,106
- gray 20106 $20,106 ;; Its price
- dark 8000 $8,000 ;; Operating cost
stack max=28106 Pump Y, for each of its six years: $24,369
- green 18369 $18,369 ;; Its price
- dark 6000 $6,000 ;; Operating cost
```

</MultipleChoice>

---

## Payback Period {/* #payback-period */}

The payback period is the time it takes to recover the initial investment from the project's cash flows. When cash flows are uneven, count the full years before recovery and then add the fraction of the next year needed:

$$
\text{Payback Period} = \text{Years before full recovery} + \frac{\text{Unrecovered cost at start of year}}{\text{Cash flow during that year}}
$$

**Example (Kodiak Partners):** Kodiak Partners invests \$40,000 in a project with these cash flows:

| Year | Cash Flow | Cumulative |
|---|--:|--:|
| 1 | \$12,000 | \$12,000 |
| 2 | \$14,000 | \$26,000 |
| 3 | \$16,000 | \$42,000 |
| 4 | \$10,000 | \$52,000 |

$$
\text{Payback} = 2 + \frac{40{,}000 - 26{,}000}{16{,}000} = 2 + \frac{14{,}000}{16{,}000} = 2.875 \text{ years}
$$

<Picture name="payback-hole" />

Payback is simple and highlights how quickly cash comes back, which matters to a cash-constrained company and serves as a rough risk screen. Its weaknesses are just as clear: it ignores everything after the payback date, and the simple version ignores the time value of money. The **discounted payback period** fixes the second problem by using the present values of the cash flows, but it still ignores cash flows after payback.

At a 10% discount rate, the present values of Kodiak's four cash flows are \$10,909, \$11,570, \$12,021, and \$6,830. After three years they total \$34,500, so the discounted payback period is 3 + (\$40,000 - \$34,500) ÷ \$6,830 = **3.81 years**, nearly a year longer than simple payback. A project that never pays back in present value terms has a negative NPV.

```drawing
id: FIG-BAR-00065
# Counted at today's value, payback takes a year longer
text: How Kodiak Partners recovers its $40,000. The cash received adds up to $12,000, $26,000, $42,000, and $52,000 over four years, and passes $40,000 after 2.875 years. Counted at its present value, it adds up to $10,909, $22,479, $34,500, and $41,330, and passes $40,000 after 3.81 years.
chart h=520 x=0..4 y=0..60000:20000 $ xt="0 0, 1 1, 2 2, 3 3, 4 4"
- hline gray 40000 ;; The cost
- line gray 0,0 1,12000 2,26000 3,42000 4,52000 at=0.9,27000 ;; Cash received
- line green 0,0 1,10909 2,22479 3,34500 4,41330 at=2.2,13000 ;; Its present value
- dot gray 2.875,40000 at=2.25,50000 ;; 2.875 years
- dot green 3.81,40000 at=3.45,27000 ;; 3.81 years
small Cumulative cash, by years
[phone]
chart h=560 x=0..4 y=0..60000:20000 $ xt="0 0, 1 1, 2 2, 3 3, 4 4"
- hline gray 40000
- line gray 0,0 1,12000 2,26000 3,42000 4,52000 at=0.25,29000 ;; Cash received
- line green 0,0 1,10909 2,22479 3,34500 4,41330 at=1.7,8000 ;; Present value
- dot gray 2.875,40000 at=1.2,50000 ;; 2.875 years
- dot green 3.81,40000 at=2.65,21000 ;; 3.81 years
small Cumulative cash, by years
```

<MultipleChoice id="MCQ-BAR-00306">

Panda Industries is considering a \$60,000 project with a required return of 10%. Its cash flows arrive at the end of each year:

| Year | Cash flow | Present value of \$1 at 10% |
|---|---:|---:|
| 1 | \$30,000 | 0.909091 |
| 2 | 20,000 | 0.826446 |
| 3 | 20,000 | 0.751315 |
| 4 | 15,000 | 0.683013 |

What is the project's discounted payback period?

- 2.50 years
  > This is the simple payback period: \$50,000 comes back in two years, and \$10,000 of Year 3's \$20,000 is needed. Discounted payback uses present values, which recover the cost more slowly.
- 3.08 years
  > This finds the right year but measures the fraction with Year 4's undiscounted \$15,000. The \$1,172 still to recover is a present value, so divide it by Year 4's present value, \$10,245.
- [o] 3.11 years
  > The present values reach \$58,828 by the end of Year 3, leaving \$1,172 to recover from Year 4's present value of \$10,245: 3 + 0.11 = 3.11 years.
- 3.47 years
  > This divides the \$60,000 by the average present value per year (\$69,073 ÷ 4). That shortcut works only for even cash flows, and these are uneven.

| Year | Present value | Cumulative |
|---|---:|---:|
| 1 | \$27,273 | \$27,273 |
| 2 | 16,529 | 43,802 |
| 3 | 15,026 | 58,828 |
| 4 | 10,245 | 69,073 |

Discounted payback = 3 + (\$60,000 - \$58,828) ÷ \$10,245 = 3.11 years. A project that pays back in present value terms within its life has a positive NPV, here \$9,073, but like simple payback, the measure ignores whatever comes after the cost is recovered.

</MultipleChoice>

---

## Accounting Rate of Return (ARR) {/* #accounting-rate-of-return-arr */}

ARR uses accounting income instead of cash flows. It divides average annual net income by the average investment:

$$
ARR = \frac{\text{Average Annual Net Income}}{\text{Average Investment}}
$$

$$
\text{Average Investment} = \frac{\text{Initial Investment} + \text{Salvage Value}}{2}
$$

**Example (Bear Co.):** Bear Co. invests \$80,000 in equipment with no salvage value. Average annual net income is \$10,000.

$$
ARR = \frac{10{,}000}{(80{,}000 + 0) \div 2} = \frac{10{,}000}{40{,}000} = 25\%
$$

ARR is easy to compute from the accounting records, but it ignores the time value of money and is based on income rather than cash. It should not be the only basis for a decision.

<MultipleChoice id="MCQ-BAR-00307">

Grizzly Industries is considering equipment that costs \$90,000, has a four-year life, and has a \$10,000 salvage value. Grizzly uses straight-line depreciation. The equipment would increase annual net cash inflows by \$32,000. Ignore income taxes. Based on the average investment, what is the equipment's accounting rate of return?

- [o] 24.00%
  > Annual net income is the \$32,000 cash inflow less \$20,000 of depreciation, or \$12,000. The average investment is (\$90,000 + \$10,000) ÷ 2 = \$50,000, and \$12,000 ÷ \$50,000 = 24%.
- 26.67%
  > This leaves the salvage value out of the average investment, using \$90,000 ÷ 2 = \$45,000. The equipment is never carried below \$10,000, so the average investment is \$50,000.
- 30.00%
  > This subtracts the salvage value in finding the average investment, (\$90,000 - \$10,000) ÷ 2 = \$40,000. The average of the starting and ending carrying amounts adds the two.
- 64.00%
  > This divides the \$32,000 cash inflow by the average investment. ARR uses accounting income, so the \$20,000 of annual depreciation must be subtracted first.

Depreciation is (\$90,000 - \$10,000) ÷ 4 = \$20,000 a year, so average annual net income is \$32,000 - \$20,000 = \$12,000. The carrying amount falls from \$90,000 to \$10,000, an average of \$50,000. ARR = \$12,000 ÷ \$50,000 = 24%. Unlike NPV and IRR, ARR uses income rather than cash flows and ignores when the returns arrive.

```drawing
id: FIG-BAR-00297
# The average investment is halfway down to salvage
text: The amount invested in each year: $90,000 at the start, $70,000 after Year 1, $50,000 after Year 2, $30,000 after Year 3, and $10,000 after Year 4. The average is $50,000, and income of $12,000 on it is 24%.
columns h=340 $
- gray Start | 90000
- gray Year 1 | 70000
- green Year 2 | 50000
- gray Year 3 | 30000
- gray Year 4 | 10000
small Income of $12,000 on an average of $50,000 is 24%.
```

</MultipleChoice>

---

## Profitability Index (PI) {/* #profitability-index-pi */}

The profitability index is the present value of future cash flows per dollar invested. It is most useful under **capital rationing**, when a company has more positive-NPV projects than it can fund and must rank them.

$$
PI = \frac{PV \text{ of future cash flows}}{C_0}
$$

<Picture name="cash" />

A PI above 1.0 means the project creates value (it is the same as a positive NPV). A PI below 1.0 means it does not.

**Example (Polar Inc.):** From the NPV example, the PV of future cash flows is \$56,862 and the investment is \$50,000.

$$
PI = \frac{56{,}862}{50{,}000} = 1.137
$$

Each dollar invested returns about \$1.14 in present value.

Under capital rationing, rank the projects by PI and fund them in that order until the budget runs out. When projects cannot be split, the ranking is only a starting point. If the next project in line does not fit, skip it and look for a smaller one that does, and check whether another combination that fits the budget has a higher total NPV. The goal is the largest total NPV the budget can buy, not the highest ratio.

**Example (Kodiak Partners):** Kodiak Partners has \$300,000 to invest. It cannot do part of a project.

| Project | Cost | NPV | PI |
|---|--:|--:|--:|
| A | \$180,000 | \$45,000 | 1.25 |
| B | \$150,000 | \$33,000 | 1.22 |
| C | \$150,000 | \$30,000 | 1.20 |

Project A has the highest index, but it leaves \$120,000 that neither of the others fits. Projects B and C use the whole budget and add \$33,000 + \$30,000 = **\$63,000**, against \$45,000 for A alone. Kodiak should choose B and C.

<MultipleChoice id="MCQ-BAR-00308">

Polar Inc. has \$500,000 to invest this year and four independent projects, none of which can be done in part:

| Project | Initial investment | Present value of future cash flows |
|---|---:|---:|
| Alder | \$200,000 | \$260,000 |
| Birch | 300,000 | 375,000 |
| Cedar | 100,000 | 140,000 |
| Dogwood | 200,000 | 240,000 |

If Polar chooses the projects that create the most value within its budget, what total net present value will it obtain?

- \$100,000
  > This takes Cedar and Alder, the two highest profitability indexes, then stops because Birch does not fit. Dogwood fits in the \$200,000 that is left and adds \$40,000.
- \$135,000
  > This ranks the projects by NPV and takes Birch and Alder, which use the whole budget. Cedar and Dogwood together cost the same as Birch and add \$5,000 more NPV.
- [o] \$140,000
  > Alder, Cedar, and Dogwood use exactly \$500,000 and have NPVs of \$60,000, \$40,000, and \$40,000.
- \$215,000
  > This adds the NPVs of all four projects, which would cost \$800,000. Under capital rationing, Polar can fund only \$500,000 of them.

The profitability indexes are Cedar 1.40, Alder 1.30, Birch 1.25, and Dogwood 1.20. Taking projects in that order, Cedar and Alder use \$300,000, Birch (\$300,000) no longer fits, and Dogwood (\$200,000) uses the rest. Their total NPV is \$40,000 + \$60,000 + \$40,000 = \$140,000, more than any other combination that fits, including Alder and Birch (\$135,000). When projects cannot be split, the PI ranking is a starting point; the test is the largest total NPV the budget can buy.

```drawing
id: FIG-BAR-00298
# Three projects fill the budget with the most value
text: Bars to compare. Cedar, Alder, and Dogwood add $140,000: Cedar ($40,000), Alder ($60,000) and Dogwood ($40,000). Alder and Birch add $135,000: Alder ($60,000) and Birch ($75,000).
stack max=500000 Cedar, Alder, and Dogwood add $140,000
- green 100000 Cedar ;; $40,000
- green 200000 Alder ;; $60,000
- green 200000 Dogwood ;; $40,000
stack max=500000 Alder and Birch add $135,000
- gray 200000 Alder ;; $60,000
- gray 300000 Birch ;; $75,000
```

</MultipleChoice>

---

## Economic Value Added (EVA) {/* #economic-value-added-eva */}

EVA asks whether a business, division, or project earns more than the cost of the capital it uses. It is a form of **residual income**: profit left after charging for capital.

$$
EVA = NOPAT - (WACC \times \text{Invested Capital})
$$

NOPAT is net operating profit after taxes, usually operating income (EBIT) × (1 - tax rate). It is measured before interest, because the capital charge already covers the return lenders require as well as shareholders. WACC is the weighted average cost of capital, and invested capital is the total capital employed: the debt and equity that finance the business.

**Example (Polar Inc.):** Polar Inc. has NOPAT of \$500,000, invested capital of \$3,000,000, and a WACC of 12%.

$$
EVA = 500{,}000 - (0.12 \times 3{,}000{,}000) = 500{,}000 - 360{,}000 = \$140{,}000
$$

A positive EVA means Polar earns more than its investors require. A negative EVA means the company is destroying value, even if its accounting profit is positive. EVA is used mainly to evaluate the performance of existing operations, while NPV is used to choose new projects.

<MultipleChoice id="MCQ-BAR-00309">

Bear Co.'s Northern division reports operating income (EBIT) of \$1,200,000 and interest expense of \$200,000. The division has total assets of \$7,000,000 and invested capital (debt plus equity) of \$6,000,000. Bear's income tax rate is 25%, its weighted average cost of capital is 11%, and its cost of equity is 12.5%. What is the division's economic value added?

- \$90,000
  > This starts from net income, (\$1,200,000 - \$200,000) × 75% = \$750,000, which has already been charged for interest. The capital charge at the WACC covers the lenders too, so EVA starts from NOPAT, before interest.
- \$130,000
  > This charges the 11% WACC on total assets of \$7,000,000. The capital charge applies to the invested capital supplied by lenders and shareholders, \$6,000,000.
- \$150,000
  > This charges the 12.5% cost of equity on all of the invested capital. The capital includes debt as well as equity, so the charge uses the weighted average cost of capital.
- [o] \$240,000
  > NOPAT is \$1,200,000 × (1 - 25%) = \$900,000, and the capital charge is 11% × \$6,000,000 = \$660,000, so EVA is \$900,000 - \$660,000.

EVA = NOPAT - (WACC × invested capital) = \$900,000 - \$660,000 = \$240,000. NOPAT is operating income after tax but before interest, because the charge for capital at the WACC already covers the return that both lenders and shareholders require. Subtracting interest as well would charge the lenders' return twice. The division earns \$240,000 more than its capital costs, so it is creating value.

</MultipleChoice>

### EVA Versus Return on Investment {/* #eva-versus-return-on-investment */}

<Picture name="manager-says-no" />

Many companies judge division managers by **return on investment** (ROI), a percentage such as NOPAT divided by invested capital. ROI is easy to compare across divisions of different sizes, but it can steer a manager away from investments the company wants. A manager whose division already earns a high ROI will turn down a project that earns more than the cost of capital but less than the division's current return, because taking it would pull the average down.

EVA does not have this problem. A project adds to EVA whenever its NOPAT exceeds its own capital charge, that is, whenever its return exceeds the WACC, whatever the division earns now. Because what raises EVA is also what creates value for the company, EVA promotes **goal congruence**: the manager's interest and the company's interest point the same way.

**Example (Polar Inc.):** Polar's Southern division earns NOPAT of \$600,000 on invested capital of \$3,000,000, an ROI of 20%. Polar's WACC is 12%. The manager can invest \$1,000,000 in a project that would earn NOPAT of \$150,000 a year, a 15% return.

| | Without the project | With the project |
|---|---:|---:|
| NOPAT | \$600,000 | \$750,000 |
| Invested capital | \$3,000,000 | \$4,000,000 |
| ROI | 20.00% | 18.75% |
| Capital charge at 12% | \$360,000 | \$480,000 |
| EVA | \$240,000 | \$270,000 |

The project lowers ROI but raises EVA by \$30,000 (\$150,000 - 12% × \$1,000,000). It earns more than the capital it uses costs, so Polar is better off with it. A manager judged on ROI would reject it; a manager judged on EVA would accept it.

```drawing
id: FIG-BAR-00066
# The project beats the cost of capital, not the division
text: The returns that Polar Inc.'s Southern division compares. The cost of capital is 12%, the project returns 15%, and the division already earns 20%. A manager judged on return on investment rejects the project. One judged on EVA accepts it.
columns h=380 %
- gray Cost of // capital | 12%
- green The project | 15%
- gray The division // now | 20%
```

<MultipleChoice id="MCQ-BAR-00310">

Kodiak Partners' Eastern division earns NOPAT of \$900,000 on invested capital of \$6,000,000. A \$2,000,000 project would add \$260,000 a year to NOPAT, and Kodiak's weighted average cost of capital is 10%. The division manager's bonus depends on return on investment. If she acts in her own interest, what will the manager do, and why?

- [o] Reject it, because it would lower the division's ROI
  > The division earns 15% now (\$900,000 ÷ \$6,000,000). The project earns 13% (\$260,000 ÷ \$2,000,000), so with it the division's ROI falls to \$1,160,000 ÷ \$8,000,000 = 14.5%, and the manager's bonus falls with it.
- Accept it, because it would raise the division's ROI
  > The project's 13% return is below the division's current 15%, so adding it lowers the division's ROI to 14.5% rather than raising it.
- Reject it, because it would lower the division's EVA
  > The project raises EVA. It earns \$260,000 against a capital charge of 10% × \$2,000,000 = \$200,000, adding \$60,000 to the division's EVA.
- Accept it, because its return exceeds the cost of capital
  > This is what Kodiak wants and what a manager judged on EVA would do. This manager is judged on ROI, which the project lowers.

The project's 13% return exceeds Kodiak's 10% cost of capital, so it adds value: the division's EVA rises from \$900,000 - \$600,000 = \$300,000 to \$1,160,000 - \$800,000 = \$360,000. But it earns less than the division's current 15% ROI, so it drags ROI down to 14.5%. A manager paid on ROI rejects a project the company would want, which is the goal-congruence problem that EVA avoids.

```drawing
id: FIG-BAR-00300
# The project lowers ROI but raises EVA
text: A table. NOPAT, Now: $900,000; With the project: $1,160,000. Invested capital, Now: $6,000,000; With the project: $8,000,000. Return on investment, Now: 15%; With the project: 14.5%. Economic value added, Now: $300,000; With the project: $360,000.
table Eastern division | Now | With the project
- NOPAT | $900,000 | $1,160,000
- Invested capital | $6,000,000 | $8,000,000
- Return on investment | 15% | __=yellow 14.5%__
- Economic value added | $300,000 | __$360,000__
[phone]
table Division | Now | After
- ROI | 15% | __=yellow 14.5%__
- EVA | $300,000 | __$360,000__
```

</MultipleChoice>

---

## Comparison of Capital Budgeting Methods {/* #comparison-of-capital-budgeting-methods */}

| Method | Considers Time Value? | Uses Cash Flows? | Measures Value Created? | Best Use |
|---|---|---|---|---|
| NPV | Yes | Yes | Yes (dollar amount) | Primary accept-or-reject tool |
| IRR | Yes | Yes | Yes (percentage) | Quick return benchmark |
| Payback | No (simple version) | Yes | No | Liquidity screening |
| Discounted payback | Yes | Yes | No | Improved liquidity screening |
| ARR | No | No (uses income) | No | Accounting performance |
| PI | Yes | Yes | Yes (ratio) | Ranking under capital rationing |
| EVA | Yes (through WACC) | No (uses NOPAT) | Yes (dollar amount) | Performance of existing operations |

:::tip[Exam Strategy]

When a question asks which method is most appropriate, remember the pattern: **NPV** for accept-or-reject and mutually exclusive choices, **PI** when capital is limited, **payback** for liquidity and risk screening, and **EVA** for measuring the performance of operations already in place.

:::

<MultipleChoice id="MCQ-BAR-00311">

Which of the following capital budgeting methods ignores the time value of money and measures returns with accounting income rather than cash flows?

- [o] Accounting rate of return
  > ARR divides average annual net income by the average investment, with no discounting, so it uses income and ignores when the returns arrive.
- Discounted payback period
  > Discounted payback uses the present values of cash flows, so it does consider the time value of money. Its weakness is that it ignores cash flows after payback.
- Economic value added (EVA)
  > EVA uses NOPAT, an income measure, but its capital charge at the WACC brings in the time value of money.
- Simple payback period
  > Simple payback ignores the time value of money, but it measures recovery with cash flows, not accounting income.

Of the common methods, only the accounting rate of return fails both tests: it uses accounting income and does no discounting. Simple payback fails only the first (it ignores the time value of money but uses cash), and EVA only the second (it uses NOPAT but charges for capital at the WACC). NPV, IRR, discounted payback, and the profitability index use discounted cash flows.

```drawing
id: FIG-BAR-00301
# Only one method fails both tests
text: A table. Accounting rate of return, Time value of money: Ignored; Cash or income: Income. Simple payback, Time value of money: Ignored; Cash or income: Cash. EVA, Time value of money: In the charge for capital; Cash or income: Income. NPV and IRR, Time value of money: Discounted; Cash or income: Cash.
table Method | Time value of money | Cash or income
- Accounting rate of return | __Ignored__ | __Income__
- Simple payback | Ignored | Cash
- EVA | In the charge for capital | Income
- NPV and IRR | Discounted | Cash
[phone]
table Method | Time value | Uses
- Accounting rate // of return | __Ignored__ | __Income__
- Payback | Ignored | Cash
- EVA | Charged | Income
- NPV, IRR | Discounted | Cash
```

</MultipleChoice>

---

## Relevant Costs: Make, Buy, or Replace {/* #relevant-costs-make-buy-or-replace */}

<Picture name="make-or-buy" />

Make-or-buy and system replacement decisions use the same principle: only **differential (incremental)** costs and revenues matter. Sunk costs, and fixed costs that will be incurred whichever option is chosen, are irrelevant.

**Example (Cub Entertainment):** Cub Entertainment makes a component at these per-unit costs:

| Cost Element | Per Unit |
|---|--:|
| Direct materials | \$8.00 |
| Direct labor | \$12.00 |
| Variable overhead | \$5.00 |
| Fixed overhead (avoidable) | \$3.00 |
| Fixed overhead (unavoidable) | \$7.00 |
| **Total cost to make** | **\$35.00** |

An outside supplier offers the component for \$27.00 per unit. The \$7.00 of unavoidable fixed overhead stays whichever option Cub chooses, so it is excluded. The relevant cost to make is \$8 + \$12 + \$5 + \$3 = **\$28.00**, which exceeds the \$27.00 price. On the numbers alone, Cub should buy.

An **opportunity cost** belongs in the comparison too. Suppose that buying would free factory space Cub could rent out for \$20,000 a year, and Cub uses 10,000 components a year. Making the component then also gives up \$2.00 of rent per unit, so the relevant cost to make rises to \$30.00. That is also the **highest price** Cub could pay a supplier without lowering its operating income: at \$30.00, buying and making leave Cub equally well off.

The numbers are not the whole decision. Management should also ask whether the supplier can meet quality standards and deliver reliably, whether the freed capacity can be used for other profitable work (an opportunity cost that would strengthen the case for buying), whether outsourcing would expose proprietary processes, and how the change affects the workforce.

A **system replacement** decision compares the incremental cash flows of the new system (its cost, operating savings, and any sale proceeds from the old system, all after tax) with those of keeping the old one. The book value of the old system is a sunk cost and does not matter, except for the tax effect of selling it.

<MultipleChoice id="MCQ-BAR-00312">

Polar Inc. makes 20,000 units a year of a part, at these costs per unit:

| Cost | Per unit |
|---|---:|
| Direct materials | \$6 |
| Direct labor | 9 |
| Variable overhead | 4 |
| Fixed overhead | 8 |

Of the fixed overhead, \$2 per unit is the salary of a supervisor whom Polar would let go if it bought the part; the rest is allocated plant cost that would continue. A supplier offers the part at \$22 per unit. Buying it would free space that Polar could rent out for \$50,000 a year. What is the highest price per unit Polar could pay without lowering its operating income?

- \$19.00
  > This counts only the variable costs of making the part. The \$2 supervisor's salary is also avoidable, and buying frees space worth \$50,000 a year.
- \$21.00
  > This counts every avoidable cost of making the part but leaves out the \$50,000 of rent Polar gives up by making it, or \$2.50 per unit.
- [o] \$23.50
  > Buying avoids \$21 per unit of cost (\$6 + \$9 + \$4 + \$2) and earns \$2.50 per unit of rent (\$50,000 ÷ 20,000), so Polar is equally well off buying at \$23.50.
- \$27.00
  > This is the full cost to make, including \$6 per unit of allocated fixed overhead that continues whether Polar makes or buys the part.

Making the part costs Polar \$420,000 a year that it could avoid (20,000 × \$21) plus the \$50,000 of rent it gives up, \$470,000 in all, or \$23.50 per unit. At any price below \$23.50, buying raises operating income. At the supplier's \$22 price, buying saves \$1.50 per unit, or \$30,000 a year, before qualitative factors such as quality and reliability of supply.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00313">

Panda Industries plans to replace its warehouse system. The new system costs \$180,000 installed. The old system has a book value of \$50,000 and can be sold today for \$30,000, and the loss on the sale is deductible at Panda's 25% income tax rate. Last year Panda paid a consultant \$12,000 to study the replacement. What is the net initial cash outlay for the replacement?

- \$130,000
  > This subtracts the old system's \$50,000 book value. Panda receives only \$30,000 for it, plus the tax saved on the loss; book value matters only through that tax effect.
- [o] \$145,000
  > The \$20,000 loss on the sale saves \$5,000 of tax, so the old system brings in \$35,000 after tax, and \$180,000 - \$35,000 = \$145,000.
- \$150,000
  > This ignores the tax effect of selling the old system. Selling it \$20,000 below book value creates a deductible loss that saves \$5,000 of tax.
- \$155,000
  > This treats the \$5,000 tax effect as a cost, as if the sale produced a taxable gain. Selling below book value produces a deductible loss, which saves tax.

The initial outlay is the cost of the new system less the after-tax proceeds from selling the old one. The sale brings in \$30,000, and the \$20,000 loss (\$50,000 - \$30,000) saves \$20,000 × 25% = \$5,000 of tax, so the old system contributes \$35,000. The net outlay is \$180,000 - \$35,000 = \$145,000. The old system's book value is sunk except for this tax effect, and the \$12,000 consultant's fee is sunk entirely.

```drawing
id: FIG-BAR-00303
# The old system pays part of the way
text: A running total: New system, $180,000; sale of the old one, minus $30,000; tax saved on the loss, minus $5,000; net outlay, $145,000.
bridge h=360 min=100000 $
- (start) New system | 180000
- Sale of // the old one | -30000
- Tax saved // on the loss | -5000
- (total) Net outlay | 145000
small The columns start at $100,000.
[phone]
table | Amount
- New system | $180,000
- Sale of the old one | (30,000)
- Tax saved on the loss | (5,000)
- (total) Net outlay | $145,000
```

</MultipleChoice>

### Annual and Terminal Cash Flows in a Replacement Decision {/* #annual-and-terminal-cash-flows-in-a-replacement-decision */}

<Picture name="truck-sale" />

After the initial outlay, a replacement decision needs the **incremental** cash flows of each later year: what changes if the company replaces the old asset rather than keeping it. Two pieces make up each year's flow. The operating savings are taxed, so the company keeps them net of tax. And the new asset's depreciation replaces the old asset's, so only the **increase** in depreciation adds to the tax shield. Keeping the old asset would have gone on producing its own depreciation deductions, which the company gives up by selling it.

$$
\text{Annual Cash Flow} = \text{Cash Savings} \times (1 - T) + (\text{New Depreciation} - \text{Old Depreciation}) \times T
$$

The same logic applies at the end of the project. The terminal cash flow is the new asset's after-tax salvage value less the after-tax salvage value the old asset would have brought if the company had kept it.

**Example (Panda Industries):** Panda's new \$180,000 warehouse system will be depreciated straight-line over five years to no salvage value, \$36,000 a year. The old system's \$50,000 book value would have been depreciated over the same five years, \$10,000 a year. The new system saves \$40,000 a year of operating cost, and Panda's tax rate is 25%. Each year's incremental cash flow is \$40,000 × 75% + (\$36,000 - \$10,000) × 25% = \$30,000 + \$6,500 = \$36,500. Counting the new system's full depreciation would overstate it at \$39,000. At the end of Year 5, Panda expects to sell the new system for \$15,000, while the old one would have sold for \$3,000. Both would be fully depreciated, so each sale is fully taxable, and the terminal cash flow is \$15,000 × 75% - \$3,000 × 75% = \$11,250 - \$2,250 = \$9,000.

<MultipleChoice id="MCQ-BAR-00314">

Bear Co. may replace a packing machine that has four years of depreciation left at \$15,000 a year and could be sold today for \$40,000. The new machine would cost \$200,000, be depreciated straight-line to zero over four years, and cut cash operating costs by \$45,000 a year. Bear's income tax rate is 30%. What is the incremental after-tax cash flow from the replacement in each of Years 1 through 4?

- \$7,000
  > This is the change in net income, (\$45,000 - \$35,000) × 70%. Depreciation is not a cash outflow, so the \$35,000 increase in depreciation must be added back.
- \$31,500
  > This counts the after-tax savings, \$45,000 × 70%, but leaves out the tax saved on the \$35,000 increase in depreciation.
- [o] \$42,000
  > The after-tax savings are \$45,000 × 70% = \$31,500, and depreciation rises from \$15,000 to \$50,000 a year, which saves \$35,000 × 30% = \$10,500 of tax.
- \$46,500
  > This takes the tax shield on the new machine's full \$50,000 of depreciation, \$15,000. Bear gives up the old machine's \$15,000 of depreciation, so only the \$35,000 increase saves tax.

The new machine's depreciation is \$200,000 ÷ 4 = \$50,000 a year, \$35,000 more than the old machine's \$15,000. The incremental cash flow is \$45,000 × (1 - 30%) + \$35,000 × 30% = \$31,500 + \$10,500 = \$42,000 a year. The \$40,000 sale price of the old machine affects the initial outlay, not the annual flows.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00315">

If Sloth Security replaces its servers, it can sell the new ones for \$30,000 at the end of Year 4. If it keeps the old ones, it can sell them then for \$8,000. Either set would be fully depreciated. The new servers would save \$20,000 a year of operating costs, and Sloth's income tax rate is 25%. What is the incremental after-tax cash flow from salvage at the end of Year 4?

- [o] \$16,500
  > The new servers bring in \$30,000 × 75% = \$22,500 after tax, and replacing gives up the \$8,000 × 75% = \$6,000 the old servers would have brought, so the difference is \$16,500.
- \$22,000
  > This is the difference in sale prices before tax. Both sets are fully depreciated, so each sale is a taxable gain, and Sloth keeps only 75% of the difference.
- \$22,500
  > This is the new servers' after-tax salvage value alone. Replacing them means giving up the \$6,000 the old servers would have brought after tax.
- \$28,500
  > This adds the old servers' after-tax salvage value instead of subtracting it. Sloth receives it only if it keeps the old servers, so replacing them gives it up.

The terminal flow in a replacement is the difference between the two salvage values, each after tax. Because both sets would be fully depreciated, each sale price is a taxable gain: (\$30,000 - \$8,000) × (1 - 25%) = \$16,500. The \$20,000 of annual savings belongs in the annual cash flows, not the terminal flow.

</MultipleChoice>

### Making a Part with a New Machine {/* #making-a-part-with-a-new-machine */}

Sometimes a company can make a part only if it buys a machine first. One year's costs are then not enough to decide. The price of the machine, the tax that its depreciation saves, and the cash that comes back at the end all belong in the comparison, and net present value brings them together. Keep buying is the starting point, with a net present value of zero, and each machine is measured by what would change.

**Example (Sun Bear Foods):** Sun Bear Foods buys 400,000 boxes a year for \$1.00 each. Two machines could make them, and either one would be depreciated straight-line to zero over four years.

- The small machine costs \$160,000, makes a box for \$0.65, and adds \$40,000 a year of fixed costs.
- The big machine costs \$600,000, makes a box for \$0.25, adds \$50,000 a year of fixed costs, and can be sold for \$100,000 after Year 4.
- Either one ties up \$40,000 of working capital, which comes back after Year 4.
- The tax rate is 25% and the cost of capital is 12%. The four-year annuity factor is 3.037349, and the factor for Year 4 alone is 0.635518.

The cost sheet also charges each box \$0.10 of factory rent. Sun Bear pays that rent whether it makes the boxes or buys them, so it is left out.

| | Small Machine | Big Machine |
|---|--:|--:|
| Saved on the boxes | \$140,000 | \$300,000 |
| New fixed costs | (40,000) | (50,000) |
| Tax at 25% | (25,000) | (62,500) |
| Tax saved by depreciation | 10,000 | 37,500 |
| **Cash flow each year** | **\$85,000** | **\$225,000** |
| Extra cash in Year 4 | \$40,000 | \$115,000 |
| Cash out on day one | (\$200,000) | (\$640,000) |
| **Net present value** | **\$83,596** | **\$116,489** |
| Payback period | 2.4 years | 2.8 years |
| IRR | 29.5% | 19.8% |

The big machine's extra \$115,000 in Year 4 is its \$40,000 of working capital, which is not taxed, and \$75,000 from the sale, after 25% tax on the full \$100,000, because the machine is fully depreciated by then.

Both machines beat buying. The small one pays for itself sooner and has the higher IRR, but Sun Bear needs only one machine, so it should take the one with the higher net present value, the big one. The extra \$440,000 that the big machine takes on day one earns about 15% a year, which is more than the 12% it costs.

Two more questions come up once the net present value is known:

- **How low would the supplier have to go?** Work backward. A net present value of \$116,489 is the same as \$116,489 ÷ 3.037349 = \$38,352 a year after tax, or \$38,352 ÷ 75% = \$51,136 before tax. Over 400,000 boxes, that is about \$0.13 a box. At a price of about \$0.87, buying would be just as good as making.
- **What if Sun Bear needs fewer boxes?** The big machine has more cost to earn back before it saves anything. At 300,000 boxes a year, the small machine's net present value is still \$3,865, but the big one's is (\$54,363).

```drawing
id: FIG-BAR-01509
# The big machine needs a lot of boxes
text: The net present value of each machine by the number of boxes a year. The small machine is above zero from about 295,000 boxes, and the big one from about 332,000. The big machine is worth more than the small one only above about 364,000 boxes. At 400,000 boxes, the big machine is worth $116,489 and the small one $83,596.
chart h=520 left=215 x=250..420 y=-150000..150000:50000 $ xt="250 250, 300 300, 350 350, 400 400"
- hline gray 0
- line dark 250,-36000 420,99500 at=275,55000 ;; Small machine
- line green 250,-139800 420,150700 at=345,-75000 ;; Big machine
- dot 363.9,54800
small Net present value, by thousands of boxes a year
[phone]
chart h=560 left=222 x=250..420 y=-150000..150000:50000 $ xt="250 250, 300 300, 350 350, 400 400"
- hline gray 0
- line dark 250,-36000 420,99500 at=290,100000 ;; Small machine
- line green 250,-139800 420,150700 at=348,-80000 ;; Big machine
- dot 363.9,54800
small Net present value, by thousands of boxes a year
```

---

## Lease or Buy Decisions {/* #lease-or-buy-decisions */}

A lease-or-buy analysis compares the cost of leasing an asset with the cost of buying it, often with borrowed money.

| Factor | Lease | Buy |
|---|---|---|
| Cash outflows | Periodic lease payments | Purchase price (or loan payments) |
| Tax benefits | Lease payments are deductible (for a lease treated as a true lease for tax purposes) | Depreciation and interest are deductible |
| Residual value | Returns to the lessor | Belongs to the buyer |
| Maintenance | Often included in the lease | Buyer's responsibility |
| Obsolescence risk | Borne by the lessor | Borne by the buyer |

<Picture name="lease-or-buy-van" />

**Decision approach:** Discount the after-tax cash flows of each alternative and choose the one with the **lower present value of cost**. Because leasing is a substitute for borrowing, the usual discount rate is the **after-tax cost of debt**.

**Example (Sloth Security):** Sloth Security needs equipment that costs \$100,000, has a five-year life, and has no salvage value. It can lease the equipment for \$24,000 a year, paid at the end of each year, or buy it with a five-year loan at 8%. Its tax rate is 25%, so its after-tax cost of debt is 8% × (1 - 0.25) = 6%. The five-year annuity factor at 6% is 4.2124.

- **Lease:** The after-tax payment is \$24,000 × (1 - 0.25) = \$18,000 a year. PV = \$18,000 × 4.2124 = **\$75,823**.
- **Buy:** Straight-line depreciation is \$20,000 a year, which saves \$20,000 × 25% = \$5,000 of tax a year, with a PV of \$5,000 × 4.2124 = \$21,062. Discounted at the after-tax borrowing rate, the after-tax loan payments have a PV equal to the \$100,000 borrowed. The PV cost of buying is \$100,000 - \$21,062 = **\$78,938**.

Leasing costs about \$3,100 less in present value terms, so Sloth Security should lease, before considering qualitative factors such as maintenance terms and the risk of obsolescence.

**When the asset can be sold at the end.** A buyer keeps the residual value, and a lessee does not, so a sale at the end can change the answer. Suppose that Sloth could sell the equipment for \$8,000 after Year 5. It would be fully depreciated by then, so the whole price is taxed, and Sloth would keep \$8,000 × 75% = \$6,000. At 6%, that is worth \$6,000 × 0.7473 = \$4,484 today, so the cost of buying falls to \$78,938 - \$4,484 = \$74,454. Now buying costs about \$1,400 less than leasing.

<MultipleChoice id="MCQ-BAR-00316">

Sloth Security can lease delivery vans for \$50,000 a year for four years, paid at the end of each year, or buy them with a four-year loan at 8%. The lease payments are deductible, and Sloth's income tax rate is 25%. Present value factors for an ordinary annuity of \$1 for four periods are 3.465106 at 6% and 3.312127 at 8%. What is the present value of the after-tax cost of leasing?

- \$124,205
  > This discounts the after-tax payments at the 8% pre-tax borrowing rate. Leasing substitutes for borrowing, so the after-tax cash flows are discounted at the after-tax cost of debt, 8% × (1 - 25%) = 6%.
- [o] \$129,941
  > Each payment costs \$50,000 × (1 - 25%) = \$37,500 after tax, and \$37,500 × 3.465106 = \$129,941.
- \$165,606
  > This ignores taxes altogether, discounting the full \$50,000 payments at the pre-tax 8% rate. Both the payments and the discount rate should be after tax.
- \$173,255
  > This discounts the full \$50,000 payments. Lease payments are deductible, so each one costs Sloth only \$37,500 after tax.

The after-tax lease payment is \$50,000 × 75% = \$37,500. Because leasing is a substitute for borrowing, the discount rate is the after-tax cost of debt, 8% × 75% = 6%. The present value of the after-tax cost of leasing is \$37,500 × 3.465106 = \$129,941. Sloth would compare it with the present value of the after-tax cost of buying, discounted at the same 6%, and choose the lower.

```drawing
id: FIG-BAR-00306
# Tax takes a quarter off both the payment and the rate
text: Bars to compare. Each lease payment: $37,500 (after tax) and $12,500 (tax saved). The discount rate: 6% (after-tax cost of debt) and 2% (tax saved).
stack max=50000 Each lease payment
- green 37500 $37,500 ;; After tax
- (hatch) 12500 $12,500 ;; Tax saved
stack max=8 The discount rate
- green 6 6% ;; After-tax cost of debt
- (hatch) 2 2% ;; Tax saved
```

</MultipleChoice>

---

## Black-Scholes Option Pricing Model {/* #black-scholes-option-pricing-model */}

<Picture name="share-price" />

The Black-Scholes model estimates the value of a European-style call option (one that can be exercised only at expiration). The exam does not ask you to solve the formula. It asks how a **change in one input** changes the option's value, with all other inputs held constant.

| Input | Symbol | Effect on Call Value | Why |
|---|---|---|---|
| Current stock price | $S$ | Higher price raises value | The option is closer to, or further into, the money |
| Strike (exercise) price | $K$ | Higher strike lowers value | The holder must pay more to exercise |
| Time to expiration | $T$ | More time raises value | More time for the stock price to rise |
| Risk-free interest rate | $r$ | Higher rate raises value | The present value of the strike price is lower |
| Volatility of the stock | $\sigma$ | Higher volatility raises value | Bigger swings raise the chance of a large payoff, while the loss is capped at the premium |
| Expected dividends | $q$ | Higher dividends lower value | Dividends reduce the stock price, and the option holder does not receive them |

Volatility raises the value of both calls and puts. The risk-free rate moves them in opposite directions: a higher rate raises call values and lowers put values. The stock price, the exercise price, and dividends also work the other way for a put, because its holder gains when the stock falls. More time usually raises the value of a put, since the stock has longer to fall, but it does not always. The holder of a European put also waits longer to receive the exercise price, and when the stock is already far below that price, the wait can matter more. The basic model assumes that stock prices follow a lognormal distribution, that the option can be exercised only at expiration, that volatility and the risk-free rate are constant, and that markets are frictionless. The same inputs drive the fair value of employee stock options, covered in [Stock Compensation](../technical-accounting-assets-and-revenue/stock-compensation.md).

**Example (Bear Co.):** Bear Co.'s stock trades at \$50. A call and a put both have an exercise price of \$50 and one year to run. The risk-free rate is 4%, the volatility is 30%, and Bear pays no dividends. The model puts the call at \$6.88 and the put at \$4.92. The table changes one input at a time and puts it back before the next.

| Change | Call, from \$6.88 | Put, from \$4.92 |
|---|--:|--:|
| Stock price rises to \$55 | \$10.23 | \$3.27 |
| Exercise price rises to \$55 | \$4.81 | \$7.66 |
| Time rises to two years | \$10.14 | \$6.30 |
| Risk-free rate rises to 6% | \$7.36 | \$4.45 |
| Dividends rise to 2% of the price a year | \$6.28 | \$5.31 |
| Volatility rises to 40% | \$8.79 | \$6.83 |

Volatility is the input that surprises people, because investors usually dislike risk. An option is different, since its holder can walk away. Compare two stocks that trade at \$50. At the end of the year, the calm one will be at \$55 or \$45, and the wild one at \$70 or \$30. The holder of a call at \$50 makes \$5 or nothing on the calm stock, and \$20 or nothing on the wild one. The larger drop costs the holder nothing more.

```drawing
id: FIG-BAR-01510
# The wild stock pays more, and its drop costs no more
text: What a call with an exercise price of $50 pays at the end of the year. On the calm stock, it pays $5 if the stock is at $55 and nothing if it is at $45. On the wild stock, it pays $20 if the stock is at $70 and nothing if it is at $30.
columns h=320 $ max=20
- gray Calm, // at $45 | 0
- gray Calm, // at $55 | 5
- green Wild, // at $30 | 0
- green Wild, // at $70 | 20
```

<RealExample logos="tesla, coca-cola" title="One option at 49 cents on the dollar, one at 17">

Tesla valued the stock options that it granted to employees in 2024 with the Black-Scholes model. It expected volatility of 59%, no dividends, and about 4.3 years until the options are used. On average, each option was worth \$114.29, against an average exercise price of \$235.22 ([Form 10-K for 2024](https://www.sec.gov/Archives/edgar/data/1318605/000162828025003063/tsla-20241231.htm)). That is about 49 cents for each dollar of exercise price.

Coca-Cola used the same model for its own 2024 options. It expected volatility of 17.0%, a dividend yield of 3.2%, and 6 years until the options are used. Each was worth \$10.28, against an exercise price of \$60.28 ([Form 10-K for 2024](https://www.sec.gov/Archives/edgar/data/21344/000002134425000011/ko-20241231.htm)), or about 17 cents for each dollar.

Coca-Cola's options had more time to run, which on its own would make them worth more. But Tesla expected its stock to swing more than three times as much, and that made most of the difference. Coca-Cola's dividends pulled the value of its options down, too.

</RealExample>

<MultipleChoice id="MCQ-BAR-00317">

Grizzly Industries is estimating the value of a European call option on its common stock with the Black-Scholes model. Holding all other inputs constant, which of the following changes would decrease the option's value?

- [o] Higher expected dividends on the stock
  > Dividends lower the stock price when they are paid, and the holder of a call does not receive them, so higher expected dividends lower the call's value.
- Higher volatility of the stock's price
  > Volatility raises the value of a call. Bigger price swings raise the chance of a large payoff, while the holder's loss is limited to the premium paid.
- A higher risk-free interest rate
  > A higher rate lowers the present value of the exercise price the holder will pay, which raises the value of a call. It lowers the value of a put.
- A longer time until the option expires
  > More time gives the stock price more chance to rise above the exercise price, which raises the value of a call.

In the Black-Scholes model, a call option is worth more when the stock price, the time to expiration, the risk-free rate, or the volatility is higher, and less when the exercise price or the expected dividends are higher. Dividends work against the holder of a call because they move value out of the stock, through a lower share price, to the shareholders who receive them.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00318">

Polar Inc. holds a European call option and a European put option on the same stock, with the same exercise price and expiration date. Holding all other inputs constant, which of the following changes would increase the value of both options?

- [o] Higher volatility of the stock price
  > Bigger price swings raise the chance of a large payoff on either option, while each holder's loss is capped at the premium paid.
- A higher risk-free interest rate
  > A higher rate lowers the present value of the exercise price. That raises the value of the call but lowers the value of the put, whose holder receives the exercise price.
- A higher current stock price
  > A higher stock price moves the call further into the money and the put further out of it, so the call gains value and the put loses it.
- Higher expected dividends on the stock
  > Dividends lower the stock price when they are paid, which lowers the value of the call and raises the value of the put.

Most inputs move calls and puts in opposite directions, because a call pays off when the stock rises and a put when it falls. A higher stock price, a higher risk-free rate, and lower expected dividends help the call and hurt the put. Volatility is the exception: it raises the value of both, because the holder of either option gains from a large move in its favor and can lose no more than the premium if the move goes the other way.

```drawing
id: FIG-BAR-00308
# Volatility lifts both the call and the put
text: A table. Stock price, Call: More; Put: Less. Risk-free rate, Call: More; Put: Less. Expected dividends, Call: Less; Put: More. Volatility, Call: More; Put: More.
table A rise in | Call | Put
- Stock price | More | Less
- Risk-free rate | More | Less
- Expected dividends | Less | More
- Volatility | __More__ | __More__
```

</MultipleChoice>

### Intrinsic Value and Time Value {/* #intrinsic-value-and-time-value */}

<Picture name="split-share" />

An option's price can be split into two parts. **Intrinsic value** is what the option would be worth if it had to be exercised right now: the stock price minus the exercise price for a call, and the exercise price minus the stock price for a put. It is never less than zero, because the holder would simply not exercise. An option with intrinsic value is **in the money**; one whose exercise price equals the stock price is **at the money**; and one that would pay nothing if exercised now is **out of the money**.

**Time value** is the rest of the price: what a buyer pays for the chance that the stock moves further in the holder's favor before the option expires.

$$
\text{Option Value} = \text{Intrinsic Value} + \text{Time Value}
$$

Only the stock price and the exercise price enter intrinsic value. The other Black-Scholes inputs (volatility, time to expiration, the risk-free rate, and dividends) change an option's value only through its time value. As expiration nears, time value shrinks, and at expiration it is zero, so the option is worth exactly its intrinsic value.

**Example (Bear Co.):** Bear's stock trades at \$48. A call with an exercise price of \$40 sells for \$11. Its intrinsic value is \$48 - \$40 = \$8, so its time value is \$11 - \$8 = \$3. A put on the same stock with the same \$40 exercise price sells for \$1.50. It is out of the money, because no holder would exercise a right to sell at \$40 a share that trades for \$48, so its intrinsic value is \$0 and the whole \$1.50 is time value.

<MultipleChoice id="MCQ-BAR-00319">

Polar Inc.'s common stock trades at \$62 a share. A European put option on the stock, with an exercise price of \$70 and three months until it expires, sells for \$10.50. The stock's annual volatility is 30%. What are the put's intrinsic value and time value, respectively?

- \$0.00; \$10.50
  > This computes intrinsic value as for a call, \$62 - \$70, which is negative and so zero. A put's intrinsic value is the exercise price minus the stock price.
- [o] \$8.00; \$2.50
  > The put lets the holder sell at \$70 a share that is worth \$62, so its intrinsic value is \$8.00, and the remaining \$2.50 of the price is time value.
- \$8.00; \$10.50
  > This treats the whole price as time value. Time value is only the part of the price above intrinsic value, \$10.50 - \$8.00.
- \$10.50; \$0.00
  > This treats the whole price as intrinsic value, which is true only at expiration. With three months left, part of the price is time value.

A put's intrinsic value is the exercise price less the stock price, but not less than zero: \$70 - \$62 = \$8.00, so the put is in the money. Time value is the rest of the price, \$10.50 - \$8.00 = \$2.50. The 30% volatility helps explain why buyers pay for time value, but it is not needed to split the price.

</MultipleChoice>

---

## Worked Example: Grizzly Industries {/* #worked-example-grizzly-industries */}

Grizzly Industries is choosing between two mutually exclusive projects. Each costs \$200,000, and the required rate of return is 12%.

| Year | PV Factor at 12% | Alpha Cash Flow | PV of Alpha | Beta Cash Flow | PV of Beta |
|---|---|--:|--:|--:|--:|
| 1 | 0.8929 | \$80,000 | \$71,432 | \$30,000 | \$26,787 |
| 2 | 0.7972 | \$70,000 | \$55,804 | \$50,000 | \$39,860 |
| 3 | 0.7118 | \$60,000 | \$42,708 | \$70,000 | \$49,826 |
| 4 | 0.6355 | \$40,000 | \$25,420 | \$90,000 | \$57,195 |
| 5 | 0.5674 | \$20,000 | \$11,348 | \$110,000 | \$62,414 |
| **Total** | | **\$270,000** | **\$206,712** | **\$350,000** | **\$236,082** |

**NPV:** Alpha is \$206,712 - \$200,000 = **\$6,712**. Beta is \$236,082 - \$200,000 = **\$36,082**.

**Profitability index:** Alpha is \$206,712 ÷ \$200,000 = **1.034**. Beta is \$236,082 ÷ \$200,000 = **1.180**.

**Simple payback:** Alpha has recovered \$150,000 after two years and needs \$50,000 of Year 3's \$60,000, so payback is 2 + 50/60 = **2.83 years**. Beta has recovered \$150,000 after three years and needs \$50,000 of Year 4's \$90,000, so payback is 3 + 50/90 = **3.56 years**.

**IRR:** With uneven cash flows, the IRR comes from trial and error or a spreadsheet's IRR function. Alpha's is about **13.6%** and Beta's about **17.7%**, so both clear the 12% required return.

| Metric | Project Alpha | Project Beta | Preferred |
|---|---|---|---|
| NPV | \$6,712 | \$36,082 | Beta |
| PI | 1.034 | 1.180 | Beta |
| IRR | 13.6% | 17.7% | Beta |
| Payback | 2.83 years | 3.56 years | Alpha |

<Picture name="alpha-beta-plans" />

Alpha pays back faster because its cash flows come early. Beta's larger later cash flows create far more value even after discounting. Because the projects are mutually exclusive, **Grizzly Industries should choose Project Beta**. This is the classic exam scenario showing why payback should not override NPV.

The answer also depends on the assumptions. If Grizzly's required return rose to 14%, Alpha's NPV would turn negative (about -\$1,400) while Beta's would fall to about \$22,500. A higher discount rate shrinks distant cash flows the most, so projects whose cash arrives late, like Beta, are the most sensitive to the rate.

```drawing
id: FIG-BAR-00067
# Beta is worth more, but it is more sensitive to the rate
text: The net present value of Grizzly Industries' two projects at discount rates from 0% to 20%. At the required 12%, Beta is worth $36,082 and Alpha $6,712. As the rate rises, Beta's value falls faster. It reaches zero at 17.7%, and Alpha's at 13.6%.
chart h=520 x=0..20 y=-50000..150000:50000 $ xt="0 0%, 5 5%, 12 12%, 17.7 17.7%"
- line dark 0,70000 2,57321 4,45613 6,34778 8,24731 10,15396 12,6708 14,-1393 16,-8960 18,-16039 20,-22672 at=2,25000 ;; Alpha
- line green 0,150000 2,126209 4,104648 6,85062 8,67230 10,50960 12,36084 14,22455 16,9945 18,-1560 20,-12159 at=6,120000 ;; Beta
- dot green 12,36082 at=12.4,60000 ;; $36,082
- dot dark 12,6712 at=9.2,-20000 ;; $6,712
small Net present value, by discount rate
[phone]
chart h=560 x=0..20 y=-50000..150000:50000 $ xt="0 0%, 12 12%, 20 20%"
- line dark 0,70000 2,57321 4,45613 6,34778 8,24731 10,15396 12,6708 14,-1393 16,-8960 18,-16039 20,-22672 at=1,20000 ;; Alpha
- line green 0,150000 2,126209 4,104648 6,85062 8,67230 10,50960 12,36084 14,22455 16,9945 18,-1560 20,-12159 at=7,120000 ;; Beta
- dot green 12,36082 at=12.5,68000 ;; $36,082
- dot dark 12,6712 at=6,-25000 ;; $6,712
small Net present value, by discount rate
```

<MultipleChoice id="MCQ-BAR-00320">

At Kodiak Partners' 10% required return, two mutually exclusive \$300,000 projects have positive NPVs. Project Early returns most of its cash in Years 1 and 2, and Project Late, whose NPV is slightly higher, in Years 4 and 5. If the required return rises to 14%, which of the following is most likely?

- Both NPVs fall by the same amount, since both face the same higher rate
  > The same rate does not shrink every cash flow by the same amount. The higher rate is compounded over more periods for distant cash flows, so they lose more value.
- Early's NPV falls more, since its large early cash flows are discounted most
  > Early's cash flows are discounted the least, because they arrive soonest. Cash received in Years 1 and 2 loses little value when the rate rises.
- Neither NPV changes, since the projects' cash flows do not depend on the rate
  > The cash flows themselves do not change, but their present values do. NPV discounts every cash flow at the required return.
- [o] Late's NPV falls more, since its distant cash flows are discounted most
  > A higher rate shrinks cash flows in Years 4 and 5 far more than those in Years 1 and 2, so the project whose cash arrives late is the more sensitive.

A cash flow received in year $t$ is divided by $(1 + r)^t$, so raising the rate cuts the value of distant cash flows the most. Late's NPV falls further than Early's, and its small lead at 10% is likely to disappear: Early may well have the higher NPV at 14%. That is why a project whose cash arrives late deserves a careful look at the discount rate before it is chosen.

```drawing
id: FIG-BAR-00310
# A higher rate takes the most from the latest cash
text: What present value loses when the rate goes from 10% to 14%, by the year of the cash: 3.5% for Year 1, 6.9% for Year 2, 10.2% for Year 3, 13.3% for Year 4, and 16.4% for Year 5.
columns h=340 %
- gray Year 1 | 3.5%
- gray Year 2 | 6.9%
- gray Year 3 | 10.2%
- green Year 4 | 13.3%
- green Year 5 | 16.4%
small What present value loses, by the year of the cash, when the rate goes from 10% to 14%.
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule or formula | What the exam tests |
|---|---|---|
| **Net present value (NPV)** | Present value of incremental after-tax cash inflows minus initial investment; accept if $\text{NPV} > 0$; ignore sunk costs and include working capital recovery and depreciation tax shields | Building year-by-year incremental cash flows and ranking mutually exclusive projects |
| **IRR, payback, and PI** | IRR sets NPV = 0 (reinvestment assumed at IRR); Payback ignores cash flows after recovery and time value; PI = PV of future cash flows ÷ Initial investment | Explaining why NPV and IRR rankings conflict and using PI under capital rationing |
| **Economic Value Added (EVA)** | $\text{EVA} = \text{NOPAT} - (\text{WACC} \times \text{Invested capital})$ | Aligning manager incentives with shareholder value creation better than ROI |
| **Make, buy, replace, or lease** | Compare only future costs that differ between alternatives; include opportunity cost of freed capacity and after-tax lease payments vs. purchase + tax shield | Computing net dollar advantage of outsourcing, replacing equipment, or leasing |
| **Black-Scholes inputs** | Call value rises with stock price, volatility, time to expiration, and risk-free rate, and falls with strike price and dividends; puts reverse stock/strike/rate/dividend direction (volatility still helps, and more time usually does) | Predicting the direction an option's value moves when one input changes |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00321">

Panda Industries is considering buying a note that will pay interest of \$20,000 at the end of each year for five years and its \$200,000 face amount at the end of Year 5. Panda requires an 8% return on the note. Ignore income taxes. Factors at 8% are:

| Factor at 8% | 4 periods | 5 periods |
|---|---:|---:|
| Present value of \$1 | 0.735030 | 0.680583 |
| Present value of an ordinary annuity of \$1 | 3.312127 | 3.992710 |

What is the most Panda should pay for the note?

- [o] \$215,971
  > The interest payments are worth \$20,000 × 3.992710 = \$79,854, and the face amount is worth \$200,000 × 0.680583 = \$136,117, so the note is worth \$215,971.
- \$222,359
  > This values the interest as an annuity due, \$20,000 × (1 + 3.312127). The interest is paid at the end of each year, so it is an ordinary annuity.
- \$279,854
  > This discounts the interest but adds the \$200,000 face amount without discounting it. The face amount is received at the end of Year 5, so it is worth only \$136,117 today.
- \$300,000
  > This adds the cash the note will pay, \$100,000 of interest and \$200,000 of face, without discounting any of it.

The note's value is the present value of both streams at Panda's 8% required return: the five interest payments, an ordinary annuity, and the single face payment at the end of Year 5. \$20,000 × 3.992710 + \$200,000 × 0.680583 = \$79,854 + \$136,117 = \$215,971. The note pays 10% on its face, more than the 8% Panda requires, so it is worth more than its face amount.

```drawing
id: FIG-BAR-00311
# A note that pays more than 8% is worth more than its face
text: Bars to compare. Worth at 8%: $215,971: $79,854 (interest, five payments) and $136,117 (face amount, in Year 5). Face amount: $200,000.
stack max=215971 Worth at 8%: $215,971
- gray 79854 $79,854 ;; Interest, five payments
- green 136117 $136,117 ;; Face amount, in Year 5
stack max=215971 Face amount
- gray 200000 $200,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00322">

Grizzly Industries is considering a \$180,000 investment that would return \$50,000 at the end of each year for five years, with no salvage value. Grizzly's required return is 10%. Present value factors for an ordinary annuity of \$1 for five periods are 3.790787 at 10%, 3.604776 at 12%, and 3.433081 at 14%. What are the investment's approximate internal rate of return and its net present value, respectively?

- About 12%; \$239
  > This discounts the cash flows at 12%, which is about the IRR, so the NPV is close to zero. NPV is measured at the required return, 10%.
- [o] About 12%; \$9,539
  > The IRR's annuity factor is \$180,000 ÷ \$50,000 = 3.6, almost exactly the 12% factor, and the NPV at 10% is \$50,000 × 3.790787 - \$180,000 = \$9,539.
- About 12%; \$70,000
  > This NPV adds the cash flows without discounting them, \$250,000 - \$180,000. NPV discounts each cash flow at the required return.
- About 28%; \$9,539
  > This IRR divides one year's cash flow by the investment, \$50,000 ÷ \$180,000. That ratio ignores the time value of money; the IRR is the rate whose annuity factor equals 3.6.

With even cash flows, the IRR is the rate whose annuity factor equals the investment divided by the annual cash flow: \$180,000 ÷ \$50,000 = 3.6. The five-year factor at 12% is 3.604776, so the IRR is just over 12%. NPV at the 10% required return is \$189,539 - \$180,000 = \$9,539. The two measures agree: the IRR exceeds the required return, and the NPV is positive.

```drawing
id: FIG-BAR-00312
# Net present value crosses zero just past 12%
text: The investment's net present value at three rates: $9,539 at 10%, $239 at 12%, and minus $8,346 at 14%. The line crosses zero just past 12%, which is the internal rate of return.
chart h=480 x=10..14 y=-10000..15000:5000 $ xt="10 10%, 12 12%, 14 14%"
- line green 10,9539 12,239 14,-8346
- dot dark 10,9539 at=10.15,12500 ;; $9,539
- dot green 12,239 at=12.15,2700 ;; $239
- dot dark 14,-8346 at=13.1,-7400 ;; -$8,346
small Net present value, by discount rate
[phone]
chart h=480 x=10..14 y=-10000..15000:5000 $ xt="10 10%, 12 12%, 14 14%"
- line green 10,9539 12,239 14,-8346
- dot dark 10,9539 at=10.15,12500 ;; $9,539
- dot green 12,239 at=12.15,2700 ;; $239
- dot dark 14,-8346 at=11.5,-7400 ;; -$8,346
small Net present value, by discount rate
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00323">

Cub Entertainment is considering a \$120,000 video system with a four-year life and no salvage value, which it would depreciate straight-line. The system would save \$50,000 a year of cash operating costs before tax. Cub's income tax rate is 25%, and its required return is 10%. What is the system's payback period?

- 1.78 years
  > This adds the full \$30,000 of depreciation to the after-tax savings. Depreciation is not a cash flow; what it adds to cash is the tax it saves, \$30,000 × 25% = \$7,500.
- 2.40 years
  > This uses the savings before tax, \$120,000 ÷ \$50,000. Cub pays tax on the savings, so payback must use after-tax cash flows.
- [o] 2.67 years
  > The after-tax cash flow is \$50,000 × 75% + \$30,000 × 25% = \$45,000 a year, and \$120,000 ÷ \$45,000 = 2.67 years.
- 3.20 years
  > This uses the after-tax savings of \$37,500 but leaves out the \$7,500 of tax saved each year by depreciation.

Depreciation is \$120,000 ÷ 4 = \$30,000 a year. The annual after-tax cash flow is \$50,000 × (1 - 25%) + \$30,000 × 25% = \$37,500 + \$7,500 = \$45,000. Because the cash flows are even, payback is \$120,000 ÷ \$45,000 = 2.67 years. Simple payback does not discount, so the 10% required return is not needed.

```drawing
id: FIG-BAR-00313
# At $45,000 a year, the cost is back during Year 3
text: A timeline. Today: Pays $120,000. Year 1: $45,000. Year 2: $90,000. 2.67 years: $120,000. Year 3: $135,000. Year 4: $180,000. Each amount is the cash brought in so far.
timeline 0..4
- 0 Today ;; Pays $120,000
- 1 Year 1 ;; $45,000
- 2 Year 2 ;; $90,000
- 2.67 ^ __2.67 years__ ;; $120,000
- 3 Year 3 ;; $135,000
- 4 Year 4 ;; $180,000
small Each amount is the cash brought in so far.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00324">

Polar Inc. is evaluating a project that requires \$500,000 today and then produces positive cash inflows for six years. At Polar's 10% required return, the present value of the inflows is \$460,000, so the project's profitability index is 0.92. Its simple payback period is 4.1 years. Which of the following is true of the project?

- Its NPV is positive, and its IRR is above 10%
  > A profitability index above zero does not mean a positive NPV. The index compares the present value of the inflows with the outlay, and an index below 1.0 means the inflows are worth less than the outlay.
- Its NPV is positive, but its IRR is below 10%
  > For a project with an outlay followed by inflows, a positive NPV at 10% means the IRR is above 10%, so the two results cannot go together. Here the NPV is negative.
- Its NPV is negative, but its IRR is above 10%
  > The IRR is the rate that brings NPV to zero. The NPV is already negative at 10%, and a higher rate would lower it further, so the IRR must be below 10%.
- [o] Its NPV is negative, and its IRR is below 10%
  > The NPV is \$460,000 - \$500,000 = -\$40,000. Because the NPV is negative at 10%, the rate that makes it zero must be lower than 10%.

A profitability index below 1.0 means that the present value of the inflows is less than the outlay, so the NPV is negative, here -\$40,000. For a project whose outlay comes first and whose later cash flows are all positive, NPV falls as the rate rises, so the IRR, the rate where NPV is zero, must be below 10%. PI, NPV, and IRR all reject the project. The payback period does not change that conclusion.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00325">

Kodiak Partners' Western division has invested capital of \$5,000,000, financed with \$2,000,000 of debt and \$3,000,000 of equity. Kodiak's weighted average cost of capital is 10%, and its income tax rate is 25%. Kodiak wants the division to earn economic value added of \$150,000 next year. What operating income (EBIT) must the division earn to meet the target?

- \$600,000
  > This charges the 10% WACC only on the \$3,000,000 of equity. The capital charge applies to all invested capital, debt and equity alike, which here is \$500,000.
- \$650,000
  > This is the NOPAT the division needs. NOPAT is after tax, so EBIT must be higher: \$650,000 ÷ (1 - 25%).
- \$812,500
  > This grosses up the NOPAT by multiplying by 1.25. Because NOPAT is EBIT × (1 - 25%), EBIT is NOPAT divided by 0.75.
- [o] \$866,667
  > The division needs NOPAT of \$150,000 + 10% × \$5,000,000 = \$650,000, which requires EBIT of \$650,000 ÷ 0.75 = \$866,667.

EVA = NOPAT - (WACC × invested capital), so the NOPAT needed is \$150,000 + \$500,000 = \$650,000. NOPAT = EBIT × (1 - tax rate), so EBIT must be \$650,000 ÷ 0.75 = \$866,667. Check: \$866,667 × 75% = \$650,000, and \$650,000 - \$500,000 = \$150,000.

```drawing
id: FIG-BAR-00315
# EBIT has to cover the tax, the capital, and the target
text: A bar. The EBIT needed: $866,667: $216,667 (tax at 25%), $500,000 (10% on the capital) and $150,000 (EVA).
stack max=866667 The EBIT needed: $866,667
- gray 216667 $216,667 ;; Tax at 25%
- gray 500000 $500,000 ;; 10% on the capital
- green 150000 $150,000 ;; EVA
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00326">

Sun Bear Co. may replace a machine with a book value of \$20,000 and four years of depreciation left at \$5,000 a year, selling it today for \$12,000 at a deductible loss. The new \$100,000 machine would be depreciated straight-line over four years and save \$30,000 a year of cash operating costs. Neither would have a salvage value after Year 4. The income tax rate is 25%, and the four-period ordinary annuity factor at the 10% required return is 3.169865. What is the net present value of the replacement?

- (\$14,678)
  > This leaves out the tax saved by the \$20,000 increase in depreciation, \$5,000 a year, and discounts only the after-tax savings of \$22,500 a year.
- (\$12,829)
  > This ignores the sale of the old machine, as if the outlay were the full \$100,000. Selling it brings in \$12,000 plus \$2,000 of tax saved on the loss.
- (\$829)
  > This ignores the tax saved on the \$8,000 loss from selling the old machine below its book value, which lowers the outlay by \$2,000.
- [o] \$1,171
  > The outlay is \$100,000 - \$12,000 - \$2,000 = \$86,000, and the annual cash flow of \$27,500 has a present value of \$87,171, which exceeds the outlay by \$1,171.

The initial outlay is the new machine's cost less the after-tax proceeds from the old one: \$100,000 - \$12,000 - (\$20,000 - \$12,000) × 25% = \$86,000. Each year's incremental cash flow is \$30,000 × 75% + (\$25,000 - \$5,000) × 25% = \$22,500 + \$5,000 = \$27,500. NPV = \$27,500 × 3.169865 - \$86,000 = \$87,171 - \$86,000 = \$1,171, so the replacement adds a little value. The old machine's book value matters only through the tax effect of selling it.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00327">

Kodiak Partners needs equipment that costs \$200,000, has a four-year life, and has no salvage value. If it buys the equipment, it will borrow the full price with a four-year loan at 8% and depreciate the equipment straight-line. Kodiak's income tax rate is 25%. Present value factors for an ordinary annuity of \$1 for four periods are 3.465106 at 6% and 3.312127 at 8%. What is the present value of the after-tax cost of buying, for comparison with leasing?

- \$43,314
  > This is the present value of the depreciation tax savings alone. They reduce the cost of buying; they are not the cost itself.
- \$150,000
  > This subtracts the four years of depreciation tax savings, \$12,500 a year, without discounting them.
- [o] \$156,686
  > The depreciation tax savings of \$12,500 a year have a present value of \$12,500 × 3.465106 = \$43,314 at the 6% after-tax cost of debt, and \$200,000 - \$43,314 = \$156,686.
- \$158,598
  > This discounts the tax savings at the 8% pretax loan rate. Because the comparison is with borrowing, the cash flows are discounted at the after-tax cost of debt, 8% × 75% = 6%.

Depreciation is \$200,000 ÷ 4 = \$50,000 a year, which saves \$12,500 of tax a year. Discounted at the after-tax cost of debt, 6%, the after-tax loan payments have a present value equal to the \$200,000 borrowed, and the tax savings are worth \$12,500 × 3.465106 = \$43,314. The present value of the after-tax cost of buying is \$200,000 - \$43,314 = \$156,686. Kodiak would lease only if the after-tax lease payments, discounted at 6%, are worth less than that.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00328">

Bear Co. holds a European put option on Polar Inc.'s common stock. Holding all other inputs constant, which of the following changes would increase the value of Bear's put?

- [o] A higher exercise price
  > The put lets Bear sell the stock at the exercise price, so a higher exercise price raises what the put can pay and raises its intrinsic value.
- A higher current stock price
  > A higher stock price moves the put further out of the money. It raises the value of a call but lowers the value of a put.
- A higher risk-free interest rate
  > A higher rate lowers the present value of the exercise price the put's holder will receive, so it lowers the value of a put while raising the value of a call.
- Lower expected dividends on the stock
  > Dividends lower the stock price when they are paid, which helps the holder of a put. Lower expected dividends therefore lower the put's value.

The usual rules for how each input moves an option's value are stated for a call. A put pays off when the stock falls below the exercise price, so most inputs move it the other way: a higher exercise price, a lower stock price, a lower risk-free rate, and higher expected dividends all raise a put's value. Volatility is the exception: it raises the value of both.

```drawing
id: FIG-BAR-00318
# A higher exercise price lifts the put's whole payoff
text: What a put pays at expiration. It pays the exercise price less the stock price, and nothing once the stock is above the exercise price. With a higher exercise price, the whole line moves up and to the right, so the put pays more at every stock price below the higher exercise price.
chart h=440 x=0..100 y=0..80:100 xt="0 Stock at zero, 50 Exercise price, 75 Higher price"
- line gray 0,50 50,0 100,0
- line green 0,75 75,0 100,0
- note 52,48 ;; Pays more with the higher price
small What the put pays at expiration, by the stock's price
[phone]
chart h=440 x=0..100 y=0..80:100 xt="50 Old, 75 Higher"
- line gray 0,50 50,0 100,0
- line green 0,75 75,0 100,0
- note 48,56 ;; Pays more
small What the put pays at expiration, by the stock's price, with the old and the higher exercise price
```

</MultipleChoice>
