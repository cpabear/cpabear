---
number: 3.6
title: Patches, emergencies, // and small IT teams
subtitle: What to do when a change can't go the normal way
bear: lantern
voice: Gillian
spoken: shine
links: Change Management: the chapter, practice questions, and a simulation
---

## The change that can't wait (hook)

```screen
# A normal change __@wt waits its turn__
[left 38]
image three-gates 1:1 w=500
[right]
list numbers
- @n1 Somebody asks
- @n2 Somebody else approves
- @n3 It gets tested, and it goes out
text @but Some changes __@but+0.6=yellow can't wait__
--- @mon
# Monday morning: __@mon+1 a warning__
[left 38]
image siren 1:1 w=440
[right]
big @hole __@hole+0.5=yellow A hole__ in the software // on every computer at Moon Bear Clinics
text @use Attackers are already using it
text @fx The maker of the software __@fx+1 has a fix__
--- @xr
# One computer __@xr2=yellow can't take the fix__
[left 38]
image old-computer 1:1 w=480
[right]
big @xr One of them is old
text @xry It runs __@xry+1 the X-ray machine__
```

A normal change to a computer system [wt] waits its turn. [n1] Somebody asks for it, [n2] somebody else approves it, [n3] it gets tested, and it goes out. [but] But some changes can't wait, and some can't be made at all. [mon] On Monday morning, Moon Bear Clinics gets a warning. [hole] There's a hole in the software that all of its computers run on, [use] and attackers are already using it. [fx] The company that makes the software has a fix. [xr] But one of those computers is an old one. [xry] It runs the X-ray machine, [xr2] and it can't take the fix. [title] In this video, we'll follow that fix, from the warning to the last computer. Then we'll see what to do about the X-ray machine, and about an emergency in the middle of the night. And we'll end with a company that has one person in IT.

## From the warning to the last computer (patches)

```screen
# A small fix from the maker is called __@pt+1* a patch__
[left 38]
image software-box 1:1 w=460
[right]
big Before it goes out
list numbers
- @p1 __@p1+0.3 Watch__ for news from the maker
- @p2 __@p2+0.3 Rank__ it: how bad, and on which computers?
- @p3 __@p3+0.3 Test__ it, away from real work
- @p4 __@p4+0.3 Pick a time__ when few people are working
--- @p5
# Then it goes out to __@eighty 80 computers__
svg h=420
<many name="monitor" count="80" across="20" x="0" y="0" size="52" step="78" data-at="p5" />
text @cl The tool says, "sent." __@cl2=yellow Are they done?__
--- @p6
# __@p6+0.5 Check every computer__, before you close the ticket
svg h=330
<many name="monitor" count="80" across="20" x="0" y="0" size="52" step="78" green="1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 45 46 47 48 49 50 51 52 53 54 55 56 57 59 60 61 62 63 64 65 66 67 68 69 70 72 73 74 75 76 77 78 79" data-at="has" />
table On Tuesday morning | Computers
- @has They have the patch | @has 75
- @lap Laptops that were switched off | @lap __@lap+0.5=yellow 4__
- @xr3 The X-ray computer | @xr3 __@xr3+0.5=yellow 1__
--- @ifx
# What if they'd closed the ticket __@ifx+1=yellow on Monday night__?
[left 38]
image laptops 1:1 w=500
[right]
big @ifx2 Four laptops __@ifx2+1=yellow still have the hole__
text @ifx3 And nobody would know
--- @fin
# The last two steps are __@fin+0.6=yellow easy to skip__
[left 38]
image checklist 1:1 w=460
[right]
list numbers
- @val __@val+0.5* Validate__: did it really install, and does everything still work?
- @doc __@doc+0.5* Document__: what was patched, where, and with what result
```

[pt] A small fix from the maker of the software is called a patch. And a patch is a change, so it goes through steps, too. [p1] You watch for news from the maker. [p2] When a patch comes out, you rank it. How bad is the hole, and which computers have it? [p3] You test it on a computer that nobody needs, to make sure that it doesn't break anything. [p4] And you pick a time when few people are working. [p5] Then, on Monday night, it goes out [eighty] to all 80 computers. [cl] The tool says that it was sent. [cl2] So are they done? Not yet. [p6] On Tuesday morning, they check every computer. [has] 75 of them have the patch. [lap] Four laptops were switched off last night, so they never got it. [xr3] And there's the X-ray computer. That's 80. [ifx] If they'd closed the ticket on Monday night, [ifx2] those four laptops would still have the hole, [ifx3] and nobody would know. [fin] So there are two more steps, and they're easy to skip. [val] You validate. That means you check that the patch really installed, and that everything still works. [doc] And you document it. You write down what was patched, where, and with what result.

## The machine that can't be patched (except)

