---
number: 6.19
title: Spreadsheets, the cloud, // AI, and cyberattacks
subtitle: Four new ways for the numbers to go wrong
bear: fishing
voice: Tegan
spoken: shine
links: Information Technology Controls: the chapter, practice questions, and simulations
---

## Four places to look (hook)

```screen
# Some of the accounting happens __@h0=yellow somewhere else__
cards h=230
- @a1 ![spreadsheet] In __@a1+0.3 a spreadsheet__
- @a2 ![office-in-the-cloud] On somebody // __@a2+0.5 else's computers__
- @a3 ![robot] In __@a3+0.3* an AI__
--- @q0
# For each one, ask __@q00 three questions__
[left 38]
image baking 1:1 w=480
[right]
list numbers
- @q1 What does it do __@q1+0.9 for the financial statements__?
- @q2 What could __@q2+0.5=yellow go wrong__?
- @q3 What would __@q3+0.4* stop it__?
text @q4 Our company is Kodiak Bakeries Inc.
```

A company may have a good accounting system, and locks on all of it. But some of the accounting happens [h0] somewhere else. [a1] It's in a spreadsheet on somebody's desk. [a2] It's on computers that belong to another company. [a3] Or an AI is doing it. And any of these can be attacked. [q0] That sounds like a lot to learn. But for each one, you ask the same [q00] three questions. [q1] What does it do for the financial statements? [q2] What could go wrong? [q3] And what would stop it? [q4] We'll ask them at Kodiak Bakeries, which bakes bread for grocery stores. [title] In this video, we'll start with [sheet] a spreadsheet that has a twin. We'll see who looks after what when a program is [cloud] in the cloud, and what happens when [ai] an AI learns something new. Then somebody [attack] locks up the sales system, and we'll [back] look for what got lost. And at the end, we'll see what all of it [audit] does to your audit.

## A spreadsheet with a twin (sheet)

```screen
# Who built it? __@ti1 Not the IT department__
[left 38]
image spreadsheet 1:1 w=450
[right]
big @b1 End-user computing
list plain
- @b2 Spreadsheets and small databases // that __@b2+1.6 the accountants made__
- @b3 Often for the numbers that // take __@b3+1.5 the most judgment__
- @b4 And __@b4+0.2=yellow* nobody controls them__ // like the main system
--- @tw
# Two copies, and __@tw0=yellow two answers__
buckets h=200
- @c1 ![preparer] On her own computer
  - @c2 She adds a store that // may not pay __@c2+1.0 $25,000__
  - @c3 The allowance is __@c3+0.4 $85,000__
- @c4 ![moved-accounts] On the shared drive
  - @c5 The old one, without that store
  - @c6 __@c6+0.3=yellow $60,000__ goes in the ledger
text @c7 The books are wrong by ((@c7+0.8 $25,000))
--- @ct
# What would have __@ct0 stopped it__?
list ticks
- (v@d1) @d1 One copy, in a folder that __@d1+1.2 few people can open__
- (v@d2) @d2 __@d2+0.3 Locks__ on the formulas
- (v@d3) @d3 __@d3+0.3 Somebody else__ checks each change
- (v@d4) @d4 The list of stores __@d4+1.0* agrees with the system__
--- @nf
# What __@nf0=yellow wouldn't__?
cards h=230
- (x@e1) @e1 ![calendar] Saving a copy every month: // it keeps __@e1+1.5=yellow the mistake, too__
- (x@e2) @e2 ![typing] Checking her own work: // she'll __@e2+1.5=yellow* miss it again__
```

Let's start with the spreadsheet. Who built it? [ti1] It wasn't the IT department. [b1] The exam calls this end-user computing. [b2] It means spreadsheets, small databases, and other tools that the accountants made for themselves. [b3] You'll often find them behind the numbers that take the most judgment, such as bad debts and fair values. [b4] And nobody controls them the way that they control the main system. [tw] So here's what happened at Kodiak. There were two copies, and [tw0] two answers. [c1] An accountant works out the allowance, which is for customers who may never pay. [c2] In December, she adds a store that may not pay its $25,000. [c3] So her total is $85,000. [c4] But she saved it on her own computer. [c5] The one on the shared drive is the old one, without that store. [c6] And that's the one that went in the ledger, at $60,000. [c7] So the books are wrong by $25,000. [ct] What would have [ct0] stopped it? [d1] Keep one copy, in a folder that only a few people can open. [d2] Put locks on the formulas. [d3] Have somebody else check each change. [d4] And make sure that the list of stores agrees with the main system, so that nobody's left out. [nf] And what [nf0] wouldn't help? [e1] Saving a copy every month. That keeps the mistake, too. [e2] And it doesn't help if she checks her own work, because she'll miss it again.

