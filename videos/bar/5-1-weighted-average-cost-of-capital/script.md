---
number: 5.1
title: What capital costs: // the weighted average
subtitle: The bank is not the only one waiting to be paid
bear: pie
question: MCQ-BAR-00272
---

## Borrow at 8%, earn 8.5% (hook)

```screen
# Borrow at 8%, earn 8.5%: good idea?
[left 50]
image capital-mix-scale 1:1 w=440
[right]
table Grizzly's new greenhouse | Rate
- @earn What it should earn | 8.5%
- @bank What lenders want | 8.0%
- (total) @q Left over | @q2! 0.5%?
```

Grizzly Inc. grows vegetables, and it wants to build a new greenhouse. [earn] The greenhouse should earn 8.5% a year, after taxes. [bank] If Grizzly sells bonds to pay for it, lenders want 8%. So that's an easy yes, isn't it? Earn 8.5, pay 8, [q] and [q2] keep the difference. But it's a no. Grizzly would be worse off with that greenhouse than without it. [title] In this video, we'll find out what Grizzly's money really costs, and you'll see who else has to be paid.

## Whose money is it? (stack)

```screen
# Three groups paid for the company
stack max=10 Grizzly Inc., at market value: $10,000,000
- @d gray 4 $4,000,000 ;; Bonds
- @p gray 2 $2,000,000 ;; Preferred stock
- @c gray 4 $4,000,000 ;; Common stock
[left 50]
note @ask Each group wants a return ;; @safe The later it gets paid, the more it wants
[right]
note @wacc The average is the target ;; @beat A new project has to beat it
image npv-cash-ladder 1:1 w=310
```

In FAR, you found the interest on one bond. Here, the question is bigger. What does all of a company's money cost? Let's see where Grizzly got its money. [d] $4 million of it came from people who own its bonds. [p] $2 million came from preferred stockholders. [c] And $4 million belongs to the common stockholders. [ask] They all want something for it, and they don't all want the same thing. [safe] A bondholder gets paid first, so that's the safest seat. The common stockholders get whatever's left, so they want the most. [wacc] The average of the three, weighted by size, is called the weighted average cost of capital, or {WACC|whack}. [beat] If a project can't beat it, somebody doesn't get what they came for. So let's price them, one group at a time.

## Bonds: the tax helps (debt)

```screen
# Bonds cost 6%, because interest is deductible
[left 68]
table Grizzly's bonds | Rate
- (quiet) @old Printed on them years ago | 10%
- (hl@yield) @now What lenders want today | 8%
stack @cut max=8 What lenders want: 8%
- @net green 6 6% ;; Cost to Grizzly
- @tax (hatch) 2 2% ;; Saved in tax, at 25%
[right]
image city-bond 1:1 w=380
--- @pref
# Preferred stock gets no help from tax
[left 70]
table | Pays | Cost to Grizzly
- @pb Bonds | 8% | @pb2 6%
- (hl@same) @pp Preferred stock | 8% | @pp2 8%
eq @pe $8 dividend ÷ $100 received | @pe2 **= 8%**
[right]
image working-capital-pipes 1:1 w=360
```

Bonds first. Grizzly's bonds say 10% on them. [old] They were sold years ago, when rates were higher. Don't use that. The question is what it would cost Grizzly to borrow now, [now] and lenders today want 8%. [yield] That's the yield. [cut] Then comes a discount. Interest is deductible. Grizzly's tax rate is 25%, so for every $8 of interest, it saves $2 of tax. [tax] The government picks up that part. [net] What's left is 6%, and that's the cost of debt. [pref] Now look at the preferred stock. [pb] The bonds pay 8%, [pb2] and they cost 6. [pp] Preferred stock pays 8%, too. Each share pays a dividend of $8 a year, [pe] and Grizzly got $100 for it. [pe2] So what does it cost? [pp2] The full 8. [same] A dividend isn't an expense, so it saves no tax. On the exam, only the debt gets the tax adjustment.

## Common stock: nobody sends a bill (capm)

```screen
# Common stock costs 12%
[left 48]
table What the market tells you | Rate
- @rf Risk-free rate | 3%
- @rm Expected market return | 9%
- (total) @prem Market risk premium | @prem2 6%
- @beta Grizzly's beta | 1.5
[right]
stack @build max=12 Grizzly's cost of equity: 12%
- @b1 gray 3 3% ;; Risk-free
- @b2 green 9 9% ;; 1.5 × 6%
[full]
note @trap Not 1.5 × 9% ;; The market's 9% already has the 3% in it
```

Common stock is harder, because nobody promised those owners a number. There's no contract to look at. So you have to estimate it, and the exam gives you two ways. The first one is the capital asset pricing model, or {CAPM|cap-em}. Start with what you could earn with no risk at all. [rf] Here, that's 3%. [rm] The whole stock market is expected to earn 9. [prem] So people get [prem2] 6% extra for taking the risk of owning stocks. That's the market risk premium. [beta] But Grizzly isn't the whole market. Its beta is 1.5, so it moves about one and a half times as much as the market does. [build] So its owners want [b1] the safe 3%, [b2] plus one and a half times the 6% premium. 3 plus 9 is 12%. [trap] And here's the trap. If you multiply beta by the 9%, you get an answer that's much too high. So read carefully. Did the question give you the market return, or the premium? If it's the return, subtract the risk-free rate first.

