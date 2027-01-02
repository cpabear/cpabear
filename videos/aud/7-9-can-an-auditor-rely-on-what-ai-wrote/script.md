---
number: 7.9
title: Can an auditor rely // on what AI wrote?
subtitle: Four checks on a schedule built by a machine
bear: high-five
voice: Wren
spoken: shine
links: Reliability of Data and Information: the chapter, practice questions, and simulations
---

## It looks perfect, so test it (hook)

```screen
# Can an auditor rely on __@h0 what AI wrote__?
[left 38]
image robot 1:1 w=480
[right]
big @h1 Artificial intelligence (AI) __@h1b reads contracts__
list plain
- @h2 It writes __@h2b a neat schedule__, in minutes
- @h3 That is still __@h3b* the company's information__
- @h4 So __@h4b test it__ before you rely on it
--- @po
# An AI tool read __@po0 Polar Inc.'s leases__
[left 38]
image shops 1:1 w=520
[right]
big @p1 Polar Inc. rents __@p1b shops and warehouses__
list plain
- @p2 The tool lists each lease's // __@p2b rent, dates, and term__
- @p3 Polar Inc.'s __@p3b* lease liability__ // comes from that list
--- @qu
# Ask the same four questions, __@qu5* and one more__
list numbers
- @q1 __@q1b Completeness__ ;; Is a lease missing?
- @q2 __@q2b Accuracy__ ;; Is a term wrong?
- @q3 __@q3b Authenticity__ ;; Is it what it says it is?
- @q4 __@q4b Susceptibility to management bias__ ;; Did somebody steer it?
- @q5 __@q5b Controls__ ;; Who looks after the tool?
```

Can an auditor rely on [h0] something that AI wrote? [h1] Companies now let artificial intelligence, or {AI|A I}, [h1b] read their contracts. [h2] It writes [h2b] a neat schedule in minutes, and the schedule looks perfect. [h3] But it's still [h3b] the company's information. [h4] So you have to [h4b] test it before you rely on it. [po] Our company is [po0] Polar Inc. [p1] It rents [p1b] shops and warehouses. [p2] An {AI|A I} tool read the leases, and listed [p2b] the rent, the dates, and the term of each one. [p3] Polar's [p3b] lease liability comes straight from that list. [qu] You ask the same questions as for any other report. [q1] Is it [q1b] complete? [q2] Is it [q2b] accurate? [q3] Is it [q3b] authentic, so is it really what it says it is? [q4] And could somebody have steered it? That's called [q4b] susceptibility to management bias. [qu5] With a tool, there's one more. [q5] What [q5b] controls look after it? [title] In this video, we'll see how {AI|A I} can go wrong on each one. Did it [comp] read every lease? Did it [acc] make something up? Did it [auth] read the right papers? [bias] What was it told to do? Then, [controls] who looks after the tool, and [decide] can you use the schedule? We'll finish with [blackbox] a tool that nobody can explain, and [firmai] your own firm's {AI|A I}.

## Did it read every lease? (comp)

```screen
# How many leases did it __@co0 really read__?
stack max=240 Leases in Polar Inc.'s folder: 240
- @c1 gray 231 __@c1b 231__ ;; The tool read these
- @c2 green 9 __@c2b=yellow 9__ ;; Skipped
text @c3 The tool's own log shows __@c3b* what it skipped__
--- @sk
# A person __@sk0 would have asked for help__
[left 38]
image coffee-spill 1:1 w=480
[right]
list plain
- @s1 Some pages were __@s1b bad scans__
- @s2 Some had __@s2b changes written on by hand__
- @s3 The tool __@s3b=yellow* left them out__, // and the schedule still looked finished
--- @re
# What if a lease was __@re0 never in the folder__?
[left 38]
image landlord 1:1 w=500
[right]
list numbers
- @r1 List every landlord // that Polar Inc. __@r1b pays each month__
- @r2 Look for each one __@r2b on the schedule__
text @r3 You find __@r3b=yellow* 3 more leases__
--- @to
# So how many leases __@to0 are there__?
bridge h=340
- @t1 (start) On the schedule | 231
- @t2 Skipped by the tool | +9
- @t3 Never in the folder | +3
- @t4 (total) All the leases | ((@t4b 243))
text @t5 The schedule is missing __@t5b=yellow* 12 leases__
```

