---
number: 6.4
title: A robot, a setting, // or somebody else?
subtitle: Three ways to fix it, compared over three years
bear: scale
spoken: shine
---

## Three pitches (hook)

```screen
# __@thr Three ways__ to get __@by less work by hand__
cards h=260
- @q1 ![robot] __@q1b Buy a robot__ ;; A piece of software
- @q2 ![monitor] __@q2b Change a setting__ ;; In the system you own
- @q3 ![handshake] __@q3b Pay somebody else__ ;; Another company
--- @dem
# The robot always looks __@gr great in the demo__
[left 42]
image robot-test 1:1 w=480
[right]
big @p1 It's only __@p1b a piece of software__
list
- (v@d1) It __@d1b opens__ the invoice
- (v@d2) It __@d2b reads__ the screen
- (v@d3) It __@d3b clicks__ the buttons
--- @help
# By hand, the work costs __@cost $132,000__ a year
[left 40]
image filing-pile 1:1 w=440
[right]
table Polar Inc., in one year |
- @n18 Invoices | ((@n18b 18,000))
- @n33 Hours to type and match them | ((@n33b 3,300))
- (total) @cost At $40 an hour | ((@cost+0.5 $132,000))
--- @more
# But __@two two more people__ are waiting outside
[left 42]
image consultant 1:1 w=480
[right]
big @p2 "You __@p2b already own__ a system // that can do this"
big @p3 "Just __@p3b send your invoices__ to us"
```

When a company wants [by] less work done by hand, it has [thr] three choices. [q1] It can [q1b] buy a software robot. [q2] It can [q2b] change a setting in the system that it already has. [q3] Or it can [q3b] pay another company to do the work. [pause 0.8] [dem] The robot always looks [gr] great in the demo. [p1] It's only [p1b] a piece of software, but [d1] it [d1b] opens the invoice, [d2] [d2b] reads the screen, [d3] [d3b] clicks the buttons, and never takes a day off. [help] And Polar Inc. could use the help. [n18] Typing in [n18b] 18,000 invoices a year, and matching each one by hand, [n33] takes [n33b] 3,300 hours. [cost] That's $132,000. [more] But [two] two more people are waiting outside. [p2] One says that the system Polar [p2b] already owns can do this, if somebody sets it up. [p3] The other says, just [p3b] send your invoices to us. [title] In this video, we'll work out what each one [years] saves over three years. And we'll look at which [controls] control each one changes, because every one of them changes something.

## First, throw something out (first)

```screen
# Could a robot fill in __@sp the spreadsheet__?
[left 42]
image spreadsheet 1:1 w=440
[right]
text @ty Clerks type every invoice into it, // and __@ty2=yellow nobody else looks__
list
- (v@img) It would be __@f1 fast__
- (v@f2) It would be __@f2b perfect__
- (x@f3) And nobody __@f3b=yellow would read it__
text @f4 Just a useless step, __@f4b faster__
--- @bef
# Before you buy anything, look at __@ea each step__
[left 42]
image remove-a-step 1:1 w=480
[right]
list numbers
- @e1 Is it a control? __@e1b Keep it__
- @e2 Does nobody use it? __@e2b Throw it out__
- @e3 Then __@e3b* automate what's left__
```

Remember [sp] the spreadsheet from the last video? [ty] The clerk types every invoice into it, and [ty2] nobody else ever looks. So could a robot fill that in? [img] Sure. It'd be [f1] fast, [f2] it'd be [f2b] perfect, and [f3] still [f3b] nobody would read it. [f4] If you automate a step that nobody needs, you just get it [f4b] faster. [bef] So before you buy anything, look at [ea] each step. [e1] Is it a control? Then you [e1b] keep it. [e2] If it isn't, and nobody uses it, [e2b] throw it out. [e3] And then you [e3b] automate what's left.

## What each one costs (year)

