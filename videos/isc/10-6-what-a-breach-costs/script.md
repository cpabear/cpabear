---
number: 10.6
title: What a breach costs, // and who pays
subtitle: A price before it happens, and the bills after
bear: piggy
spoken: shine
links: Confidentiality and Privacy: the chapter, its practice questions, and a simulation
---

## Paying for nothing to happen (hook)

```screen
# What does __@ti0 a data breach cost__?
[left 40]
image hired-burglar 1:1 w=500
[right]
big @a0 Somebody gets data // that is __@a1 not theirs__
list plain
- @a2 You can put __@a3* a price__ on it
- @a4 __@a5 Before__ it ever happens
--- @bu
# Budget day at __@ti1 Bear Co.__
cards h=230
- @b1 ![bar-chart] Marketing ;; Has __@b1b a chart__
- @b2 ![new-roof] The warehouse ;; Has __@b2b an old roof__
- @b3 ![shield] Security ;; Has __@b3b* nothing to show__
--- @img
# What does the company get __@h2c for the money__?
[left 40]
image boss 1:1 w=500
[right]
big @h1 Security wants // ((@h1b* $50,000)) a year
list plain
- @h2 If it works, __@h2b=yellow nothing happens__
- @h3 So __@h3b is it worth $50,000__?
```

This is about what [ti0] a data breach costs, when [a0] somebody gets hold of data that [a1] isn't theirs. [a2] You can put [a3] a price on that, [a4] and you can do it [a5] before it ever happens. [pause 0.6] It's [bu] budget day at [ti1] Bear Co. [b1] Marketing wants money, and it can show you [b1b] a chart. [b2] The warehouse wants a new roof, and you can go and look at [b2b] the old one. [b3] Then the head of security [b3b] stands up. [img] [h1] She wants [h1b] $50,000 a year. [h2] And if it works, [h2b] [h2c] nothing happens. [h3] So the CFO asks, how do I know that it's [h3b] worth $50,000? That's a fair question, and there's a way to answer it. [title] In this video, we'll put [costs year worth better less rest] a price on a breach before it happens. Then we'll look at [party] one that did happen, and at [claim terms] a bill that the insurance company sent back.

## More than the cleanup (costs)

```screen
# A company lost __@ti1 200,000 payment records__
[left 38]
image customer-cards 1:1 w=480
[right]
table The cleanup | Cost
- @k1 __@k1+0.2 Letters, and credit watch__ | @k1b __@k1b+0.2 $2,000,000__
- @k2 __@k2+0.2 Finding out what happened__ | @k2b __@k2b+0.2 1,500,000__
- @c1 (total) __@c1+0.2 Only to clean up__ | ((@c1b* $3,500,000))
--- @bb
# The bill you forget is __@ti2* the biggest one__
stack max=11.5 What the breach cost, in millions
- @bb+0.3 gray 3.5 $3.5 ;; Cleaning up
- @c3 dark 3 __@c3b $3.0__ ;; A regulator's penalty
- @c4 green 5 __@c4b More than $5.0__ ;; Customers who left
text @c5 Nobody sends you __@c5b=yellow a bill__ for that one
--- @hi
# And some costs are __@ti3 hard to see__
cards h=240
- @e1 ![unplugged] __@e1b The systems are down__
- @e2 ![overtime] __@e2b Staff are pulled away__
- @e3 ![policy-changes-hands] __@e3b Insurance costs more__
--- @fi
# That makes __@ti4 five kinds of cost__
list numbers
- @f1 __@f1+0.2* Direct__ ;; @f1b The cleanup
- @f2 __@f2+0.2* Regulatory and legal__ ;; @f2b Fines and lawsuits
- @f3 __@f3+0.2* Operational__ ;; @f3b Systems down, work not done
- @f4 __@f4+0.2* Reputational__ ;; @f4b Customers who leave
- @f5 __@f5+0.2* Insurance__ ;; @f5b A higher premium
--- @gd
# A fine can be __@ti5 very large__
[left 38]
image gavel 1:1 w=480
[right]
text @g0 The __@g0+0.2 GDPR__ is Europe's data protection law
big @g1 The top fine is ((@g1b €20 million)), // or ((@g2 4%)) of a year's sales
text @g3 It is __@g3b* whichever is higher__
```

