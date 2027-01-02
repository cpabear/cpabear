---
number: 10.8
title: The night // the plan was tested
subtitle: What a bakery's plan said, and what really happened
bear: rocket
spoken: shine
links: Incident Response: the chapter, its practice questions, and a simulation
---

## Pull the plug? (hook)

```screen
# An __@ti0* incident response plan__
[left 40]
image plan 1:1 w=480
[right]
big @a0 What to do when somebody // __@a0b breaks into your systems__
list plain
- @a1 You write it __@a1b before__ it happens
--- @rc
# Change Healthcare, __@ti1 February 2024__
timeline 12..21 pad=250
- @h1 12 __@h1b February 12__ ;; Criminals get in, with no // multi-factor authentication
- @rc+0.3 21 __@rc2 February 21__ ;; Ransomware locks // the systems
- @h1 span gray 12..21 Nine days
logo @img unitedhealth-group
text @img The parent company's __@img2 own account__
--- @h2
# __@h2b2 February 21__: it __@ti2 cut the connection__
[left 40]
image unplugged 1:1 w=500
[right]
list plain
- @h2+0.3 Nobody knew yet __@h2b how they got in__
- @h3 The company cut off // __@h3b Change's data centers__
- @h4 So the attack __@h4b couldn't spread__
big @h5 Who __@h5b* gets to decide that__?
--- @bk
# Our own case: __@ti3 a bakery__
[left 40]
image bakery 1:1 w=480
[right]
list plain
- @bk2 Its plan settled __@bk3 nearly everything__
- @bk4 Somebody left __@bk5=yellow* one line blank__
```

When somebody [a0] [a0b] breaks into your systems, it's too late to start deciding what to do. [a1] So you write that down [a1b] before it happens, and it's called [ti0] an incident response plan. Here's why it matters. [rc] On the morning of [rc2] February 21, 2024, ransomware locked the systems of Change Healthcare, [ti1] which handles pharmacy claims all over the United States. [img] This is its parent company's [img2] own account, to a Senate committee that spring, with the investigation still going on. [h1] Criminals had got in [h1b] nine days before, through a remote access system with no multi-factor authentication. [h2] On [h2b2] the 21st, the company didn't know yet [h2b] how they'd got in. [h3] So it cut the connection to [h3b] Change's data centers, [ti2] right away, [h4] to keep the attack [h4b] from spreading. [h5] Who gets to [h5b] make a decision like that? You want to settle that long before the morning comes. [bk] So let's leave the real case there, and go to [ti3] a bakery that we made up. [bk2] Its plan settled [bk3] nearly everything, [bk4] and somebody left [bk5] one line blank. [title] In this video, we'll see [funnel level] what counts as an incident, and how bad it is. We'll read [plan] the plan, and go through [night] the night that it was needed. Then we'll see [findings tests phases] what an auditor writes about it.

## Most of it is nothing (funnel)

```screen
# Honey Loaf Bakery bakes for __@ti0 300 stores__
[left 40]
image shops 1:1 w=500
[right]
list plain
- @b1 Its computers __@b1b write down everything__
- @b2 Somebody __@b2b signs in__
- @b3 Somebody __@b3b mistypes a password__
- @b4 The firewall __@b4b turns a stranger away__
--- @e1
# Many events, and __@ti1 few incidents__
svg h=460
<path data-at="e1" data-fx="fade" d="M98 0H886L780 140H204Z" fill="var(--building)" fill-opacity="0.75" />
<g data-at="e1" data-fx="fade"><text x="492" y="86" text-anchor="middle" font-weight="500" hl="e1b">10,000 events</text><text x="930" y="86" class="ax">Anything that happens</text></g>
<path data-at="e2" data-fx="fade" d="M212 150H772L667 290H317Z" fill="var(--building)" fill-opacity="0.75" />
<g data-at="e2" data-fx="fade"><text x="492" y="236" text-anchor="middle" font-weight="500" hl="e2b">40 alerts</text><text x="930" y="236" class="ax">Somebody should look</text></g>
<path data-at="e3" data-fx="fade" d="M325 300H659L553 440H430Z" fill="var(--tint)" />
<g data-at="e3" data-fx="fade"><text x="492" y="386" text-anchor="middle" font-weight="500">1 incident</text><text x="930" y="386" class="ax" hl="e3b">Something's at risk</text></g>
--- @df
# What is __@ti2 the difference__?
[left 42]
image knock-or-break-in 1:1 w=520
[right]
list plain
- @d1 __@d1b* An event__ is anything that happens
- @d2 __@d2b* An incident__ puts data or systems at risk, // or breaks __@d2c your security policy__
- @d3 The firewall blocks a stranger: __@d3b an event__
- @d4 The stranger is inside: __@d4b an incident__
--- @br
# And some incidents are __@ti3 breaches__
[left 42]
image customer-cards 1:1 w=480
[right]
list plain
- @r1 The attack reached __@r1b* data about people__
- @r2 Then the law may say that you __@r2b have to tell them__
```