```screen
# What's left takes __@el 11 minutes__ an invoice
[left 40]
image invoice-keying-clerk 1:1 w=440
[right]
table By hand, as the manual says | Minutes
- @a0 Type in the invoice | ((@a0b 5))
- @a6 Match it | ((@a6b 6))
- (total) @el An invoice | 11
--- @rob
# __@rpa Robotic process automation (RPA)__ does the matching
[left 42]
image robot-matches-invoices 1:1 w=480
[right]
list
- (v@a1) It matches ((@a1p 85%)) of them
- (x@lf1) A person still __@lf1b=yellow types in__ every invoice
- (x@lf2) A person still __@lf2b=yellow sorts out__ the rest
--- @a1b
# With the robot: __@a1d* $82,800__ a year
bridge h=430 $
- @a1b (start) Clerk time | ((@a1b+0.6 70,800))
- @a1c The robot's fee | ((@a1c+0.5 +12,000))
- @a1d (total) A year | ((@a1d+0.5 82,800))
--- @a2
# The setting __@mo does more__, and it isn't free
[left 42]
image straight-through-invoice 1:1 w=480
[right]
list
- (v@b1) It __@b1b reads__ the invoice by itself
- (v@b2) It __@b2b matches__ it
- (x@b3) A clerk checks it for ((@b3b 1 minute))
- (x@b4) And sorts out __@b4b the same exceptions__
--- @a2b
# With the setting: __@a2d* $40,800__ a year
bridge h=430 $
- @a2b (start) Clerk time | ((@a2b+0.6 22,800))
- @a2c One more part // of the system | ((@a2c+0.5 +18,000))
- @a2d (total) A year | ((@a2d+0.5 40,800))
--- @a3
# With __@ou outsourcing__: __@a3d* $81,600__ a year
[left 34]
image office 1:1 w=400
text @fo ((@fo+0.4 $4)) an invoice
[right]
bridge h=430 $
- @a3c (start) The other // company | ((@a3c+0.5 72,000))
- @a3b Polar Inc.'s // own checks | ((@a3e +9,600))
- @a3d (total) A year | ((@a3d+0.5 81,600))
```

So here's what's left. By hand, the way the manual says to do it, [a0] it's [a0b] 5 minutes to type in an invoice, [a6] and [a6b] 6 [el] to match it. [rob] Now, the robot. The exam calls this [rpa] robotic process automation, or RPA. [a1] It does the matching, and it gets [a1p] 85 percent of them. [lf1] But somebody still [lf1b] types in every invoice, [lf2] and somebody still [lf2b] sorts out the ones that don't match. [a1b] That's $70,800 of clerk time. [a1c] The robot is $12,000 a year, [a1d] so it's $82,800.

[a2] The setting [mo] does more. It isn't free, because Polar has to pay for one more part of its system. But that part [b1] [b1b] reads the invoice by itself, and then [b2] [b2b] matches it. [b3] A clerk only checks it for [b3b] a minute, and [b4] sorts out [b4b] the same exceptions. [a2b] That's $22,800 of clerk time, [a2c] and $18,000 for the system, [a2d] or $40,800. [a3] And then there's [ou] outsourcing. The other company charges [fo] $4 an invoice. [a3c] That's $72,000. [a3b] But Polar still looks after the exceptions, the vendor file, and that company's control report, [a3e] [a3d] so it's $81,600.

## Three years of it (years)

