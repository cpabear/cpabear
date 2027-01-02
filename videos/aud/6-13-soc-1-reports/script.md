---
number: 6.13
title: SOC 1 reports: relying on // someone else's controls
subtitle: How to check on a company that isn't your client
bear: guest
voice: Tegan
spoken: shine
links: SOC Reports: the chapter, practice questions, and a simulation
---

## When somebody else does the work (hook)

```screen
# What is __@ti1* a SOC 1 report__ for?
[left 38]
image report 1:1 w=460
[right]
big @soc System and Organization Controls
list plain
- @nd Another company does // __@nd+0.6 part of your client's work__
- @nd2 And that work ends up in // __@nd2+0.8* your client's financial statements__
--- @adp
# ADP pays __@ti2 one in six U.S. workers__
logo adp
[left 38]
image pay-stubs 1:1 w=470
[right]
big @cl More than __@cl+0.4=black 1.1 million__ clients
list plain
- @mv It moved __@mv+0.4 $3.5 trillion__ in a year
small ADP, Form 10-K for the year ended June 30, 2026
--- @vis
# What if __@ti3=yellow every client's auditor__ came to visit?
[left 38]
image team 16:9 w=640
[right]
list
- (x@v1) @v1 They would all test // __@v1+1.0=yellow the same controls__
- (v@v2) @v2 __@v2+1.2 One CPA__ tests them, // and __@v3* each auditor reads the report__
```

A [ti1] SOC 1 report tells you about controls at a company that isn't your client. [soc] SOC stands for System and Organization Controls. [nd] You need one when another company does part of your client's work, [nd2] and that work ends up in your client's financial statements. [adp] Take payroll. In the United States, {ADP|A D P} pays [ti2] one in six workers, [cl] and it has more than 1.1 million clients. [mv] In one year, it moved $3.5 trillion. [vis] Now think of any company that size. What if [ti3] every client's auditor came to visit? [v1] They'd all be testing the same controls. [v2] So a service company can hire one CPA to test them, [v3] and give the report to its clients and their auditors. [title] In this video, we'll see [who] who's who, [kinds] and which report you want. We'll see what you can rely on from [type] a type 1 and a type 2. Then we'll read a report: [gap] where it stops, [letter] what fills the gap, [tests] and what went wrong in the tests. We'll look at [half] what your client has to do itself, [none] what to do if there's no report, [ours] and what to say in ours.

## Who is who (who)

```screen
# __@ti1 Grizzly Cinemas__ has help with its tickets
[left 40]
image theater 1:1 w=460
[right]
stack max=12 Ticket sales in Year 2
- @paw green 9 __@paw2 $9 million__ ;; Online, by Paw Tickets
- @door gray 3 $3 million ;; At the door
text @thr Paw Tickets sells __@thr+0.5* three out of four__
--- @nm
# The exam has __@ti2 a name for everybody__
table | Gives the service | Uses the service
- The company | @n1 Paw Tickets: // __@n1+0.6* service organization__ | @n3 Grizzly Cinemas: // __@n3+0.6* user entity__
- Its auditor | @n2 A CPA that Paw Tickets hires: // __@n2+0.5* service auditor__ | @n4 Us: // __@n4+0.2* user auditor__
--- @rul
# Whose __@ti3 rules__ do we follow?
cards h=250
- @u1 ![cinema] A private company ;; __@u1+0.7* AICPA auditing standards__ // (GAAS)
- @u2 ![office] A public company ;; __@u2+0.6* PCAOB standards__
--- @bk
# Its bank is __@bk0=yellow* not a service organization__
[left 38]
image bank 1:1 w=470
[right]
list plain
- @bk1 The bank only clears checks // that our client __@bk1b approved__
- @bk2 Our client __@bk2b keeps its own records__
- @bk3 So those rules __@bk3b=yellow* do not apply__
--- @dg
# How much can our client __@dg0 check by itself__?
text @dg1 This is called the __@dg1b* degree of interaction__
buckets h=190
- @dg2 ![pay-stubs] Its payroll company
  - @dg3 Our client approves __@dg3b each payroll__
  - @dg4 High: it can check // __@dg4b what comes back__
- @dg5 ![phone-ticket] Paw Tickets
  - @dg6 Sells each ticket, // and __@dg6b records the sale__
  - @dg7 Lower: __@dg7b* its own controls__ // matter more
```

