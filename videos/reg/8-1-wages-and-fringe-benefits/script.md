---
number: 8.1
title: Wages and // fringe benefits
subtitle: Everything that ends up in box 1
bear: jumping-for-joy
---

## A number that looks wrong (hook)

```screen
[left 44]
image bike-to-work 4:3 ;; A bear in a kitchen shop apron, locking a bicycle outside a store with pots and pans in the window
[right]
# Did somebody make a mistake?
table
- @a Maya's salary | $80,000
- @b Box 1 of her Form W-2 | $83,080
- @c The difference | $3,080
```

Maya runs a kitchen store for Koala Inc. [a] In 2026, her salary is $80,000, and that's what she was paid. Then her Form W-2 comes in the mail, [b] and box 1 says $83,080. [c] Nobody ever gave her another $3,080. So did somebody make a mistake? [title] No. That's her benefits. In this video, we'll go through everything that Koala gave her, one thing at a time, and you'll build that number yourself.

## Start with yes (rule)

```screen
# Assume it is taxable, and look for a way out
flow
- @q1 Did she get it for her work? | @n1 No > Not pay
- @q2 Does a rule exclude it? | @n2 No > Taxable
- @q3 Does that rule have a limit? | @n3 No > Not taxable
- (end) @q4 Taxable ==above the limit==
```

Here's how the tax law sees a paycheck. [q1] Did you get it for your work? [n1] If you didn't, it isn't pay. But if you did, it's income, whether it comes as cash, or as something else. So assume that it's taxable, and then look for a way out. [q2] Is there a rule that excludes this benefit? [n2] If there isn't, all of it's taxable. [q3] If there is, does it have a limit? [n3] If it doesn't, you're done, and none of it's taxable. [q4] And if it does, whatever's above the limit is income. That's the whole method. The rest is knowing which benefit goes where.

## Paid in something else (bonus)

```screen
# Pay in property is taxed on the day she gets it
timeline 0..12 pad=170
- @get 1 December 2026 ;; Worth $2,000
- @sell 11 June 2027 ;; Sold for $2,600
- @grow span green 1..11 Grew by $600
table The return | What she reports | Amount
- @r1 2026 | Wages | $2,000
- @r2 2027 | Capital gain | $600
eq @box Box 1 so far: | @tot $80,000 + $2,000 | @sum **= $82,000**
```

Start with her bonus. [get] In December, Koala gives Maya some of its stock, and she can sell it whenever she likes. It's worth $2,000 that day. She didn't get any cash, but it's still pay. [r1] So $2,000 goes on her 2026 return, as wages. That's what it was worth on the day that she got it. [grow] After that, it's just her stock. [sell] In June, she sells it for $2,600, [r2] and the extra $600 is a capital gain, in 2027. It would work the same way if Koala had paid her in bitcoin. [box] So box 1 starts with her salary, [tot] and adds the stock. [sum] That's $82,000.

## All in, or all out (sort)

```screen
# Some benefits are all in, or all out
buckets
- @out Stays out
  - @o1 Health insurance: $12,000
  - @o2 Lunch, when she has to stay at the store
- @in Goes in
  - @i1 Koala pays her to ride a bike: ==@i1x $300==
  - @i2 Moving costs, if she had moved
  - @i3 Dues at a social club
eq @box Box 1 so far: | @tot $82,000 + $300 | @sum **= $82,300**
```

Now her benefits. [out] Some of them stay out completely. [o1] Koala pays $12,000 for her health insurance. There's a rule for that, with no limit, so none of it's income. [o2] The same goes for lunch, when Koala feeds her at the store because it needs her there. [in] Others go all the way in. [i1] Maya rides her bike to work, and Koala pays her back $300 a year. You'd think that the law would like that, and it used to. But that rule is gone, [i1x] so all $300 is income. [i2] Moving costs went the same way. If your employer pays them, it's income, unless you're in the Armed Forces, or in some intelligence jobs. [i3] And if Koala paid her dues at a club, that would be income, too. It's a personal expense. [box] [tot] Add the $300, [sum] and we're at $82,300.

## Over the limit (limit)

