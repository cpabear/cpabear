---
number: 11.8
title: Polar's draft description, marked up
subtitle: Nine criteria, and one line at a time
bear: checklist
spoken: shine
links: Evaluating the System Description: the chapter, its practice questions, and a simulation
---

## It all sounds fine (hook)

```screen
# Polar Inc. __@ds describes its own system__
[left 38]
image portrait-of-a-company 1:1 w=500
[right]
list plain
- @a No __@a+0.5 significant incidents__
- @b No __@b+0.3 significant changes__
- @c __@c+0.3 Bank-grade security__
big @fine __@fine2=yellow It all sounds fine__
--- @sells
# This draft is the __@dft* system description__
[left 38]
image photo-against-room 1:1 w=500
[right]
text @sells ((@n1 1,850)) businesses run on its software
text @rep They want a __@rep+0.3 SOC 2 report__
list plain
- @mgw __@mgw+0.3 Management__ writes the description
- @img __@img+0.5 The auditors__ went and looked
```

Here's how Polar [ds] describes its own system. [a] No incidents this year. [b] No changes. [c] Bank-grade security. [fine] It all sounds [fine2] fine. [sells] Polar sells accounting software that [n1] 1,850 businesses run on, and those customers want a [rep] {SOC 2|sock two} report. Before anybody can give them one, [mgw] management has to describe the system in writing, and this is [dft] its draft. [img] Then the auditors went and looked. [title] In this video, we'll read Polar's draft one line at a time, beside what the auditors found, and mark every line that has to change.

## Three questions, and nine criteria (criteria)

```screen
# This time, __@yx you examine the system__
[left 38]
image it-auditor-at-rack 1:1 w=480
[right]
text @au In AUD, you __@au+0.3=line read__ SOC reports
big @be Here, you look at // __@be+0.3 what is behind one__
--- @mgr
# Put __@qs three questions__ to every line
[left 38]
image criteria-measuring-stick 1:1 w=480
[right]
list plain
- @wr Management __@wr+0.3 writes the description__
- @op The service auditor __@op+0.3 gives an opinion on it__
list numbers
- @q1 Can anybody __@q1+0.3 check it__?
- @q2 Is it __@q2+0.3 true__?
- @q3 Is anything __@q3+0.4=yellow missing__?
text @hd A missing line __@hd+0.5=yellow does not look wrong__
--- @nine
# The __@nc nine criteria__ say what must be there
buckets h=190
- @g1 ![tour-of-the-system] The service
  - @d1 DC1: __@d1+0.3=line what it is__
  - @d2 DC2: __@d2+0.3=line promises__
  - @d3 DC3: __@d3+0.3=line what is inside__
- @g2 ![padlock] The controls
  - @d5 DC5: __@d5+0.3=line the company's__
  - @d6 DC6: __@d6+0.3=line the customers'__
  - @d7 DC7: __@d7+0.3=line the vendors'__
- @g3 ![torn-out-page] __@g3+0.8=yellow Often left out__
  - @d4 DC4: __@d4+0.3=line incidents__
  - @d8 DC8: __@d8+0.3=line not relevant__
  - @d9 DC9: __@d9+0.3=line changes__
```

[au] AUD showed you how to read a {SOC|sock} report. [be] Here, you're the one who [yx] examines the system behind it. [mgr] The company's own management [wr] writes the description, and the service auditor, that's you, [op] gives an opinion on it. So put [qs] three questions to every line. [q1] Can anybody check it? [q2] Is it true? [q3] And is anything missing? That last one's the hard one, because [hd] a missing line doesn't look wrong. [nine] That's why there are [nc] nine criteria, called {DC1|D C one} to {DC9|D C nine}. [g1] Three are about the service: [d1] what it is, [d2] what the company promises, [d3] and what belongs to the system. [g2] Three are about controls: [d5] the company's own, [d6] the ones that customers have to do, [d7] and the ones at its vendors. [g3] And three are about what people like to leave out: [d4] incidents, [d8] criteria that somebody says don't apply, [d9] and changes. You don't have to memorize the numbers today. Just watch what each one catches.

## The first page (first)

