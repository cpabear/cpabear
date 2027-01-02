---
number: 3.2
title: The deployment // with no ticket
subtitle: How an auditor finds a change that nobody asked for
bear: knitting
spoken: shine
links: Change Management: the chapter, its practice questions, and a simulation
---

## A perfect folder (hook)

```screen
# How do changes __@get get into the system__?
[left 38]
image it-auditor-at-rack 1:1 w=480
[right]
big You are the auditor // at Panda Industries
text @sys The general ledger system
--- @fol
# The folder from the IT manager __@perf looks perfect__
[left 38]
image three-folders 1:1 w=480
[right]
big October
list ticks
- @a __@a2 5 changes__, and 5 tickets
- @b All five were __@b2 tested__
- @c All five were __@c2 approved__
--- @img
# __@two=yellow Two more changes__ went in, in October
[left 38]
image side-door-supplier 1:1 w=480
[right]
big @two They are not in the folder
```

You're the auditor at Panda Industries, and you want to know how changes [get] get into [sys] the general ledger system. The IT manager hands you [fol] a folder. [a] It has [a2] five tickets in it, for the five changes in October. [b] Every one of them was [b2] tested. [c] Every one of them was [c2] approved. You could read this folder all afternoon, and [perf] it would look perfect. [img] But two more changes went into that system in October, and [two] they aren't in the folder. [title] In this video, we'll find those two. It takes one simple idea, and it's mostly about where you start.

## What a good change looks like (rules)

```screen
# What a __@good good change__ looks like
svg h=430
<trail y="290" stops="g1 130, g2 460, g3 790, g4 1120, g5 1450" />
<g data-at="g1" data-fx="fade"><picture name="ticket" x="130" y="240" width="220" height="200" /><text x="130" y="356" text-anchor="middle" font-weight="500" hl="g1b">A ticket</text><text x="130" y="404" class="ax" text-anchor="middle">Somebody asks</text></g>
<g data-at="g2" data-fx="fade"><picture name="approval-seal" x="460" y="240" width="220" height="200" /><text x="460" y="356" text-anchor="middle" font-weight="500" hl="g2b">Approval</text><text x="460" y="404" class="ax" text-anchor="middle">Somebody says yes</text></g>
<g data-at="g3" data-fx="fade"><picture name="robot-test" x="790" y="240" width="220" height="200" /><text x="790" y="356" text-anchor="middle" font-weight="500" hl="g3b">A test</text><text x="790" y="404" class="ax" text-anchor="middle">In a copy</text></g>
<g data-at="g4" data-fx="fade"><picture name="servers" x="1120" y="240" width="220" height="200" /><text x="1120" y="356" text-anchor="middle" font-weight="500" hl="g4b">Production</text><text x="1120" y="404" class="ax" text-anchor="middle">By a second person</text></g>
<g data-at="g5" data-fx="fade"><picture name="master-copy" x="1450" y="240" width="220" height="200" /><text x="1450" y="356" text-anchor="middle" font-weight="500" hl="g5b">A way back</text><text x="1450" y="404" class="ax" text-anchor="middle">If it goes wrong</text></g>
--- @cm
# All of that is called __@cm2* change management__
[left 38]
image dominoes 1:1 w=480
[right]
big @why Why an auditor cares
text @why2 The numbers in the financial statements // __@why3 come out of these programs__
text @bad One bad change, and // __@bad2=yellow every number after it__ can be wrong
```

First, what does a [good] good change look like? [g1] Somebody asks for it in [g1b] a ticket, which is just a record of the request. [g2] The right person [g2b] says yes. [g3] Somebody [g3b] tests it, in a copy of the system. [g4] Then a second person puts it into [g4b] production, which is the system that the company really runs on. And it shouldn't be the programmer who wrote it. [g5] And there's [g5b] a way back, in case it goes wrong. All of that together is called [cm] [cm2] change management. [why] Why does an auditor care? Because [why2] the numbers in the financial statements [why3] come out of these programs. [bad] One bad change, and [bad2] every number after it can be wrong.

