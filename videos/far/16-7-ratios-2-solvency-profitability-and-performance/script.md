---
number: 16.7
title: Ratios 2: solvency, profitability, and performance
subtitle: Where a high return on equity comes from
bear: calculator
links: Financial Ratio Analysis: the chapter and its practice questions
---

## Two companies, same income (hook)

```screen
# Which one would you rather own?
table Year 2 | Panda | Polar
- @a Net income | $200,000 | $200,000
- @b Total assets | $2,000,000 | $2,000,000
- @c Profit on a dollar of sales | 10 cents | 4 cents
- (hl@d) @d Return on equity | 20% | 40%
```

Here are two companies. [a] Panda and Polar both made $200,000 this year. [b] They both have $2,000,000 of assets. [c] On every dollar of sales, Panda keeps ten cents, and Polar keeps only four. So you'd pick Panda, right? [d] Now look at what the owners earn on their money. Panda's owners earn 20%. Polar's earn 40%. Twice as much, from the company with the smaller margin. [title] In this video, we'll find out where that extra return comes from, and what it costs.

## Follow one dollar of sales (margin)

```screen
# Polar keeps less of every dollar
stack @pa max=100 Panda
- @pc gray 50 50 cents ;; Cost of goods sold
- @po gray 40 40 cents ;; Other expenses
- @pn green 10 10 cents ;; Net income
stack @qa max=100 Polar
- @qc gray 80 80 cents ;; Cost of goods sold
- @qo gray 16 16 cents ;; Other
- @qn green 4 4
--- @two
# A margin tells you about one sale
table Out of net sales | Panda | Polar
- @g Gross profit margin ;; Net sales minus cost of goods sold | 50% | @g2 20%
- @n Net profit margin ;; Net income | 10% | @n2 4%
note @one What a margin can't tell you ;; How many sales there were.
```

Start with profitability. [pa] Take one dollar of Panda's sales. [pc] Fifty cents goes to cost of goods sold. [po] Forty cents goes to everything else, and that includes interest and taxes. [pn] Ten cents is left. [qa] Now Polar. [qc] Its goods cost eighty cents, because it sells at low prices. [qo] Other expenses take sixteen, [qn] and it keeps four. [two] That gives you two ratios, and both are out of net sales. [g] For gross profit margin, take net sales minus cost of goods sold. It's 50% for Panda, [g2] and 20% for Polar. [n] For net profit margin, take net income. That's 10%, [n2] and 4%. So far, Polar looks worse. [one] But a margin only tells you about one sale. It doesn't say how many sales there were.

## Same assets, more sales (turnover)

```screen
# Polar sells a lot more
table | Panda | Polar
- @s Net sales | $2,000,000 | $5,000,000
- @a Average total assets | 2,000,000 | 2,000,000
- @t Total asset turnover | 1.0 | @t2 2.5
- @m Net profit margin | 10% | 4%
- (total) @r Return on assets | @r1 10% | @r2 ==@same 10%==
--- @w
# Multiply, and the sales cancel
eq Margin: | @w1 net income ÷ ~~@x net sales~~
eq @w2 Turnover: | @w2 ~~@x+0.4 net sales~~ ÷ average total assets
eq @y Return on assets: | @y **net income ÷ average total assets**
text @z So neither company earns more on its assets.
```

And there were a lot more. [s] With the same assets, Panda sold $2,000,000 of goods, and Polar sold $5,000,000. [a] Divide sales by average total assets. Neither company's assets changed this year, so that's easy. [t] Panda's turnover is 1.0. [t2] Polar's is 2.5. So each dollar of assets brings in two and a half dollars of sales. Now put the two together. [m] Multiply the margin by the turnover, [r] and you get return on assets. [r1] For Panda, 10% times one is 10%. [r2] For Polar, 4% times 2.5 is [same] 10%, too. [w] Why does that work? [w1] Margin has net sales on the bottom, [w2] and turnover has net sales on top. [x] So they cancel, [y] and you're left with net income over average total assets. You can go there directly, too. Now think about what this means. [z] By this measure, Polar isn't better at using its assets, and it isn't worse. So the extra return for its owners has to come from somewhere else.

## Who paid for the assets? (solvency)