This is our bakery, Honey Loaf, and it makes bread for [ti0] 300 stores. [b1] Its computers [b1b] write down everything that happens. [e1] On an ordinary day, that's about [e1b] 10,000 things. [b2] Somebody [b2b] signs in. [b3] Somebody [b3b] mistypes a password. [b4] The firewall [b4b] turns a stranger away. Each one's called an event, and nearly all of them are fine. [e2] A system reads through them, and it picks out [e2b] 40 that somebody should look at. [e3] And once in a while, [ti1] one of those is [e3b] an incident. [df] What's [ti2] the difference? [d1] [d1b] An event is anything that happens. [d2] [d2b] An incident puts your information or your systems at risk, or it breaks [d2c] your security policy. [d3] So when the firewall blocks a stranger, [d3b] that's an event. [d4] When the stranger's inside, [d4b] that's an incident. [pause 0.8] And some incidents [br] are also [ti3] breaches. [r1] The attack reached [r1b] data about people, such as their names and bank accounts. [r2] Then the law may say that you [r2b] have to tell them.

## Ten past one (level)

```screen
# One night in March, __@ti0 the log says this__
[left 34]
image moon 1:1 w=430
[right]
list plain
- @t1 1:10 a.m. ;; __@t1b 200 wrong passwords__ for the controller
- @t2 1:12 a.m. ;; The right one, from __@t2b another country__
- @t3 1:15 a.m. ;; The payroll file __@t3b is copied__
text @t4 Put together, they are __@t4b* an incident__
--- @lv
# __@ti1 How bad is it__? There are four levels
table Level | What it looks like | What happens
- @l1 __@l1+0.2* Critical__ | @l1+0.3 Data is out, or a key system is down ;; __@l1c 1:15 a.m.__ | @l1b Everybody, now
- @l2 __@l2+0.2 High__ | @l2+0.3 An attacker likely has a key account ;; __@l2c 1:12 a.m.__ | @l2b The team, in an hour
- @l3 __@l3+0.2 Medium__ | @l3+0.3 Something odd, and not confirmed | @l3b A look, within hours
- @l4 __@l4+0.2 Low__ | @l4+0.3 Malware that got caught | @l4b Write it down
--- @cr
# So this one is __@ti2* critical__
[left 38]
image siren 1:1 w=460
[right]
list plain
- @c1 It has everybody's __@c1b bank account__ in it
- @c2 That is __@c2b confirmed__
- @c3 1:20 a.m.: the operator __@c3b* declares it__
- @c4 Now __@c4b the level__ decides how fast to move
--- @wh
# What __@ti3 goes into a level__?
list numbers
- @w1 __@w1+0.2 The harm__ ;; @w1b How bad __@w1c could it get__?
- @w2 __@w2+0.2 The reach__ ;; @w2b __@w2c How many__ systems, or people?
- @w3 __@w3+0.2 The data__ ;; @w3b How __@w3c private__ is it?
- @w4 __@w4+0.2 The law__ ;; @w4b Do you __@w4c have to tell__ somebody?
```