```screen
# Only what is above the limit is taxed
stack @care max=8000 Koala pays $8,000 for child care
- @ex gray 7500 $7,500 ;; Excluded
- @tx green 500 $500 ;; Taxable
table @l1
- @l1 Tuition, or student loan payments, for the year | $5,250
- @l2 Transit pass, or parking, for a month | $340
eq @box Box 1 so far: | @tot $82,300 + $500 | @sum **= $82,800**
```

Then there are the ones with a limit. [care] Koala pays $8,000 for her son's day care. [ex] The rule excludes $7,500, [tx] so the last $500 goes in box 1. That limit went up in 2026. It used to be $5,000, so don't let the old number catch you. Two more work the same way. [l1] Koala can pay up to $5,250 toward her tuition, or her student loans. [l2] And it can pay for a train pass, or for parking, up to a limit for each month. That one goes up with inflation, and starting in 2027, so does the $5,250. So a question should give you those two. The $7,500, you should know. [box] For Maya, it's just the $500 of child care, [tot] [sum] so box 1 is at $82,800.

## A discount (disc)

```screen
# A discount can go down to cost, but no lower
stack @mix max=1000 A mixer that sells for $1,000
- @paid gray 500 $500 ;; Maya pays
- @ok gray 400 $400 ;; Excluded
- @bad green 100 $100 ;; Taxable
eq @g $1,000 price | @g1 × 40% gross profit | @g2 **= $400**
list plain
- @s On a **service**, the limit is 20% of the price
- @e On a hotel room that would sit **empty**, there is no limit
eq @box Box 1 so far: | @tot $82,800 + $100 | @sum **= $82,900**
```

Here's a harder one. [mix] Maya buys a mixer at her own store. It sells for $1,000, [paid] and she pays only $500. How much of that discount is income? [g] The limit is Koala's gross profit on the things it sells, [g1] and that's 40%. [g2] So she can have $400 off, tax free. [ok] Why that number? Because the mixer cost Koala $600. If it sells to her for $600, it hasn't lost anything. [bad] But she paid $100 less than cost, and that's pay. [s] For services, it's simpler. The limit is 20% of the price. [e] And if it costs the company almost nothing, like a hotel room that nobody booked, there's no limit at all. [box] So Maya's box 1 goes up by the $100, [tot] [sum] to $82,900.

## Life insurance (life)

```screen
# The first $50,000 of life insurance is tax free
stack @cov max=150000 Maya's coverage: $150,000
- @f gray 50000 $50,000 ;; Excluded
- @t green 100000 $100,000 ;; Taxed at the IRS's rate
eq @u 100 | @r × $0.15 | @m × 12 months | @s **= $180**
note @trap Ignore what Koala really pays ;; The IRS has a table, and it goes by her age
eq @box Box 1: | @tot $82,900 + $180 | @sum **= $83,080**
```

And here's the one that the exam loves. [cov] Koala buys life insurance for the whole staff, and Maya's covered for $150,000. [f] The first $50,000 of coverage is free. [t] The other $100,000 isn't. But you don't put $100,000 in box 1. You put in what that coverage costs, [trap] and you don't ask Koala what it paid. You use a table from the IRS, which goes by age. Maya's 47, so for her, it's 15 cents a month, for each $1,000 of coverage. [u] $100,000 is 100 of those. [r] Times 15 cents, [m] times 12 months, [s] and that's $180. If she'd paid for some of it herself, after tax, you'd take that off. [box] [tot] Add it to box 1, [sum] and you've got $83,080. It goes in boxes 3 and 5, too, because it counts for Social Security and Medicare tax.

## Now Ed's (try)

```screen
# What does Koala add to Ed's box 1?
[left 60]
table tight
- @a Life insurance coverage | $250,000
- @b Monthly rate for each $1,000 | $0.23
- @c Ed pays toward it, after tax | $120
- @d Moving costs that Koala pays | $3,000
- @e Transit pass, each month | $300
[right]
countdown
--- @done
# Koala adds $3,432
table Ed's benefit | The working | Box 1
- @w1 Life insurance | @w1a 200 × $0.23 × 12 - $120 | @w1b $432
- @w2 Moving costs | No exclusion | 3,000
- @w3 Transit pass | Under $340 a month | 0
- (total) @w4 Added to his salary | | $3,432
```

