---
number: 4.8
title: What a company watches // tells you what it might fake
subtitle: Performance measures and accounting choices as signs of risk
bear: books
voice: Boyd
spoken: shine
links: Understanding the Entity and Its Environment: the chapter, practice questions, and simulations
---

## The number that everyone watches (hook)

```screen
# Which number does this company __@ti1 live by__?
[left 38]
image dashboard-inspector 1:1 w=500
[right]
list plain
- @h1 Managers get __@h1b a bonus__ for it
- @h2 __@h2b The bank__ checks it every year
- @h3 __@h3b Investors__ are waiting for it
text @h4 These are __@h4b* performance measures__
--- @ua
# Under Armour __@ti2 was chasing a number__
logo under-armour
[left 38]
image sneakers 1:1 w=460
[right]
list plain
- @u1 Its forecasts came in __@u1b=yellow below // what analysts expected__
- @u2 So it __@u2b shipped some orders early__
- @u3 __@u3b Six quarters in a row__, from 2015
big @u4 __@u4b $408 million__ of orders
small SEC press release, May 3, 2021
--- @why
# What did the SEC __@ti3 object to__?
logo under-armour
list
- (x@w0) @w0 It did not say that the orders __@w0b were fake__
- (v@w1) @w1 It said that investors // __@w1b* should have been told__
text @w2 Under Armour paid __@w2b $9 million__, without admitting or denying it
text @w3 One number can __@w3b* change what people do__
```

Before you audit a company, ask one question. Which number does it [ti1] live by? [h1] Maybe the managers get [h1b] a bonus for it. [h2] Maybe [h2b] the bank checks it every year. [h3] Or maybe [h3b] investors are waiting for it. [h4] Numbers like that are called [h4b] performance measures. And people work very hard to reach them. [ua] Under Armour makes sports clothes and shoes, and in 2015, it was [ti2] chasing a number. [u1] Its own forecasts were coming in [u1b] below what analysts expected. [u2] So it [u2b] shipped some orders early: orders that customers had asked for in a later quarter. [u3] The SEC says that it did this [u3b] six quarters in a row, [u4] with [u4b] $408 million of orders. [why] So what did the SEC [ti3] object to? [w0] Not that the orders [w0b] were fake. [w1] It said that investors [w1b] should have been told. [w2] The company paid [w2b] $9 million, without admitting or denying it. [w3] But look at how one number can [w3b] change what people do. That's why an auditor wants to know it first. [title] In this video, we'll ask [who] who's keeping score at one trucking company, and [push] which way that pushes its numbers. We'll find [miles] a sale with no miles behind it, and [loan] a bill that hides a broken promise. Then we'll look at the accounting that the company picks: [tests] its rules, [life] the life of its trucks, [rate] and an old interest rate. And we'll [same] put it all side by side.

## Who is keeping score? (who)

```screen
# Kodiak Freight Corp. has __@a1 180 trucks__
[left 40]
image three-trucks 1:1 w=520
[right]
list plain
- @a2 It hauls __@a2b other companies' goods__
- @a3 It is private: __@a3b no stock price__, no analysts
- @a4 But people still __@a4b* keep score__
--- @sc
# Some look from inside, __@ti1 some from outside__
buckets h=200
- @b1 ![commission-win] Inside
  - @b2 The budget
  - @b3 __@b3b A bonus__, at $3,000,000 of profit
  - @b4 __@b4b Revenue per mile__
- @b5 ![bank] Outside
  - @b6 __@b6b The bank's limit__ on its loan
  - @b7 Credit ratings
  - @b8 For a public company, __@b8b analysts__
--- @use
# What does an auditor __@ti2 do with them__?
[left 38]
image magnifier 1:1 w=460
[right]
list
- (x@c1) @c1 Grade __@c1b=yellow the managers__
- (v@c2) @c2 Find out __@c2b* where the pressure is__
- (v@c3) @c3 Notice a result __@c3b* that looks odd__
```

