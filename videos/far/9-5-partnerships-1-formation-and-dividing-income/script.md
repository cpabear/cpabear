---
number: 9.5
title: Partnerships 1: // formation and dividing income
subtitle: Who put in what, and who gets what
bear: dancing
links: Partnership Accounting: the chapter, practice questions, and a simulation
---

## Who gets more? (hook)

```screen
# Den Partners earns $140,000
cards
- @g :hand-coins: Grizzly ;; Put in $200,000
- @p :hammer: Panda ;; Put in $100,000, // and works there full time
text @silent Their agreement says nothing about sharing the profit
big @q Who gets more?
eq @ans! Neither one. **$70,000 each**
```

Grizzly and Panda own a business together. It's called Den Partners, and this year, it earned $140,000. [g] Grizzly put in most of the money. [p] Panda put in less, but works there full time. [silent] And nobody ever wrote down how to share the profit. [q] So who gets more of it? [ans] Neither one. When a partnership agreement is silent, the partners share equally, no matter who put in more, or who worked harder. [title] That's why partners write things down. In this video, you'll see how a partnership starts, and how to divide its income, layer by layer.

## One account for each owner (capital)

```screen
# A partnership keeps score for each owner
buckets
- @corp A corporation
  - @corp+0.8 Common stock
  - @corp+1.4 APIC
  - @corp+2 Retained earnings
- @part A partnership
  - @gc Grizzly, capital
  - @pc Panda, capital
note @tax No income tax expense ;; The partners report the income on their own tax returns.
```

A corporation doesn't track what each stockholder owns. [corp] It has common stock, APIC, and retained earnings, for all of them together. [part] A partnership is different. It has one capital account for each partner, [gc] and everything that belongs to Grizzly goes in Grizzly's account. [pc] The same for Panda. What they put in and what they earn makes it go up. What they take out makes it go down. [tax] There's one more difference. A partnership doesn't pay federal income tax. The income passes through to the partners, and they report it on their own returns. So on a partnership's income statement, you won't see any income tax expense.

## Putting a building in (formation)

```screen
# Panda puts in a building with a mortgage
stack max=220 The building, at its fair value of $220,000
- @debt gray 120 $120,000 ;; Mortgage that the partnership takes over
- @net green 100 $100,000 ;; Panda's capital
journal Panda's contribution
- @fv Dr Building | 220,000
- @debt Cr Mortgage payable | 120,000
- @net Cr Panda, capital | 100,000
--- @unequal
# They can agree to split it differently
stack @unequal max=300 What they put in: $300,000
- @unequal gray 200 $200,000 ;; Grizzly
- @unequal gray 100 $100,000 ;; Panda
stack @equal max=300 If they agree to equal shares: $150,000 each
- @equal gray 150 $150,000 ;; Grizzly
- @equal gray 100 $100,000 ;; Panda
- @bonus green 50 $50,000 ;; Panda's bonus
note @skill Panda's experience is not an asset they can record ;; So the total stays at $300,000, and only the split changes.
```

So how do they start? Grizzly's part is easy. It's $200,000 of cash. Panda puts in a building. [fv] Record it at today's fair value, $220,000, because that's what Panda is really giving up. What Panda paid for it years ago doesn't matter. [debt] The building still has a mortgage of $120,000, and the partnership takes that over. [net] So Panda's capital is only the difference, $100,000. [unequal] That's $300,000 in all, and $200,000 of it is Grizzly's. But maybe Panda brings years of experience, and they agree to own equal shares. [equal] Then each of them starts with $150,000. [bonus] The extra $50,000 is a bonus to Panda, and it comes out of Grizzly's capital. [skill] Under the bonus method, the partnership doesn't record Panda's experience as an asset. The total is still $300,000. For the rest of this video, though, say that they keep what they put in.

## Read the agreement first (agreement)

```screen
# Now they write it down
[left 50]
doc Partnership agreement ;; Den Partners
- @sal Salary, Grizzly | $20,000
- @sal+1 Salary, Panda | $60,000
- @int Interest on capital | 10%
- @rest The rest | 60:40
[right]
cap @if If it says nothing about...
list plain
- @prof Profits ;; Share them **equally**
- @loss Losses ;; Use the **profit ratio**
```

Next, Grizzly and Panda write an agreement, and it's a common one. It has three layers. [sal] First, each partner gets a salary allowance: $20,000 for Grizzly, and $60,000 for Panda, who does most of the work. [int] Second, each one gets interest on capital. That's 10% of what they had in the partnership at the beginning of the year. [rest] And whatever's left is split {60:40|sixty-forty}. [if] The exam likes to leave something out of the agreement. [prof] If it says nothing about profits, share them equally. [loss] If it covers profits, but says nothing about losses, share the losses the same way as the profits.

