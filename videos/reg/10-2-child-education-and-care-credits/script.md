---
number: 10.2
title: Child, education, // and care credits
subtitle: What stops at zero, and what comes back
bear: graduate
voice: Brendon
spoken: shine
links: Tax Computation and Credits: the chapter, practice questions, and a simulation
---

## What a tax credit does (hook)

```screen
# A credit comes off __@ti1 the tax itself__
[left 38]
image check 1:1 w=460
[right]
list plain
- @h1 A deduction lowers // __@h1b=yellow the income that is taxed__
- @h2 A credit takes away __@h2b* tax__, // dollar for dollar
- @h3 Some credits even __@h3b* pay out the rest__
--- @real
# Some credits __@ti2 pay out__ after the tax is gone
cap Credits for children and other dependents, in billions
columns h=300 $
- @m1 gray Taken off the tax | ((@m1b=black 84))
- @m2 green Paid out past zero | ((@m2b 35))
text @m3 Many families are __@m3b in both columns__
small Rounded, from IRS Publication 4801, tax year 2023
```

A tax credit comes off [ti1] the tax itself. [h1] A deduction only lowers [h1b] the income that you're taxed on. [h2] A credit takes away [h2b] tax, dollar for dollar. [h3] And some credits don't stop when the tax is gone. They [h3b] pay out the rest. [real] [m1] On returns for 2023, the credits for children and other dependents took [m1b] $84 billion off people's tax. [m2] Then the child tax credit [ti2] paid out [m2b] $35 billion more, past zero. [m3] Many families are [m3b] in both columns. [title] In this video, we'll [kinds] tell the two kinds of credit apart. Then we'll follow one family through [child] the credits for children, [shrink] how those shrink, [care] the credit for care, [college] the two for college, and [zero] what they get back. And we'll see [others] which other credits to know.

## Two kinds of credit (kinds)

```screen
# A credit is worth __@ti1 the same to everybody__
table What $1,000 saves you | At 12% | At 22%
- @d1 A deduction | ((@d1b=black $120)) | ((@d1c=black $220))
- @d2 A credit | ((@d2b $1,000)) | ((@d2c $1,000))
--- @big
# What if the credit is __@ti2 bigger than the tax__?
svg h=520
<g data-at="n"><text x="0" y="34" font-weight="500" hl="nb*">Nonrefundable</text></g>
<g data-at="tax" data-fx="fade"><column x="0" y="90" width="180" height="230" class="gray" /></g>
<g data-at="tax"><text class="ax" x="90" y="378" text-anchor="middle">Tax</text><text class="ax" x="90" y="424" text-anchor="middle">$1,000</text></g>
<g data-at="c1" data-fx="fade"><column x="206" y="90" width="180" height="230" class="gray" /></g>
<g data-at="c1"><text x="414" y="220">Credit: $1,500</text></g>
<g data-at="lost" data-fx="fade"><column x="206" y="328" width="180" height="115" class="gray" /></g>
<g data-at="lost"><text x="414" y="400" hl="lostb=yellow">$500 is lost</text></g>
<path d="M0 324H690" stroke="var(--text)" stroke-width="4" />
<g data-at="r"><text x="830" y="34" font-weight="500" hl="rb*">Refundable</text></g>
<g data-at="r" data-fx="fade"><column x="830" y="90" width="180" height="230" class="gray" /></g>
<g data-at="r"><text class="ax" x="920" y="378" text-anchor="middle">Tax</text><text class="ax" x="920" y="424" text-anchor="middle">$1,000</text></g>
<g data-at="r+0.5" data-fx="fade"><column x="1036" y="90" width="180" height="230" class="gray" /></g>
<g data-at="r+0.5"><text x="1244" y="220">Credit: $1,500</text></g>
<g data-at="back" data-fx="fade"><column x="1036" y="328" width="180" height="115" class="green" /></g>
<g data-at="back"><text x="1244" y="400" hl="backb">$500 comes back</text></g>
<path d="M830 324H1560" stroke="var(--text)" stroke-width="4" />
--- @mix
# Ask __@ti3 how much can come back__
[left 38]
image wallet 1:1 w=420
[right]
list numbers
- @x1 Split a credit that is // __@x1b part one kind, part the other__
- @x2 Use the __@x2b* nonrefundable part__ first
- @x3 Count the refundable part // __@x3b like a payment__
```