So what does a breach cost? Here's a company that lost the payment records of [ti1] 200,000 customers. [k1] It had to write to all of them, and pay for somebody to watch their credit. [k1b] That's $2 million. [k2] It had to find out what happened, [k2b] and that's another million and a half. [c1] So [c1b] $3.5 million, only to clean up. [bb] [c3] Then a regulator fined it [c3b] $3 million. You could've guessed all of that. [c4] But over the next two years, people went somewhere else, and that cost [c4b] more than $5 million. [c5] Nobody sends you [c5b] a bill for [ti2] that one. [hi] And there's more that's [ti3] hard to see. [e1] Your systems are [e1b] down, [e2] your people aren't [e2b] doing their own jobs, [e3] and your insurance [e3b] costs more next year. [pause 0.8] So that's [fi] [ti4] five kinds of cost. [f1] The direct costs are [f1b] the cleanup. [f2] Then there are regulatory and legal costs, [f2b] such as fines and lawsuits. [f3] There's the cost to operations, [f3b] when the systems are down. [f4] There's the company's reputation, [f4b] when customers leave. [f5] And there's insurance, [f5b] with a higher premium. [gd] The fines alone can be [ti5] very large. [g0] Under the GDPR, Europe's data protection law, [g1] a fine can go up to [g1b] 20 million euros, or [g2] 4% of a year's worldwide sales, [g3] [g3b] whichever is higher.

## A price for each year (year)

```screen
# Think of it the way you'd __@ti1 think of a roof__
[left 40]
image new-roof 1:1 w=500
[right]
big @r1 A new roof: __@r1b $20,000__
eq @r2 $20,000 | @r2+0.5 ÷ 20 years | @r3 = ((@r3+0.3 $1,000)) a year
text @r4 Even in __@r4b a year when it doesn't leak__
--- @y1
# First, the price of __@ti2 one breach__
[left 36]
image database 1:1 w=450
[right]
eq @y1b $4,000,000 | @y2 × 50% | @y3 = ((@y3+0.3* $2,000,000))
list plain
- @y1b+0.4 $4,000,000: what __@y1c the data is worth__
- @y2b 50%: how much of it __@y2c a breach would cost__
big @y3b Single loss expectancy (__@y3c* SLE__)
--- @y4
# Then, the price __@ti3 for each year__
blocks 10 ;; Year 1 | Year 10
- @y4b green 1
text @y4b One breach in __@y4b+0.3 10 years__ is __@y5 0.1 of a breach__ a year
eq @y6 $2,000,000 | @y6+0.4 × 0.1 | @y6b = ((@y6b+0.3* $200,000))
big @y6c Annualized loss expectancy (__@y6d* ALE__)
--- @no
# No year will cost __@ti3b=yellow exactly that__
[left 36]
image calendar 1:1 w=450
[right]
big @y7a $200,000 is // __@y7c an estimate__
list plain
- @y7d Its parts __@y7e are guesses__, too
- @y7 But now it is __@y7b in dollars a year__, // like the $50,000
--- @nm
# Two parts, and __@ti4 their names__
table The sum | At Bear Co.
- @n1 Asset value × __@n1b* exposure factor__ // = single loss expectancy (SLE) | @n2 $4,000,000 × __@n2b 50%__ // = $2,000,000
- @n3 SLE × __@n3b* annualized rate of occurrence (ARO)__ // = annualized loss expectancy (ALE) | @n4 $2,000,000 × __@n4b 0.1__ // = $200,000
```

Now put a price on it before it happens. A breach is big, and it's rare. So do what you'd do with [ti1] a roof. [r1] If a roof costs [r1b] $20,000, [r2] and it lasts 20 years, [r3] it's costing you $1,000 a year, [r4] even in [r4b] a year when it doesn't leak. [y1] Bear says that its customer database is worth [y1b] [y1c] $4 million. [y2] It thinks that a breach would cost [y2b] [y2c] half of that. [y3] So [ti2] one breach costs $2 million. [y3b] That's called the [y3c] single loss expectancy. [y4] And how often? Bear thinks [y4b] once in 10 years, [y5] so that's a tenth of a breach [ti3] each year. [y6] That comes to [y6b] $200,000 a year, [y6c] and it's called the [y6d] annualized loss expectancy. [no] No year will ever cost [ti3b] exactly that. [y7a] It's [y7c] an estimate, [y7d] and the parts of it are [y7e] guesses. [y7] But now it's in [y7b] the same units as the $50,000. [pause 0.8] Two of those parts [nm] have [ti4] names of their own. [n1] The half is called [n1b] the exposure factor. [n2] It's the share of the value that [n2b] one breach would take. [n3] And the tenth is [n3b] the annualized rate of occurrence, or ARO. [n4] It's [n4b] how many times a year you expect it.