## Two lists of the same month (records)

```screen
# What if somebody __@side=yellow went around the side__?
[left 38]
image back-door-to-garden 1:1 w=480
[right]
big Every change should have a ticket
text @skp This one __@skp+0.4=yellow skipped all that__
--- @to
# You need __@rec two records__ of the same month
cards h=250
- @tk ![ticket] __@tk2 The tickets__ ;; What people asked for
- @lg ![server-room-cooling] __@lg2* The deployment log__ ;; What really changed // in production
text @dep To __@dep2* deploy__ something is to put it into production
--- @who1
# Who writes each one?
buckets h=190
- @who1 ![typing] __@who1+0.3 A person__ opens a ticket
  - @who2 If nobody bothers, __@who2b=yellow it's not there__
  - @who3 And the folder looks fine
- @sys1 ![servers] __@sys1+0.3 The system__ writes the log
  - @sys2 Every time, __@sys2b by itself__
  - @sys3 Whether or not anybody asked
```

So every change should have a ticket. But say that somebody [skp] skipped all that, and [side] went around the side. [to] To find out, you need [rec] two records of the same month. [tk] The first one is [tk2] the tickets, and that's what people asked for. [lg] The second is [lg2] the deployment log. [dep] To [dep2] deploy something is to put it into production, so that's the list of what really changed there. [who1] A person has to open a ticket. [who2] So if somebody doesn't bother, [who2b] it's just not there, [who3] and nothing in the folder looks strange. [sys1] The system writes the log. [sys2] And it writes it [sys2b] every time, [sys3] whether or not anybody asked first.

## Start with the tickets (forward)

```screen
# Start from the tickets, and it all __@f5+0.6 looks fine__
[left 62]
table Ticket | <Approved | <In the log?
- @t1 Cost center report | <Yes | <@f1 __@f1+0.1 Yes__
- @t2 Sales tax rates | <Yes | <@f2 __@f2+0.1 Yes__
- @t3 Bank file format | <Yes | <@f3 __@f3+0.1 Yes__
- @t4 Faster posting | <Yes | <@f4 __@f4+0.1 Yes__
- @t5 Asset screen fix | <Yes | <@f5 __@f5+0.1 Yes__
[right]
image ticket 1:1 w=380
--- @shows
# So what have you __@shows+0.8 learned__?
[left 38]
image plan 1:1 w=480
[right]
list ticks
- @shows2 These five changes __@shows3 were approved__
- @live They __@live+0.5 went live__
--- @miss
# What about the one __@one=yellow with no ticket__?
[left 38]
image search 1:1 w=480
[right]
big @how How would it get // __@how2 into your sample__?
text @miss2 You pick from the folder, // and __@miss3=yellow it isn't in the folder__
text @ten Ten years of tickets, and you'd never see it
```

So let's do what most people would do first. Take the folder, and go through it. [t1] The cost center report was approved. Is it in the log? [f1] It is. [t2] [f2] The sales tax rates, yes. [t3] [f3] The bank file, yes. [t4] [f4] [t5] [f5] And the last two are there, too. That's five out of five. [shows] So what have you learned? [shows2] That these five changes [shows3] were approved, [live] and that they went live. That's worth knowing. [miss] But think about the change that you're looking for, the one [one] with no ticket. [how] How would it ever get [how2] into your sample? [pause 1.5] It can't. [miss2] You're picking from the folder, and [miss3] it isn't in the folder. [ten] You could test every ticket for ten years, and never see it.

## Start with the log (back)

