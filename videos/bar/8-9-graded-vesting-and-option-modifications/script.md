---
number: 8.9
title: Vesting in steps, // and options priced again
subtitle: What happens to stock awards when things don't go to plan
bear: coins
voice: Brendon
spoken: shine
links: Stock Compensation: the chapter, its practice questions, and its simulations
---

## When the stock falls (hook)

```screen
# Stock pay __@h0 doesn't always go to plan__
[left 38]
image award-clock 1:1 w=440
[right]
list plain
- @x1 It may vest __@x1b in steps__
- @x2 The company may __@x2b change the terms__
- @x3 And it all __@x3b changes the taxes__
--- @gr
# Take what Grizzly Inc. __@h1 gives its people__
cards h=250
- @a1 ![graded-vesting-stairs] 2,000 stock units ;; They vest __@a1b in steps, over 3 years__
- @a2 ![option-shares] 7,000 options ;; To buy shares at $30, // __@a2b after 3 years__
--- @fa
# Then the stock falls __@h2 from $30 to $10__
[left 38]
image share-drop 1:1 w=460
[right]
list plain
- @b1 Who would pay $30 // __@b1b for a $10 share__?
- @b2 So Grizzly Inc. __@b2b* changes the options__
- @b3 And that has __@b3b a cost__
```

When a company pays people with stock, [h0] it doesn't always go to plan. [x1] The stock may vest [x1b] in steps. [x2] Or the company may [x2b] change the terms halfway. [x3] And all of it [x3b] changes the taxes. [gr] Take Grizzly, and what it [h1] gives its people. [a1] They get 2,000 stock units, which vest [a1b] in steps, over three years. [a2] They also get 7,000 options, to buy shares at $30 each, and those vest [a2b] after three years. [fa] And then, a year later, the stock falls [h2] from $30 to $10. [b1] Who would pay $30 [b1b] for a $10 share? Nobody. [b2] So Grizzly [b2b] changes the options, [b3] and that has [b3b] a cost of its own. [title] In this video, we'll record [graded] the units that vest in steps, [floor] and find the catch in the easy way to do it. Then we'll [reprice] price the options again, [other] and look at other kinds of changes. [taxes] We'll see what it all does to taxes. [profits] Last, we'll look at a company that has no stock to give.

## Three steps (graded)

```screen
# The units vest in __@h1 three steps__
text @a0 Restricted stock units, or __@a0b RSUs__, are each worth one share
[left 62]
table Grizzly Inc.'s stock units, at $30 | Units | Cost
- @a1 Vest after Year 1 | ((@a1b=black 1,200)) | ((@a1c=black $36,000))
- @a2 Vest after Year 2 | ((@a2b=black 400)) | ((@a2c=black 12,000))
- @a3 Vest after Year 3 | ((@a3b=black 400)) | ((@a3c=black 12,000))
- (total) @a4 Total | 2,000 | ((@a4b $60,000))
[right]
image graded-vesting-stairs 1:1 w=400
--- @ea
# Treat each step as __@h2* an award of its own__
table Cost of each step | Year 1 | Year 2 | Year 3
- @b1 Step 1: one year | @b1b $36,000 | |
- @b2 Step 2: two years | @b2b 6,000 | @b2b 6,000 |
- @b3 Step 3: three years | @b3b 4,000 | @b3b 4,000 | @b3b 4,000
- (total) @b4 Expense | @b4b ((@b4b+0.3 $46,000)) | @b5 ((@b5+0.3=black $10,000)) | @b6 ((@b6+0.3=black $4,000))
```

Let's start with the stock units. [a0] The full name is restricted stock units, or [a0b] {RSUs|R S U's}. Each one is worth a share, and a share was $30 on the grant date. [h1] They vest in three steps. [a1] [a1b] 1,200 of them vest after Year 1, and they cost [a1c] $36,000. [a2] Then [a2b] 400 more after Year 2, [a2c] for $12,000, [a3] and [a3b] the last 400 after Year 3, [a3c] for another $12,000. [a4] That's [a4b] $60,000 in all. Vesting in steps like this is called graded vesting. [ea] One way to record it is to [h2] treat each step as an award of its own. [b1] The first step takes one year to earn, [b1b] so all of its $36,000 goes in Year 1. [b2] The second takes two years, [b2b] so it's $6,000 a year. [b3] The third takes three, [b3b] so it's $4,000 a year. [b4] Now add up each year. [b4b] It's $46,000 in Year 1, [b5] $10,000 in Year 2, [b6] and $4,000 in Year 3. So most of the cost comes early.