Our client is [ti1] Grizzly Cinemas. In Year 2, it sold $12 million of tickets. [door] It sold $3 million at its own doors. [paw] Another company, Paw Tickets, sold the other [paw2] $9 million online. [thr] That's three out of four. [nm] The exam has [ti2] a name for everybody. [n1] Paw gives the service, so it's the service organization. [n2] It hires a CPA to look at its controls, and that's the service auditor. [n3] Grizzly uses the service, so it's the user entity. [n4] And we audit Grizzly, so we're the user auditor. [rul] And whose [ti3] rules do we follow? [u1] Grizzly is private, so we follow AICPA auditing standards, or GAAS. [u2] For a public company, we follow PCAOB standards. Both have rules for service organizations. [bk] But our client's bank is [bk0] not a service organization. [bk1] All it does is clear checks that Grizzly [bk1b] approved, [bk2] and Grizzly [bk2b] keeps its own records of them. [bk3] So those rules [bk3b] don't apply to it. [dg] For any other provider, ask how much your client can [dg0] check by itself. [dg1] That's called [dg1b] the degree of interaction. [dg2] Take payroll. [dg3] Grizzly approves [dg3b] each payroll before it goes out, [dg4] so interaction is high. It can check [dg4b] what comes back. [dg5] Paw is different. [dg6] It sells each ticket, and [dg6b] records the sale itself. [dg7] There, interaction is lower, so [dg7b] Paw's own controls matter more.

## Three reports, one that we need (kinds)

```screen
# Which one is about __@ti1 the ticket money__?
buckets h=190
- @s1 ![ledger] __@one* SOC 1__
  - @s1a Controls behind // __@s1a+1.6 financial statements__
  - @s1b __@s1b+0.2 Restricted use__
- @s2 ![servers] SOC 2
  - @s2a __@s2a+0.4 How a system is run__
  - @s2b __@s2b+0.3 Restricted use__
- @s3 ![bike-website] SOC 3
  - @s3a __@s3a+0.2 A short SOC 2__
  - @s3b __@s3b+0.2 General use__: anybody
--- @five
# What does __@ti5 a SOC 2__ cover?
text @tc It is measured against the __@tcb* Trust Services Criteria__
svg h=360
<g data-at="c1"><icon name="shield-check" x="130" y="46" size="76" /><text x="130" y="176" text-anchor="middle" hl="c1b*">Security</text></g>
<g data-at="c2"><icon name="clock" x="460" y="46" size="76" /><text x="460" y="176" text-anchor="middle">Availability</text></g>
<g data-at="c3"><icon name="list-checks" x="790" y="46" size="76" /><text x="790" y="176" text-anchor="middle">Processing</text><text x="790" y="226" text-anchor="middle">integrity</text></g>
<g data-at="c4"><icon name="lock-keyhole" x="1120" y="46" size="76" /><text x="1120" y="176" text-anchor="middle">Confidentiality</text></g>
<g data-at="c5"><icon name="user-round" x="1450" y="46" size="76" /><text x="1450" y="176" text-anchor="middle">Privacy</text></g>
<g data-at="c1b" data-fx="sweep"><path d="M22 262H238" stroke="var(--green)" stroke-width="8" /></g>
<g data-at="c1b"><text x="130" y="326" text-anchor="middle">Always</text></g>
<g data-at="opt" data-fx="sweep"><path d="M340 262H1570" stroke="var(--quiet)" stroke-width="8" /></g>
<g data-at="opt"><text x="955" y="326" text-anchor="middle">When they matter to the service</text></g>
--- @why
# Safe isn't __@ti2=yellow the same as right__
[left 38]
image phone-ticket 1:1 w=480
[right]
list
- (x@y1) @y1 SOC 2 asks // if the system is __@y1+0.9=yellow secure__
- (v@y2) @y2 SOC 1 asks if tickets sold // at __@y2+1.2* the right price__
- (v@y3) @y3 And if the money got to // __@y3+0.7* the right theater__
```

