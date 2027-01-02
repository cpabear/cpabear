---
number: 4.5
title: Distribute a bankrupt // company's assets
subtitle: Who gets every dollar, and who gets only cents
bear: pie
voice: Boyd
spoken: shine
links: Debtor-Creditor Relationships: the chapter, its practice questions, and a simulation
---

## Who gets paid, and how much (hook)

```screen
# Who gets paid when a company __@ti1 goes bankrupt__?
[left 38]
image last-slice 1:1 w=490
[right]
big @h1 Somebody hands out __@h1b* what is left__
list plain
- @h2 The law says who is paid first: // __@h2b* priority__
- @h3 Some get __@h3b every dollar__
- @h4 And some get __@h4b=yellow* only cents__
--- @leh
# What did __@ti2 Lehman Brothers__ pay?
logo lehman-brothers
[left 38]
image bank 1:1 w=480
[right]
list plain
- @l1 It filed under Chapter 11 // in __@l1b September 2008__
- @l2 A group at the parent company: // __@l2b general unsecured creditors__
- @l3 By June 2025, they had gotten // __@l3b* about 44 cents__ on the dollar
small Lehman Brothers Holdings Inc., Form 8-K, // report as of June 30, 2025
--- @sun
# __@ti3 Sun Bear Canoes Inc.__ cannot pay everybody
stack @o1 max=290000 What it owes
- @o1 gray 290000 __@o1b $290,000__ ;; To its bank, its workers, its customers, its suppliers, and more
stack @c1 max=290000 What there is to hand out
- @c1 green 162000 __@c1b* $162,000__
- @c2 (hatch) 128000 __@c2b=yellow $128,000__ ;; Nobody gets this
```

Who gets paid when a company [ti1] goes bankrupt? [h1] Somebody has to hand out [h1b] what's left, and there's hardly ever enough. [h2] So the law says who is paid first, and that's called [h2b] priority. [h3] Some people get [h3b] every dollar that they're owed. [h4] And some [h4b] get only cents. [leh] Take [ti2] Lehman Brothers, the investment bank. [l1] It filed under Chapter 11 [l1b] in September 2008. [l2] At the parent company, there's a group called [l2b] the general unsecured creditors. That means that they have no collateral, and no priority either. [l3] By June 2025, they had gotten [l3b] about 44 cents for each dollar that they were owed. [sun] Our company is a lot smaller. [ti3] Sun Bear Canoes owes [o1] [o1b] $290,000, to its bank, its workers, its customers, its suppliers, and more. [c1] There's [c1b] $162,000 to hand out. [c2] So [c2b] $128,000 will never be paid. Who goes without? [title] In this video, we'll hand out all of it. We'll start with [order] the order of the work, [pot] the bank and the pot, and [line] the line. Then come [wages] the workers, [health] their health plan, and [deposits] customers who paid in advance. At the end, we'll [rest] share what's left, [done] check that every dollar went somewhere, and see [short] what happens if there's even less.

## The order of the work (order)

```screen
# On June 30, 2026, __@ti1=yellow it closed its doors__
[left 40]
image canoe-shop 1:1 w=520
[right]
list plain
- @a1 Sun Bear Canoes Inc. made __@a1b canoes and kayaks__
- @a2 The day it closed, // it filed under __@a2b* Chapter 7__
- @a3 So a trustee sells what is left, // and __@a3b pays it out__
--- @st
# There are __@ti2 four steps__
list numbers
- @s1 __@s1b* The bank__ ;; @s1c It has collateral
- @s2 __@s2b* The pot__ ;; @s2c The money for everybody else
- @s3 __@s3b* The line__ ;; @s3c Everybody with priority is paid in full
- @s4 __@s4b* What is left__ ;; @s4c Everybody else shares it, at one rate
text @s5 The rate comes __@s5b* last__: it depends on everybody paid before
```

Sun Bear made [a1] [a1b] canoes and kayaks. On June 30, 2026, [ti1] it closed its doors, [a2] and the same day, it filed under [a2b] Chapter 7. [a3] So a trustee sells what's left, and [a3b] pays it out. [st] That takes [ti2] four steps. [s1] First comes [s1b] the bank, [s1c] because it has collateral. [s2] Next, you add up [s2b] the pot, [s2c] which is the money for everybody else. [s3] Then you go down [s3b] the line, [s3c] and pay everybody who has priority, in full. [s4] And last, you see [s4b] what's left, [s4c] and everybody else shares it, all at one rate. [s5] The rate comes [s5b] last, because it depends on how much is left after everybody before.