Start with what a credit is worth. [d1] A $1,000 deduction saves [d1b] $120 for somebody in the 12% bracket, and [d1c] $220 in the 22% bracket. [d2] But a $1,000 credit [ti1] is worth the same to everybody: [d2b] $1,000 in one bracket, [d2c] and $1,000 in the other. [big] Now, what if the credit is [ti2] bigger than the tax? [tax] Say that your tax is $1,000, [c1] and your credit is $1,500. [n] If the credit is [nb] nonrefundable, it takes the tax down to zero, and stops there. [lost] The other $500 is [lostb] lost, unless that credit carries forward to another year. [r] If it's [rb] refundable, it keeps going, [back] and the $500 [backb] comes back to you. [mix] So for every credit, ask [ti3] how much of it can come back. [x1] Some credits are [x1b] part one kind and part the other, so split those. [x2] The [x2b] nonrefundable part goes first, against the tax. [x3] Then the refundable part counts [x3b] like a payment that you've already made.

## A credit for each child (child)

```screen
# Irma and Harry have __@ti1 three children__
[left 40]
image irma-harry 1:1 w=520 | @ir Irma | @ha Harry | @co Cody
[right]
list plain
- @jn They file __@jnb a joint return__ for 2026
- @ag Adjusted gross income: __@agb $73,000__
- @tx Tax before credits: __@txb $4,400__
--- @kids
# How old is Cody __@ti2 on December 31__?
[left 36]
image parent-child 1:1 w=440
[right]
big @c2 __@c2b* Child tax credit__
list plain
- @c9 For a child __@c9b under 17__: Cody is 9
- @c4 Cody and one parent need // __@c4b a Social Security number__
- @c3 For 2026: __@c3b $2,200__
--- @tw
# The twins are 19, so they are __@ti5=yellow too old for it__
[left 36]
image twins 1:1 w=460
[right]
big @t2 __@t2b* Credit for other dependents__
list plain
- @t4 They are __@t4b still dependents__
- @t3 It is __@t3b $500 for each of them__
--- @bk
# How much of it __@ti3 can come back__?
table | Credit | Can come back
- @b1 Cody | $2,200 | __@b1b Up to $1,700__
- @b2 The twins | 1,000 | __@b2b=yellow Nothing__
- (total) @b3 Together | ((@b3b=black $3,200)) | $1,700
--- @low
# A parent who earns little may __@ti4 get less__
table One child, and no tax to pay | Amount
- @lo2 Wages | ((@lo2b=black $10,500))
- @lo3 What is over $2,500 | ((@lo3b=black 8,000))
- (total) @lo4 __@lo1 15%__ of that comes back | ((@lo4b $1,200))
text @lo5 Irma and Harry earn enough for __@lo5b the whole $1,700__
```

Now meet our family. [ir] This is Irma, [ha] and Harry, and they have [ti1] three children. [co] This one is Cody. [jn] They file [jnb] a joint return for 2026. [ag] Their adjusted gross income is [agb] $73,000, [tx] and before any credits, their tax is [txb] $4,400. [kids] Start with the children, and ask how old each one is [ti2] on December 31. [c2] The [c2b] child tax credit [c9] is for a child [c9b] under 17, and Cody's 9. [c4] He and one of his parents need [c4b] a Social Security number. [c3] For 2026, it's [c3b] $2,200. [tw] The twins are 19, so they're [ti5] too old for it. [t2] But there's a smaller one, the [t2b] credit for other dependents. [t4] The twins are [t4b] still dependents, [t3] so it's [t3b] $500 for each of them. [bk] Now ask how much [ti3] can come back. [b1] For Cody, it's [b1b] up to $1,700. [b2] For the twins, it's [b2b] nothing. [b3] So they have [b3b] $3,200 of credits, and part of that is refundable. [low] A parent who earns very little may [ti4] get less. What comes back can't be more than [lo1] 15% of the earned income over $2,500. [lo2] Say that a parent with one child earned [lo2b] $10,500, and has no tax to pay. [lo3] That's [lo3b] $8,000 above $2,500, [lo4] so [lo4b] $1,200 comes back, not $1,700. [lo5] Irma and Harry earn enough to get [lo5b] all of it.