```screen
# Start __@lst from the log__, and look for a ticket
svg h=560
<g data-at="l1" data-fx="fade"><text x="112" y="36" text-anchor="middle" font-weight="500">Oct 3</text><text x="112" y="84" class="sm" text-anchor="middle">Cost center</text><picture name="code-screen" x="112" y="230" width="130" height="120" /></g>
<g data-at="l1+0.7" data-fx="fade"><path d="M112 244V320" fill="none" stroke="var(--road)" stroke-width="4" /><picture name="ticket" x="112" y="450" width="130" height="120" /></g>
<g data-at="l2" data-fx="fade"><text x="338" y="36" text-anchor="middle" font-weight="500">Oct 7</text><text x="338" y="84" class="sm" text-anchor="middle">Sales tax</text><picture name="code-screen" x="338" y="230" width="130" height="120" /></g>
<g data-at="l2+0.7" data-fx="fade"><path d="M338 244V320" fill="none" stroke="var(--road)" stroke-width="4" /><picture name="ticket" x="338" y="450" width="130" height="120" /></g>
<g data-at="l3" data-fx="fade"><text x="564" y="36" text-anchor="middle" font-weight="500">Oct 12</text><text x="564" y="84" class="sm" text-anchor="middle">Interest</text><picture name="code-screen" x="564" y="230" width="130" height="120" /></g>
<g data-at="nol3" data-fx="fade"><path d="M564 244V320" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="10 10" /><text x="564" y="398" class="sm" text-anchor="middle" font-weight="500" hl="nol3+0.2">No ticket</text></g>
<g data-at="l4" data-fx="fade"><text x="790" y="36" text-anchor="middle" font-weight="500">Oct 14</text><text x="790" y="84" class="sm" text-anchor="middle">Bank file</text><picture name="code-screen" x="790" y="230" width="130" height="120" /></g>
<g data-at="l4+0.7" data-fx="fade"><path d="M790 244V320" fill="none" stroke="var(--road)" stroke-width="4" /><picture name="ticket" x="790" y="450" width="130" height="120" /></g>
<g data-at="l5" data-fx="fade"><text x="1016" y="36" text-anchor="middle" font-weight="500">Oct 20</text><text x="1016" y="84" class="sm" text-anchor="middle">Posting</text><picture name="code-screen" x="1016" y="230" width="130" height="120" /></g>
<g data-at="l5+0.7" data-fx="fade"><path d="M1016 244V320" fill="none" stroke="var(--road)" stroke-width="4" /><picture name="ticket" x="1016" y="450" width="130" height="120" /></g>
<g data-at="l6" data-fx="fade"><text x="1242" y="36" text-anchor="middle" font-weight="500">Oct 24</text><text x="1242" y="84" class="sm" text-anchor="middle">Asset screen</text><picture name="code-screen" x="1242" y="230" width="130" height="120" /></g>
<g data-at="l6+0.7" data-fx="fade"><path d="M1242 244V320" fill="none" stroke="var(--road)" stroke-width="4" /><picture name="ticket" x="1242" y="450" width="130" height="120" /></g>
<g data-at="l7" data-fx="fade"><text x="1468" y="36" text-anchor="middle" font-weight="500">Oct 31</text><text x="1468" y="84" class="sm" text-anchor="middle">Month-end</text><picture name="code-screen" x="1468" y="230" width="130" height="120" /></g>
<g data-at="nol7" data-fx="fade"><path d="M1468 244V320" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="10 10" /><text x="1468" y="398" class="sm" text-anchor="middle" font-weight="500" hl="nol7+0.2">No ticket</text></g>
<g data-at="cnt" data-fx="fade"><text x="0" y="536"><tspan font-weight="500">7 changes</tspan> in production, and a ticket for <tspan font-weight="500">only 5</tspan></text></g>
--- @same
# __@dec Where you start__ decides what you can find
svg h=520
<arrow x="0" y="20" width="1560" class="gray" data-at="same+0.4" size="48" text="From a ticket to the log" />
<text x="0" y="180" data-at="same+0.6" data-fx="fade">Did it go live?</text>
<arrow x="0" y="290" width="1560" way="back" class="green" data-at="dec+0.2" size="48" text="From the log to a ticket" />
<text x="0" y="450" data-at="dec+0.4" data-fx="fade">Was it approved?</text>
```

