---
number: 6.12
title: Walk through // a payroll process
subtitle: One person's pay, from the hire form to the ledger
bear: checklist
voice: Reece
spoken: shine
links: Business Processes and Walkthroughs: the chapter, its practice questions, and a simulation
---

## Follow one person's pay (hook)

```screen
# A walkthrough follows __@ti1 one person's pay__
svg h=330
<trail y="210" stops="w1 170, w2 580, w3 1000, w4 1410" />
<g><picture name="signing" x="170" y="180" width="200" height="170" /><text x="170" y="276" text-anchor="middle" hl="w1">Hired</text></g>
<g><picture name="ski-maker" x="580" y="180" width="200" height="170" /><text x="580" y="276" text-anchor="middle" hl="w2">Works</text></g>
<g><picture name="pay-stubs" x="1000" y="180" width="200" height="170" /><text x="1000" y="276" text-anchor="middle" hl="w3">Gets paid</text></g>
<g><picture name="ledger" x="1410" y="180" width="200" height="170" /><text x="1410" y="276" text-anchor="middle" hl="w4">In the books</text></g>
list numbers
- @des Would each control __@des+0.9* work__?
- @imp And is it __@imp+0.6* in use__?
--- @atl
# Atlanta looked for __@gh ghost employees__
[left 38]
image government 1:1 w=480
[right]
big @gh2 Paid, but they don't work there
list plain
- @cnt More than __@cnt+0.4=black 8,000__ people on the payroll
- @none "We __@none+0.5=line did not identify__ any ghost employees"
small City of Atlanta, City Auditor's Office, Ghost Employees, June 2026
--- @hr0
# But __@ti3=yellow one person could do both__
svg h=240
<g data-at="hr"><icon name="user-round" x="70" y="70" size="86" /></g>
<g data-at="hr"><icon name="user-round" x="188" y="70" size="86" /></g>
<g data-at="hr"><icon name="user-round" x="306" y="70" size="86" /></g>
<g data-at="hr"><icon name="user-round" x="424" y="70" size="86" /></g>
<g data-at="hr"><icon name="user-round" x="542" y="70" size="86" /></g>
<g data-at="hr"><icon name="user-round" x="660" y="70" size="86" /></g>
<g data-at="hr"><icon name="user-round" x="778" y="70" size="86" /></g>
<g data-at="hr"><icon name="user-round" x="896" y="70" size="86" /></g>
<g data-at="hr"><icon name="user-round" x="1014" y="70" size="86" /></g>
<g data-at="hr"><icon name="user-round" x="1132" y="70" size="86" /></g>
<g data-at="hr"><icon name="user-round" x="1250" y="70" size="86" /></g>
<g data-at="hr"><icon name="user-round" x="1368" y="70" size="86" /></g>
<g data-at="hr"><icon name="user-round" x="1486" y="70" size="86" /></g>
<g data-at="eig" data-fx="sweep"><path d="M22 148H942" stroke="var(--green)" stroke-width="8" /></g>
<g data-at="hr"><text x="1580" y="210" text-anchor="end">13 could manage pay</text></g>
<g data-at="eig"><text x="22" y="210" hl="eig2*">8 of them could also create an employee</text></g>
text @inc The auditor said that these "__@inc2=line could be incompatible__"
text @les So look at the controls __@les2* before anything goes wrong__
small City of Atlanta, City Auditor's Office, Ghost Employees, June 2026
```

In a payroll [ti1] walkthrough, the auditor follows one person's pay through a company. [w1] Somebody gets hired, [w2] works some hours, [w3] and gets paid, [w4] and the pay goes in the books. At each step, we ask two things about the controls. [des] Would this control work? [imp] And is it really in use? [atl] Here's why that matters. In 2026, Atlanta's city auditor looked for [gh] ghost employees: [gh2] people who get paid, and don't work there. [cnt] The city has more than 8,000 people on its payroll, [none] and the auditor found no ghosts. [hr0] But look at who could do what. [hr] 13 people in human resources could manage pay, [eig] and [eig2] 8 of them could also create an employee. [ti3] One person could do both, [inc] and the auditor said that [inc2] could be incompatible. [les] So you look at the controls [les2] before anything goes wrong. [title] In this video, we'll see [plan] who does what in payroll. Then we'll follow one person's pay at a ski company, from [hired] the hire, [hours] and the hours, [rate] to the rate. We'll ask what happens [leave] when somebody leaves, and follow the money [send] to the bank, [books] and into the ledger. Last, we'll fill in [result] one page with what we found.