## Is it worth it? (worth)

```screen
# She wants to buy __@ti1 two things__
cards h=250
- @w1 ![padlock] __@w1b Encryption__ ;; For the database
- @w2 ![alarm-watch] __@w2b A watching tool__ ;; For what leaves the laptops
text @w3 With them, a breach comes __@w3b once in 25 years__, and not once in 10
eq @b2b $2,000,000 | @b2 × 0.04 | @b2c = ((@b2c+0.3 $80,000)) a year
--- @va
# What is it worth __@ti2 to Bear Co.__?
stack max=200000 Without the two controls
- @b1 gray 200000 __@b1b $200,000__ ;; Loss a year
stack max=200000 With them
- @v1 gray 80000 __@v1b $80,000__ ;; Loss left
- @v2 dark 50000 __@v2b $50,000__ ;; The cost
- @v3 green 70000 __@v3b* $70,000__ ;; The gain
--- @fo
# Saved, __@ti3 less what it costs__
[left 36]
image scale 1:1 w=450
[right]
eq @o1 $200,000 | @o2 - $80,000 | @o3 = __@o3+0.3 $120,000__ saved
eq @o4 $120,000 | @o5 - $50,000 | @o6 = ((@o6+0.3* $70,000))
text @o7 The answer is __@o7b* yes__, buy them
```

So what does the head of security want to buy? [w1] She wants to [w1b] encrypt the database, [w2] and she wants a tool that [w2b] watches what leaves the [ti1] laptops. [w3] She thinks that a breach would then come [w3b] once in 25 years, and not once in 10. [b2b] [b2] That's 0.04 of a breach a year, so the loss comes down [b2c] to $80,000 a year. [va] So what is that [ti2] worth to Bear? [b1] Without the two controls, Bear expects to lose [b1b] $200,000 a year. [v1] With them, it still expects to lose [v1b] $80,000, [v2] and it pays [v2b] $50,000 for the controls. [v3] The rest is [v3b] $70,000 a year that Bear is better off. [fo] You can say it as a rule. Take what the control saves, [ti3] and subtract what it costs. [o1] The loss goes from $200,000 [o2] to $80,000, [o3] so that saves $120,000. [o4] [o5] Then take off the $50,000 that it costs, [o6] and you have $70,000. [o7] So that's her answer to the CFO. [o7b] Yes, it's worth it.

## The better tool (better)

```screen
# A salesperson has __@ti1 a better one__
[left 38]
image salesperson 1:1 w=480
[right]
list plain
- @t1 It costs ((@t1b=black $150,000)) a year
- @t2 A breach comes __@t2b once in 50 years__
- @t3 One breach still costs __@t3b $2,000,000__
big @t4 Should Bear Co. __@t4b buy it__?
--- @done
# Better is not the same as __@ti2* worth it__
table A year | Her plan | The better tool
- @a1 __@a1+0.2 Loss now__ | $200,000 | @a1b $200,000
- @a2 __@a2+0.2 Loss that's left__ | (80,000) | @a2b ((@a2c=black (40,000)))
- @a3 __@a3+0.2 Cost of the control__ | (50,000) | @a3b ((@a3c=black (150,000)))
- (total) @a4 What Bear Co. gains | @a4a ((@a4c* $70,000)) | @a4b ((@a4d=black $10,000))
text @a2 Once in 50 years is 0.02: $2,000,000 × 0.02 = $40,000
```

Now a salesperson calls. He's got [ti1] a better tool. [t1] It's [t1b] $150,000 a year, [t2] and with that one, a breach comes only [t2b] once in 50 years. [t3] One breach still costs [t3b] $2 million. [t4] Should Bear [t4b] buy it? We work it out the same way. [pause 1.5] [done] [a1] You start from [a1b] the same $200,000. [a2] Once in 50 years is 0.02 a year, [a2b] so the loss that's left [a2c] is $40,000. That's half of hers. [a3] But look at [a3b] what it costs. [a3c] $150,000. [a4] Her plan's worth [a4a] [a4c] $70,000 a year, [a4b] and his is worth [a4d] $10,000. It is a better tool. It just isn't [ti2] a better deal.