## The other way: dividends (gordon)

```screen
# Dividends can get you to the same 12%
[left 68]
table Grizzly's common stock | Amount
- @d0 Dividend just paid | $4.00
- @g Growth, every year | 5%
- @d1 Next year's dividend | @d1b ==@d1b+0.6 $4.20==
- @p0 Price of a share today | $60
eq @y $4.20 ÷ $60 = 7% | @y2 + 5% growth | @y3 **= 12%**
[right]
image cash 1:1 w=380
--- @new
# New shares cost a little more
[left 66]
stack max=60 What a buyer pays for a new share: $60
- @kept gray 56 $56 ;; Grizzly keeps
- @fee (hatch) 4 $4 ;; Costs of selling it
eq @n1 $4.20 ÷ $56 = 7.5% | @n2 + 5% growth | @n3 **= 12.5%**
[right]
image shares 1:1 w=380
```

The other way uses dividends. You'll know it's this one when the question gives you a dividend and a growth rate, and no beta. [d0] Grizzly just paid a dividend of $4 a share. [g] It grows 5% a year. But a buyer today doesn't get the $4. That one's gone. [d1] The first one that they'll get is next year's, [d1b] and that's $4.20. [p0] A share sells for $60. [y] So the dividend gives them 7%, [y2] and the growth gives them 5. [y3] That's 12% again. [new] One more thing. If Grizzly sells new shares, it has to pay somebody to sell them. [fee] Say that's $4 a share, [kept] so it keeps only $56. [n1] Divide by that instead, and the dividend part is 7.5%. [n2] Add the growth, [n3] and new stock costs 12.5%. But that's only for new shares. For profits that Grizzly keeps, divide by the price.

## Blend them (blend)

```screen
# The average comes to 8.8%
svg h=600
<g data-at="b1" data-fx="fade"><rect x="100" y="290" width="397" height="180" fill="var(--track)" /><rect x="100" y="290" width="397" height="5" fill="var(--quiet)" /></g>
<g data-at="b2" data-fx="fade"><rect x="500" y="230" width="197" height="240" fill="var(--track)" /><rect x="500" y="230" width="197" height="5" fill="var(--quiet)" /></g>
<g data-at="b3" data-fx="fade"><rect x="700" y="110" width="400" height="360" fill="var(--track)" /><rect x="700" y="110" width="400" height="5" fill="var(--quiet)" /></g>
<path d="M86 472H1114" stroke="var(--text)" stroke-width="3" />
<path data-at="avg" data-fx="draw" d="M100 206H1100" stroke="var(--green)" stroke-width="6" pathLength="1000" stroke-dasharray="1000" />
<g data-at="b1" data-fx="fade"><text x="298" y="384" text-anchor="middle">6%</text><text x="298" y="526" text-anchor="middle">Bonds</text><text x="298" y="572" text-anchor="middle" class="ax">40% of the money</text></g>
<g data-at="b2" data-fx="fade"><text x="598" y="384" text-anchor="middle">8%</text><text x="598" y="526" text-anchor="middle">Preferred</text><text x="598" y="572" text-anchor="middle" class="ax">20%</text></g>
<g data-at="b3" data-fx="fade"><text x="900" y="384" text-anchor="middle">12%</text><text x="900" y="526" text-anchor="middle">Common</text><text x="900" y="572" text-anchor="middle" class="ax">40%</text></g>
<g data-at="avg+0.8" data-fx="fade"><text x="1150" y="202" font-weight="500">8.8%</text><text x="1150" y="248" class="ax">The weighted average</text></g>
--- @tab
# 8.5% is not enough
table Grizzly's capital | Weight | Cost | Weight × cost
- @t1 Bonds | 40% | 6% | 2.4%
- @t2 Preferred stock | 20% | 8% | 1.6%
- @t3 Common stock | 40% | 12% | 4.8%
- (total) @t4 Weighted average cost of capital | 100% | | 8.8%
[left 50]
note @no The greenhouse earns 8.5% ;; @noo Grizzly should not build it
[right]
note @risk Only for projects like its own ;; More risk needs a higher rate
```

Now we can blend them. The width of each block is how much of the money came from that group, and the height is what it costs. [b1] Bonds are 40% of the money, at 6%. [b2] Preferred stock is 20%, at 8. [b3] And common stock is the other 40%, at 12. [avg] Level all of that out, and you get 8.8%. [tab] Here's the same thing in numbers. Multiply each weight by its cost. [t1] The bonds add 2.4%, [t2] the preferred adds 1.6, [t3] and the common stock adds 4.8. [t4] So {WACC|whack} is 8.8%. [no] And now you know why the greenhouse is a no. It earns 8.5%. [noo] That's enough for the lenders, and not enough for everybody. [risk] One caution, though. This rate is for projects that are about as risky as the rest of Grizzly. If it wanted to open an amusement park, 8.8% would be too low.

