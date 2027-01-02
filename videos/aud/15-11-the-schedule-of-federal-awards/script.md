---
number: 15.11
title: The schedule of // federal awards
subtitle: Whose spending counts, clusters, and a program-specific audit
bear: high-five
voice: Reece
spoken: shine
links: Uniform Guidance for Single Audits: the chapter, practice questions, and a simulation
---

## One list of federal money (hook)

```screen
# All the federal money goes __@ti1 on one list__
[left 38]
image typing 1:1 w=480
[right]
big @sf Schedule of Expenditures // of Federal Awards (__@sf2* SEFA__)
list plain
- @aw __@aw2 Federal awards__: grants, loans, // and other help from the government
- @ex __@ex2* Expenditures__: what was __@ex3 spent__
--- @why
# Three things __@ti2 depend on this list__
cards h=210
- @y1 ![search] __@y1b* Is an audit needed?__ ;; A single audit covers // all the federal money
- @y2 ![checklist] __@y2b* What gets tested?__ ;; The auditor picks // programs from the list
- @y3 ![report] __@y3b* Is the list right?__ ;; The auditor gives // an opinion on it
```

Cities, schools, and nonprofits all spend federal money. When one of them spends a lot, [ti1] it puts all of that money on one list. [sf] The list is called the schedule of expenditures of federal awards, [sf2] or SEFA. [aw] A federal award is [aw2] a grant, a loan, or other help from the federal government. [ex] And expenditures means [ex2] what was [ex3] spent. [why] Why does it matter? Three things [ti2] depend on this list. [y1] It shows [y1b] if you need a single audit, which is one audit that covers all of your federal money. [y2] It shows the auditor [y2b] which programs to test. [y3] And the auditor gives [y3b] an opinion on the list itself. [title] In this video, we'll make the list for one county. We'll look at [spent] what counts as spent, [loans] an old loan, and [passed] work that somebody else does. Then we'll [build] fill in the schedule, [clust] group some programs, and hear [opin] the auditor's opinion. Last, there's [one] a smaller audit, for a group with one program.

## What counts as spent? (spent)

```screen
# Does __@ti1 Panda County__ need a single audit?
[left 38]
image whole-city-model 1:1 w=480
[right]
big @li The line: __@li2* $1,000,000__ // of federal money spent in a year
list plain
- @ru It runs __@ru2 schools__, __@ru3 a clinic__, and __@ru4 job training__
--- @job
# Look for the money __@ti2 that was spent__
stack max=700000 The job training grant: __@jo1 $700,000__ awarded
- @jo2 green 400000 __@jo2b $400,000__ ;; Spent: it counts
- @jo3 (hatch) 300000 __@jo3b $300,000__ ;; Not spent yet
text @jo4 The rest counts __@jo4b in the year it is spent__
--- @meal
# Money and food for __@ti3 school meals__
buckets h=210
- @me1 ![public-school] Cash, through the state
  - @me2 The county spent __@me2b $250,000__
  - @me3 It is __@me3b* still federal money__
- @me4 ![donated-food] Food from the government
  - @me5 The county used __@me5b $50,000__ of it
  - @me6 Worth its __@me6b* fair market value__ // when it arrived
--- @no
# These two __@ti4=yellow do not count__
buckets h=210
- @no1 ![hospital] $120,000 from Medicare
  - @no2 It pays the clinic // __@no2b for treating patients__
  - @no3 That is __@no3b=yellow not a federal award__
- @no4 ![class-supplies] $80,000 from the next county
  - @no5 Panda County __@no5b trains its staff__
  - @no6 That is __@no6b=yellow just a sale__
--- @far
# So far, the county is __@ti5 under the line__
stack max=1000000 Spent so far: __@fa3 $700,000__
- @fa1 green 400000 __@fa1b $400,000__ ;; Job training
- @fa2 green 300000 __@fa2b $300,000__ ;; School meals, with the food
- (hatch) 300000 $300,000 ;; Left to the line
```

