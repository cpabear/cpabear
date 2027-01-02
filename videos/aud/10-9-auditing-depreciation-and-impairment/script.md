---
number: 10.9
title: Auditing depreciation // and impairment
subtitle: Recalculate, question the useful lives, and test management's cash flows
bear: coins
voice: Wren
spoken: shine
links: Auditing Property, Plant, and Equipment: the chapter, practice questions, and simulations
---

## Two numbers nobody can look up (hook)

```screen
# Two numbers that nobody can __@lk look up__
cards h=250
- @dp ![calendar] Depreciation ;; Spread the cost over // __@dpb the years you use it__
- @im ![half-used-plant] Impairment ;; Write it down when // __@imb=yellow it's worth less__
--- @gs
# So management __@gs1=yellow makes estimates__
[left 38]
image boss 1:1 w=480
[right]
list
- (?) @g1 How many years __@g1b will it last__?
- (?) @g2 What will we get for it __@g2b at the end__?
- (?) @g3 How much __@g3b cash will it bring in__?
text @g4 We audit __@g4b* the estimates__, too
--- @ko
# Kodiak Mills Corp. __@ko1 makes flour__
[left 38]
image factory 1:1 w=480
[right]
big @k0 This year
list plain
- @k1 It bought __@k1b new machines__
- @k2 It sold __@k2b 30 old trucks__
- @k3 One line has __@k3b=yellow stood still__ since March
```

Depreciation and impairment are two numbers that nobody can [lk] look up. [dp] Depreciation spreads the cost of something over [dpb] the years that you use it. [im] Impairment writes it down, when [imb] it's worth less than the books say. There's no invoice for either one. [gs] So management has to make [gs1] estimates. [g1] How many years [g1b] will a machine last? [g2] What will we get for it [g2b] at the end? [g3] And until then, how much [g3b] cash will it bring in? [g4] So it's not enough to check the math. We audit [g4b] the estimates, too. [ko] Our client is Kodiak Mills, which [ko1] makes flour. [k0] This year, [k1] it bought [k1b] new machines, [k2] it sold [k2b] 30 old trucks, [k3] and one of its lines has [k3b] stood still since March. All three will matter. [title] In this video, we'll [expect] work out the depreciation ourselves, and see [lives] if the useful lives are right, [change] and what happens when they change. Then we'll look for [signs] assets that may be worth less, [steps] test one in two steps, [cash] question the forecast behind it, [fair] and measure the loss. Last, [notes] we'll check the notes.

## Work it out yourself (expect)

```screen
# Start with __@on one machine__
[left 38]
image factory-machine 1:1 w=460
[right]
table tight It fills boxes with flour | Amount
- @m1 Cost | $200,000
- @m2 Salvage value | __@m2b=yellow -20,000__
- (total) @m3 To spread | $180,000
eq @m4 $180,000 ÷ 10 years | @m5 = ((@m5b $18,000 a year))
--- @ck
# What do we __@ck1 check__?
[left 38]
image audit 1:1 w=480
[right]
list ticks
- @c1 The math
- @c2 The same method __@c2b as last year__
- @c3 Does a life of 10 years // __@c3b* still fit how it's used__?
--- @cl
# Now take __@cl1 a whole class__ of machines
[left 40]
image machine-tags 1:1 w=500
[right]
big @w0 A life of 10 years, and no salvage value
table tight Kodiak Mills Corp. | Cost
- @w1 On January 1 | $5,400,000
- @w2 Fully depreciated, __@w2c still running__ | __@w2b=yellow* -400,000__
- (total) @w3 Still depreciating | $5,000,000
- @w4 Bought on July 1 | __@w4b $1,200,000__
--- @ex
# What __@ex1 do we expect__?
table Machines | The math | This year
- @e1 The old ones, all year | $5,000,000 ÷ 10 | $500,000
- @e2 The new ones, from July 1 | @e2a $1,200,000 ÷ 10 = $120,000, __@e2b × 6/12__ | @e2c 60,000
- (total) @e3 What we expect | | ((@e3b $560,000))
--- @gp
# The books have __@gp1=yellow $60,000 more__
stack max=620000 What we expect
- @p1 gray 560000 $560,000
stack max=620000 What the books have: $620,000
- @p2 gray 560000 $560,000
- @p3 dark 60000 __@p3b=yellow $60,000__
text @p4 That is the new machines, __@p4b* from January to June__
--- @rt
# A quicker look gives __@rt1 the same warning__
table Divide by the machines' cost, // __@q0 $5,600,000__ on average | The rate
- @q1 What a life of 10 years means | __@q1b 10%__
- @q2 The books, with $620,000 | __@q2b=yellow* 11%__
--- @fg
# What if you forget __@fg1=yellow the old ones__?
table | Taken out | Left in
- @f1 Still depreciating | $5,000,000 | __@f1b=yellow $5,400,000__
- @f2 What we expect | $560,000 | $600,000
- @f3 The books | $620,000 | $620,000
- (total) @f4 The difference | @f4a __@f4a+0.3* $60,000__ | @f4b __@f4b+0.3=yellow* $20,000__
```

