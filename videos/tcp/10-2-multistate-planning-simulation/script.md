---
number: 10.2
title: Moving a team // to another state
subtitle: One company, three states, and what a plan is really worth
bear: globe
voice: Reece
spoken: shine
links: Tax Planning for C Corporations: the chapter, its practice questions, and a simulation
---

## A move that looks easy (hook)

```screen
# A new state can __@a0 tax your income__
[left 38]
image moving 1:1 w=500
[right]
big @a1 A company sends people to work __@a1b in a new state__
list plain
- @a2 That state may start to tax __@a2b its income__
- @a3 And the old states may tax it __@a3b* less__
--- @br
# Bruin Washers Inc. makes __@b0 washing machines__ for hotels
[left 38]
image big-washer 1:1 w=500
[right]
big @b1 It has a repair team __@b1b in State A__
list plain
- @b2 A broken machine in State C __@b2b comes all the way back__
- @b3 The freight costs __@b3b $60,000 a year__
- @b4 So why not __@b4b* move the team to State C__?
--- @me
# This is the page we will __@m0 fill in__
[left 62]
doc What the move is worth ;; Bruin Washers Inc., one year
- (hl@m1b) @m1 Freight | $60,000
- (hl@m2b) @m2 State taxes today | ?
- (hl@m3b) @m3 State taxes after | ?
- (hl@m4b) @m4 Better off, or worse off | ?
[right]
image tax-adviser-maps-route 1:1 w=420
```

When a company sends people to work [a1] [a1b] in a new state, [a2] that state may start to [a0] tax [a2b] its income. [a3] And the old states may start to tax it [a3b] less. So state taxes belong in the plan. [br] Bruin makes [b0] washing machines for hotels, very big ones. [b1] It has a repair team [b1b] in State A. [b2] When a machine breaks in State C, [b2b] it goes all the way back to the team, [b3] and that freight costs [b3b] $60,000 a year. [b4] So why not [b4b] move the team to State C? [me] Here's the page that we'll [m0] fill in. [m1] The move saves [m1b] $60,000 of freight, and we know that already. [m2] We need the state income taxes [m2b] today, [m3] and the same taxes [m3b] after the move. We'll do today first, because we can use most of that work again. [m4] Then we'll know if Bruin is [m4b] better off. [title] So first, we'll see [nexus] which states can tax Bruin. We'll find [sales] State A's share, [avg] State B's share, and [today] today's tax. Then we'll [move] move the team, [after] work out the tax again, and [memo] finish the page. At the end, we'll [whatif] change one rule, and the answer flips.

## Which states can tax the company (nexus)

```screen
# Two states can tax it __@c0 for sure__
buckets h=300
- @c1 ![factory] State A ;; The factory // __@c1b* and the head office__
- @c2 ![warehouse] State B ;; A warehouse // __@c2b* and four workers__
- @c3 ![salesperson] State C ;; One salesperson, // __@c3b=yellow* who only visits__
--- @ow
# State C's own rule __@d0 says yes__
[left 38]
image beach-hotel 1:1 w=480
[right]
big @d1 Hotels there buy __@d1b $3,000,000__ a year
list plain
- @d2 State C's line is __@d2b $1,000,000 of sales__
- @d3 Over the line, it __@d3b wants a tax return__
- @d4 Even with __@d4b* no office and no workers__ there
--- @fe
# A federal law __@e0 says no__
[left 46]
image pl86272-border w=640
[right]
big @e1 Public Law 86-272 __@e1b protects a seller of goods__
list plain
- @e2 It only __@e2b asks for orders__ in the state
- @e3 The orders are __@e3b approved and shipped__ from outside
- @e4 Then the state __@e4b=yellow* can't tax its income__
```

