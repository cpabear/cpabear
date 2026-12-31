---
number: 5.9
title: The cheapest mix // of debt and equity
subtitle: Preferred stock, marginal cost of capital, and capital structure theory
bear: scale
voice: Rob
spoken: shine
---

## Why WACC does not stay flat (hook)

```screen
# WACC is not one __@ti1 flat rate forever__
[left 40]
image capital-mix-scale 1:1 w=480
[right]
big @one Three forces move a firm's // __@one2* cost of capital__
list plain
- @a1 Running out of __@a1a* retained earnings__ // (marginal cost of capital)
- @a2 Stepping into a __@a2a* riskier business__ // (pure-play hurdle rate)
- @a3 Pushing debt past the // __@a3a* distress tipping point__
--- @far
# Where FAR stops, and __@ti2 BAR takes the wheel__
buckets h=190
- @f1 ![bookkeeper] FAR
  - @f2 Records bonds, preferred stock, // and common equity issued
- @b1 ![scale] BAR
  - @b2 Sets the __@b3* hurdle rate__ for new // projects and chooses the __@b4* capital mix__
```

Once you know how to blend debt and equity into a weighted average cost of capital, or WACC, it's tempting to treat that rate as a fixed number. [ti1] It isn't one flat rate forever. [one] Three forces move a company's [one2] cost of capital as it grows. [a1] First, raising a large budget uses up cheap [a1a] retained earnings and forces a jump to costlier new stock. [a2] Second, entering a [a2a] riskier line of business calls for a different hurdle rate. [a3] Third, piling on debt lowers WACC only until [a3a] financial distress costs push it right back up. [far] In FAR, [f1] [f2] you record the bonds and shares a company issues. [b1] In [ti2] BAR, [b2] you decide what [b3] hurdle rate applies to each new dollar and what [b4] mix of debt and equity minimizes the cost. [title] In this video, we'll review [pref] preferred stock and flotation costs, map [mcc hurdle] the marginal cost of capital and its break point, adjust for project risk with [pureplay] the pure-play method, and compare [mm tradeoff] Modigliani-Miller, the trade-off theory, and the pecking order theory.

## Preferred stock and flotation costs (pref)

```screen
# Two costs that __@ti1 never get a tax shield__
cards h=200
- @p1 ![bond] __@p1+0.2* Debt (after tax)__ ;; Yield × (1 - tax rate) // Interest is deductible
- @p2 ![coins] __@p2+0.2* Preferred stock__ ;; Dividend ÷ net price // __@p2a=yellow* No tax shield__
- @p3 ![shareholders] __@p3+0.2* New common stock__ ;; Retained earnings cost // + __@p3a=yellow* flotation costs__
--- @flote
# Flotation costs make __@ti2 new shares cost more__ (WACC rises)
[left 44]
image bank 1:1 w=440
[right]
table Polar Inc. equity costs | Rate
- @r1 Retained earnings (internal) | ((@v1=black 9.00%))
- @r2 New common stock (after fees) | ((@v2 9.26%))
note @r3 Why the gap? ;; Investment banks charge underwriting // and legal __@r3a* flotation fees__, so Polar Inc. // nets less cash per share issued
```

Before moving along the capital schedule, check two component details that show up on the exam. [p1] Debt gets a tax break because interest is deductible, so you multiply its market yield by one minus the tax rate. [p2] Preferred stock is different: divide its annual dividend by the net issue price, and stop. Preferred dividends are not tax-deductible, so preferred stock gets [ti1] [p2a] no tax shield. [p3] Common equity has two layers: retained earnings and new common shares. They come from the same shareholders, yet [p3a] flotation costs separate them. [flote] Look at Polar Inc. [r1] Its shareholders require [v1] 9.00% on retained earnings, because Polar keeps that profit without paying a bank. [r2] Issuing new common shares costs [v2] 9.26%, [ti2] higher than retained earnings. [r3] Underwriting, legal, and filing [r3a] flotation fees reduce the net cash Polar receives per share, so Polar must earn a higher return on the smaller net proceeds to keep shareholders whole. That gap is what makes WACC step up as a capital budget grows.

## Marginal cost of capital and break points (mcc)

