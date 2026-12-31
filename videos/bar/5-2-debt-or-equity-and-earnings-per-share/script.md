---
number: 5.2
title: Debt or equity: which // plan earns more per share?
subtitle: The answer flips at one level of earnings
bear: coins
question: MCQ-BAR-00285
---

## Two years, two answers (hook)

```screen
# The better plan depends on the year
[left 42]
image bakery 1:1 w=440
[right]
svg h=580
<g data-at="good"><column x="30" y="62" width="180" height="351" class="green" /></g>
<g data-at="good2"><column x="218" y="89" width="180" height="324" class="gray" /></g>
<g data-at="slow"><column x="510" y="332" width="180" height="81" class="gray" /></g>
<g data-at="slow2"><column x="698" y="305" width="180" height="108" class="green" /></g>
<path d="M0 415H908" stroke="var(--text)" stroke-width="3" />
<g data-at="good" data-fx="fade"><text x="120" y="44" text-anchor="middle">$1.95</text><text x="120" y="464" text-anchor="middle" class="ax">Borrow</text></g>
<g data-at="good2" data-fx="fade"><text x="308" y="71" text-anchor="middle">$1.80</text><text x="308" y="464" text-anchor="middle" class="ax">Sell stock</text></g>
<g data-at="slow" data-fx="fade"><text x="600" y="314" text-anchor="middle">$0.45</text><text x="600" y="464" text-anchor="middle" class="ax">Borrow</text></g>
<g data-at="slow2" data-fx="fade"><text x="788" y="287" text-anchor="middle">$0.60</text><text x="788" y="464" text-anchor="middle" class="ax">Sell stock</text></g>
<text data-at="good" data-fx="fade" x="214" y="534" text-anchor="middle" font-weight="500">A good year</text>
<text data-at="slow" data-fx="fade" x="694" y="534" text-anchor="middle" font-weight="500">A slow year</text>
```

Bear Co. runs a bakery, and it needs $1,000,000 to open a second one. It can borrow the money, or it can sell more stock. So which one is better for the owners? [good] In a good year, borrowing earns them $1.95 a share, [good2] and selling stock earns them $1.80. So, borrow. [slow] But in a slow year, it's the other way around. Now borrowing leaves them with 45 cents a share, [slow2] and selling stock would've left them with 60. Same company, same bakery, and two different answers. [title] In this video, we'll find the exact place where the answer flips, and then we'll talk about what earnings per share doesn't tell you.

## What each plan changes (plans)

```screen
# One plan adds interest, and the other adds shares
[left 70]
table For $1,000,000 | Borrow at 8% | Sell stock at $20
- @i New interest, each year | @i1 $80,000 | @i2 $0
- @s New shares | @s1 0 | @s2 50,000
- @t Shares in all | @t1 200,000 | @t2 250,000
note @opp Each plan has a cost ;; @opp2 Interest shrinks the top, and new shares grow the bottom
[right]
image city-bond 1:1 w=360
```

In FAR, you worked out earnings per share after the shares were already sold. Here, you do it before, to decide whether to sell them. Bear has 200,000 shares today, and no debt. Look at what each plan changes. [i] If it borrows $1,000,000 at 8%, [i1] it pays $80,000 of interest every year. [i2] If it sells stock, there's no interest. [s] But there are more owners. [s1] Borrowing doesn't add any shares. [s2] Selling stock at $20 adds 50,000 of them. [t] So it's [t1] 200,000 shares, [t2] or 250,000. [opp] Either way, something works against you. Earnings per share is a fraction. [opp2] Interest makes the top smaller, and new shares make the bottom bigger. The question is which one hurts less.

## The good year (good)

```screen
# At $600,000, borrowing wins by 15 cents
table | Borrow | Sell stock
- @e Operating income (EBIT) | $600,000 | $600,000
- @i Interest | (80,000) | 0
- @t Income tax, 25% | (130,000) | (150,000)
- (total) @n Net income | $390,000 | $450,000
- @s Shares | 200,000 | 250,000
- (hl@h) @p Earnings per share | @p1 $1.95 | @p2 $1.80
```

Let's work the good year. [e] Bear expects $600,000 of operating income, once the second bakery is open. You'll see that as {EBIT|ee-bit}, earnings before interest and taxes. It's the same under both plans, because the ovens don't know who paid for them. [i] Take off the interest. [t] Take off the tax, at 25%. The borrowing plan pays less, because interest is deductible. [n] So net income is higher if Bear sells stock. That's where some people stop, and they pick the wrong plan. [s] But divide by the shares, [p] and borrowing gives [p1] $1.95, [p2] against $1.80. [h] The profit is smaller, and each owner's slice of it is bigger.

