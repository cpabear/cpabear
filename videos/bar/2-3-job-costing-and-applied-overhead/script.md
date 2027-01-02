---
number: 2.3
title: Job costing: an overhead rate // set before the year begins
subtitle: What a boat costs when the bills aren't in yet
bear: fishing
voice: Wren
spoken: shine
---

## A price by Friday (hook)

```screen
# Job order costing: __@ti1* every job has its own cost__
cards h=240
- @a ![canoe-shop] __@a2 A boat__ ;; Built to order
- @b ![builder] __@b2 A house__ ;; Built for one family
- @c ![report] __@c2 An audit__ ;; Done for one client
--- @cub
# What did __@ti2 this boat__ cost?
[left 42]
image no-tacking-new-stopwatch 1:1 w=440
[right]
doc Job 12 ;; One rowboat, finished March 6
- @m Direct materials | ((@m1=black $1,500))
- @l Direct labor | ((@l1=black 1,000))
- @o Overhead | __@o1=yellow ?__
--- @dec
# Some bills __@ti3=yellow are not in yet__
[left 38]
image heater 1:1 w=380
[right]
list plain
- @n1 The boat used some of __@n1b the rent__
- @n2 Some of __@n2b the heat__
- @n3 Some of __@n3b the glue__
text @n4 What will they come to? Nobody knows __@n4b=yellow until December__
```

In job order costing, [ti1] every job has its own cost. [a] A job can be [a2] a boat that somebody ordered, [b] [b2] a house, [c] or [c2] an audit. [cub] It's March, and Cub Co. has just finished [ti2] this boat. The customer wants a price by Friday. [m] Cub knows what the wood cost, [m1] $1,500, because it's on the invoices. [l] It knows what the labor cost, [l1] $1,000, because the builder wrote down the hours. [o] But what about [o1] everything else? [dec] The boat used some of [n1] [n1b] the rent, too. [n2] And some of [n2b] the heat, [n3] and [n3b] the glue. [ti3] Those bills aren't all in yet. [n4] What will they come to? Nobody knows [n4b] until December. So what did this boat cost? [title] In this video, we'll see [flow] which costs follow the boat, and [why] why Cub can't wait for the real bills. We'll [rate] set a rate, and [sheet] finish the cost sheet in March. Then we'll see [goes] where the cost goes next, and [ledger] what happens in December. Last, we'll find [cause] why the numbers don't match, and [close] clean up the difference.

## Traced or applied (flow)

```screen
# We can __@ti1 trace__ two of the three costs
[left 38]
image materials-labor-overhead 1:1 w=460
[right]
list plain
- @a __@a1b* Direct materials__, like the wood // __@a2 From a requisition with the job number on it__
- @b __@b1b* Direct labor__, like the builder // __@b2 From time tickets that name the boat__
--- @oh
# Nobody can point at __@ti2=yellow a boat's share of the rent__
[left 38]
image commercial-building-sold 1:1 w=420
[right]
list plain
- @o1 __@o1b* Overhead__ is every other cost of the workshop
- @o2 __@o2b The rent, the heat, the supervisor, the glue__
- @o3 We do not trace it. We __@o3b* apply__ it, at a rate
--- @nor
# This mix is called __@ti3* normal costing__
table A cost of making it | In normal costing
- @n1 Direct materials | @n1b __@n1c Actual__
- @n2 Direct labor | @n2b __@n2c Actual__
- @n3 Overhead | @n3b __@n3c* Applied__ at a rate
```

Every boat has its own cost sheet. Two of the costs are easy to put on it, because we can [ti1] trace them. [a] The first is [a1b] direct materials, like the wood. Somebody signs it out of the storeroom [a2] with a requisition, a form with the job number on it. [b] The second is [b1b] direct labor. [b2] The time tickets say who worked on which boat. [oh] But [o1] [o1b] overhead is every other cost of running the workshop. [o2] It's [o2b] the rent, the heat, the supervisor, and the glue. You can't walk up to a boat and [ti2] point at its share of the rent. [o3] So we don't trace it. We [o3b] apply it, at a rate. [nor] So there's a mix on the cost sheet. [n1] The materials [n1b] are [n1c] actual. [n2] The labor [n2b] is [n2c] actual. [n3] And the overhead [n3b] is [n3c] applied. That mix is called [ti3] normal costing.

## Why not wait for the real bills? (why)

