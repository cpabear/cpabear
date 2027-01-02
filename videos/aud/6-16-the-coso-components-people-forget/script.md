---
number: 6.16
title: The COSO components // people forget
subtitle: Risk assessment, information, and monitoring
bear: balloons
voice: Boyd
spoken: shine
links: COSO Framework: the chapter, practice questions, and simulations
---

## Three parts that are easy to forget (hook)

```screen
# COSO splits internal control into __@h0 five parts__
buckets h=200
- @a ![stamp] Most people remember
  - @a1 __@a1+0.3 The control environment__
  - @a2 __@a2+0.3 Control activities__
- @b ![magnifier] Most people forget
  - @b1 __@b1* Risk assessment__
  - @b2 __@b2* Information and communication__
  - @b3 __@b3* Monitoring__
--- @w
# A company needs __@w0 all five__
[left 38]
image half-kitchen 1:1 w=480
[right]
list
- (v@w1) @w1 It has __@w1+0.4 good approvals__, // and good locks
- (x@w2) @w2 But nobody asks // __@w2+0.5=yellow* if they still work__
text @w3 For COSO, its controls __@w3+0.7=yellow* aren't effective__
```

COSO's framework splits internal control into [h0] five parts. [a] Most people remember two of them. [a1] The control environment, which is how much the leaders care. [a2] And control activities, such as approvals and locks. [b] This video is about the other three. [b1] Risk assessment: what could go wrong? [b2] Information and communication: who needs to know? [b3] And monitoring: is it all still working? [w] A company needs [w0] all five. [w1] It can have good approvals, and good locks. [w2] But if nobody ever asks whether they still work, [w3] COSO says that its controls aren't effective. [title] In this video, we'll meet [launch] a company that changed how it sends its bills, and we'll see the mistake that got through. Then we'll take [risk answers info monitor] the three parts, one at a time. We'll learn to [tell] tell them apart, and see [eff] when a company can call its controls effective.

## New bills, and 18 mistakes (launch)

```screen
# 1,000 clinics pay __@ti1 by the month__
[left 38]
image hospital 1:1 w=500
[right]
big @p1 Polar Medical Corp.
list plain
- @p2 It makes __@p2+0.4 sensors__ for clinics
- @p3 Each clinic pays __@p3+0.6 $1,000 a month__
- @p4 That is __@p4+0.3* $12 million a year__
--- @ch
# Two things __@ch0 changed in January__
cards h=270
- @c1 ![system-setup] __@c1+0.5* A new system__ // sends the bills
- @c2 ![retiring-partner-farewell] The two people who // sent them __@c2+1.4* retired__
--- @wr
# The first month, __@wr0=yellow 18 bills were wrong__
[left 38]
image phonecall 1:1 w=480
[right]
list plain
- @m1 18 clinics had __@m1+0.6 already cancelled__
- @m2 The system __@m2+0.7=yellow* billed them anyway__
eq @m3 18 clinics × $1,000 | @m3+1.0 = ((@m3+1.2 $18,000))
text @m4 Polar Medical Corp. found out // when __@m4+1.0=yellow* a clinic called__
--- @th
# Three parts of COSO __@th0=yellow were missing__
table What nobody did | Which part
- @t1 Ask what the change would break | @t1b __@t1b* Risk assessment__
- @t2 Tell billing who had cancelled | @t2b __@t2b* Information and communication__
- @t3 Check the new bills | @t3b __@t3b* Monitoring__
```

Our company is [p1] Polar Medical Corp. [p2] It makes sensors for clinics, and 1,000 of them pay [ti1] by the month. [p3] Each one pays $1,000 a month. [p4] That's $12 million a year. [ch] This year, two things [ch0] changed in January. [c1] A new system started to send the bills. [c2] And the two people who used to send them by hand retired. [wr] In the first month, [wr0] 18 of the bills were wrong. [m1] Those clinics had already cancelled, [m2] and the system billed them anyway. [m3] At $1,000 each, that's $18,000 of revenue that never happened. [m4] And how did Polar find out? A clinic called to complain. [th] So three parts of COSO [th0] were missing. [t1] Nobody asked what the change would break. [t1b] That's risk assessment. [t2] Customer service knew who had cancelled, and never told billing. [t2b] That's information and communication. [t3] And nobody checked the new bills. [t3b] That's monitoring.