A state can tax a company only if the two are connected, and that connection is called nexus. Two states have it [c0] for sure. [c1] State A has the factory [c1b] and the head office. [c2] State B has a warehouse [c2b] and four workers. [c3] And State C? Bruin has one salesperson, [c3b] who only visits. [ow] State C's own rule [d0] says yes. [d1] Hotels there buy [d1b] $3 million of machines a year. [d2] The state's line is [d2b] $1 million of sales. [d3] Go over it, and the state [d3b] wants a tax return, [d4] even with [d4b] no office and no workers there. But there's [fe] a federal law that comes first, and it [e0] says no. [e1] It's Public Law {86-272|eighty-six, two seventy-two}, and it [e1b] protects a company that sells goods. [e2] If all it does in a state is [e2b] ask for orders, [e3] and they're [e3b] approved and shipped from somewhere else, [e4] the state [e4b] can't tax its income. That's Bruin in State C. So today, two states tax its income, not three.

## State A's share (sales)

```screen
# State A looks __@f0 only at sales__
text @f1 Bruin Washers Inc. earned __@f1b $4,000,000__ from its washing machines
stack max=10 Where it sold $10,000,000 of them
- @f2 gray 2 $2,000,000 ;; @f2 State A
- @f3 gray 3 $3,000,000 ;; @f3 State C
- @f4 gray 5 $5,000,000 ;; @f4 State B
text @f5 A sale counts __@f5b* where the machine is delivered__
--- @th
# State A takes back __@g0 State C's sales__
big @g1 The throwback rule
list plain
- @g2 The sale was shipped __@g2b from State A__
- @g3 The state it went to __@g3b can't tax the seller__
- @g4 So it counts __@g4b* as a State A sale__
stack max=10 With the throwback rule
- @g5 green 2 $2,000,000 ;; @g5 State A
- @g6 green 3 $3,000,000 ;; @g6 State C, thrown back
- @g7 gray 5 $5,000,000 ;; @g7 State B
--- @ha
# State A's share is __@h0 half__
eq @h1 $2,000,000 | @h2 + $3,000,000 | @h3 = $5,000,000
eq @h4 $5,000,000 | @h4b ÷ $10,000,000 | @h5 = ((@h5b=black 50%))
eq @h6 $4,000,000 | @h6b × 50% | @h7 = ((@h7b $2,000,000))
small @h6 The business income, and State A's share of it
--- @ot
# A few states __@ot0 throw it out__ instead
text @ot1 The sale is __@ot1b taken out of the total__, and added to no state
table State A, if its rule were | Its sales | The total | Share
- @ot2 Throwback | $5,000,000 | $10,000,000 | 50%
- @ot3 Throwout | @ot3b $2,000,000 | @ot3c __@ot3d* $7,000,000__ | @ot4 ((@ot4b=black About 29%))
```

Now, how much does each state get to tax? [f1] Bruin earned [f1b] $4 million from its washing machines, and the states share that. Each one has its own formula. State A looks [f0] only at sales. This year, Bruin sold $10 million of machines. [f2] $2 million went to hotels in State A, [f3] $3 million to State C, [f4] and $5 million to State B. [f5] For goods, what counts is [f5b] where the machine is delivered. So you'd think State A gets 2 out of 10. [th] But it also takes back [g0] State C's sales. [g1] That's the throwback rule, and not every state has one. It asks two things. [g2] Were the machines shipped [g2b] from State A? Yes. [g3] And is the state they went to [g3b] unable to tax the seller? That's State C today. [g4] So the sale is thrown back, and it counts [g4b] as a State A sale. [g5] [g6] [g7] Look at the green part now. [ha] It's [h1] $2 million, [h2] plus $3 million, [h3] so $5 million. [h4] Put that over [h4b] the whole $10 million, [h5] and it's [h5b] 50%. State A's share is [h0] half. [h6] [h6b] And half of the $4 million [h7] is [h7b] $2 million. [ot] You may also see a state that [ot0] throws the sale out. [ot1] That takes it [ot1b] out of the total, and no state gets to add it. [ot2] So throwback gave State A 50%. [ot3] With throwout, it would have [ot3b] its own $2 million, [ot3c] but out of [ot3d] $7 million, not 10. [ot4] That's [ot4b] about 29%. But State A's rule is throwback, so it's 50%.