Start with [on] one machine, which fills boxes with flour. [m1] It cost $200,000. [m2] When Kodiak is done with it, it should bring in [m2b] $20,000, and that's its salvage value. [m3] So there's $180,000 to spread, [m4] and with a life of 10 years, [m5] that's [m5b] $18,000 a year. [ck] What do we [ck1] check? [c1] The math, of course. [c2] Is it the same method [c2b] as last year? [c3] And does a life of 10 years [c3b] still fit how the machine is used? [cl] Now, Kodiak has hundreds of machines, so take [cl1] a whole class at once. [w0] These have a life of 10 years, and no salvage value. [w1] On January 1, they had a cost of $5,400,000. [w2] But [w2b] $400,000 of that is fully depreciated. Those machines [w2c] still run, but they have nothing left to depreciate, so take them out. [w3] That leaves $5,000,000. [w4] And on July 1, Kodiak bought [w4b] $1,200,000 more. [ex] So what [ex1] do we expect? [e1] The old ones run all year, and that's $500,000. [e2] The new ones [e2a] would be $120,000 for a whole year. [e2b] They ran for six months of it, [e2c] so it's $60,000. [e3] Together, we expect [e3b] $560,000. [gp] The books have [gp1] $60,000 more than that. [p1] We expected $560,000, [p2] and Kodiak has $620,000. [p3] Does that [p3b] $60,000 look familiar? [p4] It's the other half of the year on the new machines. Kodiak started to depreciate them [p4b] in January, before it even had them. [rt] There's a quicker look, which gives you [rt1] the same warning. Divide the expense by what the machines cost, which was [q0] $5,600,000 on average this year. [q1] A life of 10 years means [q1b] 10% of the cost each year. [q2] Kodiak's books come to [q2b] 11%, so something is off. [fg] And what if you forget to take out [fg1] the old ones? [f1] You'd start from [f1b] $5,400,000, [f2] so you'd expect $600,000. [f3] The books still have $620,000. [f4] So the difference [f4a] isn't $60,000 anymore. [f4b] It looks like $20,000, and you might let it go.

## Are the useful lives right? (lives)

```screen
# 30 trucks sold, and __@tr 27 gains__
[left 40]
image three-trucks 1:1 w=500
[right]
table Kodiak Mills Corp.'s trucks |
- @t1 Their life in the books | 4 years
- @t2 It keeps them | __@t2b=yellow* 5 or 6 years__
- @t3 Then it gets | @t3a About 20% of the cost
text @t4 The books say $0, // and __@t4b somebody pays for it__
--- @pt
# What do gains and losses __@pt1 tell you__?
table What we see, year after year | So depreciation is | And the lives are
- @a1 Gains when they're sold | @a1b Too fast | @a1c __@a1c+0.3* Too short__
- @a2 Nothing left, and still in use | @a2b Too fast | @a2c __@a2c+0.3* Too short__
- @a3 Losses when they're sold | @a3b Too slow | @a3c __@a3c+0.3=yellow* Too long__
```

The math can be right when the estimate is wrong. Look at Kodiak's trucks. [t1] It depreciates them over 4 years, down to nothing. [t2] But it keeps them [t2b] 5 or 6 years, [t3] and then it sells them [t3a] for about 20% of what they cost. [t4] So the books say that a truck is worth nothing, and then [t4b] somebody pays for it. That's why Kodiak sold 30 trucks, and had [tr] 27 gains. [pt] So what do gains and losses [pt1] tell you? [a1] If you see gains, year after year, [a1b] you're depreciating too fast. [a1c] The lives are too short, or the salvage values are too low. [a2] It's the same when many assets have nothing left on the books and are still in use. [a2b] That's too fast, [a2c] and too short. [a3] And if you see losses, it's the other way around: [a3b] too slow, [a3c] so the lives are too long.

