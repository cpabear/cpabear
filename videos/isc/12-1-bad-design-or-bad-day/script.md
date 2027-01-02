---
number: 12.1
title: Bad design, or a bad day?
subtitle: Four findings, and two questions that sort them
bear: questions
spoken: shine
links: Evaluating SOC 2 Controls: the chapter, its practice questions, and simulations
---

## Two silent alarms (hook)

```screen
# A control failed. __@ti1 What kind of failure__ was it?
[left 44]
image weak-lock-or-left-open 1:1 w=560
[right]
big @h1 __@h1b* Bad design__
text @h1c It could never have worked
big @h2 __@h2b* A bad day__
text @h2c A good control, // and this time it was skipped
--- @apt
# Two fires, and __@ti2=yellow nobody heard an alarm__
svg h=530 w=1680
<text x="0" y="40" font-weight="500">Downstairs</text><path d="M0 70H720V400H0Z" style="fill:var(--building)" /><path d="M330 70V180M330 260V400M330 235H400M480 235H720" stroke="#ffffff" stroke-width="12" fill="none" aria-hidden="true" /><text x="28" y="120" class="ax">Kitchen</text><text x="360" y="120" class="ax">Bedroom</text><text x="360" y="376" class="ax">Hall</text><icon name="alarm-smoke" x="650" y="90" size="64" /><icon name="alarm-smoke" x="650" y="316" size="64" /><g data-at="a1" data-fx="fade"><icon name="alarm-smoke" x="270" y="90" size="64" class="gray" /></g><g data-at="fire" data-fx="pop"><icon name="flame" x="110" y="220" size="130" /></g><text data-at="a1!" data-fx="fade" x="0" y="466" font-weight="500" hl="a1b">The battery was out</text><text data-at="a1b!" data-fx="fade" x="0" y="512" class="ax">Since March</text>
<text x="960" y="40" font-weight="500">Upstairs</text><path d="M960 70H1680V400H960Z" style="fill:var(--building)" /><path d="M1290 70V180M1290 260V400M1290 235H1360M1440 235H1680" stroke="#ffffff" stroke-width="12" fill="none" aria-hidden="true" /><text x="988" y="120" class="ax">Kitchen</text><text x="1320" y="120" class="ax">Bedroom</text><text x="1320" y="376" class="ax">Hall</text><icon name="alarm-smoke" x="1610" y="90" size="64" /><icon name="alarm-smoke" x="1610" y="316" size="64" /><g data-at="fire" data-fx="pop"><icon name="flame" x="1070" y="220" size="130" /></g><text data-at="b1!" data-fx="fade" x="960" y="466" font-weight="500" hl="b1b">No alarm in the kitchen</text><text data-at="b1b!" data-fx="fade" x="960" y="512" class="ax">The other two work</text>
--- @fix
# So what would __@ti3 you fix__?
[left 54]
list plain
- @a2 Downstairs ;; It needs __@a2b a battery__
- @b2 Upstairs ;; New batteries __@b2b=yellow won't help__
- @b3 The kitchen has __@b3b no alarm at all__
[right]
image alarm-install 1:1 w=480
```

When a control fails, an auditor has to say [ti1] what kind of failure it was. [h1] One kind is [h1b] bad design. [h1c] It could never have worked. [h2] The other is [h2b] a bad day. [h2c] The control's a good one, and this time it got skipped. Here's how to tell them apart. [pause 0.8] [apt] Two apartments, one above the other. [fire] One night, there's a fire in each kitchen, and [ti2] nobody hears a thing. [a1] Downstairs, there was an alarm in the kitchen. But somebody [a1b] took the battery out in March, and never put it back. [b1] Upstairs, every alarm works perfectly. There just isn't one [b1b] in the kitchen. [fix] So what would [ti3] you fix? [pause 1.2] [a2] Downstairs needs [a2b] a battery. [b2] Upstairs, you can change batteries [b2b] all year long, [b3] and the next fire will be [b3b] just as quiet. [title] In this video, we'll take four findings from a {SOC 2|sock two} examination, and work out which are a bad day, and which are bad design.