## The straight line has a floor (floor)

```screen
# The easy way is __@h1 a straight line__
[left 38]
image ladder 1:1 w=400
[right]
eq @a1 $60,000 | @a2 ÷ 3 years | @a3 = ((@a3+0.3=black $20,000 a year))
list plain
- @a4 Allowed only when // __@a4b staying is the only condition__
- @a5 With a target, __@a5b=yellow* go step by step__
--- @ca
# But $36,000 __@h2=yellow has already vested__
columns h=440 $
- @c1 Straight line // after Year 1 | 20000
- @c2 green Vested // after Year 1 | 36000
text @c3 The cost so far __@c3b* can't be less than what has vested__
--- @so
# So record __@h3 the bigger one__, every year
table Cost so far | Straight line | Vested | Year's expense
- @d1 Year 1 | @d1a $20,000 | @d1b __@d1b+0.3* $36,000__ | @d1c ((@d1c+0.3 $36,000))
- @d2 Year 2 | @d2a 40,000 | @d2b __@d2b+0.3* 48,000__ | @d2c ((@d2c+0.3=black 12,000))
- @d3 Year 3 | 60,000 | @d3b 60,000 | @d3c ((@d3c+0.3=black 12,000))
```

There's also an easier way, [h1] a straight line. [a1] You take the whole $60,000, [a2] and divide it by three years. [a3] That's $20,000 a year. [a4] A company may choose that [a4b] only when staying is the only condition. [a5] If there's a target for sales or for the share price, it has to [a5b] go step by step. But even when it's allowed, there's a catch. [ca] [c1] After Year 1, a straight line has recorded $20,000. [c2] But [h2] $36,000 worth of units has already vested. Those people have finished the work, and they own the shares. [c3] So the rule is that the cost so far [c3b] can't be less than what has vested. [so] Each year, compare the two, and record [h3] the bigger one. [d1] After Year 1, [d1a] the straight line is at $20,000, but [d1b] $36,000 has vested, [d1c] so that's the expense. [d2] After Year 2, [d2b] $48,000 has vested, and the straight line is only [d2a] at $40,000. So you go up to $48,000, [d2c] which takes $12,000 more. [d3] After Year 3, [d3b] they meet at $60,000, [d3c] and the last year gets $12,000.

## The options are priced again (reprice)

```screen
# The options are __@h1 underwater__
[left 38]
image underwater-options 1:1 w=440
[right]
big @a1 The price to buy is __@a1b higher than the stock__
list plain
- @a2 So they give nobody __@a2b a reason to stay__
- @a3 Grizzly Inc. cuts the price __@a3b from $30 to $10__
- @a4 That is called __@a4b* a repricing__
--- @me
# How much did the change __@h2 give them__?
[left 62]
table One option, in Year 2 | Fair value
- @b1 Right after the change | ((@b1b=black $3))
- @b2 Right before the change | ((@b2b=black (1)))
- (total) @b3 Extra value | ((@b3b=black $2))
eq @b4 $2 × 7,000 options | @b5 = ((@b5+0.3 $14,000))
[right]
image calculator-tape 1:1 w=360
--- @no
# Forget __@h3=yellow the $9 from the grant date__
buckets h=200
- @c1 ![calendar] $9 on the grant date
  - @c2 It gave the old cost: // __@c2b 7,000 × $9 = $63,000__
- @c3 ![underwater-options] $1 just before the change
  - @c4 It is what people __@c4b* gave up__
--- @sp
# Now spread __@h4 what is left__
[left 64]
table Two years are left | Amount
- @d1 Old cost, not recorded yet: 2/3 of $63,000 | ((@d1b=black $42,000))
- @d2 Extra cost | ((@d2b=black 14,000))
- (total) @d3 To record | ((@d3b=black $56,000))
eq @d4 $56,000 ÷ 2 years | @d5 = ((@d5+0.3 $28,000 a year))
[right]
image award-clock 1:1 w=360
--- @ch
# The old cost stays, __@h5* and the extra goes on top__
columns h=400 $ stacked
- (legend) gray Old cost
- (legend) green Extra cost
- @e1 Year 1 | 21000
- @e2 Year 2 | 21000 | 7000
- @e3 Year 3 | 21000 | 7000
eq @e4 $63,000 + $14,000 | @e5 = ((@e5+0.3 $77,000))
```