First, [co0] did the tool read every lease? Polar has 240 leases in its folder. [c3] The tool keeps a log of [c3b] what it did. [c1] The log says that it read [c1b] 231, [c2] and skipped [c2b] 9. [sk] Why did it skip them? [s1] Some were [s1b] bad scans. [s2] Some had [s2b] changes written on them by hand. [sk0] A person would have asked for help. [s3] The tool just [s3b] left them out, and the schedule still looked finished. [re] But what about a lease that was [re0] never in the folder? The log can't tell you about that one. So you need another source. [r1] If Polar rents a building, it pays somebody for it. So you list every landlord that it [r1b] pays each month, [r2] and look for each one [r2b] on the schedule. [r3] You find [r3b] 3 more leases. [to] So let's count [to0] again. [t1] The schedule has 231. [t2] Add the 9 that the tool skipped, [t3] and the 3 that nobody gave it. [t4] Polar really has [t4b] 243 leases. [t5] So the schedule is missing [t5b] 12 of them.

## Did it make something up? (acc)

```screen
# An AI tool can __@ac0=yellow make things up__
[left 38]
image ai-schedule-magnifier 1:1 w=500
[right]
list plain
- @a1 It can __@a1b misread__ a number or a date
- @a2 It can __@a2b=yellow* invent a term__ ;; @a3 People call this a hallucination
- @a4 So compare a sample // with __@a4b* the signed leases__
--- @le
# Look at lease 118, __@le0 line by line__
[left 50]
doc Signed lease ;; Lease 118
- @d1 Rent | $8,500 a month
- @d2 Term | 5 years
- (hl@d3b) @d3 Free rent | None
[right]
doc AI schedule ;; Lease 118
- @d1b Rent | $8,500 a month
- @d2b Term | 5 years
- @d4 Free rent | __@d4b=yellow* 6 months__
--- @ef
# What does that __@ef0 do to the payments__?
table Lease 118 | Months | Rent | Payments
- @e1 Signed lease | @e1b 60 | @e1c $8,500 | @e1d ((@e1d+0.3=black $510,000))
- @e2 AI schedule | @e2b 54 | @e2c $8,500 | @e2d ((@e2d+0.3=black $459,000))
- @e3 (total) Left out | @e3a 6 | | @e3b ((@e3b+0.2 $51,000))
--- @al
# A mistake like this is __@al0=yellow rarely alone__
svg h=390
<many picture="contract" count="48" across="12" x="0" y="0" size="84" step="98" green="14" data-at="l1" />
<text x="1270" y="120" font-weight="500" hl="l1b*" data-at="l1">14 leases</text>
<text x="1270" y="176" data-at="l1">with free rent</text>
<text x="1270" y="260" class="ax" hl="l2b" data-at="l2">Check all of them</text>
```

Next, is the schedule accurate? [a1] An {AI|A I} tool can [a1b] misread a number. But it can also do something stranger. [ac0] It can make things up. [a2] It [a2b] invents a term that isn't in the contract at all, and writes it down like a fact. [a3] People call that a hallucination. [a4] So you take a sample, and compare it with [a4b] the signed leases. [le] Here's lease 118, [le0] line by line. [d1] The rent is $8,500 a month, [d1b] and the schedule agrees. [d2] The term is 5 years, [d2b] and that agrees, too. [d4] But the schedule says that the [d4b] first 6 months are free. [d3] The lease [d3b] says nothing like that. [ef] What does that do [ef0] to the payments? [e1] The lease has [e1b] 60 months [e1c] at $8,500, [e1d] which is $510,000. [e2] The schedule has only [e2b] 54 months, [e2c] [e2d] or $459,000. [e3] So on this lease alone, [e3a] [e3b] $51,000 of rent is left out. [al] And a mistake like this is [al0] rarely alone. [l1] The schedule gives free rent to [l1b] 14 leases. [l2] So don't stop at your sample. [l2b] Check all 14.

## Did it read the right papers? (auth)