So turn it around. Get [lst] the log out of the system, and for every change that really happened, go and look for its ticket. [l1] October 3, a cost center report. There's a ticket for that. [l2] October 7, the sales tax rates. Yes. [l3] October 12, something about the interest accrual. And [nol3] there isn't a ticket. [pause 1] Keep going. [l4] The bank file, yes. [l5] Faster posting, yes. [l6] The asset screen, yes. [l7] And October 31, the month-end job. [nol7] Nothing. So there they are. Seven changes went into production, [cnt] and only five of them have a ticket. [same] It's the same idea as vouching and tracing. The place [dec] where you start decides what you can find.

## The one from October 12 (dev)

```screen
# October 12: __@wh who did it__, and who said yes?
[left 38]
image typing 1:1 w=480
[right]
doc Your notes ;; The change on October 12
- @acct Who | __@acct2 A developer__, 9:40 p.m.
- @tkt Ticket | __@tkt2=yellow None__
- @tst Test results | __@tst2=yellow None__
- @yes Approval | __@yes2=yellow None__
--- @vc
# Version control keeps __@vc2* every version__ of a program
[left 50]
code How long is a year?
- @old (hl@old+0.3) before:  days = 365
- @new (hl@new+0.3) after:   days = 360
[right]
table Each day | Before | After
- @int $2 million at 6% | $328.77 | $333.33
text @four More than ((@four+0.3 $4)) extra, every day
--- @wrong
# Is it wrong? __@mb Maybe not__
[left 38]
image moon 1:1 w=440
[right]
text @some Some loans really do count that way
big @seg But nobody at Panda Industries // __@seg+1=yellow approved it__
text @seg2 A developer could put code // __@seg3=yellow straight into production__
text @sep That's a second problem, // and it's still there next month
```

Now we have to find out what they are. Start with October 12. [acct] The log says that [wh] [acct2] a developer did it, from their own account, at 9:40 at night. [tkt] There's [tkt2] no ticket, [tst] so there's no record of [tst2] a test, [yes] or of [yes2] anybody saying yes. But what did they do? [vc] For that, there's version control. It keeps [vc2] every version of the program, so you can put the old one next to the new one. [old] A year used to have 365 days in it. [new] Now it has 360. [int] So on a $2 million loan at 6%, [four] that's more than $4 of extra interest, every day. [wrong] Is it wrong? [pause 1] [mb] Maybe not. [some] Some loans really do count that way. But [seg] nobody at Panda ever approved it for these. One person decided, late one night. And look at what else this tells you. [seg2] A developer could put code [seg3] straight into production. [sep] That's a separate problem, and it'll still be there next month.

## The one from October 31 (emer)

```screen
# October 31: was it __@p1b a real emergency__?
[left 38]
image night-repair-crew 1:1 w=480
[right]
big @p1 8 at night: the month-end job __@cr crashed__
text @p1b Yes. Nobody waits for a meeting
text @fast The policy has __@fast2 a faster way in__
--- @p2
# The emergency way in, step by step
table What the policy asks for | <What happened
- @p2 Somebody says yes, __@p2b even by phone__ | <__@p2c Yes__, the on-call manager
- @p3 __@p3b* A temporary account__ that logs everything | <__@p3c Yes__
- @p4 Written up, tested, and approved // __@p4a by the next business day__ | <@p4b __@p4b+0.3=yellow No__, they forgot
--- @exc
# It is __@exc+0.4=yellow still an exception__
[left 38]
image filing-pile 1:1 w=480
[right]
big @lt Do the paperwork __@lt2 late__: fine
big @sk __@sk2=yellow Skip__ the paperwork: never
```

The other one's different. [p1] On October 31, at 8 at night, the month-end job [cr] crashed. [p1b] That's a real emergency, and nobody expects you to wait for a meeting. So [fast] Panda's policy has [fast2] a faster way in. [p2] The on-call manager can [p2c] say yes [p2b] on the phone. [p3] Somebody gets [p3b] a temporary account, and the system [p3c] records everything that they do with it. That's fine so far. [p4] But [p4a] by the next business day, the change has to be written up, tested, and properly approved. [p4b] And here, everybody went home, and forgot. So this one isn't somebody sneaking around. [exc] It's still an exception. [lt] The policy lets you do the paperwork [lt2] late. [sk] It doesn't let you [sk2] skip it.