[ti1] This is Panda County. [ru] It runs [ru2] schools, [ru3] a clinic, and [ru4] a job training program, all with some federal money. Does it need a single audit? It does [li] if it spent [li2] $1 million or more of federal money during the year. [job] So look for the money [ti2] that was spent. [jo1] The county was awarded a grant of $700,000 for job training. [jo2] This year, it spent [jo2b] $400,000 of that, so $400,000 counts. [jo3] The other [jo3b] $300,000 isn't spent yet. [jo4] It'll count [jo4b] in the year when the county spends it. [meal] Next, [ti3] the school meals. [me1] The state sent the county some federal cash for meals, [me2] and the county spent [me2b] $250,000. [me3] It's [me3b] still federal money, so it counts. [me4] The government also sends schools some food. [me5] The county used [me5b] $50,000 of that food. No cash moved, but it counts, too. [me6] You value it at [me6b] fair market value, on the day it arrived. [no] Now, two amounts that [ti4] don't count. [no1] The clinic got $120,000 from Medicare. [no2] Medicare is paying [no2b] for the treatment of patients, [no3] so it's [no3b] not a federal award. [no4] And the next county paid Panda County $80,000, out of its own federal grant, [no5] because Panda County [no5b] trained its staff. [no6] For Panda County, that's [no6b] just a sale. [far] So where are we? [fa1] Job training is [fa1b] $400,000, [fa2] and school meals are [fa2b] $300,000. [fa3] That's $700,000, [ti5] and it's under the line.

## A loan from years ago (loans)

```screen
# Federal loans have __@ti1 a rule of their own__
[left 38]
image loan 1:1 w=440
[right]
big @lo1 Count the __@lo1b* new loans__ of this year
big @lo2 Then add the __@lo2b* old loans__
list plain
- @lo3 But only if they still have // __@lo3b rules to follow__, besides paying them back
- @lo4 Until one is paid back, the government // __@lo4b can lose the money__
--- @cl
# The county borrowed __@ti2 to build its clinic__
[left 36]
image hospital 1:1 w=440
[right]
eq @cl1 $260,000 | @cl3 + $90,000 | @cl4 = ((@cl4+0.3 $350,000))
list plain
- @cl1 Still owed on January 1: __@cl1b $260,000__
- @cl2 It must still __@cl2b run the building as a clinic__
- @cl3 New this year: __@cl3b $90,000__
--- @sum
# Panda County __@ti3 does need a single audit__
bridge h=420 $
- @su1 (start) Job // training | 400000
- @su2 School // meals | +300000
- @su3 New loan | +90000
- @su4 Old loan | +260000
- @su5 (total) Spent | ((@su5b 1050000))
--- @mi
# What if you __@ti4=yellow forget the old loan__?
stack max=1250000 The right total
- @mi1 green 1050000 __@mi1b $1,050,000__ ;; A single audit
- (mark) 1000000 The line
stack max=1250000 Without the old loan
- @mi2 gray 790000 __@mi2b=yellow $790,000__ ;; It looks like no audit
- @mi2 (hatch) 260000 $260,000
- (mark) 1000000 The line
```

But the county also has federal loans, and loans have [ti1] a rule of their own. [lo1] You count [lo1b] the new loans of this year. [lo2] And you add [lo2b] the old ones, [lo3] if they still have [lo3b] rules to follow, besides paying them back. Why count an old loan again? [lo4] Because until it's paid back, the government [lo4b] can still lose that money. [cl] Here's the loan. The county borrowed [ti2] to build its clinic. [cl1] On January 1, it still owed [cl1b] $260,000 from earlier years. [cl2] And there's still a rule to follow. It has to [cl2b] run the building as a clinic. So the old $260,000 counts. [cl3] This year, it borrowed [cl3b] another $90,000. [cl4] That makes $350,000. [sum] Now add it all up. [su1] Job training, $400,000. [su2] School meals, $300,000. [su3] The new loan, $90,000. [su4] And the old loan, $260,000. [su5] That's [su5b] $1,050,000, so [ti3] the county does need a single audit. [mi] Look at what that old loan did. [mi1] With it, you have [mi1b] $1,050,000. [mi2] If you [ti4] forget it, you have [mi2b] $790,000, and you'd think that there's no audit at all.

## When somebody else does the work (passed)