## Three layers (layers)

```screen
# Divide the $140,000 in layers
stack max=82 Grizzly
- @s gray 20 $20,000 ;; Salary
- @i gray 20 $20,000 ;; Interest
- @r green 18 $18,000 ;; The rest
stack max=82 Panda
- @s gray 60 $60,000 ;; Salary
- @i gray 10 $10,000 ;; Interest
- @r green 12 $12,000 ;; The rest
--- @sched
# The same layers, as a schedule
table Layer | Grizzly | Panda | Total
- @sched Salary | $20,000 | $60,000 | $80,000
- @sched Interest, 10% of capital | 20,000 | 10,000 | 30,000
- @left The rest, 60:40 | @left 18,000 | @left 12,000 | @left 30,000
- @tot (total) Share of income | $58,000 | $82,000 | $140,000
```

Let's divide the $140,000. [s] The first layer is salary. $20,000 for Grizzly, and $60,000 for Panda. [i] The second layer is interest. 10% of Grizzly's $200,000 is $20,000, and 10% of Panda's $100,000 is $10,000. [r] The last layer is whatever's left. Grizzly gets 60% of it, and Panda gets 40%. [sched] On the exam, set it up as a schedule. Salaries take $80,000, and interest takes $30,000. That's $110,000 so far. [left] So there's $30,000 left out of the $140,000, and it splits into $18,000 and $12,000. [tot] Grizzly gets $58,000, and Panda gets $82,000. Add them up, and you should be back at net income. If you aren't, you've missed a layer.

## When there is not enough (short)

```screen
# What if they earn only $90,000?
table Layer | Grizzly | Panda | Total
- @full Salary | $20,000 | $60,000 | $80,000
- @full Interest | 20,000 | 10,000 | 30,000
- @neg (hl@neg) The rest, 60:40 | @neg2 (12,000) | @neg2 (8,000) | (20,000)
- @tot (total) Share of income | $28,000 | $62,000 | $90,000
note @trap The allowances do not stop when the income runs out ;; The shortfall is one more layer, in the same ratio.
```

Now the exam's favorite version. Say that Den Partners earns only $90,000. The salaries and the interest add up to $110,000, so there isn't enough. What do you do? [full] You give them out anyway, in full. [neg] Then the last layer is negative. It's $90,000, minus $110,000, so it's negative $20,000. [neg2] Split that {60:40|sixty-forty}, like any other remainder. Grizzly loses $12,000, and Panda loses $8,000. [tot] They end up with $28,000 and $62,000, and that's $90,000. [trap] It feels wrong to hand out more than the partnership earned. But don't cut the allowances down to fit. The last layer fixes it.

## Not an expense (expense)

```screen
# Which interest is an expense?
buckets
- @cap Interest on a partner's capital ;; Not an expense
  - @cap+2 A step in dividing net income
  - @sal The same goes for salary allowances
- @loan Interest on a partner's loan ;; An expense
  - @loan2 The loan is a liability
  - @loan3 It lowers net income first
```

We called it salary, and we called it interest, but we never put either one in expenses. [cap] That's because they aren't expenses. They're only steps in dividing up net income. [sal] So if a question gives you revenue and expenses, don't subtract the salary allowances. [loan] A loan is different. Say that Panda lends the partnership some money, apart from any capital. [loan2] Now Panda is a lender, and the loan is a liability. [loan3] The interest on it is a real expense, and it lowers net income before you divide anything.

## Two twists (twists)

```screen
# Twist 1: interest on average capital
timeline 0..12
- @a span gray 0..6 $200,000
- @b span dark 6..12 $240,000
- @a 0 January 1
- @b 6 July 1 ;; Adds $40,000
- @b 12 December 31
eq @w $200,000 × 6/12 + $240,000 × 6/12 | @w2 **= $220,000**
eq @x $220,000 × 10% | @x2 **= $22,000**
--- @bon
# Twist 2: a bonus measured after the bonus
stack max=120 Net income of $120,000
- @rest gray 100 $100,000 ;; Net income after the bonus
- @b20 green 20 $20,000 ;; Bonus
eq @f $120,000 × 0.20 ÷ 1.20 | @f2 **= $20,000**
note @wrong Not $24,000 ;; That is 20% of net income before the bonus.
```