## The question to ask (ask)

```screen
# A SOC 2 examination checks __@ti0 a company's controls__
[left 40]
image audit 1:1 w=480
[right]
big @po Polar Inc.
text @po2 Runs accounting software // for other companies
list plain
- @s1 __@s1b* A control__ ;; Something it does, again and again
- @s2 __@s2b* A criterion__ ;; What good controls have to achieve
--- @q
# __@ti1 One question__ comes first
fork
- @q1 If it worked perfectly, __@q1b would it be enough__? | @n1 No > __@n1b* A design deficiency__
- @q2 Did it __@q2b work every time__? | @n2 No > __@n2b* An operating deviation__
- @en (end) __@enb Neither one__: the control did its job
--- @pr
# __@ti2=yellow No proof__ counts as a deviation
[left 42]
image missing-invoice 1:1 w=520
[right]
list plain
- @pr1 No signature, no ticket, no log
- @pr2 Somebody __@pr2b may have done it__
- @pr3 You can't see it, // so __@pr3b=yellow you can't count it__
```

First, the setting. [po] Polar runs [po2] accounting software for other companies. A {SOC 2|sock two} examination [ti0] checks its controls. [s1] [s1b] A control is something that a company does, again and again, so that nothing goes wrong. [s2] And each one is there to meet [s2b] a criterion. That's one line from a published list of what good controls have to achieve. [pause 0.8] [q] Now say that a test turns something up. Start by forgetting what happened, and ask [ti1] this. [q1] If this control worked perfectly, every single time, [q1b] would it be enough? [n1] If the answer's no, it's the apartment with no alarm. That's [n1b] a design deficiency. [q2] If it's yes, ask whether it [q2b] did work every time. [n2] If it didn't, that's the missing battery. It's [n2b] an operating deviation, or just a deviation for short. [en] And if it did what it was built to do, every time, it's [enb] neither one, even when the result looks odd. [pause 0.8] [pr] One more rule. If [ti2] nobody can show that a control was done, that's a deviation, too. [pr1] No signature, no ticket, no log. [pr2] Maybe [pr2b] somebody did it. [pr3] But if you can't see it, [pr3b] you can't count it. So, here are four things that turned up at Polar.

## The firewall rules (rules)

```screen
# A firewall rule needs __@ti1 an approval first__
[left 42]
image firewall-shield-wall 1:1 w=500
[right]
big @r0 Every new rule
text @r1 __@r1b The security manager__ // approves it before it goes in
big @rn ((@rnb 300))
text @rn Rules added during the year
--- @r2
# __@ti2=yellow Four__ went in with no approval
svg h=440 w=1680
<many name="shield-check" count="300" across="50" x="0" y="0" size="27" step="33.7" green="183 187 191 196" data-at="r2" />
<text data-at="r2!" data-fx="fade" x="0" y="292" font-weight="500" style="font-size:56px" ring="r2b">4</text><text data-at="r3!" data-fx="fade" x="70" y="290" font-weight="500" hl="r3+0.3=yellow">With no approval</text>
<text data-at="r4!" data-fx="fade" x="620" y="290" font-weight="500" hl="r4+0.4">2 weeks in August</text><text data-at="r5!" data-fx="fade" x="620" y="340" class="ax">Right after an upgrade</text>
<text data-at="r2!" data-fx="fade" x="1180" y="290" font-weight="500">Found by internal audit</text>
--- @o0
# Two questions, and __@ti3 a bad day__
fork
- @y0 If every rule was approved, would it be enough? | No > A design deficiency
- (no) @o1 __@y1 Yes__. Was every rule approved? ;; @o1c 4 were not | @o1b No > __@t1* An operating deviation__
- (end) Neither one
--- @by
# __@ti4 They count__, even outside the sample
buckets h=220
- @by1 ![samples-through-the-year] The auditor's sample
  - @by1 None of the four __@by1b was in it__
- @by2 ![stumble-in-the-line] Internal audit's report
  - @by2 You know that __@by2b=yellow the control failed__
  - @by3 A clean sample __@by3b can't undo that__
```