```screen
# Use __@ti1 each month's real bills__, and see what happens
table Overhead | January | June
- @j1 The heat | @j1a On all day | @u1a Off
- @j2 The workshop | @j2a Almost empty | @u2a Full
- @j3 Overhead per hour | ((@j3a=black $35)) | ((@u3a=black $15))
--- @two
# __@ti2=yellow The same boat, and two costs__
[left 62]
columns h=430 $
- @j gray January's boat: // 40 hours × $35 | ((@jb=black 1400))
- @u gray June's boat: // 40 hours × $15 | ((@ub=black 600))
text @w The only difference is __@w2=yellow the month__
[right]
image canoe-rack 1:1 w=390
--- @one
# So Cub Co. sets __@ti3* one rate for the whole year__
[left 38]
image calendar 1:1 w=420
[right]
list plain
- @y1 It sets the rate __@y1b* before the year begins__
- @y2 Every month uses __@y2b the same one__
```

Why not wait, and use the real overhead? Cub could do it month by month. But look at [ti1] what that does. [j1] In January, [j1a] the heat is on all day, [j2] and [j2a] there aren't many orders. [j3] So the overhead comes to [j3a] $35 for every hour of work. In June, [u1a] there's no heating bill, [u2a] and the workshop is full. Now it's only [u3a] $15 an hour. [two] Say that a boat takes 40 hours. [j] In January, it gets [jb] $1,400 of overhead. [u] In June, it gets [ub] $600. [ti2] But it's the same boat. [w] The only difference is [w2] the month, and you can't set prices like that. [one] So Cub uses [ti3] one rate for the whole year. [y1] It sets that rate [y1b] before the year begins, [y2] and every month uses [y2b] the same one.

## The rate (rate)

```screen
# The rate is __@ti1* one estimate over another__
table On January 1, Cub Co. guesses | How much
- @e1 __@e1b Overhead__ for the year | ((@e1c=black $120,000))
- @e2 __@e2b Hours__ its builders will work | ÷ ((@e2c=black 6,000))
- (total) @e3 The __@e3b* predetermined overhead rate__ | ((@e3c $20 an hour))
--- @bas
# The bottom number is __@ti2* the base__
[left 50]
image wood-carver 1:1 w=300
[right]
list plain
- @b1 A workshop full of __@b1b people__: labor hours
- @b2 A plant full of __@b2b machines__: machine hours
- @b3 Ask what __@b3b* uses up the overhead__
--- @pct
# A base can also be __@ti3 in dollars__
eq @p1 $120,000 of overhead ÷ ((@p1b=black $150,000)) of labor cost
eq @p2 = ((@p2b **80% of labor cost**))
text @p3 A boat with __@p3b $1,000 of labor__ gets 80% of that: ((@p3c $800))
text @p4 A rate for labor hours goes with __@p4b* labor hours__, and nothing else
```

On January 1, Cub makes two guesses. [e1] It'll spend about [e1c] $120,000 on [e1b] overhead this year. [e2] And its builders will work about [e2c] 6,000 [e2b] hours. [e3] Divide, and the rate is [e3c] $20 an hour. It's called [e3b] the predetermined overhead rate, and it's [ti1] one estimate over another. [bas] The bottom number is called [ti2] the base. Why did Cub use hours? [b1] Because its workshop is full of [b1b] people, so it uses labor hours. [b2] A plant that's full of [b2b] machines would use machine hours. [b3] Ask what really [b3b] uses up the overhead. [pct] And some companies use a base [ti3] in dollars, like the cost of the labor. [p1] Say that Cub expects to pay its builders [p1b] $150,000. [p2] Then the rate is [p2b] 80% of labor cost. [p3] This boat has [p3b] $1,000 of labor, so it would get [p3c] $800. [p4] Whatever base you pick, stay with it. A rate for labor hours goes [p4b] with labor hours, and nothing else.

## Now price the boat (sheet)

```screen
# Now the cost sheet __@ti1 can be finished in March__
[left 58]
doc Job 12 ;; One rowboat, finished March 6
- @m Direct materials | ((@m1=black $1,500))
- @l Direct labor, 40 hours × $25 | ((@l1=black 1,000))
- @o Overhead, 40 hours × __@o1 $20__ | ((@o2 800))
- (total) @t Job cost | ((@t1 $3,300))
[right]
image receipts 1:1 w=380
--- @tr
# The rate is a guess, but __@ti2* the hours are real__
list
- (v@h1) @h1 The __@h1b* actual hours__ on the job: 40
- (x@h2) @h2 The hours that Cub Co. __@h2b=yellow planned__ for it
text @h3 The $800 is not __@h3b=yellow what this boat really used__
text @h4 It is __@h4b* a fair share__, and it is ready in March
```

Back to the boat. [m] It took [m1] $1,500 of materials, [l] and 40 hours of labor, at $25. That's [l1] $1,000. [o] For the overhead, take the same 40 hours, and multiply by [o1] the rate, $20. That's [o2] $800. [t] So this boat cost [t1] $3,300, and [ti1] Cub knows it on March 6. [tr] Look at which hours we used. The rate is built on guesses, but [ti2] the hours are real. [h1] You always apply the rate to [h1b] the actual hours on the job, [h2] not to the hours that somebody [h2b] planned. [h3] And be honest about what that $800 is. It isn't [h3b] what this boat really used, because nobody can know that. [h4] It's [h4b] a fair share, and it's one that we can work out in time.