## The five that matched (dates)

```screen
# Now __@look look at the dates__
[left 62]
table Ticket | <Approved | <Went live
- @d1 Cost center report | <Oct 2 | <__@d1+1 Oct 3__
- @d2 Sales tax rates | <Oct 6 | <__@d2+0.2 Oct 7__
- @d3 Bank file format | <Oct 16 | <Oct 14
- Faster posting | <Oct 19 | <Oct 20
- Asset screen fix | <Oct 23 | <Oct 24
[right]
image calendar 1:1 w=380
--- @late
# The bank file went live __@late2=yellow before anybody said yes__
timeline 12..18 pad=170
- @lv 14 Oct 14 ;; Live
- @ap 16 Oct 16 ;; Approved
- @late2 span green 14..16 Two days, and no approval
big @late3 By then, there was __@late4=yellow nothing left to decide__
--- @d4
# So that is __@total+0.2* three exceptions__, out of seven changes
table The exception | <How you could find it
- @ei The bank file | <@ei __@ei+0.3 From either side__
- @nt Interest, with no ticket | <@nt __@nt+0.5* Only from the log__
- @nt+0.3 Month-end, with no ticket | <@nt+0.3 __@nt+0.8* Only from the log__
```

Don't throw out the other five yet. They have tickets, but [look] look at the dates. [d1] Approved on the 2nd, live on the 3rd. [d2] Fine. [d3] Now the bank file. Can you see it? [pause 1.5] [late] [lv] It went live on the 14th, and [ap] it was approved on the 16th. [late2] So for two days, Panda sent files to the bank in a format that nobody had said yes to. [late3] By the time it was approved, there was [late4] nothing left to decide. [d4] The other two are fine. [ei] You could've caught that one from either side. [nt] The two with no ticket, you can only see from the log. [total] So that's three exceptions, out of seven changes.

## A whole year (year)

```screen
# Does October look like __@yr the rest of the year__?
svg h=440
<many name="file-code" count="120" across="30" x="0" y="0" size="38" step="52" green="30" data-at="em" />
<g data-at="yr" data-fx="fade"><text x="0" y="300" font-weight="500" style="font-size:48px" ring="yr+0.4">120 changes</text><text x="0" y="356">In the whole year</text></g>
<g data-at="em" data-fx="fade"><text x="560" y="300" font-weight="500" style="font-size:48px" ring="em+0.4">30 emergencies</text></g>
<g data-at="qt" data-fx="fade"><text x="560" y="356" hl="qt+0.2">One in four</text></g>
--- @easy
# "Emergency" has turned into __@easy2=yellow the easy way in__
svg h=440
<many picture="ticket" count="30" across="15" x="0" y="0" size="92" step="104" closed="8" data-at="never" />
<g data-at="never" data-fx="fade"><text x="0" y="306" font-weight="500" style="font-size:48px" ring="never+0.4">8 of the 30</text></g>
<g data-at="nv2" data-fx="fade"><text x="0" y="362">Nobody ever went back and approved them</text></g>
--- @pol
# The policy is fine. __@pol2=yellow People don't follow it__
[left 38]
image samples-through-the-year 1:1 w=500
[right]
big @smp Take your sample
list ticks
- @sm1 From __@sm1+0.2* the whole year__
- @sm2 From __@sm2+0.2* the log__
```

So does October look like [yr] the rest of the year? Panda made 120 changes. [em] And 30 of those were marked as emergencies. [qt] That's one in four. Would you believe that? If every fourth change is an emergency, it looks as if [easy] "emergency" has turned into [easy2] the easy way in. [never] And for 8 of those 30, [nv2] nobody ever went back and approved it. [pol] The policy is fine. [pol2] People just don't follow it. So [smp] take your sample [sm1] from the whole year, and [sm2] take it from the log.

