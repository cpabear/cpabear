---
number: 6.3
title: IT general controls: who can change the program?
subtitle: One extra zero, and $42,000 that nobody approved
bear: isc
voice: Gillian
spoken: shine
links: Information Technology Controls: the chapter, practice questions, and a simulation
---

## Under every program (hook)

```screen
# IT general controls __@ti1 protect every program__
[left 38]
image servers 1:1 w=470
[right]
big Three questions
list plain
- @g1 Who can __@g1+0.4 get in__?
- @g2 Who can __@g2+0.4 change the programs__?
- @g3 How are they __@g3+0.4 run__?
--- @cos
# Costco said some IT controls __@ti2=yellow did not work__
logo costco
[left 38]
image supermarket 1:1 w=490
[right]
big Where the problem was
text "in the areas of __@ua=line user access__ // and __@pc=line program change-management__"
text @nm __@nm+0.5* No mistake__ had been found // in its numbers
small Costco Wholesale, October 4, 2018
--- @kp
# Its auditor said its controls __@ti3=yellow were not effective__
logo costco | kpmg
[left 38]
image audit 1:1 w=470
[right]
table KPMG's opinion on | Was
- @ks The statements | __@ks+0.4 Clean__
- @kc The controls | __@kc+0.6=yellow Adverse__
text @qq2 Other controls "were dependent // on __@qq3=line the affected ITGCs__"
small KPMG's report in Costco's Form 10-K for // fiscal 2018. ITGC: IT general control
```

IT general controls are the rules for [g1] who can get into a company's computer systems, [g2] who can change the programs, [g3] and how those programs are run. They [ti1] protect every program that does the accounting. [cos] In October 2018, Costco told investors that some of its IT general controls [ti2] didn't work. The trouble was [ua] who could get into some of its systems, [pc] and how its programs were changed. [nm] No mistake had been found in its numbers. [kp] And still, its auditor, {KPMG|K P M G}, said that Costco's controls [ti3] weren't effective. [ks] The statements got a clean opinion, [kc] and the controls got an adverse one. So why, if nothing had gone wrong? [qq2] Because so many other controls [qq3] depended on those systems. [title] In this video, we'll see [base] what stands on IT general controls, and [zero] what one extra zero can do. Then we'll take the three parts, one at a time: [access] who can get in, [change log new] who can change the program, [ops] and how it runs. And at the end, [audit] we'll see what a weak one does to your audit.

## What stands on them (base)

```screen
# One program __@ti1 pays the bills__
[left 38]
image night-watch 1:1 w=490
[right]
big Ursa Security
list plain
- @gb It guards __@gb+0.4 buildings at night__
- @lim A payment over $5,000 // __@lim2* waits for a manager__
--- @four
# It all stands on __@ti2 IT general controls__
svg h=560
<g data-at="a1"><rect x="0" y="0" width="360" height="330" fill="var(--track)" /><icon name="hand-coins" x="180" y="34" size="74" /><text x="180" y="172" text-anchor="middle">Holds payments</text><text x="180" y="226" text-anchor="middle">over $5,000</text></g>
<g data-at="ap+0.0"><text class="ax sm" x="180" y="292" text-anchor="middle">Application control</text></g>
<g data-at="a2"><rect x="380" y="0" width="360" height="330" fill="var(--track)" /><icon name="list-checks" x="560" y="34" size="74" /><text x="560" y="172" text-anchor="middle">Checks the bill</text><text x="560" y="226" text-anchor="middle">with the order</text></g>
<g data-at="ap+0.2"><text class="ax sm" x="560" y="292" text-anchor="middle">Application control</text></g>
<g data-at="a3"><rect x="760" y="0" width="360" height="330" fill="var(--track)" /><icon name="copy-x" x="940" y="34" size="74" /><text x="940" y="172" text-anchor="middle">Stops a bill</text><text x="940" y="226" text-anchor="middle">paid twice</text></g>
<g data-at="ap+0.5"><text class="ax sm" x="940" y="292" text-anchor="middle">Application control</text></g>
<g data-at="a4"><rect x="1140" y="0" width="360" height="330" fill="var(--track)" /><icon name="printer" x="1320" y="34" size="74" /><text x="1320" y="172" text-anchor="middle">Prints the list</text><text x="1320" y="226" text-anchor="middle">of unpaid bills</text></g>
<g data-at="rp"><text class="ax sm" x="1320" y="292" text-anchor="middle">Report</text></g>
<rect data-at="bs" data-fx="sweep" x="0" y="342" width="1500" height="200" fill="var(--tint)" />
<g data-at="bs"><text x="750" y="412" text-anchor="middle" font-weight="500">IT general controls</text></g>
<g data-at="b1"><text x="250" y="496" text-anchor="middle">Who can get in</text></g>
<g data-at="b2"><text x="750" y="496" text-anchor="middle">Who can change it</text></g>
<g data-at="b3"><text x="1250" y="496" text-anchor="middle">How it runs</text></g>
```