## The bank, and the pot (pot)

```screen
# The bank starts with __@ti1* its collateral__
[left 38]
image canoe-machine 1:1 w=500
[right]
list plain
- @b1 The bank is owed __@b1b=black $90,000__
- @b2 The machines were its collateral, // and sold for __@b2b* $60,000__
- @b3 The bank gets __@b3b all of that__
- @b4 The other __@b4b=black $30,000__ // has nothing behind it
- @b5 So it waits at __@b5b=yellow* the end of the line__
--- @sis
# The president's sister __@ti2=yellow was paid in full__
[left 38]
image offer 1:1 w=450
[right]
list plain
- @d2 She had lent it __@d2b=black $30,000__, // with no collateral
- @d6 It paid her back: __@d6b all of it__
- @d7 It already owed // __@d7b=yellow more than it owned__
--- @clk
# So that payment __@ti4* comes back__
timeline pad=0 -400..30
- @d1 -243 w=360 __@d1b October 30, 2025__ ;; The sister is repaid
- @d0 0 w=220 June 30, 2026 ;; It files
- @d4 span row=2 gray -365..0 __@d4b* 1 year, for an insider__
- @d3 span green -90..0 90 days
list plain
- @d5 It is called __@d5b* a preference__
- @d8 She gives back the $30,000, // and __@d8b waits in line__ for it
--- @cash
# How much is __@ti3 in the pot__?
bridge h=390 $
- @e1 (start) Canoes, // sold | ((@e1b 64,000))
- @e2 In the // bank account | ((@e2b +8,000))
- @e3 Taken // back | ((@e3b +30,000))
- @e4 (total) The pot | ((@e4b 102,000))
text @e5 The $60,000 from the machines __@e5b=yellow is not in the pot__
```

So start with the bank, and [ti1] its collateral. [b1] The bank is owed [b1b] $90,000. [b2] Sun Bear's machines were its collateral, and they sold for [b2b] $60,000. [b3] The bank gets [b3b] all of that. [b4] But the other [b4b] $30,000 has nothing behind it. [b5] For that part, the bank waits at [b5b] the end of the line. [sis] Now for the pot. Before you add it up, see if any money comes back. Last year, Sun Bear repaid a loan to its president's sister. [d2] She had lent it [d2b] $30,000, with no collateral. [d6] And she got [d6b] all of it back. [d7] But by then, the company already owed [d7b] more than it owned. [ti2] So she was paid in full, and the others will get only a part. That isn't fair. [clk] When was it? [d1] On [d1b] October 30, 2025, [d0] eight months before the company filed. [d3] For most creditors, a trustee can look back only 90 days. [d4] But she's an insider, somebody close to the people in charge, so for her, it's [d4b] a year. [d5] A payment like this is called [d5b] a preference, [ti4] and it comes back. [d8] She has to give back the $30,000, and then [d8b] wait in line for it, like the others. [cash] So how much is [ti3] in the pot? [e1] The canoes brought in [e1b] $64,000. [e2] There was [e2b] $8,000 in the bank account. [e3] The sister gives back [e3b] $30,000. [e4] That makes [e4b] $102,000. [e5] The money from the machines [e5b] isn't in there, because the bank already has it.

## Who stands where (line)

```screen
# Each group is paid __@ti1* in full__ before the next
table Place in line | In plain words | Here?
- @n1 1. Domestic support | Alimony and child support | @n1b No
- @n2 2. Administrative expenses | The cost of the case | @n2b __@n2c* Yes__
- @n3 3. Gap claims | New debts, if creditors filed | @n3b No
- @n4 4. Wages | Pay for recent work | @n4b __@n4c* Yes__
- @n5 5. Benefit plans | Health and pension plans | @n5b __@n5c* Yes__
--- @lin
# The second half of __@ti2 the line__
table Place in line | In plain words | Here?
- @n6 6. Grain farmers, fishermen | For their crop or their catch | @n6b No
- @n7 7. Consumer deposits | People who paid in advance | @n7b __@n7c* Yes__
- @n8 8. Taxes | Recent ones | @n8b __@n8c* Yes__
- @n9 9. Injuries | From drunk driving | @n9b No
- @n10 10. General claims | __@n10b=yellow Everybody else__ | @n10c __@n10d* Yes__
```