Paw has more than one report. So which one is about [ti1] the ticket money? [s1] A SOC 1 is about [s1a] controls that matter to a customer's financial statements. [s1b] Its use is restricted to Paw, its customers, and their auditors. [s2] A SOC 2 is about [s2a] how the system is run, [s2b] and that one's restricted, too. [s3] And a SOC 3 is [s3a] a short version of a SOC 2, [s3b] for general use, so anybody can read it. [one] For an audit, you want the SOC 1. [five] What does [ti5] a SOC 2 cover? [tc] It's measured against the AICPA's [tcb] Trust Services Criteria, which have five parts. [c1] Security is in there [c1b] always. [opt] The other four come in when they matter to the service: [c2] availability, [c3] processing integrity, [c4] confidentiality, [c5] and privacy. [why] So why isn't that enough for us? It isn't written for financial statements, and safe isn't [ti2] the same as right. [y1] A system can be secure, and still send Grizzly the wrong amount. [y2] We need to know if the tickets were sold at the right price, [y3] and if the money got to the right theater.

## Type 1 and type 2 (type)

```screen
# There are __@ti1 two types__ of SOC 1
[left 48]
image @p1 photo-camera 1:1 w=370
big @p1 Type 1 is a photo
text @p1b It's __@p1b+0.4* as of one date__
[right]
image @p2 film-crew 1:1 w=370
big @p2 Type 2 is a movie
text @p2b It covers __@p2b+0.4* a whole period__
--- @tb
# What does each one __@ti2 tell us__?
table | Type 1 | Type 2
- @b1 Is the description fair? | __@b1y Yes__ | __@b1y+0.2 Yes__
- @b2 Are the controls designed well? | __@b2y Yes__ | __@b2y+0.2 Yes__
- @b3 Did they work? | __@b3n=yellow* Not tested__ | __@b3y* Tested__
--- @use
# What can we __@ti3 rely on__?
[left 48]
big Type 1
list
- (v@r1) @r1 Helps us __@r1+0.3 understand__ the controls
- (x@r2) @r2 __@r2+0.2=yellow* No evidence__ that they worked
[right]
big Type 2
list
- (v@r3) @r3 Can be __@r3+0.5* evidence__ that they worked
- (v@r4) @r4 Control risk can go // __@r4+0.8* below the maximum__
[full]
text @r5 With only a type 1, we'd have to __@r5+1.2 test them another way__
--- @cpa
# Then look at __@ti4 who wrote it__
[left 38]
image signing 1:1 w=480
[right]
list numbers
- @c1 Is this CPA __@c1+0.3* competent__? ;; In this kind of work
- @c2 Is it __@c2+0.3* independent__? ;; Of __@c2b Paw Tickets__
- @c3 Did it use __@c3+0.5* the right standards__? ;; The AICPA's // __@c3b attestation standards__
```

A SOC 1 comes in [ti1] two types. [p1] A type 1 is like a photo. [p1b] It's as of one date. [p2] A type 2 is like a movie. [p2b] It covers a whole period, such as a year. So what does [tb] each one [ti2] tell us? [b1] Paw's management writes a description of its system. Is that description fair? [b1y] Both types say. [b2] Are the controls designed well? [b2y] Both types say that, too. [b3] But did they work? [b3n] In a type 1, nobody tested them. [b3y] In a type 2, the service auditor did. [use] So what can we [ti3] rely on? [r1] A type 1 helps us understand Paw's controls. [r2] But it's no evidence that they worked. [r3] A type 2 can be that evidence, [r4] and then we can set control risk below the maximum. [r5] If all we had was a type 1, we'd have to test Paw's controls another way. [cpa] Before you lean on it, look at [ti4] who wrote it. [c1] Is this CPA competent in this kind of work? [c2] Is it independent of the company that it reports on? [c2b] Here, that's Paw. [c3] And did it use the right standards? [c3b] For a SOC report, those are the AICPA's attestation standards.

## Where the report stops (gap)