## Four jobs, and three questions (plan)

```screen
# Payroll is __@ti1* four jobs__, kept apart
svg h=442
<g data-at="j1"><rect x="2" y="2" width="410" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="207" y="53" text-anchor="middle">Human resources</text><text x="207" y="97" text-anchor="middle" hl="j1+1.5">Names and pay rates</text></g>
<g data-at="j2"><rect x="2" y="218" width="410" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="207" y="269" text-anchor="middle">Supervisors</text><text x="207" y="313" text-anchor="middle" hl="j2+0.7">Approved hours</text></g>
<g data-at="j3"><path d="M416 62L490 62L490 150L572 150M557.5 141.1L572 150L557.5 158.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M416 278L490 278L490 190L572 190M557.5 181.1L572 190L557.5 198.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="580" y="110" width="390" height="120" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><text x="775" y="161" text-anchor="middle">Payroll</text><text x="775" y="205" text-anchor="middle" hl="j3+1.4">Works out the pay</text></g>
<g data-at="j4"><path d="M974 170L1122 170M1107.5 161.1L1122 170L1107.5 178.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><rect x="1130" y="110" width="448" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1354" y="161" text-anchor="middle">The treasurer</text><text x="1354" y="205" text-anchor="middle" hl="j4+0.7">Sends the pay</text></g>
<g data-at="j5"><rect x="1130" y="318" width="448" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1354" y="369" text-anchor="middle">An accountant</text><text x="1354" y="413" text-anchor="middle" hl="j5+1.6">Reconciles the account</text><path d="M1354 312L1354 236" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="12 10" /><path d="M1345.1 250.5L1354 236L1362.9 250.5" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
--- @wr
# What can __@ti2=yellow go wrong__?
cards h=250
- @r1 ![ghost-employee-payroll] We pay somebody // not on the staff ;; __@r1b* Occurrence__
- @r2 ![overtime] We pay // the wrong amount ;; __@r2b* Accuracy__
- @r3 ![ledger] The pay goes in // the wrong account ;; __@r3b* Classification__
--- @fk
# Ask __@ti3* three questions__, in order
fork
- @q1 Would it work, __@q1+0.9 just as written__? | @x1 No > __@x1+0.5=yellow Not designed effectively__
- @q2 Did we __@q2+0.3 see it__, and not just ask? | @x2 No > __@x2+0.9=yellow No conclusion yet__
- @q3 Is that __@q3+0.5 what really happens__? | @x3 No > __@x3+0.5=yellow Not implemented__
- @ok (end) Designed effectively and implemented
```

Payroll is [ti1] four jobs, and different people do them. [j1] Human resources, or HR, decides who is on the payroll, and at what rate. [j2] Supervisors approve the hours. [j3] Payroll takes both, and works out the pay. [j4] And the treasurer sends it. [j5] Then an accountant outside all four jobs reconciles the payroll bank account. [wr] So what can [ti2] go wrong? [r1] We could pay somebody who doesn't work there. That's [r1b] occurrence. [r2] We could pay the wrong amount, which is [r2b] accuracy. [r3] Or the pay goes in the wrong account, and that's [r3b] classification. [fk] At each control, ask [ti3] three questions. [q1] Would it work, if everybody did it just as it's written? [x1] If not, the design is the problem. [q2] Did we see it? [x2] If we only asked about it, there's no conclusion yet. [q3] And is that what really happens? [x3] If not, it's a good design that isn't implemented. [ok] If you get to the end, the control passes.

## The hire (hired)

```screen
# We audit __@ti1 Kodiak Ski Co.__
[left 38]
image ski-factory 1:1 w=490
[right]
big @k1 It has __@k1+0.3 120 employees__
list
- @k2 It makes skis, and __@k2+0.9 sells them__ in a shop
- @k3 In November, we pick __@k3+0.9* one of them__
--- @san
# We follow Sanna, __@sk who makes skis__
[left 38]
image ski-maker 1:1 w=490
[right]
big @on Step one: the hire
list numbers
- @on1 HR's director __@on1+0.6 signs a form__
- @on2 Only HR can __@on2+0.5 add a person__
--- @frm
# So look at __@ti2 Sanna's form__
doc Hire form ;; Kodiak Ski Co.
- @f1 Name, and job | __@f1+0.3 Sanna__, ski maker
- @f2 Pay rate | ((@f2+0.3 $30.00 an hour))
- @f3 Signed by the HR director | __@f3+0.4 March 3__
- @f4 Added to the payroll by HR | __@f4+0.3 March 5__
text @f5 The form came __@f5+0.3* first__
--- @tr
# Then __@ti3 a payroll clerk tried__
[left 38]
image refused 1:1 w=480
[right]
text @ref Add a made-up employee? __@ref+2.0 The system refused__
list
- (v@y1) @y1 It would __@y1+0.3 work__
- (v@y2) @y2 We __@y2+0.2 saw it__
- (v@y3) @y3 It's what __@y3+0.2 really happens__
big @y4 __@y4* Designed effectively, and implemented__
```

