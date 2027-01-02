---
uid: bar-capital-structure
description: "Debt and equity financing, WACC, CAPM, leverage, loan covenants, and the best mix of capital. Free BAR chapter with practice questions."
---

# Capital Structure

<Picture name="capital-mix-scale" />

Every company has to pay for its assets somehow. **Capital structure** is the mix of **debt** and **equity** it uses to do so. The choice matters because it sets the company's cost of capital, its financial risk, its earnings per share, and how close it runs to the limits in its loan agreements.

The BAR section tests whether you can calculate the cost of capital, work out how a change in capital structure affects leverage, liquidity, and loan covenants, compare ways of financing a new initiative, and interpret the effect on the financial statements. This chapter builds up in that order: the sources of capital and their costs, the weighted average cost of capital, leverage, solvency and liquidity measures, covenants, and the comparison of financing strategies. It closes with the theory behind an optimal capital structure.

---

## Sources of Capital {/* #sources-of-capital */}

A company raises capital from lenders and from owners. Each source has a different cost and a different kind of risk for the company.

| Component | Examples | Cost to the Firm | Risk to the Firm |
|---|---|---|---|
| Debt | Bonds, bank loans, notes payable | Interest expense (tax-deductible) | Mandatory payments; default risk |
| Preferred equity | Preferred stock | Preferred dividends (not tax-deductible) | No legal obligation, but expected |
| Common equity | Common stock, retained earnings | Return required by shareholders | No fixed obligation; dilution risk |

<Picture name="bank" />

Debt is usually the cheapest source, for two reasons. Interest is tax-deductible, and lenders accept a lower return because they are paid before shareholders and have a claim on assets in liquidation. The catch is that each added dollar of debt raises the risk of financial distress, which eventually pushes up the cost of both debt and equity. The **optimal capital structure** is the mix that minimizes the weighted average cost of capital while keeping financial risk acceptable.

<MultipleChoice id="MCQ-BAR-00269">

Cub Entertainment can finance a new arena with bonds, preferred stock, or common stock. Which of the following best explains why the bonds would usually be its cheapest source of capital?

- [o] Interest is tax-deductible, and lenders rank ahead of owners
  > The government in effect pays part of the interest through the deduction, and lenders accept a lower return because they are paid before shareholders and have a claim on assets in liquidation.
- Bond interest can be skipped in a year when earnings fall short
  > Interest is a mandatory payment, and missing it is a default. It is preferred and common dividends that the company has no legal obligation to pay.
- Bondholders accept less because they share in the company's growth
  > Lenders receive fixed interest, not a share of growth. Common shareholders share in growth and bear the most risk, which is why they require the highest return.
- Each added dollar of debt lowers the risk of financial distress
  > It works the other way: each added dollar of debt raises the risk of financial distress, which eventually pushes up the cost of both debt and equity.

Debt is usually the cheapest source of capital for two reasons. Interest is tax-deductible, so its after-tax cost is lower than its stated rate, while preferred and common dividends are paid from after-tax income. And lenders take less risk than owners: they are paid first and have a claim on assets in liquidation, so they accept a lower return. The catch is that debt's fixed payments add financial risk, which is why the cheapest source cannot simply be used without limit.

```drawing
id: FIG-BAR-00723
# Lenders stand first in line, and the tax law helps them
text: A table. Bonds, Paid: First; Out of income: Before tax; So its cost is: Lowest. Preferred stock, Paid: Second; Out of income: After tax; So its cost is: Higher. Common stock, Paid: Last; Out of income: After tax; So its cost is: Highest.
table Source | Paid | Out of income | So its cost is
- Bonds | First | Before tax | __Lowest__
- Preferred stock | Second | After tax | Higher
- Common stock | Last | After tax | Highest
[phone]
table Source | Paid | From income
- Bonds | First | __Before tax__
- Preferred stock | Second | After tax
- Common stock | Last | After tax
```

</MultipleChoice>

---

## Cost of Capital {/* #cost-of-capital */}

The cost of capital is the minimum return a company must earn on its investments to satisfy the people who provide its funds. It is calculated for each source and then blended.

### Cost of Debt (After-Tax) {/* #cost-of-debt-after-tax */}

Because interest is deductible, the government in effect pays part of it. The **after-tax cost of debt** is therefore lower than the interest rate:

$$
k_d = r_d \times (1 - T)
$$

Here $k_d$ is the after-tax cost of debt, $r_d$ is the pre-tax rate (the market yield on the debt), and $T$ is the marginal tax rate.

**Example (Bear Co.):** Bear Co. issues bonds at par with a 6% interest rate. Its marginal tax rate is 25%.

$$
k_d = 0.06 \times (1 - 0.25) = 0.045 = 4.5\%
$$

The rate that matters is the yield lenders require today, not the coupon printed on bonds issued years ago. If Bear Co. also has older 8% bonds that now trade above par at a price that yields 6%, its pre-tax cost of debt is still 6%, the rate it would pay to borrow now.

<MultipleChoice id="MCQ-BAR-00270">

Kodiak Partners has 10-year bonds outstanding with a 9% coupon rate. Market rates have fallen since the bonds were issued, and they now trade at 114, a yield to maturity of 7%. Kodiak could issue new bonds of the same risk at par, and its marginal income tax rate is 25%. What after-tax cost of debt should Kodiak use in computing its weighted average cost of capital?

- [o] 5.25%
  > The yield to maturity of 7% is the market's current required return on Kodiak's debt, and 7% × (1 - 25%) = 5.25%.
- 5.92%
  > This starts from the current yield, the \$90 annual coupon on a \$1,000 bond divided by its \$1,140 price (7.89%), and takes it after tax. The current yield ignores the premium that will disappear by maturity; the yield to maturity includes it.
- 6.75%
  > This uses the 9% coupon rate after tax. The coupon reflects market rates when the bonds were issued, not what lenders require now.
- 7.00%
  > This is the pre-tax yield. Interest is deductible, so the cost of debt is the yield times (1 - tax rate).

The cost of debt in WACC is the after-tax rate the company would pay on new borrowing, measured by the yield to maturity on its existing debt (or the rate on new debt of the same risk, which here is the same 7%). The coupon rate is historical and the current yield leaves out the premium. After tax, 7% × 0.75 = 5.25%.

```drawing
id: FIG-BAR-00724
# Three rates on one bond, and only one is today's price
text: Columns. Coupon: 9%. Current yield: 7.89%. Yield to maturity: 7%. After tax: 5.25%.
columns h=380 %
- gray Coupon | 9%
- gray Current // yield | 7.89%
- green Yield to // maturity | 7%
- dark After // tax | 5.25%
```

</MultipleChoice>

### Cost of Common Equity {/* #cost-of-common-equity */}

<Picture name="shareholders" />

Shareholders have no contract that states their return, so the cost of equity has to be estimated. The exam uses two models. If a question gives you a beta and market data, use CAPM. If it gives you dividends and a growth rate, use the dividend growth model.

**Capital Asset Pricing Model (CAPM).** Shareholders demand the risk-free rate plus a premium for the stock's systematic (market) risk:

$$
k_e = R_f + \beta \times (R_m - R_f)
$$

$R_f$ is the risk-free rate, $\beta$ (beta) measures the stock's systematic risk relative to the market, and $R_m - R_f$ is the market risk premium.

A stock with a beta of 1.0 tends to rise and fall with the market as a whole. One with a beta of 1.5 tends to move one and a half times as much, in both directions, so its owners ask for a larger premium. One with a beta of 0.5 tends to move half as much, so they accept a smaller one.

**Example (Bear Co.):** The risk-free rate is 3%, Bear Co.'s beta is 1.2, and the market risk premium is 7%.

$$
k_e = 0.03 + 1.2 \times 0.07 = 0.03 + 0.084 = 0.114 = 11.4\%
$$

Read the question carefully: if it gives the expected **market return** rather than the market risk premium, subtract the risk-free rate first. A market return of 10% with a 3% risk-free rate is a 7% premium, which gives the same 11.4%. Multiplying beta by the full 10% is a common trap.

**Dividend growth (Gordon growth) model.** If dividends grow at a constant rate, the return to shareholders is the dividend yield plus the growth rate:

$$
k_e = \frac{D_1}{P_0} + g
$$

<Picture name="coins" />

$D_1$ is next year's expected dividend, $P_0$ is the current stock price, and $g$ is the constant growth rate. If a question gives the dividend just paid ($D_0$) instead, grow it one year first: $D_1 = D_0 \times (1 + g)$.

**Example (Polar Inc.):** Polar Inc. stock trades at \$50 per share. It expects to pay a \$2.50 dividend next year, and dividends are expected to grow 4% a year.

$$
k_e = \frac{2.50}{50} + 0.04 = 0.05 + 0.04 = 0.09 = 9.0\%
$$

That is the cost of retained earnings. **Newly issued** shares cost more, because the company receives the price less flotation (issuance) costs, so divide by the net proceeds instead of $P_0$. If Polar Inc. pays flotation costs of 5% on new shares, it nets \$47.50 a share, and the cost of new equity is \$2.50 ÷ \$47.50 + 4% = 5.26% + 4% = 9.26%.

<MultipleChoice id="MCQ-BAR-00271">

Panda Industries' common stock sells for \$40 a share. Panda just paid an annual dividend of \$1.60 a share, and dividends are expected to grow 5% a year. To finance an expansion, Panda will issue new common shares and pay flotation costs of 10% of the price. Using the dividend growth model, what is Panda's cost of the new common equity?

- 9.00%
  > This divides the dividend just paid by the full market price. It misses both the growth in next year's dividend and the flotation costs on new shares.
- 9.20%
  > This uses next year's dividend of \$1.68 over the \$40 market price, which is the cost of retained earnings. New shares net only \$36 after flotation costs.
- 9.44%
  > This uses the net proceeds of \$36 but the \$1.60 dividend already paid. The model uses next year's dividend, \$1.60 × 1.05 = \$1.68.
- [o] 9.67%
  > Next year's dividend is \$1.60 × 1.05 = \$1.68, and new shares net \$40 × 90% = \$36. The cost is \$1.68 ÷ \$36 + 5% = 4.67% + 5%.

The dividend growth model is $k_e = D_1 \div P_0 + g$. For new shares, the company receives the price less flotation costs, so the denominator is \$40 × (1 - 10%) = \$36. The dividend just paid must be grown one year: \$1.60 × 1.05 = \$1.68. The cost of new equity is \$1.68 ÷ \$36 + 5% = 4.67% + 5% = 9.67%, higher than the 9.20% cost of retained earnings because of the flotation costs.

