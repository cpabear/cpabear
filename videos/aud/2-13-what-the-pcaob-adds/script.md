---
number: 2.13
title: What the PCAOB adds
subtitle: Tax services, approval in advance, and integrity
bear: pie
voice: Reece
spoken: shine
links: SEC, PCAOB, and Other Independence Rules: the chapter, practice questions, and a simulation
---

## Rules on top of rules (hook)

```screen
# The __@ti1* PCAOB__ has rules of its own
[left 38]
image pcaob-board 1:1 w=480
[right]
big @pc Public Company Accounting // Oversight Board
list plain
- @p1 It watches the auditors // of __@p1b public companies__
- @p2 Its rules come __@p2b on top of__ // the AICPA's and the SEC's
--- @qq
# Most of its rules ask __@qq1* one question__
big @qq2 What can we do for a client, __@qq3 besides the audit__?
cards h=210
- @qq4 ![tax-return] __@qq4+0.2 Its taxes?__
- @qq5 ![boss] __@qq5+0.2 Its boss's taxes?__
- @qq6 ![scale] __@qq6+0.2 And are we honest?__
--- @gt
# Our client is __@g1 Grizzly Tech Corp.__
[left 38]
image office 1:1 w=480
[right]
big @g2 It makes sensors
list plain
- @g3 People can buy __@g3b its shares__
- @g4 So for an auditor, it is __@g4b* an issuer__
- @g5 Our firm is __@g5b Bear Partners LLP__
```

When you audit a public company, [ti1] the PCAOB has some rules of its own for you. [pc] That's the Public Company Accounting Oversight Board. [p1] It watches the auditors of [p1b] public companies. [p2] Its rules come [p2b] on top of the AICPA's and the SEC's. [qq] Most of them ask [qq1] one question. [qq2] What can we do for a client, [qq3] besides the audit? [qq4] Can we help with its taxes? [qq5] Can we help the boss with a personal tax return? [qq6] And there's one more rule, about being honest. [gt] Our client is [g1] Grizzly Tech. [g2] It makes sensors, [g3] and anybody can buy [g3b] its shares. [g4] So it's what we call [g4b] an issuer. [g5] And we work for its auditor, [g5b] Bear Partners. [title] In this video, we'll look at [jobs] four tax jobs, [deals] the tax deals we can't touch, and [phone] why there's a rule about the boss's own taxes. We'll see [people] whom that rule covers, and [clock] what happens if somebody is new. Then there's [committee] what we tell the audit committee, and [honest] a new rule about honesty.

## Four tax jobs (jobs)

```screen
# Can we do tax work __@j0 for Grizzly Tech Corp.__?
[left 38]
image tax-return 1:1 w=490
[right]
big @j1 The SEC bans nine services
list plain
- @j2 Tax work is __@j2b* not one of them__
- @j3 So it is allowed, __@j3b if the // audit committee agrees first__
- @j4 But the PCAOB __@j4b=yellow bans some of it__
--- @fo
# Grizzly Tech Corp. wants __@f0 four things__
table The job | Our fee
- @f1 Its tax return | __@f1b $120,000__, whatever happens
- @f2 A tax credit for research | __@f2b=yellow 15% of what it saves__
- @f3 A deal from the IRS's list | $50,000
- @f4 A tax plan that we thought of | $80,000
--- @cf
# What is wrong with __@c0 15% of the savings__?
columns h=330 max=52000 $
- @c1 gray It saves $100,000 | 15000
- @c2 green It saves $300,000 | 45000
text @c2b The more it saves, __@c2c the more we get__
--- @cn
# The PCAOB bans __@cn1=yellow a contingent fee__
[left 38]
image coins 1:1 w=480
[right]
big @c3 It depends on __@c3b the result__
list plain
- @c3c So we want __@c3d=yellow what the client wants__
- @c4 It is banned, __@c4b=yellow even if the // audit committee says yes__
- @c5 The SEC __@c5b bans it, too__
```