Number one. Polar has a simple rule for its firewall. [r0] Before anybody adds a new rule, [r1] [r1b] the security manager [ti1] has to approve it. [rn] [rnb] 300 were added during the year. And Polar's own internal audit found [r2] [r2b] four that went in [r3] with [ti2] no approval at all, [r4] all in the same two weeks in August, [r5] right after an upgrade. So ask the first question. [o0] [y0] If the manager approved every rule before it went in, would that be enough? [y1] Yes. That's a good control. [o1] Then did it always work? [o1b] No. [o1c] Four times, it was skipped. So this is [ti3] a bad day, [t1] an operating deviation. [by] By the way, [by1] those four [by1b] weren't in the auditor's sample. They [ti4] count anyway. [by2] Once you know [by2b] that a control failed, [by3] a clean sample [by3b] can't undo it.

## The Sunday backup (scan)

```screen
# Polar Inc. makes __@ti1 a promise__
[left 42]
image calendar 1:1 w=480
[right]
big @pm Never lose more than ((@pmb 1 day))
text @pm Of a customer's work
text @s0 The control: __@s0b a full copy, every Sunday night__
text @nv __@nvb Never missed__, and always signed off
--- @im
# The system dies __@ti2 on a Saturday night__
svg h=410 w=1680
<text x="105" y="40" text-anchor="middle" class="ax">Sun</text><rect x="0" y="64" width="210" height="170" rx="8" fill="var(--text)" data-at="im" data-fx="pop" /><g style="color:#ffffff"><icon name="database-backup" x="105" y="104" size="90" /></g><text x="345" y="40" text-anchor="middle" class="ax">Mon</text><rect x="240" y="64" width="210" height="170" rx="8" fill="var(--building)" /><rect x="240" y="64" width="210" height="170" rx="8" fill="var(--green)" data-at="ls+0.60" data-fx="pop" data-hide="1" /><icon name="file-text" x="345" y="104" size="80" /><text x="585" y="40" text-anchor="middle" class="ax">Tue</text><rect x="480" y="64" width="210" height="170" rx="8" fill="var(--building)" /><rect x="480" y="64" width="210" height="170" rx="8" fill="var(--green)" data-at="ls+0.48" data-fx="pop" data-hide="1" /><icon name="file-text" x="585" y="104" size="80" /><text x="825" y="40" text-anchor="middle" class="ax">Wed</text><rect x="720" y="64" width="210" height="170" rx="8" fill="var(--building)" /><rect x="720" y="64" width="210" height="170" rx="8" fill="var(--green)" data-at="ls+0.36" data-fx="pop" data-hide="1" /><icon name="file-text" x="825" y="104" size="80" /><text x="1065" y="40" text-anchor="middle" class="ax">Thu</text><rect x="960" y="64" width="210" height="170" rx="8" fill="var(--building)" /><rect x="960" y="64" width="210" height="170" rx="8" fill="var(--green)" data-at="ls+0.24" data-fx="pop" data-hide="1" /><icon name="file-text" x="1065" y="104" size="80" /><text x="1305" y="40" text-anchor="middle" class="ax">Fri</text><rect x="1200" y="64" width="210" height="170" rx="8" fill="var(--building)" /><rect x="1200" y="64" width="210" height="170" rx="8" fill="var(--green)" data-at="ls+0.12" data-fx="pop" data-hide="1" /><icon name="file-text" x="1305" y="104" size="80" /><text x="1545" y="40" text-anchor="middle" class="ax">Sat</text><rect x="1440" y="64" width="210" height="170" rx="8" fill="var(--building)" /><rect x="1440" y="64" width="210" height="170" rx="8" fill="var(--green)" data-at="ls+0.00" data-fx="pop" data-hide="1" /><icon name="file-text" x="1545" y="104" size="80" /><text x="105" y="290" text-anchor="middle" font-weight="500" hl="lc">The last copy</text><g data-at="im!" data-fx="fade"><icon name="server-off" x="1545" y="262" size="80" /><text x="1545" y="390" text-anchor="middle" font-weight="500">The system dies</text></g><text data-at="ls!+0.6" data-fx="fade" x="780" y="318" text-anchor="middle" font-weight="500" style="font-size:52px" ring="ls+1">6 days of work</text>
--- @qq
# Would it be enough, __@ti3 if every Sunday went perfectly__?
fork
- (no) @d1 One copy a week: __@d1b is that enough__ // for a promise of 1 day? | @d2 No > __@t2* A design deficiency__
- Did it work every time? | No > An operating deviation
- (end) Neither one
--- @nb
# __@ti4 Nobody did__ anything wrong
[left 42]
image restore-test 1:1 w=480
[right]
list plain
- @nb1 Test it all year, and there is __@nb1b no mistake__
- @nb2 The problem isn't how they do it
- @nb3 It's __@nb3b* how seldom__
--- @fx
# So __@ti5 change the control__
table How often | The most that a customer can lose
- @fx1 Every Sunday | @fx1 __@fx1b=yellow About a week__
- @fx2 __@fx2b* Every night__ | @fx3 __@fx3b* 1 day__, as Polar Inc. promised
```