```screen
# Did anybody change it __@au0 after the tool was done__?
[left 38]
image typing 1:1 w=480
[right]
list plain
- @u1 Get the log __@u1b* straight from the tool__
- @u2 Compare it with the schedule // that __@u2b you were given__
- @u3 Here, they are __@u3b the same__
- @u4 Do not just run it again: // __@u4b=yellow the answer may change__
--- @dr
# But what did the tool __@dr0 read in the first place__?
[left 50]
doc Lease 60, a draft ;; In the folder
- @f1 Rent | __@f1b=yellow $7,200 a month__
- @f2 Signatures | __@f2b=yellow None__
[right]
doc Lease 60, signed ;; From the landlord
- @f3 Rent | __@f3b* $7,900 a month__
- @f4 Signatures | Both
--- @pa
# The tool read it perfectly, and __@pa0=yellow it is still wrong__
[left 38]
image contract 1:1 w=480
[right]
big @g1 It read __@g1b=yellow the wrong paper__
list plain
- @g2 Check that each file // is __@g2b* the signed contract__
- @g3 Check that it has // __@g3b every later change__
```

Third, is the schedule authentic? [au0] Somebody may have changed it after the tool was done. [u1] So you get the log [u1b] straight from the tool, [u2] and compare it with the schedule that [u2b] Polar gave you. [u3] Here, they're [u3b] the same. [u4] And don't just run the tool again to check. An {AI|A I} tool can give [u4b] a different answer the second time. [dr] But look at the other end, too. What did the tool [dr0] read in the first place? [f1] For lease 60, the folder has a contract with a rent of [f1b] $7,200 a month. [f2] But [f2b] nobody signed it. It was only a draft. [f3] The signed contract says [f3b] $7,900, [f4] and both sides signed that one. [pa] So the tool read its page perfectly, and the answer is [pa0] still wrong. [g1] It had [g1b] the wrong paper. [g2] So check that each file is [g2b] the signed contract, [g3] with [g3b] every change that was made to it later.

## What was it told to do? (bias)

```screen
# A tool does what __@bi0 people tell it__
[left 38]
image processor-follows-orders 1:1 w=500
[right]
big @b1 The instructions are called __@b1b* the prompt__
list plain
- @b2 Somebody __@b2b at the company__ wrote it
- @b3 So ask for it, and __@b3b read it__
--- @pr
# Read the prompt __@pr0 line by line__
code The prompt for the lease tool
- @i1 Read each lease.
- @i2 List the rent, the dates, and the term.
- @i3 If the term is not clear,
- (hl@i4b) @i4 use the shorter one.
text @i5 A shorter term means __@i5b=yellow* a smaller liability__
--- @wy
# Which way did the __@wy0 unclear leases go__?
columns h=330
- @w1 green Got the // shorter term | ((@w1b 36))
- @w2 gray Got the // longer term | ((@w2b=black 0))
text @w3 The prompt __@w3b=yellow* pushed every one__ the same way
--- @wd
# So what __@wd0 do you do__?
[left 38]
image read-the-lease 1:1 w=500
[right]
list numbers
- @x1 __@x1b Read__ those 36 leases yourself
- @x2 Ask __@x2b who wrote that line__, and why
- @x3 Look at __@x3b changes made by hand__ ;; @x4 Do they all go one way, too?
```

Fourth, could somebody have steered it? A machine has no bonus to earn, so it feels fair. [bi0] But it does what people tell it to do. [b1] The instructions are called [b1b] the prompt, [b2] and somebody [b2b] at Polar wrote it. [b3] So you ask for the prompt, and you [b3b] read it. [pr] Here it is, [pr0] line by line. [i1] Read each lease. [i2] List the rent, the dates, and the term. That's fine. [i3] But if the term isn't clear, [i4] [i4b] use the shorter one. Do you see the problem? [i5] A shorter term means fewer payments, so it means [i5b] a smaller liability. [wy] And which way did the [wy0] unclear leases go? [w1] The tool wasn't sure about 36 of them. All [w1b] 36 got the shorter term. [w2] None got [w2b] the longer one. [w3] That's bias, and [w3b] it came in through the prompt. [wd] So what [wd0] do you do about it? [x1] You [x1b] read those 36 leases yourself. [x2] You ask [x2b] who wrote that line, and why. [x3] And you look at [x3b] changes that people made by hand, [x4] to see if they all go one way, too.

## Who looks after the tool? (controls)