An agreement can add a twist or two. Here's the first. The interest might be on average capital, instead of the beginning balance. [a] Say that Grizzly has $200,000 in the partnership until July 1, [b] and then puts in another $40,000. [w] That's $200,000 for half of the year, and $240,000 for the other half. [w2] Weight each one by its months, and the average is $220,000. [x] At 10%, [x2] Grizzly's interest is $22,000. [bon] The second twist is a bonus for the partner who runs things. Say it's 20% of net income after the bonus, and net income is $120,000. [wrong] You can't just take 20% of $120,000. That's $24,000, and it's measured before the bonus. [f] Instead, multiply by 0.20, and divide by 1.20. [f2] That's $20,000. [rest] And you can check it. After the bonus, there's $100,000 left, [b20] and 20% of that is $20,000.

## Taking money out (drawings)

```screen
# Two entries close out the year
[left 56]
journal Divide the income
- @j1 Dr Income summary | 140,000
- @j2 Cr Grizzly, capital | 58,000
- @j2 Cr Panda, capital | 82,000
[right]
journal Drawings
- @j3 Dr Panda, capital | 40,000
- @j4 Cr Panda, drawing | 40,000
--- @beg
# Panda's capital at the end of the year
[left 56]
tacct Panda, capital
- @beg right Beginning | 100,000
- @inc right Income | 82,000
- @out left Drawings | 40,000
- @fin right (total) Ending | 142,000
[right]
list plain
- @d1 Drawings are not an expense
- @d2 They do not change how income is divided
```

Now go back to the good year, and close the books. [j1] Debit income summary for the $140,000, [j2] and credit each partner's capital for a share of it. Partners also take money out during the year. Those are called drawings, and each one is debited to a drawing account. Say that Panda took out $40,000. [j3] At the end of the year, debit Panda's capital, [j4] and credit the drawing account. [beg] So Panda started with $100,000, [inc] earned $82,000, [out] and took out $40,000. [fin] That leaves $142,000. [d1] Remember that a drawing isn't an expense, [d2] and it doesn't change how you divide the income.

## From start to finish (recap)

```screen
# Partnership income, start to finish
recap
- @r1 What a partner puts in | @r1b Fair value, less any debt with it
- @r2 No agreement on profits | @r2b Equal shares
- @r3 Salary and interest allowances | @r3b In full, and never an expense
- @r4 The rest | @r4b In the agreed ratio, even if negative
- @r5 Drawings | @r5b Out of capital, not out of income
```

Here's the whole thing. [r1] When a partner puts something in, [r1b] record its fair value, less any debt that comes with it. [r2] If the agreement says nothing about profits, [r2b] share them equally. [r3] If there are allowances for salary and interest, [r3b] give them out in full, and never call them an expense. [r4] Then split the rest [r4b] in the agreed ratio, even if it's negative. [r5] And drawings [r5b] come out of capital. They have nothing to do with dividing the income.

## Your turn (question)

Now you try one from the book. Bear and Polar have an agreement a lot like the one you just saw. Set up a schedule, take it one layer at a time, and watch out for a number that you don't need. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Polar's share: $19,600
[left 56]
table Layer | Bear | Polar
- @s Salary | $30,000 | $20,000
- @i Interest | 10,000 | 6,000
- @r The rest, 60:40 | (9,600) | (6,400)
- @ok (total) Share | $30,400 | $19,600
eq @m $50,000 - $66,000 = ($16,000)
[right]
answers
- @ok $19,600
- @w1 $20,000 ;; 40% of all the income
- @w2 $25,000 ;; An equal split
- @w3 $26,000 ;; Leaves out the shortfall
```

Start at the top. [s] Salaries are $30,000 for Bear, and $20,000 for Polar. [i] Interest is 10% of their beginning capital, so that's $10,000 and $6,000. Together, the allowances come to $66,000. [m] But the partnership earned only $50,000, so there's a shortfall of $16,000. [r] Polar's share of that is 40%, or $6,400. [ok] $20,000, plus $6,000, minus $6,400, is $19,600. And the withdrawals? You don't need them. They come out of capital, not out of income. Now the wrong answers. [w1] $20,000 is just 40% of the income, with no allowances at all. [w2] $25,000 is an equal split, and that's only for an agreement that says nothing. [w3] And $26,000 is Polar's salary and interest. It stops one layer too soon.

## Where to go next (outro)

That's how partners divide their income. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, a new partner joins, another one leaves, and then the whole partnership shuts down. [date] See you there.