```screen
# Each one costs something __@uf up front__, and then every year
svg h=600 w=1680
<g data-at="y0" data-fx="fade"><rect x="85" y="357.4" width="210" height="139.6" fill="var(--building)" /><rect x="85" y="214.8" width="210" height="139.6" fill="var(--building)" /><rect x="85" y="72.2" width="210" height="139.6" fill="var(--building)" /><text x="190" y="53.2" text-anchor="middle" font-weight="500" ring="y0+0.5">$396,000</text><text x="190" y="552" text-anchor="middle" font-weight="500">By hand</text></g>
<g data-at="y0" data-fx="fade"><path d="M311 72H1680" stroke="var(--ahead)" stroke-width="4" stroke-dasharray="14 12" fill="none" /></g>
<g data-at="y1" data-fx="fade"><rect x="505" y="475.8" width="210" height="21.2" fill="var(--text)" /><rect x="505" y="385.3" width="210" height="87.6" fill="var(--building)" /><rect x="505" y="294.7" width="210" height="87.6" fill="var(--building)" /><rect x="505" y="204.1" width="210" height="87.6" fill="var(--building)" /><text x="610" y="185.1" text-anchor="middle" font-weight="500" ring="y1t">$268,400</text><text x="610" y="552" text-anchor="middle" font-weight="500">Robot</text></g>
<g data-at="y1" data-fx="fade"><text x="610" y="598" text-anchor="middle" class="sm" hl="y1+0.8">$20,000 to start</text></g>
<g data-at="n1" data-fx="fade"><path d="M459 80V137" stroke="var(--green)" stroke-width="8" /><text x="483" y="118" class="sm" hl="n1+0.5">$127,600 ahead</text></g>
<g data-at="y2" data-fx="fade"><rect x="925" y="454.7" width="210" height="42.3" fill="var(--text)" /><rect x="925" y="408.5" width="210" height="43.1" fill="var(--building)" /><rect x="925" y="362.4" width="210" height="43.1" fill="var(--building)" /><rect x="925" y="316.2" width="210" height="43.1" fill="var(--building)" /><text x="1030" y="297.2" text-anchor="middle" font-weight="500" ring="y2t">$162,400</text><text x="1030" y="552" text-anchor="middle" font-weight="500">Setting</text></g>
<g data-at="y2" data-fx="fade"><text x="1030" y="598" text-anchor="middle" class="sm" hl="y2+1.5">$40,000 to start</text></g>
<g data-at="n2" data-fx="fade"><path d="M879 80V249" stroke="var(--green)" stroke-width="8" /><text x="903" y="118" class="sm" hl="n2+0.5">$233,600 ahead</text></g>
<g data-at="y3" data-fx="fade"><rect x="1345" y="481.1" width="210" height="15.9" fill="var(--text)" /><rect x="1345" y="391.8" width="210" height="86.3" fill="var(--building)" /><rect x="1345" y="302.5" width="210" height="86.3" fill="var(--building)" /><rect x="1345" y="213.2" width="210" height="86.3" fill="var(--building)" /><text x="1450" y="194.2" text-anchor="middle" font-weight="500" ring="y3t">$259,800</text><text x="1450" y="552" text-anchor="middle" font-weight="500">Somebody else</text></g>
<g data-at="y3" data-fx="fade"><text x="1450" y="598" text-anchor="middle" class="sm" hl="y3+2">$15,000 to start</text></g>
<g data-at="n3" data-fx="fade"><path d="M1299 80V146" stroke="var(--green)" stroke-width="8" /><text x="1323" y="118" class="sm" hl="n3+0.5">$136,200 ahead</text></g>
--- @net
# That's the __@nb three-year net benefit__
table The setting |
- @w1 Three years of savings ;; 3 × $91,200 | ((@w1n $273,600))
- @w2 Less what you paid to start | ((@w2n -40,000))
- (total) @w3 Three-year net benefit | ((@w3+0.5 $233,600))
```

But each one also costs something [uf] up front. That's the black part at the bottom of each bar. So let's add up three years. [y0] By hand, that's $396,000. [y1] The robot takes $20,000 to build, and then three years [y1t] to run. [n1] Polar comes out $127,600 ahead. [y2] The setting costs the most to start, $40,000. [y2t] [n2] But look at the gap. It's $233,600. [y3] And moving the work to somebody else takes $15,000, [y3t] [n3] and leaves Polar $136,200 ahead. [net] That number's called [nb] the three-year net benefit. It's [w1] three years of savings, [w2] less what you paid to start. [pause 0.8] For the setting, that's [w1n] $273,600 of savings, less [w2n] the $40,000. [w3] And that's where $233,600 comes from.