```screen
# Page one: the first two lines are __@up2 fine__
[left 38]
image cloud-desk 1:1 w=460
[right]
table The draft says | <You find
- @sv Cloud accounting platform | <__@sv1+0.5 The contracts agree__
- @up Running ((@up+1=black 99.95%)) // of every month | <__@up1+1.4 A number // you can test__
--- @bg
# "Bank-grade security" is __@ad=yellow only advertising__
[left 38]
image sales-brochure-trimmed 1:1 w=480
[right]
text What would you test?
big @bg1 __@bg1+0.3=yellow Nothing__
text @bg2 Nobody can check it, // so __@bg2+0.3 it comes out__
--- @tm
# Who is watching __@tmn at night__?
[left 38]
image unnamed-night-watch 1:1 w=480
[right]
text @tm1 "Our team watches alerts // 24 hours a day"
stack max=168 Hours in a week: ((@hw=black 168))
- @own gray 50 ((@own2=black 50)) ;; Polar Inc.
- @sun green 118 ((@sun2 118)) ;; Sun Bear Security
text @pc Somebody else, ((@pc+0.3 70%)) of the time
--- @who
# DC7: the vendor is __@who2 part of the story__
[left 38]
image watching-the-provider 1:1 w=500
[right]
big The description has to say:
list plain
- @w1 what the vendor __@w1+0.3 does__
- @w2 which controls Polar Inc. is __@w2+0.5 counting on__
- @w3 how Polar Inc. __@w3+0.3 checks on it__
--- @st
# Support can __@op1 open the customers' books__
[left 38]
image brown-admin 1:1 w=460
[right]
text @st1 "Our support tools // are __@st1+0.9=line outside the system__"
list plain
- @n24 __@n24b 24 support agents__
- @n31 __@n31b 3,100 times__ in the year
--- @in
# DC3: if the service needs it, __@in+1.6 it is inside__
[left 38]
image tour-of-the-system 1:1 w=500
[right]
table Needed for the service? | 
- @in Support tools | <__@in2 Yes: inside__
- @bil Billing system | <__@bil2=black No: outside__
```

Here's page one. [sv] It says that Polar provides a cloud accounting platform. [sv1] The contracts and the website say the same, so that line's fine. [up] It promises to be running 99.95 percent of every month. [up1] That's a promise to every customer, and it has a number that you can test. [up2] Fine again. [bg] Now, "bank-grade security." What would you test? [pause 1.5] [bg1] There's nothing to test. It's [ad] advertising, and a description can't have claims that [bg2] nobody can check. So it goes.

[tm] Next line. [tm1] "Our team watches alerts 24 hours a day." So the auditors asked for the schedule. [own] Polar's own team works weekdays, and that covers [own2] 50 of the [hw] 168 hours in a week. [sun] A company called Sun Bear Security covers the other [sun2] 118. [pc] That's 70 percent of the time, and the draft [tmn] never mentions it. [who] Polar couldn't keep its promises without Sun Bear, so Sun Bear is [who2] part of the story. That's {DC7|D C seven}. Polar has to say [w1] what this vendor does, [w2] which controls it's counting on Sun Bear to have, [w3] and how it checks on them.

[st] And the last line on the page. [st1] "Our support tools are outside the system." But when the auditors sat down with support, they saw that [n24] [n24b] 24 agents [op1] can open a customer's ledger, once the customer says yes. It happened [n31] [n31b] 3,100 times that year. [in] If people and tools are needed to deliver the service, they're [in2] inside. That's {DC3|D C three}. [bil] The billing system [bil2] can stay out, because nobody needs it to use the product.

## The second page (second)