Our client is Kodiak Freight Corp. It has [a1] 180 trucks, [a2] and it hauls [a2b] other companies' goods. [a3] It's private, so it has [a3b] no stock price, and no analysts. [a4] But people still [a4b] keep score. [sc] Some of them look [b1] from inside. [b2] There's a budget. [b3] The managers get [b3b] a bonus if operating profit reaches $3 million. [b4] And every month, they look at [b4b] revenue per mile. [b5] Others look [ti1] from outside. [b6] The bank sets [b6b] a limit on its loan. [b7] A rating agency may grade its debt. [b8] And at a public company, you'd have [b8b] analysts, too. [use] Now, what does an auditor [ti2] do with all of this? [c1] We don't [c1b] grade the managers. That isn't our job. [c2] We want to know [c2b] where the pressure is, because that's where somebody might bend a number. [c3] And we want to notice a result [c3b] that looks odd.

## Which way does it push? (push)

```screen
# Pressure has __@ti1 a direction__
table Who is under pressure | Wants profit to be | So watch for
- @d1 A manager __@d1a close to a bonus__ | @d1b __@d1b+0.2* Higher__ | @d1c Fake sales, // missing bills
- @d2 An owner who __@d2a pays tax on it__ | @d2b __@d2b+0.2* Lower__ | @d2c Missing sales, // fake costs
- @d3 A manager who __@d3a has the whole bonus__ | @d3b __@d3b+0.2* Later__ | @d3c Sales held back // for next year
--- @dir
# So it tells you __@ti2 where to start the test__
buckets h=200
- @e1 ![explains-books] Pushed up
  - @e2 Start from __@e2b the recorded sale__
  - @e3 Look for the delivery
  - @e4 __@e4b* Occurrence__
- @e5 ![delivery-truck] Pushed down
  - @e6 Start from __@e6b the delivery__
  - @e7 Look for the recorded sale
  - @e8 __@e8b* Completeness__
```

And pressure has [ti1] a direction. [d1] Take a manager who's [d1a] close to a bonus. That person wants profit to be [d1b] higher. [d1c] So you watch for sales that aren't real, and for bills that got left out. [d2] Now take an owner who [d2a] pays tax on the profit. [d2b] Lower is better. [d2c] So watch for sales that are missing, and for costs that aren't real. [d3] And what about a manager who already [d3a] has the whole bonus? [d3b] They might want the next sales to count later, [d3c] and hold them back for next year's bonus. [dir] The direction tells you [ti2] where to start your test. [e1] If profit is pushed up, [e2] start from [e2b] the sale in the books, [e3] and look for the delivery. [e4] Did it really happen? That's [e4b] occurrence. [e5] If it's pushed down, turn around. [e6] Start from [e6b] the delivery, [e7] and look for the sale. [e8] Did it get recorded? That's [e8b] completeness. At Kodiak, there's a bonus to reach, so the push is up.

## A sale with no miles behind it (miles)

```screen
# More money, __@ti1=yellow for the same miles__
table Kodiak Freight Corp. | Year 1 | Year 2
- @m1 Revenue | @m1 $30,000,000 | @m1b __@m1b+0.2 $33,000,000__
- @m2 Miles | @m2 12,000,000 | @m2b 12,000,000
- (total) @m3 Revenue per mile | @m3 $2.50 | @m3b ((@m3c=black $2.75))
text @m4 Its own favorite number __@m4b* gives us a question__
--- @exp
# What should it __@ti2 have earned__?
text @n1 "We raised our prices." By how much? The contracts say __@n1b 2%__.
eq @n2 $2.50 + 2% | @n3 = ((@n3b $2.55))
eq @n4 $2.55 × 12,000,000 miles | @n5 = ((@n5b $30,600,000))
stack max=33000000 Revenue in the books: $33,000,000
- @n6 gray 30600000 $30,600,000 ;; The miles explain this
- @n7 green 2400000 __@n7b=yellow $2,400,000__ ;; Nothing does
--- @chk
# An answer __@ti3=yellow is not evidence__
[left 38]
image shipping-log 1:1 w=480
[right]
list ticks
- @o1 Read __@o1b the contracts__
- @o2 Trace the new sales __@o2b to delivery papers__
- @o3 Check __@o3b the miles__, too
text @o4 The miles come from the company, // so __@o4b* test them before you rely on them__
```