Number two. [pm] Polar [ti1] promises that a customer will never lose more than [pmb] one day of work. [s0] So it makes a backup, [s0b] a full copy of everything, every Sunday night. [nv] It [nvb] never missed one all year, and a manager signed off every time. So where's the finding? [pause 0.8] [im] Say that the system dies [ti2] on a Saturday night. [lc] The last copy is from Sunday. [ls] So six days of work are gone. Now, the first question. [qq] If every Sunday [ti3] went perfectly, [d1] would one copy a week [d1b] be enough? [d2] No. On most days, a customer would still lose more than it was promised. [t2] That's a design deficiency. [pause 0.8] [nb] And notice that [ti4] nobody did anything wrong. [nb1] You can test this control all year, and [nb1b] never find one mistake. [nb2] The problem isn't how they do it. [nb3] It's [nb3b] how seldom. [fx] So asking people to try harder won't help. Polar has to [ti5] change the control. [fx1] With one copy a week, a customer can lose [fx1b] about a week. [fx2] Make a copy [fx2b] every night, [fx3] and it's [fx3b] one day.

## Other kinds of bad design (shapes)

```screen
# Too seldom is __@ti1 only one kind__ of bad design
cards h=230
- @x1 ![clear] __@x1b Nothing at all__ ;; A risk, and no control
- @x2 ![missing-names-in-list] __@x2b Only some people__ ;; Or only some machines
- @x3 ![weak-lock-or-left-open] __@x3b Too weak a rule__ ;; Kept every time
--- @tp
# The security class that __@ti2=yellow temps never take__
svg h=400 w=1680
<g data-at="tp1" data-fx="fade"><picture name="staff-class" x="840" y="290" width="330" height="290" /><text x="840" y="346" text-anchor="middle" font-weight="500">The class</text><text x="840" y="392" text-anchor="middle" class="ax">In the first week</text></g>
<g data-at="tp1" data-fx="fade"><icon name="users-round" x="200" y="100" size="130" /><text x="200" y="290" text-anchor="middle" font-weight="500">New employees</text></g><road y="165" from="300" to="660" class="green" data-at="tp1b" />
<g data-at="tp2!" data-fx="fade"><icon name="users-round" x="1480" y="100" size="130" class="gray" /><text x="1480" y="290" text-anchor="middle" font-weight="500" hl="tp3=yellow">Temps, from an agency</text><text x="1480" y="336" text-anchor="middle" class="ax">Never on the list</text></g>
--- @pw
# The password rule that __@ti3=yellow stops nobody__
[left 44]
svg h=300 w=700
<rect x="0" y="40" width="660" height="150" rx="10" fill="#ffffff" stroke="var(--road)" stroke-width="4" /><g data-at="pw2!" data-fx="pop"><circle cx="90" cy="115" r="20" fill="var(--text)" /><circle cx="160" cy="115" r="20" fill="var(--text)" /><circle cx="230" cy="115" r="20" fill="var(--text)" /><circle cx="300" cy="115" r="20" fill="var(--text)" /></g><text x="0" y="250" class="ax">Password</text>
[right]
list plain
- @pw1 It asks for a password __@pw1b every time__
- @pw2 It takes one with __@pw2b=yellow 4 characters__
- @al Done perfectly, it __@alb* still isn't enough__
```