One night in March, [ti0] at 1:10 in the morning, [t1] there are [t1b] 200 wrong passwords on the controller's account. [t2] Then there's the right one, and it comes from [t2b] a country where Honey Loaf doesn't have anybody. [t3] Three minutes later, the payroll file [t3b] gets copied. Each of those is one line in a log. [t4] Put together, [t4b] they're an incident. [lv] [ti1] How bad is it? There are four levels: critical, high, medium, and low. Let's start at the bottom, and work up. [pause 1.5] [l4] Low is for malware that got caught. [l4b] You write it down. [l3] Medium is something odd that [l3b] nobody's confirmed yet. [l2] High is an attacker who's probably got [l2b] an important account. If it had stopped at [l2c] 1:12, it'd be this one. [l1] But at [l1c] 1:15, the log shows the payroll file [l1b] going out, [cr] and [c1] it has everybody's [c1b] bank account in it. [c2] That's [c2b] confirmed, so it's [ti2] critical. [c3] At 1:20, the night operator [c3b] declares it. [c4] And now it's not up to anybody how fast to move, because [c4b] the level decides that. [pause 0.8] So what [wh] [ti3] goes into a level? Ask four things. [w1] How much harm [w1b] [w1c] could it do? [w2] How far does it reach, [w2b] and [w2c] how many people are in it? [w3] How [w3b] [w3c] private is the data? [w4] And does the law say [w4b] that you [w4c] have to tell somebody?

## The phone list (plan)

```screen
# So the operator __@ti0 opens the plan__
[left 38]
image notes 1:1 w=460
[right]
big @q0 What does it say?
list plain
- @q1 What __@q1b counts as an incident__
- @q2 __@q2b How bad__ each kind is
- @q3 __@q3b How fast__ to move
- @q4 And __@q4b* who__ does what
--- @p0
# The plan says __@ti1 who does what__
doc Honey Loaf's incident response plan ;; Page 3
- @p1 __@p1+0.2* Incident commander__ | @p1b Decides, and __@p1c can pull the plug__
- @p2 __@p2+0.2* Lawyer__ | @p2b Says __@p2c who has to be told__, and by when
- @p3 __@p3+0.2* Communications__ | @p3b __@p3c Talks to the stores__
- @p4 __@p4+0.2* On-call analyst__ | @p4b __@p4c Cuts the attacker off__
--- @p6
# The attacker may be __@ti2=yellow reading your email__
[left 40]
image war-room-walkie-talkies 1:1 w=500
[right]
big @o1 __@o1b* Out-of-band communication__
list plain
- @o2 Company phones, and __@o2b an outside app__
--- @p7
# The analyst __@ti3=yellow doesn't answer__
[left 40]
image blank-box-on-form 1:1 w=460
[right]
big @s1 Who is __@s1b next on the list__?
list plain
- @s2 Nobody: __@s2b=yellow* that line is blank__
```

So the operator [ti0] opens the plan. [q0] A plan like this says what [q1] [q1b] counts as an incident, [q2] [q2b] how bad each kind is, [q3] and [q3b] how fast to move. [q4] And it says [q4b] who. [p0] [p1] There's [ti1] an incident commander, [p1b] who decides. That's the person who can [p1c] pull the plug. [p2] There's a lawyer, [p2b] who says [p2c] who has to be told, and by when. [p3] Somebody [p3b] [p3c] talks to the stores, so that nobody else does. [p4] And there's an analyst on call, [p4b] who [p4c] cuts the attacker off. [p6] It even says how to talk to each other, because if somebody's in your systems, [ti2] they may be reading your email. [o1] That's called [o1b] out-of-band communication. [o2] The team uses company phones, and [o2b] an app that's outside the company's own systems. It's a good plan. [p7] The operator calls the analyst, and it rings, [ti3] and it rings. [s1] So [s1b] who's next? [s2] There isn't anybody. [s2b] That line's blank.

## The hours (night)