```drawing
id: FIG-BAR-00725
# Flotation costs raise the dividend part, not the growth
text: Bars to compare. Retained earnings, at the $40 price: 9.20%: 4.20% ($1.68 on $40) and 5% (growth). New shares, at the $36 Panda keeps: 9.67%: 4.67% ($1.68 on $36) and 5% (growth).
stack max=9.67 Retained earnings, at the $40 price: 9.20%
- gray 4.2 4.20% ;; $1.68 on $40
- dark 5 5% ;; Growth
stack max=9.67 New shares, at the $36 Panda keeps: 9.67%
- green 4.67 4.67% ;; $1.68 on $36
- dark 5 5% ;; Growth
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00272">

Polar Inc.'s common stock has a beta of 1.4. The risk-free rate is 4%, and the expected return on the market is 9%. Polar's bonds yield 6%, and its income tax rate is 25%. Using the capital asset pricing model, what is Polar's cost of common equity?

- 8.25%
  > This takes the cost of equity after tax, 11% × (1 - 25%). Dividends are not deductible, so only the cost of debt gets a tax adjustment.
- 9.00%
  > This is the expected market return, which is the cost of equity only for a stock with a beta of 1.0. Polar's beta of 1.4 means its stock carries more systematic risk than the market.
- [o] 11.00%
  > The market risk premium is 9% - 4% = 5%, so the cost of equity is 4% + 1.4 × 5% = 11%.
- 16.60%
  > This multiplies beta by the full 9% market return (12.6%) and then adds the 4% risk-free rate. CAPM multiplies beta by the market risk premium, the market return less the risk-free rate.

CAPM gives the cost of equity as the risk-free rate plus beta times the market risk premium. The question gives the expected market return, so subtract the risk-free rate first: 9% - 4% = 5%. The cost of equity is 4% + 1.4 × 5% = 11%. The 6% bond yield and the 25% tax rate belong in the after-tax cost of debt, 6% × 75% = 4.5%, not in the cost of equity.

```drawing
id: FIG-BAR-00726
# Beta stretches the premium and leaves the 4% alone
text: Bars to compare. The market: 9%: 4% (risk-free) and 5% (premium). Polar, with a beta of 1.4: 11%: 4% (risk-free) and 7% (1.4 times the premium).
stack max=11 The market: 9%
- gray 4 4% ;; Risk-free
- dark 5 5% ;; Premium
stack max=11 Polar, with a beta of 1.4: 11%
- gray 4 4% ;; Risk-free
- green 7 7% ;; 1.4 times the premium
```

</MultipleChoice>

### Cost of Preferred Stock {/* #cost-of-preferred-stock */}

Preferred stock usually pays a fixed dividend with no maturity, so its cost is the dividend divided by the net proceeds from issuing it:

$$
k_p = \frac{D_p}{P_p}
$$

<Picture name="preferred-first" />

$D_p$ is the annual preferred dividend and $P_p$ is the net issuance price. Preferred dividends are **not** tax-deductible, so there is no tax adjustment. A preferred share that pays \$7 a year and nets the company \$100 costs \$7 ÷ \$100 = 7%.

<MultipleChoice id="MCQ-BAR-00273">

Panda Industries plans to issue preferred stock with a \$100 par value and an 8% annual dividend. It expects to sell the shares at \$96 each and to pay flotation costs of \$4 a share. Panda's income tax rate is 25%. What is Panda's cost of the new preferred stock?

- 6.52%
  > This takes the cost after tax, 8.70% × (1 - 25%). Preferred dividends are not tax-deductible, so there is no tax adjustment.
- 8.00%
  > This is the dividend rate on par value. The cost is the dividend divided by what Panda actually receives for each share.
- 8.33%
  > This divides by the \$96 selling price but ignores the \$4 of flotation costs. Panda nets only \$92 a share.
- [o] 8.70%
  > The dividend is 8% × \$100 = \$8, and Panda nets \$96 - \$4 = \$92 a share, so the cost is \$8 ÷ \$92 = 8.70%.

The cost of preferred stock is the annual dividend divided by the net proceeds of issuing a share. The dividend is fixed by the par value, 8% × \$100 = \$8. The net proceeds are the \$96 price less \$4 of flotation costs, or \$92. The cost is \$8 ÷ \$92 = 8.70%. Because preferred dividends are paid from after-tax income, the 25% tax rate does not enter the calculation.

</MultipleChoice>

### Weighted Average Cost of Capital (WACC) {/* #weighted-average-cost-of-capital-wacc */}

WACC blends the cost of each source, weighted by its share of total capital:

$$
\text{WACC} = w_d \times k_d + w_p \times k_p + w_e \times k_e
$$

$w_d$, $w_p$, and $w_e$ are the weights of debt, preferred stock, and common equity. Use **market value** weights unless the question says to use book values, because market values reflect what investors currently require. The balance sheet records what a company received for its stock years ago and the earnings it has kept since, which is often well below what the stock is worth now. Book values therefore tend to give common equity, the costliest source, too small a weight, and the average comes out too low.

**Example: Grizzly Industries**

| Component | Market Value | Weight | Cost |
|---|--:|---|---|
| Debt | \$4,000,000 | 40% | 5.0% (after-tax) |
| Preferred Stock | \$1,000,000 | 10% | 7.0% |
| Common Equity | \$5,000,000 | 50% | 12.0% |
| **Total** | **\$10,000,000** | **100%** | |

$$
\text{WACC} = (0.40 \times 0.05) + (0.10 \times 0.07) + (0.50 \times 0.12) = 0.020 + 0.007 + 0.060 = 8.7\%
$$

Grizzly must earn at least **8.7%** on new investments of similar risk to create value for its shareholders. WACC is the discount rate used in the net present value analysis covered in [Investment Alternatives](investment-alternatives.md).

In dollars, a \$1,000,000 project paid for in these proportions has to earn \$87,000 a year after tax: \$20,000 to cover the lenders (\$400,000 × 5%), \$7,000 for the preferred stockholders (\$100,000 × 7%), and \$60,000 for the common stockholders (\$500,000 × 12%). A project that earns \$80,000 pays the lenders and the preferred stockholders in full and leaves \$53,000 for the common stockholders, \$7,000 less than they require.

```drawing
id: FIG-BAR-00057
# Half of Grizzly's capital is its costliest kind
text: Grizzly Industries' $10,000,000 of capital at market value. Debt is $4,000,000 and costs 5.0% after tax. Preferred stock is $1,000,000 and costs 7.0%. Common equity is $5,000,000 and costs 12.0%. Weighted together, they cost 8.7%.
slide: bar/5.1/groups
stack max=10000000 Capital at market value: $10,000,000
- gray 4000000 $4,000,000 ;; Debt, at 5.0% // after tax
- green 5000000 $5,000,000 ;; Common equity, // at 12.0%
- dark 1000000 $1,000,000 ;; Preferred stock, // at 7.0%
```

**Why the average, and not the cost of the money at hand.** Suppose that Grizzly could pay for a new warehouse entirely with debt that costs 5.0% after tax, and that the warehouse would return 8%. It looks like a good project, but it is not. Borrowing for this project uses up part of what lenders are willing to lend, so a later project will have to be paid for with stock. If each project were judged by the cost of its own financing, the decision would depend on which project came first, not on which one was better:

| Project | Expected Return | Judged by Its Own Financing | Judged at the 8.7% WACC |
|---|--:|---|---|
| Warehouse this year, paid for with debt | 8% | 5.0%, so accept | Reject |
| Packing line next year, paid for with stock | 11% | 12.0%, so reject | Accept |

Over time, a company raises its money from all of its sources, so every project of similar risk is judged at the same rate: the average.

**What moves WACC.** A question may change one input and ask what happens to the average. A higher tax rate makes interest save more tax, so the after-tax cost of debt falls, and WACC falls with it. Higher market interest rates raise the yield that lenders require, and so does anything that makes the company riskier to lend to. A higher beta or a larger market risk premium raises the cost of common equity. The change in WACC is the change in that one cost times its weight. If Grizzly's cost of common equity rose from 12.0% to 13.0%, WACC would rise by 0.50 × 1.0% = 0.5 percentage points, to 9.2%.

<MultipleChoice id="MCQ-BAR-00274">

Panda Industries is financed with bonds and common stock. The bonds have a book value of \$5,000,000, a market value of \$6,000,000, and a yield to maturity of 8%. The common stock has a book value of \$8,000,000 and a market value of \$14,000,000. The risk-free rate is 4%, the expected market return is 12%, Panda's beta is 1.25, and its income tax rate is 25%. What is Panda's weighted average cost of capital?

- 10.9%
  > This weights the costs by book values, about 38.5% debt and 61.5% equity. Market values show what investors require today, so WACC uses market value weights unless a question says otherwise.
- [o] 11.6%
  > Debt costs 8% × (1 - 25%) = 6% after tax, and equity costs 4% + 1.25 × (12% - 4%) = 14%. With market value weights of 30% and 70%, WACC is 1.8% + 9.8% = 11.6%.
- 12.2%
  > This uses the 8% pre-tax yield on the bonds. Interest is deductible, so the cost of debt is 8% × (1 - 25%) = 6%.
- 15.1%
  > This multiplies beta by the full 12% market return, which gives a 19% cost of equity. CAPM multiplies beta by the market risk premium, 12% - 4% = 8%.

Total capital at market value is \$6,000,000 + \$14,000,000 = \$20,000,000, so debt is 30% and equity 70%. The after-tax cost of debt is the bonds' yield times (1 - tax rate), 6%. The cost of equity from CAPM is the risk-free rate plus beta times the market risk premium: 4% + 1.25 × 8% = 14%. WACC = (30% × 6%) + (70% × 14%) = 1.8% + 9.8% = 11.6%. The book values are not used.

</MultipleChoice>

### The Marginal Cost of Capital {/* #the-marginal-cost-of-capital */}

<Picture name="jar-pour" />

WACC is the cost of the next dollar of capital only as long as the company's cheapest sources last. A company raises capital in its target proportions, so each new dollar is part debt and part equity. The equity part comes first from retained earnings, which cost the shareholders' required return but carry no flotation costs. Once this year's retained earnings are used up, the equity part must come from new shares, which cost more, so WACC steps up. The amount of total new capital at which that happens is the **break point**:

$$
\text{Break Point} = \frac{\text{Retained Earnings Available}}{\text{Equity Weight in the Target Structure}}
$$

The schedule of WACC at each level of new financing is the **marginal cost of capital**. A project should be judged against the cost of the capital that will actually fund it, which for the last projects in a large capital budget is the higher rate beyond the break point. Other break points arise the same way, for example when a cheaper layer of debt runs out.

**Example (Polar Inc.):** Polar Inc. targets 40% debt and 60% common equity. Its after-tax cost of debt is 4.5%, and its cost of retained earnings is 9.0% and of new common stock 9.26%, as computed above. It expects \$1,800,000 of retained earnings this year. Up to the break point of \$1,800,000 ÷ 0.60 = \$3,000,000, WACC is 0.40 × 4.5% + 0.60 × 9.0% = 7.20%. Beyond it, WACC is 0.40 × 4.5% + 0.60 × 9.26% = 7.36%. If Polar plans to raise \$5,000,000, the last \$2,000,000 costs 7.36%.

```drawing
id: FIG-BAR-00058
# Past $3,000,000, new capital costs more
text: Polar Inc.'s cost of capital as it raises more. Up to $3,000,000, while retained earnings last, it is 7.20%. Beyond that, new shares take their place, and it is 7.36%.
chart h=440 left=130 x=0..5 y=7..7.4:0.2 % xt="0 $0, 1 $1, 2 $2, 3 $3, 4 $4, 5 $5"
- line green 0,7.2 3,7.2 3,7.36 5,7.36
- note 0.7,7.23 ;; 7.20%, with retained earnings
- note 3.25,7.31 ;; 7.36%, with new shares
small Cost of capital, by millions raised. The scale starts at 7%.
[phone]
chart h=560 left=120 x=0..5 y=7..7.4:0.2 % xt="0 $0, 1 $1, 2 $2, 3 $3, 4 $4, 5 $5"
- line green 0,7.2 3,7.2 3,7.36 5,7.36
- note 1.1,7.23 ;; 7.20%
- note 3.6,7.31 ;; 7.36%
small Cost of capital, by millions raised. The scale starts at 7%.
```

Retained earnings available are what is left of the year's net income after dividends, not the balance on the balance sheet. Polar's \$1,800,000 is its expected net income of \$3,000,000 less \$1,200,000 of dividends.

**What the last project has to earn.** Averaged over all \$5,000,000, Polar's capital costs (\$3,000,000 × 7.20% + \$2,000,000 × 7.36%) ÷ \$5,000,000 = 7.26%. That average is the wrong test for the last project. One that is expected to earn 7.30% looks good beside 7.26%, but the dollars that would pay for it cost 7.36%, so Polar should turn it down.

**When cheap debt runs out.** The same division finds a break point for debt. Suppose that Polar's bank would lend only the first \$1,600,000 at this rate. Each dollar of new capital is 40% debt, so that loan would last for \$1,600,000 ÷ 0.40 = \$4,000,000 of new capital, and WACC would step up again there.

<MultipleChoice id="MCQ-BAR-00275">

Panda Industries' target capital structure is 30% debt, 10% preferred stock, and 60% common equity. It expects net income of \$3,000,000 this year and plans to pay 50% of it as dividends. Panda's after-tax cost of debt is 6%, and its cost of new common stock exceeds its cost of retained earnings because of flotation costs. At what amount of total new capital will Panda's weighted average cost of capital rise because it must issue new common stock?

- \$900,000
  > This multiplies the retained earnings by the equity weight, which gives the equity in \$1,500,000 of total capital. The break point is the total capital whose equity part uses up all \$1,500,000.
- [o] \$2,500,000
  > Retained earnings are \$3,000,000 × 50% = \$1,500,000, and \$1,500,000 ÷ 0.60 = \$2,500,000 of total capital.
- \$3,750,000
  > This divides by 40%, the combined weight of debt and preferred stock. Retained earnings fund the common equity part of each dollar, which is 60%.
- \$5,000,000
  > This divides net income by the equity weight. The 50% paid as dividends is not available, so only \$1,500,000 is retained.

Retained earnings available are net income less dividends: \$3,000,000 × (1 - 50%) = \$1,500,000. Each dollar of new capital is 60% common equity, so retained earnings cover the equity for \$1,500,000 ÷ 0.60 = \$2,500,000 of total capital: \$750,000 of debt, \$250,000 of preferred stock, and \$1,500,000 of retained earnings. Beyond \$2,500,000, Panda must issue new shares, and its WACC rises. The cost of debt does not affect where the break point falls.

```drawing
id: FIG-BAR-00729
# Retained earnings last until $2,500,000 of new capital
text: A bar. The first $2,500,000: $1,500,000 (retained earnings, 60%), $750,000 (debt, 30%) and $250,000 (preferred, 10%).
stack max=2500000 The first $2,500,000
- green 1500000 $1,500,000 ;; Retained earnings, 60%
- gray 750000 $750,000 ;; Debt, 30%
- dark 250000 $250,000 ;; Preferred, 10%
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00276">