## What if the life changes? (change)

```screen
# Kodiak Mills Corp. __@km changes its estimate__
[left 40]
image truck-sale 1:1 w=480
[right]
table tight One truck | Amount
- @r1 Cost | $60,000
- @r2 2 years, $15,000 each | -30,000
- (total) @r3 On the books now | __@r3b $30,000__
text @r4 New estimates: a life of __@r4b 6 years__, // and a salvage value of __@r4c $12,000__
--- @nw
# Spread only __@nw1 what is left__
table tight The same truck | Amount
- @n1 On the books now | $30,000
- @n2 The new salvage value | -12,000
- (total) @n3 To spread | $18,000
eq @n4 $18,000 ÷ 4 years left | @n5 = ((@n5b $4,500 a year))
--- @ch
# The past __@ch0* stays as it is__
chart h=500 x=0..6 y=0..60000:15000 $ xt="0 Bought, 2 Now, 4 Year 4, 6 Year 6"
- @h1 line gray 0,60000 4,0 at=1.9,8000 ;; The old plan
- @h2 line green 0,60000 2,30000 6,12000 at=4.2,30000 ;; The new plan
- @h3! (ring@h3+0.3) dot green 2,30000 at=2.1,40000 ;; $30,000
small @h4 ASC 250: __@h4b* a change in estimate__, from now on
--- @mk
# Two __@mk1=yellow easy mistakes__
table Each year | What went wrong
- @x1 $3,000 | It divides by __@x1b=yellow all 6 years__, not the 4 left
- @x2 $7,500 | It forgets __@x2b=yellow the salvage value__
--- @wh
# Is the new estimate __@wh1 any better__?
list ticks
- @y1 How long does it __@y1b really keep__ its trucks?
- @y2 What does it __@y2b really get__ for them?
- @y3 Did it explain the change __@y3b* in the notes__?
```

So Kodiak [km] changes its estimate. Take a truck that it bought two years ago. [r1] It cost $60,000, [r2] and it was $15,000 a year, [r3] so there's [r3b] $30,000 left on the books. [r4] Now Kodiak says that a truck lasts [r4b] 6 years in all, and then sells for [r4c] $12,000. [nw] How much is it each year? Don't start over. Spread only [nw1] what's left. [n1] There's $30,000 on the books. [n2] Take off the new salvage value, $12,000, [n3] and you have $18,000. [n4] There are 4 years left, [n5] so it's [n5b] $4,500 a year. [ch] Here's what that looks like. [h1] This was the old plan, down to nothing in 4 years. [h2] And this is the new one. [h3] It bends at $30,000, where we are now. [ch0] The past stays as it is. [h4] Under ASC 250, this is [h4b] a change in estimate, so it counts only from now on. [mk] There are two [mk1] easy mistakes here. [x1] If you get $3,000, you've divided by [x1b] all 6 years, and 2 of them are gone. [x2] If you get $7,500, you forgot [x2b] the salvage value. [wh] And is the new estimate [wh1] any better? Don't just take it. [y1] Look at how long Kodiak [y1b] really keeps its trucks, [y2] and what it [y2b] really gets for them. Here, it fits. [y3] And see that the change is explained [y3b] in the notes.

## When could it be worth less? (signs)

```screen
# Test it when __@sg something happens__
[left 40]
image half-used-plant 1:1 w=500
[right]
list plain
- @s1 It __@s1b stands still__
- @s2 Nobody wants __@s2b what it makes__
- @s3 It __@s3b loses money__, year after year
- @s4 Its market price __@s4b falls a lot__
--- @wn
# Which of these is __@wn1=yellow a warning__?
table At Kodiak Mills Corp. | A warning?
- @u1 The pancake mix line, // which stopped in March | @u1b __@u1b+0.3=yellow* Yes__
- @u2 Old machines, fully depreciated, // that still run | @u2b No: nothing is left to write down
- @u3 Land that went up in value | @u3b No
```