```screen
# __@ti1 The plan's hours__, from the minute it is declared
svg h=280
<path d="M240 200H1580" stroke="var(--quiet)" stroke-width="4" fill="none" />
<g data-at="n0" data-fx="fade"><path d="M240 180V220" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="0" y="60" font-weight="500" hl="n0b">Declared</text><text x="0" y="110" class="ax">1:20 a.m.</text></g>
<g data-at="p1" data-fx="fade"><path d="M324 164V196" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="324" y="60" font-weight="500">Contained</text><text x="324" y="110" hl="p1b*">2 hours</text></g>
<g data-at="p2" data-fx="fade"><path d="M1248 164V196" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="1248" y="60" text-anchor="middle" font-weight="500">Insurer told</text><text x="1248" y="110" text-anchor="middle" hl="p2b*">24 hours</text></g>
--- @as
# And here is __@ti2 what happened__
[left 38]
image alarm-watch 1:1 w=500
[right]
list plain
- @a1 The analyst's phone is __@a1b=yellow on silent__
- @a2 There's __@a2b nobody else__ to call
- @a3 7:00 a.m. ;; __@a3b 14 missed calls__
- @a4 9:20 a.m. ;; The account is __@a4b* locked__
--- @n1
# The plan's hours, and __@ti3 the real ones__
svg h=400
<text x="0" y="188" font-weight="500">The plan</text>
<text x="0" y="334" font-weight="500">That night</text>
<path d="M240 250H1580" stroke="var(--quiet)" stroke-width="4" fill="none" />
<path d="M324 214V246" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="324" y="140" font-weight="500">Contained</text><text x="324" y="188" class="ax">2 hours</text>
<path d="M1248 214V246" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="1248" y="140" text-anchor="middle" font-weight="500">Insurer told</text><text x="1248" y="188" text-anchor="middle" class="ax">24 hours</text>
<g data-at="n1" data-fx="fade"><path d="M576 254V286" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="576" y="334" text-anchor="middle" font-weight="500">Contained</text><text x="576" y="382" text-anchor="middle" hl="n1b">8 hours</text></g>
<g data-at="n2" data-fx="fade"><path d="M1542 254V286" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="1580" y="334" text-anchor="end" font-weight="500">Insurer told</text><text x="1580" y="382" text-anchor="end" hl="n2b">31 hours</text></g>
<path data-at="m1!" data-fx="draw" d="M324 250H576" stroke="var(--green)" stroke-width="16" fill="none" />
<path data-at="m2!" data-fx="draw" d="M1248 250H1542" stroke="var(--green)" stroke-width="16" fill="none" />
<text data-at="m1!" x="450" y="232" text-anchor="middle" class="sm" hl="m1b*">6 hours late</text>
<text data-at="m2!" x="1395" y="232" text-anchor="middle" class="sm" hl="m2b*">7 hours late</text>
--- @po
# Seven hours late __@ti4=yellow can cost a lot__
[left 38]
image contract 1:1 w=460
[right]
list plain
- @po1 The policy wants to hear __@po2 promptly__
- @po3 Being late can cost them __@po4=yellow* the cover__
--- @au
# How does an auditor __@ti5 know__?
cards h=250
- @u1 ![siren] The alert ;; __@u1b 1:15 a.m.__
- @u2 ![ticket] The ticket ;; __@u2b 9:20 a.m.__
- @u3 ![envelope] The insurer's email ;; __@u3b 8:20 a.m.__, the next day
text @u4 Put those times __@u4b* beside the plan__
```

Here's what [ti1] the plan said. The clock starts when the incident's [n0] [n0b] declared, at 1:20. [p1] Contain it [p1b] within 2 hours. [p2] And tell the insurance company [p2b] within 24. [as] And here's [ti2] what happened. The analyst was asleep, [a1] with the phone [a1b] on silent. [a2] The operator didn't have [a2b] anybody else to call. [a3] The analyst got up at 7, saw [a3b] 14 missed calls, [a4] and had the account [a4b] locked by 9:20. [n1] That's [ti3] [n1b] 8 hours. [m1] So for [m1b] 6 hours, the plan said that this should be over, and it wasn't. [n2] Then everybody was busy, and nobody called the insurer until the next morning. That's [n2b] 31 hours. [m2] It's only [m2b] 7 hours late. [po] But the policy [po1] wants to hear from them [po2] promptly, [ti4] and [po3] being late can cost them [po4] the cover. [au] So how does an auditor [ti5] know all this? From the times. Every step leaves one, [u1] on [u1b] the alert, [u2] [u2b] the ticket, [u3] and [u3b] the email to the insurer. [u4] You put those [u4b] beside the plan.