Here's the line. Each group is paid [ti1] in full before the next one gets anything. [n1] First comes domestic support, which is alimony and child support. [n1b] A company doesn't owe any. [n2] Second are administrative expenses. That's the cost of the case, [n2b] [n2c] like the trustee's fee. [n3] Third are gap claims: new debts from after the filing, but only when the creditors filed the case. [n3b] Here, the company did. [n4] Fourth are wages, [n4b] [n4c] for recent work. [n5] Fifth are benefit plans, [n5b] [n5c] like a health plan. [lin] Then comes [ti2] the second half. [n6] Sixth are grain farmers and fishermen, [n6b] and there aren't any here. [n7] Seventh are consumer deposits. Those are [n7b] [n7c] people who paid in advance, and never got their canoe. [n8] Eighth are taxes, [n8b] [n8c] the recent ones. [n9] Ninth are people who were hurt by a drunk driver. [n9b] Again, there's nobody here. [n10] And at the very end is [n10b] everybody else, [n10c] [n10d] with general unsecured claims.

## The people who worked there (wages)

```screen
# __@ti1 Three people__ are waiting for their pay
[left 48]
image three-workers 3:2 w=660 | @nin Nina | @oma Omar | @pia Pia
[right]
list plain
- @nin+0.3 __@nin2* Nina__ ran the office
- @oma+0.3 __@oma2* Omar__ built the canoes
- @pia+0.3 __@pia2* Pia__ left last year
--- @wr
# Which pay __@ti2* has priority__?
[left 38]
image calendar 1:1 w=470
[right]
list plain
- @w1 Pay that was earned // in __@w1b* the last 180 days__
- @w2 For each person, // up to __@w2b* $17,150__
small For cases filed on or after April 1, 2025
--- @when
# When did they __@ti3 earn it__?
timeline pad=0 -262..24
- @t0 -180 w=300 __@t0b January 1__
- @t0 0 w=260 June 30
- @t0 span green -180..0 180 days
- @t1 span row=2 gray -60..0 __@t1b Omar__
- @t2 span row=3 gray -149..0 __@t2b Nina__
- @t3 span row=2 gray -241..-212 __@t3b=yellow Pia__
text @t4 Pia earned hers in November: __@t4b=yellow too early__
--- @split
# Split each claim __@ti4 in two__
table Pay | Owed | Priority | General
- @j1 Omar | $9,000 | @j1b __@j1c* $9,000__ | @j1b $0
- @j2 Nina | 20,000 | @j2b __@j2c* 17,150__ | @j2d __@j2e=yellow* 2,850__
- @j3 Pia | 4,000 | @j3b __@j3c=yellow 0__ | @j3d __@j3e=yellow* 4,000__
- (total) @j4 Total | $33,000 | __@j4b $26,150__ | $6,850
```

Now take the pay. [ti1] Three people are waiting for theirs. [nin] Nina [nin2] ran the office. [oma] Omar [oma2] built the canoes. [pia] And Pia [pia2] left last year, and is still owed some of her pay. [wr] Which pay [ti2] has priority? [w1] It has to be earned in [w1b] the last 180 days before the company filed or closed. [w2] And there's a limit for each person, [w2b] $17,150. [when] So when did they [ti3] earn it? [t0] Count back 180 days from June 30, and you get to [t0b] January 1. [t1] [t1b] Omar hasn't been paid since May, [t2] and [t2b] Nina hasn't been paid since February. That's all inside the 180 days. [t3] [t3b] Pia is outside. [t4] She earned hers in November, and that's [t4b] too early. [split] So split each claim [ti4] in two: the part with priority, and the rest. [j1] Omar is owed $9,000. That's under the limit, [j1b] so [j1c] all of it has priority. [j2] Nina is owed $20,000. [j2b] She gets priority for [j2c] $17,150, [j2d] and the other [j2e] $2,850 is a general claim. [j3] Pia is owed $4,000. [j3b] [j3c] None of it has priority. [j3d] But she doesn't lose it. All [j3e] $4,000 is a general claim. [j4] So for pay, [j4b] $26,150 has priority.