## Fast isn't the same as good (payback)

```screen
# How fast does each one __@pb pay you back__?
table  | Up front | Saved a year | Paid back in
- @b1 Robot | $20,000 | $49,200 | ((@b1b 4.9 months))
- @b2 Setting | 40,000 | 91,200 | ((@b2b 5.3 months))
- @b3 Somebody else | 15,000 | 50,400 | ((@b3b 3.6 months))
--- @pick
# The fastest to pay back is __@wo=yellow not the best one here__
table  | Paid back in | Ahead in 3 years
- __@best2 The setting__ | 5.3 months | ((@best2+0.8 $233,600))
- __@g3 Somebody else__ | 3.6 months | ((@g3+0.6=black $136,200))
- (total) @g3b Worse off by | | ((@g3b+0.5=black $97,400))
text @dec All three pay back within six months, // so payback __@dec2 doesn't decide it__
--- @cash
# An hour saved __@nc=yellow isn't cash yet__
[left 42]
image hourglass 1:1 w=440
[right]
big Is it really cash?
list
- (v@h1) Yes, if you __@h1b stop paying__ for the hour
- (v@h2) Yes, if that person does // __@h2b other work__ that you'd pay for
```

And how fast does each one [pb] pay you back? [b1] The robot takes [b1b] about 5 months. [b2] The setting takes [b2b] a little longer. [b3] And sending it out is the fastest, at [b3b] under 4 months. [pick] So if you go by payback, you'd pick [g3] the outside company, and you'd be [g3b] almost $100,000 [wo] worse off. The slowest one to pay back is [best2] the best one here. [dec] They all pay back within six months, so payback [dec2] doesn't decide it. [cash] One warning about all of these numbers, though. An hour saved [nc] isn't cash [h1] until you [h1b] stop paying for it, or [h2] until that person does [h2b] something else that you'd have paid for.

## Every one of them needs a control (controls)

```screen
# The robot logs in, __@lk just like a person__
[left 42]
image robot 1:1 w=460
[right]
list ticks
- (v@r1) __@r1b A login of its own__
- (v@rm) It can match invoices, // and __@rm2 not pay them__
- (x@rb) Never __@rb2=yellow the supervisor's login__
--- @r2
# And somebody has to __@wat watch it__
[left 42]
image robot-matches-invoices 1:1 w=480
[right]
list ticks
- (v@rt) New rules are __@rt2 approved and tested__
- (v@r3) Somebody looks at // what it couldn't match, __@r32 every day__
text @scr If a screen moves, // a robot __@scr2=yellow doesn't ask__
--- @s1
# With the setting, the match is __@sy part of the system__
[left 42]
image monitor 1:1 w=460
[right]
table How far off can a price be? |
- @t2 Today | ((@t2+0.3 2%))
- @t20 If somebody changes it | ((@t20+0.3=black 20%))
text @chg That changes a control, // so it's __@chg2 approved and tested__
--- @s2
# So who can __@wh change the setting__?
[left 42]
image keys 1:1 w=460
[right]
list ticks
- (x@s2b) Not the person who // __@s2c=yellow enters the invoices__
- (v@s3) And test it: does it really // __@s3b stop a bad one__?
--- @o1
# Send the work out, and Polar Inc. is __@resp still responsible__
[left 40]
image soc-trust-boundary 1:1 w=460
[right]
list ticks
- (v@o1b) Read its __@o1c SOC 1 Type 2 report__ ;; Did its controls work, all period long?
- (v@o2) Do the checks it __@o2b expects from you__
- (v@o3) Agree on __@o3b how fast, and how well__
--- @win
# The setting wins __@mny on the money__, and not only there
[left 42]
image approval-seal 1:1 w=460
[right]
list ticks
- (v@v1) It gets rid of __@v1b the typing__
- (v@v2) It keeps the match in // __@v2b Polar Inc.'s own system__
--- @nam
# Two names that __@nn you'll need__
table In plain words | <On the exam
- @m1 A report on another company's controls | <__@m1b System and Organization Controls (SOC)__
- @m2 The checks that you still have to do | <__@m2b Complementary user entity controls__
```

