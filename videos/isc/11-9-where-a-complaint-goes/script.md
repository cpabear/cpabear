---
number: 11.9
title: Where does a complaint go?
subtitle: Three reports, and one that has to go around the boss
bear: reg
spoken: shine
links: Planning and Performing SOC Engagements: the chapter, its practice questions, and a simulation
---

## Ten past two in the morning (hook)

```screen
# A company needs to __@hw hear about its problems__
[left 38]
image quarrel 1:1 w=480
[right]
list plain
- @pw From the __@pw+0.3 people who work there__
- @pc From the __@pc+0.3 customers__
big @s2 SOC 2: does // __@s2b the way to report a problem__ work?
text @hb And what if __@hb+0.8=yellow the boss is the problem__?
--- @nt
# 2:10 in the morning, __@nt+0.5=line on the night shift__
cards h=250
- @cl ![brown-clerk] The clerk ;; Sees the signature go on
- @sg ![panda-manager] The shift supervisor ;; Signs, and __@rv=yellow reviews nothing__
text @h2 The poster: "See a problem? __@h2b=line Tell your shift supervisor__."
text @h3 And who just signed? __@h4=yellow The shift supervisor__
```

A company only hears about a problem if [hw] somebody tells it. So [pw] the people who work there need a way to report one, [pc] and the customers need a way, too. [s2] In a {SOC 2|sock two}, you test whether [s2b] that way works. It's easy when the boss will listen. [hb] It's a lot harder when the boss is the problem. [pause 0.8] [nt] It's ten past two in the morning, and the night shift's working at Bear. Before a pay run goes out, [sg] the supervisor is supposed to review it, and sign. [cl] Tonight, a clerk sees the signature go on, and [rv] nobody's reviewed anything. It isn't the first time, either. [h2] There's a poster on the wall. See a problem? [h2b] Tell your shift supervisor. [h3] And who just signed? [h4] The shift supervisor. So who would you tell? [title] In this video, we'll follow three people who report a problem at Bear, and find out if anybody's there to hear them.

## Three people speak up (three)

```screen
# The client's report __@a4b gets somewhere__
svg h=480
<g style="font-size:1.12em">
<g data-at="a1!"><picture name="store" x="180" y="230" width="210" height="210" /><text x="180" y="282" text-anchor="middle" font-weight="500">A client</text><text x="180" y="328" style="fill:var(--quiet)" text-anchor="middle">The portal is down</text></g>
<road y="130" from="300" to="455" class="green" data-at="a2" />
<g data-at="a2!"><picture name="headphones" x="560" y="230" width="190" height="190" /><text x="560" y="282" text-anchor="middle" font-weight="500">Service line</text><text x="560" y="328" style="fill:var(--quiet)" text-anchor="middle">Takes the call</text></g>
<road y="130" from="665" to="860" class="green" data-at="a3" />
<g data-at="a3!"><picture name="tool-cabinet" x="970" y="230" width="190" height="190" /><text x="970" y="282" text-anchor="middle" font-weight="500">Operations</text><text x="970" y="328" style="fill:var(--quiet)" text-anchor="middle">Fixes it</text></g>
<road y="130" from="1075" to="1290" class="green" data-at="a4" />
<g data-at="a4!"><icon name="circle-check" x="1390" y="75" size="110" class="green" /><text x="1390" y="282" text-anchor="middle" font-weight="500">Back by lunchtime</text></g>
</g>
--- @b1
# So does __@wrk the day clerk's__
svg h=480
<g style="font-size:1.12em">
<g data-at="b1!"><picture name="polar-clerk" x="180" y="230" width="210" height="210" /><text x="180" y="282" text-anchor="middle" font-weight="500">The day clerk</text><text x="180" y="328" style="fill:var(--quiet)" text-anchor="middle">A strange sign-in</text></g>
<road y="130" from="300" to="455" class="green" data-at="b2" />
<g data-at="b2!"><picture name="panda-manager" x="560" y="230" width="210" height="210" /><text x="560" y="282" text-anchor="middle" font-weight="500">The supervisor</text><text x="560" y="328" style="fill:var(--quiet)" text-anchor="middle">Passes it on</text></g>
<road y="130" from="670" to="860" class="green" data-at="b3" />
<g data-at="b3!"><picture name="guard-dog-and-camera" x="970" y="230" width="200" height="200" /><text x="970" y="282" text-anchor="middle" font-weight="500">Security team</text><text x="970" y="328" style="fill:var(--quiet)" text-anchor="middle">Shuts the login off</text></g>
<road y="130" from="1080" to="1290" class="green" data-at="b4" />
<g data-at="b4!"><icon name="circle-check" x="1390" y="75" size="110" class="green" /><text x="1390" y="282" text-anchor="middle" font-weight="500">Gone in 10 minutes</text></g>
</g>
--- @c1
# The third report __@c3+0.3=yellow stops at the boss__
svg h=470
<g style="font-size:1.12em">
<picture name="brown-clerk" x="300" y="270" width="250" height="250" /><text x="300" y="322" text-anchor="middle" font-weight="500">The night clerk</text><text x="300" y="368" style="fill:var(--quiet)" text-anchor="middle">"My supervisor is faking it"</text>
<road y="170" from="450" to="690" class="green" data-at="c2" />
<g data-at="c2!"><picture name="panda-manager" x="850" y="270" width="250" height="250" /><text x="850" y="322" text-anchor="middle" font-weight="500">The supervisor</text><text x="850" y="368" style="fill:var(--quiet)" text-anchor="middle" hl="c4">Writes the reports down</text></g>
<g data-at="c3!"><icon name="octagon-x" x="1150" y="130" size="80" /><text x="1215" y="184">It stops here</text></g>
</g>
```