Grizzly Industries targets a capital structure of 40% debt and 60% common equity and expects \$3,000,000 of retained earnings this year. It can borrow at 8% before tax, and its income tax rate is 25%. Its cost of retained earnings is 12%, and its cost of new common stock, after flotation costs, is 13%. Grizzly plans to raise \$8,000,000 for capital projects. What cost of capital applies to the projects financed with the last \$3,000,000 it raises?

- 9.60%
  > This uses the 12% cost of retained earnings. Retained earnings cover the equity only for the first \$3,000,000 ÷ 0.60 = \$5,000,000 of capital; the last \$3,000,000 needs new shares.
- 9.83%
  > This is the average cost of all \$8,000,000. The projects funded last must earn the marginal cost of the capital that funds them.
- [o] 10.20%
  > Beyond the \$5,000,000 break point, WACC is 40% × 6% + 60% × 13% = 2.40% + 7.80%.
- 11.00%
  > This uses the 8% pretax cost of debt. Interest is deductible, so debt costs 8% × (1 - 25%) = 6%.

The break point is \$3,000,000 ÷ 0.60 = \$5,000,000. Up to it, WACC is 40% × 6% + 60% × 12% = 9.60%. Beyond it, the equity must come from new shares at 13%, so WACC is 40% × 6% + 60% × 13% = 10.20%. Grizzly's last \$3,000,000, from \$5,000,000 to \$8,000,000, lies entirely beyond the break point, so the projects it funds must earn at least 10.20%.

```drawing
id: FIG-BAR-00730
# The last $3,000,000 all comes after the break
text: A timeline. $0. $5,000,000: Retained earnings run out. $8,000,000. A period: 9.60%, with equity at 12%. A period: 10.20%, at 13%.
timeline 0..8
- 0 w=260 $0
- 5 w=560 $5,000,000 ;; Retained earnings run out
- 8 w=300 $8,000,000
- span gray 0..5 9.60%, with equity at 12%
- span green 5..8 10.20%, at 13%
```

</MultipleChoice>

### Adjusting for Project Risk {/* #adjusting-for-project-risk */}

<Picture name="hurdles" />

A company's WACC reflects the risk of the business it already runs. It is the right hurdle rate for a new project only if the project carries about the same risk. A project in a riskier line of business needs a higher rate, and a safer one a lower rate. A company that uses one rate for everything will accept risky projects that do not earn enough for their risk, reject safe ones that do, and drift over time into riskier businesses.

A common way to set a project's rate is the **pure-play method**. Find companies that operate only in the project's line of business, use their beta in CAPM to get a cost of equity for that line, and blend it with the cost of debt at the project's financing mix. If the comparable companies carry much more or much less debt than the company, their betas are first adjusted for the difference in leverage.

**Example (Bear Co.):** Bear Co.'s beta of 1.2 gives it a cost of equity of 11.4%, as computed above. With an after-tax cost of debt of 4.5% and 30% debt, its WACC is 0.30 × 4.5% + 0.70 × 11.4% = 9.33%. Bear is considering a project in a new line of business whose pure-play companies have betas of 1.6 and capital structures like Bear's. With a 3% risk-free rate and a 7% market risk premium, the new line's cost of equity is 3% + 1.6 × 7% = 14.2%, and the project's rate is 0.30 × 4.5% + 0.70 × 14.2% = 11.29%. A project in the new line expected to return 10.5% clears Bear's 9.33% WACC but not its own 11.29% hurdle, so Bear should reject it.

```drawing
id: FIG-BAR-00059
# The project beats Bear's rate, but not its own
text: Bear Co.'s project in a riskier line of business. It is expected to return 10.5%. That is more than Bear's own cost of capital of 9.33%, but less than the 11.29% that the project's risk calls for, so Bear should reject it.
columns h=380 %
- gray Bear's // cost of capital | 9.33%
- green The project's // return | 10.5%
- gray The project's // own rate | 11.29%
```

<MultipleChoice id="MCQ-BAR-00277">

Moon Bear Outdoors, financed 25% with debt and 75% with equity, has a beta of 1.2, an after-tax cost of debt of 6%, and a weighted average cost of capital of 9.9%. The risk-free rate is 4%, and the expected market return is 10%. It expects an 11.5% return on a project in a new line of business, in which companies have betas of 1.8 and similar capital structures. What discount rate should Moon Bear use for the project?

- 9.9%
  > This is Moon Bear's own WACC, which reflects the risk of its existing business. The new line is riskier, as its betas of 1.8 show, so it needs a higher rate.
- [o] 12.6%
  > The new line's cost of equity is 4% + 1.8 × (10% - 4%) = 14.8%, and 25% × 6% + 75% × 14.8% = 1.5% + 11.1% = 12.6%.
- 14.8%
  > This is the new line's cost of equity alone. The project is financed 25% with debt that costs only 6% after tax, so the rate blends the two.
- 18.0%
  > This multiplies the pure-play beta by the full 10% market return, giving a 22% cost of equity. CAPM multiplies beta by the market risk premium, 6%.

A project in a different line of business should be discounted at a rate that reflects its own risk. With the pure-play beta of 1.8, the cost of equity is 4% + 1.8 × 6% = 14.8%. At the same mix of 25% debt and 75% equity, the project's rate is 1.5% + 11.1% = 12.6%. The expected 11.5% return clears Moon Bear's 9.9% WACC but falls short of 12.6%, so Moon Bear should reject the project.

```drawing
id: FIG-BAR-00731
# A riskier line of business raises the equity part
text: Bars to compare. Moon Bear's own rate: 9.9%: 1.5% (debt) and 8.4% (equity, with a beta of 1.2). The project's rate: 12.6%: 1.5% (debt) and 11.1% (equity, with a beta of 1.8). The project's expected return is 11.5%.
stack max=12.6 Moon Bear's own rate: 9.9%
- gray 1.5 1.5% ;; Debt
- dark 8.4 8.4% ;; Equity, with a beta of 1.2
stack max=12.6 The project's rate: 12.6%
- gray 1.5 1.5% ;; Debt
- green 11.1 11.1% ;; Equity, with a beta of 1.8
small The project's expected return is 11.5%.
```

</MultipleChoice>

---

## Operating and Financial Leverage {/* #operating-and-financial-leverage */}

<Picture name="factory" />

Leverage describes how strongly earnings react to a change in sales. Fixed costs create it. Fixed operating costs create operating leverage, and fixed interest costs create financial leverage.

**Degree of operating leverage (DOL)** measures how a change in sales affects operating income (EBIT). It is equal to the percentage change in EBIT divided by the percentage change in sales, and at a given level of sales it can be computed as:

$$
\text{DOL} = \frac{\text{Contribution Margin}}{\text{EBIT}}
$$

A high DOL means a large share of the company's operating costs are fixed.

**Degree of financial leverage (DFL)** measures how a change in EBIT affects earnings per share (EPS). It equals the percentage change in EPS divided by the percentage change in EBIT:

$$
\text{DFL} = \frac{\text{EBIT}}{\text{EBIT} - \text{Interest Expense}}
$$

The more interest a company pays, the more its EPS swings with operating income.

**Degree of total (combined) leverage (DTL)** combines the two:

$$
\text{DTL} = \text{DOL} \times \text{DFL} = \frac{\text{Contribution Margin}}{\text{EBIT} - \text{Interest Expense}}
$$

**Example (Cub Entertainment):** Cub Entertainment has a contribution margin of \$600,000, EBIT of \$200,000, and interest expense of \$50,000.

| Measure | Calculation | Result |
|---|---|---|
| DOL | \$600,000 ÷ \$200,000 | 3.0x |
| DFL | \$200,000 ÷ (\$200,000 - \$50,000) | 1.33x |
| DTL | \$600,000 ÷ \$150,000 | 4.0x |

A DTL of 4.0x means a 1% increase in sales produces roughly a 4% increase in EPS. Leverage works in both directions, so a 10% drop in sales would cut EPS by roughly 40%.

Three points decide most questions on leverage:

- **Use the amounts from before the change.** DOL and DFL are measured at a starting level of sales. At another level, they are different numbers.
- **Stop where the question stops.** A question about EBIT, or about interest coverage, which is computed from EBIT, needs DOL alone. Only one about net income or EPS needs DTL.
- **Compare the fixed costs.** Two companies can have the same sales and the same EBIT and react very differently. If another company earned the same \$200,000 of EBIT with a contribution margin of only \$300,000, because it had \$100,000 of fixed costs where Cub has \$400,000, its DOL would be 1.5. A 10% drop in sales would cut its EBIT by 15%, against 30% for Cub.

```drawing
id: FIG-BAR-00060
# A 10% change in sales moves EPS by 40%
text: Leverage at Cub Entertainment. A 10% change in sales changes EBIT by 30%, which is operating leverage of 3.0 times. That changes EPS by 40%, which is financial leverage of 1.33 times. The two together are 4.0 times, and they work in both directions.
columns h=380 %
- gray Sales | 10%
- gray EBIT | 30%
- green EPS | 40%
```