Now, impairment. A company doesn't have to test its machines every year. It tests them when [sg] something happens, something that says they may not earn back what's on the books. [s1] A machine [s1b] stands still. [s2] Nobody wants [s2b] what it makes. [s3] It [s3b] loses money, year after year. [s4] Or its market price [s4b] falls a lot. [wn] So which of these is [wn1] a warning? [u1] Kodiak has a line that packs pancake mix. It stopped in March, when its biggest customer left. [u1b] That's a warning. [u2] What about the old machines, which are fully depreciated, and still run? [u2b] They aren't one. There's nothing left to write down. [u3] And land that went up in value [u3b] isn't, either.

## Two steps, and two numbers (steps)

```screen
# First the cash, and then __@st the fair value__
text @z0 ASC 360, for an asset that the company keeps
fork
- @z1 Will it bring in less cash than // the books say, undiscounted? | @z1n No > __@z1b* Stop: no loss__
- @z2 (end) Write it down // to __@z2b* fair value__
--- @ks
# Kodiak Mills Corp. says __@ks1=yellow there's no loss__
stack max=2800000 On the books
- @v1 gray 2600000 $2,600,000
stack max=2800000 Cash, in its forecast
- @v2 green 2700000 $2,700,000
text @v3 It passes step one. __@v3b=yellow* Do you believe it?__
```

[z0] Under ASC 360, there are two steps for an asset that a company keeps. [z1] First, how much cash will the asset bring in, over the rest of its life? Just add it up, and don't discount it. [z1n] If that's as much as the books say, or more, [z1b] stop. There's no loss. [z2] But if it's less, write the asset down [z2b] to its fair value. So the cash tells you if there's a loss, and [st] the fair value tells you how big it is. [ks] Here's Kodiak's own test of the pancake mix line. [v1] It's on the books at $2,600,000. [v2] And Kodiak's forecast says that it'll bring in $2,700,000. [v3] So it passes step one, and [ks1] there's no loss. [v3b] Do you believe it?

## Do you believe the forecast? (cash)

```screen
# It all rests on __@rs=yellow one forecast__
[left 38]
image plan 1:1 w=460
[right]
big @o1 Kodiak Mills Corp.'s forecast
text @o2 The line runs at __@o2b=yellow* full speed__ // again next year
--- @ot
# What do the company's __@ot1 other papers say__?
table What we read | What it says
- @i1 The board's minutes | The customer __@i1b=yellow isn't coming back__
- @i2 Next year's budget | The line runs at __@i2b=yellow* half speed__
- @i3 Last year's forecast | It was __@i3b=yellow too high__, too
--- @fl
# With the budget, __@fl1=yellow it fails__
stack max=2800000 On the books
- @j1 gray 2600000 $2,600,000
stack max=2800000 Cash, at half speed
- @j2 green 2200000 $2,200,000 ;; Short by __@j2b=yellow* $400,000__
```

Everything rests on [rs] one forecast, so we test it, like any other estimate. [o1] What does it say? [o2] It has the line running at [o2b] full speed again next year. [ot] Is that what Kodiak really plans? Look at what its [ot1] other papers say. [i1] The board's minutes say that the customer [i1b] isn't coming back. [i2] The budget that the board approved has the line at [i2b] half speed. [i3] And when we look at last year's forecast, [i3b] that was too high, too. [fl] So we work it out again, with the budget. [j1] The line is still on the books at $2,600,000. [j2] At half speed, it brings in $2,200,000. [j2b] That's $400,000 short, so [fl1] it fails step one.

## How big is the loss? (fair)

```screen
# Write it down to __@wd fair value__
columns h=390 $
- @b1 gray On the // books | 2600000
- @b2 gray Cash, // undiscounted | 2200000
- @b3 green Fair // value | 1900000
eq @b4 $2,600,000 - $1,900,000 | @b5 = ((@b5b a loss of $700,000))
--- @ap
# Can we rely on __@ap1 the appraiser__?
[left 38]
image magnifier 1:1 w=460
[right]
list
- (?) @d1 Do they __@d1b know these machines__?
- (?) @d2 Do they have any __@d2b ties to the company__?
- (?) @d3 Do their __@d3b assumptions make sense__?
- (?) @d4 Did they get __@d4b* the right data__?
--- @en
# So we __@en1 propose an entry__
journal December 31
- @l1 Dr __@l1+0.3 Impairment loss__ | 700,000
- @l2 Cr __@l2+0.3 Equipment__ | 700,000
text @l3 If its value goes up later, __@l3b=yellow* it stays written down__
--- @sl
# What if it's going to __@sl1 sell the line__?
table | It keeps it | It sells it
- @k4 Write it down to | Fair value | @k4b Fair value, __@k4c=yellow less the cost to sell__
- @k5 | $1,900,000 | @k5b $1,900,000 - $30,000
- (total) @k6 The loss | $700,000 | @k6b __@k6b+0.3* $730,000__
- @k7 Depreciation | Goes on | @k7b __@k7b+0.3* Stops__
```