## A high income shrinks it (shrink)

```screen
# The credits shrink, __@ti1 one step at a time__
[left 38]
image couple 1:1 w=420
[right]
table A couple with more income | Amount
- @in1 Joint income | ((@in1b=black $403,200))
- @in2 The line for a joint return | ((@in2b=black 400,000))
- (total) @in3 Over the line | ((@in3b $3,200))
--- @st
# Part of $1,000 is __@ti2 a whole step__
blocks 4 ;; $1,000 | $1,000 | $1,000 | $200
- @s1 gray 3
- @s4 green 1
eq @cut 4 steps of $50 | **= ((@cutb $200)) less credit**
text @wr $160 is wrong: it counts only __@wrb=yellow part of the last step__
text @oth If it is not a joint return, the line is __@othb $200,000__
```

What if they made a lot more? Then the credits for children and dependents would shrink, [ti1] one step at a time. [in1] Take a couple whose joint income is [in1b] $403,200. [in2] On a joint return, the line is [in2b] $400,000, [in3] so they're [in3b] $3,200 over it. [st] For each $1,000 over the line, or part of $1,000, they lose $50. [s1] The first $3,000 is three steps. [s4] And the last $200 is [ti2] a whole step, too. [cut] That's four steps, and [cutb] $200 less credit. [wr] If you got $160, you counted only [wrb] a part of the last step. [oth] On any other return, the line is [othb] $200,000.

## Care, so that parents can work (care)

```screen
# Care that __@ti1 lets the parents work__
[left 38]
image after-school 1:1 w=500
[right]
big @a0 __@a0b* Child and dependent care credit__
list plain
- @a1 For a child __@a1b under 13__
- @a2 Or a husband, wife, or dependent // who is __@a2b disabled__
- @a3 Both parents __@a3b work__, or look for work
--- @wh
# What __@ti2 counts as care__?
buckets h=230
- @y1 ![grandmother] Counts
  - @y1 __@y1b After-school program__, __@y2 day camp__
  - @y3 His grandmother, __@y3b if she is // not their dependent__
- @n1 ![sleep-camp] Does not count
  - @n1 A camp where he __@n1b=yellow sleeps over__
  - @n2 __@n2b=yellow School__, from kindergarten up
  - @n3 The twins, __@n3b=yellow their dependents__
--- @rt
# The rate __@ti3 depends on income__
chart h=390 left=110 x=0..240 y=20..50:15 % xt="0 $0, 73 $73, 150 $150, 206 $206"
- @line line gray 0,50 15,50 43,35 150,35 206,20 240,20
- @them at=77,40 dot green 73,35 ;; Irma and Harry: 35%
small Joint income in 2026, in thousands
--- @am
# Their credit for care is __@ti4 $1,050__
table Cody's after-school care | Amount
- @am1 What they paid | ((@am1b=black $4,000))
- @am2 The limit for one child | ((@am2b=black 3,000))
- (total) @am3 __@am3+0.1=arrow 35% of $3,000__ | ((@am3b $1,050))
text @am4 For two or more children, the limit is __@am4b $6,000__
--- @pp
# The costs cannot be more than __@ti6* the lower pay__
columns h=340 $
- @pa gray Irma's pay | ((@pab=black 45000))
- @pb green Harry's pay | ((@pbb 28000))
text @pc Their $3,000 of costs is __@pcb well under $28,000__
--- @hh
# What if Harry __@ti5 had no pay__?
table Harry's year | Counts as earning | Credit, at 35%
- @g1 He worked | __@g1b $28,000__ | $1,050
- @g2 No pay | __@g2b=yellow $0__ | __@g2c=yellow 0__
- @g3 Student, ten months at __@g3a $250__ | __@g3b $2,500__ | ((@g3c 875))
text @g4 With two or more children, it is __@g4b $500 a month__
```