```screen
# Polar's owners put in half as much
stack @pa max=2000 Panda's assets: $2,000,000
- @pl gray 1000 $1,000,000 ;; Liabilities
- @pe green 1000 $1,000,000 ;; Equity
stack @qa max=2000 Polar's assets: $2,000,000
- @ql gray 1500 $1,500,000 ;; Liabilities
- @qe green 500 $500,000 ;; Equity
--- @three
# The multiplier is debt-to-equity plus one
table | Panda | Polar
- @d1 Debt-to-assets ;; Total liabilities ÷ total assets | 0.50 | @d1b 0.75
- @d2 Debt-to-equity ;; Total liabilities ÷ total equity | 1.0 | @d2b ==@low 3.0==
- @d3 Equity multiplier ;; Average assets ÷ average equity | 2.0 | @d4 ==@low 4.0==
text @plus Assets are liabilities plus equity, so add 1.
```

So look at who paid for those assets. [pa] For Panda, it's half and half. [pl] Creditors put in $1,000,000, [pe] and so did the owners. [qa] For Polar, [ql] creditors put in $1,500,000, [qe] and the owners only $500,000. There it is. Both companies earned $200,000, but Polar divides it by half as much equity. [three] Three ratios say this, in three ways. [d1] Debt-to-assets is total liabilities over total assets. [d1b] For Polar, it's 0.75, so creditors pay for three quarters of the company. [d2] Debt-to-equity is total liabilities over equity, [d2b] and that's three. [d3] And the equity multiplier is average assets over average equity. Two for Panda, [d4] four for Polar. [low] Now compare the last two rows. The multiplier is one more than debt-to-equity, as long as they use the same balances. [plus] Assets are the liabilities plus the equity, so you add one. Remember that. The exam likes to give you one of them, and ask for the other.

## The DuPont tree (dupont)

```screen
# Only one branch is different
tree
- @roe Return on equity ;; Panda 20%, Polar 40%
  - @roa Return on assets ;; 10% and 10%
    - @m Net profit margin ;; 10% and 4%
    - @t Asset turnover ;; 1.0 and 2.5
  - @e **Equity multiplier** ;; 2.0 and 4.0
text @ans Margin and turnover come to the same 10%. ==@lev The rest is leverage.==
```

Now we have all of the pieces, and we can put them in one picture. It's called DuPont analysis. [roe] At the top is return on equity, net income over average total equity. It splits into two branches. [roa] Return on assets is one, [e] and the equity multiplier is the other. Multiply them, and you're back at the top. [m] Return on assets splits again, into margin [t] and turnover. So there are three ways to raise return on equity. Keep more of each sale. Sell more with the same assets. Or use less of the owners' money. [ans] Now read it for our two companies. What they do with their assets comes to the same 10%. Times two, that's 20%. Times four, it's 40%. [lev] The whole difference is leverage. So if a company borrows to buy back its own stock, its return on equity can go up, and it isn't running any better than before.

## What it costs (risk)

```screen
# The same income, with less room
table | Panda | Polar
- @ni Net income | $200,000 | $200,000
- @tx Income taxes | 70,000 | 70,000
- @in Interest | 30,000 | 90,000
- (total) @eb EBIT | $300,000 | $360,000
- @ti EBIT ÷ interest | 10.0 times | ==@ti2 4.0 times==
--- @more
# How many years would it take to repay?
table | Panda | Polar
- @e1 EBIT | $300,000 | $360,000
- @e2 Depreciation, amortization | 100,000 | 40,000
- (total) @e3 EBITDA | $400,000 | $400,000
- @e4 Interest-bearing debt | $600,000 | $1,200,000
- @e5 Debt-to-EBITDA | 1.5 | 3.0
```