```screen
# The county __@ti1 paid others__ to help
table The job training grant | Spent
- @pa1 The county's own staff | $100,000
- @pa2 Cub Works, a nonprofit | ((@pa2b=black 250,000))
- @pa3 Polar Inc., a software company | ((@pa3b=black 50,000))
- @pa4 (total) Panda County counts __@pa4b* all of it__ | ((@pa4c $400,000))
text @pa5 Does it count for __@pa5b the ones who got it__, too?
--- @cub
# Cub Works does __@ti2 part of the county's job__
[left 38]
image tutoring 1:1 w=460
[right]
big @cu0 It is a __@cu1* subrecipient__
list plain
- @cu2 It decides __@cu2b who gets the training__
- @cu3 It is judged by __@cu3b the program's goals__
- @cu4 It follows __@cu4b the grant's rules__
text @cu5 The $250,000 is __@cu5b* federal money to it, too__
--- @pol
# Polar Inc. just makes __@ti3 a sale__
[left 38]
image software-box 1:1 w=460
[right]
big @po0 It is a __@po1* contractor__
list plain
- @po2 This is __@po2b its normal business__
- @po3 It sells __@po3b to many customers__
- @po4 It has __@po4b competitors__
text @po5 The $50,000 is __@po5b=yellow not federal money to it__
--- @who
# __@ti4 Who decides__ which one it is?
[left 38]
image handshake 1:1 w=480
[right]
big @wh1 The county does
list plain
- @wh2 It passes the money on, so it is // __@wh2b* the pass-through entity__
- @wh3 It looks at __@wh3b* what really happens__, // and not at the contract's title
- @wh4 __@wh4b=yellow No single clue__ decides it
```

For job training, the county [ti1] paid others to help. [pa1] It spent $100,000 on its own staff. [pa2] It paid [pa2b] $250,000 to Cub Works, a nonprofit. [pa3] And it paid [pa3b] $50,000 to Polar Inc., for software. [pa4] The county counts [pa4b] all of it, [pa4c] $400,000, because paying somebody else is spending, too. [pa5] But does it count for [pa5b] the ones who got it, too? That depends on what they do. [cub] Cub Works does [ti2] part of the county's job. [cu2] It decides [cu2b] who gets the training. [cu3] It's judged by [cu3b] the program's goals, such as how many people find work. [cu4] And it follows [cu4b] the grant's rules. [cu0] So it's called [cu1] a subrecipient. [cu5] When it spends this $250,000, that's [cu5b] federal money on its own list, too. [pol] Polar Inc. just makes [ti3] a sale. [po2] Selling software is [po2b] its normal business. [po3] It sells the same thing [po3b] to many customers, [po4] and it has [po4b] competitors. [po0] So it's [po1] a contractor, [po5] and the $50,000 is [po5b] not federal money on its side. [who] So [ti4] who decides which one it is? [wh1] The county does. [wh2] It passes the money on, so it's called [wh2b] the pass-through entity. [wh3] It looks at [wh3b] what really happens, and not at the contract's title. [wh4] And [wh4b] no single clue decides it.

## Filling in the schedule (build)

```screen
# The county __@ti1 makes the list__, not the auditor
statement Panda County ;; Schedule of Expenditures of Federal Awards, Year 1 | Number | Spent
- @bu1 (label) __@bu1b Department of Agriculture__
- @bu2 > __@bu2b Passed through the state__, award 4471 | |
- @bu3 >> School breakfasts | 10.553 | ((@bu3b=black $70,000))
- @bu4 >> School lunches, with the food | 10.555 | 230,000
- @bu5 > Clinic loans | 10.766 | 350,000
- @bu6 (label) __@bu6b Department of Labor__
- @bu7 > Job training | 17.274 | 400,000
- @bu8 (double) __@bu8b=arrow Total__ | | ((@bu8c $1,050,000))
--- @num
# Every program has __@ti2 a number__
[left 38]
image checklist 1:1 w=440
[right]
big @nu1 Its __@nu1b* Assistance Listing number__
list plain
- @nu2 Older books call it the __@nu2b CFDA number__
- @nu3 The first two digits // stand for __@nu3b the agency__: __@nu3c 10__ is Agriculture
--- @sub
# One more column: __@ti3 money passed on__
table Program | Spent | To subrecipients
- @sb1 Job training | $400,000 | ((@sb1b $250,000))
list plain
- @sb2 Cub Works goes __@sb2b* in this column__
- @sb3 Polar Inc. __@sb3b=yellow does not__, because it is a contractor
--- @note
# Under the schedule, there are __@ti4 notes__
[left 36]
image notes 1:1 w=440
[right]
list plain
- @nt1 Which __@nt1b accounting policies__ the county used
- @nt2 What it __@nt2b* still owes__ on loans at year-end
- @nt3 If it uses the __@nt3b* 15% rate__ for indirect costs
--- @bal
# One loan, __@ti5=yellow two balances__
timeline 0..12 pad=60
- @ba1 0 w=420 January 1 ;; $260,000 owed
- @ba2 12 w=420 December 31 ;; $330,000 owed
- @ba3 span green 0..12 Borrowed $90,000, paid back $20,000
buckets
- @bb1 In the total
  - @bb1b The balance __@bb1c* at the start__, // plus the new loan
- @bb2 In the notes
  - @bb2b The balance __@bb2c* at the end__
--- @ind
# What is __@ti6 the 15% rate__?
[left 38]
image bills 1:1 w=440
[right]
big @in1 For __@in1b indirect costs__
list plain
- @in2 Rent, power, and office staff // __@in2b help every program__
- @in3 With no rate agreed with the government, // you can charge up to __@in3b* 15%__
- @in4 This is the __@in4b* de minimis__ rate // (it was __@in4c=yellow 10%__ before)
```