Can we do tax work [j0] for Grizzly Tech? [j1] The SEC has a list of nine services that we can't sell to it. [j2] Tax work [j2b] isn't on that list. [j3] So we can do it, [j3b] if the audit committee agrees first. That's a small group of its board members. [j4] But the PCAOB [j4b] bans some of it. [fo] Grizzly Tech asks us [f0] for four things. [f1] First, its tax return, for [f1b] $120,000, whatever happens. That's fine, once the committee agrees. [f2] Second, help with a tax credit for research. We'd get [f2b] 15% of what it saves. Third is [f3] a deal from a list that the IRS keeps. And fourth, [f4] a tax plan that we thought of ourselves. [cf] Let's take the 15% first. [c0] What's wrong with that? [c1] If it saves $100,000, we get $15,000. [c2] If it saves $300,000, we get $45,000. [c2b] The more it saves, [c2c] the more we get. [cn] That's called [cn1] a contingent fee. [c3] It depends on [c3b] the result. [c3c] So now, we want [c3d] what the client wants. The PCAOB bans that with an audit client, [c4] and it's banned [c4b] even if the committee says yes. [c5] The SEC [c5b] bans it, too.

## Deals we can't touch (deals)

```screen
# Two deals that are __@d0=yellow always out__
buckets h=230
- @d1 ![tax-shelter] __@d1+0.2 A listed deal__
  - @d2 The IRS has a list of deals
  - @d3 It calls them __@d3b=yellow tax avoidance__
- @d4 ![whispered-merger] __@d4+0.2 A confidential deal__
  - @d5 The client pays for the idea
  - @d6 It has to __@d6b=yellow keep it secret__
--- @dn
# With those, there are __@dn1=yellow three things we can't do__
cards h=230
- @d7 ![brochure] __@d7+0.2 Sell one__ ;; "Here's an idea for you"
- @d8 ![plan] __@d8+0.2 Plan one__ ;; Work out how to do it
- @d9 ![letter] __@d9+0.2 Say that it works__ ;; Even in a letter that __@d9b defends it__
--- @ow
# What about __@o0 our own tax plan__?
fork
- @o1 Did __@o1b we suggest it__ first? | @o1n No > Not this rule
- @o2 Is avoiding tax __@o2b a significant purpose__? | @o2n No > Not this rule
- @o3 Is it __@o3b more likely than not__ to be allowed? | @o3n No > __@o3c=yellow Banned__
- @o4 (end) __@o4b* Allowed__, if the committee agrees
--- @rs
# So that is __@r0 one yes, two nos, and a maybe__
table The job | Can we do it?
- @r1 Its tax return | __@r1b* Yes__
- @r2 A tax credit for 15% of the savings | __@r2b=yellow No__
- @r3 A deal from the IRS's list | __@r3b=yellow No__
- @r4 A tax plan that we thought of | __@r4b* Yes, if__ it is more likely than not
small @r5 For both of the yeses, the __@r5b audit committee agrees first__
```

Now the third job, the deal from the list. Two kinds of deals are [d0] always out. [d1] One is a listed deal. [d2] The IRS keeps a list of deals, [d3] and it calls them [d3b] tax avoidance. [d4] The other is a confidential deal. [d5] The client pays somebody for the idea, [d6] and it has to [d6b] keep the idea secret. Why would it have to be secret? That's a bad sign. [dn] With deals like those, there are [dn1] three things we can't do. [d7] We can't sell one, so we can't go to the client and say, "Here's an idea for you." [d8] We can't help plan one. [d9] And we can't write an opinion [d9b] that defends one. [ow] The fourth job is [o0] our own plan. It's not on the list, and it's not secret. So ask three questions. [o1] Did we [o1b] suggest it first? [o1n] If not, this rule doesn't apply. But we did. [o2] Is avoiding tax [o2b] a significant purpose? So is it a big reason for the plan? [o2n] If not, we're fine. But it is. [o3] So is it at least [o3b] more likely than not that the tax law allows it? So more than half. [o3n] If not, it's an aggressive deal, and it's [o3c] banned. [o4] If so, it's [o4b] allowed, once the committee agrees. [rs] So here's [r0] where we are. [r1] The tax return: [r1b] yes. That's normal work, for a fixed fee. [r2] The 15% job: [r2b] no. That's a contingent fee. [r3] The listed deal: [r3b] no. [r4] And our own plan: [r4b] yes, if it's more likely than not. [r5] But for both of those, [r5b] the committee has to agree first.

## The phone company's bosses (phone)