```screen
# Where does Polar Inc.'s WACC __@ti1 step up__?
[left 48]
stack max=3000000 Target mix: 40% debt, 60% equity
- @s1 gray 1200000 $1.2M ;; Debt (40%)
- @s2 green 1800000 $1.8M ;; __@s2a* Retained earnings__ (60%)
[right]
cap @bp Retained earnings break point
eq @e1 $1,800,000 ÷ 0.60 | @e2 = ((@e2a $3,000,000))
text @e3 Beyond __@e3a* $3,000,000__, equity // must come from __@e3b=yellow new shares__
--- @step
# Polar Inc.'s __@ti2 marginal cost of capital__ (MCC / WACC)
chart h=480 x=0..6 y=6.8..7.8:0.2 % xt="0 $0, 3 $3M, 5 $5M, 6 $6M"
- @l1 line dark 0,7.20 3,7.20 at=1.2,6.96 ;; 7.20% (retained earnings)
- @l2 line green 3,7.36 6,7.36 at=4.6,7.64 ;; 7.36% (new shares)
- @v1 vline 3 ;; Break point ($3M)
text @w1 Up to $3M: __@w1a 7.20%__ // Over $3M: __@w1b* 7.36%__
```

Here's how that step works. Polar Inc. keeps a target mix of 40% debt at 4.5% after tax and 60% common equity, and it expects $1,800,000 of retained earnings this year. [s1] [s2] Because every new dollar of capital is 40% debt and 60% equity, Polar's [s2a] $1,800,000 of retained earnings stretches further than $1,800,000 of projects. [bp] Divide retained earnings available by the equity weight in the target structure: [e1] $1,800,000 divided by 0.60 [e2] equals [e2a] $3,000,000. That's the break point where WACC [ti1] steps up: $1,200,000 of debt alongside $1,800,000 of retained earnings. [e3] Past [e3a] $3,000,000, retained earnings are gone, so the equity slice of every extra dollar comes from [e3b] new stock. [step] Plot that as a schedule, and you have [ti2] the marginal cost of capital, or {MCC|M C C}. [l1] [w1] From zero to [v1] $3,000,000, WACC holds at [w1a] 7.20%, 40% of 4.5% plus 60% of 9.00%. [l2] Above $3,000,000, WACC jumps to [w1b] 7.36%, using 9.26% for new shares. Notice another break point can appear the same way whenever a cheaper layer of bank debt runs out and new bonds cost more.

## Which hurdle rate applies to the last projects? (hurdle)

```screen
# Grizzly Industries raises __@ti1 $8,000,000__ (WACC jumps)
stack max=8000000 Grizzly Industries' capital budget: $8,000,000
- @a1 gray 5000000 $5,000,000 ;; 9.60% (up to break point)
- @a2 green 3000000 $3,000,000 ;; __@a2a* 10.20%__ (new shares)
text @a3 Break point: $3,000,000 retained earnings ÷ 60% equity = __@a3a* $5,000,000__
--- @judge
# Judge the last projects at the __@ti2* marginal rate__
[left 40]
image piggybank 1:1 w=450
[right]
list ticks
- (v@ok) __@ok2* 10.20%:__ the marginal cost // of the last $3,000,000 raised
- (x@no1) __@no1a=yellow 9.60%:__ retained earnings // already ran out at $5,000,000
- (x@no2) __@no2a=yellow 9.83%:__ average of all $8M // understates the true hurdle
note @pd Dividends trap ;; Retained earnings available = __@pd2* Net income - dividends__
```

Look how the exam tests that break point at Grizzly Industries. Grizzly targets 40% debt at 6% after tax and 60% common equity, with 12% on retained earnings and 13% on new shares. It expects $3,000,000 of retained earnings and plans to raise [ti1] $8,000,000 for capital projects. [a3] First, find the break point: $3,000,000 divided by 0.60 equals [a3a] $5,000,000. [a1] The first $5,000,000 costs 40% times 6% plus 60% times 12%, or 9.60%. [a2] The last $3,000,000 requires new shares at 13%, pushing WACC to [a2a] 10.20%. [judge] Now the question asks: what hurdle rate applies to the projects funded with that last $3,000,000? [ok] Use [ti2] [ok2] 10.20%, the marginal cost of the capital that actually funds them. [no1] [no1a] 9.60% is stale; retained earnings ran out at $5,000,000. [no2] And [no2a] 9.83%, the blended average of all $8,000,000, would let Grizzly approve marginal projects earning 10% while paying 10.20% to fund them. [pd] One quick dividend reminder: if a question gives you net income and a payout ratio, like Panda Industries retaining half of $3,000,000, subtract dividends first to get [pd2] retained earnings available.

## Pure-play risk adjustments (pureplay)