```screen
# Why would a machine __@wy=yellow not take a patch__?
table The reason | <For example
- @r1 The maker __@r1+1 stopped making them__ | <@r1b Very old software
- @r2 The patch __@r2+1 breaks something__ you need | <@r2b You find out when you test it
- @r3 It's approved __@r3+1 only as it is now__ | <@r3b __@r3b+0.4 The X-ray machine__
--- @bad
# Three __@bad+1=yellow bad ideas__
cards h=230
- @b1 ![moon] Say nothing ;; Nobody decided // to __@b1x=yellow leave it open__
- @b2 ![side-door-supplier] A fix from a stranger ;; It could be __@b2x=yellow an attack itself__
- @b3 ![closed-door] Shut it down ;; Patients __@b3x=yellow need X-rays__
--- @exc
# The right answer is __@exc2* an exception__, in writing
[left 38]
image signing 1:1 w=480
[right]
list numbers
- @e1 What the hole is, and __@e1+2 why there's no patch__
- @e2 Who accepts the risk: __@e2b* the business owner__, not IT
- @e3 __@e3+0.3* The day it ends__
- @e4 The plan to __@e4+1 replace the machine__
--- @soon
# And until then, __@comp* compensating controls__
[left 38]
image firewall-shield-wall 1:1 w=500
[right]
list ticks
- @k1 __@k1+0.5 A network of its own__, away from the rest
- @k2 __@k2+0.5 Block__ the way in that the hole uses
- @k3 __@k3+0.5 Fewer people__ can reach it
- @k4 __@k4+0.5* A virtual patch__ stops known attacks on the way
- @k5 __@k5+0.5 Watch it__ more closely
--- @endd
# When the end date comes, __@endd+1 somebody has to look again__
timeline 0..12 pad=190
- @ds 0 March 1 ;; Exception signed
- @sp span green 0..9 Its own network, and watched closely
- @de 9 December 1 ;; The exception ends
text @nev Without an end date, __@nev+1=yellow an exception lasts forever__
```

Now, the X-ray machine. [wy] Why would a machine not take a patch? There are three common reasons. [r1] One, the maker stopped making patches for it, [r1b] because the software is so old. [r2] Two, the patch breaks something that you need, [r2b] and you find that out when you test it. [r3] Three, the machine was approved only the way it is now. [r3b] That's the X-ray machine. Change its software, and its maker doesn't stand behind it anymore. [bad] So what do you do? Here are three bad ideas. [b1] You could say nothing. But then the hole stays open, and [b1x] nobody ever decided that it should. [b2] You could take a fix from some website. But that could be [b2x] an attack itself. [b3] Or you could shut the machine down until there's a new one, in nine months. But [b3x] patients need X-rays. [exc] The right answer is [exc2] an exception, in writing. [e1] It says what the hole is, and why there's no patch. [e2] It says who accepts the risk. That's [e2b] the business owner, so here it's the director of the clinics, and not somebody in IT. [e3] It has a day when it ends. [e4] And it has a plan to replace the machine. [soon] Until then, you make the hole harder to reach. Those are called [comp] compensating controls, because they make up for the one that you can't have. [k1] You put the X-ray computer on a small network of its own. [k2] You block the way in that the hole uses. [k3] You let fewer people reach it. [k4] You can add a rule on the network that stops known attacks before they get there, and that's called a virtual patch. [k5] And you watch the machine more closely. [endd] Then, when the end date comes, somebody has to look at it again. [ds] This one was signed on March 1, [sp] and it runs for nine months, [de] to December 1. [nev] Without that date, an exception just lasts forever.

## Ten past two in the morning (emergency)

```screen
# 2:10 a.m.: the billing system __@stp=yellow stops__
[left 38]
image night-repair-crew 1:1 w=500
[right]
big @mth It's the last night of the month
text @wai The normal way takes days. __@wai2=yellow They don't have days__
big @pol So the rules for an emergency are // __@pol2* written down ahead of time__
--- @em1
# What happens __@em1+0.5 that night__, and __@fr+0.5 the next workday__
timeline 0..12 pad=170
- @em1 0 2:10 a.m. ;; It stops
- @em2 2.6 2:20 a.m. ;; A manager says // yes by phone
- @em3 5.2 2:25 a.m. ;; The account // opens
- @em4 7.8 3:45 a.m. ;; Fixed, and // the account closes
- @fr 12 Next workday ;; Tested, and // approved in writing
text @rly And somebody asks: __@rly2 was it really an emergency?__
--- @bg
# The account is like __@ham the hammer behind the glass__
[left 38]
image laptop-on-fire-drill 1:1 w=480
[right]
big @bg2 __@bg2+0.5* A break-glass account__
text @gl You break the glass __@gl+0.6 only when you have to__
list ticks
- @g1 Closed __@g1+0.5 until somebody needs it__
- @g2 Closed again __@g2+0.5 when the job is done__
- @g3 Every step __@g3+0.5 gets logged__
--- @trap
# The trap: developers who __@trap2=yellow keep the key all year__
[left 38]
image key-not-handed-over 1:1 w=480
[right]
big @jic "Just in case there's an emergency"
text @any Then any of them can change the live system __@any+1.5=yellow on any day__
text @opn So use __@opn+1 an account that opens and closes__
```