```screen
# __@ti1=yellow Nobody tested__ the last three months
svg h=440
<g data-at="yr"><text x="316" y="40" font-weight="500">Our client's year</text><text x="316" y="184" class="sm" style="fill:var(--quiet)">January 1, Year 2</text><text x="1580" y="184" class="sm" style="fill:var(--quiet)" text-anchor="end">December 31</text></g>
<g data-at="yr" data-fx="sweep"><bar x="316" y="64" width="1264" class="gray" lines="88" /></g>
<g data-at="rep"><text x="0" y="280" font-weight="500">What the report covers</text><text x="0" y="424" class="sm" style="fill:var(--quiet)">October 1, Year 1</text><text x="1256" y="424" class="sm" style="fill:var(--quiet)" text-anchor="end">September 30, Year 2</text></g>
<g data-at="rep" data-fx="sweep"><bar x="0" y="304" width="1256" class="green" lines="88" /></g>
<g data-at="gp" data-fx="sweep"><bar x="1264" y="304" width="316" class="hatch" lines="22" /></g>
<g data-at="gp"><text x="1264" y="280" font-weight="500" hl="gp2=yellow*">The gap</text></g>
text @gp3 One report can't end on __@gp3+1.6 every customer's year-end__
--- @busy
# And they are __@ti2 busy months__
svg h=460
<path d="M0 386.5H1580" stroke="var(--text)" stroke-width="3" />
<g data-at="cov+0.0" data-fx="grow"><column x="0" y="217" width="94" height="168" class="green" /></g><text x="47" y="435" class="sm" style="fill:var(--quiet)" text-anchor="middle">Jan</text>
<g data-at="cov+0.08" data-fx="grow"><column x="134" y="241" width="94" height="144" class="green" /></g><text x="181" y="435" class="sm" style="fill:var(--quiet)" text-anchor="middle">Feb</text>
<g data-at="cov+0.16" data-fx="grow"><column x="268" y="229" width="94" height="156" class="green" /></g><text x="315" y="435" class="sm" style="fill:var(--quiet)" text-anchor="middle">Mar</text>
<g data-at="cov+0.24" data-fx="grow"><column x="402" y="241" width="94" height="144" class="green" /></g><text x="449" y="435" class="sm" style="fill:var(--quiet)" text-anchor="middle">Apr</text>
<g data-at="cov+0.32" data-fx="grow"><column x="536" y="193" width="94" height="192" class="green" /></g><text x="583" y="435" class="sm" style="fill:var(--quiet)" text-anchor="middle">May</text>
<g data-at="cov+0.4" data-fx="grow"><column x="670" y="181" width="94" height="204" class="green" /></g><text x="717" y="435" class="sm" style="fill:var(--quiet)" text-anchor="middle">Jun</text>
<g data-at="cov+0.48" data-fx="grow"><column x="804" y="169" width="94" height="216" class="green" /></g><text x="851" y="435" class="sm" style="fill:var(--quiet)" text-anchor="middle">Jul</text>
<g data-at="cov+0.56" data-fx="grow"><column x="938" y="217" width="94" height="168" class="green" /></g><text x="985" y="435" class="sm" style="fill:var(--quiet)" text-anchor="middle">Aug</text>
<g data-at="cov+0.64" data-fx="grow"><column x="1072" y="265" width="94" height="120" class="green" /></g><text x="1119" y="435" class="sm" style="fill:var(--quiet)" text-anchor="middle">Sep</text>
<g data-at="hot+0.0" data-fx="grow"><column x="1206" y="241" width="94" height="144" class="gray" /></g><text x="1253" y="435" class="sm" style="fill:var(--quiet)" text-anchor="middle">Oct</text>
<g data-at="hot+0.08" data-fx="grow"><column x="1340" y="169" width="94" height="216" class="gray" /></g><text x="1387" y="435" class="sm" style="fill:var(--quiet)" text-anchor="middle">Nov</text>
<g data-at="hot+0.16" data-fx="grow"><column x="1474" y="97" width="94" height="288" class="gray" /></g><text x="1521" y="435" class="sm" style="fill:var(--quiet)" text-anchor="middle">Dec</text>
<g data-at="cov"><text x="0" y="44" font-weight="500">Covered: $6.3 million</text></g>
<g data-at="hot"><text x="1568" y="44" text-anchor="end" font-weight="500" hl="hot2=yellow*">Not covered: $2.7 million</text></g>
text @pct A quarter of the year, and __@pct+1.0 30%__ of the online sales
```