Here are all three. [a1] A client says that the portal's down. [a2] That goes to the service line, [a3] the service line calls operations, [a4] and by lunchtime, [a4b] it's back. [b1] Then there's a clerk on the day shift, who sees something odd. Somebody who left in May has just signed in. [b2] The clerk tells the supervisor, [b3] the supervisor tells the security team, [b4] and that login's gone in ten minutes. That's [wrk] how it should work. [c1] And then there's our night clerk. [c2] Same poster, same rule: tell your supervisor. [c3] And it stops there. Nobody would [c4] write that report down, because it's about the person who writes them down.

## Around the boss (round)

```screen
# A second way, for when the first one __@dw=yellow does not work__
[left 38]
image pass-file 1:1 w=480
[right]
text The normal way: __@sw+0.3=line tell your supervisor__
big @pf The second way: // __@pf+0.5* a separate communication line__
text @tsc It comes from // __@tsc+0.3 the trust services criteria__
--- @h1
# The hotline goes __@ro around both of them__
svg h=600
<g style="font-size:1.12em">
<picture name="brown-clerk" x="150" y="490" width="150" height="150" /><text x="150" y="542" text-anchor="middle" font-weight="500">The night clerk</text><text x="150" y="588" style="fill:var(--quiet)" text-anchor="middle" hl="nn">No name needed</text>
<road y="425" from="250" to="465" data-at="h1-11.6" />
<g style="filter:grayscale(1) opacity(0.5)"><picture name="panda-manager" x="560" y="490" width="150" height="150" /></g><text x="560" y="542" text-anchor="middle" font-weight="500" style="fill:var(--quiet)" hl="sk">The supervisor</text>
<road y="425" from="655" to="870" data-at="h1-11.6" />
<g style="filter:grayscale(1) opacity(0.5)"><picture name="boss" x="970" y="490" width="150" height="150" /></g><text x="970" y="542" text-anchor="middle" font-weight="500" style="fill:var(--quiet)" hl="sk2">The manager</text>
<road curve="170 325 200 190 380 100 660 96" class="green" data-at="h1" />
<g data-at="h1!"><picture name="phone-tower" x="770" y="160" width="150" height="150" /><text x="770" y="212" text-anchor="middle" font-weight="500" hl="h1+1.5">Outside hotline</text></g>
<road curve="880 96 1060 96 1200 110 1290 190" class="green" data-at="h2" />
<g data-at="h2!"><picture name="board" x="1390" y="340" width="170" height="170" /><text x="1390" y="392" text-anchor="middle" font-weight="500" hl="h2+2">Audit committee</text><text x="1390" y="438" style="fill:var(--quiet)" text-anchor="middle">The chair</text></g>
</g>
--- @sep
# It has to end __@out outside the line of bosses__
[left 38]
image anonymous-drop-box 1:1 w=480
[right]
text Not separate, if it goes through
list
- @s1 (x) the person __@s1+0.5=yellow it is about__
- @s3 (x) somebody who __@s3+0.5=yellow reports to them__
```