## Which kind of failure is it? (kind)

```screen
# A bad rule, or a good rule __@br that nobody followed__?
[left 38]
image policy-and-practice-side-by-side 1:1 w=500
[right]
big @fol2 The emergencies, and the bank file
text @fol3 The rule was good, and nobody followed it
text @op __@op2* An operating failure__
--- @hole
# October 12 has __@hole2=yellow another problem__
[left 38]
image open-gate 1:1 w=500
[right]
big @let The system let a developer in
text @stp No control was there __@stp2=yellow to stop it__
text @des __@des2* A design deficiency__
text @fix Fix it by __@fix2 taking away the developers' access__
```

So what do you write down? For each problem, ask if the rule was bad, or if it was a good rule [br] that nobody followed. [fol2] Take the emergencies, and the bank file. [fol3] Panda had a good rule for both, and people didn't follow it. [op] That's [op2] an operating failure. [hole] Now go back to October 12. Somebody broke a rule there, too. But there's [hole2] another problem under it. [let] The system let a developer walk right in, and [stp] there was no control [stp2] to stop it. [des] That's a hole in [des2] the design. You can't fix it by telling people to be careful. [fix] You fix it by [fix2] taking away the developers' access to production.

## Before you trust the log (trust)

```screen
# All of this __@dep depends on the log__
[left 38]
image watched-count 1:1 w=480
[right]
big @ask Where did it come from?
list numbers
- @q1 Straight __@q1b out of the system__
- @q2 The __@q2b whole period__
- @q3 The people who make changes __@q3b cannot edit it__
--- @no
# What if it's a spreadsheet __@no+1.5=yellow from the IT administrator__?
[left 38]
image clerk-private-list 1:1 w=480
[right]
big @no2 __@no2b=yellow A person typed it__
text @no3 If they left something out, __@no4=yellow you'd never know__
text @bk You're back where you started, with a folder
--- @mon
# Panda Industries can __@mon2 do this itself__
[left 38]
image alarm-watch 1:1 w=480
[right]
big @tl __@tl2* A monitoring tool__
text @cmp Every night, it compares // the log with the tickets
text @msg No ticket? __@msg2 Somebody gets a message__ // the next morning
```

One more thing. All of this [dep] depends on the log. So before you use it, [ask] ask where it came from. [q1] You want it [q1b] straight out of the system, and it's best if you watch somebody run it. [q2] It should cover [q2b] the whole period. [q3] And the people who make the changes [q3b] shouldn't be able to edit it. [no] So what if the IT administrator hands you a nice spreadsheet instead? [no2] [no2b] A person typed that. [no3] If they left something out, [no4] you'd never know, and [bk] you're right back where you started, with a folder. [pause 0.8] [mon] And Panda doesn't have to wait for an auditor. It can [mon2] do this itself. [tl] [tl2] A monitoring tool [cmp] compares the log with the tickets every night. [msg] When something changed and there's no ticket, [msg2] somebody hears about it the next morning.

## Where you start (recap)

```screen
# Start where the problem __@r2+2.5 would show up__
recap
- @r1 :ticket: From the tickets | Were the __@r1+1* approved changes__ made?
- @r2 :server: From the log | Was __@r2+1* every change__ approved?
- @r3 :calendar: A match | Approved __@r3+1* before__ it went live?
- @r4 :siren: An emergency | Approved __@r4+2* soon after__?
```

So let's put it together. [r1] If you start with the tickets, you find out what happened to the changes that people asked for. [r2] If you start with the log, you find out if anybody asked for the changes that happened. [r3] When you do get a match, compare the dates. [r4] And an emergency can go first and get its approval later, but it still has to get it.

## Where to go next (outro)

[links] So when you're looking for something that's missing from a list, don't start with the list. [next] In the next video, it isn't one change, it's the whole system. We'll look at four ways to switch to a new one, and at how you know that all of the data came along.