## Risk assessment (risk)

```screen
# First, be clear about __@ti1 the goal__
table A goal at Polar Medical Corp. | Which kind?
- @g1 Nobody steals the sensors | @g1b __@g1b* Operations__
- @g2 The bills are right | @g2b __@g2b* Reporting__
- @g3 Patients' data stays private, as the law requires | @g3b __@g3b* Compliance__
--- @en
# What if the report __@en0 isn't about money__?
[left 38]
image windmills 1:1 w=470
[right]
big @e1 A yearly report on the energy that it uses
list
- (x@e2) @e2 Compliance? ;; __@e2+0.6 No law__ requires it
- (v@e3) @e3 __@e3+0.3* Reporting__ ;; It doesn't have to be __@e4 financial__
--- @lk
# Then ask __@lk0 how likely__, and __@lk1 how bad__
svg h=560
<path class="gr" d="M220 230H1560M885 0V460" />
<text x="0" y="124" font-weight="500">Very bad</text><text x="0" y="360" font-weight="500">Not bad</text>
<text x="550" y="520" text-anchor="middle" font-weight="500">Unlikely</text><text x="1220" y="520" text-anchor="middle" font-weight="500">Likely</text>
<g data-at="q1"><picture name="paper-clips" x="1030" y="430" width="170" height="160" /><text x="1140" y="340">Missing</text><text x="1140" y="390" hl="q1+0.6">petty cash</text></g>
<g data-at="q2"><picture name="burned" x="360" y="200" width="180" height="180" /><text x="475" y="104">A fire at</text><text x="475" y="154" hl="q2+0.6">the factory</text></g>
<g data-at="q3"><picture name="invoice" x="1030" y="200" width="190" height="180" /><text x="1140" y="104">Wrong bills from</text><text x="1140" y="154" hl="q3+0.9=yellow*">a new system</text></g>
--- @fr
# Fraud has __@fr0 a principle of its own__
[left 38]
image bonus-not-yet-paid 1:1 w=490
[right]
note @f1 Who has a reason? ;; A salesperson gets a bonus // for __@f1+1.8 each new clinic__
note @f2 Who has a way? ;; The same person can enter // __@f2+1.3=yellow* a clinic that never signed__
--- @ty
# What kinds of fraud __@ty0 do you ask about__?
cards h=230
- @y1 ![report] __@y1+0.3 False statements__ ;; Sales that never happened
- @y2 ![laptop-thief] __@y2+0.3 Stealing__ ;; Money, or sensors
- @y3 ![gift] __@y3+0.3* Corruption__ ;; A bribe to win a clinic
--- @cg
# And so does __@cg0 change__
buckets h=200
- @k1 ![retired] Before
  - @k2 By hand, they __@k2+0.9 took each clinic // that cancelled__ off the list
- @k3 ![system-setup] After
  - @k4 __@k4+0.3=yellow* Nobody does__
text @k5 Looking ahead is __@k5+0.6* risk assessment__, and not monitoring
```

Start with risk assessment. First, be clear about [ti1] the goal, because you can't say what could go wrong until you know what right looks like. COSO has three kinds. [g1] Nobody steals the sensors. [g1b] That's operations. [g2] The bills are right. [g2b] That's reporting. [g3] And patients' data stays private, because the law says so. [g3b] That's compliance. [en] But what if a report [en0] isn't about money? [e1] Every year, Polar publishes how much energy it uses. [e2] Is that compliance? No, because no law requires it. [e3] It's reporting, and that [e4] doesn't have to be financial. [lk] Once you have a goal, ask [lk0] how likely each risk is, and [lk1] how bad it would be. [q1] A little missing petty cash is likely, and it isn't bad. [q2] A fire at the factory would be very bad, but it's unlikely. [q3] Wrong bills from a new system are both, so they need the most work. [fr] Fraud has [fr0] a principle of its own, so you have to ask about it every time. [f1] Who has a reason? A salesperson gets a bonus for each new clinic. [f2] And who has a way? The same person can enter a clinic that never signed. [ty] And there's more than one kind of fraud to [ty0] ask about. [y1] Somebody can lie in the statements, with sales that never happened. [y2] Somebody can steal the money, or the sensors. [y3] And there's corruption, such as a bribe to win a clinic. [cg] And so does [cg0] change. What did those two people do [k1] before they retired? [k2] Every month, they took each clinic that cancelled off the list. That was a control, and it was only in their heads. [k3] After the change, [k4] nobody does it. Somebody should have asked that in December. [k5] And when you look ahead like that, it's risk assessment, and not monitoring.