## Their health plan (health)

```screen
# The health plan shares __@ti1=yellow* the same limit__
[left 38]
image doctor 1:1 w=460
[right]
big @p0 Sun Bear Canoes Inc. owes it __@p0b=black $10,000__
list plain
- @p1 All for work in __@p1b the last 180 days__
- @p2 It covers __@p2b two people__: Nina and Omar
--- @room
# How much room is __@ti2 left for the plan__?
bridge h=390 $
- @r1 (start) 2 × $17,150 | ((@r1b=black 34,300))
- @r2 Their pay // with priority | ((@r2b=black -26,150))
- @r3 (total) Room for // the plan | ((@r3b 8,150))
text @r4 The other __@r4b=yellow* $1,850__ is a general claim
```

Next in line is the health plan. [p0] Sun Bear never sent it [p0b] $10,000, [p1] all for work in [p1b] the last 180 days. [p2] The plan covers [p2b] two people, Nina and Omar. Does all $10,000 have priority? No, because the plan shares [ti1] the same limit with their pay. [room] So work out how much room is [ti2] left for the plan. [r1] Two people, at $17,150 each, makes [r1b] $34,300. [r2] Take off their pay that has priority, [r2b] $26,150. [r3] That leaves [r3b] $8,150, and that's the part with priority. [r4] The other [r4b] $1,850 is a general claim.

## They paid in advance (deposits)

```screen
# They paid, and __@ti1=yellow no canoe came__
[left 38]
image cabin 1:1 w=480
[right]
big @k0 A deposit has priority // up to __@k0b* $3,800__ each
list
- (v@k1) @k1 For __@k1b* a person__
- (v@k2) @k2 For __@k2b* family or home use__
- (x@k3) @k3 Not for __@k3b=yellow* a business__
--- @dep
# Who paid, and __@ti2 how much__?
buckets h=200
- @q1 ![family] Ella, for her family: $5,800
  - @q1b Priority: __@q1c* $3,800__
  - @q1d General: __@q1e=yellow* $2,000__
- @q2 ![kayak-worth-more] Theo, for himself: $1,500
  - @q2b Priority: __@q2c* $1,500__
  - @q2b General: $0
--- @cam
# The summer camp __@ti3=yellow is a business__
[left 38]
image camp 1:1 w=490
[right]
big @m0 It paid __@m0b=black $12,000__
list plain
- @m1 Priority: __@m1b=yellow nothing__
- @m2 General claim: __@m2b* all $12,000__
```

Then there are three customers. They paid deposits, and [ti1] no canoe ever came. [k0] A deposit has priority, up to [k0b] $3,800 for each customer. [k1] But it's only for [k1b] a person, [k2] who was buying something for [k2b] family or home use. [k3] It's [k3b] not for a business. [dep] So look at who paid, and [ti2] how much. [q1] Ella paid $5,800, for a canoe for her family. [q1b] So [q1c] $3,800 has priority, [q1d] and the other [q1e] $2,000 is a general claim. [q2] Theo paid $1,500, for a kayak of his own. [q2b] That's under the limit, so [q2c] all of it has priority. [cam] And a summer camp wanted a dozen canoes. [m0] It paid [m0b] $12,000. [ti3] But the camp is a business, [m1] so it gets [m1b] no priority at all. [m2] And [m2b] all $12,000 goes to the end of the line.

## Share what is left (rest)