## When a breach costs less (less)

```screen
# A control can also make __@ti1 one breach cheaper__
[left 38]
image stolen-but-scrambled 1:1 w=480
[right]
list plain
- @l1 The thief has the data, but __@l1b not the key__
- @l2 Nobody can __@l2b read it__
- @l3 There may be __@l3b no letters to send__
--- @ex
# Say it takes __@ti2 10% of the value__, and not 50%
table Share of the value | 50% | __@m0 10%__
- @m1 __@m1+0.2 One breach__ (SLE) | $2,000,000 | @m1b __@m1b+0.2 $400,000__
- @m2 Once in 10 years | × 0.1 | × 0.1
- @m3 (total) __@m3+0.2 Each year__ (ALE) | $200,000 | @m3b ((@m3b+0.2* $40,000))
text @m4 __@m4+0.2* How often__, or __@m4b* how much__: a control can cut either one
```

Those tools make a breach come less often. But a control can also make [ti1] one breach cheaper, and encryption does that. [l1] Say that a thief gets the data, but [l1b] not the key. [l2] Then nobody can [l2b] read it. [l3] So there may be [l3b] no letters to send, and no credit to watch. [ex] Say that one breach now takes [ti2] [m0] 10% of the value, and not 50%. [m1] Then one breach costs [m1b] $400,000. [m2] It still comes once in 10 years, [m3] so that's [m3b] $40,000 a year, and not $200,000. [m4] So look for both. Does the control change how often it happens, [m4b] or how much it costs?

## What to do with the rest (rest)

```screen
# There is still __@ti1 $80,000 a year__ of risk
[left 38]
image board 1:1 w=480
[right]
big @q1 What can the company // __@q1b do with that__?
text @q2 COSO's risk framework has __@q2b five answers__
--- @an
# COSO has __@ti2 five answers__ to a risk
table The answer | At Bear Co.
- @r1 __@r1+0.2* Reduce__ | @r1b Encrypt it, so a breach is less likely
- @r2 __@r2+0.2* Share__ ;; or transfer | @r2b Buy insurance for part of the cost
- @r3 __@r3+0.2* Accept__ | @r3b Live with what's left, __@r3c if the board can__
- @r4 __@r4+0.2* Avoid__ | @r4b Stop keeping the data
- @r5 __@r5+0.2* Pursue__ | @r5a Take on __@r5a+0.3 more__, and __@r5b start an app__ for the sales
--- @co
# COSO's __@tg guide to cyber risk__ has __@ti3 five parts__
table The part | What happens in it
- @o1 __@o1+0.2* Governance and culture__ | @o1b The __@o1c board__ oversees the risk
- @o2 __@o2+0.2* Strategy and objective-setting__ | @o2b How much risk? The __@o2c risk appetite__
- @o3 __@o3+0.2* Performance__ | @o3b __@o3c Find, rank, and answer__ the risks
- @o4 __@o4+0.2* Review and revision__ | @o4b __@o4c Look again__ when something changes
- @o5 __@o5+0.2* Information, communication, // and reporting__ | @o5b __@o5c Tell the right people__, // and the board
```

Bear's still got a risk of [ti1] $80,000 a year. [q1] What can it [q1b] do with that? [q2] COSO has [q2b] five answers. [an] [ti2] [r1] It's already reduced [r1b] the risk. [r2] It can share it, [r2b] and that's what insurance is. Some companies call that transferring it. [r3] It can accept [r3b] what's left, if that's no more than [r3c] the board is willing to live with. [r4] It could avoid it, [r4b] and stop keeping the data at all. [r5] And sometimes a company goes the other way, and [r5a] takes on more risk on purpose. Say that it [r5b] starts an app, because the sales are worth it. That's called pursuing it. [pause 0.8] [co] So who decides how much is too much? It isn't the IT department. COSO has a [tg] guide to cyber risk, and it has [ti3] five parts. [o1] In governance and culture, [o1b] [o1c] the board oversees the risk. [o2] In strategy, [o2b] the company says how much risk it'll take. That's its [o2c] risk appetite. [o3] In performance, [o3b] managers [o3c] find the risks, rank them, and pick one of those five answers. [o4] In review, [o4b] they [o4c] look again when something changes. [o5] And the last part is [o5b] [o5c] telling the right people, and that includes the board.