<MultipleChoice id="MCQ-BAR-00278">

Moon Bear Outdoors expects contribution margin of \$900,000, earnings before interest and taxes of \$300,000, and interest expense of \$60,000 for Year 2. Its income tax rate is 25%, and it has 100,000 shares of common stock outstanding. If sales turn out 10% higher than expected, with no change in prices or cost structure, by what percentage will earnings per share exceed the expected amount?

- 12.5%
  > This applies only the degree of financial leverage, \$300,000 ÷ \$240,000 = 1.25, to the 10% change in sales. Financial leverage magnifies the change in EBIT, which here is 30%, not 10%.
- 30.0%
  > This applies only the degree of operating leverage, \$900,000 ÷ \$300,000 = 3.0. That gives the change in EBIT; fixed interest magnifies the effect on EPS further.
- [o] 37.5%
  > The degree of total leverage is \$900,000 ÷ (\$300,000 - \$60,000) = 3.75, so a 10% rise in sales raises EPS by 37.5%.
- 42.5%
  > This adds the degrees of operating and financial leverage (3.0 + 1.25). Total leverage is their product, 3.0 × 1.25 = 3.75.

Total leverage combines operating and financial leverage: DTL = DOL × DFL = 3.0 × 1.25 = 3.75, or contribution margin ÷ (EBIT - interest) = \$900,000 ÷ \$240,000. A direct check confirms it. Expected EPS is (\$300,000 - \$60,000) × 75% ÷ 100,000 = \$1.80. With 10% more sales, contribution margin rises \$90,000 and EBIT becomes \$390,000, so EPS is (\$390,000 - \$60,000) × 75% ÷ 100,000 = \$2.475, which is 37.5% higher.

```drawing
id: FIG-BAR-00732
# Only the last part of the bar grows, by 37.5%
text: Bars to compare. Expected contribution margin: $900,000: $660,000 (fixed costs and interest) and $240,000 (pretax income). With 10% more sales: $990,000: $660,000 (fixed costs and interest) and $330,000 (pretax income).
stack max=990000 Expected contribution margin: $900,000
- gray 660000 $660,000 ;; Fixed costs and interest
- green 240000 $240,000 ;; Pretax income
stack max=990000 With 10% more sales: $990,000
- gray 660000 $660,000 ;; Fixed costs and interest
- green 330000 $330,000 ;; Pretax income
```

</MultipleChoice>

### Financial Leverage with Preferred Stock {/* #financial-leverage-with-preferred-stock */}

<Picture name="unequal-shares" />

Preferred dividends are a fixed charge, just like interest: they must be paid before the common shareholders earn anything, so preferred stock adds financial leverage too. The difference lies in where they fall in the income statement. Interest is deducted before income tax, but preferred dividends are paid out of after-tax income. To put them on the same pretax footing as interest, divide them by (1 - T):

$$
\text{DFL} = \frac{\text{EBIT}}{\text{EBIT} - \text{Interest} - \text{Preferred Dividends} \div (1 - T)}
$$

A dollar of preferred dividends takes more than a dollar of EBIT to cover, because the company pays tax on that EBIT first. With a 25% tax rate, each \$1 of preferred dividends needs \$1.33 of pretax earnings.

**Example (Polar Inc.):** Polar Inc. has EBIT of \$1,000,000, interest expense of \$200,000, preferred dividends of \$120,000, and a 25% tax rate. The pretax equivalent of the preferred dividends is \$120,000 ÷ 0.75 = \$160,000, so DFL = \$1,000,000 ÷ (\$1,000,000 - \$200,000 - \$160,000) = \$1,000,000 ÷ \$640,000 = 1.56. A check: earnings available to common shareholders are \$800,000 × 75% - \$120,000 = \$480,000. If EBIT rises 10%, to \$1,100,000, they become \$900,000 × 75% - \$120,000 = \$555,000, an increase of 15.6%, which is 1.56 times the change in EBIT.

<MultipleChoice id="MCQ-BAR-00279">

Sloth Security expects earnings before interest and taxes of \$800,000 for Year 2. It pays \$100,000 of interest a year and \$90,000 of dividends on its preferred stock, and it has 200,000 shares of common stock outstanding. Its income tax rate is 25%. What is Sloth's degree of financial leverage?

- 1.14
  > This counts only the interest, \$800,000 ÷ \$700,000. Preferred dividends are also a fixed charge ahead of the common shareholders, so they add financial leverage.
- 1.26
  > This multiplies the preferred dividends by (1 - 25%), to \$67,500. They are paid from after-tax income, so their pretax equivalent is larger: \$90,000 ÷ 0.75.
- 1.31
  > This subtracts the \$90,000 of preferred dividends as if they were deductible like interest. They come out of after-tax income, so Sloth needs \$120,000 of EBIT to pay them.
- [o] 1.38
  > The pretax equivalent of the preferred dividends is \$90,000 ÷ 0.75 = \$120,000, so DFL = \$800,000 ÷ (\$800,000 - \$100,000 - \$120,000) = \$800,000 ÷ \$580,000.

DFL with preferred stock is EBIT ÷ [EBIT - interest - preferred dividends ÷ (1 - T)] = \$800,000 ÷ \$580,000 = 1.38. A check through EPS: earnings available to common are \$700,000 × 75% - \$90,000 = \$435,000, or \$2.175 a share. A 10% rise in EBIT, to \$880,000, raises them to \$780,000 × 75% - \$90,000 = \$495,000, or \$2.475 a share, 13.8% higher, which is 1.38 times the change in EBIT. The number of shares does not affect DFL.

</MultipleChoice>

---

## Solvency and Liquidity Measures {/* #solvency-and-liquidity-measures */}

Lenders and analysts judge the risk in a capital structure with a handful of ratios. The general ratio families are covered in [Financial Statement Analysis](../business-analysis-historical/financial-statement-analysis.md). The ones most tied to capital structure are:

| Ratio | Formula | Interpretation |
|---|---|---|
| Debt-to-Equity | Total Debt ÷ Total Equity | Higher means more financial risk |
| Debt-to-Total Capital | Total Debt ÷ (Total Debt + Total Equity) | Share of capital supplied by lenders |
| Equity Multiplier | Total Assets ÷ Total Equity | Degree to which assets are financed with debt |
| Times Interest Earned | EBIT ÷ Interest Expense | Ability to cover interest |

**Example (Kodiak Partners):** Kodiak Partners has total debt of \$3,000,000, total equity of \$5,000,000, total assets of \$8,000,000, EBIT of \$1,200,000, and interest expense of \$240,000.

| Ratio | Calculation | Result |
|---|---|---|
| Debt-to-Equity | \$3,000,000 ÷ \$5,000,000 | 0.60 |
| Debt-to-Total Capital | \$3,000,000 ÷ \$8,000,000 | 0.375 |
| Equity Multiplier | \$8,000,000 ÷ \$5,000,000 | 1.60 |
| Times Interest Earned | \$1,200,000 ÷ \$240,000 | 5.0x |

Capital structure decisions also affect **liquidity**, measured by working capital, the current ratio, and the quick ratio. New long-term debt raises cash and the current ratio at first. If the proceeds are spent on long-term assets, though, the cash is gone while the **current maturities** of the debt start to add to current liabilities. Always look at the repayment schedule of new debt, not just its total.

<MultipleChoice id="MCQ-BAR-00280">

Moon Bear Outdoors has current assets of \$900,000 and current liabilities of \$450,000. It borrows \$1,000,000 on a five-year note, repayable in five equal annual principal installments of \$200,000, the first due one year from now, and immediately spends all of the proceeds on new equipment. Ignore interest. What is Moon Bear's current ratio right after these transactions?

- 0.62
  > This classifies the whole \$1,000,000 note as current. Only the \$200,000 installment due within a year is a current liability; the rest is long-term.
- [o] 1.38
  > Current assets are back to \$900,000 once the cash is spent, and current liabilities rise by the \$200,000 current maturity to \$650,000: \$900,000 ÷ \$650,000 = 1.38.
- 2.00
  > This is the ratio before the borrowing. It misses the \$200,000 of the note due within a year, which is a current liability as soon as the note is signed.
- 2.92
  > This keeps the \$1,000,000 of borrowed cash in current assets. The cash was spent on equipment, a long-term asset, so current assets are back to \$900,000.

Borrowing long-term raises cash, and with it the current ratio, only while the cash is held. Once Moon Bear spends the proceeds on equipment, current assets return to \$900,000. Meanwhile the first \$200,000 installment is due within a year, so it is a current liability, and current liabilities rise to \$650,000. The current ratio falls from 2.00 to \$900,000 ÷ \$650,000 = 1.38, even though the new debt is mostly long-term.

```drawing
id: FIG-BAR-00734
# The ratio is high only while the cash is held
text: Columns. Before: 2. Cash in hand: 2.92. Cash spent: 1.38. Current liabilities stay $200,000 higher, for the first installment.
columns h=380
- gray Before | 2.00
- gray Cash // in hand | 2.92
- green Cash // spent | 1.38
small Current liabilities stay $200,000 higher, for the first installment.
```

</MultipleChoice>

### Debt Service Coverage {/* #debt-service-coverage */}

<Picture name="loan" />

Times interest earned asks whether earnings cover interest. A term loan, though, also requires scheduled repayments of principal. Principal payments are not an expense, so they never appear in the income statement, but they take cash all the same. Lenders on amortizing loans therefore often use the **debt service coverage ratio (DSCR)**, which compares the cash a business generates with everything it owes the lender for the year:

$$
\text{DSCR} = \frac{\text{Cash Available for Debt Service}}{\text{Interest} + \text{Scheduled Principal Payments}}
$$

Cash available for debt service is commonly measured as EBITDA, because depreciation and amortization are noncash expenses, but the loan agreement defines the exact measure, and some lenders also subtract taxes or required capital spending. A ratio below 1.0 means the business does not generate enough cash to make the year's payments. Lenders typically require a cushion above that, such as a minimum of 1.25, and write the minimum into the loan as a financial covenant.

**Example (Kodiak Partners):** Kodiak Partners, from the ratio example above, has EBIT of \$1,200,000 and interest expense of \$240,000. Its depreciation and amortization are \$300,000, and \$660,000 of principal falls due this year. EBITDA is \$1,500,000, so DSCR = \$1,500,000 ÷ (\$240,000 + \$660,000) = 1.67. Kodiak covers its interest 5.0 times but its total debt service only 1.67 times, a much thinner cushion against a bad year.

<MultipleChoice id="MCQ-BAR-00281">

Panda Industries has earnings before interest and taxes of \$900,000, depreciation and amortization of \$300,000, and interest expense of \$200,000. Its term loan requires principal payments of \$600,000 this year. Panda's income tax rate is 25%. The loan agreement measures cash available for debt service as EBITDA. What is Panda's debt service coverage ratio?

- [o] 1.50
  > EBITDA of \$900,000 + \$300,000 = \$1,200,000 covers \$200,000 of interest plus \$600,000 of principal 1.5 times.
- 2.00
  > This compares EBITDA with the principal payments alone. Debt service includes the year's interest as well as its principal.
- 4.50
  > This is times interest earned, EBIT ÷ interest. It ignores the \$600,000 of principal the loan requires this year.
- 6.00
  > This divides EBITDA by interest alone. The denominator of the ratio is total debt service: interest plus scheduled principal.

Debt service is interest plus scheduled principal: \$200,000 + \$600,000 = \$800,000. Cash available for debt service, measured as EBITDA, is \$900,000 + \$300,000 = \$1,200,000. DSCR = \$1,200,000 ÷ \$800,000 = 1.50. Panda covers its interest 4.5 times but its total debt service only 1.5 times. The tax rate is not used, because the loan agreement measures cash available for debt service before taxes.