## Where the cost goes next (goes)

```screen
# A boat's __@mon $3,300__ __@ti1 moves with the boat__
cards h=230
- @w1 ![canoe-repair] __@w1b* Work in process__ ;; Still being built
- @w2 ![canoe-rack] __@w2b* Finished goods__ ;; Done, and waiting
- @w3 ![commission-win] __@w3b* Cost of goods sold__ ;; Delivered to the customer
--- @ent
# Applying overhead __@ti2 puts it into the boat__
[left 64]
journal March 6, Year 1
- @x1 Dr Work in process | 800
- @x2 Cr Manufacturing overhead | 800
text @x3 The real bills go on __@x3b* the other side__ of that account
[right]
image cost-flow-bins 1:1 w=380
```

Where does [mon] the $3,300 go in the books? [ti1] It moves with the boat. [w1] While somebody's still building it, the cost sits in [w1b] work in process. [w2] When the boat is done, the cost moves to [w2b] finished goods. [w3] And when the customer takes it home, it becomes [w3b] cost of goods sold. [ent] So when Cub applies the $800, [x1] it debits work in process, and [ti2] that puts the overhead into the boat. [x2] Then it credits an account called manufacturing overhead. [x3] The real bills go on [x3b] the other side of that account, and that's how we'll check the guess.

## December (ledger)

```screen
# In December, we can see __@ti1 how good the guesses were__
[left 62]
table What Cub Co. really spent | Amount
- @g Glue and varnish | $9,000
- @s Supervisor and helpers | 40,000
- @r Rent, heat, and machines | 80,000
- (total) @tot __@tot2* Actual__ overhead | ((@tot3=black $129,000))
[right]
image books-close 1:1 w=390
--- @acc
# The two sides __@ti2=yellow do not match__
[left 58]
tacct Manufacturing overhead
- @ac left Actual | 129,000
- @ap right Applied | 124,000
- @bal left (total) Left over | 5,000
[right]
list plain
- @ap2 6,200 hours × $20 = ((@ap3=black $124,000))
- @bal2 A __@bal3* debit__ is left over: __@bal4* underapplied__
--- @mea
# What does each one __@ti3 say about the boats__?
table The balance | It is called | The boats look
- @u1 A __@u1b debit__ | @u1c __@u1d* Underapplied__ | @u1e __@u1f Too cheap__
- @v1 A __@v1b credit__ | @v1c __@v1d* Overapplied__ | @v1e __@v1f Too expensive__
```

Now it's December, and we can see [ti1] how good the guesses were. [g] Cub spent $9,000 on glue and varnish, [s] $40,000 on the supervisor and the helpers, who don't work on any one boat, [r] and $80,000 on the building, the heat, and the machines. [tot] So [tot2] the actual overhead was [tot3] $129,000. [acc] [ac] That goes on the left side of the account. [ap] On the right is what it applied to the boats. [ap2] The builders worked 6,200 hours in the end. At $20 each, that's [ap3] $124,000. So [ti2] the two sides don't match. [bal] There's $5,000 left over on the left. [bal2] The left is [bal3] the debit side, so the overhead is [bal4] underapplied. [mea] What does that [ti3] say about the boats? [u1] If [u1b] a debit is left, [u1c] [u1d] underapplied, [u1e] the boats didn't get enough overhead, so they look [u1f] too cheap. [v1] If [v1b] a credit is left, [v1c] it's [v1d] overapplied, [v1e] and the boats look [v1f] too expensive.

## Why $5,000? (cause)

```screen
# Why __@fv $5,000__? First, __@ti1 the hours__
[left 62]
stack max=130 Applied overhead
- @h1 gray 120 $120,000 ;; The plan: 6,000 hours × $20
- @h2 green 4 __@h2b $4,000__ ;; 200 more
text @h3 By itself: $4,000 __@h3b* overapplied__
[right]
image hourjar 1:1 w=360
--- @sp
# Second, __@ti2 the spending__
[left 62]
stack max=130 Actual overhead
- @a1 gray 120 $120,000 ;; The plan
- @a2 dark 9 __@a2b $9,000__ ;; Too much
text @a3 By itself: $9,000 __@a3b* underapplied__
[right]
image bills 1:1 w=380
--- @net
# The two guesses __@ti3 pull in opposite directions__
bridge h=430 $
- @d1 (start) Extra // spending | 9000
- @d2 Extra // hours | -4000
- @d3 (total) green Underapplied | ((@d3b 5000))
--- @cmp
# Compare __@ti4* actual with applied__
[left 34]
image scale 1:1 w=400
[right]
table Take $129,000, less | The answer
- (v) @c1 __@c1c* Applied__: $124,000 | ((@c1b $5,000))
- (x) @c2 __@c2c=yellow The estimate__: $120,000 | __@c2b=yellow $9,000__
```