## Who wants the money? (party)

```screen
# Polar Inc. bought __@ti1 a cyber policy__
[left 38]
image insurance 1:1 w=480
[right]
big @i1 It pays up to ((@i1b $5,000,000))
list plain
- @i2 One Monday, __@i2b ransomware__ locks // its accounting systems
- @i3 Then __@i3b the bills__ come in
--- @p2
# Ask who is __@ti2* making the demand__
buckets h=210
- @p1 ![bills] Its own bills
  - @p1b It __@p1b+0.2 finds out what happened__
  - @p1c It __@p1c+0.2 loses money__ while closed
  - @q1 __@q1+0.2* First-party__ cover
- @p3 ![lawsuit-comes-along] Somebody else's claim
  - @p3b __@p3b+0.2 Customers sue__
  - @p3c __@p3c+0.2 A regulator__ opens a case
  - @q3 __@q3+0.2* Third-party__ cover
```

So say you've shared it. Now meet Polar, which bought [ti1] a cyber policy [i1] with a limit of [i1b] $5 million. [i2] One Monday, there's [i2b] ransomware on its accounting systems, [i3] and [i3b] the bills come in. [p2] There are two kinds. [p1] Some are Polar's own. [p1b] It pays somebody to find out what happened, [p1c] and it loses money while it's closed. [q1] That's first-party cover. [p3] And some come from outside. [p3b] Customers sue, [p3c] or a regulator opens a case. [q3] That's third-party cover. Don't ask who it helps. Ask who's [ti2] making the demand.

## The bill that came back (claim)

```screen
# Polar Inc. claimed __@ti1 $1,600,000__
table What it sent to the insurer | Paid? | Amount
- @m1 __@m1+0.2 Investigation__ | @m3 Yes | __@m1b $250,000__
- @m1c __@m1c+0.2 Letters to customers__ | @m3+0.2 Yes | __@m1d 150,000__
- @m2 __@m2+0.2 Business lost__ | @m3+0.4 Yes | __@m2b 800,000__
- @m4 __@m4+0.2 Restoring the data__ | @m5 __@m5+0.3=yellow* No__ | ((@m4b=black 400,000))
text @m3 The insurer paid __@m3+0.3 $1,200,000__
--- @m6
# The policy had __@ti2 a condition__
[left 38]
image three-copies-two-media 1:1 w=480
[right]
big @m7 Polar Inc. had to keep // __@m7b* offline backups__
list plain
- @m8 It __@m8b=yellow hadn't kept them__
- @m9 It __@m9b didn't do its half__
--- @ck
# Read the policy like __@ti3 a list of controls__
cards h=240
- @n1 ![hard-drive] Backups? ;; __@n1b Go and see them__
- @n2 ![phonecall] Told right away? ;; __@n2b In the response plan?__
- @n3 ![scale] Who is to blame? ;; __@n3b* Still Polar Inc.__
```

Here's what Polar sent to its insurer. [m1] [m1b] $250,000 for the investigation, [m1c] and [m1d] $150,000 for the letters to customers. [m2] And [m2b] $800,000 for the business that it lost. [m3] The insurer paid all three. [m4] Then there's what it cost to get the data back. Say that's another [m4b] $400,000. [m5] The insurer sent that one back. [ti1] Why? [pause 1.5] [m6] Because the policy [ti2] said that Polar had to [m7] keep [m7b] offline backups, [m8] and Polar [m8b] hadn't. [m9] So it paid for a policy, and it [m9b] didn't do its half. If you're checking a company that has one of these, [ck] read it like [ti3] a list of controls. [n1] Does it ask for backups? [n1b] Go and see them. [n2] Does it want to be told right away? [n2b] See if that's in the response plan. [n3] And remember that insurance shares the bill, and not the blame. [n3b] It's still Polar that has to answer to its customers.

## What the insurer really pays (terms)