Here's that odd result. In Year 1, [m1] Kodiak earned $30 million, [m1b] and in Year 2, $33 million. [m2] It drove 12 million miles, [m2b] and then 12 million again. So that's [ti1] more money, for the same miles. [m3] Revenue per mile went from $2.50 [m3b] to [m3c] $2.75. [m4] The company's own favorite number [m4b] gives us a question. [exp] So we ask. And Kodiak says, [n1] we raised our prices. Fine. By how much? The contracts say [n1b] 2%. So what should it [ti2] have earned? [n2] $2.50 and 2% more [n3] is [n3b] $2.55. [n4] Times 12 million miles, [n5] that's [n5b] $30,600,000. [n6] So the miles explain most of the revenue. [n7] But they don't explain the last [n7b] $2,400,000. [chk] And remember, an answer [ti3] isn't evidence. So what do we do? [o1] We read [o1b] the contracts. [o2] We trace the new sales [o2b] to the delivery papers. [o3] And we check [o3b] the miles. [o4] They come from the company's own system, so we [o4b] test them before we rely on them.

## One bill, and a broken promise (loan)

```screen
# Kodiak Freight Corp. made the bank __@ti1 a promise__
[left 34]
image loan 1:1 w=440
[right]
text Operating profit will be __@p1b at least 3 times__ the interest
table Year 2 | As reported
- @p2 Operating profit | @p2 $3,100,000
- @p3 Interest | @p3 $1,000,000
- (total) @p4 Times interest earned | @p4 ((@p4b=black 3.10))
text @p5 It is kept, __@p5b=yellow but only just__
--- @bil
# So we open __@ti2 the repair bills__
[left 40]
image truck-repair 1:1 w=520
[right]
big @q1 December repairs: __@q1b $250,000__
list plain
- @q2 Kodiak Freight Corp. recorded them // as __@q2b=yellow new equipment__
- @q3 They only __@q3b keep the trucks running__
- @q4 So they are __@q4b* an expense__ this year
--- @fix
# The promise __@ti3=yellow was broken__
table Year 2 | As reported | Corrected
- Operating profit | $3,100,000 | @r1 ((@r1b=black $2,850,000))
- Interest | $1,000,000 | @r2 $1,000,000
- (total) Times interest earned | 3.10 | @r3 ((@r3b 2.85))
list plain
- @r4 The bank may now __@r4b=yellow ask for its money back__
- @r5 So the whole loan may become __@r5b* a current liability__
- @r6 And the $3,000,000 bonus __@r6b=yellow was not earned__, either
```

Now the bank. Kodiak made it [ti1] a promise, which is called a covenant: operating profit will be [p1b] at least 3 times the interest. [p2] Operating profit is $3,100,000, [p3] and the interest is $1,000,000, [p4] so that's [p4b] 3.1 times. [p5] Kodiak kept its promise, [p5b] but only just. And when a result is that close, we look harder. [bil] A cost would break it. So we open [ti2] the repair bills. [q1] In December, there's [q1b] $250,000 of repairs. [q2] And Kodiak put them on the balance sheet, [q2b] as equipment. [q3] But these repairs only [q3b] keep the trucks running. [q4] So they're [q4b] an expense, this year. [fix] Take them out of the equipment, and [r1] profit falls [r1b] to $2,850,000. [r2] The interest is the same. [r3] And now it's only [r3b] 2.85 times. The promise [ti3] was broken. [r4] So the bank may [r4b] ask for its money back. [r5] Then the whole loan may have to move to [r5b] current liabilities. [r6] And look at the bonus. It needed $3 million, so [r6b] that wasn't earned, either.

## Four questions for an accounting rule (tests)