Now let's fill in the schedule. [ti1] The county makes it, and never the auditor. It goes agency by agency. [bu1] First comes [bu1b] the Department of Agriculture. [bu2] The money for meals [bu2b] came through the state, so the schedule names the state, and gives the state's number for the award. [bu3] Breakfasts, [bu3b] $70,000. [bu4] Lunches, $230,000, with the food in it. [bu5] Then the clinic loans, $350,000. [bu6] Next is [bu6b] the Department of Labor, [bu7] with $400,000 of job training. [bu8] And [bu8b] the total is [bu8c] $1,050,000. [num] See the numbers in the middle? Every program has [ti2] one. [nu1] It's called [nu1b] the Assistance Listing number, [nu2] and older books call it [nu2b] the {CFDA|C F D A} number. [nu3] The first two digits stand for [nu3b] the agency, so [nu3c] 10 is Agriculture. [sub] The schedule needs one more column, for [ti3] money that's passed on. [sb1] Of the $400,000, [sb1b] $250,000 went to subrecipients. [sb2] That's Cub Works, so it goes [sb2b] in this column. [sb3] Polar Inc. [sb3b] doesn't, because it's a contractor. [note] Under the schedule, there are [ti4] notes. [nt1] They say which [nt1b] accounting policies the county used. [nt2] They say what it [nt2b] still owes on its loans at the end of the year. [nt3] And they say if it uses [nt3b] the 15% rate for indirect costs. [bal] Be careful with the loans, because there are [ti5] two balances. [ba1] On January 1, the county owed $260,000. [ba3] During the year, it borrowed $90,000, and paid back $20,000. [ba2] So on December 31, it owed $330,000. [bb1] [bb1b] The total uses the balance [bb1c] at the start, plus the new loan. [bb2] [bb2b] The notes show the balance [bb2c] at the end. [ind] And what's [ti6] the 15% rate? [in1] It's for [in1b] indirect costs. [in2] Think of rent, power, and office staff, which [in2b] help every program a little. [in3] If a group has no rate of its own, agreed with the government, it can charge a flat rate, [in3b] up to 15%. [in4] That's called [in4b] the de minimis rate, and it was [in4c] 10% before.

## Programs that count as one (clust)

```screen
# Breakfasts and lunches are __@ti1 a cluster__
text @ch4 A cluster is a group of programs that __@ch4b* share the same rules__
table In the schedule | Spent
- @ch1 School breakfasts | $70,000
- @ch2 School lunches | 230,000
- @ch3 (total) __@ch5b The whole cluster__ | ((@ch3b $300,000))
--- @kin
# There are __@ti2 three kinds__ of cluster
cards h=210
- @ki1 ![lab] __@ki1b* Research and // development__ ;; From every agency
- @ki2 ![student] __@ki2b* Student financial aid__ ;; Grants and loans // for students
- @ki3 ![public-school] __@ki3b* Other clusters__ ;; Named by __@ki4 the government__, // or by __@ki5 a state__
--- @tes
# A cluster counts __@ti3* as one program__
[left 38]
image funded-research-lab 1:1 w=470
[right]
big Koala University's research
list plain
- @te1 __@te1b 15 grants__, from __@te1c 4 agencies__
- @te2 The biggest one is __@te2b $500,000__
- @te3 All together, they are __@te3b $5,400,000__
--- @lin
# Add up the cluster __@ti4* first__, and then compare
[left 50]
columns h=380 $
- @ln1 The biggest // grant | ((@ln1b=black 500000))
- @ln2 green The whole // cluster | ((@ln2b 5400000))
[right]
big @ln0 The Type A line: __@ln0b $1,000,000__
list plain
- @ln5 One grant is __@ln5b=yellow under it__
- @ln6 The cluster is far over it: // __@ln3* one Type A program__
- @ln4 If it is picked, it is __@ln4b tested as one__
```