</MultipleChoice>

---

## Loan Covenants {/* #loan-covenants */}

Lenders protect themselves with **covenants**: contractual promises the borrower makes in the loan agreement. A capital structure decision has to fit within existing covenants and any a new lender would require.

| Type | Description | Examples |
|---|---|---|
| **Affirmative** | Actions the borrower **must** take | Maintain insurance, provide audited financial statements, comply with laws |
| **Negative** | Actions the borrower **must not** take | Pay dividends above a limit, sell major assets, take on more debt without consent |
| **Financial** | Ratio thresholds the borrower must maintain | Maximum debt-to-equity of 2.0, minimum interest coverage of 3.0x, minimum current ratio of 1.5, a cap on capital spending |

**Example (Kodiak Partners):** Kodiak Partners, from the ratio example above, has covenants requiring a debt-to-equity ratio no higher than 1.0 and times interest earned of at least 4.0x. Today it is at 0.60 and 5.0x. It wants \$2,000,000 for a project expected to add \$100,000 of EBIT in its first year.

| Measure | Borrow all \$2,000,000 at 7% | Borrow \$1,000,000 at 7%, issue \$1,000,000 of stock |
|---|---|---|
| Debt-to-equity | \$5,000,000 ÷ \$5,000,000 = 1.00 | \$4,000,000 ÷ \$6,000,000 = 0.67 |
| Interest | \$240,000 + \$140,000 = \$380,000 | \$240,000 + \$70,000 = \$310,000 |
| Times interest earned | \$1,300,000 ÷ \$380,000 = 3.4x | \$1,300,000 ÷ \$310,000 = 4.2x |

<Picture name="covenant-tripwire" />

All-debt financing leaves debt-to-equity right at the limit and pushes interest coverage below 4.0x, a covenant breach. The mixed plan keeps both ratios inside the limits, at the cost of some dilution. Kodiak could also ask the lender to amend the covenant before it borrows.

Breaking a covenant is a **technical default**, even if every payment has been made on time. The lender may then accelerate the loan (make the full balance due at once), charge a penalty rate, or freeze credit lines.

**How much room is left?** Operating leverage also shows how far sales can fall before a covenant breaks. Work backward from the limit: find the least EBIT that still meets the ratio, subtract it from the expected EBIT, and divide the difference by the contribution margin ratio, because each dollar of lost sales costs the company that much contribution margin.

**Example (Sloth Security):** Sloth Security expects sales of \$3,000,000, a contribution margin ratio of 40%, and fixed operating costs of \$750,000. Its interest is \$150,000 a year, and its loan requires times interest earned of at least 2.0.

| Step | Calculation | Result |
|---|---|--:|
| Expected EBIT | \$3,000,000 × 40% - \$750,000 | \$450,000 |
| Least EBIT allowed | \$150,000 × 2.0 | \$300,000 |
| EBIT it can lose | \$450,000 - \$300,000 | \$150,000 |
| Sales it can lose | \$150,000 ÷ 40% | \$375,000 |
| As a share of expected sales | \$375,000 ÷ \$3,000,000 | **12.5%** |

Sloth covers its interest 3.0 times, which looks like a wide margin, but a 12.5% drop in sales would use all of it. When a loan has more than one covenant, do the same for each. The one with the least room is the one that matters, because breaking any of them is a default.

:::warning[Financial Statement Impact]

If a covenant violation at the balance sheet date makes long-term debt callable by the lender, GAAP requires the debt to be classified as **current**. The exception is when, before the statements are issued, the lender waives or loses the right to demand repayment for more than one year from the balance sheet date, or the loan has a grace period during which the violation will probably be cured. Reclassification can sharply reduce the current ratio and working capital.

:::

<MultipleChoice id="MCQ-BAR-00282">

Grizzly Industries has total debt of \$4,000,000, stockholders' equity of \$5,000,000, earnings before interest and taxes of \$1,500,000, and interest expense of \$300,000. Its loan agreement requires a debt-to-equity ratio no higher than 1.2 and times interest earned of at least 3.0. Grizzly plans to borrow at 8% to buy equipment that will not add to earnings until the following year. What is the most Grizzly can borrow without breaching either covenant?

- \$500,000
  > This is the total interest the coverage covenant allows (\$1,500,000 ÷ 3.0), not an amount of borrowing. Grizzly already pays \$300,000 of it, which leaves room for \$200,000 more interest.
- [o] \$2,000,000
  > Debt can rise to 1.2 × \$5,000,000 = \$6,000,000, or \$2,000,000 more. The coverage covenant would allow \$2,500,000, so the debt-to-equity limit binds first.
- \$2,500,000
  > This applies only the coverage covenant: \$200,000 of added interest ÷ 8%. Borrowing that much would push debt-to-equity to 1.3, above the 1.2 limit.
- \$6,000,000
  > This is the total debt the debt-to-equity covenant allows. Grizzly already owes \$4,000,000, so only \$2,000,000 more is available.

Check each covenant and take the lower limit. Debt-to-equity: equity stays at \$5,000,000 because borrowing does not change it, so debt may reach \$6,000,000, an increase of \$2,000,000. Times interest earned: with EBIT unchanged at \$1,500,000, interest may reach \$500,000, an increase of \$200,000, which supports \$200,000 ÷ 8% = \$2,500,000 of new debt. The debt-to-equity covenant binds at \$2,000,000. After borrowing that amount, debt-to-equity is exactly 1.2 and times interest earned is \$1,500,000 ÷ \$460,000 = 3.26.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00283">

At December 31, Year 1, a covenant violation made Kodiak Partners' \$3,000,000 loan, due in Year 5, callable, although every payment had been on time. Before the financial statements were issued, the lender waived its right to demand repayment for 18 months from the balance sheet date. How should Kodiak classify the loan in its December 31, Year 1, balance sheet?

- As current, because the covenant was breached at the balance sheet date
  > A violation at the balance sheet date normally makes callable debt current, but there is an exception: a waiver, obtained before the statements are issued, that lasts more than one year.
- As current, because any covenant breach is a technical default
  > A breach is a technical default, but classification turns on whether the lender can demand repayment within a year. The waiver takes that right away for 18 months.
- As noncurrent, because every payment on the loan has been made on time
  > Payment history does not decide the classification. Without the waiver, the loan would be current despite the on-time payments, because the lender could call it.
- [o] As noncurrent, because the lender waived its right for over a year
  > The lender gave up its right to demand repayment for more than one year from the balance sheet date, before the statements were issued, so the loan is not due within a year.

When a covenant violation at the balance sheet date makes long-term debt callable, GAAP classifies the debt as current, because the lender could demand repayment at once. The exception applies when, before the statements are issued, the lender waives or loses the right to demand repayment for more than one year from the balance sheet date, or a grace period will probably cure the violation. Kodiak's 18-month waiver meets the exception, so the loan stays noncurrent and its working capital and current ratio are not hit by a reclassification.

```drawing
id: FIG-BAR-00737
# The waiver lasts longer than the one-year test
text: A timeline. December 31, Year 1: The loan is callable. December 31, Year 2: The test: over one year. June 30, Year 3: Waiver ends. A period: 18 months when the lender cannot demand repayment.
timeline 0..18
- 0 w=420 December 31, Year 1 ;; The loan is callable
- 12 w=420 December 31, Year 2 ;; The test: over one year
- 18 w=300 June 30, Year 3 ;; Waiver ends
- span green 0..18 18 months when the lender cannot demand repayment
```

</MultipleChoice>

---

## Financing Strategies {/* #financing-strategies */}

When a company needs capital, management compares the alternatives against its target capital structure.