Our client is [ti1] Kodiak Ski. [k1] It has 120 employees. [k2] Some make skis, and some sell them in a shop. [k3] It's November, and we pick one person to follow. [san] This is Sanna, [sk] who makes skis. [on] Step one is the hire. At Kodiak Ski, nobody goes on the payroll until [on1] HR's director signs a form, [on2] and only HR can add a person. [frm] So look at [ti2] Sanna's form. [f1] It has the name and the job, [f2] and the pay rate, $30 an hour. [f3] The HR director signed it on March 3, [f4] and HR added Sanna on March 5. [f5] So the form came first. [tr] Then [ti3] we asked a payroll clerk to add a made-up employee, [ref] while we watched, and the system refused. Now ask the three questions. [y1] Would it work? Yes. [y2] Did we see it? Yes. [y3] And it's what really happens. [y4] So it's designed effectively, and implemented.

## The hours (hours)

```screen
# Step two: __@ti1 the hours__
[left 38]
image shifts 1:1 w=480
[right]
list numbers
- @m1 Supervisors __@m1+0.5 approve the hours__
- @m2 The system __@m2+0.4 leaves out__ what nobody approved
--- @wk
# How long did __@ti2 Sanna work__?
doc Time record: Sanna ;; Week ended November 7
- @h1 Hours worked | ((@h1+0.5 46))
- @h2 Up to 40 | 40
- @h3 Over 40 | __@h3+0.4 6__
- @h4 Approved by the supervisor | __@h4+0.5* November 9__
--- @sn
# We __@ti3 tried one without approval__
table A test pay run | What the system did
- @t1 Sanna's 46 hours, approved | __@t1+0.5 Paid__
- @t2 Hours that nobody approved | __@t2+1.0=yellow Left out__
big @t3 __@t3* Designed effectively, and implemented__
```

Step two is [ti1] the hours. [m1] Every Monday, supervisors approve the hours for the week before, [m2] and the system leaves out what nobody approved. [wk] Sanna had [ti2] a long week. [h1] It was 46 hours: [h2] 40 regular hours, [h3] and 6 hours over that, which cost more. [h4] The supervisor approved them on November 9, and we watched. [sn] Then we [ti3] asked for a test run, with one record that nobody had approved. [t1] Sanna's hours were in the run, [t2] and the other record was left out. [t3] So this control passes, too.

## The rate (rate)

```screen
# Work out __@ti1 Sanna's pay__ yourself
table Week ended November 7 | Gross pay
- @a1 40 hours × $30 | $1,200
- @a2 6 hours × __@a2b $45__ | @a3 270
- (total) @a4 Gross pay | ((@a4+0.4 $1,470))
text @a5 Doing it again yourself is __@a5+0.9* reperformance__
--- @reg
# The payroll register has __@ti2=yellow $98 more__
table | We get | The register
- 40 hours | $1,200 | @b1 $1,280
- 6 hours | 270 | @b2 288
- (total) Gross pay | $1,470 | @b3 ((@b3+0.5=black $1,568))
--- @wh
# So __@ti3 which rate__ did payroll use?
[left 38]
image magnifier 1:1 w=460
[right]
eq @c1 $1,280 ÷ 40 hours = ((@c2 $32 an hour))
text @c3 HR's form says __@c3+0.5=yellow $30__
--- @log
# Who __@ti4 changed the rate__?
doc Change log: pay rates ;; Kodiak Ski Co.
- @d1 Sanna | __@d1+0.9 $30.00 to $32.00__
- @d2 Date | October 4
- @d3 Changed by | __@d3+0.2=yellow A payroll clerk__
- @d4 Form from HR | __@d4+0.4=yellow None__
text @d5 The supervisor sent an e-mail, and __@d6=yellow that isn't a form__
--- @pap
# The paper is fine, and __@ti5=yellow the system isn't__
buckets h=230
- @e1 ![notes] What the procedure says
  - @e2 Only HR __@e2+0.2 changes a rate__
  - @e3 Payroll can only __@e3+0.3 read it__
- @e4 ![typing] What we saw
  - @e5 Payroll can __@e5+0.3=yellow change a rate__
--- @ccl
# So what do we __@e6 write down__?
[left 38]
image price-list 1:1 w=460
[right]
big @e6a Designed effectively, but __@e6b=yellow* not implemented__
list
- (!) @e7 The open risk: pay at a rate that // HR __@e7b* didn't approve__
- @e8 For any of the __@e8+0.3 120 people__
```