Here's how that works in one small company. [gb] Ursa Security guards buildings at night, and [ti1] a program pays its bills. [lim] The program has a rule. If a payment is over $5,000, [lim2] it waits for a manager. [four] So that's one thing that it does. [a1] It holds large payments. [a2] It also compares each bill with the order. [a3] It won't let the same bill be paid twice. [a4] And it prints a list of the unpaid bills. The first three are called [ap] application controls, because each one is built into a program. The fourth is [rp] a report. [bs] But look at what's under all four. [b1] Who can get in, [b2] who can change it, [b3] and how it runs. Those are the [ti2] IT general controls, and one set of them can sit under every program that a company has.

## One extra zero (zero)

```screen
# In June, Marlow types __@ti1=yellow one extra zero__
[left 38]
image marlow 1:1 w=490
[right]
code In May
- if payment > 5000:
- > wait for a manager
code In June
- @jn if payment > __@jn2=yellow 50000__:
- @jn > __@jn3 wait for a manager__
--- @chart
# With the new limit, __@ti2=yellow nothing waits__
svg h=640
<path d="M0 560H1240" stroke="var(--text)" stroke-width="4" />
<column x="150" y="516" width="200" height="44" class="gray" data-at="p1" /><column x="520" y="428" width="200" height="132" class="gray" data-at="p2" /><column x="890" y="230" width="200" height="330" class="gray" data-at="p3" />
<g data-at="p1"><text x="250" y="616" text-anchor="middle">$4,000</text></g><g data-at="p2"><text x="620" y="616" text-anchor="middle" hl="l1+1.2">$12,000</text></g><g data-at="p3"><text x="990" y="616" text-anchor="middle" hl="l1+1.6">$30,000</text></g>
<g data-at="l1"><path d="M0 505H1240" stroke="var(--green)" stroke-width="5" /><text x="1268" y="519">$5,000</text><text class="ax sm" x="1268" y="570">The old limit</text></g>
<g data-at="l2"><path d="M0 10H1240" stroke="var(--text)" stroke-width="5" /><text x="1268" y="25" hl="l2+0.5=yellow">$50,000</text><text class="ax sm" x="1268" y="78">The new limit</text></g>
--- @out
# So __@ti3=yellow $42,000 goes out__ with nobody looking
[left 38]
image cash 1:1 w=460
[right]
table Payment in June | Manager
- @out1 $12,000 | @out1 Never sees it
- @out2 $30,000 | @out2 Never sees it
- (total) @out3 $42,000 | 
text @nob Marlow did not mean to. // __@nob2=yellow What if somebody did__?
```

In June, a programmer called Marlow is fixing something else in that program. [jn] And while Marlow is in there, [jn2] the limit gets [ti1] one extra zero. So now a payment [jn3] waits only if it's over $50,000. [chart] Look at what that does. Here are three payments from that month. [p1] $4,000, [p2] $12,000, [p3] and $30,000. [l1] With the old limit, the last two would wait for a manager. [l2] With the new one, [ti2] nothing waits. [out] So the $12,000 [out1] and the $30,000 [out2] go out. That's [out3] [ti3] $42,000, and no manager ever looks at it. [nob] Marlow didn't mean to do it. But [nob2] what if somebody did? Nothing at Ursa would've stopped them.

## Who can get in (access)