[yr] Grizzly's year runs from January through December. [rep] Paw's report is a type 2, and it runs from October 1 through September 30. [gp] So for the last three months, [ti1] nobody tested anything. That's [gp2] the gap. It isn't strange, because [gp3] Paw has many customers, and its report can't end on everybody's year-end. [busy] But for a theater, those are [ti2] busy months. [cov] The report covers $6.3 million of Paw's sales for Grizzly. [hot] The last three months are [hot2] $2.7 million. [pct] So it's a quarter of the year, and 30% of the online sales. What do we do about it?

## A letter for the gap (letter)

```screen
# AWS reports __@ti1 every quarter__
logo aws
[left 38]
image data-center 1:1 w=480
[right]
big @a0 Amazon Web Services // runs other companies' systems
list plain
- @a1 Each SOC 1 report // covers __@a1+0.7 12 months__
- @a2 For the weeks after that, // __@a2+1.0* a bridge letter__
small Amazon Web Services, SOC FAQs, 2026
--- @br
# Look at __@ti2 who signs it__
doc Bridge letter ;; Paw Tickets, October 1 to December 31, Year 2
- @l1 Significant changes since September 30 | None
- @l2 Problems that we know of | None
- @l3 Signed by | __@l4=yellow* Paw Tickets' management__
- @l5 Examined by | __@l5+0.2=yellow* Nobody__
- @l6 So for us, it is | __@l6+0.3* Inquiry__, and not proof
--- @mo
# So we need __@ti3 something more__
[left 38]
image ticket-scan 1:1 w=480
[right]
list plain
- @m1 Every month, our client compares // the statement with __@m1+2.0 tickets scanned__
- @m2 We test that for __@m2+0.4* October, // November, and December__
text @m3 A longer gap, or more reliance: __@m3+0.8* more work__
```

[a0] Amazon Web Services runs other companies' systems, and it has the same problem. So it reports [ti1] every quarter. [a1] Each SOC 1 covers 12 months, and a new one follows every three months. [a2] For the weeks after that, it writes what's called a bridge letter. [br] Paw sends us one, too. [l1] It says that there were no significant changes since September 30, [l2] and that Paw doesn't know of any problems. That helps. But look at [ti2] who signs it. [l3] [l4] It's Paw's own management. [l5] No CPA has examined it, so there's no opinion. [l6] We treat it as inquiry. It's an answer to a question, and not proof. [mo] So we need [ti3] something more. [m1] Every month, Grizzly compares Paw's statement with the tickets that were scanned at the door. [m2] We test that for October, November, and December. [m3] And the longer the gap is, or the more we rely on Paw, the more work we do.

## Reading past a clean opinion (tests)

```screen
# The opinion is clean, so __@ti1=yellow keep reading__
doc SOC 1, type 2 ;; Test: a second person approves every price change
- @o1 Opinion | __@o1+0.4 Unmodified__
- @o2 Price changes tested | __@o2+0.4 40__
- @o3 Deviations: not approved | __@o3+0.2=yellow* 3__
- @o4 When | __@o4+0.3=yellow* All in July__
--- @how
# How can it __@ti2 still be clean__?
table | The service auditor | Us
- @g1 The question | Did it meet its __@g1+1.0 control objective__? | @g3 Can we rely on __@g3+0.9 this control__?
- @g2 The answer | __@g2+0.3 Yes__, overall | @g4 __@g4+0.2=yellow* Not for July__
--- @jul
# So we do __@ti3 more work on July__
cards h=230
- @j1 ![calculator-tape] What Paw Tickets charged ;; __@j1+0.6 July__
- @j2 ![boss] What Grizzly Cinemas set ;; __@j2+0.6 July__
text @j3 Do the prices __@j3+0.3* agree__?
--- @ask
# Did Paw Tickets __@ti4 tell our client__ anything?
[left 38]
image explains-books 1:1 w=480
[right]
list plain
- @k5 __@k5+0.2=yellow Fraud__?
- @k6 A law or a regulation // that it __@k6+0.7=yellow didn't follow__?
- @k7 A mistake // that it __@k7+0.4=yellow didn't correct__?
```