Next, [a0] the [a0b] child and dependent care credit. It's for care that [ti1] lets the parents work. [a1] It covers a child [a1b] under 13, so Cody counts, and the twins don't. [a2] It also covers a husband, a wife, or a dependent who's [a2b] disabled. [a3] And as a rule, both parents have to [a3b] work, or look for work. [wh] But what [ti2] counts as care? [y1] Cody's [y1b] after-school program does, and so does [y2] a day camp. [y3] So does paying his grandmother, [y3b] as long as she isn't their dependent. [n1] But a camp where he [n1b] sleeps over doesn't count. [n2] Neither does [n2b] school, from kindergarten up. [n3] And paying the twins doesn't count, because [n3b] they're dependents. [rt] How much of the cost do you get back? That rate [ti3] depends on income. [line] It starts at 50%, and it ends at 20%. In between, there's a long flat part, at 35%, [them] and that's where Irma and Harry are, with their $73,000. [am] So work out [ti4] their credit. [am1] They paid [am1b] $4,000 for the after-school program, [am2] but for one child, the limit is [am2b] $3,000. [am3] 35% of that is [am3b] $1,050. [am4] For two or more children, the limit would be [am4b] $6,000. [pp] And the costs can't be more than what's earned by [ti6] the parent who earns less. [pa] Irma earned [pab] $45,000, [pb] and Harry earned [pbb] $28,000, [pc] so their costs are [pcb] well under it. [hh] But what if Harry [ti5] had no pay? [g1] With [g1b] $28,000, they get $1,050. [g2] With [g2b] nothing, there's [g2c] no credit. [g3] But say he was a full-time student. Then he counts as earning [g3a] $250 a month, with one child. Ten months is [g3b] $2,500, and 35% of that is [g3c] $875. [g4] With two or more children, it would be [g4b] $500 a month.

## Two credits for college (college)

```screen
# The twins are in __@ti1 their first year__
[left 34]
image student 1:1 w=440
[right]
big @ao __@aob* American opportunity credit__
stack @f1 max=4000 Tuition and books for one twin: $4,000
- @f1 green 2000 __@f1b First $2,000__ ;; 100%
- @f2 gray 2000 __@f2b Next $2,000__ ;; 25%
eq @f3 $2,000 + $500 | = ((@f3b $2,500))
--- @sp
# This credit __@ti2 is split__, too
stack @sp max=5000 For both twins: $5,000
- @sp1 green 2000 __@sp1b $2,000__ ;; 40% can come back
- @sp2 gray 3000 __@sp2b $3,000__ ;; 60% stops at zero
--- @wt
# Which costs __@ti3 count for this credit__?
buckets h=230
- @w1 ![university] Count
  - @w1 __@w1b Tuition__, and __@w1c books__
  - @w2 Tuition paid with __@w2b a student loan__
- @w3 ![dorm] Do not count
  - @w3 __@w3b=yellow Room and board__
  - @w4 A tax-free __@w4b=yellow scholarship__
--- @two
# There is __@ti4 a second college credit__
table | American opportunity | __@llb* Lifetime learning__
- @q1 The most | __@q1b $2,500 a student__ | __@q1c $2,000 a return__
- @q7 How it adds up | 100% of $2,000, // then 25% of $2,000 | __@q7b 20% of up to $10,000__
- @q2 Years | __@q2b The first four__ | __@q2c Any year__
--- @cl
# Only one of them __@ti7 can come back__
buckets h=230
- @q3 ![graduate] American opportunity
  - @q3 For a degree, at least __@q3b half time__
  - @q4 __@q4b 40%__ can come back
- @q5 ![evening-class] Lifetime learning
  - @q5 __@q5b Even one class__, for a job
  - @q6 __@q6b=yellow Nothing__ comes back
--- @ph
# Both of them __@ti6 phase out as income goes up__
chart h=340 left=130 x=140..200 y=0..100:50 %
- @ph1 line gray 140,100 160,100 180,0 200,0
- @ph3 at=163,112 dot gray 160,100 ;; Starts at $160,000
- @ph4 at=184,20 dot gray 180,0 ;; Gone at $180,000
- @ph2 at=174,64 dot green 170,50 ;; Half at $170,000
small How much of the credit is left, on a joint return
text @ph5 On a single return: from $80,000 __@ph5b to $90,000__
--- @who
# Who __@ti8 claims a college credit__?
[left 38]
image twins 1:1 w=470
[right]
big @wo1 The twins are dependents
list plain
- @wo2 So __@wo2b* their parents claim it__
- @wo3 Even if __@wo3b a twin pays the tuition__
- @wo4 From 2026, a __@wo4b Social Security number__ // for the parent and the student
```