## Who looks after what? (cloud)

```screen
# The cloud is __@ti1 somebody else's computers__
[left 46]
image cloud-shared-layers 1:1 w=540
[right]
list plain
- @f1 Some of the controls __@f1+0.5 move to them__
- @f2 __@f2+0.2=yellow* Never all__ of them
--- @md
# Three ways to rent __@md0 from the cloud__
cards h=230
- @h1 ![servers] The computers alone ;; @h1b __@h1b+0.3 Infrastructure__ // as a service (IaaS)
- @h2 ![office-in-the-cloud] A place to build // your own programs ;; @h2b __@h2b+0.3 Platform__ // as a service (PaaS)
- @h3 ![software-box] The whole program ;; @h3b __@h3b+0.3* Software__ // as a service (SaaS)
--- @g0
# So who looks after __@g00 what__?
table | Computers (IaaS) | Place to build (PaaS) | Program (SaaS)
- @g1 The machines | They do | They do | They do
- @g2 The operating system | __@g2b You do__ | They do | They do
- @g3 The program | __@g3b You do__ | __@g3c You do__ | They do
- @g4 Log-ins and data | __@g4b=yellow You do__ | __@g4b=yellow You do__ | __@g4b=yellow* You do__
--- @kb
# Kodiak Bakeries rents __@kb0 its billing program__
buckets h=200
- @i1 ![servers] The provider's part
  - @i2 The machines, and the program
  - @i3 Read __@i3+0.3* its SOC 1 report__
- @i4 ![restaurant] What we test at the bakery
  - @i5 Who can __@i5+0.2 log in__
  - @i6 The __@i6+0.2 settings__: prices and limits
  - @i7 Its own __@i7+0.3* data and reports__
--- @pk
# Can the company __@pk0 change the program__?
buckets h=230
- @k1 ![software-box] No, it's rented, or came in a box
  - Look hardest at // __@k1b log-ins and settings__
- @k2 ![typing] Yes, its own people wrote it
  - Look hardest at __@k2b* changes__
```

Next, the cloud. The cloud is just [ti1] somebody else's computers. [f1] So when a company moves there, some of the controls move to the other company. [f2] But never all of them. Which ones? That depends on what it rents. [md] There are three ways to rent [md0] from the cloud. [h1] You can rent the computers alone. [h1b] The exam calls that infrastructure as a service. [h2] You can rent a place to build your own programs. [h2b] That's platform as a service. [h3] Or you can rent the whole program, all finished, [h3b] and that's software as a service. [g0] So who looks after [g00] what? [g1] In all three, the provider looks after the machines. [g2] The operating system is what runs the machine, such as Windows. [g2b] If you rent only the computers, that's your job. [g3] And the program itself? [g3b] You look after it in the first, [g3c] and in the second. [g4] But now look at the last row. Who can log in, and the data. [g4b] That's you, every time. [kb] Kodiak rents [kb0] its billing program, all finished. [i1] So how do we audit that? [i2] The machines and the program are the provider's part. [i3] For those, we read its SOC 1 report, where another auditor tests its controls. [i4] But there's a part that nobody else will test for us. [i5] Who can log in. [i6] The settings, such as prices, and how much credit a store can have. [i7] And the data and the reports that come out. [pk] The same idea works for any program. Ask if the company can [pk0] change it. [k1] If it rents the program, or bought it in a box, it can't. [k1b] So look hardest at the log-ins and the settings. [k2] If its own programmers wrote it, they can change anything, [k2b] so look hardest at changes.

## When the AI learns something new (ai)