```screen
# Three controls __@ct0 over the tool__
cards h=220
- @k1 ![padlock] __@k1b Access__ ;; Who can change // the prompt?
- @k2 ![test-kitchen-first] __@k2b Changes__ ;; Is a new version // tested first?
- @k3 ![second-partner-review] __@k3b Review__ ;; Does a person compare it // with the contracts?
--- @ve
# In October, __@ve0=yellow the tool changed__
timeline 0..12 pad=60
- @v1 year gray 0..12 Year 2
- @v2 span green 0..9.5 Old version
- @v3 span gray 9.5..12 New version
- @v2b 3.5 April ;; Tested, and it works well
- @v3b 9.5 __@v3c=yellow October__ ;; Nobody tests it
- @v4 11.6 __@v4b* December__ ;; The schedule
--- @so
# April's test says nothing about __@so0=yellow the new version__
[left 38]
image robot-test 1:1 w=500
[right]
list plain
- @y1 So test what __@y1b* the new version__ made
- @y2 The missing test is __@y2b a control deficiency__
- @y3 With good controls, you can test // __@y3b fewer leases__ yourself
```

Now, who looks after [ct0] the tool itself? There are three controls to ask about. [k1] One is [k1b] access. Who can change the prompt? [k2] One is [k2b] changes. Is a new version tested before anybody uses it? [k3] And one is [k3b] review. Does a person compare the output with the contracts, or just sign it? [ve] At Polar, look at [v1] what happened during the year. [v2] In April, [v2b] Polar tested the tool, and it worked well. [v3] In October, [ve0] the company that sells it [v3b] sent a new version. [v3c] Nobody tested that one. [v4] And the schedule was made [v4b] in December. [so] So April's test tells you nothing about [so0] the version that you care about. [y1] You have to test what [y1b] the new version made. [y2] And the missing test is [y2b] a control deficiency. [y3] If the controls had been good, you could have tested [y3b] fewer leases yourself.

## So can you use the schedule? (decide)

```screen
# Not __@de0=yellow the way it is__
table What you found | What Polar Inc. has to do
- @m1 12 leases are missing | __@m1b Add them__
- @m2 14 have free rent | __@m2b Check each one__
- @m3 One came from a draft | __@m3b Use signed contracts__
- @m4 36 got the shorter term | __@m4b Decide each one again__
--- @fk
# Then test __@fk0 the new schedule__
fork
- @n1 Did Polar Inc. fix it? | @n1b No > Work from the signed leases
- @n2 Does it pass your tests? | @n2b No > Work from the signed leases
- @n3 (end) Rely on it
text @n4 A bad schedule is __@n4b=yellow* no reason to refuse an opinion__
```

So can you rely on this schedule? [de0] Not the way it is. [m1] Polar has to [m1b] add the 12 leases that are missing. [m2] It has to [m2b] check the 14 with free rent. [m3] It has to [m3b] use the signed contracts. [m4] And it has to [m4b] look at those 36 terms again. [fk] Then you test [fk0] the new schedule. [n1] Did Polar fix it? [n1b] If not, leave it alone, and work from the signed leases. [n2] Does it pass your tests? [n2b] If not, do the same. [n3] If it does, you can rely on it. [n4] And either way, you can still audit the leases. So a bad schedule is [n4b] no reason to refuse an opinion.

## When nobody can explain it (blackbox)

```screen
# Nobody can say __@bb0=yellow how this tool works__
svg h=330
<trail y="210" stops="o1 260, o2 790, o3 1320" />
<picture name="customer-cards" x="260" y="160" width="190" height="160" data-at="o1" />
<picture name="chip" x="790" y="160" width="190" height="160" data-at="o2" />
<picture name="report" x="1320" y="160" width="190" height="160" data-at="o3" />
<text x="260" y="270" text-anchor="middle" data-at="o1">Sales and payments</text>
<text x="260" y="318" text-anchor="middle" class="ax" hl="o1b" data-at="o1">You tested them</text>
<text x="790" y="270" text-anchor="middle" hl="o2c" data-at="o2">The tool</text>
<text x="790" y="318" text-anchor="middle" class="ax" hl="o2b=yellow*" data-at="o2">A black box</text>
<text x="1320" y="270" text-anchor="middle" data-at="o3">Credit losses</text>
<text x="1320" y="318" text-anchor="middle" class="ax" ring="o3b" data-at="o3">$620,000</text>
--- @gd
# Good data in, __@gd0=yellow and you still can't rely on it__
[left 38]
image software-box 1:1 w=480
[right]
list
- (x@z1) @z1 Good data does not prove // that __@z1b=yellow the answer__ is right
- (x@z2) @z2 An outside tool does not make it // __@z2b=yellow independent evidence__
text @z3 It is still __@z3b* Polar Inc.'s estimate__
--- @wa
# There are __@wa0 other ways to test it__
cards h=220
- @j1 ![calculator-tape] __@j1b Your own estimate__ ;; From past losses: // __@j1c $880,000__, not __@j1d $620,000__
- @j2 ![january-payment] __@j2b Later payments__ ;; Who paid // after year-end?
- @j3 ![consultant] __@j3b A specialist__ ;; An expert // in these models
```