```screen
# First, pay __@ti1 everybody with priority__
table Claims with priority | Amount
- @z1 The cost of the case | __@z1b $18,000__
- @z2 Pay: Nina and Omar | __@z2b 26,150__
- @z3 The health plan | __@z3b 8,150__
- @z4 Deposits: Ella and Theo | __@z4b 5,300__
- @z5 Taxes for 2025 | __@z5b 12,400__
- (total) @z6 Total | ((@z6b $70,000))
--- @lef
# That leaves __@ti2 $32,000__
bridge h=420 $
- @x1 (start) The pot | 102,000
- @x2 Claims with priority | ((@x2b=black -70,000))
- @x3 (total) What is left | ((@x3b 32,000))
--- @spl
# What did we __@ti5 split off__?
table Parts with no priority | Amount
- @c3 Pay: Nina and Pia | __@c3b $6,850__
- @c4 The health plan, over the limit | __@c4b 1,850__
- @c5 Ella's deposit, over the limit | __@c5b 2,000__
- @c6 The camp's deposit | __@c6b 12,000__
- (total) @c7 Total | ((@c7b $22,700))
--- @gen
# Who is at __@ti3 the end of the line__?
stack max=160000 __@y0* General claims: $160,000__
- @y1 green 30000 __@y1b $30,000__ ;; The bank
- @y2 dark 30000 __@y2b $30,000__ ;; The sister
- @y3 gray 22700 __@y3b $22,700__ ;; Split off
- @y4 gray 77300 __@y4b $77,300__ ;; Suppliers
--- @rate
# They all get __@ti4* one rate__
[left 38]
image last-slice 1:1 w=480
[right]
eq @v1 $32,000 ÷ $160,000 | @v2 = ((@v2b 20%))
big @v3 Everybody here gets // __@v3b* 20 cents on the dollar__
```

Now go down the line, and [ti1] pay everybody with priority. [z1] The cost of the case was [z1b] $18,000. [z2] Pay is [z2b] $26,150. [z3] The health plan gets [z3b] $8,150. [z4] Ella's part and Theo's part come to [z4b] $5,300. [z5] And the taxes are [z5b] $12,400. They're for 2025, so they're recent, and they have priority. [z6] Altogether, that's [z6b] $70,000. [lef] So take the pot, [x1] $102,000. [x2] Pay out [x2b] $70,000, [x3] [ti2] and what's left is [x3b] $32,000. [spl] Who shares that? Start with the parts that we [ti5] split off. [c3] For pay, that's [c3b] $6,850. [c4] For the health plan, it's [c4b] $1,850. [c5] For Ella, it's [c5b] $2,000, [c6] and for the camp, [c6b] $12,000. [c7] That makes [c7b] $22,700. [gen] Who else is at [ti3] the end of the line? [y1] There's the bank, with the [y1b] $30,000 that its collateral didn't cover. [y2] There's the president's sister, with the [y2b] $30,000 that she gave back. [y3] There are the parts that we split off, [y3b] $22,700. [y4] And suppliers are owed [y4b] $77,300, for things like wood and paint. [y0] So the general claims are $160,000. [rate] They all get [ti4] one rate. [v1] Divide the $32,000 by the $160,000, [v2] and you get [v2b] 20%. [v3] So everybody here gets [v3b] 20 cents on the dollar.

## Who got what (done)

```screen
# Now add up __@ti1 each creditor's two parts__
table | Comes first | The rest | 20% of it | Total
- @f1 The bank | $60,000 | @f1b $30,000 | @f1b+1.2 $6,000 | @f1c ((@f1d $66,000))
- @f2 Nina | 17,150 | @f2b 2,850 | @f2b+1 570 | @f2c ((@f2d 17,720))
- @f3 The health plan | 8,150 | @f3b 1,850 | @f3b+0.8 370 | @f3c ((@f3d 8,520))
--- @cus
# And some creditors have __@ti6 only one part__
table | Comes first | The rest | 20% of it | Total
- @f4 Ella | $3,800 | @f4b $2,000 | @f4b+0.8 $400 | @f4c ((@f4d $4,200))
- @f5 Pia | 0 | @f5b 4,000 | @f5b+1.4 800 | @f5c ((@f5d 800))
- @f6 The summer camp | 0 | @f6b 12,000 | @f6b+1.4 2,400 | @f6c ((@f6d 2,400))
- @f7 The sister | 0 | @f7b 30,000 | @f7b+1.4 6,000 | @f7c ((@f7d=black 6,000))
--- @prove
# Did __@ti3 every dollar__ go somewhere?
table Paid out | Amount
- @u1 To the bank, for the machines | __@u1b $60,000__
- @u2 Claims with priority | __@u2b 70,000__
- @u3 General claims: 20% of $160,000 | __@u3b 32,000__
- (total) @u4 Total | ((@u4b $162,000))
text @u5 That is __@u5b* all the money that there was__
```