```screen
# The company __@ti1 picks some of its rules__
[left 38]
image law-books 1:1 w=480
[right]
list plain
- @f1 First, which rulebook? // The __@f1b* financial reporting framework__
- @f2 __@f2b U.S. GAAP__, or __@f2c IFRS__
- @f3 Or __@f3b a special one__, such as the cash basis
- @f4 Then, its own __@f4b* accounting policies__
--- @fr
# When does Kodiak Freight Corp. __@ti2 count a sale__?
timeline 28.6..37.4 pad=0
- year gray 28.6..32 Year 2
- year green 32..37.4 Year 3
- @g1 30 w=340 __@g1+0.2 December 30__ ;; The truck leaves, // and the sale is counted
- @g2 35.4 w=340 __@g2+0.2 January 3__ ;; The truck arrives
text @g3 The customer pays to have goods moved, // so the sale is earned __@g3b* as the truck drives__
--- @four
# Two right answers __@ti3=yellow don't fix a wrong one__
table What we ask about a policy | Counting the sale at the start
- @k1 Does it fit the business, // and the framework? | @k1b __@k1b+0.2=yellow* No__
- @k2 Is it the same every year? | @k2b Yes, for 5 years
- @k3 Do the notes explain it? | @k3b Yes, clearly
- @k4 If there is an estimate, // is there support for it? | @k4b __@k4c Next__
```

That was pressure. Now look at the second place where risk starts. A company [ti1] picks some of its accounting rules. [f1] First, which rulebook does it follow? We call that its [f1b] financial reporting framework. [f2] It could be [f2b] U.S. GAAP, [f2c] or IFRS, [f3] or [f3b] a special one, such as the cash basis. [f4] And inside it, the company chooses its [f4b] accounting policies. [fr] Here's one of them. When does Kodiak [ti2] count a sale? [g1] Say that a truck leaves on December 30. Kodiak counts the whole price that day. [g2] But the truck arrives on January 3. [g3] The customer pays to have its goods moved, so under U.S. GAAP, the sale is earned [g3b] as the truck drives. Part of it belongs to Year 3. [four] So we ask four questions about a policy. [k1] Does it fit the business, and the framework? [k1b] No, this one doesn't. [k2] Is it the same every year? [k2b] Yes, for five years. [k3] Do the notes explain it? [k3b] Yes, they do. But two right answers [ti3] don't fix a wrong one. It's still the wrong rule. [k4] And the fourth question: if there's an estimate, is there support for it? [k4b] That one comes [k4c] next.

## Trucks that live longer on paper (life)

```screen
# How long __@ti0 will a truck last__?
[left 40]
image three-trucks 1:1 w=500
[right]
list plain
- @s1 The trucks cost __@s1b $12,000,000__
- @s1c In Year 1, they were meant to last __@s1d 5 years__
eq @s2 $12,000,000 ÷ 5 | @s3 = ((@s3b=black $2,400,000))
small @s3 Depreciation for Year 1
--- @lon
# In Year 2, they __@ti1=yellow get a longer life__
text @s4 Kodiak Freight Corp. now says __@s4b=yellow 9 years__. One is over, so __@s4c 8 are left__.
table Year 2 |
- @s5 What the trucks cost | $12,000,000
- @s5b Depreciation in Year 1 | (2,400,000)
- (total) @s6 Still to be spread | ((@s6b=black $9,600,000))
eq @s7 $9,600,000 ÷ 8 years | @s8 = ((@s8b $1,200,000)) a year
--- @hal
# Profit goes up, __@ti2=yellow and nothing was sold__
[left 50]
columns h=360 lines=1
- (legend) green Depreciation
- @t1 gray Year 1 | $2,400,000
- @t2 green Year 2 | ((@t2b $1,200,000))
[right]
list plain
- @t3 Year 1 __@t3b is not changed__: // a new estimate only looks forward
- @t4 Where is __@t4b* the support__?
- @t5 The trucks are usually sold // after about __@t5b=yellow 6 years__
--- @wm
# Waste Management did this __@ti3 with garbage trucks__
logo wm
[left 38]
image garbage-truck 1:1 w=500
[right]
list plain
- @v1 In the 1990s, the SEC said, top officers // __@v1b=yellow stretched the trucks' lives__
- @v2 With __@v2b=yellow no support__ for it
- @v3 In 1998, the company took back // about __@v3b $1.7 billion__ of earnings
small For this and other things, before taxes. SEC Litigation Release 17435, 2002
```