```screen
# An AI is __@ti1 one more program__
[left 38]
image robot-matches-invoices 1:1 w=470
[right]
text @l1 It reads each bill, and picks __@l1+1.3 an account__
list plain
- @l2 It learns from old bills, // and from __@l2+1.3=yellow their mistakes__
- @l3 It can sound __@l3+0.4=yellow sure, and be wrong__
- @l4 It may not say __@l4+0.6=yellow* why__
--- @jl
# In July, it __@jl0=yellow changed__
columns h=400
- @m1 June | 2
- @m2 July | 9
small Bills in every 100 that went to the wrong account
text @m3 It had half a year of new bills, and __@m4=yellow* nobody tested it__
--- @ov
# Five ovens went to __@ov0=yellow the wrong account__
[left 38]
image oven 1:1 w=440
[right]
eq @n1 5 ovens × $6,000 | @n1b = ((@n1b+0.3 $30,000))
text @n2 Supplies expense is __@n2+0.6=yellow too high__
text @n3 Equipment is __@n3+0.3=yellow* too low__
--- @rt
# A new version is __@rt0* a program change__
svg h=390
<trail y="240" stops="o1 200, o2 720, o3 1240" />
<g data-at="o1"><picture name="test-once-machine" x="200" y="188" width="210" height="180" /><text x="200" y="330" text-anchor="middle" hl="o1+0.4">Test it on old bills</text></g>
<g data-at="o2"><picture name="signing" x="720" y="188" width="200" height="180" /><text x="720" y="330" text-anchor="middle" hl="o2+0.5">Somebody else says yes</text></g>
<g data-at="o3"><picture name="robot" x="1240" y="188" width="190" height="180" /><text x="1240" y="330" text-anchor="middle" hl="o3+0.3*">Then use it</text></g>
--- @wh
# And after that, __@wh0 keep watching__
buckets h=190
- @r1 ![ai-schedule-magnifier] This helps
  - @r2 A person checks its answers // __@r2+1.0 before__ they're in the ledger
  - @r3 Somebody counts __@r3+0.4* its mistakes__
- @r4 ![locked-files] This doesn't
  - @r5 Secret codes, or a backup
  - @r6 The answers would be __@r6+0.5=yellow* just as wrong__
```

Now, the AI. To an auditor, an AI is [ti1] one more program. [l1] At Kodiak, it reads each bill, and picks an account for it. What could go wrong? [l2] It learns from old bills, so it also learns from their mistakes. [l3] It can sound sure, and be wrong. [l4] And it may not be able to tell you why it chose what it did. [jl] And there's one more, and it's easy to miss. In July, it [jl0] changed. [m1] In June, two bills in every hundred went to the wrong account. [m2] In July, it was nine. [m3] Why? That month, somebody taught it with half a year of new bills, and then just switched it on. [m4] Nobody tested it. [ov] So what did that do? Five new ovens went to [ov0] the wrong account. [n1] They cost $6,000 each, [n1b] so that's $30,000. [n2] Supplies expense is too high, [n3] and equipment is too low. [rt] When you teach an AI something new, that's [rt0] a program change, like any other. [o1] So first, test the new version on old bills, where you know the right answer. [o2] Somebody else says yes. [o3] And only then does it go to work. [wh] After that, [wh0] keep watching. [r1] What helps? [r2] A person checks its answers before they're in the ledger. [r3] And somebody counts its mistakes every month, so that a jump from two to nine gets noticed. [r4] What doesn't help? [r5] Putting the bills in a secret code, or making a backup. Those are good things to do. [r6] But the answers would be just as wrong.

## Somebody locks the door (attack)