Breakfasts and lunches are [ti1] a cluster. [ch4] That's a group of programs that [ch4b] share the same rules. The schedule lists each one, [ch1] $70,000 [ch2] and $230,000, [ch3] and then gives [ch5b] one total for the cluster, [ch3b] $300,000. [kin] There are [ti2] three kinds. [ki1] [ki1b] Research and development is one cluster, even when the grants come from different agencies. [ki2] [ki2b] Student financial aid is another. [ki3] And there are [ki3b] other clusters, such as school meals. [ki4] The government names those in its guide for auditors, [ki5] or a state does. [tes] Why does this matter? When the auditor picks programs to test, a cluster counts [ti3] as one program. Take Koala University. [te1] It has [te1b] 15 research grants, from [te1c] 4 agencies. [te2] The biggest one is [te2b] $500,000. [te3] All together, they come to [te3b] $5.4 million. [lin] A big program is called Type A, [ln0] and here, the line for that is [ln0b] $1 million. [ln1] Even the biggest grant, at [ln1b] $500,000, [ln5] is [ln5b] under it. But you add up the cluster [ti4] first. [ln2] [ln2b] $5.4 million [ln6] is far over the line, so research is [ln3] one Type A program. [ln4] And if it's picked, it's [ln4b] tested as one.

## What the auditor says about it (opin)

```screen
# The auditor __@ti1 checks the list__
[left 38]
image audit 1:1 w=480
[right]
list plain
- @op1 Does it agree with __@op1b the accounting records__?
- @op2 Is __@op2b anything missing__, // like an old loan?
--- @wor
# Then the auditor __@ti2 gives an opinion__
[left 36]
image report 1:1 w=420
[right]
text The schedule is...
big @wo1 __@wo1b* fairly stated, // in all material respects,__
big @wo2 __@wo2b* in relation to the // financial statements as a whole__
--- @mea
# What does __@ti3 "in relation to"__ mean?
table The auditor's work on the list | Yes or no
- @ma1 The same materiality as the financial statements | __@ma1b* Yes__
- @ma2 A smaller materiality, just for the list | __@ma2b=yellow No__
- @ma3 Only "not aware of any problem," as in a review | __@ma3b=yellow No__
--- @sta
# Sometimes this opinion is __@ti4=yellow not possible__
[left 38]
image adverse-vs-disclaimer-twin 1:1 w=480
[right]
big The opinion on the financial statements is
list plain
- @st1 __@st1b=yellow* Adverse__ (they are wrong), or
- @st2 __@st2b=yellow* A disclaimer__ (no opinion at all)
text @st3 Then there is __@st3b nothing good to compare with__
```

So the county has made the list. Now [ti1] the auditor checks it. [op1] Does it agree with [op1b] the accounting records? [op2] And is [op2b] anything missing, like an old loan? [wor] Then the auditor [ti2] gives an opinion. The schedule is [wo1] [wo1b] fairly stated, in all material respects, [wo2] [wo2b] in relation to the financial statements as a whole. [mea] What does [ti3] "in relation to" mean? [ma1] The auditor uses [ma1b] the same materiality as for the financial statements. [ma2] So [ma2b] there's no smaller amount, just for the list. [ma3] It isn't a review, either, where you'd only say that you're [ma3b] not aware of any problem. [sta] And sometimes, it's [ti4] not possible. [st1] What if the opinion on the financial statements is [st1b] adverse, because they're wrong, [st2] or [st2b] a disclaimer, which is no opinion at all? [st3] Then there's [st3b] nothing good to compare the list with.

## A smaller audit for one program (one)

