---
number: 6.2
title: What a point // of inflation costs
subtitle: It depends on which side of the loan you are on
bear: balloons
question: MCQ-BAR-00445
---

## Nobody sent a bill (hook)

```screen
# Inflation will be 4%, and not 3%
[left 44]
image newspaper 1:1 w=440
[right]
table Polar Inc. | One more point
- @a Bonds it owns, $1,000,000 | <Worth about $50,000 less
- @b Loan it owes, $2,500,000 | <Easier to pay back
```

Polar Inc.'s treasurer opens the paper, and it says that inflation is going to be 4% a year, and not 3%. Nobody sent Polar a bill. [a] But the bonds that it owns are worth about $50,000 less than they were yesterday. [b] And the loan that it owes just got a little easier to pay back. One point of inflation did both of those things. [title] In this video, we'll work out what a point of inflation costs, and who it's good for.

## A dollar that shrinks (dollar)

```screen
# At 4% inflation, $100 buys less every year
columns h=380 $
- @now Today | 100
- @y1 Year 1 | 96
- @y2 Year 2 | 92
- @y3 green Year 3 | 89
[left 50]
note @nom Nominal ;; The number on the bill: $100
[right]
note @real Real: what it buys ;; @div $100 ÷ 1.04 ÷ 1.04 ÷ 1.04 = $89
```

Put $100 in a drawer. [now] Today, it buys $100 of groceries. [y1] A year from now, prices are up 4%, and it buys what $96 buys today. [y2] Then 92, [y3] then 89. The bill still says $100. [nom] That's the nominal amount, the number that's printed on it. [real] The real amount is what it can buy. [div] To go from one to the other, divide by the price index. Today's index is 1, next year's is 1.04, and so on. So if a sleeping bag goes from $100 to $104 in that year, it didn't really get more expensive. Everything did.

## What the bond really earns (fisher)

```screen
# Inflation takes its share of the 6% first
[left 66]
stack max=6 With inflation at 3%
- @p1 gray 3 3% ;; Inflation
- @r1 green 3 3% ;; Real return
stack max=6 With inflation at 4%
- @p2 gray 4 4% ;; Inflation
- @r2 green 2 2% ;; Real return
text @ex Exactly: (1.06 ÷ 1.04) - 1 = **1.92%**
[right]
image npv-cash-ladder 1:1 w=380
```

Now do the same thing to a rate. Polar's bonds pay 6%. That's the nominal rate. [p1] If prices go up 3%, the first 3% that Polar earns just keeps it even. [r1] Only the other 3% makes it richer. That's its real return. [p2] At 4% inflation, [r2] there's only 2% left. So one more point of inflation takes one point from the person who owns the bond, because the payments don't change. Most of the time, you can just subtract. [ex] If a question wants the exact rate, divide 1.06 by 1.04, and you get 1.92%. This is called the Fisher equation, and we'll need it again when we get to the $50,000.

## The other side of the loan (owes)

```screen
# Which items are fixed in dollars?
buckets h=180
- @mon ![erm-climate-umbrella] Monetary ;; A fixed number of dollars
  - @m1 Cash and receivables
  - @m2 Bonds that it owns
  - @m3 Payables, and most debt
- @non ![swot-compass-board] Nonmonetary ;; Prices tend to go up with the rest
  - @n1 Inventory
  - @n2 Equipment and land
--- @net
# Polar owes more fixed dollars than it owns
[left 66]
stack max=2500000 Its loan, at a fixed 5%
- @lo gray 1000000 $1,000,000
- @ne green 1500000 $1,500,000 ;; Net monetary liabilities
stack max=2500000 Its bonds
- @bo gray 1000000 $1,000,000
note @ga $1,500,000 × 4% = $60,000 a year ;; A gain in purchasing power, and GAAP does not record it
[right]
image city-bond 1:1 w=380
```

So who wins? Whoever is on the other side. If you owe money at a fixed rate, you're going to pay it back with dollars that buy less. So look at Polar's whole balance sheet, and ask which items are fixed in dollars. [mon] Those are monetary items. [m1] Cash and receivables, [m2] the bonds that it owns, [m3] and on the other side, its payables and most of its debt. [non] The rest is nonmonetary. [n1] If prices go up, the price of its inventory tends to go up with them, [n2] and so does its land. Inflation doesn't eat those in the same way. [net] Now compare the two. [lo] Polar owes $2,500,000 on a loan, [bo] and it owns $1,000,000 of bonds. Say that's all it has in fixed dollars. [ne] So it owes $1,500,000 more than it's owed. [ga] At 4% inflation, it gains about $60,000 a year in purchasing power. One more point is worth another $15,000. A company that's owed more than it owes would lose. And you won't find any of this in the financial statements. GAAP uses nominal dollars.