## Two findings (findings)

```screen
# First, __@ti1 the late steps__
[left 38]
image plan-against-log 1:1 w=480
[right]
table The step | The plan | That night
- @f1 __@f1+0.2 Contain it__ | 2 hours | @f1b ((@f1c=black 8 hours))
- @f2 __@f2+0.2 Tell the insurer__ | 24 hours | @f2b ((@f2c=black 31 hours))
big @f3 These are __@f3b* operating deviations__
text @f4 The plan was clear, and __@f4b it wasn't followed__
--- @g1
# Then, __@ti2 the blank line__
[left 38]
image blank-box-on-form 1:1 w=460
[right]
list plain
- @g2 The plan had __@g2b one name__, // and nobody behind it
- @g3 Next time, it will __@g3b=yellow happen again__
big @g4 This is a __@g4b* design deficiency__
text @g5 You could follow the plan, and __@g5b still fail__
--- @h0
# Each one has __@ti3 its own fix__
cards h=260
- @h1 ![review-talk] Operating deviation ;; __@h1b* Find out why__, and train
- @h2 ![contract] Design deficiency ;; __@h2b* Change the plan__
```

So what does the auditor write? There are two kinds of finding here. [ti1] The first is about the late steps. [f1] The plan said 2 hours, [f1b] and [f1c] it took 8. [f2] It said 24, [f2b] and [f2c] it took 31. [f3] Those are [f3b] operating deviations. [f4] The plan was clear, and that night [f4b] it wasn't followed. [g1] The second is about [ti2] the blank line. [g2] The plan had [g2b] one name on it, with nobody behind it. [g3] The next time that one person's asleep, or on a plane, [g3b] it'll happen again. [g4] That's [g4b] a design deficiency. [g5] You could follow the plan to the letter, and [g5b] it could still fail. [h0] So [ti3] they don't have the same fix. [h1] For a deviation, [h1b] find out why it happened, and train people. [h2] For a design deficiency, [h2b] change the plan itself.

## What else to check (tests)

```screen
# The hours are __@ti1 not the only test__
list numbers
- @k1 __@k1+0.2 Every incident has a ticket__ ;; @k1b Start from __@k1c* the alerts__, not the tickets
- @k2 __@k2+0.2 The level is right__ ;; @k2b Compare it with __@k2c* the plan's own words__
- @k3 __@k3+0.2 The notices went out__ ;; @k3b To regulators, people, __@k3c* and the insurer__
- @k4 __@k4+0.2 The evidence was kept__ ;; @k4b With __@k4c* a record of who had it__
- @k5 __@k5+0.2 They met afterward__ ;; @k5b And __@k5c* the plan was changed__
```

The hours are [ti1] only one of the tests. [k1] Did every incident get a ticket? [k1b] To find out, you start from [k1c] the alerts, because a missing ticket can't tell you that it's missing. [k2] Was the level right? [k2b] Compare it with [k2c] the plan's own words. [k3] Did the notices go out on time, [k3b] to the regulators, to the people, [k3c] and to the insurer? [k4] Was the evidence kept, [k4b] with [k4c] a record of who had it, and when? [k5] And after it was over, did they meet, [k5b] and was [k5c] the plan changed?

## Before, during, and after (phases)