```screen
# Page two: one line is true __@hf=yellow only since July__
[left 38]
image cicd-release-gate 1:1 w=480
[right]
text @pl "All changes go through // our __@pl1=line automated pipeline__"
stack max=456 Changes in the year: ((@al=black 456))
- @old gray 146 ((@old2=black 146)) ;; A weekly board
- @new green 310 ((@new2 310)) ;; The pipeline
--- @nc1
# DC9: "No significant changes" is __@nc2=yellow wrong too__
timeline 0..12 pad=0
- @nc1 0 w=300 January 1
- @dc9 6 w=300 __@gd July 1__
- @nc1 12 w=300 December 31
- @bf span gray 0..6 Before: a weekly board
- @ba span green 6..12 After: the pipeline
--- @fw
# This review __@done+0.5=yellow never happened__
[left 38]
image dusty-files 1:1 w=480
[right]
text @fw1 "Firewall rules are reviewed // __@fw1+0.9=line every quarter__"
table Report it how? | 
- @not A control that slipped // is a __@not2=black deviation__ | <__@not3=black Not this__
- @mis A control that never started // is a __@mis2=yellow false statement__ | <__@dc5b Take it out__
--- @ni
# "No significant incidents"
[left 38]
image failover-did-not-start 1:1 w=480
[right]
big @down March 10
list plain
- @dbu A database update __@dbu+0.3=yellow failed__
- @bks The backup site __@bks+0.3=yellow did not take over__
- @nh Down for __@nh+0.3=yellow 9 hours__
--- @all
# Down for __@wasx over 24 times__ what the promise allows
[left 72]
stack max=540 What 99.95% of a ((@h744=black 744-hour)) month allows
- @alw gray 22 ;; ((@alw+0.3 About 22 minutes))
stack max=540 What happened on March 10
- @was green 540 ;; ((@wasn 540 minutes))
--- @ms
# An incident __@br does not have to be a break-in__
[left 38]
image unplugged 1:1 w=440
[right]
text DC4: either one is __@ei enough__
list ticks
- @cf A control __@cf+0.3 failed__
- @mp A main promise __@mp+0.3 was broken__
text @dis Say __@dis+0.3 what happened__, __@wh when__, __@hb how bad__, // and __@fixd what was done__ about it
--- @cu
# Some of the controls are __@cj the customers' job__
[left 38]
image your-half-of-the-lock 1:1 w=480
[right]
text @cu1 The draft tells them one thing: // __@cu1+1.2=line remove people who leave__
table Of 1,850 customers | 
- @idp Use their own sign-in | ((@idp2 420))
- @api Let other software in | ((@api2 610))
--- @tell
# DC6: __@tell+0.8 tell them__ what they have to do
[left 38]
image keys 1:1 w=460
[right]
list ticks
- @do1 Use __@do1+0.3 strong sign-in__
- @do2 Give keys only to __@do2+0.5 software that needs them__
- @do3 Take back __@do3+0.3 the old ones__
--- @pa
# "Physical access is __@pa1b=line not relevant__ to us"
[left 38]
image badge-at-every-door 1:1 w=480
[right]
text Kingfisher Industries __@kf+0.5 runs the buildings__
big @nr Not a reason to skip it:
list
- @v1 (x) A vendor __@v1+0.3=yellow does it__
- @v2 (x) Our policy __@v2+0.3=yellow forbids it__
- @v3 (x) We have __@v3+0.5=yellow no control__ for it
--- @still
# DC8: the job went to a vendor, and the criterion __@still+0.5 stayed__
[left 38]
image data-center 1:1 w=480
[right]
text @srv The system has servers, // so somebody has to __@srv+0.8 guard them__
big @met Met through __@met+0.3 Kingfisher Industries__
```

Page two. It starts with, [pl] "All changes go through our [pl1] automated pipeline." That's true today. But the auditors looked at all [al] 456 changes. [old] The first [old2] 146 were approved by a board that met every week. [new] The other [new2] 310 went through the pipeline, which started on [hf] July 1. So the line's wrong for half the year. [nc1] And [nc2] so is the next one, "no significant changes." [dc9] This is a big one, and {DC9|D C nine} asks for it. [gd] Give the date, and say how it worked [bf] before and [ba] after.

[fw] [fw1] "Firewall rules are reviewed every quarter." It's in the policy, and [done] nobody has ever done one. How would you report that? [not] It isn't [not3] a deviation. A [not2] deviation is a control that slipped, and [mis] this one never started. It's a [mis2] false statement, [dc5b] and it comes out. Then you ask whether the rest of the controls are good enough without it.

[ni] "No significant incidents." [down] On March 10, [dbu] a database update failed, [bks] the backup site didn't take over, and Polar was [nh] down for nine hours. [all] Now, March has [h744] 744 hours. How much downtime does 99.95 percent allow? [pause 1.5] [alw] About 22 minutes. [was] Polar was down for [wasn] 540, which is [wasx] over 24 times that. [ms] Management said that it wasn't a security incident. But an incident [br] doesn't have to be a break-in. {DC4|D C four} covers this one, because [cf] a control failed, and [mp] a main promise was broken. Either one is [ei] enough. [dis] So say what happened, [wh] when, [hb] and how bad it was, [fixd] and what Polar did about it.