```screen
# In 2023, somebody got into __@ti1=yellow Clorox's computers__
[left 38]
image grocery-aisle 1:1 w=460
[right]
list plain
- @s1 It had to handle orders __@s1+0.7 by hand__
- @s2 Stores __@s2+0.2=yellow ran out__
- @s3 Sales that quarter fell __@s3+0.6=yellow 20%__
- @s4 The attack cost it // about __@s4+0.8* $24 million__ that quarter
small The Clorox Company, quarterly report for September 30, 2023
--- @rw
# At Kodiak Bakeries, the files are __@rw0=yellow locked__
timeline 0..12 pad=0
- year gray 0..12 From August, Year 2
- @t1 2.7 w=300 September 4 ;; Locked
- @t2 4.9 w=300 October 2 ;; Back again
- @t3 11.6 w=300 December 31 ;; Year-end
- @t4 span green 2.7..4.9 __@t4+0.3=yellow* On paper__
--- @pp
# The bread __@pp0 still goes out__
cards h=250
- @u1 ![delivery-truck] Each driver // __@u1+0.5 writes a slip__
- @u2 ![typing] Four weeks later, // somebody __@u2+1.0=yellow* types them all in__
```

Now for the attack. It happens to real companies. In August 2023, somebody got into [ti1] the computers at Clorox, which makes bleach and a lot of other things. [s1] For weeks, it had to handle orders by hand. [s2] Stores ran out of its products. [s3] That quarter, its sales fell 20%, and it said that the attack was the main reason. [s4] And the attack cost it about $24 million, in that one quarter. [rw] At Kodiak, it's ransomware. Somebody [rw0] locks up your files, and asks for money to open them. [t1] On September 4, the sales system is locked. [t2] Four weeks later, on October 2, it's back. [t3] That's almost three months before the end of the year. [t4] And for those four weeks, everything's on paper. [pp] People still want bread, so the trucks [pp0] still go out. [u1] At each store, the driver writes a slip. [u2] And when the system's back, somebody has to sit down and type them all in.

## What got lost? (back)

```screen
# Which slip __@ti1=yellow never got typed__?
[left 42]
image missing-invoice 1:1 w=560
[right]
table Four weeks in September |
- @v1 Slips from the drivers | 900
- @v2 Bills in the system | 862
- (total) @v3 Missing | ((@v3+0.3 38))
text @v4 Is anything missing? That's __@v4+1.0 completeness__
text @v5 After an attack, it's __@v5+1.2* the first worry__
--- @as
# Why isn't it __@as0 something else__?
table What could be wrong? | At Kodiak Bakeries
- @w1 A sale that isn't real | No, the truck went out
- @w2 A sale in the wrong year | No, it was __@w2b all by October 2__
- @w3 A sale that's missing | __@w3+0.9=yellow* Yes__, it's still on paper
--- @wy
# Start with __@wy0 the paper__
svg h=400
<arrow x="0" y="20" width="1460" class="green" data-at="x1" text="From the slips to the bills: you find the 38" />
<g data-at="x2"><picture name="shipping-log" x="220" y="330" width="260" height="200" /></g><text x="220" y="385" text-anchor="middle" data-at="x2" hl="x2+0.4">900 slips</text>
<g data-at="x3"><picture name="invoice" x="1200" y="330" width="240" height="190" /></g><text x="1200" y="385" text-anchor="middle" data-at="x3">862 bills</text>
text @x4 The other way, you'd find 862 out of 862, // and __@x5=yellow* nothing missing__
--- @mo
# And four __@mo0 more things__ to ask
list plain
- @y1 Did the data come back __@y1+0.5 whole__? ;; Compare it with what was there before
- @y2 Did anybody use the open door __@y2+0.9 to pay themselves__?
- @y3 What does the company __@y3+0.6 owe__ now? ;; Repairs, customers, and insurance
- @y4 And what has to go __@y4+0.5* in the notes__?
```

So what could go wrong in all that typing? A slip could [ti1] never get typed. [v1] The drivers wrote 900 slips. [v2] The system has 862 bills for those four weeks. [v3] So 38 are missing. [v4] When you ask if anything is missing, that's completeness. [v5] And after an attack like this, it's the first thing to worry about. [as] Why isn't it [as0] something else? [w1] Did somebody make up a sale? That isn't the worry here, because the trucks really went out. [w2] Is a sale in the wrong year? No. [w2b] They were all made by October 2, long before the year ended. [w3] But a sale that's still on paper isn't in the books at all. [wy] So how do you find the 38? You start with [wy0] the paper. [x1] Go from the slips to the bills. [x2] Take the slips, [x3] and look for each one in the system. [x4] What if you went the other way? You'd start with 862 bills, find a slip for every one, [x5] and think that nothing was missing. [mo] And there are four [mo0] more things to ask. [y1] Did the data come back whole? Compare it with what was there before. [y2] Did anybody use the open door to pay themselves? [y3] And what does the company owe now? There may be repairs, angry customers, and insurance. [y4] And some of that may have to go in the notes.