Now for the options. After one year, they're [h1] underwater. [a1] That means the price to buy is [a1b] higher than the stock. [a2] They don't give anybody [a2b] a reason to stay. [a3] So Grizzly cuts the price [a3b] from $30 to $10. [a4] That's called [a4b] a repricing. Is it free? No. The options just got better, so the company gave something away. [me] [h2] How much? You compare two fair values. [b1] Right after the change, one option is worth [b1b] $3. [b2] Right before it, it was worth [b2b] $1. [b3] So each one gained [b3b] $2, [b4] and for 7,000 options, [b5] that's $14,000 of extra cost. [no] You'll also see the value from the grant date. [c1] Here, it was $9. [h3] Don't compare with that one. [c2] It gave you the old cost, [c2b] $63,000, and its job is done. [c3] By the time of the change, an option was worth only $1, [c4] and that's all that people [c4b] gave up. [sp] Now spread [h4] what's left. [d1] One of the three years is done, so [d1b] $42,000 of the old cost hasn't been recorded yet. [d2] Add the [d2b] $14,000, [d3] and there's [d3b] $56,000 to go. [d4] There are two years left, [d5] so it's $28,000 a year. [ch] [e1] Here's Year 1, at $21,000. [e2] Years 2 [e3] and 3 get the same, [h5] with $7,000 of extra cost on top. [e4] Add the old cost and the extra, [e5] and the options cost $77,000 in all.

## When the change is different (other)

```screen
# What if the options __@h1 had already vested__?
[left 38]
image award-clock 1:1 w=400
[right]
big @a1 There is no work left // __@a1b to spread the cost over__
text @a2 The whole $14,000 is expense __@a2b* at once__
text @a3 It pays for __@a3b work that is done__
--- @dn
# What if the change __@h2=yellow makes them worth less__?
[left 38]
image share-drop 1:1 w=420
[right]
big @b1 The extra cost is __@b1b* zero__, not below zero
list plain
- @b2 The old $63,000 __@b2b stays__
- @b3 That is so if people __@b3b were going to earn them__
--- @cn
# What if the company __@h3 cancels them__?
[left 38]
image eraser 1:1 w=420
[right]
big @c1 And gives __@c1b nothing in return__
text @c2 The $42,000 that is left is expense __@c2b* at once__
--- @sm
# And if __@h4 nothing really changes__?
[left 38]
image contract 1:1 w=420
[right]
list plain
- @d1 The same __@d1b fair value__
- @d2 The same __@d2b conditions to vest__
- @d3 Still equity, or __@d3b still a liability__
text @d4 Then there is __@d4b* nothing to record__
```

Other changes work a little differently. [h1] What if the options had already vested? [a1] Then there's no work left [a1b] to spread the cost over. [a2] So the whole $14,000 is expense [a2b] at once, [a3] because it pays for [a3b] work that's already done. [dn] What if the change [h2] makes the options worth less? [b1] Then the extra cost is [b1b] zero. You don't take anything off. [b2] The old $63,000 [b2b] stays, [b3] as long as people [b3b] were going to earn their options before the change. [cn] And what if the company just [h3] cancels them, [c1] and gives people [c1b] nothing in return? You might think that the rest of the cost goes away. It's the other way around. [c2] The $42,000 that's left is expense [c2b] at once. [sm] And some changes [h4] don't really change anything. Say that Grizzly only rewrites a few words in the plan. [d1] If the fair value is the same, [d1b] [d2] the conditions to vest [d2b] are the same, [d3] and the award is still equity, or [d3b] still a liability, [d4] then there's [d4b] nothing to record.