## Why borrowing won (why)

```screen
# A new owner costs more than the lender
[left 66]
stack max=9 A year's cost of each $20 raised by borrowing: $1.20
- @debt gray 6 6% ;; Interest at 8%, after tax
stack max=9 A year's cost of each $20 raised by selling stock: $1.80
- @eq green 9 9% ;; Earnings that go to the new share
note @when In a good year, the lender gets no more ;; @when2 The new shareholder does
[right]
image bond 1:1 w=380
```

Why did that happen? Think about $20 of the money. If Bear borrows it, it pays 8%, and after the tax savings, that's really 6%. [debt] So that $20 costs $1.20 a year. If Bear gets the $20 by selling a share, the new owner gets a full share of the earnings. [eq] In a good year, that's $1.80. That's 9% of what they paid. [when] And here's the part to remember. The lender costs $1.20 no matter how well Bear does. [when2] The new owner's share goes up and down with the business. So in a slow year, the new owner is the cheap one.

## Draw both plans (lines)

```screen
# The lines cross at $400,000
[left 70]
chart h=620 x=0..800 y=0..3:1 $ xt="0 $0, 200 200, 400 400, 600 600, 800 800"
- @stk line gray 0,0 800,2.4 at=560,1.1 ;; Sell stock
- @deb line dark 80,0 800,2.7 at=390,2.25 ;; Borrow
- @cross dot green 400,1.2
[right]
note @below Below $400,000 ;; Selling stock earns more per share
note @above Above $400,000 ;; Borrowing does
[full]
small Earnings per share, by operating income in thousands of dollars
```

So let's draw it. Along the bottom is Bear's operating income, and up the side is earnings per share. [stk] If Bear sells stock, the line starts at zero and climbs. [deb] If it borrows, the line starts over here, at $80,000, because the first $80,000 all goes to the lender. But then it climbs faster, because there are fewer shares to split things with. It starts behind, and it catches up. [cross] They meet at $400,000. That's called the indifference point. The owners get the same either way. [below] Below it, selling stock is better. [above] Above it, borrowing is. That's why our two years gave us two answers. $200,000 is on one side, and $600,000 is on the other.

## Find the crossing (solve)

```screen
# Set the two plans equal
recap
- @a1 Write both plans | @a1b (EBIT - 80) ÷ 200 = EBIT ÷ 250
- @a2 Shares are 4 to 5 | @a2b 5 × (EBIT - 80) = 4 × EBIT
- @a3 Multiply out | @a3b 5 EBIT - 400 = 4 EBIT
- @a4 Take 4 EBIT from each side | @a4b ==@a4b+0.6 EBIT = 400==
small @a1 In thousands
note @chk Check it ;; @chk2 At $400,000, both plans earn $1.20 a share
```

The exam won't give you the chart, so you'll need to find that point yourself. Set the two plans equal to each other. [a1] I'll drop the zeros and work in thousands. On one side, [a1b] {EBIT|ee-bit} less 80 of interest, over 200 shares. On the other side, {EBIT|ee-bit}, over 250. Where's the tax? You can leave it out. It takes 25% off both sides, so it cancels. [a2] Now, 200 to 250 is just 4 to 5. [a2b] So multiply across, and you've got small numbers. [a3] 5 times 80 [a3b] is 400. [a4] Take 4 {EBIT|ee-bit} away from both sides, [a4b] and you're there. 400, so $400,000. [chk] Then put it back in, to be sure. [chk2] Both plans give you $1.20 a share.

## What if Bear already owes money? (try)

```screen
# Now give Bear some old debt
[left 56]
table Bear Co. | Amount
- @f1 Old debt, at 8% | $500,000
- @f2 Interest on it | $40,000
- @f3 New money needed | $1,000,000
[right]
countdown Where do the lines cross now?
image banker 1:1 w=290
--- @done
# The old interest belongs on both sides
[left 70]
table | Borrow | Sell stock
- (hl@both) @old Interest on the old debt | $40,000 | $40,000
- @new Interest on the new debt | 80,000 | 0
- (total) @tot Interest in all | $120,000 | $40,000
eq @s1 5 × (EBIT - $120,000) = 4 × (EBIT - $40,000)
eq @s2 EBIT **= $440,000**
[right]
image loan 1:1 w=360
```