```screen
# Sprint's auditor also gave __@s0 its bosses__ tax advice
[left 38]
image phone-tower 1:1 w=480
[right]
big @s1 Sprint was a large phone company
list plain
- @s2 Its auditor suggested // __@s2b=yellow tax shelters__ to its two top people
- @s3 They were for __@s3b their own taxes__
small @s1 Las Vegas Sun, October 15, 2003; Accounting Today, October 16, 2003
--- @sb
# What happened __@s4 in 2003__?
list numbers
- @s5 Both of them __@s5b left the company__
- @s6 __@s6b 38%__ of the shareholders // voted against the auditor
- @s7 The audit committee __@s7b* chose a new auditor__
text @s9 Could the auditor still __@s9b=yellow question those two people__?
text @s8 In 2005, the PCAOB wrote __@s8b its tax rules__
```

There's one more kind of tax work to worry about. It isn't for the company. It's for the people who run it. [s1] Sprint was a large American phone company. And its auditor was giving tax advice to [s0] the bosses, too. [s2] It suggested [s2b] tax shelters to the two top people, [s3] for [s3b] their own taxes, on their own stock options. Then the IRS started to look at them. [sb] In 2003, [s4] it all came out. [s5] Both of them [s5b] left the company. [s6] At the yearly meeting, [s6b] 38% of the shareholders voted against the auditor. And that fall, [s7] the audit committee [s7b] chose a new one. Think about it. [s9] How do you [s9b] question somebody's numbers, when you're also helping with that person's own taxes? [s8] In 2005, the PCAOB wrote [s8b] its tax rules.

## Whose tax return is out? (people)

```screen
# It's a __@e0* financial reporting oversight role__
[left 38]
image boss 1:1 w=470
[right]
big @e1 A job with __@e1b influence over the statements__
list plain
- @e2 The CEO, the CFO, __@e2b the controller__
- @e3 Their husband or wife, // and __@e3b their dependents__, too
- @e4 The PCAOB lets us do __@e4b=yellow no tax work // for them__, even if the committee agrees
--- @wh
# Who can come to us __@w0 for a tax return__?
table Who? | Can we do it?
- @w1 The controller's wife | __@w1b=yellow No__: immediate family
- @w2 The manager of a factory | __@w2b* Yes__: no influence
- @w3 Somebody who is only on the board | __@w3b* Yes__: __@w3c only a director__
--- @sm
# What about a small company __@sm1 that it owns__?
[left 38]
image warehouse 1:1 w=480
[right]
big @w4 That company's CFO wants a tax return
list
- (v@w4b) @w4b Yes, if the small company // __@w4c* is not material__ to the whole group
- (v@w5) @w5 Yes, if __@w5b* another firm audits__ it
- (x@w6) @w6 No, if __@w6b=yellow neither one is true__
```

The rule is about people in [e0] a financial reporting oversight role. [e1] That's a job with [e1b] influence over the statements. [e2] The CEO has one. So do the CFO and [e2b] the controller. [e3] And it covers their husband or wife, and [e3b] their dependents. [e4] The PCAOB lets us do [e4b] no tax work for them, even if the committee agrees. So who can come to us [wh] [w0] for a tax return? [w1] The controller's wife? [w1b] No. She's immediate family. [w2] The manager of a factory? [w2b] Yes. That job has no influence over the statements. [w3] What about somebody who sits on the board, and does nothing else there? [w3b] Yes. There's an exception for people who are [w3c] only directors. [sm] There's one more exception. Say that Grizzly Tech owns [sm1] a small company. [w4] And that company's CFO wants help with a tax return. [w4b] We can do it if the small company [w4c] isn't material to the whole group. [w5] We can also do it if [w5b] another firm audits the small company. [w6] If [w6b] neither one is true, the answer's no.

## The new CFO (clock)

```screen
# Somebody gets __@k0 a new job__
[left 38]
image signing 1:1 w=480
[right]
big @k1 Meet Ruth
list plain
- @k2 We were already doing // __@k2b her own tax return__
- @k3 On May 1, Grizzly Tech Corp. // __@k3b hires her as its CFO__
- @k4 Do we have to __@k4b=yellow stop today__?
--- @tl
# The PCAOB gives us __@l0* 180 days__
timeline 0..260 pad=0
- @l1 14 w=240 April 1 ;; __@l1b She signs__
- @l2 44 ^ w=300 April 20 ;; __@l2b We start__
- @l3 62 w=220 May 1 ;; New CFO
- @l4 240 w=240 __@l4b* October 28__ ;; The last day
- @l5 span green 62..240 180 days
--- @th
# Change __@h0 one date__, and it breaks
table What happened | Can we finish it?
- @h1 Signed April 1, started April 20, done October 10 | __@h1b* Yes__
- @h2 We talked in April, and she signed May 12 | __@h2b=yellow No__: too late to start
- @h3 Signed April 1, started April 20, done November 9 | __@h3b=yellow No__: after October 28
text @h4 And next year's return? __@h4b=yellow No__, she is the CFO now
```