Now, the controls. The robot logs in, [lk] just like a person. [r1] So it needs [r1b] a login of its own, and [rm] it should only be able to match invoices, [rm2] not pay them. [rb] Don't let it [rb2] borrow the supervisor's. [r2] [rt] When somebody changes its rules, the change gets [rt2] approved and tested. [r3] And somebody has to [wat] look at what it couldn't match, [r32] every day. [scr] If a screen moves, a robot [scr2] doesn't ask. It just stops, or keeps clicking the wrong thing.

[s1] With the setting, the match itself is now [sy] part of the system. So what if somebody changes how far off a price can be, from [t2] 2 percent [t20] to 20? [chg] That's a change to a control, so it gets [chg2] approved and tested too. [s2] The person who can [wh] change it [s2b] shouldn't be the person who [s2c] enters the invoices. [s3] And you test that it really [s3b] stops a bad one.

[o1] And if somebody else does the work, is it their problem now? No. Polar's [resp] still responsible. [o1b] So it reads the company's [o1c] SOC 1 Type 2 report, which says whether its controls really worked, over the whole period. [o2] That report also lists the checks that it [o2b] expects Polar to do, and Polar has to really do them. [o3] And the contract says [o3b] how fast, and how well.

[win] So the setting wins [mny] on the money. And it's the only one that both [v1] gets rid of [v1b] the typing and [v2] keeps the match in [v2b] Polar's own system, where you can see it. [pause 0.8] [nam] Here are two names that [nn] you'll need. [m1] SOC is short for [m1b] System and Organization Controls. It's a report on another company's controls. [m2] And the checks that Polar still has to do are called [m2b] complementary user entity controls.

## When the robot is right (robot)

```screen
# When is the robot __@rgt the right answer__?
[left 42]
image automate-question 1:1 w=480
[right]
list ticks
- (v@w1) There's __@w1b a lot of work__
- (v@w2) It's done __@w2b the same way__ every time
- (v@w3) It follows rules, with __@w3b no judgment__
- (v@w4) The screens __@w4b stay put__
--- @w5
# It works best between systems that __@cn can't be connected__
svg h=420 w=1680
<g data-at="w5" data-fx="fade"><picture name="monitor" x="260" y="300" width="270" height="270" /><text x="260" y="372" text-anchor="middle">One system</text></g>
<g data-at="w5b" data-fx="fade"><picture name="robot" x="840" y="300" width="250" height="270" /><text x="840" y="372" text-anchor="middle" hl="w5b">The robot</text></g>
<g data-at="w5" data-fx="fade"><picture name="monitor" x="1420" y="300" width="270" height="270" /><text x="1420" y="372" text-anchor="middle">Another system</text></g>
<g data-at="w5b" data-fx="fade"><path d="M440 170L680 170M669 159L680 170L669 181" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M1000 170L1240 170M1229 159L1240 170L1229 181" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g>
--- @dn
# Polar Inc.'s match __@dn2 didn't need one__
cards h=230 join=+
- @o1 ![contract] The order
- @o2 ![packages] The receipt
- @o3 ![invoice] The invoice
text @one They were all in __@one+0.3* one system__
--- @mis
# A robot __@sm=yellow repeats your mistakes__, too
[left 42]
image cooler-assembly-line 4:3 w=560
[right]
big It does what you tell it
text @ms A mistake in the process becomes // the same mistake, __@ms2=yellow a thousand times__
text @fx So __@fx2* fix the process first__
--- @new
# A __@nw fourth way__: a whole new system
[left 42]
image servers 1:1 w=460
[right]
list
- (v@x1) It can take away __@x1b a lot of work at once__
- (x@x2) But the old data __@x2b=yellow has to move__
text @x3 Compare the totals __@x3b before and after__
text @x4 And __@x4b look again__ once people use it
```