## What the tax return says (taxes)

```screen
# The books and the tax return __@h1 use different prices__
buckets h=210
- @a1 ![calendar] The books
  - @a2 The price __@a2b on the grant date__
  - @a3 1,200 units × $30 = __@a3b $36,000__
- @a4 ![tax-return] The tax return
  - @a5 The price __@a5b on the day people // get the shares__
  - @a6 The deduction __@a6b comes later__
--- @dt
# So the books record __@h2 a tax saving to come__
eq @b1 $36,000 | @b2 × 25% tax rate | @b3 = ((@b3+0.3 $9,000))
journal As the cost is recorded
- @b4 Dr __@b4b* Deferred tax asset__ | 9,000
- @b5 Cr __@b5b Income tax expense__ | 9,000
--- @lo
# If the stock is at $10, __@h3 the saving is smaller__
[left 62]
table The first 1,200 units | Amount
- @c1 Real saving: 1,200 × $10 × 25% | ((@c1b=black $3,000))
- @c2 Saving in the books | ((@c2b=black (9,000)))
- (total) @c3 __@c3c* Tax deficiency__ | ((@c3b (6,000)))
[right]
image share-drop 1:1 w=380
--- @hi
# If the stock is at $45, __@h4 the saving is bigger__
[left 62]
table The first 1,200 units | Amount
- @d1 Real saving: 1,200 × $45 × 25% | ((@d1b=black $13,500))
- @d2 Saving in the books | ((@d2b=black (9,000)))
- (total) @d3 __@d3c* Excess tax benefit__ | ((@d3b $4,500))
[right]
image share-price 1:1 w=380
--- @wh
# Both go to __@h5* income tax expense__
buckets h=200
- @e1 ![share-drop] A deficiency
  - @e2 Tax expense __@e2b goes up__
- @e3 ![share-price] An excess benefit
  - @e4 Tax expense __@e4b goes down__
text @e5 __@e5b=yellow* Never__ to paid-in capital
--- @is
# Some options usually __@h6 save the company no tax__
[left 38]
image option-shares 1:1 w=460
[right]
big @f1 Incentive stock options, __@f1b or ISOs__
list plain
- @f2 Usually __@f2b* no deduction__ for the company
- @f3 So __@f3b* no deferred tax asset__
```

Now, what about taxes? Let's go back to the stock units, and take just the first step. [h1] The books and the tax return use different prices. [a1] The books use [a2] the price [a2b] on the grant date, [a3] so the cost is [a3b] $36,000. [a4] The tax return uses [a5] the price [a5b] on the day people get their shares, [a6] so that deduction [a6b] comes later. [dt] In the meantime, the books record [h2] the saving that they expect. [b1] The cost is $36,000, [b2] and the tax rate is 25%. [b3] That's a saving of $9,000. [b4] Debit [b4b] a deferred tax asset, [b5] and credit [b5b] income tax expense. [lo] Then the shares are handed over, and the stock is at $10. [c1] The real saving is only [c1b] $3,000. [c2] The books expected [c2b] $9,000, [h3] so $6,000 of it [c3] [c3b] never comes. That's called [c3c] a tax deficiency. [hi] If the stock had gone up to $45 instead, [d1] the real saving would be [d1b] $13,500. [d2] Take off [d2b] the $9,000, [d3] and there's [h4] [d3b] $4,500 extra. That's [d3c] an excess tax benefit. [wh] So where do they go? [h5] Both of them go to income tax expense. [e1] A deficiency [e2] makes it [e2b] go up, [e3] and an excess benefit [e4] makes it [e4b] go down. [e5] They [e5b] never go to paid-in capital. [is] One kind of option is different. [f1] Incentive stock options, [f1b] or {ISOs|I S O's}, are kinder to the employee. [h6] But [f2] the company usually gets [f2b] no deduction for them, [f3] so there's [f3b] no deferred tax asset, either.

## A share of the growth (profits)

