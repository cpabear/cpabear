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

</MultipleChoice>

### Perpetuities {/* #perpetuities */}

<Picture name="sale-leaseback-building" />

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

</MultipleChoice>

---

## Net Present Value (NPV) {/* #net-present-value-npv */}

NPV measures how much value a project creates. Discount every expected cash flow at the required rate of return, then subtract the initial investment.

$$
NPV = \sum_{t=1}^{n} \frac{CF_t}{(1 + r)^t} - C_0
$$

<Picture name="capital-mix-scale" />

$CF_t$ is the cash flow in period $t$, $r$ is the required rate of return (often the company's WACC), and $C_0$ is the initial investment. A positive NPV means the project earns more than the required return and should be accepted. A negative NPV means it should be rejected. At zero, the project earns exactly the required return.

**Example (Polar Inc.):** Polar Inc. is considering a \$50,000 equipment purchase that will generate cash flows of \$15,000 a year for five years. The required rate of return is 10%.

$$
NPV = 15{,}000 \times \frac{1 - (1.10)^{-5}}{0.10} - 50{,}000 = 15{,}000 \times 3.7908 - 50{,}000 = 56{,}862 - 50{,}000 = \$6{,}862
$$

The NPV is positive, so Polar Inc. should accept the project.

```drawing
# Discounting at 10% shrinks later $15,000 inflows, still beating the $50,000 cost
text: Present-value bar chart for Polar Inc.'s $50,000 equipment purchase generating $15,000 per year for five years at a 10% required return. Each year's nominal $15,000 cash flow shrinks further when discounted: Year 1 $13,636, Year 2 $12,397, Year 3 $11,270, Year 4 $10,245, and Year 5 $9,314. The five present values sum to $56,862 ($15,000 times 3.7908), exceeding the $50,000 initial outlay by $6,862 NPV (profitability index 1.137, IRR 15.2%).
svg h=480
<path class="gr" d="M170 60H1080M170 140H1080M170 220H1080M170 300H1080M170 380H1080" />
<rect x="200" y="80" width="124" height="300" fill="var(--line)" opacity="0.45" />
<rect x="376" y="80" width="124" height="300" fill="var(--line)" opacity="0.45" />
<rect x="552" y="80" width="124" height="300" fill="var(--line)" opacity="0.45" />
<rect x="728" y="80" width="124" height="300" fill="var(--line)" opacity="0.45" />
<rect x="904" y="80" width="124" height="300" fill="var(--line)" opacity="0.45" />
<rect x="200" y="107" width="124" height="273" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<rect x="376" y="132" width="124" height="248" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<rect x="552" y="155" width="124" height="225" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<rect x="728" y="175" width="124" height="205" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<rect x="904" y="194" width="124" height="186" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<path d="M170 80H1080" stroke="var(--text)" stroke-width="3" stroke-dasharray="10 8" fill="none" />
<path d="M170 44V380H1080" stroke="var(--text)" stroke-width="3" fill="none" />
<text x="150" y="72" text-anchor="end" class="ax">$16k</text>
<text x="150" y="152" text-anchor="end" class="ax">$12k</text>
<text x="150" y="232" text-anchor="end" class="ax">$8k</text>
<text x="150" y="312" text-anchor="end" class="ax">$4k</text>
<text x="150" y="392" text-anchor="end" class="ax">$0</text>
<text x="614" y="64" text-anchor="middle" class="sm" font-weight="500">Nominal cash flow: $15,000/yr ($75,000 total)</text>
<text x="262" y="160" text-anchor="middle" class="g sm">$13.6k</text>
<text x="438" y="186" text-anchor="middle" class="g sm">$12.4k</text>
<text x="614" y="208" text-anchor="middle" class="g sm">$11.3k</text>
<text x="790" y="228" text-anchor="middle" class="g sm">$10.2k</text>
<text x="966" y="248" text-anchor="middle" class="g sm">$9.3k</text>
<text x="262" y="424" text-anchor="middle" font-weight="500">Yr 1</text>
<text x="438" y="424" text-anchor="middle" font-weight="500">Yr 2</text>
<text x="614" y="424" text-anchor="middle" font-weight="500">Yr 3</text>
<text x="790" y="424" text-anchor="middle" font-weight="500">Yr 4</text>
<text x="966" y="424" text-anchor="middle" font-weight="500">Yr 5</text>
<text x="614" y="466" text-anchor="middle" class="ax sm">Shaded gray top = time value discounted at 10%</text>
<rect x="1130" y="76" width="530" height="304" rx="14" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text x="1395" y="128" text-anchor="middle" class="g">Polar Inc. at 10% rate</text>
<text x="1395" y="182" text-anchor="middle" class="sm">PV of 5 inflows: $56,862</text>
<text x="1395" y="232" text-anchor="middle" class="ax sm">Initial outlay (Yr 0): -$50,000</text>
<text x="1395" y="288" text-anchor="middle" font-weight="600">Net present value: +$6,862</text>
<text x="1395" y="340" text-anchor="middle" class="sm">PI = 1.137 | IRR = 15.2% (Accept)</text>
[phone]
svg h=420 w=820
<path class="gr" d="M150 60H770M150 135H770M150 210H770M150 285H770M150 360H770" />
<rect x="174" y="79" width="96" height="281" fill="var(--line)" opacity="0.45" />
<rect x="294" y="79" width="96" height="281" fill="var(--line)" opacity="0.45" />
<rect x="414" y="79" width="96" height="281" fill="var(--line)" opacity="0.45" />
<rect x="534" y="79" width="96" height="281" fill="var(--line)" opacity="0.45" />
<rect x="654" y="79" width="96" height="281" fill="var(--line)" opacity="0.45" />
<rect x="174" y="104" width="96" height="256" fill="var(--tint)" stroke="var(--green)" stroke-width="2.5" />
<rect x="294" y="128" width="96" height="232" fill="var(--tint)" stroke="var(--green)" stroke-width="2.5" />
<rect x="414" y="149" width="96" height="211" fill="var(--tint)" stroke="var(--green)" stroke-width="2.5" />
<rect x="534" y="168" width="96" height="192" fill="var(--tint)" stroke="var(--green)" stroke-width="2.5" />
<rect x="654" y="185" width="96" height="175" fill="var(--tint)" stroke="var(--green)" stroke-width="2.5" />
<path d="M150 79H770" stroke="var(--text)" stroke-width="3" stroke-dasharray="8 8" fill="none" />
<path d="M150 44V360H770" stroke="var(--text)" stroke-width="3" fill="none" />
<text x="136" y="70" text-anchor="end" class="ax sm">$16k</text>
<text x="136" y="145" text-anchor="end" class="ax sm">$12k</text>
<text x="136" y="220" text-anchor="end" class="ax sm">$8k</text>
<text x="136" y="295" text-anchor="end" class="ax sm">$4k</text>
<text x="136" y="370" text-anchor="end" class="ax sm">$0</text>
<text x="462" y="64" text-anchor="middle" class="sm" font-weight="500">Dashed: $15k/yr nominal</text>
<text x="222" y="248" text-anchor="middle" class="g sm">$13.6</text>
<text x="342" y="248" text-anchor="middle" class="g sm">$12.4</text>
<text x="462" y="248" text-anchor="middle" class="g sm">$11.3</text>
<text x="582" y="248" text-anchor="middle" class="g sm">$10.2</text>
<text x="702" y="248" text-anchor="middle" class="g sm">$9.3k</text>
<text x="222" y="400" text-anchor="middle" class="sm" font-weight="500">Yr 1</text>
<text x="342" y="400" text-anchor="middle" class="sm" font-weight="500">Yr 2</text>
<text x="462" y="400" text-anchor="middle" class="sm" font-weight="500">Yr 3</text>
<text x="582" y="400" text-anchor="middle" class="sm" font-weight="500">Yr 4</text>
<text x="702" y="400" text-anchor="middle" class="sm" font-weight="500">Yr 5</text>
eq $56,862 PV | - $50,000 cost | = **+$6,862 NPV**
small Profitability index = 1.137; IRR = 15.2% (beats 10% required return)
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

</MultipleChoice>

### Estimating the Cash Flows {/* #estimating-the-cash-flows */}

<Picture name="working-capital-pipes" />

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

</MultipleChoice>

### Tax Depreciation and the Timing of Tax Savings {/* #tax-depreciation-and-the-timing-of-tax-savings */}

<Picture name="npv-cash-ladder" />

The depreciation tax shield comes from the depreciation a company deducts on its **tax return**, which need not match the depreciation in its financial statements. A company can use straight-line depreciation for its books and an accelerated method for taxes (in the United States, MACRS). Either way, the total deduction over the asset's life is its cost, so the undiscounted tax savings are the same. What changes is timing. Accelerated depreciation moves deductions, and the tax they save, into the early years, and money saved sooner is worth more. Faster tax depreciation therefore raises the present value of the tax shield, and with it the project's NPV, without changing the pretax cash flows at all.

**Example (Polar Inc.):** Polar Inc. buys a \$240,000 machine with a three-year life and no salvage value. Its tax rate is 25%, and its required return is 10%. Straight-line depreciation of \$80,000 a year saves \$20,000 of tax a year, worth \$20,000 × 2.486852 = \$49,737 today. If Polar instead deducts \$120,000, \$80,000, and \$40,000 in Years 1 to 3, it saves \$30,000, \$20,000, and \$10,000 of tax:

$$
\$30{,}000 \times 0.909091 + \$20{,}000 \times 0.826446 + \$10{,}000 \times 0.751315 = \$51{,}315
$$

Both schedules save \$60,000 of tax in total, but the accelerated one is worth \$1,578 more today, and the machine's NPV rises by the same amount.

```drawing
# Same $60,000 total tax savings, worth $1,578 more when accelerated
text: Comparison of straight-line versus accelerated tax depreciation shields on Polar Inc.'s $240,000 machine at a 25% tax rate and 10% discount rate. Straight-line saves $20,000 of tax in each of Years 1, 2, and 3 ($49,737 present value). Accelerated saves $30,000 in Year 1, $20,000 in Year 2, and $10,000 in Year 3 ($51,315 present value). Both total $60,000 nominal, but pulling $10,000 of tax savings two years earlier raises NPV by $1,578.
svg h=460
<path class="gr" d="M170 80H1070M170 180H1070M170 280H1070M170 380H1070" />
<rect x="230" y="180" width="110" height="200" fill="var(--line)" stroke="var(--quiet)" stroke-width="2.5" />
<rect x="350" y="80" width="110" height="300" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<rect x="520" y="180" width="110" height="200" fill="var(--line)" stroke="var(--quiet)" stroke-width="2.5" />
<rect x="640" y="180" width="110" height="200" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<rect x="810" y="180" width="110" height="200" fill="var(--line)" stroke="var(--quiet)" stroke-width="2.5" />
<rect x="930" y="280" width="110" height="100" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<path d="M170 56V380H1070" stroke="var(--text)" stroke-width="3" fill="none" />
<text x="150" y="92" text-anchor="end" class="ax">$30k</text>
<text x="150" y="192" text-anchor="end" class="ax">$20k</text>
<text x="150" y="292" text-anchor="end" class="ax">$10k</text>
<text x="150" y="384" text-anchor="end" class="ax">$0</text>
<text x="285" y="164" text-anchor="middle" class="ax sm">$20k</text>
<text x="405" y="64" text-anchor="middle" class="g sm">$30k</text>
<text x="575" y="164" text-anchor="middle" class="ax sm">$20k</text>
<text x="695" y="164" text-anchor="middle" class="g sm">$20k</text>
<text x="865" y="164" text-anchor="middle" class="ax sm">$20k</text>
<text x="985" y="264" text-anchor="middle" class="g sm">$10k</text>
<text x="345" y="424" text-anchor="middle" font-weight="500">Year 1</text>
<text x="635" y="424" text-anchor="middle" font-weight="500">Year 2</text>
<text x="925" y="424" text-anchor="middle" font-weight="500">Year 3</text>
<rect x="1120" y="76" width="540" height="304" rx="14" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text x="1390" y="128" text-anchor="middle" class="g">Present value at 10%</text>
<text x="1390" y="182" text-anchor="middle" class="ax sm">Gray: Straight-line = $49,737</text>
<text x="1390" y="232" text-anchor="middle" class="g sm">Green: Accelerated = $51,315</text>
<text x="1390" y="286" text-anchor="middle" font-weight="600">Timing gain: +$1,578 NPV</text>
<text x="1390" y="340" text-anchor="middle" class="ax sm">Both save $60,000 nominal tax</text>
[phone]
table tight Year | Straight-line | Accelerated
- Year 1 | $20,000 | $30,000
- Year 2 | $20,000 | $20,000
- Year 3 | $20,000 | $10,000
- (total) PV at 10% | $49,737 | $51,315
small Both save $60,000 nominal; accelerated tax depreciation raises NPV by $1,578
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

</MultipleChoice>

---

## Internal Rate of Return (IRR) {/* #internal-rate-of-return-irr */}

The IRR is the discount rate that makes a project's NPV exactly zero. It is the project's expected rate of return.

$$
0 = \sum_{t=1}^{n} \frac{CF_t}{(1 + IRR)^t} - C_0
$$

<Picture name="calculator-tape" />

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

<Picture name="calendar" />

Payback is simple and highlights how quickly cash comes back, which matters to a cash-constrained company and serves as a rough risk screen. Its weaknesses are just as clear: it ignores everything after the payback date, and the simple version ignores the time value of money. The **discounted payback period** fixes the second problem by using the present values of the cash flows, but it still ignores cash flows after payback.

At a 10% discount rate, the present values of Kodiak's four cash flows are \$10,909, \$11,570, \$12,021, and \$6,830. After three years they total \$34,500, so the discounted payback period is 3 + (\$40,000 - \$34,500) ÷ \$6,830 = **3.81 years**, nearly a year longer than simple payback. A project that never pays back in present value terms has a negative NPV.

```drawing
# Discounting at 10% pushes Kodiak's payback from 2.88 to 3.81 years
text: Cumulative cash-flow recovery chart for Kodiak Partners' $40,000 investment across Years 0 to 4. Undiscounted cumulative cash flows ($12,000, $26,000, $42,000, $52,000) cross the $40,000 cost line at 2.88 years (2.875 years). Discounted at 10%, cumulative present values ($10,909, $22,479, $34,500, $41,330) recover the $40,000 outlay much later at 3.81 years and finish with $1,330 of NPV.
svg h=500
<path class="gr" d="M180 60H1080M180 170H1080M180 280H1080M180 390H1080" />
<path d="M180 170H1080" stroke="var(--text)" stroke-width="3.5" stroke-dasharray="10 8" fill="none" />
<path d="M827 170V390" stroke="var(--text)" stroke-width="2" stroke-dasharray="6 6" fill="none" />
<path d="M1036 170V390" stroke="var(--green)" stroke-width="2" stroke-dasharray="6 6" fill="none" />
<path d="M180 44V390H1080" stroke="var(--text)" stroke-width="3" fill="none" />
<text x="158" y="72" text-anchor="end" class="ax">$60k</text>
<text x="158" y="182" text-anchor="end" font-weight="600">$40k</text>
<text x="158" y="292" text-anchor="end" class="ax">$20k</text>
<text x="158" y="384" text-anchor="end" class="ax">$0</text>
<text x="180" y="434" text-anchor="start" class="ax">Yr 0</text>
<text x="405" y="434" text-anchor="middle" class="ax">Yr 1</text>
<text x="630" y="434" text-anchor="middle" class="ax">Yr 2</text>
<text x="855" y="434" text-anchor="middle" class="ax">Yr 3</text>
<text x="1080" y="434" text-anchor="end" class="ax">Yr 4</text>
<text x="630" y="478" text-anchor="middle" class="ax">Project year (cost recovery threshold = $40,000)</text>
<path d="M180 390L405 324L630 247L855 159L1080 104" stroke="var(--text)" stroke-width="4.5" fill="none" stroke-linejoin="round" />
<path d="M180 390L405 330L630 266L855 200L1080 163" stroke="var(--green)" stroke-width="6" fill="none" stroke-linejoin="round" />
<circle cx="827" cy="170" r="9" fill="var(--text)" />
<circle cx="1036" cy="170" r="10" fill="var(--green)" />
<circle cx="1080" cy="104" r="7" fill="var(--text)" />
<circle cx="1080" cy="163" r="8" fill="var(--green)" />
<text x="206" y="152" text-anchor="start" class="sm" font-weight="500">Initial outlay to recover: $40,000</text>
<text x="810" y="346" text-anchor="end" class="sm" font-weight="500">2.88 yrs</text>
<text x="1020" y="346" text-anchor="end" class="g sm">3.81 yrs</text>
<text x="1104" y="110" font-weight="500">Simple: $52.0k (2.88 yrs)</text>
<text x="1104" y="168" class="g">Discounted: $41.3k (3.81 yrs)</text>
<text x="1104" y="226" class="g sm">NPV at Year 4: +$1,330</text>
<text x="1104" y="274" class="ax sm">Gap: +0.93 yr from 10% rate</text>
[phone]
svg h=450 w=820
<path class="gr" d="M150 70H750M150 170H750M150 270H750M150 370H750" />
<path d="M150 170H750" stroke="var(--text)" stroke-width="3" stroke-dasharray="8 8" fill="none" />
<path d="M582 170V370" stroke="var(--text)" stroke-width="2" stroke-dasharray="6 6" fill="none" />
<path d="M721 170V370" stroke="var(--green)" stroke-width="2" stroke-dasharray="6 6" fill="none" />
<path d="M150 48V370H750" stroke="var(--text)" stroke-width="3" fill="none" />
<text x="136" y="80" text-anchor="end" class="ax sm">$60k</text>
<text x="136" y="180" text-anchor="end" class="sm" font-weight="600">$40k</text>
<text x="136" y="280" text-anchor="end" class="ax sm">$20k</text>
<text x="136" y="380" text-anchor="end" class="ax sm">$0</text>
<text x="150" y="408" text-anchor="middle" class="ax sm">Yr 0</text>
<text x="300" y="408" text-anchor="middle" class="ax sm">Yr 1</text>
<text x="450" y="408" text-anchor="middle" class="ax sm">Yr 2</text>
<text x="600" y="408" text-anchor="middle" class="ax sm">Yr 3</text>
<text x="750" y="408" text-anchor="middle" class="ax sm">Yr 4</text>
<text x="450" y="444" text-anchor="middle" class="ax sm">Project year</text>
<path d="M150 370L300 310L450 240L600 160L750 110" stroke="var(--text)" stroke-width="4" fill="none" />
<path d="M150 370L300 315L450 258L600 198L750 163" stroke="var(--green)" stroke-width="5.5" fill="none" />
<circle cx="582" cy="170" r="8" fill="var(--text)" />
<circle cx="721" cy="170" r="9" fill="var(--green)" />
<text x="170" y="108" class="sm" font-weight="500">Black: Simple (2.88 yrs)</text>
<text x="170" y="150" class="g sm">Green: Discounted (3.81 yrs)</text>
small Cumulative PV crosses the $40,000 outlay at 3.81 years and ends at $41,330 (+$1,330 NPV)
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

<Picture name="scale" />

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

<Picture name="aging-piles" />

The project lowers ROI but raises EVA by \$30,000 (\$150,000 - 12% × \$1,000,000). It earns more than the capital it uses costs, so Polar is better off with it. A manager judged on ROI would reject it; a manager judged on EVA would accept it.

```drawing
# A 15% project drags ROI down from 20%, yet adds $30,000 of EVA
text: Polar Inc.'s Southern division evaluating a $1,000,000 project earning $150,000 NOPAT (15.0% return) against a 12.0% WACC. On the left, ROI falls from 20.00% ($600,000 on $3,000,000) to 18.75% ($750,000 on $4,000,000) because 15.0% is below the division's existing 20.0%, tempting an ROI-judged manager to reject it. On the right, EVA rises by $30,000 ($150,000 NOPAT less $120,000 capital charge at 12%), from $240,000 to $270,000, aligning with shareholder value.
[left 48]
columns h=360
- dark Without // project | 20.00%
- green Project // alone | 15.00%
- gray With // project | 18.75%
small ROI falls (-1.25 pts), even though 15.0% beats the 12.0% WACC
[right]
bridge h=360 $
- (start) gray Without // project | 240000
- green Project // EVA | +30000
- (total) green With // project | 270000
small Project EVA = $150k NOPAT - (12% x $1M capital) = +$30,000
[phone]
table tight Metric | Without | Project | With
- NOPAT | $600k | $150k | $750k
- Capital | $3.0M | $1.0M | $4.0M
- ROI | 20.00% | 15.00% | 18.75%
- EVA (12% WACC) | $240k | +$30k | $270k
small ROI rejects a value-creating project; EVA accepts any return above 12% WACC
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

</MultipleChoice>

---

## Relevant Costs: Make, Buy, or Replace {/* #relevant-costs-make-buy-or-replace */}

<Picture name="tilted-scale" />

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

</MultipleChoice>

### Annual and Terminal Cash Flows in a Replacement Decision {/* #annual-and-terminal-cash-flows-in-a-replacement-decision */}

<Picture name="tax-return" />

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

**Decision approach:** Discount the after-tax cash flows of each alternative and choose the one with the **lower present value of cost**. Because leasing is a substitute for borrowing, the usual discount rate is the **after-tax cost of debt**.

**Example (Sloth Security):** Sloth Security needs equipment that costs \$100,000, has a five-year life, and has no salvage value. It can lease the equipment for \$24,000 a year, paid at the end of each year, or buy it with a five-year loan at 8%. Its tax rate is 25%, so its after-tax cost of debt is 8% × (1 - 0.25) = 6%. The five-year annuity factor at 6% is 4.2124.

- **Lease:** The after-tax payment is \$24,000 × (1 - 0.25) = \$18,000 a year. PV = \$18,000 × 4.2124 = **\$75,823**.
- **Buy:** Straight-line depreciation is \$20,000 a year, which saves \$20,000 × 25% = \$5,000 of tax a year, with a PV of \$5,000 × 4.2124 = \$21,062. Discounted at the after-tax borrowing rate, the after-tax loan payments have a PV equal to the \$100,000 borrowed. The PV cost of buying is \$100,000 - \$21,062 = **\$78,938**.

Leasing costs about \$3,100 less in present value terms, so Sloth Security should lease, before considering qualitative factors such as maintenance terms and the risk of obsolescence.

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

</MultipleChoice>

---

## Black-Scholes Option Pricing Model {/* #black-scholes-option-pricing-model */}

<Picture name="graded-vesting-stairs" />

The Black-Scholes model estimates the value of a European-style call option (one that can be exercised only at expiration). The exam does not ask you to solve the formula. It asks how a **change in one input** changes the option's value, with all other inputs held constant.

| Input | Symbol | Effect on Call Value | Why |
|---|---|---|---|
| Current stock price | $S$ | Higher price raises value | The option is closer to, or further into, the money |
| Strike (exercise) price | $K$ | Higher strike lowers value | The holder must pay more to exercise |
| Time to expiration | $T$ | More time raises value | More time for the stock price to rise |
| Risk-free interest rate | $r$ | Higher rate raises value | The present value of the strike price is lower |
| Volatility of the stock | $\sigma$ | Higher volatility raises value | Bigger swings raise the chance of a large payoff, while the loss is capped at the premium |
| Expected dividends | $q$ | Higher dividends lower value | Dividends reduce the stock price, and the option holder does not receive them |

Volatility raises the value of both calls and puts. The risk-free rate moves them in opposite directions: a higher rate raises call values and lowers put values. The basic model assumes that stock prices follow a lognormal distribution, that the option can be exercised only at expiration, that volatility and the risk-free rate are constant, and that markets are frictionless. The same inputs drive the fair value of employee stock options, covered in [Stock Compensation](../technical-accounting-assets-and-revenue/stock-compensation.md).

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

<Picture name="bond" />

Alpha pays back faster because its cash flows come early. Beta's larger later cash flows create far more value even after discounting. Because the projects are mutually exclusive, **Grizzly Industries should choose Project Beta**. This is the classic exam scenario showing why payback should not override NPV.

The answer also depends on the assumptions. If Grizzly's required return rose to 14%, Alpha's NPV would turn negative (about -\$1,400) while Beta's would fall to about \$22,500. A higher discount rate shrinks distant cash flows the most, so projects whose cash arrives late, like Beta, are the most sensitive to the rate.

```drawing
# Beta creates more NPV at 12% and has a steeper rate sensitivity curve
text: NPV profile curves for Grizzly Industries' mutually exclusive $200,000 projects across discount rates from 0% to 20%. Project Beta (late cash flows: $30k to $110k) starts higher at $150,000 NPV (0%) and drops more steeply, earning $36,082 NPV at Grizzly's 12% required return, $22,500 at 14%, and crossing zero at its 17.7% IRR. Project Alpha (early cash flows: $80k down to $20k) starts at $70,000 NPV (0%), slopes more gently to $6,712 at 12%, crosses zero at its 13.6% IRR, and turns negative (-$1,400) at 14%.
svg h=520
<path class="gr" d="M180 50H1140M180 122H1140M180 194H1140M180 266H1140M180 410H1140" />
<path d="M180 338H1140" stroke="var(--text)" stroke-width="3" fill="none" />
<path d="M756 50V410" stroke="var(--green)" stroke-width="2.5" stroke-dasharray="10 8" fill="none" />
<path d="M180 40V410" stroke="var(--text)" stroke-width="3" fill="none" />
<text x="156" y="62" text-anchor="end" class="ax">$160k</text>
<text x="156" y="134" text-anchor="end" class="ax">$120k</text>
<text x="156" y="206" text-anchor="end" class="ax">$80k</text>
<text x="156" y="278" text-anchor="end" class="ax">$40k</text>
<text x="156" y="350" text-anchor="end" font-weight="600">$0</text>
<text x="156" y="406" text-anchor="end" class="ax">-$40k</text>
<text x="180" y="454" text-anchor="start" class="ax">0%</text>
<text x="420" y="454" text-anchor="middle" class="ax">5%</text>
<text x="660" y="454" text-anchor="middle" class="ax">10%</text>
<text x="756" y="454" text-anchor="middle" class="g">12%</text>
<text x="900" y="454" text-anchor="middle" class="ax">15%</text>
<text x="1140" y="454" text-anchor="end" class="ax">20%</text>
<text x="660" y="500" text-anchor="middle" class="ax">Discount rate (IRR is where each curve crosses $0 NPV)</text>
<path d="M180 212L468 275L756 326L833 338L852 341L1140 379" stroke="var(--text)" stroke-width="4.5" fill="none" stroke-linejoin="round" />
<path d="M180 68L468 185L756 273L852 298L1030 338L1140 360" stroke="var(--green)" stroke-width="6.5" fill="none" stroke-linejoin="round" />
<circle cx="756" cy="273" r="9" fill="var(--green)" />
<circle cx="756" cy="326" r="8" fill="var(--text)" />
<circle cx="833" cy="338" r="8" fill="var(--text)" />
<circle cx="1030" cy="338" r="9" fill="var(--green)" />
<text x="756" y="36" text-anchor="middle" class="g sm">Required return: 12%</text>
<text x="833" y="388" text-anchor="middle" class="sm" font-weight="500">13.6%</text>
<text x="1030" y="316" text-anchor="middle" class="g sm">IRR 17.7%</text>
<text x="1164" y="106" class="g">Beta (late cash flows)</text>
<text x="1164" y="150" class="g sm">12% NPV: $36,082 | IRR 17.7%</text>
<text x="1164" y="232" font-weight="500">Alpha (early cash flows)</text>
<text x="1164" y="276" class="ax sm">12% NPV: $6,712 | IRR 13.6%</text>
<text x="1164" y="346" class="ax sm">At 14%: Beta +$22.5k</text>
<text x="1164" y="388" class="ax sm">At 14%: Alpha -$1.4k</text>
[phone]
svg h=460 w=820
<path class="gr" d="M150 60H750M150 188H750M150 380H750" />
<path d="M150 316H750" stroke="var(--text)" stroke-width="3" fill="none" />
<path d="M510 60V380" stroke="var(--green)" stroke-width="2" stroke-dasharray="8 8" fill="none" />
<path d="M150 44V380" stroke="var(--text)" stroke-width="3" fill="none" />
<text x="136" y="70" text-anchor="end" class="ax sm">$160k</text>
<text x="136" y="198" text-anchor="end" class="ax sm">$80k</text>
<text x="136" y="326" text-anchor="end" class="sm" font-weight="600">$0</text>
<text x="136" y="390" text-anchor="end" class="ax sm">-$40k</text>
<text x="150" y="420" text-anchor="middle" class="ax sm">0%</text>
<text x="510" y="420" text-anchor="middle" class="g sm">12%</text>
<text x="750" y="420" text-anchor="middle" class="ax sm">20%</text>
<text x="450" y="454" text-anchor="middle" class="ax sm">Discount rate</text>
<path d="M150 204L330 260L510 305L558 316L750 352" stroke="var(--text)" stroke-width="4" fill="none" />
<path d="M150 76L330 180L510 258L681 316L750 336" stroke="var(--green)" stroke-width="6" fill="none" />
<circle cx="510" cy="258" r="8" fill="var(--green)" />
<circle cx="510" cy="305" r="7" fill="var(--text)" />
<circle cx="558" cy="316" r="7" fill="var(--text)" />
<circle cx="681" cy="316" r="8" fill="var(--green)" />
<text x="742" y="102" text-anchor="end" class="g sm">Green: Beta ($36.1k at 12%, IRR 17.7%)</text>
<text x="742" y="148" text-anchor="end" class="sm" font-weight="500">Black: Alpha ($6.7k at 12%, IRR 13.6%)</text>
small Choose Beta (higher NPV and IRR); Alpha only wins on simple payback (2.83 vs. 3.56 yrs)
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

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule or formula | What the exam tests |
|---|---|---|
| **Net present value (NPV)** | Present value of incremental after-tax cash inflows minus initial investment; accept if $\text{NPV} > 0$; ignore sunk costs and include working capital recovery and depreciation tax shields | Building year-by-year incremental cash flows and ranking mutually exclusive projects |
| **IRR, payback, and PI** | IRR sets NPV = 0 (reinvestment assumed at IRR); Payback ignores cash flows after recovery and time value; PI = PV of future cash flows ÷ Initial investment | Explaining why NPV and IRR rankings conflict and using PI under capital rationing |
| **Economic Value Added (EVA)** | $\text{EVA} = \text{NOPAT} - (\text{WACC} \times \text{Invested capital})$ | Aligning manager incentives with shareholder value creation better than ROI |
| **Make, buy, replace, or lease** | Compare only future costs that differ between alternatives; include opportunity cost of freed capacity and after-tax lease payments vs. purchase + tax shield | Computing net dollar advantage of outsourcing, replacing equipment, or leasing |
| **Black-Scholes inputs** | Call value rises with stock price, volatility, time to expiration, and risk-free rate, and falls with strike price and dividends; puts reverse stock/strike/rate/dividend direction (volatility and time still help) | Predicting the direction an option's value moves when one input changes |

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

</MultipleChoice>