Polar has another tool, for credit losses. [o1] Sales and payments go in. [o1b] You tested those, and they're fine. [o2] The tool does its work. [o3] And out comes [o3b] $620,000, for what Polar's customers will never pay. But [o2c] how did the tool get that number? The company that sells it [bb0] won't say. So the middle is [o2b] a black box. [gd] So you have good data going in, [gd0] and you still can't rely on what comes out. [z1] Good data doesn't prove that [z1b] the answer is right. [z2] And an outside company made the tool, but that doesn't make this [z2b] independent evidence. [z3] Polar chose the tool, so it's still [z3b] Polar's own estimate. [wa] But there are [wa0] other ways to test the number. [j1] You can make [j1b] your own estimate. From past losses, you get [j1c] $880,000. That's far from [j1d] $620,000, so you ask why. [j2] You can look at [j2b] who paid after year-end. [j3] Or you can bring in [j3b] a specialist.

## When it's your own firm's AI (firmai)

```screen
# Your firm's tool reads __@fi0 1,500 sales contracts__
[left 38]
image team 4:3 w=560
[right]
big @aa1 Can any customer __@aa1b return the goods__?
list plain
- @aa2 It says that __@aa2b 40 of them can__
- @aa3 The other __@aa3b=yellow 1,460 cannot__
--- @nf
# Where would __@nf0 a mistake hide__?
columns h=330
- @bb1 gray Can return | ((@bb1b=black 40))
- @bb2 green Cannot return, // the tool says | ((@bb2b 1,460))
text @bb3 Test some of these, too: // if it __@bb3b=yellow* missed a contract__, that is where it is
--- @rs
# The audit team is __@rs0* still responsible__
list numbers
- @cc1 __@cc1b Understand__ the tool ;; What goes in, and what it does
- @cc2 __@cc2b Supervise__ how it is used ;; On this audit, by this team
- @cc3 __@cc3b Review__ what it makes ;; Against the contracts themselves
```

Last, what if the {AI|A I} belongs to your own firm? Say it reads [fi0] 1,500 of Polar's sales contracts. [aa1] It's looking for customers who can [aa1b] send the goods back. [aa2] It says that [aa2b] 40 of them can, [aa3] and the other [aa3b] 1,460 can't. [nf] [bb1] So you check [bb1b] the 40. But [nf0] where would a mistake hide? [bb2] In [bb2b] the other 1,460. [bb3] So you test some of those, too. If the tool [bb3b] missed a contract, that's where it is. [rs] Your firm approved the tool, but that doesn't prove that it's right about these contracts. The audit team is [rs0] still responsible. [cc1] You have to [cc1b] understand the tool, [cc2] [cc2b] supervise how it's used, [cc3] and [cc3b] review what it makes.

## Before you rely on it (recap)

```screen
# Five questions for __@rc0 anything that AI wrote__
recap
- @n1 :list-checks: Completeness | @n1b Count, and __@n1c* look at who gets paid__
- @n2 :target: Accuracy | @n2b Compare with __@n2c* the signed contracts__
- @n3 :fingerprint-pattern: Authenticity | @n3b Get the log, and __@n3c* see what it read__
- @n4 :scale: Bias | @n4b Read __@n4c* the prompt__
- @n5 :shield-check: Controls | @n5b Test __@n5c* the version that made it__
- @n6 :lock: No explanation? | @n6b Get the evidence __@n6c* another way__
```

So here's what you ask about [rc0] anything that {AI|A I} wrote. [n1] Is it complete? [n1b] Count, and [n1c] look at who gets paid. [n2] Is it accurate? [n2b] Compare it with [n2c] the signed contracts. [n3] Is it authentic? [n3b] Get the log, and [n3c] see what the tool read. [n4] Is it biased? [n4b] Read [n4c] the prompt. [n5] Are there controls? [n5b] Test [n5c] the version that made it. [n6] And if nobody can explain it, [n6b] get your evidence [n6c] another way.

## Where to go next (outro)

[links] So treat {AI|A I} like a fast new assistant. It saves you hours, and you still check its work. [next] Next, we'll take one account, lay out everything that the audit team found, and decide if it's enough.