```screen
# One WACC fails when a project has __@ti1 different risk__
[left 40]
image factory 1:1 w=450
[right]
table Bear Co. vs. new line | Existing | Pure-play line
- @r1 Beta | 1.2 | ((@b2 1.6))
- @r2 Cost of equity (CAPM) | 11.40% | ((@e2 14.20%))
- @r3 After-tax debt (30%) | 4.50% | 4.50%
- (total) @r4 __@r4a=arrow Hurdle rate__ | ((@w1=black 9.33%)) | ((@w2 11.29%))
--- @dec
# A 10.5% project clears WACC, yet __@ti2=yellow* destroys value__
[left 64]
stack max=14 Company WACC (existing business)
- @s1 gray 9.33 9.33% ;; Bear Co. WACC
- (mark) @s2 10.5 10.5% project
stack max=14 Pure-play hurdle (riskier new line)
- @s3 green 11.29 11.29% ;; __@s3a* Pure-play hurdle__
text @s4 Using one rate everywhere accepts __@s4a=yellow risky losers__ and rejects __@s4b=yellow safe winners__
[right]
image npv-cash-ladder 1:1 w=420
```

Even below the break point, WACC only fits projects with the same risk as the existing business. [ti1] When a company enters a riskier line, use the pure-play method. Look at Bear Co.: it carries 30% debt at 4.5% after tax, a beta of 1.2, a 3% risk-free rate, and a 7% market risk premium. [r1] [r2] Under {CAPM|cap M}, Bear's equity costs 11.40%, [r3] [r4] [r4a] giving a company WACC of [w1] 9.33%. Now Bear eyes a riskier new line where pure-play competitors, companies operating only in that line with similar leverage, have a beta of [b2] 1.6. Plug 1.6 into CAPM: 3% plus 1.6 times 7% equals [e2] 14.20% equity cost. Blend 30% debt at 4.5% with 70% equity at 14.20%, and the project's hurdle rate is [w2] 11.29%. [dec] Suppose the project expects a [s2] 10.5% return. [s1] It beats Bear's 9.33% WACC, [s3] yet it falls below its own [s3a] 11.29% risk-adjusted hurdle, so it [ti2] destroys value. Bear should reject it. [s4] A firm that discounts everything at one company WACC steadily accepts [s4a] risky losers and rejects [s4b] safe winners.

## Modigliani-Miller and debt value (mm)

```screen
# Modigliani-Miller: __@ti1 taxes change everything__
buckets h=190
- @m1 ![scale] __@m1a* Without taxes__
  - @m2 Perfect markets, // no bankruptcy costs
  - @m3 Capital structure is // __@m3a* irrelevant__
  - @m4 Firm value depends only // on cash flows from assets
- @m5 ![coins] __@m5a* With corporate taxes__
  - @m6 Interest is deductible: // __@m6a* interest tax shield__
  - @m7 More debt lowers WACC // and raises firm value
  - @m8 In theory, optimal mix // is __@m8a=yellow 100% debt__
```

Now step back to the big question: why not finance everything with cheap debt? Capital structure theory starts with Modigliani and Miller, or M and M. [m1] First, in a world [m1a] without taxes, [m2] with perfect capital markets and zero bankruptcy costs, [m3] capital structure is completely [m3a] irrelevant. [m4] Slicing the pie into more debt and less equity doesn't change the size of the pie; only the assets' operating cash flows set firm value. [m5] Now add [ti1] [m5a] corporate taxes, and the answer flips. [m6] Because interest is tax-deductible while dividends are not, debt creates an [m6a] interest tax shield that keeps money from going to the government. [m7] Every dollar of debt lowers WACC and adds value to the firm. [m8] Follow that logic with no other friction, and the theoretical optimum would be [m8a] 100% debt. Obviously real companies don't run on 100% debt, which brings in the next two theories.

## Trade-off theory vs. pecking order theory (tradeoff)