Step three: [ti1] work out the pay yourself. [a1] 40 hours at $30 is $1,200. [a2] Over 40 hours, the rate is one and a half times that, [a2b] $45, [a3] so 6 hours make $270. [a4] Gross pay is $1,470. [a5] When an auditor does the work again like this, it's called reperformance. [reg] Now look at the payroll register. [b1] It has $1,280 [b2] and $288. [b3] That's $1,568, so it's [ti2] $98 too high. [wh] So [ti3] which rate did payroll use? [c1] Divide $1,280 by 40 hours, and it's [c2] $32 an hour. [c3] But HR's form says $30. [log] So we ask for the log, to see [ti4] who changed it. [d1] Sanna's rate went from $30 to $32 [d2] on October 4. [d3] A payroll clerk did it, [d4] and there's no form from HR. [d5] Sanna's supervisor had sent payroll an e-mail about a raise. Maybe the raise is fine, [d6] but an e-mail isn't a form from HR. [pap] [e1] The written procedure says that [e2] only HR changes a rate, [e3] and payroll can only read it. That would work, if the system did the same. [e4] But in the real system, [ti5] [e5] payroll can change a rate, and it did. [ccl] So what do we [e6] write down? [e6a] It's designed effectively, but [e6b] not implemented. [e7] And one risk is still open: pay at a rate that [e7b] HR didn't approve, [e8] for any of the 120 people.

## When somebody leaves (leave)

```screen
# What if the manager __@ti1=yellow forgets__?
[left 38]
image leaving 1:1 w=490
[right]
list numbers
- @g1 The manager __@g1+0.6 sends HR a form__
- @g2 HR takes the person __@g2+0.5 off the payroll__
text @g3 Ask: __@g3+0.9* when did that last go wrong?__
--- @em
# Emil left, and __@ti2=yellow the pay went on__
timeline 0..6 pad=0
- @l1 1 w=380 __@l1+0.7 September 12__ ;; Emil leaves
- @l2 5 w=380 __@l2+0.5 October 10__ ;; HR gets the form
- @l3 span green 1..5 Still paid: 4 weeks
eq @l4 4 weeks × $1,500 = | @l5 ((@l5+0.4 $6,000))
text @l6 Emil had a salary, so there were __@l6+1.2 no hours to approve__
--- @two
# Would __@ti3 HR's own list__ find it?
table In September | Emil
- @n1 On the payroll register | Yes
- @n2 On HR's list of employees | __@n2+0.8=yellow Yes__
text @n3 The two lists agree, and __@n3+0.9=yellow both are wrong__
big @n4 __@n4=yellow* Not designed effectively__
text @n5 The open risk: pay to somebody who __@n5+1.7* doesn't work there__
--- @mg
# Who would know? __@ti4 Emil's manager__
[left 38]
image empty-file 1:1 w=480
[right]
list
- (v@o1) @o1 Managers could check the names // of __@o1+1.0 their own staff__
- (!) @o2 We asked: they do it __@o2+0.9 every payday__
- (x@o3) @o3 But __@o3+0.4=yellow nothing is signed or kept__
big @o4 __@o4=yellow* No conclusion yet__
text @o5 Somebody's word is __@o5+0.3* only inquiry__
```