Once a week was too seldom. But that's [ti1] only one kind of bad design. [x1] Another is [x1b] nothing at all. There's a risk, and no control for it, like the kitchen with no alarm. [x2] Another covers [x2b] only some of the people, or some of the machines. [x3] And another is [x3b] a rule that's too weak. [pause 0.8] [tp] Here's the second one. [tp1] Every new employee at Polar takes a security class [tp1b] in the first week, and nobody ever misses it. [tp2] But temps come from an agency, and [tp3] they were never on the list. So the class runs perfectly, and [ti2] no temp ever takes it. [pw] And here's the third. [pw1] A system asks for a password [pw1b] every single time. [pw2] But it takes one with [pw2b] four characters, and [ti3] that won't stop anybody. [al] In all of these, you can do the job perfectly, and it [alb] still isn't enough.

## One login for three people (customer)

```screen
# Three people share __@ti1=yellow one login__
[left 50]
image team 3:2 w=700
[right]
big @cu At one of // Polar Inc.'s customers
text @c2 Nobody can tell __@c2b who did what__
--- @who
# So __@ti2 whose control__ is it?
[left 50]
doc Polar Inc.'s description ;; What each customer has to do
- @cd For every person | __@cdb A login of their own__
[right]
big @ce __@ceb* Complementary user // entity control__
text @ue A user entity is __@ueb a customer__
text @cp So it is __@cpb the customer's part__ of the job
--- @pa
# For Polar Inc., it is __@ti3 neither one__
fork
- @y3 Are Polar Inc.'s controls enough? | No > A design deficiency
- @n3 __@y3b Yes__, if customers do their part. // Did they work every time? | No > An operating deviation
- @t3 (end) __@t3b* Neither one__: the customer had the bad day
```

Number three looks terrible. [cu] At one of Polar's customers, three people all use [ti1] the same login, [c2] so nobody can tell [c2b] who did what. Which kind of failure is that? [pause 1.2] [who] Well, [ti2] whose control is it? [cd] Polar's description says that each customer has to give every person [cdb] a login of their own. [ce] That's called [ceb] a complementary user entity control. [ue] A user entity is [ueb] a customer, [cp] so it's [cpb] the customer's part of the job. [pa] So did a control at Polar work badly? [y3] No. Polar's controls would be [y3b] enough, if the customer did its part, and the report says that it counts on that. [n3] And Polar's controls did what they were built to do. [t3] So for Polar, it's [ti3] [t3b] neither one. It's the customer's bad day, and that customer has some work to do.

## Two more that are neither (neither)

```screen
# An update 40 days later, and it is __@ti1 neither__
[left 42]
image laptops 1:1 w=500
[right]
list plain
- @l1 The rule: __@l1b update within 5 days__
- @l2 One laptop: ((@l2b=black 40 days))
- @l3 It was __@l3b off, in a locker__
- @l4 The rule says: __@l4b before it is used again__
--- @em
# What if __@ti2 nothing ever happens__?
[left 42]
image fire-station 1:1 w=500
[right]
list plain
- @e1 A path for __@e1b emergency changes__
- @e2 No emergency __@e2b all year__
- @e3 Nobody skipped it: __@e3b no deviation__
- @e4 Nobody can say __@e4b=yellow that it worked__
--- @nt
# The report says that it was __@ti3 not tested__
doc Result of the test ;; The path for emergency changes
- @w1 Not this | @w1 __@w1b=yellow No exceptions noted__
- @w2 But this | @w2 __@w2b* It never had to run, so it was not tested__
- @w3 How you know | @w3 __@w3b The change system, for the whole year__
```