## State B's share (avg)

```screen
# State B averages __@i0 three things__
buckets h=300
- @i1 ![delivery-truck] Sales ;; What is delivered __@i1b* there__
- @i2 ![three-workers] Payroll ;; What it pays people // __@i2b* who work there__
- @i3 ![warehouse] Property ;; What it owns // __@i3b* and rents there__
--- @re
# Rent counts __@j0 eight times__
[left 38]
image warehouse 1:1 w=460
[right]
list plain
- @j1 The warehouse is rented, for __@j1b $50,000 a year__
- @j2 So multiply by 8: it counts as __@j2b* $400,000__
- @j3 What a company owns counts at __@j3b what it cost__
eq @j4 $400,000 | @j5 ÷ $8,000,000 | @j6 = ((@j6b 5%))
small @j5 The company's property everywhere is $8,000,000.
--- @av
# State B's share is __@k0 a quarter__
table What it counts | State B | Everywhere | Share
- @k1 Sales | $5,000,000 | $10,000,000 | @k1b 50%
- @k2 Payroll | 400,000 | 2,000,000 | @k2b 20%
- @k3 Property | 400,000 | 8,000,000 | @k3b 5%
- (total) @k4 Add them, and divide by 3 | | | @k4b ((@k4c 25%))
eq @k5 $4,000,000 | @k5b × 25% | @k6 = ((@k6b $1,000,000))
```

State B does it the old way. It averages [i0] three things. [i1] First, sales, meaning what's delivered [i1b] there. [i2] Then payroll, for the people [i2b] who work there. [i3] And property, whatever the company owns, [i3b] and whatever it rents there. Property needs one extra step. [re] [j1] Bruin rents that warehouse, for [j1b] $50,000 a year. Rent counts [j0] eight times, [j2] so this is [j2b] $400,000 of property. [j3] If Bruin owned it, you'd use [j3b] what it cost. [j4] Put that over [j5] $8 million, which is all of Bruin's property, [j6] and you get [j6b] 5%. [av] Now line up all three. [k1] Sales are 5 million out of 10, [k1b] so 50%. [k2] Payroll is $400,000 out of 2 million, [k2b] 20%. [k3] And property is [k3b] 5%. [k4] Add them up, [k4b] divide by 3, and it's [k4c] 25%. So State B's share is [k0] a quarter. [k5] [k5b] And a quarter of the $4 million [k6] is [k6b] $1 million.

## The tax today (today)

```screen
# One piece of income __@l0 is not shared__
[left 38]
image bond 1:1 w=440
[right]
big @l1 Bruin Washers Inc. also earned __@l1b $100,000 of interest__
list plain
- @l2 It comes from bonds that are __@l2b only an investment__
- @l3 So it's __@l3b nonbusiness income__
- @l4 All of it goes to __@l4b* State A, its home state__
--- @ta
# Turn the shares __@ta0 into tax__
table Today | State A | State B
- @n1 Its share of the $4,000,000 | @n1b $2,000,000 | @n1c $1,000,000
- @n2 Interest | @n2b 100,000 | @n2c 0
- (total) @n3 Taxed | @n3b $2,100,000 | @n3c $1,000,000
- @n4 The state's rate | @n4b × 5% | @n4c × 6%
- (double) @n5 Tax | @n5b ((@n5d=black $105,000)) | @n5c ((@n5e=black $60,000))
--- @fb
# That fills in __@n0 the first blank__
[left 62]
doc What the move is worth ;; Bruin Washers Inc., one year
- Freight | $60,000
- (hl@n7b) @n7 State taxes today | $165,000
- State taxes after | ?
- Better off, or worse off | ?
[right]
eq @n6 $105,000 | @n6b + $60,000
text @n8 State C __@n8b=yellow* gets nothing__
```