Now the twins. They're in [ti1] their first year of college, so they get [ao] the [aob] American opportunity credit. [f1] For each student, it covers all of [f1b] the first $2,000 of tuition and books, [f2] and 25% of [f2b] the next $2,000. [f3] So $4,000 of costs brings [f3b] $2,500, and that's the most for one student. [sp] For both twins, that's $5,000, and this credit [ti2] is split, too. [sp1] 40% of it can come back, which is [sp1b] $2,000. [sp2] The other [sp2b] $3,000 stops at zero. [wt] Be careful with which costs [ti3] count. [w1] [w1b] Tuition does, and [w1c] books do. [w2] So does tuition paid with [w2b] a student loan. [w3] [w3b] Room and board don't, [w4] and neither does anything that a tax-free [w4b] scholarship paid for. [two] There's also [ti4] a second college credit, called [llb] lifetime learning. [q1] The first one has a limit for [q1b] each student. This one has a limit for [q1c] the whole return. [q7] It's [q7b] 20% of up to $10,000 of costs. [q2] The first one is for [q2b] the first four years, and this one is for [q2c] any year. [cl] And only one of them [ti7] can come back. [q3] The first one needs a student who's working on a degree, at least [q3b] half time, [q4] and [q4b] 40% of it can come back. [q5] This one works for [q5b] even one class to help you in your job, [q6] but [q6b] nothing comes back. [ph] Both of them [ti6] phase out as income goes up. [ph1] On a joint return, that starts [ph3] at $160,000. [ph4] At $180,000, nothing is left. [ph2] So a couple with $170,000 gets half. [ph5] On a single return, it goes from $80,000 [ph5b] to $90,000. So check the income before you claim either one. [who] And who [ti8] claims the credit? [wo1] The twins are dependents, [wo2] so [wo2b] their parents claim it. [wo3] That's true even if [wo3b] a twin pays the tuition. [wo4] From 2026 on, both credits also need [wo4b] a Social Security number, for the parent and for the student.

## Down to zero, and past it (zero)

```screen
# First, split the credits __@ti1 into two parts__
table | Stops at zero | Can come back
- @z1 Care | __@z1b $1,050__ | $0
- @z2 College | __@z2b 3,000__ | __@z2c 2,000__
- @z3 Children | __@z3b 1,500__ | __@z3c 1,700__
- (total) @z4 Total: $9,250 | ((@z4b=black $5,550)) | ((@z4c $3,700))
--- @wf
# Then take them off __@ti2 the tax__
svg h=640
<g data-at="w0" data-fx="fade"><column x="0" y="50" width="190" height="242" class="gray" /></g>
<g data-at="w0"><text x="95" y="34" text-anchor="middle" ring="w0b=black">$4,400</text><text class="ax" x="95" y="630" text-anchor="middle">Tax</text></g>
<g data-at="s1" data-fx="fade"><column x="264" y="50" width="190" height="58" class="gray" /></g>
<g data-at="s1"><text x="359" y="34" text-anchor="middle" hl="s1b">-$1,050</text><text class="ax" x="359" y="630" text-anchor="middle">Care</text></g>
<g data-at="s2" data-fx="fade"><column x="528" y="108" width="190" height="165" class="gray" /></g>
<g data-at="s2"><text x="623" y="92" text-anchor="middle" hl="s2b">-$3,000</text><text class="ax" x="623" y="630" text-anchor="middle">College</text></g>
<g data-at="s3" data-fx="fade"><column x="792" y="273" width="190" height="19" class="gray" /></g>
<g data-at="s3"><text x="887" y="257" text-anchor="middle" hl="s3b">-$350</text><text class="ax" x="887" y="630" text-anchor="middle">Children</text></g>
<path d="M0 295H1510" stroke="var(--text)" stroke-width="4" /><g data-at="zz"><text x="1530" y="309">$0</text></g>
<g data-at="p1" data-fx="fade"><column x="1056" y="299" width="190" height="94" class="green" /></g>
<g data-at="p1"><text x="1151" y="442" text-anchor="middle" ring="p1b">$1,700</text><text class="ax" x="1151" y="630" text-anchor="middle">Children</text></g>
<g data-at="p2" data-fx="fade"><column x="1320" y="393" width="190" height="110" class="green" /></g>
<g data-at="p2"><text x="1415" y="552" text-anchor="middle" ring="p2b">$2,000</text><text class="ax" x="1415" y="630" text-anchor="middle">College</text></g>
--- @en
# Where did __@ti3 all $9,250__ go?
stack @en max=9250 Their credits: $9,250
- @k1 gray 4400 __@k1b $4,400__ ;; Paid the tax
- @k2 green 3700 __@k2b $3,700__ ;; Comes back
- @k3 (hatch) 1150 __@k3b=yellow $1,150__ ;; Lost
text @k4 The tax __@k4b withheld from their pay__ comes back, too
--- @lc
# What does __@ti4 one more credit__ add?
[left 38]
image evening-class 1:1 w=500
[right]
list plain
- @l1 Harry's class for his job: __@l1b $3,000__
- @l2 Lifetime learning credit, at 20%: __@l2b $600__
- @l3! They get back __@l3b=yellow* nothing more__
```