```screen
# A partnership has __@h1 no stock to give__
[left 38]
image partners 1:1 w=480
[right]
big @a1 So it can give __@a1b* a profits interest__
list plain
- @a2 A share of __@a2b the growth from today on__
- @a3 Nothing of what the company __@a3b is already worth__
--- @ma
# Say that Mia gets __@h2 2% of the growth__
stack max=15 The company is sold for $15 million
- @b1 gray 10 $10 million ;; Worth on the day // she got her share
- @b2 green 5 $5 million ;; __@b2b The growth__
eq @b3 $5 million | @b4 × 2% | @b5 = ((@b5+0.3 $100,000))
--- @wr
# Is it a stock award, __@h3 or just a bonus__?
stairs
- @c1 Does it depend on what // a unit is worth? | @c2 No > __@c2b A bonus__
- @c3 Do people get // real units? | @c4 No > A stock award: // __@c4b a liability__
- (end) @c5 A stock award: usually __@c5b* equity__
text @c6 Stock awards follow __@c6b ASC 718__, and bonuses don't
--- @sa
# When does __@h4 the cost go in__?
[left 38]
image handover 1:1 w=460
[right]
big @d1 Say that Mia is paid // __@d1b only if the company is sold__
list plain
- @d2 A sale is __@d2b a performance condition__
- @d3 It is not probable __@d3b* until it happens__
- @d4 So there is __@d4b no cost before the sale__
- @d5 Then, __@d5b* all of it at once__, // at the __@d6 grant-date value__
```

Last, some companies have [h1] no stock to give, because they're partnerships or LLCs. [a1] So they give [a1b] a profits interest. [a2] That's a share of [a2b] the growth from today on, [a3] and nothing of what the company [a3b] is already worth. [ma] Say that Mia gets [h2] 2% of the growth. [b1] On that day, the company is worth $10 million. [b2] Later, it's sold for $15 million, so [b2b] the growth is $5 million. [b3] [b4] Her 2% of that [b5] is $100,000. [wr] Is that a stock award, [h3] or just a bonus? [c1] First, ask if it depends on what a unit of the company is worth. [c2] If it doesn't, it's [c2b] just a bonus. 2% of this year's profit would be one of those. [c3] If it does, it's a stock award, so ask whether people get real units. [c4] If all they get is cash, it's [c4b] a liability, and you measure it again every period. [c5] And if they get real units, it's usually [c5b] equity. [c6] Only stock awards follow [c6b] ASC 718, the stock compensation rules. [sa] So when does [h4] the cost go in? [d1] Say that Mia gets paid [d1b] only if the company is sold. [d2] A sale is [d2b] a performance condition, [d3] and it's not probable [d3b] until it really happens. [d4] So there's [d4b] no cost before that day. [d5] Then all of it goes in [d5b] at once. For a real unit, that's its value [d6] on the grant date, and not what Mia was paid.

## When the plan changes (recap)

```screen
# When the plan changes, __@h1 measure the change__
recap
- @r1 :footprints: Vests in steps | @r1b Each step alone, or a straight line __@r1c* with a floor__
- @r2 :tag: Priced again | @r2b Value after, __@r2c* minus value just before__
- @r3 :check-check: Vested, or canceled | @r3b Expense __@r3c* at once__
- @r4 :receipt: Tax differences | @r4b To __@r4c* income tax expense__
- @r5 :trending-up: Share of the growth | @r5b __@r5c* A stock award__, if it follows a unit's value
```

So here's what to do when things don't go to plan. [r1] If the stock vests in steps, [r1b] take each step alone, or use a straight line, [r1c] with a floor. [r2] If the options are priced again, [h1] measure the change. [r2b] Take the value after it, [r2c] minus the value just before. [r3] If they've vested already, or they're canceled, [r3b] the cost is expense [r3c] at once. [r4] When the tax saving is different, [r4b] the difference goes to [r4c] income tax expense. [r5] And a share of the growth [r5b] is [r5c] a stock award, if it follows what a unit is worth.

## Where to go next (outro)

[links] So when a company changes a promise, don't start over. Keep the old cost, and ask what the change added. [next] Next, we'll start on buying a business. Two companies buy a bakery for the same price, and they get two different answers. [date] Rest your eyes for a minute first.