## Four answers to a risk (answers)

```screen
# What can you __@ti1 do about a risk__?
cards h=230
- @r1 ![paper-clips] __@r1+0.2* Accept it__ ;; A little // petty cash
- @r2 ![closed-store] __@r2+0.2* Avoid it__ ;; Leave a // risky market
- @r3 ![checklist] __@r3+0.2* Reduce it__ ;; Check the list // before billing
- @r4 ![insurance] __@r4+0.2* Share it__ ;; Buy // insurance
--- @fb
# What about __@fb0 a fidelity bond__?
[left 38]
image policy-office 1:1 w=450
[right]
text @b1 It's insurance that __@b1+0.9 pays you__ // if an employee steals
list
- (x@b2) @b2 Does it reduce the risk? ;; The theft is __@b2+1.2=yellow* just as likely__
- (v@b3) @b3 It __@b3+0.5* shares__ the risk ;; Somebody else pays for part of it
```

So what can you [ti1] do about a risk? There are four answers. [r1] Accept it, like the petty cash. [r2] Avoid it, by leaving a risky market. [r3] Reduce it, by checking the list of clinics before the bills go out. That's where control activities come in. [r4] Or share it, by buying insurance. [fb] Now, which one is [fb0] a fidelity bond? [b1] That's insurance that pays you if an employee steals. [b2] Does it reduce the risk? It feels that way. But the theft is just as likely as it was before. [b3] It shares the risk, because somebody else pays for part of the loss.

## Information and communication (info)

```screen
# Somebody has to __@ti1 get good information__
[left 54]
doc February's bills ;; Polar Medical Corp.
- @d1 Clinics that should get a bill | 982
- @d2 Bills that the system sent | 985
- @d3 Cancelled, and billed anyway | __@d3+0.3=yellow* 3__
[right]
list ticks
- @d4 It's __@d4 right__
- @d5 It's __@d5 on time__
- @d6 Somebody __@d6* needs it__
--- @in
# It has to move __@in0 inside the company__
cards h=230
- @i1 ![pass-file] Customer service // __@i1+0.5 tells billing__ // who cancelled
- @i2 ![staff-class] New people __@i2+0.5 learn // the rules__
- @i3 ![megaphone] __@i3+0.3* A hotline__, if you // can't tell your boss
--- @ou
# And __@ou0 in and out of it__
cards h=230
- @o1 ![phonecall] A clinic complains, // and it __@o1+1.5 gets to billing__
- @o2 ![review-talk] A regulator, or the auditor, // asks a question, and // __@o2+1.9 gets an answer__
```

The second part is information and communication. First, somebody has to [ti1] get good information. So now, a report comes out with each month's bills. [d1] In February, 982 clinics should get a bill. [d2] The system sent 985. [d3] So three clinics had cancelled, and it billed them anyway. That's good information. [d4] It's right, [d5] it's on time, [d6] and it's something that somebody needs. [in] Then it has to move [in0] inside the company. [i1] Customer service tells billing who cancelled. [i2] New people learn the rules. [i3] And there's a hotline, for when you can't tell your boss. [ou] It also moves [ou0] in and out of the company. [o1] When a clinic complains, that gets to billing. [o2] And when a regulator or the auditor asks a question, somebody answers it.

## Monitoring (monitor)