So what do they get back? First, split the credits [ti1] into two parts. [z1] All [z1b] $1,050 of the care credit stops at zero. [z2] For college, [z2b] $3,000 stops there, and [z2c] $2,000 can come back. [z3] For the children, it's [z3b] $1,500, and [z3c] $1,700. [z4] So [z4b] $5,550 can only cut the tax, and [z4c] $3,700 can come back. [wf] Now take them off [ti2] the tax. [w0] It starts at [w0b] $4,400. [s1] The care credit takes off [s1b] $1,050. [s2] College takes off [s2b] $3,000. [s3] Now there's just $350 of tax left, so the credits for the children can use only [s3b] $350. [zz] The tax is zero. Now only the refundable parts count. [p1] There's [p1b] $1,700 for Cody, [p2] and [p2b] $2,000 for college. [en] So where did [ti3] all $9,250 of their credits go? [k1] [k1b] $4,400 paid the tax. [k2] [k2b] $3,700 comes back. [k3] And [k3b] $1,150 is lost. [k4] Whatever tax was [k4b] withheld from their pay comes back, too. [lc] Now add [ti4] one more credit. [l1] Harry takes an evening class for his job, and it costs [l1b] $3,000. [l2] At 20%, that's a lifetime learning credit of [l2b] $600. So how much more do they get back? [l3] [l3b] Nothing. There's no tax left to take it off, so it's worth nothing.

## Other credits to know (others)

```screen
# Two more credits __@ti1 can pay out__
cards h=280
- @v1 ![waiter] __@v1b* Earned income credit__ ;; All of it __@v2 can come back__, // but not with too much // __@v3=yellow investment income__
- @u1 ![adopted] __@u1b* Adoption credit__ ;; __@u2 Up to $5,120__ comes back in 2026. // The rest carries forward, // __@u3 up to five years__
--- @ftc
# Another country may __@ti4 tax you, too__
[left 36]
image foreign-tax-baskets 1:1 w=480
[right]
big @ft0 __@ft0b* Foreign tax credit__
list plain
- @ft1 It takes the foreign tax // __@ft1b off your U.S. tax__
- @ft2 Or you can __@ft2b=yellow deduct it__, // which usually saves less
--- @lim
# The credit __@ti6 has a limit__
table Say that 10% of your income is from abroad | Amount
- @lm1 Your U.S. tax | ((@lm1b=black $8,000))
- @lm2 The limit: 10% of that tax | ((@lm2b $800))
- @lm3 Tax that you paid abroad | ((@lm3b=black 900))
- (total) @lm4 Left over | ((@lm4b $100))
text @lm5 Carry it back __@lm5b one year__, then forward __@lm5c up to ten__
--- @xx
# The energy credits __@ti2=yellow have ended__
[left 36]
image house 1:1 w=460
[right]
table Credit for | Ended after
- @x4 Work on a home, solar panels | __@x4b=yellow 2025__
- @x5 Clean vehicles | __@x5b=yellow September 30, 2025__
- @x6 Vehicle chargers at home | __@x6b=yellow June 30, 2026__
text @x7 Solar: the day it was __@x7b* installed__ counts
--- @so
# Sort them by __@ti3 what can come back__
buckets
- @i1 __@i1b All of it__
  - @i1 Earned income credit
- @i2 __@i2b Part of it__
  - @i2 Child tax credit
  - @i3 American opportunity credit
  - @i4 Adoption credit
- @i5 __@i5b=yellow None of it__
  - @i5 Other dependents
  - @i6 Child and dependent care
  - @i7 Lifetime learning
  - @i8 Foreign tax credit
```