Depreciation is an estimate, because somebody has to say how long [ti0] a truck will last. [s1] Kodiak's trucks cost [s1b] $12 million, [s1c] and in Year 1, they were meant to last [s1d] five years. [s2] Divide by five, [s3] and depreciation was [s3b] $2,400,000. [lon] Then, in Year 2, the trucks [ti1] get a longer life. [s4] Management now says [s4b] nine years. One year is over, so [s4c] eight are left. [s5] Start with the cost, [s5b] and take off what Year 1 already used. [s6] So [s6b] $9,600,000 is left. [s7] Spread that over eight years, [s8] and it's [s8b] $1,200,000 a year. [hal] That's half of what [t1] it was in Year 1. [t2] So profit goes up by [t2b] $1,200,000, [ti2] and Kodiak didn't haul one extra box. [t3] Year 1 [t3b] stays as it was, because a new estimate only looks forward. [t4] The question is, [t4b] where's the support? [t5] Kodiak usually sells its trucks after about [t5b] six years. So nine is hard to believe. [wm] There's a famous case like this, [ti3] with garbage trucks. [v1] The SEC said that in the 1990s, Waste Management's top officers [v1b] stretched the lives of the trucks, [v2] with [v2b] no support for it. [v3] In 1998, the company took back about [v3b] $1.7 billion of earnings, for that and for other things.

## An old rate hides a loss (rate)

```screen
# What is this business __@ti1 worth today__?
[left 38]
image truck-sale 1:1 w=480
[right]
list plain
- @x1 Kodiak Freight Corp. once bought // __@x1b a small trucking company__
- @x2 It is in the books for __@x2b $6,500,000__, // with goodwill
- @x3 It brings in __@x3b $1,000,000 a year__, for 10 years
- @x4 If it is worth less than that, // there is __@x4b=yellow a loss to record__
--- @two
# Cash that comes later __@ti2 is worth less today__
table Discount rate | Worth today | Over $6,500,000?
- @y1 __@y1b=yellow 7%__, from three years ago | @y2 $7,023,582 | @y3 Yes, so no loss
- @y4 __@y4b* 10%__, what buyers want now | @y5 ((@y5b=black $6,144,567)) | @y6 __@y6b=yellow* No__
--- @low
# A rate that is too low __@ti3=yellow hides a loss__
columns h=380 max=7000000 $ lines=1
- @y9 gray Worth at 7% | 7023582
- @y9 green In the books | 6500000
- @y9 gray Worth at 10% | 6144567
eq @y7 $6,500,000 - $6,144,567 | @y8 = a loss of about ((@y8b $355,000))
text @y9b Rate __@y9b+0.3 too low__, value __@y9c too high__
```

One more estimate. Some years ago, Kodiak bought [x1] [x1b] a small trucking company. [x2] It's in the books for [x2b] $6,500,000, and part of that is goodwill. [x3] It should bring in [x3b] $1 million a year, for ten years. So what's it [ti1] worth today? [x4] Because if that's less than what's in the books, there's [x4b] a loss to record. [two] Cash that comes later is [ti2] worth less today, and the discount rate says how much less. [y1] Kodiak uses [y1b] 7%, the same rate as three years ago. [y2] At 7%, the business is worth about $7 million, [y3] so there's no loss. [y4] But today, a buyer would want [y4b] 10%. [y5] At that rate, it's worth [y5b] about $6.1 million. [y6] And now it [y6b] isn't enough. [low] [y9] Look at the three amounts. What's in the books is in the middle. [y7] At today's rate, there's a loss of [y8] about [y8b] $355,000, and the old rate [ti3] hides it. So remember: [y9b] when the rate is too low, the value is [y9c] too high.