```screen
# There are __@ti1 two ways__ to check
buckets h=200
- @a1 ![dashboard-inspector] __@a1+0.2* Ongoing__
  - @a2 Every week, the controller // reads the list of __@a2+1.9 corrected bills__
  - @a3 Part of __@a3+0.4 the daily work__
- @b1 ![audit] __@b1+0.2* Separate__
  - @b2 Internal audit __@b2+0.7 tests 25 bills__
  - @b3 From __@b3+0.3 outside the process__
--- @of
# How often? It depends on __@of0 risk and change__
table | Payroll | The new bills
- @c1 What changed this year? | Nothing | @c1b __@c1b The system, and the people__
- @c2 Any problems? | None | @c2b __@c2b=yellow 18 wrong bills__
- @c3 Tested by internal audit | @c3 __@c3+0.6* Every three years__ | @c3b __@c3b* Twice this year__
text @c4 Good ongoing checks mean __@c4+0.9 fewer separate ones__
--- @fx
# Finding a problem __@fx0=yellow isn't the end__
svg h=400
<trail y="250" stops="x1 210, x2 620, x3 1030, x4 1440" />
<g data-at="x1"><picture name="magnifier" x="210" y="195" width="180" height="180" /><text x="210" y="340" text-anchor="middle">Find it</text></g>
<g data-at="x2"><picture name="megaphone" x="620" y="195" width="170" height="180" /><text x="620" y="340" text-anchor="middle" hl="x2+0.4">Report it, on time</text></g>
<g data-at="x3"><picture name="warranty-fix" x="1030" y="195" width="180" height="180" /><text x="1030" y="340" text-anchor="middle">Fix it</text></g>
<g data-at="x4"><picture name="checklist" x="1440" y="195" width="160" height="180" /><text x="1440" y="340" text-anchor="middle" hl="x4+0.5*">See that it's fixed</text></g>
--- @br
# At Barings, __@br0=yellow nobody fixed it__
[left 38]
image bank 1:1 w=470
[right]
big @y1 August 1994
text @y2 Its own auditors said that one manager // shouldn't __@y2+2.2 trade, and keep the records__
text @y3 "These recommendations // were __@y3+0.8=line* never implemented__."
small Board of Banking Supervision, report on Barings, July 1995
--- @en5
# Six months later, __@y4 the bank was gone__
stack max=830 What it had lost at the end of 1994
- @y7 gray 208 £208 million
stack max=830 And by the end of February 1995
- @y5 dark 830 ((@y5+2.0=black* About £830 million))
text @y6 Finding the problem __@y6+0.5=yellow* wasn't enough__
small Board of Banking Supervision, report on Barings, July 1995
```

The third part is monitoring, and there are [ti1] two ways to do it. [a1] Ongoing checks are part of the daily work. [a2] Every week, Polar's controller reads the list of bills that had to be corrected. [a3] It's quick, and it happens all the time. [b1] Separate checks come now and then. [b2] Internal audit takes 25 bills and tests them, [b3] and it looks from outside the process. [of] So how often do you need a separate one? That depends on [of0] risk and change. [c1] Nothing changed in payroll this year. For the new bills, [c1b] the system changed, and so did the people. [c2] Payroll had no problems. The bills [c2b] had 18. [c3] So payroll gets tested every three years, [c3b] and the new bills get tested twice this year. [c4] And the better your ongoing checks are, the fewer separate ones you need. [fx] But finding a problem [fx0] isn't the end. [x1] You find it. [x2] You report it, on time, to the people who can fix it, and the serious ones go to the board. [x3] They fix it. [x4] And then somebody sees that it's really fixed. [br] Barings was an old British bank, and there, [br0] nobody fixed it. [y1] In August 1994, [y2] its own auditors said that one manager in Singapore shouldn't both run the trading and run the office that kept its records. [y3] The official report says, "These recommendations were never implemented." [en5] Six months later, [y4] the bank was gone. [y7] At the end of 1994, it had lost {£208 million|208 million pounds}. [y5] By the end of February 1995, it was about {£830 million|830 million pounds}. [y6] So finding the problem wasn't enough. Somebody had to see that it was fixed.

## Which part is it? (tell)

```screen
# Ask what somebody __@ti1 does with the list__
table What happens with February's list of bills | Which part
- @s1 Before the launch, somebody asks __@s1+1.5 what could be on it__ | @s1b __@s1b* Risk assessment__
- @s2 The system __@s2+0.4 sends it__ to billing | @s2b __@s2b* Information__
- @s3 Billing __@s3+0.4 cancels__ the three wrong bills | @s3b __@s3b* Control activity__
- @s4 Internal audit checks __@s4+0.7 that billing did that__ | @s4b __@s4b* Monitoring__
--- @pw
# Where does __@pw0 a password__ go?
[left 38]
image keys 1:1 w=470
[right]
big @z1 Only two people can change the list of clinics
list
- (x@z2) @z2 Information and communication ;; It __@z2+1.0=yellow* doesn't tell anybody anything__
- (v@z3) @z3 Control activities ;; It's __@z3+0.8* a general IT control__
```