So Bear needs [sw] a second way. The points of focus in [tsc] the trust services criteria call it [pf] a separate communication line, and you use it when the normal way [dw] doesn't work. [h1] Bear pays an outside company to run a hotline. The clerk can call it, and doesn't have to [nn] give a name. [h2] And the hotline sends every report straight to the chair of the audit committee. Look at who isn't on that path. [sk] The supervisor isn't, and neither is [ro] [sk2] the supervisor's manager. That's the whole idea. [sep] If the report has to go through [s1] the person that it's about, or through [s3] somebody who reports to them, it [out] isn't separate.

## Three ideas for a second way (try)

```screen
# Which ideas go __@rf around the supervisor__?
buckets h=200
- @v1 ![postbox] A box for notes
  - @v1b The supervisor // has __@v1b+0.5=line the key__
- @v2 ![envelope] An email address
  - @v2b It goes back to // __@v2b+0.5=line your supervisor__
- @v3 ![smartphone] A web form
  - @v3b It goes to the // __@v3b+0.5=line compliance officer__
big @wr Who __@wr+0.5 reads it first__?
--- @ans
# Only one of them __@on skips the supervisor__
table The idea | <Who reads it first | <Separate?
- @a1 A box for notes | <__@a1b=black The supervisor__ | <__@a1c=yellow No__
- @a2 An email address | <__@a2b=black The supervisor__ | <__@a2c=yellow No__
- @a3 A web form | <__@a3b=black The compliance officer__ | <__@a3c Yes__
big @ph It has to reach __@ph2 somebody outside that chain__
```

Say that Bear didn't have a hotline yet, and three people had ideas. [v1] One wants a box on the wall, for notes. [v1b] The supervisor has the key. [v2] One wants an email address, and [v2b] every message goes back to your own supervisor. [v3] And one wants a web form that [v3b] goes to the chief compliance officer, with no name on it. So [rf] ask the same thing about each one. [wr] Who reads it first? [pause 1.5] [ans] [a1] Who opens the box? [a1b] The supervisor [a1c] does. [a2] And who gets the email? [a2b] The supervisor, [a2c] again. [a3] The web form goes to [a3b] the compliance officer, so it's the only one that [a3c] [on] goes around. [ph] It doesn't have to be a phone. It has to reach [ph2] somebody outside that chain.

## A line that nobody knows about (know)

```screen
# A hotline only works if people __@kn know it__, and __@tr trust it__
[left 38]
image plan-booklet-readers 1:1 w=480
[right]
text In __@hbk+0.3=line the staff handbook__:
list numbers
- @p1 __@p1+0.5 Tell your supervisor__ first
- @p2 If you can't, __@p2+0.5 call the hotline__
- @p3 No name, and __@p3b no punishment__
big @k1 Common criterion CC2.2: // __@k1+1.5* internal communication__
--- @cli
# Clients never see the handbook
[left 38]
image store 1:1 w=480
[right]
text @q0 On __@q0+0.3=line a page of their own__:
list plain
- @q1 The portal __@q1+0.3 is down__
- @q2 Their data __@q2+0.5 got out__
- @q3 __@q3+0.5 Nobody is listening__
big @k2 Common criterion CC2.3: // __@k2+1.5* external communication__
```

Bear can have the best hotline in the world, and it's worth nothing if the clerk's never [kn] heard of it. So Bear has to tell people. For its own staff, it's in [hbk] the handbook. [p1] Start with your supervisor. [p2] If you can't, here's the hotline. [p3] You don't have to give your name, and [tr] [p3b] nobody may punish you for calling. [k1] That's {CC2.2|C C two point two}, internal communication. [cli] Clients never see that handbook. They need [q0] a page of their own, for when [q1] the portal's down, [q2] for when they think that their data got out, [q3] and for when nobody's listening. [k2] That's {CC2.3|C C two point three}, external communication. On the exam, look at who's being told.

## Five ways to report a problem (ways)