Now read the report itself. [o1] The opinion is unmodified, so it's clean. But [ti1] keep reading. We want to rely on one control: a second person approves every change in a ticket price. [o2] Paw's CPA tested 40 changes, [o3] and 3 weren't approved. The report calls those deviations. [o4] All 3 were in July, when the person who approves them was on leave. [how] So how can the opinion [ti2] still be clean? [g1] Paw's CPA asks if Paw met its control objective, which is the goal that its controls work toward. [g2] Overall, it did, maybe because other controls worked. [g3] We ask something narrower: can we rely on this one? [g4] Not for July. [jul] So we do [ti3] more work on July. [j1] We take the prices that Paw charged, [j2] and the prices that Grizzly set, [j3] and see if they agree. [ask] And there's one more question, for Grizzly's own management. Did Paw [ti4] tell you about anything that could affect your financial statements? [k5] It might be fraud, [k6] or a law that Paw didn't follow, [k7] or a mistake that it didn't correct.

## What our client has to do itself (half)

```screen
# The report __@ti1 has a list for customers__
table Paw Tickets expects each theater to | Does ours?
- @h1 Compare the statement with its own count | __@h1y Yes__
- @h2 Approve each price | __@h2y Yes__
- @h3 Remove the login when somebody leaves | __@h3n=yellow* No__
text @cu __@cu* Complementary user entity controls__ (CUECs)
--- @log
# A login that __@ti2=yellow still works__
[left 38]
image old-login 1:1 w=500
[right]
list plain
- @k1 A manager __@k1+0.3 left in March__
- @k2 That login can __@k2+0.4=yellow still change a price__
- @k3 Nobody at Paw Tickets // __@k3+0.6 did anything wrong__
list plain
- @k4 So we can't rely on it // without __@k4+0.9* more testing__
- @k5 We start with every price // that the login __@k5+1.0* changed since March__
--- @sub
# What if Paw Tickets __@ti3 hires a company__, too?
[left 38]
image data-center 1:1 w=480
[right]
big @i0 A data center __@i0+0.9 runs its computers__
text @i0b It is __@i0b+0.3* a subservice organization__
--- @me
# The report can handle it in __@me0 two ways__
cards h=250
- @i1 ![report] Inclusive method ;; The data center's controls // are __@i2+0.4* in the report__
- @i3 ![tax-tables-left-out] Carve-out method ;; They are __@i4+0.3=yellow* left out__
--- @i5
# Carved out, and __@i5b assumed to be there__
[left 38]
image tax-tables-left-out 1:1 w=470
[right]
list plain
- @i5c The report lists the controls that // the data center __@i5c+0.8 should have__
- @i6 Complementary subservice // organization controls __@i6+1.6* (CSOCs)__
- @i7 We may need the // data center's __@i7b* own report__
```

The report also [ti1] has a list for customers. Paw built its system for theaters that do their part. [h1] A theater compares the statement with its own count. [h1y] Grizzly does. [h2] It approves each price. [h2y] It does. [h3] And when somebody leaves, it removes their login. [h3n] Grizzly doesn't. [cu] The exam calls these complementary user entity controls. [log] So Grizzly has a login that [ti2] still works. [k1] A manager left in March, [k2] and that login can still change a price. [k3] Nobody at Paw did anything wrong. [k4] But at Grizzly, we can't rely on Paw's control without more testing. [k5] So we start with every price that the login changed since March. [sub] And what if Paw [ti3] hires a company, too? [i0] Say that a data center runs its computers. [i0b] That's a subservice organization. [me] Paw's report can handle it in [me0] one of two ways. [i1] Under the inclusive method, [i2] the report covers the data center's controls, too. [i3] Under the carve-out method, [i4] it leaves them out. [i5] Then Paw just [i5b] assumes that they're there, [i5c] and the report lists the ones that the data center should have. [i6] They have a long name: complementary subservice organization controls. [i7] So we may need the data center's [i7b] own SOC 1 report, or other evidence.

## If there's no report (none)