These parts are easy to mix up, so ask what somebody [ti1] does with the list. Here's February's list of bills again. [s1] Before the launch, somebody asks what could go wrong with it. [s1b] That's risk assessment. [s2] The system sends it to billing. [s2b] That's information. [s3] Billing cancels the three wrong bills. That fixes a mistake, [s3b] so it's a control activity. [s4] And internal audit checks that billing really did that. [s4b] It's checking on a control, so it's monitoring. [pw] And where does [pw0] a password go? [z1] Say that only two people can log in and change the list of clinics. [z2] It's about a computer, so it sounds like information. But it doesn't tell anybody anything. [z3] It's a general {IT|I T} control, and those are control activities.

## When are controls effective? (eff)

```screen
# What does COSO __@ti1 really require__?
table | Do you need it?
- @n1 The five parts | __@n1+0.6* Yes, all five__
- @n2 The 17 principles | __@n2+1.0* Yes__, each one that applies
- @n3 The points of focus | @n3b __@n3b=yellow* No__, they're guidance
--- @mj
# One __@mj0=yellow major deficiency__ is enough
[left 38]
image half-kitchen 1:1 w=480
[right]
big @j1 Nobody at Polar Medical Corp. monitors
list
- (x@j2) @j2 Its approvals __@j2+0.5=yellow can't make up for it__
- (x@j3) @j3 Management can't say that its // internal control __@j3+1.5=yellow* is effective__
--- @au
# The auditor __@au0=yellow isn't one of its controls__
[left 54]
doc What we found ;; Polar Medical Corp., Year 2
- @l1 A bill of $9,000 | __@l1+1.1=yellow Recorded twice__
- @l2 Are the statements right now? | __@l2+0.5 Yes, corrected__
- @l3 Did its controls work? | __@l3+0.7=yellow* No__
[right]
text @l4 So we ask __@l4+0.3* how it got through__, // and how bad that could be
```

So when can Polar say that its internal control is effective? Look at what COSO [ti1] really requires. [n1] You need all five parts. [n2] You need each of the 17 principles that applies to the company. [n3] Under each principle, COSO also lists some points of focus. [n3b] Those are guidance, and not a checklist, so you can skip one that doesn't fit. [mj] But one [mj0] major deficiency is enough to change the answer. [j1] Say that nobody at Polar does any monitoring. [j2] Good approvals can't make up for that. [j3] So management can't say that its internal control is effective. [au] And the outside auditor [au0] isn't one of its controls. [l1] Say that in our audit, we find a bill of $9,000 that was recorded twice. [l2] Polar corrects it, so now the statements are right. [l3] But did its controls work? No, because we found it, and they didn't. [l4] So we ask how it got through, and how bad that could be.

## Recap (recap)

```screen
# The three parts that __@ti1 people forget__
recap
- @v1 :triangle-alert: Risk assessment | It __@v1b* looks ahead__: goals, fraud, and change
- @v2 :umbrella: Four answers | Insurance __@v2b* shares__ a risk
- @v3 :megaphone: Information | It __@v3b* makes or moves__ information
- @v4 :search-check: Monitoring | It __@v4b* checks the controls__
- @v5 :wrench: A problem | Report it, and __@v5b* see that it's fixed__
- @v6 :shield-check: Effective | __@v6b* All five__, working together
```

So those are the three parts that [ti1] people forget. [v1] Risk assessment [v1b] looks ahead, at the goals, at fraud, and at change. [v2] There are four answers to a risk, and insurance [v2b] shares it. [v3] Information and communication [v3b] makes information, or moves it. [v4] Monitoring [v4b] checks the controls. [v5] When it finds a problem, report it, and [v5b] see that it's fixed. [v6] And to be effective, a company needs [v6b] all five parts, working together.

## Send-off (outro)

[links] So when a question describes something that a person does, ask why they're doing it, and you'll have the part. [next] In the next video, we use COSO the way that an auditor does. We start with the whole company, and work down to the few controls that are worth testing.