So why doesn't everybody borrow? Because interest has to be paid in bad years too. Times interest earned tells you how much room there is. [ni] It needs earnings before interest and taxes, or {EBIT|E B I T}, and most questions only give you net income. [tx] So add back the income taxes. [in] Add back the interest, too. [eb] Now you have {EBIT|E B I T}, $300,000 for Panda, and $360,000 for Polar. [ti] Divide by the interest. Panda could pay its interest ten times over. [ti2] Polar, only four. A bad year that Panda can live with could put Polar in trouble. [more] Lenders also use EBITDA. [e1] Start from {EBIT|E B I T}, [e2] and add back depreciation and amortization too. [e3] Here, both come to $400,000. Then compare it with the debt. [e4] But this time, only debt that charges interest, including the current portion. Leave out accounts payable. [e5] Panda owes one and a half years of EBITDA, and Polar owes three. A loan agreement may set the limit right there.

## What the market thinks (market)

```screen
# Three ratios for a stockholder
[left 40]
table Polar, per share
- @p Market price | $32.00
- @s Earnings (EPS) | $2.00
- @d Dividends | $0.80
[right]
table
- @r1 Price-to-earnings | $32.00 ÷ $2.00 | @r1n **16.0**
- @r2 Dividend payout | $0.80 ÷ $2.00 | @r2n **40%**
- @r3 Dividend yield | $0.80 ÷ $32.00 | @r3n **2.5%**
[full]
note @mix Payout or yield? ;; @yl Payout is out of what the company earned, and yield is out of the price.
```

The last group is for somebody who's thinking about buying the stock. [p] Polar's stock sells for $32.00. [s] It earned $2.00 a share, [d] and it paid 80 cents a share in dividends. [r1] The price-to-earnings ratio is price over EPS. [r1n] Investors pay 16 dollars for each dollar of earnings. A high number usually means that they expect growth. [r2] Dividend payout is dividends over EPS. [r2n] Polar pays out 40% of what it earns, and keeps the rest. [r3] And dividend yield is dividends over price, [r3n] 2.5%. [mix] People mix up those last two, because they both have dividends on top. [yl] Payout compares them with what the company earned. Yield compares them with what you'd pay for the stock.

## The whole thing on one screen (recap)

```screen
# Three levers, and what each one says
recap
- @r1 Net profit margin | @r1 Profit on a dollar of sales
- @r2 Total asset turnover | @r2 Sales on a dollar of assets
- @r3 Equity multiplier | @r3 1 + debt-to-equity
- @r4 Return on assets | @r4 The first two, multiplied
- @r5 Return on equity | @r5 All three, multiplied
- @r6 Times interest earned | @r6 EBIT ÷ interest
```

So, would you still pick Polar? Here's what to look at. [r1] Margin is the profit on a dollar of sales. [r2] Turnover is the sales on a dollar of assets. [r3] The multiplier is one plus debt-to-equity. [r4] The first two make return on assets. [r5] All three make return on equity. [r6] And when the return looks high, check times interest earned, to see what the company risked to get it.

## Your turn (question)

Now you try one from the book. Kodiak {Corp.|Corporation} gives you its margin and its turnover. For the third lever, it gives you something close to what you need, but not quite. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The multiplier is one more
[left 56]
table
- @w1 Net profit margin | 8%
- @w2 Total asset turnover | 1.5
- (total) @w3 Return on assets | 12%
- @w4 Liabilities for $1 of equity | $1.50
- @w5 Equity multiplier | 1 + 1.5 = ==@w6 2.5==
- (double) @ok Return on equity | 30%
[right]
answers
- @x1 12.0% ;; This is return on assets
- @x2 18.0% ;; Uses 1.5 as the multiplier
- @x3 20.0% ;; Leaves out turnover
- @ok 30.0%
```

[w1] The margin is 8%, [w2] and turnover is 1.5. [w3] Multiply them, and return on assets is 12%. Now the leverage. [w4] For every dollar of equity, Kodiak has $1.50 of liabilities. So that's debt-to-equity, not the multiplier. [w5] Add one. Assets are $2.50 for each dollar of equity, [w6] and the multiplier is 2.5. [ok] 12% times 2.5 is 30%. [x1] If you got 12%, you stopped at return on assets. [x2] 18% uses 1.5 as if it were the multiplier. That's the easiest mistake to make here. [x3] And 20% leaves out turnover.

## Where to go next (outro)

That's solvency, profitability, and performance. [links] The full chapter is free on cpabear.com, along with its practice questions. [next] In the next video, the last one in this series, a company sells more than it planned, and still misses its budget. We'll find out why. [date] See you there.