[cu] Two more. Polar tells its customers one thing: [cu1] remove people who leave. [idp] But [idp2] 420 customers use their own sign-in, so Polar skips its password checks for them. [api] And [api2] 610 have made keys that let other software into their books. Polar's controls only work if those customers [cj] do their part. [tell] So {DC6|D C six} says to tell them, in the description, what they have to do. [do1] Use strong sign-in, [do2] give keys only to software that needs them, [do3] and take back the old ones.

[pa] And the last line. "Physical access [pa1b] isn't relevant to us." Why not? Because [kf] Kingfisher runs the buildings. [v1] But a vendor doing the job [nr] doesn't make the risk go away. [v2] Neither does a policy against something, [v3] and neither does having no control at all. That last one's a finding. [still] The system has servers, [srv] so somebody has to guard them. [met] Here, that's Kingfisher, and the description should say so. That's {DC8|D C eight}.

## Four ways to go wrong (kinds)

```screen
# Nine of the eleven lines have to change
[left 38]
image marked-return 1:1 w=460
[right]
table Lines in the draft | ((@n11=black 11))
- @fn Fine | ((@fn+0.3=black 2))
- @ch Have to change | ((@ch+0.3 9))
text @fw4 In only __@fw4+0.3 four ways__
--- @k1
# Every mistake is __@ev one of four kinds__
table The kind | <In this draft
- @k1 1. It __@k1b does not belong__ | <__@k1c=line Bank-grade security__
- @k2 2. Something is __@k2b left out__ | <__@k2c=line The night watch,__ // __@k2d=line the outage,__ __@k2e=line the July change__
- @k3 3. It is __@k3b not true__ | <__@k3c=line The firewall review__
- @k4 4. It __@k4b switches for no reason__ | <None here
--- @kx
# The fourth kind: __@kx+0.4 switching halfway__
[left 38]
image include-or-leave-out 1:1 w=480
[right]
text @kx At first, a vendor is // __@kx2 examined with the company__
text @ky Halfway, the vendor is __@ky2=yellow taken out__
big @kz No good reason? __@kz+0.4=yellow A mistake__
```

That's the whole draft. It has [n11] 11 lines. [fn] Two are fine, and [ch] nine have to change. But they only go wrong in [fw4] four ways. [k1] One, a line says something that [k1b] doesn't belong there, like [k1c] bank-grade security. [k2] Two, something is [k2b] left out. That's the big group: [k2c] the night watch, [k2d] the outage, [k2e] the change in July. [k3] Three, a line [k3b] isn't true, like [k3c] the firewall review. [k4] And four, the company [k4b] changes how it presents something, for no good reason. [ev] Polar didn't do that one, so here's how it would look. [kx] A company plans to have its vendor [kx2] examined along with it. Then, halfway through the work, it [ky] [ky2] takes the vendor out again. [kz] If it can't give you a good reason, that's a mistake in the description as well.

## What the missing line should say (words)

```screen
# This is what the __@ms1 missing line__ could say
doc System incidents ;; Polar Inc.'s corrected description
- @x1 (hl@x1+0.5) On March 10, a failed database update took the service down,
- @x2 (hl@x2+0.5) for nine hours, because the backup site did not take over.
- @x3 (hl@x3+0.5) March ended at 98.79%, below the promise of 99.95%.
- @x4 (hl@x4+0.5) Since April, the backup site is tested after every update.
--- @chk
# It tells customers, and it __@nh2 helps no attacker__
[left 38]
image newspaper 1:1 w=460
[right]
list ticks
- @y1 __@y1+0.3 What happened__, and __@y2 when__
- @y3 __@y3+0.3 How bad__ it was
- @y4 __@y4+0.3 What was done__
text @y5 Nothing that helps // somebody __@y5+0.5=yellow break in__
```

Take the outage. What could [ms1] the missing line say? Something like this. [x1] On March 10, a failed database update took the service down, [x2] for nine hours, because the backup site didn't take over. [x3] March ended at 98.79 percent, below the promise of 99.95. [x4] And since April, the backup site is tested after every update. [chk] Look at what a customer gets from that. [y1] What happened, [y2] and when. [y3] How bad it was. [y4] And what was done. Now look at what isn't in there. [y5] There's nothing that would [nh2] help somebody break in.

## Is it big enough to matter? (matter)