```screen
# There are __@ti5 two ways in__
buckets h=230
- @lg ![laptops] __@lg+0.3* Logical access__
  - @lg1 Passwords, and a code // __@lg2 sent to your phone__
- @ph ![door-reader] __@ph+0.3* Physical access__
  - @ph1 A locked room, // and __@ph2 a badge to open it__
--- @lp0
# Give people __@ti1 only what the job needs__
[left 38]
image keys 1:1 w=460
[right]
big @lp __@lp+0.6* Least privilege__
list plain
- @s1 A clerk __@s1+0.4 enters__ the bills
- @s2 A manager __@s2+0.4 approves__ the payments
- @s3 Nobody gets both, because that // is __@sod* segregation of duties__, too
--- @ow
# At Costco, it was __@ti2 its own users__
logo costco
[left 38]
image typing 1:1 w=480
[right]
list
- (x@o1) @o1 Somebody broke in ;; It was not an attack
- (v@o2) @o2 Some users could do too much ;; __@o3* Access is not only about strangers__
--- @ppl
# Access should change __@ti3 when people do__
svg h=350
<trail y="172" stops="w1 180, w2 580, w3 980, w4 1390" />
<g data-at="w1"><icon name="user-plus" x="180" y="66" size="70" /><text x="180" y="244" text-anchor="middle">A new person</text><text class="ax" x="180" y="298" text-anchor="middle">What the job needs</text></g>
<g data-at="w2"><icon name="user-cog" x="580" y="66" size="70" /><text x="580" y="244" text-anchor="middle">A new job</text><text class="ax" x="580" y="298" text-anchor="middle">Old access goes</text></g>
<g data-at="w3"><icon name="log-out" x="980" y="66" size="70" /><text x="980" y="244" text-anchor="middle" hl="w3+0.5">The last day</text><text class="ax" x="980" y="298" text-anchor="middle">All of it goes</text></g>
<g data-at="w4"><icon name="clipboard-check" x="1390" y="66" size="70" /><text x="1390" y="244" text-anchor="middle" hl="w4+0.6">Every few months</text><text class="ax" x="1390" y="298" text-anchor="middle" hl="w4b">A manager checks</text></g>
--- @adm
# Some people can do __@ti4=yellow almost anything__
[left 38]
image tracker 1:1 w=470
[right]
big An administrator's account
list plain
- @m1 One person, and __@m1b never shared__
- @m2 Everything goes __@m2b in a log__
- @m3 __@m3b* Someone else__ reads the log
```

Start with who can get in. There are [ti5] two ways. [lg] Logical access is getting in through a screen, [lg1] so you need a password, [lg2] and maybe a code sent to your phone. [ph] Physical access is getting in through a door. [ph1] The computers sit in a locked room, [ph2] and you need a badge. [lp0] Either way, every person should get [ti1] only what the job needs. The exam calls that [lp] least privilege. [s1] A clerk enters the bills. [s2] A manager approves the payments. [s3] And nobody gets both, because [sod] segregation of duties counts inside a program, too. [ow] At Costco, access was part of the trouble. [o1] Nobody had broken in. It was about [ti2] the company's own users, [o2] and how much some of them were allowed to do. [o3] So access isn't only about strangers. [ppl] And access has to change [ti3] when people do. [w1] A new person gets what the job needs. [w2] When that person changes jobs, the old access goes. [w3] On the last day, all of it goes. [w4] And every few months, [w4b] a manager checks who still has what, because some of it always gets missed. [adm] Then there are the few people who run the system, and can do [ti4] almost anything in it. [m1] Each of them needs an account of their own, [m1b] never a shared one. [m2] Everything they do goes [m2b] in a log. [m3] And [m3b] somebody else reads that log. Reading your own log isn't a control.

## Who can change it (change)

```screen
# Change management has __@ti1 five steps__
svg h=350
<trail y="172" stops="c1 150, c2 460, c3 770, c4 1080, c5 1390" />
<g data-at="c1"><icon name="message-square" x="150" y="66" size="70" /><text x="150" y="244" text-anchor="middle" hl="c1+0.3">Ask</text><text class="ax sm" x="150" y="296" text-anchor="middle">In writing</text></g>
<g data-at="c2"><icon name="code-xml" x="460" y="66" size="70" /><text x="460" y="244" text-anchor="middle" hl="c2+0.3">Write</text><text class="ax sm" x="460" y="296" text-anchor="middle">A programmer</text></g>
<g data-at="c3"><icon name="flask-conical" x="770" y="66" size="70" /><text x="770" y="244" text-anchor="middle" hl="c3+0.3">Test</text><text class="ax sm" x="770" y="296" text-anchor="middle">In a copy</text></g>
<g data-at="c4"><icon name="signature" x="1080" y="66" size="70" /><text x="1080" y="244" text-anchor="middle" hl="c4+0.3">Approve</text><text class="ax sm" x="1080" y="296" text-anchor="middle">IT and the users</text></g>
<g data-at="c5"><icon name="rocket" x="1390" y="66" size="70" /><text x="1390" y="244" text-anchor="middle" hl="c5+0.3">Put it to work</text><text class="ax sm" x="1390" y="296" text-anchor="middle">Someone else</text></g>
--- @cp
# Test it in __@ti2 a copy__, never the real one
[left 38]
image test-copy 1:1 w=490
[right]
list plain
- @cp1 The copy: __@cp1+0.4 try anything__
- @cp2 The real one: __@cp2b* production__
text @cp3 The person who writes a change // __@cp4* does not move it__ into production
text @cp5 If one person did both, __@cp6=yellow nobody would look__
--- @mar
# Marlow's change __@ti3=yellow skipped three steps__
svg h=350
<trail y="172" stops="r1 150, r2 460, r5 1390" />
<g data-at="r1"><icon name="message-square" x="150" y="66" size="70" /><text x="150" y="244" text-anchor="middle">Asked</text></g>
<g data-at="r2"><icon name="code-xml" x="460" y="66" size="70" /><text x="460" y="244" text-anchor="middle">Wrote it</text></g>
<g data-at="r3"><text x="770" y="244" text-anchor="middle" hl="r3+0.3=yellow*">No test</text></g>
<g data-at="r4"><text x="1080" y="244" text-anchor="middle" hl="r4+0.3=yellow*">No approval</text></g>
<g data-at="r5"><icon name="rocket" x="1390" y="66" size="70" /><text x="1390" y="244" text-anchor="middle" hl="r5+0.5=yellow*">Moved it, too</text></g>
```