Where did that [fv] $5,000 come from? Both of the guesses were a little off. The first one is [ti1] the hours. [h1] Cub planned on 6,000, [h2] and it worked 200 more. Every extra hour applied another $20, so the boats got [h2b] $4,000 more than planned. [h3] By itself, that would leave the overhead [h3b] overapplied. [sp] The second guess is [ti2] the spending. [a1] Cub planned to spend $120,000, [a2] and it spent [a2b] $9,000 more. [a3] By itself, that would leave it [a3b] underapplied. [net] So the two [ti3] pull in opposite directions. [d1] Start with the $9,000 of extra spending, [d2] and take away the $4,000 that the extra hours brought in. [d3] That leaves [d3b] $5,000, underapplied. [cmp] So always compare [ti4] actual with applied. [c1] $129,000, less [c1c] the $124,000 that was applied, [c1b] is $5,000. [c2] If you get [c2b] $9,000 here, you compared with [c2c] the estimate.

## Closing it (close)

```screen
# A small balance goes __@ti1 straight to cost of goods sold__
[left 64]
journal December 31, Year 1
- @c1 Dr Cost of goods sold | 5,000
- @c2 Cr Manufacturing overhead | 5,000
text @c3 Cost of goods sold goes __@c3b up__, so income goes __@c3c=yellow down__
[right]
image boat 1:1 w=380
--- @big
# A big balance goes __@ti2 wherever the overhead went__
cards h=200
- @s1 ![canoe-repair] __@s1b* 10%__ ;; In work in process
- @s2 ![canoe-rack] __@s2b* 20%__ ;; In finished goods
- @s3 ![commission-win] __@s3b* 70%__ ;; In cost of goods sold
text @s4 Boats in all three places __@s4b=yellow look too cheap__, so all three get a share
--- @pro
# So __@ti3* share out__ the $5,000
journal December 31, Year 1
- @p1 Dr Work in process, 10% | 500
- @p2 Dr Finished goods, 20% | 1,000
- @p3 Dr Cost of goods sold, 70% | 3,500
- @p4 Cr Manufacturing overhead | 5,000
text @p5 This year's income goes down by only __@p5b $3,500__
```

The overhead account has to end the year at zero. If the balance is small, which is the usual case, [c1] you add it [ti1] straight to cost of goods sold, because most of those boats have been sold already. [c2] The credit clears out the overhead account. [c3] So underapplied overhead makes cost of goods sold [c3b] go up, and income [c3c] go down. Overapplied does the opposite. [big] If the balance is material, big enough to matter, that isn't fair. You send it [ti2] wherever the overhead went. So look at where the applied overhead is now. [s1] [s1b] 10% is in boats that Cub is still building, [s2] [s2b] 20% is in finished boats that it hasn't sold, [s3] and [s3b] 70% is in cost of goods sold. [s4] The boats in all three places [s4b] look too cheap, so each place gets a share. [pro] [ti3] Share out the $5,000. [p1] $500 goes to work in process, [p2] $1,000 to finished goods, [p3] and $3,500 to cost of goods sold. [p4] The account is back at zero. [p5] And this year's income goes down by [p5b] only $3,500. The rest waits in inventory until those boats are sold.

## The whole year (recap)

```screen
# What is __@ti1 estimated__, and what is __@ti2 actual__?
recap
- @r1 :percent: The rate | @r1b __@r1c* Estimated cost ÷ estimated base__
- @r2 :hammer: Applied | @r2b The rate × __@r2c* actual hours__
- @r3 :trending-up: Actual above applied | @r3b __@r3c* Underapplied__: raises cost of goods sold
- @r4 :trending-down: Applied above actual | @r4b __@r4c* Overapplied__: lowers it
- @r5 :scale: Small balance | @r5b To __@r5c* cost of goods sold__
- @r6 :split: Material balance | @r6b __@r6c* Shared__ with the two inventories
```

Most mistakes here come from mixing up what's [ti1] estimated and what's [ti2] actual. [r1] The rate [r1b] is [r1c] estimate over estimate. [r2] What you apply [r2b] is that rate, times [r2c] the actual hours. [r3] If you spent more than you applied, [r3b] it's [r3c] underapplied, and cost of goods sold goes up. [r4] If you applied more than you spent, [r4b] it's [r4c] overapplied, and it goes down. [r5] A small balance [r5b] goes straight to [r5c] cost of goods sold. [r6] A material one [r6b] is [r6c] shared with the inventories.

## Where to go next (outro)

[links] So a cost that you know in March beats a perfect one in December, as long as you clean up the difference. [next] In the next video, there's no single boat to follow. It's paint, by the gallon, and some of it is only half finished.