One piece of income [l0] isn't shared. [l1] Bruin also earned [l1b] $100,000 of interest. [l2] It comes from bonds that are [l2b] only an investment. [l3] So that's [l3b] nonbusiness income. Don't put it through the formula. [l4] All of it goes to [l4b] State A, because Bruin is run from there. [ta] Now we can turn the shares [ta0] into tax. [n1] State A has [n1b] $2 million, and State B has [n1c] $1 million. [n2] Then add the interest, [n2b] but only to State A. [n2c] [n3] So State A taxes [n3b] $2.1 million, and State B [n3c] $1 million. [n4] State A's rate is [n4b] 5%, and State B's is [n4c] 6%. [n5] That makes [n5b] [n5d] $105,000 for State A, and [n5c] [n5e] $60,000 for State B. [fb] So let's go back to our page. [n6] Add those two [n6b] together, [n7] and today's tax is [n7b] $165,000. That's [n0] the first blank filled in. [n8] And for now, State C [n8b] gets nothing, because all that Bruin does there is ask for orders.

## The team moves (move)

```screen
# Fixing is __@o0 not asking for orders__
[left 38]
image warranty-fix 1:1 w=480
[right]
big @o1 Now five people __@o1b repair machines in State C__
list plain
- @o2 The federal law covers __@o2b only asking for orders__
- @o3 So Bruin Washers Inc. __@o3b=yellow* loses its protection__
- @o4 And State C can tax __@o4b* its income__
--- @fl
# Flying them in __@p0 would not help__
table Where the team lives | What it does in State C | Can State C tax the income?
- @p1 In State C | @p1b Repairs | @p1c __@p1d=yellow* Yes__
- @p2 In State A, and flies in | @p2b Repairs | @p2c __@p2d=yellow* Yes__
text @p3 Look at __@p3b* what people do there__, not at where they live
--- @pa
# Their pay __@q0 changes nothing__
text @q1 The five of them earn __@q1b $350,000__
table State | What its formula counts | Does the pay matter?
- @q2 State A | Only sales | @q2b __@q2c No__
- @q3 State C | Only sales | @q3b __@q3c No__
- @q4 State B | Sales, payroll, property | @q4b __@q4c No, they never worked there__
--- @sv
# What if it __@sv0 charges for repairs__?
[left 38]
image register 1:1 w=460
[right]
big @sv1 Then the company is also __@sv1b selling a service__
list plain
- @sv2 Most states count it __@sv2b where the customer is__
- @sv3 An older rule counts it __@sv3b where most of the work is done__
- @sv4 Here, both are __@sv4b* State C__
```

Now move the team. [o1] Five people [o1b] repair machines in State C. And [o0] fixing a machine isn't asking for an order. [o2] The federal law covers [o2b] only asking for orders, [o3] so Bruin [o3b] loses its protection there. [o4] From now on, State C can tax [o4b] its income. Could Bruin get around that? [fl] Look at it two ways. [p1] If the team lives in State C, [p1b] it does repairs there, [p1c] so the answer is [p1d] yes. State C can tax the income. [p2] Now say that the team stays in State A, and only flies in when a machine breaks. [p2b] It still does repairs in State C, [p2c] so it's [p2d] yes again. [p0] Flying them in wouldn't help. [p3] Look at [p3b] what people do in a state, not at where they live. [pa] Now, what about their pay? [q1] The five of them earn [q1b] $350,000, and that goes from State A to State C. But [q2] State A counts only sales, [q2b] [q2c] so it doesn't matter there. [q3] State C does the same. [q3b] [q3c] [q4] State B does count payroll. [q4b] But [q4c] the team never worked there, and Bruin's total payroll is the same as before. So their pay [q0] changes nothing. These repairs are free. But [sv] what if Bruin [sv0] charged for them? [sv1] Then it's also [sv1b] selling a service, and a service isn't delivered like a machine. [sv2] Most states count that sale [sv2b] where the customer is. [sv3] An older rule counts it [sv3b] where most of the work is done. [sv4] Here, both of those are [sv4b] State C.

## The tax after the move (after)