```screen
# Trade-off theory: __@ti1 tax shield__ vs. __@ti2 distress costs__
chart h=480 x=0..100 y=70..145:15 $M xt="0 0% debt, 40 Optimal, 100 100% debt"
- @l1 line gray 0,100 100,130 at=66,138 ;; Tax shield only (M&M)
- @l2 line green 0,100 20,108 40,113 60,110 80,100 100,82 at=62,82 ;; With financial distress
- @v1 vline 40 ;; Optimal mix
note @n1 Optimal structure ;; Where __@n1a* marginal tax benefit__ equals __@n1b* marginal cost of distress__
--- @pecking
# Pecking order: __@ti3* information asymmetry__ sets the order
[left 64]
svg h=320
<trail y="160" stops="k1 200, k2 790, k3 1380" />
<g data-at="k1"><icon name="piggy-bank" x="200" y="70" size="52" class="green" /><text x="200" y="230" text-anchor="middle" class="sm" font-weight="500">1. Retained earnings<tspan x="200" dy="42">(no signal)</tspan></text></g>
<g data-at="k2"><icon name="landmark" x="790" y="70" size="52" /><text x="790" y="230" text-anchor="middle" class="sm">2. Debt<tspan x="790" dy="42">(weak signal)</tspan></text></g>
<g data-at="k3"><icon name="alert-circle" x="1380" y="70" size="52" /><text x="1380" y="230" text-anchor="middle" class="sm">3. New stock<tspan x="1380" dy="42">(last resort)</tspan></text></g>
[right]
image shares 1:1 w=420
--- @both
# Contrast the __@ti4 two views__ on the exam
table Feature | Trade-off theory | Pecking order theory
- @b1 Core driver | __@b1a* Tax shield__ vs. distress costs | __@b1b* Information asymmetry__
- @b2 Target mix? | __@b2a* Yes__, aims at an optimal ratio | __@b2b* No target__; order decides
- @b3 Highly profitable firms | Should borrow more for tax shields | Often borrow __@b3a* the least__
```

Why do real firms stop well short of all debt? [l1] Under M and M with taxes, firm value climbs forever as debt rises. [l2] The trade-off theory adds [ti2] financial distress costs: legal bankruptcy expenses, conflicts between lenders and owners, lost customers, and lost flexibility. At low debt, [ti1] the tax shield dominates and firm value climbs. Past [v1] the peak, distress costs overwhelm the tax break and firm value drops. [n1] Sloth Security hits its optimal structure right where the [n1a] marginal tax benefit of one more dollar of debt equals its [n1b] marginal cost of distress. [pecking] The pecking order theory explains financing from a totally different angle: [ti3] information asymmetry. Managers know more than outside investors, so when a firm announces a new stock issue, investors assume managers think shares are overpriced, and the stock drops. [k1] So companies spend retained earnings first, sending no signal. [k2] Next they borrow, sending a much weaker signal. [k3] They issue new common stock only as a last resort. Cub Entertainment needing $7,000,000 with $5,000,000 of retained earnings spends its $5,000,000 first and borrows the other $2,000,000. [both] Keep the [ti4] two theories distinct on exam day: [b1] trade-off balances [b1a] taxes against distress, while pecking order reacts to [b1b] information asymmetry. [b2] Trade-off aims at a [b2a] target mix; pecking order has [b2b] no target. [b3] That's why pecking order explains why the most profitable companies often borrow [b3a] the least: their own earnings pay the bills.

## The whole thing on one screen (recap)

```screen
# The cheapest mix of debt and equity
recap
- @r1 :coins: Preferred & flotation | Preferred gets __@r1a* no tax shield__; flotation raises new equity cost
- @r2 :trending-up: Break point | Retained earnings ÷ __@r2a* equity weight__ sets where WACC jumps
- @r3 :bar-chart-2: Marginal hurdle | Judge the last projects at the __@r3a* marginal WACC__, not the average
- @r4 :sliders-horizontal: Project risk | Use a __@r4a* pure-play beta__ for projects in riskier lines
- @r5 :scale: Trade-off theory | Optimal mix where __@r5a* marginal tax shield__ equals distress cost
- @r6 :list-ordered: Pecking order | __@r6a* Retained earnings__, then debt, then new stock last
```

Here's the whole thing. [r1] Preferred stock carries [r1a] no tax shield, and flotation fees make new common stock costlier than retained earnings. [r2] Divide retained earnings available by the [r2a] target equity weight to find the break point where WACC jumps. [r3] Evaluate projects beyond that break point at the [r3a] marginal cost of capital, not the blended average. [r4] When a project carries different risk than the firm, find its hurdle rate with a [r4a] pure-play beta. [r5] Under trade-off theory, optimal leverage sits where the [r5a] marginal tax shield equals marginal distress cost. [r6] And under pecking order theory, information asymmetry puts [r6a] retained earnings first, debt second, and new stock last.

## Where to go next (outro)

Knowing the cheapest mix of capital means looking past today's WACC to the next dollar raised, the risk of the project, and the real costs of pushing debt too far. [links] The full capital structure chapter is free on cpabear.com, with practice questions on break points, pure-play rates, and financing theories. [next] Next, we move into Unit 6 on risk, working capital, and the economy, starting with enterprise risk management and risk responses. [date] See you there.