| Factor | Debt Financing | New Equity | Retained Earnings |
|---|---|---|---|
| Cost | Lower (tax-deductible interest) | Higher (shareholders' required return plus issuance costs) | Shareholders' required return, but no issuance costs |
| Dilution | No ownership dilution | Dilutes existing shareholders | No dilution |
| Obligation | Fixed payments required | No mandatory payments | No obligation |
| Risk | Increases financial risk | Decreases financial risk | No added risk |
| Covenants | May add or tighten restrictions | Generally improves covenant ratios | No effect |
| EPS | Increases EPS if earnings on the funds exceed the cost of debt | Lowers EPS through more shares | No new shares |

<Picture name="convertible-pod" />

**Convertible securities** sit between the two. Convertible bonds or convertible preferred stock carry a lower coupon than straight debt because investors accept less current income in exchange for the chance to convert into common stock. The company gets cheaper financing now, at the risk of dilution later. They appeal to management that expects the stock price to rise.

<MultipleChoice id="MCQ-BAR-00284">

Moon Bear Outdoors can raise \$5,000,000 by issuing either straight 10-year bonds at 7% or convertible 10-year bonds at 4.5%. Each \$1,000 convertible bond could be exchanged for 40 shares of common stock, which now trades at \$20. Moon Bear's income tax rate is 25%. Which of the following best explains the lower coupon on the convertible bonds?

- Interest on convertible bonds is deductible, while interest on straight bonds is not
  > Interest on both kinds of bonds is deductible, so taxes do not explain the difference in coupons.
- Convertible bondholders are paid before straight bondholders in a liquidation
  > The conversion feature does not give the bonds a higher claim on assets. The lower coupon pays for the option to convert, not for priority.
- [o] Investors give up current income for the chance to share in a stock price rise
  > The conversion option has value to investors, so they accept a lower coupon than on straight debt in exchange for the chance to convert into common stock.
- The conversion feature protects existing shareholders against later dilution
  > Conversion creates new common shares, so convertibles expose existing shareholders to dilution. That is the price the company pays for cheaper financing now.

A convertible bond is a straight bond plus an option to exchange it for common stock. Investors pay for the option by accepting a lower coupon, here 4.5% rather than 7%. Moon Bear gets cheaper financing now, but if the stock rises well above the \$25 conversion price (\$1,000 ÷ 40 shares), the bonds will convert and the new shares will dilute existing shareholders. Convertibles appeal most to management that expects the stock price to rise.

</MultipleChoice>

### Comparing Debt and Equity: EPS Analysis {/* #comparing-debt-and-equity-eps-analysis */}

**Example:** Sloth Security, which has 500,000 shares outstanding, needs \$2,000,000 for an expansion. It can borrow at 6% or issue 100,000 new shares at \$20. Expected EBIT after the expansion is \$800,000, and the tax rate is 25%.

| Scenario | Method | Shares Outstanding | EBIT | Interest | Tax (25%) | Net Income | EPS |
|---|---|--:|--:|--:|--:|--:|--:|
| A | Borrow at 6% | 500,000 | \$800,000 | \$120,000 | \$170,000 | \$510,000 | \$1.02 |
| B | Issue 100,000 shares at \$20 | 600,000 | \$800,000 | \$0 | \$200,000 | \$600,000 | \$1.00 |

Debt produces higher EPS here. Borrowing costs 4.5% after tax, while each new share sold at \$20 gives away \$1.00 of earnings a year, an earnings yield of 5%. The advantage depends on EBIT staying high. At the **indifference point**, both plans give the same EPS:

$$
\frac{(\text{EBIT} - 120{,}000)(1 - 0.25)}{500{,}000} = \frac{\text{EBIT}(1 - 0.25)}{600{,}000}
$$

$$
\text{EBIT} = \$720{,}000
$$

Above \$720,000 of EBIT, debt gives higher EPS. Below it, equity does. Management has to weigh that higher expected EPS against the added risk, the lower interest coverage, and any covenant limits.

The answer flips because the lender's pay is fixed and the new shareholders' is not. At \$800,000 of EBIT, each \$20 borrowed costs \$0.90 a year after tax, and each \$20 raised by selling a share costs the \$1.00 that goes to that share. Suppose instead that EBIT fell to \$400,000. The debt plan would earn \$210,000, or \$0.42 a share, and the stock plan \$300,000, or \$0.50 a share. The \$20 borrowed would still cost \$0.90, while the new share would take only \$0.50. So a company whose EBIT swings from year to year should look at how far its expected EBIT is above the indifference point, and not only at which side it is on. Sloth's \$800,000 would have to fall by only 10% to reach \$720,000.

If the company already has debt, subtract its interest on both sides of the equation, because it is paid under either plan. Only the new debt's interest belongs to the debt plan alone. Suppose that Sloth already owed \$1,000,000 at 6%, with \$60,000 of interest a year. Interest would be \$180,000 under the debt plan and \$60,000 under the stock plan, and the indifference point would rise by exactly the old interest, to \$780,000:

$$
\frac{(\text{EBIT} - 180{,}000)(1 - 0.25)}{500{,}000} = \frac{(\text{EBIT} - 60{,}000)(1 - 0.25)}{600{,}000}
$$

The tax rate is the same on both sides, so it cancels, and a quick way to solve the equation is to cross-multiply the income before tax by the shares in their simplest ratio. Here 500,000 to 600,000 is 5 to 6, so 6 × (EBIT - \$180,000) = 5 × (EBIT - \$60,000).

```drawing
id: FIG-BAR-00061
# Above $720,000 of EBIT, borrowing gives higher EPS
text: Sloth Security's earnings per share under two ways to raise $2,000,000. With 100,000 new shares, EPS rises slowly from zero. With debt, it starts only once EBIT covers the $120,000 of interest, but it rises faster. The two are equal at $720,000 of EBIT. At the expected $800,000, debt gives $1.02 and stock gives $1.00.
chart h=520 left=120 x=0..1000 y=0..1.5:0.5 $ xt="0 $0, 120 $120, 720 $720"
- line dark 0,0 1000,1.25 at=130,0.62 ;; Issue stock
- line green 120,0 1000,1.32 at=380,0.13 ;; Borrow
- dot dark 720,0.9 at=750,0.66 ;; Equal at $720,000
small EPS, by thousands of dollars of EBIT
[phone]
chart h=560 left=100 x=0..1000 y=0..1.5:0.5 $ xt="0 $0, 720 $720"
- line dark 0,0 1000,1.25 at=60,0.72 ;; Issue stock
- line green 120,0 1000,1.32 at=520,0.22 ;; Borrow
- dot dark 720,0.9
small EPS, by thousands of dollars of EBIT
```

<MultipleChoice id="MCQ-BAR-00285">

Cub Entertainment has 400,000 common shares outstanding and \$750,000 of existing debt at 8%. It needs \$3,000,000 for an expansion and can either borrow the full amount at 8% or issue 100,000 new shares at \$30. Its income tax rate is 25%. At what level of earnings before interest and taxes would the two plans give the same earnings per share?

- \$300,000
  > This is the total interest under the debt plan, the EBIT at which its EPS would fall to zero. The indifference point is where the two plans' EPS are equal.
- \$1,200,000
  > This leaves out the \$60,000 of interest on the existing debt. Cub pays it under both plans, so it is subtracted on both sides.
- [o] \$1,260,000
  > Setting (EBIT - \$300,000) ÷ 400,000 equal to (EBIT - \$60,000) ÷ 500,000 gives EBIT = \$1,260,000, where both plans earn \$1.80 a share.
- \$1,500,000
  > This subtracts the existing \$60,000 of interest under the debt plan but not under the stock plan. Cub pays that interest whichever way it raises the new money.

Under the debt plan, interest is \$60,000 on the existing debt plus \$240,000 on the new debt, and 400,000 shares stay outstanding. Under the stock plan, interest is only the \$60,000, and 500,000 shares are outstanding. The tax rate is the same under both plans, so it cancels: (EBIT - \$300,000) ÷ 400,000 = (EBIT - \$60,000) ÷ 500,000. Cross-multiplying, 5 × (EBIT - \$300,000) = 4 × (EBIT - \$60,000), so 5 EBIT - \$1,500,000 = 4 EBIT - \$240,000, and EBIT = \$1,260,000. At that level, EPS is \$960,000 × 75% ÷ 400,000 = \$1.80 under debt and \$1,200,000 × 75% ÷ 500,000 = \$1.80 under stock. Above \$1,260,000 of EBIT, borrowing gives the higher EPS.

```drawing
id: FIG-BAR-00739
# New shares take exactly what new debt would cost
text: Bars to compare. If Cub borrows: $960,000 (400,000 old shares) and $240,000 (new interest). If Cub issues stock: $960,000 (400,000 old shares) and $240,000 (100,000 new shares). EBIT of $1,260,000, less $60,000 of interest on the old debt, before tax.
stack max=1200000 If Cub borrows
- gray 960000 $960,000 ;; 400,000 old shares
- green 240000 $240,000 ;; New interest
stack max=1200000 If Cub issues stock
- gray 960000 $960,000 ;; 400,000 old shares
- green 240000 $240,000 ;; 100,000 new shares
small EBIT of $1,260,000, less $60,000 of interest on the old debt, before tax
```

</MultipleChoice>

### Effects on the Financial Statements {/* #effects-on-the-financial-statements */}

<Picture name="ledger" />

Each choice flows through the statements differently. Debt adds a liability and creates interest expense, which lowers pretax income but also lowers taxes (the **interest tax shield**). New equity adds to common stock and additional paid-in capital, has no income statement cost, and spreads earnings over more shares. Retaining earnings instead of paying dividends keeps cash in the business and leaves retained earnings higher than it would otherwise be. In every case, more leverage makes net income and EPS more variable.

| Ratio | Effect of More Debt | Effect of More Equity |
|---|---|---|
| Debt-to-Equity | Increases | Decreases |
| Times Interest Earned | Decreases | No new interest; unchanged or higher |
| Return on Equity (ROE) | Increases if the after-tax return on the new assets exceeds the after-tax cost of debt | Decreases unless the new assets earn more than the existing ROE |
| EPS | Increases if earnings on the funds exceed the after-tax interest | Decreases from dilution unless earnings grow enough |
| Current Ratio | Rises while proceeds are held as cash; falls as current maturities come due | Rises while proceeds are held as cash |

<MultipleChoice id="MCQ-BAR-00286">

Grizzly Industries has stockholders' equity of \$4,000,000, no debt, and net income of \$600,000. It plans to borrow \$2,000,000 at 8% to buy equipment that will add \$240,000 a year to earnings before interest and taxes. Grizzly's income tax rate is 25%. Measuring return on equity against the \$4,000,000 of equity, what will Grizzly's return on equity be after the expansion?

- 11.00%
  > This divides net income of \$660,000 by total capital of \$6,000,000, debt included. Return on equity measures income against the owners' investment only.
- [o] 16.50%
  > Net income rises by (\$240,000 - \$160,000) × 75% = \$60,000, to \$660,000, and \$660,000 ÷ \$4,000,000 = 16.5%.
- 17.00%
  > This adds the \$80,000 of added pretax income without taxing it. At a 25% tax rate, net income rises by only \$60,000.
- 19.50%
  > This adds the new earnings after tax (\$240,000 × 75% = \$180,000) but leaves out the \$160,000 of interest on the new debt.

The new equipment earns \$240,000 before interest and taxes, and the debt costs \$2,000,000 × 8% = \$160,000 of interest, so pretax income rises \$80,000 and net income \$60,000, to \$660,000. Return on equity rises from 15% to \$660,000 ÷ \$4,000,000 = 16.5%. It rises because the new assets earn 9% after tax (\$180,000 ÷ \$2,000,000), more than the 6% after-tax cost of the debt. The price is more risk: debt-to-equity goes from 0 to 0.5, and net income now swings more with operating income.

```drawing
id: FIG-BAR-00740
# The equipment earns its interest and $60,000 more
text: A bar. The equipment's $240,000 of EBIT: $160,000 (interest), $20,000 (tax) and $60,000 (net income). Net income of $660,000 is 16.5% of the $4,000,000 of equity.
stack max=240000 The equipment's $240,000 of EBIT
- gray 160000 $160,000 ;; Interest
- dark 20000 $20,000 ;; Tax
- green 60000 $60,000 ;; Net income
small Net income of $660,000 is 16.5% of the $4,000,000 of equity.
```

</MultipleChoice>

### Converting Debt to Equity {/* #converting-debt-to-equity */}

<Picture name="note-swap" />

When the holders of convertible bonds convert, part of the capital structure changes from debt to equity at once, with no cash changing hands. Under U.S. GAAP, a conversion under the bonds' original terms is recorded at the bonds' carrying amount: the debt is removed, and the same amount is credited to common stock and additional paid-in capital, with no gain or loss. The market value of the shares issued does not enter the entry.

The effects run through the measures in this chapter. Debt falls and equity rises by the same amount, so debt-to-equity drops sharply. Interest on the bonds stops, which raises times interest earned and net income. EPS can move either way: net income rises by the after-tax interest saved, but it is now spread over more shares. Conversion dilutes EPS when the after-tax interest saved per new share is less than EPS before conversion.

**Example (Cub Entertainment):** Cub Entertainment has \$6,000,000 of debt, including \$2,000,000 of 5% convertible bonds carried at face value, and \$4,000,000 of stockholders' equity, a debt-to-equity ratio of 1.5. Each \$1,000 bond converts into 40 shares, so if all the bonds convert, Cub issues 80,000 shares. Debt falls to \$4,000,000 and equity rises to \$6,000,000, cutting debt-to-equity to 0.67. Interest expense falls by \$100,000 a year, or \$75,000 after tax at 25%, about \$0.94 for each new share. If Cub's EPS before conversion is above \$0.94, conversion lowers it.

<MultipleChoice id="MCQ-BAR-00287">

Grizzly Industries has total debt of \$5,000,000, including \$1,500,000 of convertible bonds carried at their face value, and stockholders' equity of \$3,000,000. The bonds convert into 60,000 shares of common stock, which trades at \$30 a share. If all of the bonds are converted under their original terms, what will Grizzly's debt-to-equity ratio be immediately afterward?

- 0.44
  > This divides the remaining debt by total capital (\$3,500,000 ÷ \$8,000,000), which is the debt-to-total-capital ratio. Debt-to-equity divides by equity alone.
- [o] 0.78
  > Debt falls to \$3,500,000, and equity rises by the bonds' \$1,500,000 carrying amount to \$4,500,000: \$3,500,000 ÷ \$4,500,000.
- 1.17
  > This removes the bonds from debt but does not add them to equity. Conversion credits common stock and additional paid-in capital for the bonds' carrying amount.
- 1.67
  > This is the ratio before conversion. Converting the bonds moves \$1,500,000 from debt to equity.

A conversion under the original terms moves the bonds' carrying amount from debt to equity, with no gain or loss and no cash. Debt becomes \$5,000,000 - \$1,500,000 = \$3,500,000, and equity becomes \$3,000,000 + \$1,500,000 = \$4,500,000, so debt-to-equity falls from 1.67 to 0.78. The shares' \$1,800,000 market value (60,000 × \$30) does not enter the entry, so it does not affect the ratio.

```drawing
id: FIG-BAR-00741
# The bonds cross over at their carrying amount
text: Bars to compare. Before: debt of $5,000,000, equity of $3,000,000: $3,500,000 (other debt), $1,500,000 (debt) and $3,000,000 (equity). After: debt of $3,500,000, equity of $4,500,000: $3,500,000 (other debt), $1,500,000 (equity) and $3,000,000 (equity).
stack max=8000000 Before: debt of $5,000,000, equity of $3,000,000
- gray 3500000 $3,500,000 ;; Other debt
- green 1500000 $1,500,000 ;; __Debt__
- dark 3000000 $3,000,000 ;; Equity
stack max=8000000 After: debt of $3,500,000, equity of $4,500,000
- gray 3500000 $3,500,000 ;; Other debt
- green 1500000 $1,500,000 ;; __Equity__
- dark 3000000 $3,000,000 ;; Equity
```

</MultipleChoice>

---

## Modigliani-Miller and the Trade-Off Theory {/* #modigliani-miller-and-the-trade-off-theory */}

The Modigliani-Miller (M&M) propositions are the theoretical starting point for capital structure.

| Proposition | Assumption | Conclusion |
|---|---|---|
| **Without taxes** | Perfect capital markets, no taxes, no bankruptcy costs | Capital structure is **irrelevant**; firm value does not depend on the debt-equity mix |
| **With taxes** | Corporate taxes exist | Debt adds value through the **interest tax shield**; in theory the optimal structure is all debt |

**Without taxes.** Debt is cheaper than stock, so it may seem that more of it must lower the average cost. But lenders are paid first, and the more a company borrows, the riskier the stockholders' share of its earnings becomes. They ask for a higher return, and that exactly cancels what the cheaper debt saves. Cutting a pizza into more slices does not make more pizza.

**With taxes.** Interest is deductible and dividends are not. A company that borrows \$1,000,000 at 6% pays \$60,000 of interest a year, and at a 25% tax rate that deduction saves it \$15,000 of tax every year. This saving is the interest tax shield, and it is why a 6% loan costs the company only 4.5% after tax.

Real companies do not borrow without limit, and the **trade-off theory** explains why. The tax benefit of debt must be weighed against the rising expected costs of **financial distress**: bankruptcy costs, conflicts between lenders and owners, and lost flexibility. The optimal structure is where the marginal benefit of the tax shield equals the marginal cost of distress. The exam tests this intuition, not M&M calculations.

**Example (Polar Inc.):** The best mix is also the one with the lowest WACC, and a question may give the costs at several mixes and ask for it. Polar's advisers estimate what lenders (after tax) and stockholders would require at four mixes:

| Debt | Equity | Cost of Debt | Cost of Equity | WACC |
|--:|--:|--:|--:|--:|
| 0% | 100% | | 8.0% | 8.00% |
| 20% | 80% | 4.2% | 8.3% | 7.48% |
| **40%** | **60%** | **4.5%** | **9.0%** | **7.20%** |
| 60% | 40% | 6.0% | 11.0% | 8.00% |

Going from no debt to 40%, the cheaper source and its tax saving win. At 60%, lenders and stockholders both worry about distress, and both ask for so much more that WACC is back where it started. Polar's **optimal capital structure** is 40% debt, which is the target used in [The Marginal Cost of Capital](#the-marginal-cost-of-capital).

```drawing
id: FIG-BAR-00062
# Some debt lowers the cost of capital, too much raises it
text: The cost of capital as a company borrows more. At first it falls, because interest saves tax. Past a certain point the costs of financial distress outweigh the savings, and it rises. The best capital structure is at the lowest point of the curve.
svg h=440
<path d="M2 0V372H1680" fill="none" stroke="var(--line)" stroke-width="3" />
<path d="M60 90C330 190 520 270 760 270C1040 270 1260 170 1480 20" fill="none" stroke="var(--text)" stroke-width="7" stroke-linecap="round" />
<circle cx="760" cy="270" r="17" fill="var(--green)" />
<text x="760" y="336" text-anchor="middle" font-weight="500">The lowest cost of capital</text>
<text x="360" y="110" font-weight="500">Tax savings win</text>
<text x="1200" y="60" text-anchor="end" font-weight="500">Distress costs win</text>
<text class="ax" x="0" y="424">No debt</text><text class="ax" x="1680" y="424" text-anchor="end">Mostly debt</text>
[phone]
svg h=560 w=760
<path d="M2 0V482H760" fill="none" stroke="var(--line)" stroke-width="3" />
<path d="M30 150C140 270 240 350 370 350C510 350 610 230 700 60" fill="none" stroke="var(--text)" stroke-width="7" stroke-linecap="round" />
<circle cx="370" cy="350" r="16" fill="var(--green)" />
<text x="370" y="426" text-anchor="middle" font-weight="500">The lowest cost of capital</text>
<text x="60" y="120" font-weight="500">Tax savings win</text>
<text x="630" y="50" text-anchor="end" font-weight="500">Distress costs win</text>
<text class="ax" x="0" y="540">No debt</text><text class="ax" x="760" y="540" text-anchor="end">Mostly debt</text>
```

<MultipleChoice id="MCQ-BAR-00288">

Sloth Security's board is debating how much debt the company should carry. Under the trade-off theory, at what point does Sloth reach its optimal capital structure?

- [o] Where the marginal tax benefit of debt equals the marginal cost of distress
  > The trade-off theory weighs the tax shield of each added dollar of debt against the rising expected costs of financial distress. The optimum is where the two are equal at the margin.
- Where it is financed entirely with debt, which maximizes the interest tax shield
  > This is the conclusion of M&M with corporate taxes and no costs of distress. The trade-off theory adds those costs, which is why real companies stop well short of all debt.
- Where it has no debt and so faces no risk of financial distress at all
  > Avoiding debt gives up the interest tax shield. Under the trade-off theory, some debt adds value until the costs of distress catch up with the tax benefit.
- Where the debt-equity mix no longer has any effect on the value of the firm
  > This is M&M without taxes, in perfect markets with no bankruptcy costs, where capital structure is irrelevant at every mix.

Modigliani and Miller showed that without taxes, capital structure does not affect firm value, and that with corporate taxes, debt adds value through the interest tax shield, so in theory the best structure is all debt. The trade-off theory explains why companies do not borrow without limit: each added dollar of debt raises the expected costs of financial distress, such as bankruptcy costs, conflicts between lenders and owners, and lost flexibility. The optimal structure balances the two at the margin.

```drawing
id: FIG-BAR-00742
# Borrow until one more dollar costs what it saves
text: As Sloth borrows more, each added dollar of debt saves about the same tax, but adds more and more to the costs of distress. The best capital structure is where the two lines cross.
chart h=440 x=0..100 y=0..90:100 xt="0 No debt, 60 The best mix, 100 Mostly debt"
- line green 0,45 100,45
- line dark 0,4 20,7 40,20 60,45 75,70 84,88
- dot dark 60,45
- note 2,52 ;; Tax saved by one more dollar of debt
- note 55,18 ;; Distress cost of one more dollar
[phone]
chart h=520 x=0..100 y=0..90:100 xt="0 No debt, 60 Best mix"
- line green 0,45 100,45
- line dark 0,4 20,7 40,20 60,45 75,70 84,88
- dot dark 60,45
- note 2,52 ;; Tax saved
- note 54,16 ;; Distress cost
small For one more dollar of debt
```

</MultipleChoice>

### The Pecking Order Theory {/* #the-pecking-order-theory */}

<Picture name="own-pocket-first" />

The trade-off theory predicts that each company aims at a target mix of debt and equity. The **pecking order theory** offers a different account of how companies actually raise money, starting from the fact that managers know more about the company's prospects than outside investors do. Investors know this too, so they read a new stock issue as a sign that managers think the shares are overpriced, and the stock price tends to fall when an issue is announced. Borrowing sends a much weaker signal, and spending retained earnings sends none.

To avoid that cost, companies finance new investment in an order of preference: retained earnings first, then debt, and new common stock only as a last resort. Under this view there is no target capital structure. A company's debt ratio is simply the result of how much outside money it has needed in the past. That explains a pattern the trade-off theory struggles with: the most profitable companies, which could most easily carry debt and use its tax shield, often borrow the least, because their own earnings pay for their investments.

**Example (Polar Inc.):** Polar needs \$5,000,000 and has \$1,800,000 of retained earnings. To keep its target of 40% debt, it would borrow \$2,000,000 and sell \$1,200,000 of new stock. Under the pecking order, it would borrow the whole \$3,200,000 that its own earnings do not cover, and sell no stock, whatever that does to its debt ratio.

```drawing
id: FIG-BAR-01507
# The same $5,000,000, raised in two ways
text: How Polar Inc. would raise $5,000,000. To keep its target mix, $1,800,000 of retained earnings, $2,000,000 of debt, and $1,200,000 of new stock. Under the pecking order, $1,800,000 of retained earnings and $3,200,000 of debt, with no new stock.
stack max=5000000 To keep 40% debt
- gray 1800000 $1,800,000 ;; Retained earnings
- dark 2000000 $2,000,000 ;; Debt
- green 1200000 $1,200,000 ;; New stock
stack max=5000000 Under the pecking order
- gray 1800000 $1,800,000 ;; Retained earnings
- dark 3200000 $3,200,000 ;; Debt
```

| | Trade-Off Theory | Pecking Order Theory |
|---|---|---|
| Is there a target mix? | Yes, where the tax saving equals the cost of distress | No, the mix is the result of past needs |
| What drives the choice? | Taxes and financial distress | What managers know that investors do not |
| What do very profitable companies do? | Borrow more, to save tax | Borrow less, because they need less outside money |

<RealExample logos="meta" title="Its own money first, and then $10 billion of debt">

Meta Platforms, which owns Facebook, earned \$39.4 billion in 2021 and had no long-term debt at the end of that year. In 2022, it spent \$31.4 billion on property and equipment, and in August it borrowed \$10.0 billion by issuing notes ([Form 10-K for 2022](https://www.sec.gov/Archives/edgar/data/1326801/000132680123000013/meta-20221231.htm)). It was not selling stock to raise money. It bought back \$28.0 billion of its own shares that year. Meta did not say that it was following a theory, but its own earnings first, then debt, and no new stock is the order that the pecking order theory expects.

</RealExample>

<MultipleChoice id="MCQ-BAR-00289">

Cub Entertainment needs \$7,000,000 to build a new park. It expects to retain \$5,000,000 of this year's earnings after dividends, and it could also borrow or issue new common stock. Cub's managers believe its shares are fairly priced, but investors cannot see the park's projections. According to the pecking order theory, how will Cub most likely finance the park?

- [o] Use retained earnings first and borrow the rest
  > Internal funds come first because using them sends no signal to investors. The \$2,000,000 still needed comes next from debt, which signals much less than a stock issue.
- Borrow the full \$7,000,000 to maximize the tax shield
  > Maximizing the interest tax shield is the logic of M&M with corporate taxes. Under the pecking order, Cub spends its own retained earnings before it borrows.
- Issue \$7,000,000 of new common stock to avoid more debt
  > New common stock is the last resort under the pecking order, because investors read an issue as a sign that the shares are overpriced and mark the price down.
- Raise debt and new equity in its target proportions
  > Financing toward a target mix is what the trade-off theory predicts. The pecking order theory holds that there is no target; the order of preference decides.

The pecking order theory rests on information asymmetry: managers know more than investors, so investors read a stock issue as a sign of overpricing. Companies therefore use internal funds first, then debt, then new equity. Cub covers \$5,000,000 with retained earnings and borrows the remaining \$2,000,000. It would issue stock only if it could not borrow on acceptable terms.

```drawing
id: FIG-BAR-00743
# Its own money first, then a loan, and no new shares
text: A bar. The park: $7,000,000: $5,000,000 (first: retained earnings) and $2,000,000 (second: debt). New stock comes last, and Cub has no need of it.
stack max=7000000 The park: $7,000,000
- green 5000000 $5,000,000 ;; First: retained earnings
- gray 2000000 $2,000,000 ;; Second: debt
small New stock comes last, and Cub has no need of it.
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule or formula | What the exam tests |
|---|---|---|
| **After-tax cost of debt** | $k_d(1 - t)$, using yield to maturity (market rate), not the coupon rate | Remembering the interest tax shield and using current market yields |
| **Cost of equity and preferred** | CAPM: $k_e = R_f + \beta(R_m - R_f)$; Dividend growth: $k_e = D_1 / P_0 + g$; Preferred: $k_p = D_p / P_p$ (no tax shield) | Computing component costs and adjusting for flotation costs on new equity |
| **WACC and marginal cost** | Weight debt, preferred, and equity by **market values**; WACC jumps at capital breakpoints when retained earnings run out | Computing WACC and identifying when new equity raises the marginal cost of capital |
| **Leverage and EPS indifference** | Operating leverage (fixed operating costs) × Financial leverage (fixed interest) = Combined leverage; debt boosts EPS above the EBIT indifference point | Comparing debt vs. equity financing across EBIT scenarios |
| **Solvency and loan covenants** | Times interest earned = EBIT ÷ Interest; DSCR = Cash available for debt service ÷ Total debt service | Testing whether a proposed loan or earnings drop triggers a covenant breach |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00290">

Panda Industries' common stock has a beta of 1.5. The risk-free rate is 4%, and the market risk premium is 6%. Panda's bonds yield 6.5%. Using the capital asset pricing model, what is Panda's cost of common equity?

- 7.00%
  > This subtracts the risk-free rate from the market risk premium, as if 6% were the market return. A premium is already the excess over the risk-free rate.
- 9.00%
  > This is beta times the market risk premium alone. CAPM adds that premium for risk to the risk-free rate.
- 10.00%
  > This is the expected market return, 4% + 6%, which is the cost of equity for a stock with a beta of 1.0. Panda's beta of 1.5 calls for a higher return.
- [o] 13.00%
  > The cost of equity is 4% + 1.5 × 6% = 4% + 9% = 13%.

CAPM gives the cost of equity as the risk-free rate plus beta times the market risk premium. Here the question gives the premium directly, so there is nothing to subtract: 4% + 1.5 × 6% = 13%. The trap runs the other way from the usual one. When a question gives the market return, subtract the risk-free rate first; when it gives the premium, use it as it is. The 6.5% bond yield belongs in the cost of debt.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00291">

Grizzly Industries is financed 20% with debt and 80% with common equity. Its bonds yield 6% before tax, its cost of equity is 11%, and its income tax rate is 25%. A recapitalization to 50% debt and 50% equity would raise the pretax cost of debt to 8% and the cost of equity to 14%. What would Grizzly's weighted average cost of capital be after the recapitalization?

- 8.25%
  > This takes the cost of equity after tax as well, 14% × 75% = 10.5%. Dividends are not deductible, so only the cost of debt gets the tax adjustment.
- 8.50%
  > This keeps the cost of equity at 11%. More debt makes the shareholders' return riskier, so they require more, here 14%.
- 9.70%
  > This is Grizzly's WACC today, 20% × 4.5% + 80% × 11%. The question asks about the proposed structure, with its new weights and costs.
- [o] 10.00%
  > After the change, debt costs 8% × 75% = 6% after tax, and WACC is 50% × 6% + 50% × 14% = 3% + 7%.

Today, WACC is 20% × (6% × 75%) + 80% × 11% = 0.9% + 8.8% = 9.7%. After the recapitalization, both costs rise because the added debt raises financial risk: WACC = 50% × 6% + 50% × 14% = 10.0%. Shifting toward the cheaper source does not lower WACC here, because the higher costs of debt and equity more than offset the change in weights. This is the trade-off theory at work: the proposal would carry Grizzly past the point where added debt lowers its cost of capital.

```drawing
id: FIG-BAR-00745
# Higher rates cancel what the cheaper mix saves
text: Bars to compare. Today: 9.7%: 0.9% (debt) and 8.8% (80% equity, at 11%). After the recapitalization: 10.0%: 3.0% (50% debt, at 6%) and 7.0% (50% equity, at 14%). Today's debt is 20% of the capital, at 4.5% after tax.
stack max=10 Today: 9.7%
- gray 0.9 0.9% ;; Debt
- dark 8.8 8.8% ;; 80% equity, at 11%
stack max=10 After the recapitalization: 10.0%
- green 3 3.0% ;; 50% debt, at 6%
- dark 7 7.0% ;; 50% equity, at 14%
small Today's debt is 20% of the capital, at 4.5% after tax.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00292">

Panda Industries expects contribution margin of \$1,000,000, earnings before interest and taxes of \$400,000, and interest expense of \$100,000 for Year 2. If sales turn out 10% lower than expected, with no change in prices or cost structure, what will Panda's times interest earned ratio be?

- 2.67
  > This applies the degree of total leverage, \$1,000,000 ÷ \$300,000 = 3.33, to EBIT. Total leverage measures the effect of sales on EPS; the effect on EBIT is measured by operating leverage alone.
- [o] 3.00
  > Operating leverage is \$1,000,000 ÷ \$400,000 = 2.5, so a 10% fall in sales cuts EBIT by 25%, to \$300,000, which covers \$100,000 of interest 3.0 times.
- 3.60
  > This lowers EBIT by only 10%, to \$360,000. Fixed operating costs do not fall with sales, so EBIT falls faster than sales.
- 4.00
  > This is the ratio at the expected level of sales. The 10% shortfall in sales reduces EBIT, while interest stays fixed.

A 10% fall in sales lowers contribution margin by 10%, or \$100,000, while fixed costs stay put, so EBIT falls from \$400,000 to \$300,000, a 25% drop (a DOL of 2.5 × 10%). Interest is fixed at \$100,000, so times interest earned falls from 4.0 to 3.0. Operating leverage carries a drop in sales straight through to interest coverage; financial leverage then magnifies the effect on EPS.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00293">

Kodiak Partners' only liabilities are its interest-bearing debt, and its debt-to-equity ratio is 0.60. Its return on assets (net income ÷ total assets) is 7.5%, and its times interest earned is 5.0. What is Kodiak's return on equity?

- 4.50%
  > This multiplies return on assets by the debt-to-equity ratio. The right multiplier is the equity multiplier, which is 1 + debt-to-equity = 1.60.
- 7.50%
  > This is return on assets. Because debt finances part of the assets, each dollar of equity supports \$1.60 of assets, so ROE is higher.
- [o] 12.00%
  > The equity multiplier is 1 + 0.60 = 1.60, and ROE = ROA × equity multiplier = 7.5% × 1.60.
- 18.75%
  > This treats 0.60 as the share of assets financed with debt, so that equity is 40% of assets. A debt-to-equity ratio of 0.60 means \$0.60 of debt for each \$1.00 of equity, so equity is 62.5% of assets.

With \$0.60 of debt for each \$1.00 of equity, total assets are \$1.60 per dollar of equity, so the equity multiplier (total assets ÷ total equity) is 1.60. ROE = net income ÷ equity = (net income ÷ assets) × (assets ÷ equity) = 7.5% × 1.60 = 12.0%. Debt lifts ROE above ROA when the assets it finances earn more than the debt costs. The times interest earned ratio is not needed.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00294">

Which of the following provisions of Polar Inc.'s new loan agreement is a financial covenant?

- [o] Keep times interest earned at 3.0 or higher every quarter
  > A financial covenant sets a ratio threshold the borrower must maintain, here a minimum interest coverage.
- Deliver audited financial statements within 90 days of year-end
  > This is an affirmative covenant, an action the borrower must take. It sets no ratio threshold.
- Maintain insurance on all plant and equipment
  > This is an affirmative covenant: something the borrower must do, not a ratio it must maintain.
- Pay no dividends without the lender's written consent
  > This is a negative covenant, an action the borrower must not take without the lender's consent.

Covenants come in three kinds. Affirmative covenants require actions, such as maintaining insurance, providing audited statements, and complying with laws. Negative covenants forbid actions, such as paying dividends above a limit, selling major assets, or taking on more debt without consent. Financial covenants set ratio thresholds, such as a minimum interest coverage, a maximum debt-to-equity ratio, or a minimum current ratio. Breaking any of them is a technical default, even if every payment has been made on time.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00295">

At December 31, Year 1, Moon Bear Outdoors had current assets of \$3,000,000, including \$600,000 of inventory, and current liabilities of \$1,000,000, including \$400,000 of a \$2,400,000 term loan. The other \$2,000,000 is due after Year 2, but a covenant violation at year-end made the whole loan callable. Before the statements were issued, the lender waived its right to demand repayment for nine months from year-end. What current ratio should Moon Bear report at December 31, Year 1?

- 0.80
  > This leaves inventory out of current assets, which gives the quick ratio. The current ratio includes inventory.
- 0.88
  > This adds the full \$2,400,000 loan to current liabilities that already include its \$400,000 current portion, counting that part twice.
- [o] 1.00
  > The nine-month waiver does not reach beyond one year, so the whole loan is current: \$3,000,000 ÷ (\$1,000,000 + \$2,000,000).
- 3.00
  > This keeps the \$2,000,000 noncurrent because of the waiver. A waiver keeps callable debt noncurrent only if it lasts more than one year from the balance sheet date.

When a covenant violation at the balance sheet date makes long-term debt callable, the debt is current unless, before the statements are issued, the lender waives its right to demand repayment for more than one year from the balance sheet date, or a grace period will probably cure the violation. Moon Bear's waiver lasts only nine months, so the remaining \$2,000,000 moves to current liabilities, which become \$3,000,000. The current ratio falls from 3.00 to 1.00, which shows how sharply a covenant breach can cut a borrower's reported liquidity.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00296">

Polar Inc. has 1,000,000 common shares outstanding and no debt. It needs \$4,000,000 for an expansion and can either borrow at 5% or issue 200,000 new shares at \$20. It expects earnings before interest and taxes of \$2,400,000 after the expansion, and its income tax rate is 25%. What would Polar's earnings per share be under the borrowing plan and the stock plan, respectively?

- [o] \$1.65; \$1.50
  > Borrowing adds \$200,000 of interest: (\$2,400,000 - \$200,000) × 75% ÷ 1,000,000 = \$1.65. Issuing stock adds 200,000 shares: \$1,800,000 ÷ 1,200,000 = \$1.50.
- \$1.65; \$1.80
  > The borrowing plan is right, but the stock plan divides by the original 1,000,000 shares. The 200,000 new shares share in the earnings.
- \$1.69; \$1.50
  > This deducts after-tax interest of \$150,000 from EBIT and then taxes the result, counting the tax saving on interest twice. Interest is deducted in full before tax.
- \$2.20; \$2.00
  > These are pretax earnings per share. EPS is based on net income, after the 25% income tax.

Under borrowing, interest is 5% × \$4,000,000 = \$200,000, net income is (\$2,400,000 - \$200,000) × 75% = \$1,650,000, and EPS is \$1.65 on 1,000,000 shares. Under the stock plan, net income is \$2,400,000 × 75% = \$1,800,000, spread over 1,200,000 shares, or \$1.50. The plans give equal EPS where (EBIT - \$200,000) ÷ 1,000,000 = EBIT ÷ 1,200,000, at EBIT of \$1,200,000. Polar's expected EBIT is well above that indifference point, so debt gives the higher EPS, at the price of more financial risk.

</MultipleChoice>