```screen
# State C's sales __@r0 stay in State C__
stack max=10 The same $10,000,000 of machines
- @r1 gray 2 $2,000,000 ;; @r1 State A
- @r2 green 3 $3,000,000 ;; @r2 State C
- @r3 gray 5 $5,000,000 ;; @r3 State B
text @r4 State C can tax the company now, so __@r4b* nothing is thrown back__
--- @sh
# State A's share __@sh0 goes down__
table The share | State A | State C | State B
- @r5 Today | 50% | None | 25%
- @r6 After the move | @r6b __@r6c* 20%__ | @r7 __@r7b* 30%__ | @r8 __@r8b* 25%__
--- @tb
# Now turn the new shares __@s0 into tax__
table After | State A | State C | State B
- @s1 Its share of the $4,000,000 | @s1b $800,000 | @s1c $1,200,000 | @s1d $1,000,000
- @s2 Interest | @s2b 100,000 | @s2b 0 | @s2b 0
- (total) @s3 Taxed | @s3b $900,000 | @s3b $1,200,000 | @s3b $1,000,000
- @s4 The state's rate | @s4b × 5% | @s4c × 8% | @s4d × 6%
- (double) @s5 Tax | @s5b $45,000 | @s5c $96,000 | @s5d $60,000
--- @cm
# State A lost less than __@cm0 State C gained__
cap @s8 Today: $165,000
stack max=201
- @s8a gray 105 $105,000 ;; @s8a State A
- @s8b gray 60 $60,000 ;; @s8b State B
cap @s7 After the move: __@s7b $201,000__
stack max=201
- @s9a gray 45 $45,000 ;; @s9a State A
- @s9b green 96 $96,000 ;; @s9b State C
- @s9c gray 60 $60,000 ;; @s9c State B
```

So do the shares again. Bruin sells [r1] the same [r2] $10 million [r3] as before. But look at the green part. [r4] State C can tax Bruin now, so [r4b] nothing is thrown back. Those sales [r0] stay in State C. [sh] [r5] Today, State A has half, State C has none, and State B has a quarter. [r6] After the move, State A's share [sh0] goes down. It's only 2 out of 10 now, [r6b] [r6c] so 20%. [r7] State C also looks only at sales, so it gets 3 out of 10, [r7b] 30%. [r8] And State B's numbers are the same, [r8b] so it's still 25%. [tb] Turn those shares [s0] into tax. [s1] 20% of the $4 million is [s1b] $800,000. 30% is [s1c] $1.2 million. And State B still has [s1d] $1 million. [s2] The interest still goes [s2b] to State A, [s3] so that's [s3b] $900,000. [s4] Now the rates. State A's is [s4b] 5%, State C's is [s4c] 8%, and State B's is [s4d] 6%. [s5] That's [s5b] $45,000 for State A, [s5c] $96,000 for State C, and [s5d] $60,000 for State B, the same as before. [cm] Put the two years next to each other. [s8] Today, it's [s8a] $105,000 [s8b] and $60,000, so $165,000. [s7] After the move, it's [s9a] $45,000, [s9b] $96,000, [s9c] and $60,000. That's [s7b] $201,000. State A lost $60,000 of tax, and [cm0] State C gained $96,000.

## Is the move worth it? (memo)

```screen
# Check it with __@t0 the rates__
text @t1 Only one piece of income __@t1b moved: $1,200,000__
list plain
- @t2 State A was taxing it at __@t2b 5%__, because of the throwback
- @t3 Now State C taxes it at __@t3b 8%__
eq @t4 $1,200,000 | @t4b × (8% - 5%) | @t5 = ((@t5b $36,000 more))
text @t6 And $201,000 - $165,000 __@t6b* is $36,000, too__
--- @fi
# The finished page says __@u0 yes__
[left 62]
doc What the move is worth ;; Bruin Washers Inc., one year
- (hl@u1b) @u1 Freight | $60,000
- (hl@u2b) @u2 State taxes today | $165,000
- (hl@u3b) @u3 State taxes after | $201,000
- (hl@u4b) @u4 More state tax | (36,000)
- (total) (hl@u5b) @u5 Better off | $24,000
[right]
image tax-adviser-maps-route 1:1 w=420
```