So how big is the loss? Kodiak has the line appraised. [b1] It's on the books at $2,600,000. [b2] Don't stop at the cash, $2,200,000. [b3] The appraiser says that its fair value is $1,900,000, and that's what we [wd] write it down to. [b4] So $2,600,000 minus $1,900,000 [b5] is [b5b] a loss of $700,000. [ap] But can we rely on [ap1] the appraiser? [d1] Do they [d1b] know machines like these? [d2] Do they have [d2b] any ties to Kodiak? [d3] Do their [d3b] assumptions make sense? [d4] And did Kodiak give them [d4b] the right data? [en] If all of that is fine, we [en1] propose an entry. [l1] Debit impairment loss for $700,000, [l2] and credit equipment. [l3] And if the line's value goes up again later, [l3b] it stays written down. [sl] Now, what if Kodiak decides to [sl1] sell the line? If it's held for sale, two things change. [k4] We still use the fair value, [k4b] but we take off [k4c] what it costs to sell it. [k5] Say that's [k5b] $30,000. [k6] Then the loss isn't $700,000. [k6b] It's $730,000. [k7] And depreciation, which would go on if it kept the line, [k7b] stops.

## What goes in the notes? (notes)

```screen
# What do __@nt the notes__ have to say?
[left 38]
image notes 1:1 w=460
[right]
list ticks
- @nt1 __@nt1b Methods, and useful lives__
- @nt2 __@nt2b Cost, by class__, and depreciation so far
- @nt3 __@nt3b The impairment loss__, and why
- @nt4 What is __@nt4b* pledged for a loan__
--- @pl
# A mortgage doesn't __@pl1=yellow take it off the books__
table Kodiak Mills Corp.'s mill | Where it goes
- @pl2 The mill, $4,000,000 | __@pl2b* It stays in property__
- @pl3 The loan, $1,500,000 | __@pl3b A liability__
- @pl4 The pledge to the bank | __@pl4b In the notes__
text @pl5 We agree it to __@pl5b* the loan agreement__
```

Last, what do [nt] the notes have to say? [nt1] They name [nt1b] the methods and the useful lives. [nt2] They show [nt2b] the cost, by class, and the depreciation so far. [nt3] They explain [nt3b] the impairment loss, and what caused it. [nt4] And they say what's [nt4b] pledged for a loan. [pl] That last one is easy to get wrong, because a mortgage doesn't [pl1] take anything off the books. [pl2] Kodiak's mill is $4,000,000, and [pl2b] all of it stays in property. [pl3] The loan, $1,500,000, is [pl3b] a liability. [pl4] And the pledge itself goes [pl4b] in the notes. [pl5] We agree it to [pl5b] the loan agreement.

## Recap (recap)

```screen
# Check the math, and __@ti the estimates__
recap
- @r1 :calculator: Expect it | Take out __@r1b* what's fully depreciated__, count the months
- @r2 :truck: Useful lives | Gains say __@r2b* too short__, losses say too long
- @r3 :calendar-range: A new estimate | Spread what's left, __@r3b* from now on__
- @r4 :banknote: Step one | Will it bring back what's on the books? __@r4b* Don't discount__
- @r5 :trending-down: Step two | Write it down __@r5b* to fair value__
- @r6 :file-search: The forecast | Compare it with __@r6b* minutes and budgets__
```

So check the math, and then check [ti] the estimates. [r1] When you work out depreciation for a class, take out [r1b] what's fully depreciated, and count the months for what's new. [r2] Gains, year after year, say that the lives are [r2b] too short, and losses say too long. [r3] When an estimate changes, spread what's left [r3b] from now on. [r4] For impairment, step one asks if the cash will bring back what's on the books, and you [r4b] don't discount it. [r5] Step two writes the asset down [r5b] to fair value. [r6] And never take a forecast alone. Compare it with [r6b] the minutes and the budget.

## Where to go next (outro)

[links] Kodiak's test was added up perfectly. It just rested on a customer who wasn't coming back. [next] In the next video, we'll audit cost of sales, and the prices that a company puts on its inventory.