## Which weights? (book)

```screen
# Book values would have said yes
stack max=100 At market value, the average is 8.8%
- @m gray 40 40% ;; Bonds
- @m gray 20 20% ;; Preferred
- @m gray 40 40% ;; Common
stack max=100 At book value, the average is 8.3%
- @k gray 45 45% ;; Bonds
- @k gray 25 25% ;; Preferred
- @k2 green 30 30% ;; Common
note @use Use market values ;; @unl Unless the question tells you to use book values
```

There's one more place to slip. [m] We used market values. What if somebody takes the weights from the balance sheet instead? [k] There, the common stock is [k2] a smaller share, because the books remember what the owners put in years ago, and not what their stock is worth now. So the most expensive money counts for less, and the average drops to 8.3%. At 8.3%, the greenhouse looks fine. Grizzly would build it, and it would lose value. [use] So use market values, because that's the money that people have at stake today. [unl] The one exception is when a question tells you to use book values.

## You blend one (try)

```screen
# Find Koala's weighted average
[left 56]
table tight Koala Inc. | Bonds | Common stock
- @f1 Share | 50% | 50%
- @f2 Yield | 8% |
- @f6 Tax rate | 25% |
- @f3 Risk-free rate | | 4%
- @f4 Market risk premium | | 5%
- @f5 Beta | | 1.2
[right]
countdown
image share-price 1:1 w=290
--- @done
# Koala needs 8%
table | Cost | Weight | Weight × cost
- @a1 Bonds: 8% × 75% | 6% | 50% | 3%
- @a2 Common stock: 4% + 1.2 × 5% | 10% | 50% | 5%
- (total) @a3 Weighted average | | 100% | 8%
```

Your turn. [f1] Koala Inc. is half bonds and half common stock. [f2] Its bonds yield 8%, [f6] and its tax rate is 25%. [f3] The risk-free rate is 4%, [f4] the market risk premium is 5%, [f5] and Koala's beta is 1.2. What's its weighted average cost of capital? [stop] Stop the video here, and work it out. [pause 8] [done] [a1] The bonds cost 6%, after tax. [a2] For the stock, did you notice that this time, you got the premium? There's nothing to subtract. 1.2 times 5 is 6, plus 4 is 10%. [a3] Half of 6 and half of 10 is 8%.

## The five steps (recap)

```screen
# Price each group, then blend
recap
- @r1 Bonds | @r1b Yield today × (1 - tax rate)
- @r2 Preferred stock | @r2b Dividend ÷ net price, no tax
- @r3 Common stock, with a beta | @r3b Risk-free + beta × premium
- @r4 Common stock, with a dividend | @r4b Next dividend ÷ price + growth
- @r5 Weights | @r5b Market values
```

Here's the whole thing. [r1] For bonds, [r1b] take the yield today, and take off the tax. [r2] For preferred stock, [r2b] take the dividend over the price, with no tax. [r3] For common stock, if you're given a beta, [r3b] it's the risk-free rate, plus beta times the premium. [r4] If you're given a dividend and a growth rate, [r4b] it's next year's dividend over the price, plus the growth. [r5] Then weight them [r5b] by market value.

## One from the book (question)

Now try one from the book. It's about Polar's common stock, and it asks for one of the pieces that we just priced. It gives you more numbers than you need, so decide first which ones belong. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Subtract first, then multiply
[left 52]
table Polar's common stock | Rate
- @a Expected market return | 9%
- @b Risk-free rate | (4%)
- (total) @c Market risk premium | 5%
- @d 1.4 × 5% | 7%
- @e Risk-free rate | 4%
- (total) @f Cost of equity | 11%
[right]
answers
- @x1 8.25% ;; Takes tax off a dividend
- @x2 9.00% ;; The market's return
- @ok 11.00%
- @x3 16.60% ;; Beta × the full 9%
```

There's a beta, so it's {CAPM|cap-em}. [a] The question gives you the market return, 9%, [b] so take off the risk-free 4%. [c] The premium is 5%. [d] Multiply by the beta, 1.4, and you get 7%. [e] Add back the 4%, [f] and [ok] it's 11%. The bond yield and the tax rate were there to distract you. They belong to the cost of debt. [x1] 8.25% takes 25% off the answer, but dividends aren't deductible. [x2] 9% is the market's return. Polar's stock is riskier than the market, so it has to be more than that. [x3] And 16.6% multiplies beta by the whole 9%, so it counts the risk-free rate too many times.

## Where to go next (outro)

So the next time somebody says, "We can borrow at 8," ask who else is waiting to be paid. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, Bear Co. needs a million dollars, and it has to choose between borrowing it and selling stock. We'll see which one earns more per share, and when the answer flips. [date] See you there.