## What it does to your audit (audit)

```screen
# What we do at __@ti1 Kodiak Bakeries__
table It happened here | So we...
- @z1 The spreadsheet | Check the list of stores, and __@z1b add it up ourselves__
- @z2 The cloud | Read the SOC 1 report, and __@z2b test the log-ins__
- @z3 The AI | Look at bills from __@z3b July on__
- @z4 The attack | Go from __@z4b* the slips to the bills__
--- @nc
# Weak controls usually mean __@nc0 more testing__
stack max=1000 If the controls work
- @aa1 green 500 Test the controls
- @aa2 gray 350 Test the numbers
stack max=1000 If they don't
- @aa3 gray 950 __@aa3+0.5* Test many more of the numbers__
--- @pa
# What if there's __@pa0=yellow nothing on paper__?
[left 38]
image servers 1:1 w=440
[right]
list plain
- @ab1 A store online makes // __@ab1+0.6 2 million small sales__
- @ab2 The only record is __@ab2+0.5=yellow in the system__
- @ab4 So you'd be asking it // __@ab4+0.8 about itself__
text @ab3 Then testing numbers isn't enough. // You __@ab3+2.0* have to test the controls__
--- @ne
# And if those controls __@ne0=yellow don't work__?
[left 38]
image shrug 1:1 w=480
[right]
text @ac1 You may not have // __@ac1+0.6=yellow enough evidence__
text @ac2 And that can change // __@ac2+0.5* your opinion__
```

So what does all this do to your audit? Here's what we'd do at [ti1] Kodiak. [z1] For the spreadsheet, we check that the list of stores is complete, [z1b] and add it up ourselves. [z2] For the cloud, we read the SOC 1 report, [z2b] and test the log-ins at the bakery. [z3] For the AI, we look hardest at the bills from [z3b] July on. [z4] And for the attack, we go from [z4b] the slips to the bills. [nc] There's a pattern here. When controls are weak, we usually do [nc0] more testing of the numbers. [aa1] If the controls work, we test them, [aa2] and then we need to test fewer of the numbers. [aa3] If they don't, we can't lean on them, so we test a lot more of the numbers. [pa] But that doesn't always work. What if there's [pa0] nothing on paper? [ab1] Think of a store online, with two million small sales. [ab2] The only record of them is in the system. You could look at screens all day, [ab4] and you'd only be asking the system about itself. [ab3] So testing the numbers isn't enough by itself, and you have to test the controls. [ne] And if those controls [ne0] don't work? [ac1] Then you may not be able to get enough evidence. [ac2] And that can change your opinion.

## Recap (recap)

```screen
# New tools, and __@ti1 the same three questions__
recap
- @v01 :circle-question-mark: Ask | What does it do, __@v1b* what could go wrong, what stops it__?
- @v02 :table: Spreadsheet | One copy, and __@v2b* somebody else checks it__
- @v03 :cloud: The cloud | You always keep __@v3b* the log-ins and the data__
- @v04 :bot: The AI | New version? __@v4b* Test it first__
- @v05 :lock: The attack | Look for __@v5b* what's missing__
- @v06 :file-x: No paper | You __@v6b* have to test the controls__
```

So these are new tools, and [ti1] the same three questions. [v01] What does it do, [v1b] what could go wrong, and what would stop it? [v02] A spreadsheet needs one copy, and [v2b] somebody else to check it. [v03] In the cloud, you always keep [v3b] the log-ins and the data. [v04] When an AI learns something new, [v4b] test it first. [v05] After an attack, look for [v5b] what's missing. [v06] And when there's nothing on paper, you [v6b] have to test the controls.

## Send-off (outro)

[links] The tools will keep changing. The questions won't. [next] In the next video, we get a SOC report on a client's payroll company, and it has holes in it. We'll work out how much each hole matters. [date] Go and get some air first.