Here's a quick way to check that. [t1] Only one piece of income [t1b] moved, the $1.2 million from State C's sales. [t2] State A was taxing it at [t2b] 5%, because of the throwback. [t3] Now State C taxes it at [t3b] 8%. [t4] So use [t0] the rates. [t4b] It's 3% more on $1.2 million, [t5] and that's [t5b] $36,000. [t6] The two totals [t6b] give you the same number. [fi] Now finish the page. [u1] The move saves [u1b] $60,000 of freight. [u2] The state taxes go from [u2b] $165,000 [u3] up to [u3b] $201,000. [u4] So [u4b] $36,000 of the savings goes to tax. [u5] And Bruin is still [u5b] $24,000 better off every year. So the answer is [u0] yes. But it's a lot less than the $60,000 that it looked like.

## Without the throwback rule (whatif)

```screen
# Now State A has __@v0 no throwback rule__
table Tax on State C's $1,200,000 | Today | After the move | The move costs
- @v1 With a throwback rule | @v1b $60,000 | @v1c $96,000 | @v1d $36,000
- @v2 With no throwback rule | @v2b __@v2e=yellow* $0__ | @v2c $96,000 | @v2d ((@v2f $96,000))
text @v3 Today, __@v3b* no state would tax__ that income at all
--- @lo
# Then the move __@w0=yellow loses money__
[left 38]
image signpost 1:1 w=460
[right]
eq @w1 $60,000 | @w2 - $96,000 | @w3 = ((@w3b=black -$36,000))
small @w1 The freight it saves, and the new tax
list plain
- @w4 The same team, and __@w4b the same machines__
- @w5 But __@w5b* one rule in State A__ changed the answer
```

Now let's change one rule. Say that State A has [v0] no throwback rule. [v1] With the rule, State C's $1.2 million costs [v1b] $60,000 today. After the move, it costs [v1c] $96,000, [v1d] so $36,000 more. That's what we just did. [v2] But with no throwback rule, State A can't touch that income, and State C can't either. [v3] So today, [v3b] no state taxes it at all. [v2b] The tax is [v2e] zero. After the move, it's [v2c] $96,000, [v2d] and [v2f] all of that is new. [lo] [w1] So Bruin saves $60,000, [w2] pays $96,000, [w3] and ends up [w3b] $36,000 behind. The move [w0] loses money. [w4] It's the same team, and [w4b] the same machines. [w5] But [w5b] one rule in State A changed the answer.

## All of it on one screen (recap)

```screen
# For any plan __@z0 that crosses a state line__
recap
- @x1 :briefcase: The work | @x1b Asking for orders is protected, and __@x1c* fixing is not__
- @x2 :truck: The sales | @x2b If the other state can't tax you, __@x2c* look for a throwback rule__
- @x3 :map: The formula | @x3b People and buildings matter __@x3c* only if it counts them__
- @x4 :piggy-bank: Investments | @x4b They go to one state, and __@x4c* never through the formula__
- @x5 :scale: The answer | @x5b Compare the tax __@x5c* before and after__, then the savings
```

So here's what to do with any plan [z0] that crosses a state line. [x1] First, look at the work that people do there. [x1b] Asking for orders is protected, and [x1c] fixing isn't. [x2] Then follow the sales. [x2b] If they go to a state that can't tax you, [x2c] look for a throwback rule in the state they came from. [x3] Check what each formula counts. [x3b] People and buildings matter [x3c] only if it counts them. [x4] Take out the investments. [x4b] They go to one state, and [x4c] never through the formula. [x5] And for the answer, [x5b] compare the tax [x5c] before and after, and only then look at what the move saves.

## Where to go next (outro)

[links] So a plan can save money and still raise the tax, and you need both numbers to know if it's worth it. [next] In the next video, a company makes most of its money at the end of the year, but the IRS wants a payment in April. We'll work out how small that payment can be. [date] See you there.