Two more things can look like failures. [l1] Polar updates every laptop [l1b] within 5 days. [l2] One of them got its update after [l2b] 40. But [l3] it was [l3b] switched off, in a locker, [l4] and Polar's rule says that a laptop like that gets its update [l4b] before anybody uses it again. It did. So the control did its job, and that's [ti1] neither one. [pause 0.8] [em] And what about a control that [ti2] never has to run? [e1] Polar has a path for [e1b] emergency changes. [e2] And [e2b] all year, there wasn't an emergency. [e3] Nobody skipped it, so there's [e3b] no deviation. [e4] But nobody can say [e4b] that it worked, either. [nt] So the report [w1] doesn't say [w1b] no exceptions noted. [w2] It says that the control [w2b] never had to run, so [ti3] it wasn't tested. [w3] And the auditor doesn't take Polar's word for it. They look through [w3b] the change system, for the whole year.

## The lost laptops (late)

```screen
# A lost laptop, and __@ti1 4 hours to lock it__
[left 44]
image stolen-but-scrambled 1:1 w=500
[right]
doc Test of 25 reports ;; Lost laptops
- @p1 Time allowed | __@p1b 4 hours__
- @p2 In time | __@p2b 22__
- @p3 Late | __@p3b=yellow 3__
- @p5 How late | __@p5b 12, 22, and 44 hours__
--- @pb
# It looks like __@ti2 three bad days__
fork
- @o4 Is 4 hours enough, if it always worked? | No > A design deficiency
- (no) @o5 __@y4 Yes__. Did it work every time? ;; @o5c 3 were late | @o5b No > __@t4 An operating deviation__
- (end) Neither one
--- @why
# Put them on __@ti3 the days of the week__
svg h=320
<path d="M1125 30H1575V250H1125Z" style="fill:var(--building)" data-at="two" data-fx="fade" /><text x="0" y="36" class="ax">25 reports</text><path d="M0 250H1575" stroke="var(--text)" stroke-width="4" fill="none" /><text x="112" y="308" class="ax" text-anchor="middle">Monday</text><text x="337" y="308" class="ax" text-anchor="middle">Tuesday</text><text x="562" y="308" class="ax" text-anchor="middle">Wednesday</text><text x="787" y="308" class="ax" text-anchor="middle">Thursday</text><text x="1012" y="308" class="ax" text-anchor="middle">Friday</text><text x="1237" y="308" class="ax" text-anchor="middle">Saturday</text><text x="1462" y="308" class="ax" text-anchor="middle">Sunday</text><circle cx="32" cy="214" r="15" fill="var(--ahead)" data-at="day+0.00" data-fx="fade" /><circle cx="72" cy="170" r="15" fill="var(--ahead)" data-at="day+0.04" data-fx="fade" /><circle cx="112" cy="214" r="15" fill="var(--ahead)" data-at="day+0.08" data-fx="fade" /><circle cx="152" cy="170" r="15" fill="var(--ahead)" data-at="day+0.12" data-fx="fade" /><circle cx="192" cy="214" r="15" fill="var(--ahead)" data-at="day+0.16" data-fx="fade" /><circle cx="277" cy="214" r="15" fill="var(--ahead)" data-at="day+0.20" data-fx="fade" /><circle cx="317" cy="170" r="15" fill="var(--ahead)" data-at="day+0.24" data-fx="fade" /><circle cx="357" cy="214" r="15" fill="var(--ahead)" data-at="day+0.28" data-fx="fade" /><circle cx="397" cy="170" r="15" fill="var(--ahead)" data-at="day+0.32" data-fx="fade" /><circle cx="482" cy="214" r="15" fill="var(--ahead)" data-at="day+0.36" data-fx="fade" /><circle cx="522" cy="170" r="15" fill="var(--ahead)" data-at="day+0.40" data-fx="fade" /><circle cx="562" cy="214" r="15" fill="var(--ahead)" data-at="day+0.44" data-fx="fade" /><circle cx="602" cy="170" r="15" fill="var(--ahead)" data-at="day+0.48" data-fx="fade" /><circle cx="642" cy="214" r="15" fill="var(--ahead)" data-at="day+0.52" data-fx="fade" /><circle cx="727" cy="214" r="15" fill="var(--ahead)" data-at="day+0.56" data-fx="fade" /><circle cx="767" cy="170" r="15" fill="var(--ahead)" data-at="day+0.60" data-fx="fade" /><circle cx="807" cy="214" r="15" fill="var(--ahead)" data-at="day+0.64" data-fx="fade" /><circle cx="847" cy="170" r="15" fill="var(--ahead)" data-at="day+0.68" data-fx="fade" /><circle cx="952" cy="214" r="15" fill="var(--ahead)" data-at="day+0.72" data-fx="fade" /><circle cx="992" cy="170" r="15" fill="var(--ahead)" data-at="day+0.76" data-fx="fade" /><circle cx="1032" cy="214" r="15" fill="var(--ahead)" data-at="day+0.80" data-fx="fade" /><circle cx="1072" cy="170" r="15" fill="var(--ahead)" data-at="day+0.84" data-fx="fade" /><circle cx="1237" cy="214" r="19" fill="var(--green)" data-at="two" data-fx="pop" data-hide="1" /><text data-at="two!" data-fx="fade" x="1237" y="170" text-anchor="middle" font-weight="500">44 hours</text><circle cx="1420" cy="214" r="19" fill="var(--green)" data-at="two+0.4" data-fx="pop" data-hide="1" /><text data-at="two!+0.4" data-fx="fade" x="1420" y="170" text-anchor="middle" font-weight="500">22 hours</text><circle cx="1500" cy="214" r="19" fill="var(--green)" data-at="two+0.8" data-fx="pop" data-hide="1" /><text data-at="two!+0.8" data-fx="fade" x="1500" y="110" text-anchor="middle" font-weight="500">12 hours</text><path d="M1500 122V188" stroke="var(--road)" stroke-width="3" data-at="two!+0.8" data-fx="fade" />
list plain
- @mgr On the weekend, __@mgb nobody is there__
- @evr So __@evb every weekend laptop__ will be locked late
--- @again
# The cause __@ti4 moved it__
fork
- (no) @ag1 __@ag1b The way it is set up today__, // would it be enough? | @d5 No > __@t5* A design deficiency__
- Did it work every time? | No > An operating deviation
- (end) Neither one
--- @mv
# Find the cause __@ti5 before you sort it__
[left 42]
image desk 1:1 w=480
[right]
list plain
- @hr The promise: 4 hours, __@hrb 7 days a week__
- @cl It looked like __@clb three mistakes__
- @cm It was __@cmb* one empty desk__
```