Sanna still works here. But a walkthrough also asks about the people who leave. [g1] At Kodiak Ski, the manager sends HR a form, [g2] and HR takes the person off the payroll. So what if the manager [ti1] forgets? [g3] A good question is, when did that last go wrong? HR tells us about Emil, [em] who worked in the office. [l1] Emil left on September 12. [l2] The manager forgot the form, and HR only got it on October 10. [l3] So [ti2] the pay went on for four weeks. [l4] At $1,500 a week, [l5] that's $6,000. [l6] Emil had a salary, so there were no hours to approve, and nothing stopped it. [two] Now, every month, HR compares the payroll register [ti3] with its own list of employees. Would that find Emil? [n1] Emil was on the register. [n2] But nobody had told HR, so Emil was on HR's list, too. [n3] The two lists agree, and both are wrong. [n4] So these controls aren't designed effectively. [n5] The open risk is pay to somebody who doesn't work there. [mg] So who would know that Emil had left? [ti4] Emil's manager. [o1] If managers checked the names of their own staff, one of them would see Emil's. [o2] Payroll tells us that they do, every payday. [o3] Can we see one? Nothing is signed, and nothing is kept. [o4] So there's no conclusion yet. [o5] All we have is somebody's word. That's inquiry, and it's never enough by itself.

## The money goes out (send)

```screen
# The treasurer sends __@ti1 what was approved__
table Payday, November 13 | Net pay
- @p1 The approved register | $118,400
- @p2 The file for the bank | __@p2+1.0 $118,400__
text @p3 The treasurer compares them, __@p3+0.5* and then releases the pay__
--- @acc
# A total can't show __@ti2=yellow everything__
[left 38]
image bank 1:1 w=460
[right]
list
- @s1 A new account number? // __@s1b* The employee confirms it__
- @s2 The payroll bank account: // __@s2b* an accountant__ reconciles it
text @s4 We __@s4+0.4 looked at the last one__ of each
big @s3 __@s3* Designed effectively, and implemented__
```

Step four is the money. [p1] The controller approves the register, and net pay comes to $118,400. [p2] Payroll makes a file for the bank, and somebody could change that file after the approval. [p3] So the treasurer compares the two totals, [ti1] and only then releases the pay. We watched this one, and the totals agree. [acc] But a total can't show [ti2] everything. [s1] If somebody changes Sanna's account number, the total stays the same. So before a new number is used, [s1b] the employee confirms it. [s2] And who checks the payroll bank account? Not payroll, and not the treasurer. [s2b] An accountant reconciles it every month. [s4] We looked at the last one of each. [s3] So these are designed effectively, and implemented.

## Into the ledger (books)

```screen
# Where does __@ti1 Sanna's pay__ go?
[left 48]
image @u1 ski-maker 1:1 w=380
text @u1 Sanna makes skis: // the pay goes into __@u1+1.3* inventory__
[right]
image @u2 ski-shop 1:1 w=380
text @u2 Others sell them: // their pay is __@u2+1.0* an expense__
--- @cd
# One wrong code, and __@ti2=yellow the same total__
table Gross pay for the week | Coded right | Sanna coded wrong
- @v1 Making skis | $98,000 | @v2 __@v2+2.0=yellow $96,432__
- @v1b Shop and office | 58,000 | @v3 __@v3+1.0=yellow 59,568__
- (total) @v4 Total | $156,000 | @v5 ((@v5+0.3=black $156,000))
text @v7 A check of the total __@v7+0.9=yellow would never find it__
text @v6 The cost accountant compares __@v6b* each code with the job__
--- @je
# And __@ti3 the pay is in the books__
journal Week ended November 7
- @z1 Dr Work in process | 98,000
- @z2 Dr Selling and administrative expense | 58,000
- @z3 Cr Wages payable | 118,400
- @z3 Cr Withholdings payable | 37,600
text @z4 At year-end, accounting adds __@z4+0.8* the days not yet paid__
```

The last step is the books, and a code on Sanna's record says [ti1] where the pay goes. [u1] Sanna makes skis, so the pay goes into inventory. [u2] For the people who sell them, it's an expense. [cd] So what if the code is wrong? [v1] This week, the people who make skis earned $98,000, [v1b] and everybody else earned $58,000. [v2] Now give Sanna the shop's code. The first number drops to $96,432, [v3] and the second goes up to $59,568. [v4] But look at [ti2] the total. [v5] It's still $156,000. [v7] So a check of the total would never find it. [v6] So at Kodiak Ski, the cost accountant looks at [v6b] each code, and compares it with the person's job. We did that again for Sanna, and it's right. [je] And here's [ti3] the entry. [z1] Sanna's pay is in this $98,000. [z2] The rest is an expense, [z3] and what's owed is a liability. We follow it to the ledger, and the walkthrough is done. [z4] At year-end, accounting also adds the days that people have worked, and haven't been paid for.

## One page at the end (result)