```screen
# The work has __@ti0 four phases__
svg h=470
<g data-at="a1" data-fx="fade"><picture name="plan" x="180" y="200" width="190" height="190" /><text x="180" y="346" text-anchor="middle" font-weight="500" hl="a1b">Prepare</text><text x="180" y="396" text-anchor="middle" class="ax">The plan,</text><text x="180" y="442" text-anchor="middle" class="ax">the phone list</text></g>
<g data-at="a2" data-fx="fade"><picture name="siren" x="580" y="200" width="190" height="190" /><text x="580" y="346" text-anchor="middle" font-weight="500" hl="a2b">Detect, analyze</text><text x="580" y="396" text-anchor="middle" class="ax">The alert,</text><text x="580" y="442" text-anchor="middle" class="ax">and how bad it is</text></g>
<g data-at="a3" data-fx="fade"><picture name="firewall" x="990" y="200" width="190" height="190" /><text x="990" y="346" text-anchor="middle" font-weight="500" hl="a3b">Contain, clean, recover</text><text x="990" y="396" text-anchor="middle" class="ax">Stop it, clean it,</text><text x="990" y="442" text-anchor="middle" class="ax">and come back</text></g>
<g data-at="a4" data-fx="fade"><picture name="lightbulb" x="1390" y="200" width="190" height="190" /><text x="1390" y="346" text-anchor="middle" font-weight="500" hl="a4b*">Learn</text><text x="1390" y="396" text-anchor="middle" class="ax">Change the plan</text></g>
<trail y="262" stops="a1 180, a2 580, a3 990, a4 1390" />
--- @ns
# They come from __@ti1 NIST__, a U.S. standards agency
cards h=240
- @ns1 ![old-folder] The older guide ;; __@ns1b Four phases__
- @ns2 ![notes] The newer guide ;; __@ns2b Six functions__
--- @a5
# What if there were __@ti2 no incidents__ all year?
[left 38]
image empty-page 1:1 w=480
[right]
list plain
- @y1 Go through __@y1b the alerts__: is that true?
- @y2 If so, there is nothing to test. // That is __@y2b=yellow not a failure__
- @y3 But you don't know if __@y3b the plan works__
--- @a6
# So __@ti3 practice one__
[left 42]
image tabletop-exercise 1:1 w=520
[right]
big @z1 "It's __@z1b 1:20 in the morning__, // and the analyst doesn't answer"
list plain
- @z2 It's called __@z2b* a tabletop exercise__
- @z3 It would have found __@z3b that blank line__
```

That whole night fits into [ti0] four phases. [a1] [a1b] You prepare. That's the plan, and the phone list. [a2] You [a2b] detect it, and you work out how bad it is. [a3] You [a3b] contain it, you get rid of whatever let them in, and you bring things back. [a4] And you [a4b] learn from it. [ns] [ns1] Those [ns1b] four come from [ti1] NIST. [ns2] Its newer guide sorts the same work under the [ns2b] six functions of the Cybersecurity Framework, so you may see either one. [a5] But what if there were [ti2] no incidents all year? [y1] An auditor goes through [y1b] the alerts, to see if that's true. [y2] If it is, there's nothing to test, and that [y2b] isn't a failure. [y3] But it also means that you don't know if [y3b] the plan works. [a6] So [ti3] practice. Put everybody around a table, and say, [z1] it's [z1b] 1:20 in the morning, and the analyst doesn't answer. What do you do? [z2] That's [z2b] a tabletop exercise, [z3] and it'd have found [z3b] that blank line in five minutes.

## What the night showed (recap)

```screen
# A plan is tested one way or the other
[left 66]
recap
- @r1 :activity: An event | __@r1b* Anything__ that happens
- @r2 :siren: An incident | It puts something __@r2b* at risk__
- @r3 :gauge: The level | Sets __@r3b* how fast__ you move
- @r4 :clock: The test | The plan's hours __@r4b* beside the real ones__
- @r5 :search: A late step | Ask __@r5b* why__
[right]
image plan-against-log 1:1 w=400
```

So here's what to keep. [r1] An event is [r1b] anything that happens, [r2] and an incident puts something [r2b] at risk. [r3] How bad it is decides [r3b] how fast you move. [r4] To test it, take the plan's hours, and put [r4b] the real ones beside them. [r5] And when something's late, [r5b] ask why. It might be the person, and it might be the plan.

## Where to go next (outro)

[links] So the next time somebody shows you a plan, look for the blank line. [next] In the next video, a bike shop has a break-in of its own, and a manager who says that it all went well. We'll test that, one step at a time, with the plan's hours on one side and the real ones on the other.