And number four, which is the tricky one. [p1] When somebody at Polar loses a laptop, the help desk has [ti1] [p1b] four hours to lock it, so that nobody else can get in. The auditors tested 25 of those reports. [p2] [p2b] 22 were handled in time. [p3] [p3b] Three were late, by quite a lot. [p5] They took [p5b] 12 hours, 22 hours, and 44. [pb] So, [o4] would it be enough, if it always worked? [y4] Sure. Four hours is fine. [o5] Did it always work? [o5b] No, [o5c] three times it didn't. [t4] A bad day. Well, [ti2] three bad days. [pause 0.8] But we haven't asked why yet.

[why] So put all 25 on [ti3] the days of the week. [day] These came in from Monday to Friday, [two] and here are the three late ones. They all came in on a Saturday or a Sunday. [mgr] The help desk manager explains it. On the weekend, [mgb] nobody's there. A call on Saturday just waits for Monday morning. [evr] So this isn't three people who slipped. [evb] Every laptop that's lost on a weekend will be locked late.

[again] Now ask the first question again. [ag1] If the help desk does this job perfectly, [ag1b] exactly the way it's set up today, would it be enough? [d5] No. There was never a chance. So these three deviations [ti4] really point to [t5] a design deficiency. [mv] That's why you find the cause of every deviation [ti5] before you sort it. [hr] The promise was four hours, [hrb] seven days a week. [cl] Three late laptops looked like [clb] three mistakes, [cm] and they were [cmb] one empty desk.