## Everything leans the same way (same)

```screen
# Put the four __@ti1 side by side__
table What we found | The risk is in | Profit
- @aa1 Sales with no miles | @aa1b Revenue: __@aa1c occurrence__ | @aa1d __@aa1d+0.2=yellow* Up__
- @aa2 Repairs called equipment | @aa2b Repair costs: __@aa2c classification__ | @aa2d __@aa2d+0.2=yellow* Up__
- @aa3 Trucks that last 9 years | @aa3b Depreciation: __@aa3c accuracy__ | @aa3d __@aa3d+0.2=yellow* Up__
- @aa4 A rate from 3 years ago | @aa4b Goodwill: __@aa4c valuation__ | @aa4d __@aa4d+0.2=yellow* Up__
--- @bia
# Four small things, __@ti2=yellow one direction__
[left 40]
image tilted-scale 1:1 w=500
[right]
list plain
- @bb1 Any one of them __@bb1b could be honest__
- @bb2 All four the same way // may mean __@bb2b* management bias__
- @bb3 That is __@bb3b not proof of fraud__
- @bb4 But it is __@bb4b* a higher risk__
--- @pla
# So the audit plan __@ti4 changes__
[left 38]
image workpaper-review-notes 1:1 w=480
[right]
list ticks
- @cc1 Test __@cc1b more sales__, and more repair bills
- @cc2 Ask __@cc2b a valuation specialist__ about the rate
- @cc3 Put __@cc3b* experienced people__ on these accounts
```

Now put them [ti1] side by side. [aa1] Sales with no miles behind them. [aa1b] That's a risk in revenue, [aa1c] for occurrence, [aa1d] and it pushes profit up. [aa2] Repairs that were called equipment. [aa2b] The cost is in the wrong account. That's [aa2c] classification, [aa2d] and profit goes up. [aa3] A longer life for the trucks. [aa3b] That's [aa3c] accuracy, in depreciation. [aa3d] Up again. [aa4] And an old rate. [aa4b] That's the [aa4c] valuation of goodwill. [aa4d] Up. [bia] So there are four things, [ti2] and they all lean one way. [bb1] Any one of them [bb1b] could be honest. [bb2] But when they all help the same number, the one that the bonus and the bank depend on, that may be [bb2b] management bias. [bb3] It's [bb3b] not proof of fraud. [bb4] But it does mean [bb4b] a higher risk. [pla] So our audit plan [ti4] changes. [cc1] We test [cc1b] more sales, and more repair bills. [cc2] We ask [cc2b] a valuation specialist about that rate. [cc3] And we put [cc3b] experienced people on these accounts.

## What the numbers tell you (recap)

```screen
# What to watch, and why
recap
- @z1 :target: Measures | Use them to find __@re1* the pressure__, not to grade
- @z2 :arrow-up-down: Direction | Higher, lower, or later decides __@re2* the test__
- @z3 :search: Odd results | Ask why, and then __@re3* get evidence__
- @z4 :landmark: A close call | Look for the cost that __@re4* would break it__
- @z5 :book-open: Policies | Same and explained __@re5* can still be wrong__
- @z6 :scale: Estimates | Look for support, and for __@re6* one direction__
```

So, here's what to keep. [z1] Look at what a company is measured by, to find [re1] the pressure, and not to grade anybody. [z2] Ask which way it pushes, because that decides [re2] where the test starts. [z3] When a result looks odd, ask why, and then [re3] get evidence. [z4] When a promise is only just kept, look for [re4] the cost that would break it. [z5] A policy can be the same every year, and explained in the notes, and [re5] still be wrong. [z6] And when you test estimates, look for support, and see if they all lean [re6] one way.

## Where to go next (outro)

[links] So on your next audit, find the number that everyone is watching, and watch it, too. [next] In the next video, we'll set materiality for one item that readers care about, and for a year that wasn't normal. [date] Drive safely.