```screen
# Could it __@cc change what a reader decides__?
[left 38]
image tilted-scale 1:1 w=480
[right]
big @mt That makes a mistake __@mt+0.3* material__
text @nd There is __@nd+0.3=yellow no dollar amount__ // to compare it with
--- @ex1
# One of these matters, and __@oth the other does not__
buckets h=250
- @ex1 ![unnamed-night-watch] A vendor is left out
  - @ex1 It does __@hlf=line half of the work__
  - @ex1b! __@ex1b+0.3 Material__
- @ex2 ![stolen-but-scrambled] A lock is left out
  - @ex2 The tapes are __@enc=line encrypted__
  - @ex2b! __@ex2b+0.3=black Not material__
```

Not every mistake ends up in your opinion. So ask whether it's big enough to matter. [mt] The word for that is material. [nd] There's no dollar amount to compare it with. You ask whether it could [cc] change what a reader of the report decides. [ex1] Say that the description leaves out a vendor that does [hlf] half of the work. A reader would want to know that, so it's [ex1b] material. [ex2] Now say that it leaves out the lock on a room full of backup tapes, and everything on those tapes is [enc] encrypted. A thief couldn't read a word of it. So [oth] that one [ex2b] isn't.

## If Polar says no (refuse)

```screen
# The opinion depends on __@wsw what stays wrong__
table What stays wrong | <How far it reaches | <Your opinion
- @t0 __@t0+0.3=line Nothing__ | <Nowhere | <__@o0=black No mention__
- @t1 __@t1+0.8=line Support__ left outside: // ((@p24=black 24)) people see the books | <__@w1=black One part__ | <__@o1 Qualified__
- @t2 __@t2+0.9=line Sun Bear Security__ hidden | <__@w2=black Many parts__ | <__@o2=yellow Likely adverse__
- @t3 __@t3+1=line Physical access__ left out | <__@w3=black A whole criterion__ | <__@o3=yellow Disclaim, or withdraw__
--- @sep
# The description gets __@sep2 an opinion of its own__
[left 38]
image three-opinions-on-trial 1:1 w=480
[right]
list numbers
- @e1 Is __@e1+0.3 the description__ right?
- @e2 Are the controls __@e2+0.3 well designed__?
- @e3 Did they __@e3+0.3 work all year__?
text @adv If one is __@adv+0.3=yellow adverse__, // the others __@adv2=yellow should be too__
```

So you give all of this to Polar, and ask for corrections. [t0] When Polar fixes a line, [o0] your report doesn't mention it. Nobody needs to know what the draft said. But suppose that Polar fixes everything [wsw] except one. [t1] It says that support isn't part of the product, and it won't move. That's material, because [p24] 24 people can see customers' books. [w1] But it stays in one part of the description, [o1] so the opinion on the description is qualified. [t2] If Polar had refused to mention Sun Bear, that would be worse. [w2] It touches the people, the controls, and the vendors all at once, [o2] so you'd likely give an adverse opinion. [t3] And if it wouldn't accept that physical access applies, [w3] then a whole criterion is missing. [o3] You'd disclaim an opinion, or withdraw. [pause 0.8] [sep] And remember that the description gets [sep2] an opinion of its own. [e1] Is it right? [e2] Whether the controls are well designed, [e3] and whether they worked all year, are two more opinions. So one can be qualified while the others are clean. [adv] But if one of the three is adverse, [adv2] the others should be adverse, too.

## The questions to keep (recap)

```screen
# Read what is there, then __@lk look for what is not__
recap
- @r1 :search-check: Can anybody check it? | @r1b Take out __@r1b+0.3* the advertising__
- @r2 :badge-check: Is it true? | @r2b Take out controls __@r2b+0.3* nobody performs__
- @r3 :users: Who else is needed? | @r3b __@r3b+0.4* Vendors, customers, support__
- @r4 :calendar-days: What happened this year? | @r4b __@r4b+0.3* Incidents and changes__
- @r5 :handshake: Is it somebody else's job? | @r5b The criterion __@r5b+0.3* still applies__
```

Let's put it together. [r1] If nobody can check a line, it's advertising, [r1b] so it goes. [r2] If a control exists only in a policy, [r2b] it goes too. [r3] Ask who else the service depends on. [r3b] That's how you find the vendors, the customers' part, and the support desk. [r4] Ask what happened during the year, [r4b] and [lk] go and look at the logs yourself. [r5] And if the job was given to somebody else, [r5b] the criterion still applies.

## Where to go next (outro)

[links] So when a description sounds perfect, read it again, and ask what it isn't telling you. [next] In the next video, we'll follow three complaints, and see where each one should go.