## Why it matters which (report)

```screen
# So __@ti1 who cares__ which one it is?
buckets h=220
- @wf ![why-did-it-fail] Whoever fixes it
  - @bt A new battery __@btb=yellow doesn't help__ an empty kitchen
- @rp ![user-auditor-reads-report] Whoever reads the report
  - @rp The opinion __@rpb can change__
--- @t2r
# In a Type 2 report, there are __@ti2 two opinions__
table If the criterion isn't met | <Opinion on __@ot1 the design__ | <Opinion on __@ot2 operation__
- @w4 __@w4b A bad day__ | <@w5 No effect | <@w6 __@w6b=yellow Modified__
- @w0 __@w0b Bad design__ | <@w2 __@w2c=yellow Modified__ | <@w3 __@w3c=yellow Modified__
text @wy __@wyb Not enough on its best day__, so not enough on any day
--- @ty
# A Type 1 report __@ti3 tests no operation__
[left 42]
image bike-design 1:1 w=480
[right]
list plain
- @ty1 Nobody tests how the controls __@ty1b operated__
- @tz So only __@tzb* bad design__ can show up there
```

So [ti1] who cares which one it is? [wf] Whoever has to fix it, for a start. [bt] A new battery [btb] doesn't help an empty kitchen. [rp] And it [rpb] changes the report. [t2r] Say that no other control covers for this one, so the criterion isn't met. In a Type 2 report, there's an opinion [ot1] on the design, and [ti2] another on [ot2] how the controls operated. [w4] [w4b] A bad day [w5] leaves the design alone, [w6] and changes [w6b] the opinion on operation. [w0] [w0b] Bad design changes [w2] [w2c] the first one, [w3] [w3c] and the second one too. [wy] Why both? Because a control that isn't [wyb] enough on its best day can't have done the job on any day. [ty] And in a Type 1 report, [ty1] [ti3] nobody tests how the controls [ty1b] operated, [tz] so of the two, [tzb] only bad design can show up there.

## Four findings (recap)

```screen
# Ask why, and then __@ti1 ask if it would be enough__
recap
- @c1 :shield-check: 4 rules with no approval | @c1b Good control, skipped: __@c1c* a deviation__
- @c2 :calendar-days: A copy once a week | @c2b Too seldom for 1 day: __@c2c* design__
- @c3 :users-round: Three people, one login | @c3b The customer's part: __@c3c* neither__
- @c4 :laptop: Laptops, late on weekends | @c4b Nobody is there: __@c4c* design__
- @c5 :siren: An emergency that never came | @c5b __@c5c* Not tested__
```

Let's go through them once more. [c1] Four firewall rules with no approval. [c1b] The control's good, and it was skipped, so that's [c1c] an operating deviation. [c2] A copy once a week. [c2b] It was never missed, and it can't keep a promise of one day, so it's [c2c] a design deficiency. [c3] Three people with one login. [c3b] That's the customer's part, not Polar's, so it's [c3c] neither. [c4] And the lost laptops. [c4b] They looked like deviations, until somebody [ti1] asked why, and then it was [c4c] the design. [c5] And if a control never had to run, [c5b] [c5c] it isn't tested, and the report says so.

## Where to go next (outro)

[links] So the next time that something fails, don't ask who slipped. Ask if it could ever have worked. [next] In the next video, we'll test 25 days, find one where nobody did the review, and decide whether one is too many.