So who got what? For each creditor, [ti1] add up the two parts. [f1] The bank had $60,000 from the machines. [f1b] Now it gets 20% of the other $30,000, which is $6,000. [f1c] That's [f1d] $66,000. [f2] Nina got $17,150, [f2b] and 20% of her other $2,850 is $570. [f2c] So she has [f2d] $17,720. [f3] The health plan got $8,150, [f3b] and 20% of its other $1,850 is $370. [f3c] So it has [f3d] $8,520. [cus] [f4] Then Ella. She got $3,800, [f4b] and 20% of $2,000 is $400. [f4c] That's [f4d] $4,200. [ti6] And some have only one part. [f5] Pia had no priority, [f5b] so for her it's just 20% of $4,000, [f5c] or [f5d] $800. [f6] And the camp gets [f6b] 20% of $12,000, [f6c] or [f6d] $2,400. [f7] And the president's sister? She once had all of it. [f7b] Now she gets 20% of $30,000, [f7c] or [f7d] $6,000, like the others. [prove] And did [ti3] every dollar go somewhere? [u1] The bank got [u1b] $60,000 for the machines. [u2] Priority claims got [u2b] $70,000. [u3] General claims got 20% of $160,000, or [u3b] $32,000. [u4] The total is [u4b] $162,000, [u5] and that's [u5b] all the money that there was.

## What if there is even less? (short)

```screen
# Say that the pot is __@ti1=yellow only $31,075__
[left 38]
image coins-down 1:1 w=440
[right]
eq @aa1 $31,075 - $18,000 | @aa2 = ((@aa2b=black $13,075))
text @aa3 Pay with priority is __@aa3b $26,150__
eq @aa4 $13,075 ÷ $26,150 | @aa5 = ((@aa5b 50%))
--- @half
# The money runs out __@ti2=yellow at the wages__
table In line | Should get | Gets
- @bb1 The cost of the case | $18,000 | __@bb1b* $18,000__
- @bb2 Nina | 17,150 | __@bb2b=black 8,575__
- @bb3 Omar | 9,000 | __@bb3b=black 4,500__
- @bb4 Everybody behind them | | __@bb4b=yellow 0__
text @bb5 Inside one group, everybody gets __@bb5b* the same rate__
```

What if there's even less? [ti1] Say that the pot is only $31,075. [aa1] The cost of the case comes first, and that's $18,000, paid in full. [aa2] Now there's [aa2b] $13,075 left. [aa3] But the pay that has priority is [aa3b] $26,150. [aa4] [aa5] So there's enough for [aa5b] half of it. [half] So the money [ti2] runs out at the wages. [bb1] The trustee's costs [bb1b] are covered. [bb2] Nina gets [bb2b] $8,575, [bb3] and Omar gets [bb3b] $4,500. [bb5] Inside one group, nobody goes first. Everybody gets [bb5b] the same rate. [bb4] And everybody behind them gets [bb4b] nothing: the health plan, the deposits, the taxes, and all of the general claims.

## On one screen (recap)

```screen
# Four steps, and __@ti1 where people slip__
recap
- @re1 :landmark: The bank | Collateral first. The rest is __@re1b* a general claim__
- @re2 :undo-2: The pot | Add __@re2b* what the trustee takes back__
- @re3 :calendar: Old pay | __@re3b* It loses its priority__, but it is still owed
- @re4 :scissors: Over a limit | __@re4b* Split it__, and keep both parts
- @re5 :store: A business's deposit | It __@re5b* never has priority__
- @re6 :divide: The rate | Find it __@re6b* last__, from what is left
```

Here are the steps on one screen, and [ti1] where people slip. [re1] The bank gets its collateral first, and they forget that the rest is [re1b] a general claim. [re2] They count what was sold, and forget [re2b] what the trustee takes back. [re3] Old pay, like Pia's, [re3b] loses its priority, but it's still owed. [re4] When a claim is over a limit, like Nina's, [re4b] split it, and keep both parts. [re5] A business's deposit [re5b] never has priority. [re6] And find the rate [re6b] last, because it comes from what's left.

## Where to go next (outro)

[links] So Nina and Pia worked at the same place, and Nina got most of her pay, only because of when she earned it. [next] In the next video, we'll look at the money that comes back: which old payments a bankruptcy trustee can take back, and which ones are safe. [date] See you there.