## A bill three years away (budget)

```screen
# One point grows, because it compounds
[left 70]
table A $200,000 repair contract | At 3% a year | At 4% a year
- @t0 Today | $200,000 | $200,000
- @t1 Year 1 | 206,000 | 208,000
- @t2 Year 2 | 212,180 | 216,320
- (hl@d) @t3 Year 3 | 218,545 | 224,973
note @tr Three years at 4% is not 12% ;; Multiply by 1.04 three times
[right]
image contract 1:1 w=360
```

Inflation gets into the budget, too. Polar pays a company $200,000 a year for repairs, [t0] and the price goes up with inflation. [t1] What will it cost in three years? Multiply by 1.03, [t2] and do it again, [t3] and again. At 3%, it's about $218,500. At 4%, it's almost $225,000. [d] So if the budget has inflation too low, the cost runs over. [tr] And don't take a shortcut. Three years at 4% isn't 12%, because each year's increase goes on top of the last one.

## Why the bond falls (why)

```screen
# Nobody pays full price for the old rate
[left 66]
stack max=7 Polar's bonds pay 6%
- @old gray 6 6%
stack max=7 Now buyers want 7%
- @inf gray 4 4% ;; Expected inflation
- @rl green 3 3% ;; The same real return
note @so So the price has to come down ;; Until those payments earn a buyer 7%
[right]
image working-capital-pipes 1:1 w=380
```

Now, the $50,000. Why would a bond lose value overnight? [old] Polar's bonds pay 6%. When everybody expected 3% inflation, that was fair. It left a real return of 3%. But now they expect 4%, and they still want their 3%. [inf] So it's 4 for inflation, [rl] plus 3 on top of it. New bonds have to pay 7%. And Polar's bonds are still paying 6. [so] Nobody's going to give Polar full price for them. The payments can't change, so the price has to. When rates go up, bond prices go down.

## How far does it fall? (duration)

```screen
# Duration is the average wait for the money
svg h=570
<column x="60" y="410" width="140" height="20" class="gray" data-at="early+0.0" />
<text class="ax" data-at="early" data-fx="fade" x="130" y="388" text-anchor="middle">Year 1</text>
<column x="334" y="411" width="140" height="19" class="gray" data-at="early+0.1" />
<text class="ax" data-at="early" data-fx="fade" x="404" y="389" text-anchor="middle">Year 2</text>
<column x="608" y="412" width="140" height="18" class="gray" data-at="early+0.3" />
<text class="ax" data-at="early" data-fx="fade" x="678" y="390" text-anchor="middle">Year 3</text>
<column x="882" y="413" width="140" height="17" class="gray" data-at="early+0.4" />
<text class="ax" data-at="early" data-fx="fade" x="952" y="391" text-anchor="middle">Year 4</text>
<column x="1156" y="414" width="140" height="16" class="gray" data-at="early+0.6" />
<text class="ax" data-at="early" data-fx="fade" x="1226" y="392" text-anchor="middle">Year 5</text>
<column x="1430" y="161" width="140" height="269" class="dark" data-at="last" />
<text class="ax" data-at="last" data-fx="fade" x="1500" y="139" text-anchor="middle">Year 6</text>
<path d="M20 432H1630" stroke="var(--text)" stroke-width="4" />
<text data-at="early" data-fx="fade" x="678" y="320" text-anchor="middle" font-weight="500">Interest, each year</text>
<text data-at="last" data-fx="fade" x="1500" y="87" text-anchor="middle" font-weight="500">The principal</text>
<g data-at="bal" data-fx="fade"><path d="M1284 438L1328 514H1240Z" fill="var(--green)" /></g>
<text data-at="bal" data-fx="fade" x="1284" y="564" text-anchor="middle" font-weight="500">It balances here</text>
--- @calc
# Five years of waiting, five times the change
[left 62]
chart h=600 x=4..8 y=900000..1100000:50000 $ xt="4 4%, 5 5%, 6 6%, 7 7%, 8 8%" right=40
- @ln line dark 4,1100000 8,900000 at=7.02,1040000 ;; Bond price
- @d1 dot dark 6,1000000 at=6.1,1012000 ;; Yesterday
- @d2 dot green 7,950000 at=7.1,962000 ;; Today
[right]
table The drop |
- @e1 5 × 1% | 5%
- (total) @e2 On $1,000,000 | $50,000
note @short To lower the risk ;; Own shorter bonds, or hedge
```