Now you do one. Ed runs a different store. He's 52, so his rate is higher. [a] He has $250,000 of coverage, [b] at 23 cents a month. [c] He pays $120 of it himself, after tax. [d] Koala also pays his moving costs, [e] and buys him a train pass for $300 a month. What gets added to his box 1? [stop] Stop the video here, and work it out. [pause 8] [done] [w1] Take $50,000 off the coverage, and $200,000 is left. [w1a] That's 200, times 23 cents, times 12. It's $552, less the $120 that he paid, [w1b] so $432. [w2] The moving costs all go in. [w3] The train pass is under the limit of $340 a month, so it stays out. [w4] Together, that's $3,432.

## Maya's Form W-2 (form)

```screen
# So here is box 1
[left 56]
doc Form W-2, box 1 ;; Maya, 2026
- @a Salary | 80,000
- @b Stock | 2,000
- @c Bicycle | 300
- @d Child care over $7,500 | 500
- @e Mixer, below cost | 100
- @f Life insurance over $50,000 | 180
- (total) (hl@g+0.6) @g Wages | 83,080
[right]
cap @no What is not in there
list plain
- @n1 Her health insurance
- @n2 $7,500 of child care
- @n3 $400 off the mixer
```

So here's all of it, in one place. [a] Her salary. [b] The stock, at its value on the day that she got it. [c] The money for her bike. [d] The child care above the limit. [e] The part of the discount that went below cost. [f] And the life insurance. [g] That's $83,080, and nobody made a mistake. [no] Look at what isn't in there. [n1] [n2] [n3] That's almost $20,000 more that Koala gave Maya, and none of it's taxed.

## The whole method (recap)

```screen
# What goes in box 1?
recap
- @r1 Pay in property | @r1b Its value on the day she gets it
- @r2 A benefit with no exclusion | @r2b All of it
- @r3 A benefit with a limit | @r3b What is above the limit
- @r4 A discount on goods | @r4b What is below cost
- @r5 Life insurance over $50,000 | @r5b The IRS's rate, not the premium
```

Here it is on one screen. [r1] If she's paid in property, [r1b] use its value on the day that she gets it. [r2] If nothing excludes the benefit, [r2b] all of it goes in. [r3] If there's a limit, [r3b] only the part above it goes in. [r4] For a discount on goods, [r4b] that's the part below cost. [r5] And for life insurance over $50,000, [r5b] use the IRS's rate, and never the premium.

## Your turn (question)

Now you try one from the book. Lina is a sales director, and her bonus comes in bitcoin. She sells it the next year. Decide what counts as pay in 2026, and at what value. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The bitcoin counts on the day she gets it
[left 50]
table Lina's pay in 2026 | Amount
- @a Salary | $90,000
- @b Bitcoin, when received | 30,000
- @c Club dues | 4,000
- (total) @d Gross income | $124,000
text @g In 2027: a $3,000 capital gain
[right]
answers
- @ok $124,000
- @x1 $94,000 ;; Waits until she sells the bitcoin
- @x2 $120,000 ;; Leaves out the club dues
- @x3 $127,000 ;; Uses the price from the sale
```

[a] Her salary is easy, $90,000. [b] The bitcoin is property, and it was worth $30,000 on the day that she got it. So that's pay, even though she kept it. [c] And the club is personal, so when Panda pays her dues, that's $4,000 more. [d] The total is [ok] $124,000. [x1] $94,000 leaves out the bitcoin, as if it's not income until she sells. [x2] $120,000 leaves out the dues. [x3] And $127,000 counts the bitcoin at $33,000, but that's what it sold for later. [g] The other $3,000 is a capital gain, on her return for 2027.

## Where to go next (outro)

So start with yes, and make each benefit find its own way out. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you work out the W-2s of three people at a hotel. [next] In the next video, the mail brings more forms, for interest and dividends, and some of them don't mean what they say. [date] See you there.