```screen
# There are __@ti1 other ways__ to get evidence
cards h=220
- @w1 ![client-visit] Go there ;; We __@w1+0.4 test the controls__ // ourselves
- @w2 ![consultant] Send somebody ;; __@w2+0.4 Another auditor__ // tests them for us
- @w3 ![ledger] Stay with our client ;; More work on // __@w3+0.6 its own records__
--- @lim
# What if __@ti2=yellow none of them work__?
[left 38]
image locked-files 1:1 w=470
[right]
big @li Our scope is limited
table The possible effect | Our opinion
- @x1 Material, __@x1+0.6 not pervasive__ | __@x1b* Qualified__
- @x2 Material, and __@x2+0.6 pervasive__ | __@x2b* A disclaimer__, // or we __@x3 withdraw__
--- @pc
# A public company has __@pc0 two opinions__
[left 38]
image pcaob-board 1:1 w=470
[right]
big @pc1 The second one is on // __@pc1b its internal control__
list plain
- @pc2 It is __@pc2b=yellow* never qualified__
- @pc3 We __@pc3b* disclaim it, or withdraw__
small PCAOB standards
```

What if Paw doesn't have a report? Then there are [ti1] other ways. [w1] We could go to Paw, and test its controls ourselves. [w2] We could ask another auditor to do that for us. [w3] Or we could do more work on Grizzly's own records. [lim] And if [ti2] none of them work, [li] our scope is limited. [x1] If the possible effect is material, but not pervasive, [x1b] our opinion is qualified. [x2] If it's also pervasive, so it could reach all through the statements, [x2b] we disclaim an opinion, [x3] or withdraw from the audit. [pc] A public company's auditor gives [pc0] two opinions, [pc1] and the second one is on [pc1b] its internal control. [pc2] When the scope is limited, that one is [pc2b] never qualified. [pc3] The auditor [pc3b] disclaims it, or withdraws.

## Whose opinion is it? (ours)

```screen
# Do we __@ti1 name the service auditor__?
[left 54]
doc Independent Auditor's Report ;; Grizzly Cinemas, Year 2
- @q1 Opinion | __@q1+0.4 Unmodified__
- @q2 Signed by | __@q2+0.3* Our firm__
- @q3 The service auditor | __@q3+0.2=yellow* Not a word__
[right]
text @q4 It would sound like // __@q4+0.6=yellow* sharing the opinion__
--- @ex
# There are __@ex0 two exceptions__
buckets h=210
- @q5 ![law-books] The law
  - @q5b A law or a regulation // __@q5b+0.4 requires it__
- @q7 ![torn-report] A modified opinion
  - @q7b It helps to __@q7b+0.2 explain why__
  - @q8 We say that we are // __@q8b still responsible__
text @q6 Either way, the opinion is __@q6b* all ours__
```

Let's say that it all works out, [q1] and Grizzly gets a clean opinion. [q2] Our firm signs it. Do we [ti1] name the service auditor? [q3] No, not a word. [q4] It would sound like we're sharing the opinion with them. [ex] There are [ex0] two exceptions. [q5] One is the law: [q5b] some law or regulation requires it. [q7] The other is when our opinion is modified, [q7b] and naming them helps to explain why. [q8] Then we also say that we're [q8b] still responsible for the opinion. [q6] We decided how much that report was worth, so the opinion is [q6b] all ours.

## Recap (recap)

```screen
# When you get __@ti1 a SOC report__
recap
- @z1 :files: Which report? | __@z1b* SOC 1__, for financial statements
- @z2 :film: Which type? | __@z2b* Type 2__, to rely on controls
- @z3 :calendar-x: Does it stop early? | A letter, and __@z3b* our own tests__
- @z4 :search: Any deviations? | __@z4b* Read past__ a clean opinion
- @z5 :user-check: The client's part | __@z5b* Test it__ at the client
- @z6 :signature: Our own report | A clean one doesn't name __@z6b* the service auditor__
```

Let's put it together. When you get [ti1] a SOC report, [z1] make sure that it's [z1b] a SOC 1. [z2] To rely on controls, you need [z2b] a type 2. [z3] If it stops before your client's year-end, get the letter, and do [z3b] some tests of your own. [z4] If there were any deviations, [z4b] read past the clean opinion. [z5] Your client has a part to do, too, so [z5b] test it. [z6] And in a clean report, you don't name [z6b] the service auditor.

## Send-off (outro)

[links] So you can rely on somebody else's controls, as long as you know where their report stops. [next] Next time, we'll start with an empty table, and fill it with what could go wrong and what stops it.