The second part is who can change the program. That's change management, and it has [ti1] five steps. [c1] Somebody asks for it, in writing. [c2] A programmer writes it. [c3] It gets tested. [c4] It gets approved, by IT, and by the people who use the program. [c5] And then somebody else puts it to work. [cp] The testing happens in [ti2] a copy, [cp1] where a mistake can't hurt anybody. [cp2] The real one, the one that pays the bills, is called [cp2b] production. [cp3] And the person who writes a change [cp4] never moves it into production. [cp5] If one person did both, that person could change anything, and [cp6] nobody would look. [mar] So what happened with Marlow? [r1] Somebody had asked for a change, [r2] and Marlow wrote it. But [r3] nobody tested it, [r4] and nobody approved it. [r5] Marlow moved it, too. That's [ti3] three steps skipped, and any one of them could have caught the zero.

## Read the log like an auditor (log)

```screen
# Which of these changes __@ti1 is a problem__?
table Ursa Security, June | Tested | Approved | Moved by
- @t1 A new report, by Perry | Yes | Yes | An operator
- @t2 A fix, by Marlow | __@t2a=yellow No__ | __@t2b=yellow No__ | __@t2c=yellow Marlow__
- @t3 A tax rate, by Perry | Yes | Yes | __@t3a=yellow Perry__
text @prf What Perry moved in __@prf2 might not be what was tested__
--- @src
# Start from __@ti2 the system's own list__
buckets h=190
- (no) @f1 ![checklist] The approved requests
  - @f1b Marlow's change __@f1c=yellow is not there__
- (yes) @f2 ![servers] __@f2+0.5* What the system recorded__
  - @f2b __@f2c Every change__ is there
--- @em
# An emergency can be __@ti3 approved after__
timeline 0..12 pad=0
- @e1 1.2 w=330 Saturday, 11 p.m. ;; The program stops
- @e2 4.4 w=330 11:20 p.m. ;; __@e2+0.6 Access for one night__
- @e3 7.6 w=330 1 a.m. ;; The fix goes in
- @e4 10.8 w=330 Monday ;; __@e4+0.4* Tested and approved__
text @mny If it happens every week, __@mny2=yellow it is not an emergency__
```

Now you're the auditor, with a list of what changed in June. [t1] Perry wrote a new report. It was tested and approved, and somebody else moved it. That's fine. [t2] Marlow's fix has [t2a] no test, [t2b] no approval, [t2c] and Marlow moved it. [t3] And this one was tested and approved, but [t3a] Perry moved it. Is that [ti1] a problem? Yes. [prf] What went in [prf2] might not be what was tested. [src] And where should you get a list like that? [f1] Not from the approved requests. [f1b] Marlow's change [f1c] isn't there, because nobody approved it. [ti2] Start from what [f2] the system recorded, [f2b] where [f2c] every change shows up, and then look for the approval. [em] Sometimes, a change really can't wait. [e1] Say that the program stops on a Saturday night. [e2] A programmer gets special access for one night, with a log of everything. [e3] The fix goes in. [e4] And on Monday, it's tested and [ti3] approved, after the fact. That's allowed. [mny] But if it happens every week, [mny2] it isn't an emergency.

## A new system, or somebody else's (new)