```screen
# The limit is only __@ti1 the most it could pay__
table The word in the policy | What it means
- @u1 __@u1+0.2* Retention__ | @u1b You pay this much first, like a deductible
- @u2 __@u2+0.2* Waiting period__ | @u2b The first hours of lost income are yours
- @u3 __@u3+0.2* Sub-limit__ | @u3b A lower limit for one kind of cost, such as ransom
--- @gr
# Grizzly Inc. was __@ti2 down for 30 hours__
[left 34]
image dark-office 1:1 w=430
[right]
table Its policy | Its attack
- @v1 Retention: __@v1b $25,000__ | @v2 Costs: __@v2b $125,000__
- @v3 Waiting period: __@v3b 10 hours__ | @v4 Lost income: __@v4b $5,000 an hour__
--- @w0
# How much does __@ti3 the insurer pay__?
stack max=125000 The costs: $125,000
- @w1 dark 25000 __@w1b $25,000__ ;; Grizzly Inc.
- @w2 green 100000 __@w2b* $100,000__ ;; The insurer pays
--- @w3
# The lost income is split __@ti5 by the hour__
timeline 0..30
- @w3 span gray 0..10 Hours 1 to 10
- @w4 span green 10..30 Hours 11 to 30
table Lost income | Hours | Each hour | In all
- @w3a Grizzly Inc. | 10 | $5,000 | ((@w3b=black* $50,000))
- @w4a The insurer | 20 | $5,000 | ((@w4b* $100,000))
--- @w5
# Put __@ti6 the two parts__ together
table  | Costs | Lost income | In all
- @w5a The insurer pays | $100,000 | $100,000 | ((@w5b* $200,000))
- @w6a Grizzly Inc. pays | 25,000 | 50,000 | ((@w6=black* 75,000))
--- @xx
# Some losses are __@ti4=yellow not covered at all__
[left 38]
image torn-contract 1:1 w=480
[right]
list plain
- @x1 Acts of __@x1b war__
- @x2 An attack that began __@x2b before the policy did__
- @x3 A failure of __@x3b the power grid__
- @x4 Harm that the company did __@x4b on purpose__
```

Even a claim that's covered isn't paid in full. The limit is only [ti1] the most that the insurer could pay. Three more words decide what you get. [u1] The retention is [u1b] what you pay first, like a deductible. [u2] The waiting period is for lost income. [u2b] The first hours are yours. [u3] And a sub-limit is [u3b] a lower limit for one kind of cost, such as a ransom. [gr] Take Grizzly Inc. An attack shut it down [ti2] for 30 hours. [v1] Its retention is [v1b] $25,000, [v2] and it spent [v2b] $125,000 on experts and lawyers. [v3] Its waiting period is [v3b] 10 hours, [v4] and it lost [v4b] $5,000 an hour. [w0] So what does [ti3] the insurer pay? [w1] Of the costs, Grizzly pays [w1b] the first $25,000, [w2] and the insurer pays the other [w2b] $100,000. [w3] The lost income is split [ti5] by the hour. [w3a] The first 10 hours are Grizzly's. At $5,000 each, that's [w3b] $50,000. [w4] The insurer pays for [w4a] the other 20 hours, [w4b] and that's $100,000, too. [w5] Now put [ti6] the two together. [w5a] The insurer pays [w5b] $200,000 in all, [w6a] and Grizzly pays [w6] $75,000. [xx] And most policies leave some things out [ti4] altogether. [x1] They don't cover [x1b] acts of war, [x2] or an attack that began [x2b] before the policy did. [x3] They don't cover [x3b] a failure of the power grid, [x4] or harm that the company did [x4b] on purpose.

## Before and after (recap)

```screen
# A price first, and then the policy
[left 66]
recap
- @s1 :bug: One breach | What it's worth, times __@s1b* the share you'd lose__
- @s2 :calendar: One year | One breach, times __@s2b* how often__
- @s3 :shield: A control | Worth it if it __@s3b* saves more than it costs__
- @s4 :receipt-text: First-party | __@s4b* Your own__ bills
- @s5 :gavel: Third-party | __@s5b* Somebody else's__ claim on you
[right]
image piggybank 1:1 w=380
```

So let's put that together. [s1] For one breach, take what the thing is worth, and [s1b] the share that you'd lose. [s2] For one year, multiply that by [s2b] how often it happens. [s3] A control's worth it if it takes [s3b] more off that number than it costs. [s4] Then in the policy, first-party is [s4b] your own bills, [s5] and third-party is [s5b] what somebody else wants from you.

## Where to go next (outro)

[links] So the next time somebody asks for money so that nothing happens, ask what the nothing is worth. [next] In the next video, it's 10 o'clock on a Monday morning, and a hospital finds out that it's been robbed. From that minute, three clocks start, and they don't run out on the same day.