```screen
# Each way in is for __@df a different problem__
table The way in | <What it is for
- @u1 Service desk | <__@u1b Everyday problems__
- @u2 Security address | <__@u2b Something that looks like an attack__
- @u3 Hotline | <__@u3b Somebody who breaks the rules__
- @u4 Customers' contracts | <__@u4b How each side warns the other__
- @u5 Published policies | <__@u5b Which of these to use__
```

Most companies have more than one way in, so here's the whole list. [u1] There's a service desk, [u1b] for everyday problems. [u2] There's a security address, for anything that looks [u2b] like an attack. [u3] There's a hotline, for when somebody [u3b] breaks the rules. [u4] The contracts with customers say how [u4b] each side warns the other. [u5] And the published policies tell everybody [u5b] which one to use. Each of them is there for [df] a different problem, so don't expect one of them to do it all.

## Four ways to find out (check)

```screen
# Each test answers __@eq its own question__
table What you do | <What it tells you
- @t1 __@t1+0.3=line Read__ the handbook, and the clients' page | <__@t1b Are people told?__
- @t2 __@t2+0.3=line Ask__ who gets the reports, and __@t2w=line watch__ | <__@t2b Is somebody there?__
- @t3 __@t3+0.8=line Follow__ some reports to the end | <__@t3b Did they arrive?__ __@t3c Was it fixed?__
- @t4 __@t4+0.3=line Read the log__ of the hotline | <__@t4b What happened to each call?__
--- @lg
# The night clerk __@g0 did call__
[left 34]
image logbook 1:1 w=420
[right]
table The hotline's log | <
- @g1 June 3, 2:40 a.m. | <__@g1+1 Signed, not reviewed__
- @g2 June 3, 9 a.m. | <__@g2+1 The chair has it__
- @g3 June 11 | <__@g3+1.5=yellow Nine more nights__
- @g4 June 28 | <__@g4+1.5 New supervisor, // two signatures__
big @wk That time, __@wk+0.3* the line worked__
```

Now you're the service auditor. How do you test all this? [t1] You read what people were given. That shows that [t1b] they were told. [t2] You ask who gets the reports, [t2w] and you watch [t2b] them take one. [t3] You pick some reports, and follow each one to the end. Did it [t3b] get to the right person, and did the thing [t3c] get fixed? [t4] And you read [eq] the hotline's log. [t4b] [lg] Here's Bear's, for June. [g1] At 2:40 in the morning, [g0] somebody calls. [g2] By nine, the chair of the audit committee has it. [g3] A week later, internal audit finds nine more nights like that one. [g4] And by the end of June, there's a new supervisor, and it takes two signatures. So that time, at least, [wk] the line worked.

## The client's report went missing (missing)

```screen
# It was fixed, and __@nw=yellow nobody wrote it down__
[left 38]
image unplugged 1:1 w=440
[right]
table What the records say | <
- @m0 Operations | <__@m0b=black Fixed__
- @m1 The incident log | <__@m1b=yellow Nothing__
- @m2 Credits, August 14 | <((@m2b 300 clients))
--- @m3
# The draft only says __@lo what the log says__
[left 38]
image owner-writes-the-story 1:1 w=480
[right]
text @m3b It was written __@m3b+0.3=yellow from the log alone__
text @m4 A significant failure // to __@m4+1 keep a promise__?
big @m4b Description criterion DC4: // __@m4b+1.5 it has to be in there__
--- @tp
# A complaint has __@tp+0.3 two places to go__
cards h=250
- @fx ![tool-cabinet] __@fx+0.3 Somebody fixes it__
- @wd ![logbook] __@wd+0.3 Somebody writes it down__
```

But go back to the first one, the client who couldn't get into the portal. That looked fine, too. [m0] Operations [m0b] fixed it. So you look for it in Bear's [m1] incident log. And there's [m1b] nothing. Then you look at what Bear paid back to its clients this year. [m2] [m2b] Three hundred of them got a credit for August 14. The service line heard about it, and operations fixed it, and [nw] nobody told the person who keeps the log. [m3] That's a problem for the description, because management wrote its draft [m3b] from that log, and from [lo] nothing else. [m4] If the outage was a significant failure to keep Bear's promise, [m4b] {DC4|D C four} says that it has to be in there. [tp] So a complaint has two places to go. [fx] Somebody has to fix it, [wd] and somebody has to write it down.