Two more credits [ti1] can pay out, too. [v1] The [v1b] earned income credit is for workers with a low income, and all of it [v2] can come back. But with too much [v3] investment income, you lose all of it. [u1] The [u1b] adoption credit is split. [u2] In 2026, up to $5,120 comes back, and the rest can carry forward, [u3] for up to five years. [ftc] Next, say that you own shares in a company abroad. That country may [ti4] tax your dividends, and the United States taxes them, too. [ft0] The [ft0b] foreign tax credit fixes that. [ft1] It takes the foreign tax [ft1b] off your U.S. tax. [ft2] You could [ft2b] deduct it instead, but that usually saves less. [lim] The credit [ti6] has a limit. [lm1] Say that your U.S. tax is [lm1b] $8,000, and 10% of your income is from abroad. [lm2] Then the credit can't be more than 10% of that tax, [lm2b] $800. [lm3] If you paid [lm3b] $900 abroad, [lm4] then [lm4b] $100 is left over. [lm5] You carry it back [lm5b] one year, and then forward, for [lm5c] up to ten. [xx] And watch the dates, because the energy credits [ti2] have ended. [x4] The ones for home work, like solar panels, ended after [x4b] 2025. [x5] Clean vehicles ended [x5b] September 30, 2025. [x6] Home chargers ended [x6b] June 30, 2026. [x7] For solar panels, the day they were [x7b] installed counts. [so] So sort them by [ti3] what can come back. [i1] With the earned income credit, [i1b] all of it can. [i2] With the child tax credit, [i2b] part of it can, [i3] and it's the same for the American opportunity credit, [i4] and for adoption. [i5] With the rest, [i5b] nothing comes back. That's the credit for other dependents, [i6] the one for care, [i7] lifetime learning, [i8] and foreign tax.

## The credits on one screen (recap)

```screen
# From the tax __@ti1 to the money back__
recap
- @r1 :badge-dollar-sign: A credit | __@r1b* Dollar for dollar__ off the tax
- @r2 :baby: Child tax credit | __@r2b* Under 17__, and part can come back
- @r3 :blocks: Care | __@r3b* Under 13__, so that the parents can work
- @r4 :graduation-cap: American opportunity | __@r4b* 40%__ can come back
- @r5 :book-open: Lifetime learning | __@r5b* Stops at zero__
- @r6 :list-ordered: The order | __@r6b* Nonrefundable first__, then refundable
```

Let's go from the tax [ti1] to the money back. [r1] A credit comes off the tax, [r1b] dollar for dollar. [r2] The child tax credit is for a child [r2b] under 17, and part of it can come back. [r3] The credit for care is for a child [r3b] under 13, so that the parents can work. [r4] For college, [r4b] 40% of the American opportunity credit can come back, [r5] and lifetime learning [r5b] stops at zero. [r6] So use the [r6b] nonrefundable parts first, and then the refundable ones.

## Where to go next (outro)

[links] So before you count on a credit, ask whether it stops at zero. [next] In the next video, somebody works for herself, and pays two taxes on the same profit. We'll work out her profit, and then the second tax.