How far down? That depends on how long you have to wait for your money. Here are the payments on Polar's bonds. [early] A little interest every year, [last] and then the principal at the end of Year 6. [bal] If you put all of that on a board, by what it's worth today, it would balance just past Year 5. Let's call it 5. That's duration. It's the average wait. And it tells you how much the price moves. [calc] For each point that rates go up, the price drops by about 5%. [ln] It's a seesaw. Rates up, price down. [d1] At 6%, the bonds were worth $1,000,000. [e1] Rates went up 1 point, times 5, so that's 5%, [e2] and that's $50,000. [d2] There it is. Strictly, the formula uses modified duration, which is a little shorter, but a question usually gives you one number to use. [short] If the treasurer doesn't like this risk, shorter bonds have a shorter wait, and smaller drops.

## You try a shorter bond (try)

```screen
# What if Polar owned a shorter bond?
[left 56]
table Another bond |
- @f1 Market value | $1,000,000
- @f2 Duration | 2 years
- @f3 Interest rates | Up 0.5%
[right]
countdown How much value does it lose?
image bond 1:1 w=290
--- @done
# Half a point is 0.005
[left 70]
table When rates rise by 0.5% | Duration 5 | Duration 2
- @w1 Duration × change in rate | @w1a 2.5% | @w1b 1%
- (total) @w2 Loss on $1,000,000 | @w2a $25,000 | @w2b $10,000
[right]
image eoq-order-cycle 1:1 w=360
```

Your turn. [f1] Say that Polar has $1,000,000 in a different bond, [f2] with a duration of 2 years. [f3] And this time, rates go up by just half a point. How much does it lose? [stop] Stop the video here, and work it out. [pause 8] [done] [w1] It's 2, times half a percent, [w1b] so that's 1%, [w2] or [w2b] $10,000. [w1a] The old bonds would've dropped two and a half percent, [w2a] and lost $25,000. The slip here is the half point. If you typed in 0.05, you got $100,000. It's 0.005.

## Who wins and who loses (recap)

```screen
# When inflation goes up a point
recap
- @r1 Cash and receivables | @r1b Buy about 1% less
- @r2 Fixed-rate debt | @r2b Easier for the borrower
- @r3 Future costs | @r3b Compound at the higher rate
- @r4 Bonds that you own | @r4b Fall by duration × 1%
```

So, what does a point of inflation cost? [r1] If you're holding cash, or somebody owes you money, [r1b] it buys about 1% less. [r2] If you owe money at a fixed rate, [r2b] you come out ahead. [r3] The bills in your budget [r3b] go up, and it compounds. [r4] And if you own bonds, and everybody expects that extra point, [r4b] multiply it by the duration. That's about how much the price drops.

## One from the book (question)

Here's one from the book. Kodiak Partners owns some bonds, and expected inflation goes up. The question never says what happens to interest rates. It gives you two facts, and you have to put them together. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# From inflation to rates, and from rates to price
[left 56]
table Kodiak's bonds | 
- @a Real rate | No change
- @b Expected inflation | Up 1%
- @c Nominal rate | Up 1%
- @d Price: 4.0 × 1% | Down 4%
- (total) @e 4% × $5,000,000 | ($200,000)
[right]
answers
- @ok ($200,000)
- @x1 ($50,000) ;; Forgets the duration
- @x2 $0 ;; Looks only at the real rate
- @x3 $200,000 ;; The wrong direction
```

Start with the rate. [a] The real rate doesn't change, [b] and expected inflation goes up a point. [c] So the nominal rate goes up a point. That's the Fisher equation. And it's the nominal rate that moves bond prices. [d] Multiply by the duration of 4, and the price drops 4%. [e] On $5,000,000, [ok] that's a loss of $200,000. [x1] If you got a $50,000 loss, you took 1% and stopped, without the duration. [x2] Zero is there for anybody who saw that the real rate didn't change, and thought that nothing did. [x3] And a gain of $200,000 has the seesaw going the wrong way.

## Where to go next (outro)

So the next time that you hear an inflation number, ask who's owed money, and who owes it. [links] The full chapter is free on cpabear.com, along with practice questions on inflation and interest rates. [next] In the next video, we'll be the ones who owe the money, at a rate that can go up, and we'll look at three ways to protect ourselves. [date] See you there.