```screen
# A new system is __@ti3 a change, too__
[left 38]
image carry-records 1:1 w=490
[right]
big Before Ursa Security switches
list plain
- @i1 __@i1+0.4 Count__ the records
- @i2 __@i2+0.4 Compare__ the totals
- @i3 The users __@i3+0.4 sign off__
- @i4 Maybe run both for a while: // __@par* a parallel run__
--- @cnt
# When records move, __@ti1 count them__
table Ursa Security's unpaid bills | How many | Total
- @v1 The old system | ((@v1+1 1,240)) | ((@v1b $310,000))
- @v2 The new system | ((@v2+0.7 1,238)) | ((@v2b $306,500))
- (total) @v3 Missing | __@v3+0.3=yellow 2__ | ((@v3b=yellow $3,500))
text @v4 Find them __@v4b before anybody uses it__
--- @own
# What if the company __@ti2 did not write it__?
cards h=240
- @o1 ![software-box] It was bought ;; Nobody there __@o1b can change the code__, so look at access and settings
- @o2 ![cloud-desk] It runs in the cloud ;; The seller has controls, and __@o2b a report on them__
text @o4 Still up to the company: __@o5 who can log in__, __@o6 the settings__, and __@o7* its data__
```

A new system is [ti3] a change, too, and a big one. Before Ursa switches to a new program, [i1] somebody counts the records, [i2] and compares the totals. [i3] The people who use them sign off. [i4] And some companies run both systems for a while, which is called [par] a parallel run. [cnt] Here's why you [ti1] count. [v1] The old system had 1,240 unpaid bills, for [v1b] $310,000. [v2] The new one has 1,238, for [v2b] $306,500. [v3] So two bills are missing, [v3b] for $3,500, [v4] and somebody has to find them [v4b] before anybody uses it. [own] And what if the company [ti2] didn't write its program? [o1] If it bought one, and nobody there [o1b] can change the code, there's less to worry about. So you look at access, and at the settings. [o2] If it runs in the cloud, on somebody else's computers, the seller has controls of its own, and [o2b] usually has a report on them that you can read. [o4] But some things always stay with the company. [o5] Who can log in, [o6] how it's set up, [o7] and its own data.

## How it runs (ops)

```screen
# A failure is fine, if __@ti1 somebody fixes it__
[left 38]
image night-alert 1:1 w=480
[right]
doc Tonight's payments ;; Ursa Security
- @n1 1:52 a.m. | __@n1+0.6=yellow Failed__
- @n2 1:53 a.m. | __@n2+0.4 Alert sent__
- @n3 6:40 a.m. | __@n3+0.6 All of it run again__
text @ns It is a weakness if // __@ns2=yellow nobody sees it__
--- @bk
# A backup counts only if __@ti2 it comes back__
buckets h=200
- @k1 ![safe] __@k1+0.4 Make a copy__
  - @k1b Every night, and __@k1c somewhere else__
- @k2 ![magnifier] __@k2+0.4* Try to use it__
  - @k2b A few times a year, // before __@k2c you need it__
```

The third part is how the programs run, or IT operations. Ursa's payments go out every night. [n1] At 1:52 one morning, the job fails. [n2] A minute later, an alert goes to the person on call. [n3] And at 6:40, before the office opens, all of it has been run again. So a failure is fine, if [ti1] somebody fixes it. [ns] It's a weakness if [ns2] nobody sees it. [bk] It's the same with backups. [k1] You make a copy of the data, [k1b] every night, [k1c] and keep it somewhere else. [k2] And then you try to use it, [k2b] a few times a year. Because a backup is only worth something if [ti2] it comes back [k2c] when you need it.

## What it does to your audit (audit)