But people change jobs. [k0] What happens then? [k1] This is Ruth. [k2] We were already working on [k2b] her own tax return. Then, on May 1, [k3] Grizzly Tech [k3b] hires her as its CFO. [k4] Do we have to [k4b] stop today? No. [tl] The PCAOB gives us [l0] 180 days to finish. [l1] On April 1, [l1b] she signed our letter. [l2] On April 20, [l2b] we started the real work. So the job was already in process [l3] when she became the CFO. [l5] Count 180 days from there, [l4] and our last day is [l4b] October 28. [th] But change [h0] one date, and it breaks. [h1] We finish on October 10? [h1b] Yes. That's in time. [h2] What if we only talked about it in April, and she signed on May 12? [h2b] No. Talking isn't enough. She has to have signed, and we have to have started. [h3] And what if we finish on November 9? [h3b] No. That's after October 28. [h4] How about next year's return? [h4b] No, because she's the CFO now.

## What the committee hears (committee)

```screen
# Before the committee can __@m0 agree to tax work__
svg h=420
<trail y="200" stops="m1 260, m3 840, m5 1420" />
<picture name="letter-desk" x="260" y="200" width="250" height="230" data-at="m1" />
<text x="260" y="375" text-anchor="middle" data-at="m1" hl="m2">Write it down</text>
<picture name="board" x="840" y="200" width="280" height="230" data-at="m3" />
<text x="840" y="375" text-anchor="middle" data-at="m3" hl="m4">Talk about it</text>
<picture name="notes" x="1420" y="200" width="230" height="230" data-at="m5" />
<text x="1420" y="375" text-anchor="middle" data-at="m5" hl="m6*">Keep a record</text>
--- @wr
# What do we __@n0 put in writing__?
table | Tax work | Internal control work
- @n1 What the work is | __@n1b Yes__ | __@n1c Yes__
- @n2 The fee | __@n2b* Yes__ | __@n2c=yellow No__
- @n3 Side deals, such as a fee for a referral | __@n3b* Yes__ | __@n3c=yellow No__
small @n5 Both of them have __@n5b the same three steps__
--- @yr
# And the audit itself has __@y0 a letter__
[left 38]
image letter 1:1 w=480
[right]
big @y1 Before we take the job, // and __@y1b* every year__ after that
list plain
- @y2 We list anything that // could __@y2b hurt our independence__
- @y3 We __@y3b talk about it__ with the committee
- @y4 Every year, we write // that we __@y4b* are independent__
```

Back to Grizzly Tech's audit committee. Before it can [m0] agree to tax work, we take three steps. [m1] First, we [m2] describe the work in writing. [m3] Second, we [m4] talk with them about it. Could this job hurt our independence? [m5] And third, we [m6] keep a record of that talk. [wr] So what do we [n0] put in writing? [n1] For tax work, we say [n1b] what the work is, [n2] and [n2b] what it costs. [n3] We also say if there's a side deal, like [n3b] a fee for sending the client to somebody. What about work on the company's internal control? [n5] It has [n5b] the same three steps, but only [n1c] the work itself has to be in writing. [n2c] The fee doesn't, [n3c] and neither do side deals. [yr] There's also [y0] a letter about the audit itself. [y1] We send it before we take the job, and [y1b] every year after that. [y2] We list anything that [y2b] could hurt our independence, like an old partner of ours who works there now. [y3] We [y3b] talk about it with the committee. [y4] And every year, we write that we [y4b] are independent.

## A rule about honesty (honest)