Here's another kind of change that can't go the normal way. It's ten past two in the morning, and [stp] the billing system stops. [mth] And it's the last night of the month, when all the bills go out. [wai] The normal way takes days, [wai2] and they don't have days. [pol] So a good company has its rules for an emergency [pol2] written down ahead of time. They say what counts as an emergency, and who's allowed to say yes. [em1] So at 2:10, it stops. [em2] At 2:20, the manager on call says yes, by phone. [em3] At 2:25, a developer gets into the live system, with a special account. [em4] At 3:45, it's fixed, and the account gets closed. [fr] And on the next workday, the fix gets tested properly, somebody approves it in writing, [rly] and somebody asks if it was [rly2] really an emergency. [bg] Now think about that special account. You know [ham] the little hammer behind glass, for when there's a fire? [gl] You only break the glass when you have to, and everybody can see that you did. So it's called [bg2] a break-glass account, or a firefighter account. [g1] It's closed until somebody needs it, [g2] it's closed again when the job is done, [g3] and every step gets logged. [trap] Here's the trap. Some companies let their developers [trap2] keep the key all year, [jic] just in case. [any] But then any one of them can change the live system on any day, and nobody has to say yes. [opn] So you don't give them a key. You give them an account that opens and closes.

## Were they really emergencies? (audit)

```screen
# A good policy is only __@half half of it__
[left 38]
image policy-and-practice-side-by-side 1:1 w=500
[right]
table What you read | <What it tells you
- @re The policy | <@re2 __@re2+0.3 Design__: is it a good rule?
- @sa A sample of emergencies | <@sa2 __@sa2+0.3 Operation__: did they follow it?
text @smp For each one: __@smp+0.5 the test__, and __@smp+1.5 the written approval__
--- @cn
# 60 changes in a year, and __@cn2=yellow 21 were "emergencies"__
svg h=280
<many name="file-code" count="60" across="20" x="0" y="0" size="52" step="78" green="1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21" data-at="cn2" />
text @pc ((@pc+0.5=black 35%)): is somebody __@pc2=yellow using the fast way to skip the line__?
--- @lg
# Now open __@lg+1 the account's own log__
[left 38]
image siem-log-radar 1:1 w=480
[right]
table Break-glass account | Times
- @op Opened | 24
- @tk With a ticket | 21
- @no (total) No ticket at all | ((@no+0.6=black 3))
text @who3 __@who3+0.5=yellow Who was in the live system, and why?__
```

So how does an auditor check this? [re] You read the policy. [re2] That tells you about the design. Is it a good rule? [half] But that's only half of it. [sa] So you also take a sample of the year's emergencies, and for each one, [smp] you look for the test and the written approval on the next workday. [sa2] That tells you whether they really followed it. [cn] Then you count. Say that there were 60 changes in the year, [cn2] and 21 of them were called emergencies. [pc] That's 35%. Did that many things really break? Or [pc2] is somebody using the fast way to skip the line? [lg] And last, you open the account's own log. [op] It was opened 24 times. [tk] 21 of those have a ticket. [no] Three don't. [who3] So three times, somebody was in the live system, and nobody can say why.

## Approved once, each time, or after (paths)

```screen
# __@wh+1 When__ does somebody say yes?
table The kind of change | <When it gets approved
- @st __@st+0.3* Standard__ | <@st2 __@st2+1 Once__, for every change of that kind
- @nm __@nm+0.3* Normal__ | <@nm2 __@nm2+0.3 Each time__, before it goes out
- @ey __@ey+0.3* Emergency__ | <@ey2 By phone, and __@ey2+1 in writing afterward__
--- @cab
# The big ones go to __@cab2* a change advisory board__
[left 38]
image board 1:1 w=500
[right]
big @cab2 CAB, for short
list ticks
- @cab3 IT
- @cab4 Security
- @cab5 The parts of the business that the change touches
--- @cat
# Standard changes come from __@cat+1.5 a list__
[left 38]
image catalog 1:1 w=480
[right]
big @lst On the list: __@lst+1 easy, common, and safe__
text @lst2 Set up a new laptop. Add disk space.
text @mk Marked as standard, __@mk+1=yellow so nobody looks__
big @dsc "Change how discounts are worked out"
text @dsc2 __@dsc2+0.3=yellow Not on the list__, so it needed its own approval
```