```screen
# __@ti1 What we found__
table tight Control | Conclusion | The open risk
- @aa1 The hire | __@aa1+0.2 Designed and implemented__ | None
- @aa1 The hours | __@aa1+0.6 Designed and implemented__ | None
- @aa3 Pay rates | __@aa3+0.4=yellow Not implemented__ | @aa3b __@aa3b Accuracy__
- @aa4 People who leave | __@aa4+0.5=yellow Not designed effectively__ | @aa4b __@aa4b Occurrence__
- @aa5 The managers' check | __@aa5+0.6=yellow No conclusion yet__ | @aa5b __@aa5b Occurrence__
- @aa1 The payment | __@aa1+1.2 Designed and implemented__ | None
- @aa1 The codes | __@aa1+1.6 Designed and implemented__ | None
--- @slip
# Two places to __@ti2=yellow slip__
[left 38]
image policy-and-practice-side-by-side 1:1 w=480
[right]
list
- (x@bb1) @bb1 "HR followed the procedure, so it's fine" ;; __@bb2 The procedure itself can be wrong__
- (x@bb3) @bb3 "They told us, so it's in use" ;; __@bb4 You have to see it__
--- @nx
# So __@ti3 what do we do__ about it?
cards h=220
- @cc1 ![review-talk] Tell Kodiak Ski Co. ;; Payroll can __@cc1+1.6 change rates__
- @cc2 ![audit] Suggest a check ;; Somebody outside // __@cc2+1.8 reviews rate changes__
- @cc3 ![magnifier] Do more ourselves ;; Test __@cc3+1.2* rates__, // and __@cc4* people who left__
--- @yr
# Did the good ones work __@ti4 all year__?
[left 38]
image calendar 1:1 w=460
[right]
list
- (x@dd1) @dd1 A walkthrough can't say: we saw // them __@dd1+1.6=yellow once, in November__
- (v@dd2) @dd2 To rely on them, we test them // __@dd2+0.9* across the year__
text @dd3 Automated, with good general IT controls? // __@dd4 One look may be enough__
```

Now put it on one page, [ti1] with every control we looked at. [aa1] The hire, the hours, the payment, and the codes all pass. [aa3] Pay rates are good on paper, and not in use, [aa3b] so accuracy is open. [aa4] When people leave, the design doesn't work, [aa4b] and that's occurrence. [aa5] The managers' check would help with that, but so far, it's only somebody's word, [aa5b] so that's still open. [slip] There are two places to [ti2] slip here. [bb1] HR followed the procedure, so you might say that it's fine. [bb2] But the procedure itself can be wrong. [bb3] Or they told you that they do it, so it's in use. [bb4] No, you have to see it. [nx] So [ti3] what do we do about it? [cc1] We tell Kodiak Ski that payroll can change rates, and that people stay on too long. [cc2] We can suggest a check, where somebody outside payroll reviews every rate change. [cc3] And we plan more work of our own, on rates, [cc4] and on people who left. [yr] And did the good controls work [ti4] all year? [dd1] A walkthrough can't say. We only saw them work once or twice, in November. [dd2] To rely on them, we test them across the year. [dd3] An automated control can be different. If the general IT controls are good, [dd4] one look may be enough.

## Recap (recap)

```screen
# Recap: __@ti1 a payroll walkthrough__
recap
- @ee1 :route: The path | __@ee1b* Hire, hours, rate, payment, ledger__
- @ee2 :users: The jobs | __@ee2b* Kept apart__
- @ee3 :pencil-ruler: Design | __@ee3b* Would it work as written?__
- @ee4 :eye: Implementation | __@ee4b* You have to see it__
- @ee5 :message-circle: They only told you | __@ee5b* No conclusion yet__
- @ee6 :calendar-days: The whole year | __@ee6b* Needs more tests__
```

Let's put [ti1] it together. [ee1] Follow one person's pay, [ee1b] from the hire to the ledger. [ee2] The people who hire, approve, pay, and check [ee2b] are kept apart. [ee3] For design, ask [ee3b] if it would work as it's written. [ee4] For implementation, [ee4b] you have to see it. [ee5] If they only told you, [ee5b] there's no conclusion yet. [ee6] And for the whole year, [ee6b] you need more tests.

## Send-off (outro)

[links] So in a walkthrough, ask what they do, and then ask to see the last one. [next] Next time, another company does the payroll. So how do you check the controls of a company that isn't your client? [date] Until then, see what you'd say.