Now let's change one fact. [f1] Say that Bear already has a loan of $500,000, [f2] and it pays $40,000 of interest on it. [f3] Everything else is the same. Where do the lines cross now? [stop] Stop the video here, and work it out. [pause 8] [done] The key is the old interest. Which plan does it belong to? [old] Both of them. [both] Bear pays that $40,000 whether it borrows more or not. [new] Only the new $80,000 belongs to one plan. [tot] So it's $120,000 on one side, and $40,000 on the other. [s1] Then it's the same steps as before, [s2] and you get $440,000. That's exactly $40,000 more than before, because Bear has to earn the old interest first, before anything else starts.

## What earnings per share leaves out (rest)

```screen
# Earnings per share is not the whole decision
table | Borrow | Sell stock
- @r1 An owner of 20,000 shares has | @r1a 10% | @r1b 8%
- @r2 Slow year: EBIT ÷ interest | @r2a 2.5 times | @r2b No interest
- @r3 Debt-to-equity, if there's old debt | @r3a Goes up | @r3b Goes down
- @r4 Loan covenants | @r4a Tighter | @r4b Easier to meet
note @conv In between: a convertible bond ;; Lower interest now, and maybe more shares later
```

So if Bear expects $600,000, should it just borrow? Not so fast. Look at what else changes. [r1] Somebody who has 20,000 shares owns [r1a] 10% of Bear today. [r1b] If it sells stock, that drops to 8%. That's dilution. So far, that's another point for borrowing. [r2] But in the slow year, Bear earns $200,000, and [r2a] that covers its interest only two and a half times. [r2b] With stock, there's nothing to cover. [r3] And if Bear already had that old loan, borrowing more would push debt-to-equity up, [r3a] and [r3b] selling stock would pull it down. [r4] So if there's a loan covenant, [r4a] borrowing eats up the room that's left, [r4b] and stock gives some back. [conv] There's a plan in the middle, too. A convertible bond pays less interest, because the lender can turn it into stock one day. If they do, the new shares show up then.

## The steps (recap)

```screen
# Two plans, one equation
recap
- @k1 The borrowing plan | @k1b More interest, same shares
- @k2 The stock plan | @k2b Same interest, more shares
- @k3 The tax | @k3b Cancels out
- @k4 Old debt | @k4b Its interest is in both plans
- @k5 Above the crossing | @k5b Borrowing earns more per share
```

Let's put it together. [k1] The borrowing plan [k1b] has more interest and the same shares. [k2] The stock plan [k2b] has the same interest and more shares. [k3] The tax [k3b] cancels, as long as it's the same rate. [k4] If there's old debt, [k4b] its interest goes on both sides. [k5] And above the crossing, [k5b] borrowing earns more per share.

## One from the book (question)

Here's one from the book. Cub Entertainment has the same choice to make, with bigger numbers, and it already has some debt. You're looking for the crossing. Before you write anything down, decide which interest goes where. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Cub is indifferent at $1,260,000
[left 58]
table | Borrow | Stock
- @a Old interest | $60,000 | $60,000
- @b New interest | 240,000 | 0
- @d Shares | 400,000 | 500,000
text @e 5 × (EBIT - 300) = 4 × (EBIT - 60)
text @f EBIT = 1,260, or **$1,260,000**
[right]
answers
- @x1 $300,000 ;; Only the interest
- @x2 $1,200,000 ;; No old interest
- @ok $1,260,000
- @x3 $1,500,000 ;; Old interest on one side
```

[a] Cub already owes $750,000 at 8%, so that's $60,000 of interest, and it goes under both plans. [b] The new loan adds $240,000, under one plan. So it's $300,000 of interest against $60,000. [d] The shares are 400,000 and 500,000, and that's 4 to 5 again. [e] Multiply across, in thousands again, [f] and you get [ok] $1,260,000. [x1] $300,000 is just the total interest. At that point, the borrowing plan earns nothing at all. [x2] $1,200,000 forgets the old debt. [x3] And $1,500,000 counts the old interest in the borrowing plan, but not in the stock plan. Cub pays it either way.

## Where to go next (outro)

So when somebody asks which plan is better, ask them how much the company is going to earn. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation that puts the two plans up against a covenant. [next] In the next video, we'll find out why a small drop in sales can turn into a big drop in earnings, and break a promise to the bank. [date] See you there.