```screen
# __@a0* EI 1000__ is the PCAOB's rule about honesty
[left 38]
image scale 1:1 w=470
[right]
big @a1 Integrity and Objectivity
list plain
- @a2 New since __@a2b December 15, 2026__
- @a3 For the __@a3b firm__, and for // __@a3c everybody on its public audits__
- @a4 Be honest, be fair, // and __@a4b make up your own mind__
--- @jo
# Jonas __@b0=yellow leaves something out__
doc Slides for the audit committee ;; Grizzly Tech Corp., Year 2
- @b1 What we tested | __@b1b Sales, cash, inventory__
- @b2 What we found | __@b2b Two small mistakes__
text @b3 Not on the slides: a __@b3b=yellow* $600,000 fight about sales__
--- @tr
# Every word is true. Is it __@tr1 honest__?
[left 38]
image eraser 1:1 w=480
[right]
big @b4 No, it __@b4b=yellow* misleads the committee__
list plain
- @b5 They would want to know // about __@b5b $600,000__
- @b6 Leaving it out can be // as bad as __@b6b=yellow saying something false__
--- @kn
# How can you __@x0=yellow break it__?
buckets h=200
- @x1 ![signing] __@x1+0.2 Knowingly__
  - @x2 You sign a paper // that you know __@x2b=yellow is wrong__
- @x3 ![covered-eyes] __@x3+0.2 Recklessly__
  - @x4 You see that it may be wrong, // and you __@x4b=yellow don't check__
text @x5 Could you fix it, and you don't? __@x5b=yellow* That breaks it, too__
--- @hi
# What if __@q0 Jonas's boss__ told him to leave it out?
list numbers
- @q1 He __@q1b checks the rules__
- @q2 He tells __@q2b* somebody higher__ in the firm ;; And he __@q2c writes it down__
- @q3 Does he have to __@q3b tell somebody outside__?
- @q4 Does he __@q4b still want to work there__?
```

The last thing that the PCAOB adds is a rule about honesty. [a0] It's called {EI|E I} 1000, [a1] and its title is Integrity and Objectivity. [a2] It's new since [a2b] December 15, 2026. [a3] It's for [a3b] the whole firm, and [a3c] everybody who works on its public audits. [a4] Be honest, be fair, and [a4b] make up your own mind. [jo] Here's how somebody breaks it. Jonas is a manager at our firm. He makes the slides for the audit committee. [b1] He says [b1b] what we tested, [b2] and [b2b] the two small mistakes that we found. [b3] But we've also had [b3b] a $600,000 fight with the CFO about sales. [b0] Jonas leaves it out, because he doesn't want to delay the report. [tr] Every word on his slides is true. So is he being [tr1] honest? [b4] No. He [b4b] misleads the committee. [b5] They'd want to know about [b5b] $600,000. [b6] And leaving something out can be just as bad as [b6b] saying something false. [kn] There are [x0] two ways to break this rule. [x1] One is knowingly. [x2] You sign something that [x2b] you know is wrong. [x3] The other is recklessly. [x4] You see that it may be wrong, and you [x4b] don't check. [x5] And if you have the power to correct a false paper, and you don't, [x5b] that breaks it, too. [hi] What if [q0] his boss told him to leave it out? [q1] Jonas [q1b] checks the rules first. [q2] If his boss is wrong, he goes to [q2b] somebody higher in the firm, [q2c] and he writes it down. [q3] If nobody fixes it, he asks if he has to [q3b] tell somebody outside, like the audit committee. [q4] And he asks if he [q4b] still wants to work there.

## Before you go (recap)

```screen
# What the PCAOB adds
recap
- @r1 :percent: The fee | __@r1b=yellow* Never a share__ of the result
- @r2 :ban: Tax deals | Not listed, secret, or __@r2b* aggressive__
- @r3 :user: Personal returns | Not for the people // __@r3b* over the statements__
- @r4 :clock: A new CFO | __@r4b* 180 days__, if the work had begun
- @r5 :mail: The committee | Write it, talk about it, __@r5b* keep a record__
- @r6 :scale: EI 1000 | No __@r6b* misleading__, even by leaving out
```

So here's what the PCAOB adds. [r1] Our fee is [r1b] never a share of the result. [r2] We stay away from tax deals that are listed, secret, or [r2b] aggressive. [r3] We don't do personal tax work for the people with influence [r3b] over the statements, or their families. [r4] If somebody's new in that job, we have [r4b] 180 days to finish work that had already begun. [r5] Before the committee agrees to tax work, we write it, talk about it, and [r5b] keep a record. [r6] And we don't [r6b] mislead anybody, even by leaving something out.

## Where to go next (outro)

[links] Most of this comes down to one thing. The people who read the audit have to be able to trust us. [next] Next, we'll leave public companies. We'll audit a county, and then a company's savings plan, and see whose independence rules we follow there.