## Papers that give it away (give)

```screen
# Some papers show __@hd what the log left out__
buckets h=190
- @e1 ![receipts] Credits and tickets
  - @e1b An outage that was // __@e1b+1.5 never called an incident__
- @e2 ![board] Board minutes
  - @e2b __@e2b+0.3 A new platform__, // or __@e2c a new vendor__
--- @e3
# Two more that the company cannot __@hide=yellow easily hide__
buckets h=190
- @e3 ![letter] Letters with a regulator
  - @e3b An incident that __@e3b+0.5 the law // makes it report__
- @e4 ![check] The list of who got paid
  - @e4b A vendor that is // __@e4b+0.5 not on the vendor list__
big @wy Not in the description? __@wy+0.5=yellow Ask why__
```

Those credits are one kind of paper that shows [hd] what a log left out. There are more, and a good auditor reads them. [e1] Credits, and customers' tickets, show an outage that [e1b] nobody called an incident. [e2] The minutes of the board's meetings show the big decisions: [e2b] a new platform, [e2c] or a new vendor. [e3] Letters to and from a regulator show an incident that [e3b] the law makes the company report. [hide] [e4] And the list of who got paid shows [e4b] a vendor that isn't on the vendor list. Each one tells you what the description should say. [wy] If it isn't in there, you ask why.

## Where a good draft gets its facts (process)

```screen
# For each fact, __@as ask the people who know__
table What the draft says | <Who knows
- @f1 __@f1+0.3=line Promises__ | <__@f1b The contracts__, and __@f1c the lawyers__
- @f2 __@f2+0.3=line Incidents__ | <__@f2b The log__ and __@f2s the security team__, // plus __@f2c the service line, and billing__
- @f3 __@f3+0.3=line Changes__ | <__@f3b The change records__
- @f5 __@f5+0.8=line Controls__ | <__@f5b The person who does them__
--- @f6
# Then somebody else __@f6b reads the draft__
[left 38]
image same-plan-new-year 1:1 w=480
[right]
text @f6 Somebody who __@f6+0.5=line did not write it__, // before management __@f6c signs__
big @f7 Just like last year's, // with __@f7+1.5=yellow new dates__?
text @f8 Then what is missing // is __@f8b=yellow whatever is new__
```

So how should Bear have written that draft? It goes to [as] the people who know. [f1] For the promises, that's [f1b] the contracts, and [f1c] the lawyers. [f2] For the incidents, it's [f2b] the log and [f2s] the security team, but this year has shown Bear that [f2c] the service line and billing know some things, too. [f3] The changes are in [f3b] the change records. [f5] And if you want to know how a control works, ask [f5b] the person who does it. [f6] Then somebody who didn't write the draft [f6b] reads it, before management [f6c] signs. [f7] And be careful if a draft looks just like last year's, with new dates on it. [f8] Whatever's new this year [f8b] is what's missing.

## The way a complaint should go (recap)

```screen
# Follow a complaint __@rc from the first word to the last__
recap
- @r1 :megaphone: People know | @r1b How to report a problem, __@r1b+0.3* inside and outside__
- @r2 :phone: A second way | @r2b For when __@r2b+0.5* the first one fails__
- @r3 :corner-up-right: Around the boss | @r3b It ends with somebody __@r3b+0.5* outside that chain__
- @r4 :search-check: Your tests | @r4b __@r4b+0.3* Read, ask, follow__, and read the log
- @r5 :pencil-line: Fixed, and written down | @r5b The description __@r5b+0.5* needs the record__
```

So follow a complaint [rc] from the first word to the last. [r1] People have to know how to report a problem, [r1b] inside the company and outside it. [r2] They need a second way, [r2b] for when the first one fails. [r3] That way has to go around the boss, [r3b] and end with somebody outside that chain. [r4] You test it. [r4b] You read, you ask, you follow some reports to the end, and you read the log. [r5] And it isn't enough that the problem gets fixed. [r5b] It has to be written down, or the description will leave it out.

## Where to go next (outro)

[links] So for every complaint, ask who hears it, who fixes it, who writes it down, and which way it goes if the boss is the problem. [pause 0.8] [next] You've now seen a few of the description criteria at work. In the next video, we'll go through all nine, one at a time.