So is the robot ever [rgt] the right answer? Sure. [w1] It's good when there's [w1b] a lot of work, [w2] when it's done [w2b] the same way every time, [w3] and when it follows rules, so [w3b] nobody has to use judgment. [w4] And the screens have to [w4b] stay put. [w5] It's at its best [w5b] between two systems that [cn] can't be connected any other way. [dn] Polar's match [dn2] didn't need one, because [o1] the order, [o2] the receipt, and [o3] the invoice [one] were all in one system. [pause 0.8] [mis] And remember that a robot does what you tell it. [ms] So if there's a mistake in the process, the robot [sm] makes the same mistake, [ms2] a thousand times. [fx] So [fx2] fix the process first. [new] There's also [nw] a fourth way, and that's a whole new system. [x1] It can take away [x1b] a lot of work at once. [x2] But all of the old data [x2b] has to move into it. [x3] So you compare the totals [x3b] before and after. [x4] And once people are using it, you [x4b] look again, to see whether it does what it should.

## Koala Inc. and a robot (try)

```screen
# Koala Inc. checks __@ex expense reports__ by hand
[left 36]
image receipts 1:1 w=420
[right]
table A robot for Koala Inc. |
- @k1 By hand, a year | ((@k1b $48,000))
- @k2 Left for people to check | ((@k2b 20%))
- @k3 The robot's fee, a year | ((@k3b $8,400))
- @k4 To build it | ((@k4b $20,000))
text @hf How far ahead __@hf2 after three years__?
--- @done
# The robot saves __@c4b $30,000__ a year
bridge h=430 $
- @c1 (start) By hand | ((@c1+0.5 48,000))
- @c2 People, 20% | ((@c2b -9,600))
- @c3 The robot's fee | ((@c3+0.5 -8,400))
- (total) @c4 Saved a year | 30,000
--- @c5
# Koala Inc. is __@c7b* $70,000 ahead__ in three years
table The three-year net benefit |
- @c5 Three years of savings ;; 3 × $30,000 | ((@c5b $90,000))
- @c6 Less the cost to build it | ((@c6b -20,000))
- (total) @c7 Ahead after three years | ((@c7b $70,000))
```

Let's work out one more, from the start. Koala Inc. checks its [ex] expense reports by hand, [k1] and that costs [k1b] $48,000 a year. [k2] A robot could do all but [k2b] 20 percent of them. [k3] It costs [k3b] $8,400 a year, [k4] and [k4b] $20,000 to build. [hf] How far ahead is Koala [hf2] after three years? [pause 1.5] [done] [c1] Start with what it costs today. [c2] People still check 20 percent, [c2b] so that's $9,600. [c3] Add the robot's fee, [c4] and Koala saves [c4b] $30,000 a year. [c5] Three years of that is [c5b] $90,000. [c6] Take off [c6b] the $20,000, [c7] and it's [c7b] $70,000 ahead.

## What to remember (recap)

```screen
# Before you __@bb buy a robot__
recap
- @z1 :trash-2: First | __@z1b* Throw out__ what nobody needs
- @z2 :sliders-horizontal: Then | Try __@z2b* the system you own__
- @z3 :calculator: Compare | __@z3b* Three years of savings__, less the start
- @z4 :shield-check: And ask | What __@z4b* new control__ does it need?
```

So [bb] before you buy a robot, [z1] [z1b] throw out the steps that nobody needs. [z2] Then see what [z2b] your own system can already do. [z3] Compare [z3b] three years of savings, less what it costs to start. [z4] And ask what [z4b] new control each one needs, because there's always one.

## Where to go next (outro)

[links] So Polar changes the setting, and the robot goes home. [pause 0.8] [next] In the next video, we find out that one clerk can enter a bill, and also pay it. How bad is that? Did anybody ever do it? And how do you stop it?