```screen
# A museum spends $1,200,000 __@ti1 from one grant__
[left 38]
image museum-banner 1:1 w=460
[right]
big @on0 Kodiak Children's Museum
list plain
- @on1 It is __@on1b over $1,000,000__, // so it needs an audit
- @on2 But it can choose __@on2b* a program-specific audit__
--- @gat
# It needs __@ti2 two yeses__
fork
- @ga1 Is all of the money from __@ga1b* one program__? ;; A cluster is one program | @ga1n No > A single audit
- @ga2 Is it free of any rule that requires // __@ga2b* an audit of its financial statements__? | @ga2n No > A single audit
- @ga3 (end) It can choose a program-specific audit
--- @chg
# Change __@ti3 one fact__, and ask again
[left 38]
image museum-cafe 1:1 w=440
[right]
big @cg1 It gets __@cg1b $30,000__ // from a __@cg1c second program__
list plain
- @cg2 Now it has two programs
- @cg3 So it needs __@cg3b=yellow* a single audit__
--- @res
# For research, the test is __@ti4 stricter__
[left 38]
image lab 1:1 w=440
[right]
list numbers
- @rs1 All of the awards come from __@rs1b* the same agency__
- @rs2 That agency __@rs2b* says yes in advance__
--- @wha
# What does the auditor __@ti5 look at__?
buckets h=190
- @wa1 ![museum-banner] The whole museum
  - @wa2 __@wa2b=yellow No audit__ of all its statements
  - @wa3 No programs to pick
- @wa4 ![coins] The one program
  - @wa5 A list of __@wa5b what it spent__
  - @wa6 Its __@wa6b controls__
  - @wa7 Did it __@wa7b follow the rules__?
```

Last, there's a smaller audit. [on0] Kodiak Children's Museum spent $1.2 million of federal money, all [ti1] from one grant. [on1] That's [on1b] over $1 million, so it needs an audit. [on2] But it can choose [on2b] a program-specific audit, which looks at that one program. [gat] It needs [ti2] two yeses. [ga1] Is all of the money from [ga1b] one program? For this test, a cluster is one program. [ga1n] If the answer is no, it's a single audit. [ga2] And is the museum free of any rule, in the law or in the grant, that requires [ga2b] an audit of its financial statements? [ga2n] If there is such a rule, it's a single audit, too. [ga3] With two yeses, the museum can choose. [chg] Now change [ti3] one fact. [cg1] The museum also spends [cg1b] $30,000 from a [cg1c] second program. [cg2] Now it has two, [cg3] so it needs [cg3b] a single audit. [res] For research, the test is [ti4] stricter. [rs1] All of the awards have to come from [rs1b] the same agency, [rs2] and that agency has to [rs2b] say yes in advance. [wha] So what does the auditor [ti5] look at? [wa1] [wa2] There's [wa2b] no audit of the whole museum's statements, [wa3] and there are no programs to pick. [wa4] The auditor reports on the one program: [wa5] [wa5b] what it spent, [wa6] its [wa6b] controls, [wa7] and if it [wa7b] followed the rules.

## The whole thing on one screen (recap)

```screen
# The schedule of federal awards
recap
- @r1 :coins: What counts | @r1b Money __@r1c* spent__, with food and loans
- @r2 :hand-coins: An old loan | @r2b Counts if it __@r2c* still has rules__
- @r3 :split: Somebody you pay | @r3b A __@r3c* subrecipient__ counts it, too
- @r4 :list-checks: The schedule | @r4b The __@r4c* county__ makes it
- @r5 :boxes: A cluster | @r5b Counts as __@r5c* one program__
- @r6 :scale: The auditor's opinion | @r6b __@r6c* In relation to__ the statements
- @r7 :target: Only one program | @r7b Maybe __@r7c* a smaller audit__
```

Here's the whole thing. [r1] [r1b] You count money that was [r1c] spent, and food and loans count, too. [r2] An old loan [r2b] counts if it [r2c] still has rules to follow. [r3] When you pay somebody else, you count it, [r3b] and [r3c] a subrecipient counts it, too. [r4] The schedule [r4b] is made by [r4c] the county, and never by the auditor. [r5] A cluster [r5b] counts as [r5c] one program. [r6] The auditor's opinion [r6b] is [r6c] in relation to the financial statements as a whole. [r7] And with only one program, [r7b] you may be able to choose [r7c] a smaller audit.

## Where to go next (outro)

[links] So before you ask what an auditor should test, ask what was spent, and who spent it. [next] In the next video, we'll leave public money, and write reports on numbers that haven't happened yet.