```screen
# Does a test in March __@ti1 cover October__?
timeline 1..12.4 pad=0
- @y0 span gray 1..12.4 Year 1
- @y1 3.2 w=300 March ;; You try $6,000, // and __@y1b it waits__
- @y2 6.4 w=300 June ;; __@y2+0.5=yellow The extra zero__
- @y3 10.2 w=340 October ;; Now $6,000 // __@y3+0.8=yellow does not wait__
text @y4 One test can cover a year only if __@y5* nobody could change it__
--- @wk
# One weak base puts __@ti2=yellow all of it in doubt__
svg h=560
<g><rect x="0" y="0" width="360" height="330" fill="var(--track)" /><icon name="hand-coins" x="180" y="34" size="74" /><text x="180" y="172" text-anchor="middle" hl="wk2=yellow*">Holds payments</text><text x="180" y="226" text-anchor="middle">over $5,000</text></g>
<g><text class="ax sm" x="180" y="292" text-anchor="middle">Application control</text></g>
<g><rect x="380" y="0" width="360" height="330" fill="var(--track)" /><icon name="list-checks" x="560" y="34" size="74" /><text x="560" y="172" text-anchor="middle" hl="wk2+0.3=yellow*">Checks the bill</text><text x="560" y="226" text-anchor="middle">with the order</text></g>
<g><text class="ax sm" x="560" y="292" text-anchor="middle">Application control</text></g>
<g><rect x="760" y="0" width="360" height="330" fill="var(--track)" /><icon name="copy-x" x="940" y="34" size="74" /><text x="940" y="172" text-anchor="middle" hl="wk2+0.6=yellow*">Stops a bill</text><text x="940" y="226" text-anchor="middle">paid twice</text></g>
<g><text class="ax sm" x="940" y="292" text-anchor="middle">Application control</text></g>
<g><rect x="1140" y="0" width="360" height="330" fill="var(--track)" /><icon name="printer" x="1320" y="34" size="74" /><text x="1320" y="172" text-anchor="middle" hl="wk2+0.9=yellow*">Prints the list</text><text x="1320" y="226" text-anchor="middle">of unpaid bills</text></g>
<g><text class="ax sm" x="1320" y="292" text-anchor="middle">Report</text></g>
<rect x="0" y="342" width="1500" height="200" fill="var(--building)" />
<g><text x="750" y="412" text-anchor="middle" font-weight="500" hl="wk+0.5=yellow*">IT general controls</text></g>
<g><text x="250" y="496" text-anchor="middle">Who can get in</text></g>
<g><text x="750" y="496" text-anchor="middle">Who can change it</text></g>
<g><text x="1250" y="496" text-anchor="middle">How it runs</text></g>
text @pv The exam calls that __@pv2* pervasive__
--- @do
# So what does __@ti3 the auditor__ do?
fork
- @d1 Can you rely on // IT general controls? | @d1y Yes > One test of each may be enough
- @d2 Can you test the payments // themselves __@d2+1.6 directly__? | @d2y Yes > Test more of them
- @d3 (end) Thousands, with __@d3a=yellow no outside trail__? // Then __@d3b test the controls__, and __@d4* they have to work__
```

[y0] So what does a weak one do to your audit? [y1] In March, you test the limit. You enter a payment for $6,000, and [y1b] it waits for a manager. It works. [y2] In June, somebody adds the zero. [y3] And in October, a payment for $6,000 doesn't wait. So does your test in March [ti1] cover October? It can't. A program does the same thing every time, [y4] so one test can cover a whole year, but only if [y5] nobody could change it. [wk] That's why Costco's auditor gave an adverse opinion. If the base is weak, [wk2] everything on top is [ti2] in doubt, every automatic control, and every report. [pv] The exam calls that [pv2] pervasive. [do] So what [ti3] do you do? [d1] First ask if you can rely on the IT general controls. [d1y] If you can, one test of each automatic control may be enough. [d2] If you can't, can you test the payments themselves directly? [d2y] Then test more of those. [d3] But if thousands of them go through electronically, with [d3a] no outside trail, substantive tests won't be enough on their own. Then you have to [d3b] test the controls, and [d4] they have to work.

## Six things to look for (recap)

```screen
# Who can __@ti1 change the program__?
recap
- @z1 :key-round: Who can get in | __@z1b* Only what the job needs__
- @z2 :code-xml: Who can change it | __@z2b* Somebody else moves it__
- @z3 :moon: How it runs | __@z3b* Failures get fixed__
- @z4 :siren: An emergency | __@z4b* Approved after__
- @z5 :list: Where to start | __@z5b* The system's own list__
- @z6 :layers: If these are weak | __@z6b* Everything on top is in doubt__
```

Here's what to look for. [z1] Who can get in? [z1b] People should have only what the job needs. [z2] Who can [ti1] change the program? [z2b] Somebody else has to move the change. [z3] And how does it run? [z3b] Things fail, and somebody fixes them. [z4] In an emergency, a change can be [z4b] approved after. [z5] When you test changes, start from [z5b] the system's own list. [z6] And if these controls are weak, [z6b] everything on top is in doubt.

## Where to go next (outro)

[links] So the trouble was never the zero. It was that one person could type it, and nobody else had to look. [next] In the next video, we'll go inside the program, and see which control catches a batch of invoices with a mistake in it.