There are three kinds of change, and [wh] the question is when somebody says yes. [st] A standard change is small and safe, and you do it all the time. [st2] It gets approved once, for every change of that kind. You still write each one down. [nm] A normal change gets approved [nm2] each time, before it goes out. [ey] And an emergency change gets a yes by phone, [ey2] and then a written one afterward. [cab] If a normal change is a big one, it goes to [cab2] a change advisory board, or {CAB|C A B}. [cab3] That's a group of people from IT, [cab4] from security, [cab5] and from the parts of the business that the change touches. [cat] Standard changes come from a list that management approved. [lst] What's on it is easy, common, and safe, [lst2] like setting up a new laptop, or adding disk space. So watch for this. [mk] Somebody marks a change as standard, so nobody looks at it. [dsc] But it changes how the billing system works out a discount. [dsc2] That isn't on the list, so it needed an approval of its own.

## One person in IT (smallit)

```screen
# Pine Street Dental has __@one=yellow one person in IT__
[left 38]
image one-bear-it-shop 1:1 w=500
[right]
text @ppl One person makes a change, __@ppl2 another approves it__
big @wr Riley writes the change
big @pu And __@pu+0.5=yellow Riley puts it in__
text @hir They can't hire somebody else
--- @det
# So somebody __@out outside IT__ looks afterward
[left 38]
image notes-tieout-clipboard 1:1 w=460
[right]
list numbers
- @l1 The system keeps __@l1+1* its own log__
- @l2 Each month it goes __@l2+1.5* to the office manager__
- @l3 Every change gets __@l3+1* matched to a request__
- @l4 No match? __@l4+0.3 Ask__, write it down, and sign
--- @logg
# This month's log has __@logg+1.5 23 changes__
table From the system's own log | Changes
- @y21 Match a request | @y21 21
- @y2 (total) No request | ((@y2+0.5=black 2))
text @y3 One was a new user account // that __@y3+1.5=yellow nobody asked for__
--- @typed
# What if __@typed2=yellow Riley types the list__?
table What the office manager sees | <Riley's list | <The system's log
- @z1 Changes on it | <@z1 21 | <@z2 __@z2+0.3 23__
- @z3 Approved | <@z3 __@z3+0.4=yellow All of them__ | <@z4 __@z4+0.3 21__
- @z5 The new account | <@z5 __@z5+0.5=yellow Not there__ | <@z6 __@z6+0.3 There__
text @src So ask __@src+1.5* who made the list__. Not __@chk+1=yellow the person you're checking__
```

Everything so far needs two people. [ppl] One of them makes the change, [ppl2] and another one approves it. But Pine Street Dental has [one] one person in IT. [wr] Riley writes each change, [pu] and Riley puts it in. [hir] And they can't hire anybody else. So nobody can stop a bad change ahead of time. [det] But somebody can find it afterward, and it has to be somebody [out] outside IT. That's a compensating control, too, and it's a detective one. [l1] The system keeps its own log of every change, and Riley can't edit it. [l2] Each month, the system sends it straight to the office manager. [l3] The office manager matches every change to a request that was approved. [l4] And if there's no match, they ask about it, write down the answer, and sign. [logg] This month, the log has 23 changes. [y21] 21 of them match a request, [y2] and two don't. [y3] One of those two is a new user account that nobody asked for. Now, what if they'd done this the easy way, and [typed] asked Riley [typed2] to type up a list of the month's changes? [z1] Riley's list has 21 changes on it, and [z2] not 23. [z3] Every one of them was approved, so it looks perfect. [z4] [z5] And the new account isn't there. [z6] Only the system's own log has it. [src] So whenever somebody hands you a list, ask who made it. [chk] It can't be the person that you're checking.

## Five things to keep (recap)

```screen
# When a change can't go __@rw the normal way__
recap
- @v1 :monitor-check: A patch | __@v1+1* Check every computer__ before you close the ticket
- @v2 :shield-alert: No patch | __@v2+1* A signed exception__ with an end date
- @v3 :siren: An emergency | __@v3+1* A break-glass account__, and approval the next workday
- @v4 :list-checks: A standard change | Only if it's __@v4+1* on the approved list__
- @v5 :user: One person in IT | __@v5+2* The system's own log__, read outside IT
```

So here's what to do when a change can't go [rw] the normal way. [v1] With a patch, check every computer before you close the ticket. [v2] If a machine can't take the patch, get a signed exception with an end date. [v3] In an emergency, use a break-glass account, and test it and approve it on the next workday. [v4] A standard change doesn't need its own approval, but only if it's on the approved list. [v5] And when there's only one person in IT, somebody outside IT reads the system's own log.

## Where to go next (outro)

[links] So the control never goes away. It moves, and you have to know where to look for it. [next] In the next video, we stay with one change from start to finish. Somebody asks for it in March, and we'll follow the paper, step by step, until it's live.
