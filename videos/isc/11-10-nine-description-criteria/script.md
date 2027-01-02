---
number: 11.10
title: The nine description criteria
subtitle: DC1 to DC9, written out for one system
bear: books
voice: Reece
spoken: shine
links: The System Description: the chapter, practice questions, and a simulation
---

## Nine things a customer should be told (hook)

```screen
# A system description __@nl answers nine questions__
[left 38]
image typewriter 1:1 w=480
[right]
text @cant A customer __@cant+0.5=line cannot walk in and look__
text @ds So for __@ds+0.3 a SOC 2 report__, // __@mg=line management__ describes the system
big @dc The list: // __@dc+0.3* the description criteria, DC1 to DC9__
--- @hs
# A buyer of a house __@same asks the same things__
buckets h=210
- @h1 ![realtor] What comes with it?
  - @sm1 DC1, DC2, DC3
- @h2 ![landlord-and-tenant-locks] Who looks after what?
  - @sm2 DC5, DC6, DC7
- @h3 ![roof-leak] What went wrong, or changed?
  - @sm3 DC4, DC8, DC9
```

When a company does your payroll, [cant] you can't walk in and look around. So [ds] for a {SOC 2|sock two} report, [mg] its management describes the system in writing. And it can't just say whatever it likes. [nl] There are nine things that it has to cover. [dc] They're called the description criteria, {DC1|D C one} to {DC9|D C nine}. [hs] Think of somebody who's buying a house. They'd want to know three things. [h1] What comes with it? [h2] Who looks after what? [h3] And what's gone wrong, or changed? [same] The nine criteria ask [sm1] the same [sm2] three [sm3] things. [title] In this video, we'll start with a blank page, and write a description of Bear's payroll system, one criterion at a time.

## The service, and its promises (svc)

```screen
# DC1: what is __@clr the service__?
[left 38]
image payroll-batch-oven 1:1 w=480
[right]
text What Bear Co. does for small businesses:
list plain
- @b1 __@b1+0.3=line Works out__ the pay
- @b2 __@b2+0.3=line Sends__ the payments to the bank
- @b3 __@b3+0.5=line Shows it all__ on a website
text @rdr Now a reader knows __@rdr+0.5 what was examined__
--- @pv
# With privacy, DC1 asks __@who whose decision it is__
cards h=250
- @pr ![many-clients-one-provider] The clients decide ;; Bear Co. is __@pr2* a processor__
- @co ![boss] Bear Co. decides ;; Bear Co. is __@co2=black a controller__
text @use Who says __@use+0.3=line what the data is used for__?
--- @d2
# DC2: what does the company __@d2+1.5 promise__?
[left 38]
image promise-to-customers 1:1 w=480
[right]
text The name on the exam:
big @nm Principal service commitments // and __@nm2=line system requirements__
text @mn Principal means __@mn+0.3 the main ones__, // for __@gen=line customers in general__
--- @every
# The promise itself __@its has to be on the page__
table What Bear Co. promises | <In the description?
- @every Every client: the website works ((@up=black 99.9%)) of the month | <__@in1 Yes__
- @one One client: its reports on paper | <__@out1=black It can stay out__
- @see "See your contract" | <__@see2=yellow Fails DC2__
```

First, [clr] what's the service? That's {DC1|D C one}. [b1] Bear works out the pay for small businesses. [b2] It sends the payments to the bank. [b3] And it has a website, where they can see it all. [rdr] Now a reader knows which services were examined. [pv] If privacy is part of the examination, there's one more thing to say. [use] Who decides what the data is used for? [pr] If Bear's clients decide, [pr2] Bear is a processor. [co] If [who] Bear decides, [co2] it's a controller. [d2] Next, what does Bear promise? That's {DC2|D C two}. [nm] On the exam, the promises are called principal service commitments, and [nm2] what the system has to do to keep them is called system requirements. [mn] Principal just means the main ones, [gen] that customers in general rely on. [every] Every client is promised a website that works [up] 99.9 percent of each month, [in1] so that goes in. [one] One client is promised its reports on paper. That's a special deal, [out1] so it can stay out. [see] And what if the page only says, "See your contract"? [see2] That fails. [its] The promise has to be right there, where a reader can see it.

## Five kinds of parts (parts)

```screen
# DC3: what is the system __@d3+1 made of__?
table The five parts | <At Bear Co.
- @i __@i+0.2=line Infrastructure__ | <__@i2=black Servers, and the network__
- @s __@s+0.2=line Software__ | <__@s2=black The payroll program, and its database__
- @p __@p+0.3=line People__ | <__@p2=black They build it, run it, answer the phone__
- @pc __@pc+0.3=line Procedures__ | <__@pc2=black The steps that they follow__
- @da __@da+0.5=line Data__ | <__@da2=black Hours, pay rates, payslips__
--- @edge
# DC3 also says __@edge+0.5 where the system stops__
[left 40]
image in-or-out-of-payroll 1:1 w=500
[right]
text Inside: __@ins=line what the payroll needs__
text @inv Outside: __@inv+0.5=line another program sends the invoices__
text @ez A reader could __@ez+0.5=yellow easily get that wrong__
big @sw So the description says: // __@sw+1 "This is not part of the system."__
```

[d3] {DC3|D C three} asks what the system is made of. There are five kinds of parts. [i] Infrastructure is [i2] the servers and the network. [s] Software is [s2] the payroll program and its database. [p] People are the ones [p2] who build it, run it, and answer the phone. [pc] Procedures are [pc2] the steps that they follow. [da] And data is [da2] the hours, the pay rates, and the payslips that come out. [edge] Then it says where the system stops. Whatever [ins] the payroll needs is inside. [inv] But Bear sends its clients their invoices from another program, and nobody examined that one. [ez] A reader could easily think that somebody did. [sw] So the description says it in so many words: this isn't part of the system.

## A control you can test (own)

```screen
# DC5: __@d5+1 the company's own controls__
[left 38]
image access-list-review 1:1 w=480
[right]
text @oc One by one, __@oc+0.8=line for every criterion that applies__
text @wk "Access is reviewed __@pd=yellow periodically__ // by __@ap=yellow the appropriate people__."
big @nt What would you test? __@nt2=yellow Nothing__
--- @good
# This one says __@tst who, what, how, and when__
text @good "__@wh=line Every three months,__ __@wo=line the security manager__ __@ho=line compares__ __@wt=line the list of logins__ // __@ho2=line with the list of staff__, and __@g2=line shuts off__ anybody who has left."
table
- @wo Who | <__@wo+0.5=black The security manager__
- @wt What | <__@wt+0.5=black The list of logins__
- @ho How | <__@ho+0.5=black Compares it with the list of staff__
- @wh When | <__@wh+0.5=black Every three months__
big @real Only controls that __@real+0.8 somebody really does__
```

Now, who looks after what? [d5] Start with Bear itself. {DC5|D C five} asks for its own controls, [oc] one by one, for every criterion that applies. Here's how not to write one. [wk] "Access is reviewed [pd] periodically, by [ap] the appropriate people." [nt] What would you test? [nt2] You can't test anything, because it doesn't say who, or when. [good] Now listen to this one. "Every three months, the security manager compares the list of logins with the list of staff, and [g2] shuts off anybody who's left." [wo] Who does it? The security manager. [wt] What do they look at? The list of logins. [ho] How? They compare it [ho2] with the list of staff. [wh] And when? Every three months. [tst] Now you can test it. [real] One more thing. Only write down a control that somebody really does.

## The customer's part (cust)

```screen
# Bear Co. cannot know __@gone that the clerk has gone__
[left 38]
image left-but-still-has-keys 1:1 w=480
[right]
list plain
- @q1 A client's clerk __@q1+1=line quits__
- @q2 The login __@q2+0.3=yellow still works__
- @q3 The client has to __@q3+0.5 take it away__
--- @nm6
# DC6: the controls that __@d6 customers have to do__
text @nm6 The name: __@nm6+0.8* complementary user entity controls__ (CUECs)
text @ue A user entity is __@ue+0.3=line a customer__
table Is it a CUEC? |
- @y1 The client takes away old logins | <__@y1+1 Yes:__ __@y2=line a promise depends on it__
- @n1 The client sends in the right hours | <__@n2=black No:__ a duty, __@n3=line for the contract__
```

Some of the work isn't Bear's at all. [q1] Say that a clerk at one of its clients quits. [q2] The clerk's login still works, and shows what everybody earns. Bear can't know that [gone] the clerk has gone. So its own controls aren't enough. [q3] The client has to take that login away. [nm6] This is called a complementary user entity control, or {CUEC|C U E C}. [ue] A user entity is just a customer. And [d6] {DC6|D C six} asks Bear to list all of them. [y1] So taking away the login goes on the list, because [y2] Bear's promise of security depends on it. [n1] Sending in the right hours is the client's job, too. [n2] But that's a duty, and [n3] it goes in the contract or the manual. It isn't a control that Bear was counting on.

## The vendor's part (vend)

```screen
# DC7: a vendor that __@cn the promises depend on__
[left 38]
image data-center 1:1 w=480
[right]
text @kf Kingfisher Industries // __@kf+0.5=line runs the building__ with the servers
big @so It is a __@so+0.5* subservice organization__
--- @two
# There are __@two+0.5 two ways__ to show a vendor
table The vendor's controls | <Carve-out method | <Inclusive method
- @cv Are they in the description? | <__@cv2=black No__ | <__@iv2 Yes__
- @wt7 Do you test them? | <__@cv3=black No__ | <__@iv3 Yes__
text @csoc With a carve-out, say __@c1=line what it does__, __@c2=line which criteria__ it helps to meet, // and which __@c3=line kinds of controls__ are counted on
--- @ei
# Both ways, say how the company __@ei+1 checks on it__
[left 38]
image filing-cabinet 1:1 w=460
[right]
text @dr A report __@dr+0.3=yellow in a drawer__ is not a check
list ticks
- @k1 Somebody __@k1+0.3 reads it__
- @k2 The right __@k2+0.5 building and months__?
- @k3 What __@k3+0.3 went wrong__?
- @k4 Does it __@k4+0.3 matter here__?
```

And some of the work belongs to a vendor. [kf] Kingfisher runs the building where Bear keeps its servers. Bear can't [cn] keep its promises without Kingfisher's controls. [so] So Kingfisher is a subservice organization, and it comes under {DC7|D C seven}. [two] There are two ways to show it. [cv] In the carve-out method, Kingfisher's own controls [cv2] aren't in the description, [wt7] [cv3] and you don't test them. In the inclusive method, [iv2] they are in there, next to Bear's, [iv3] and you do test them. [csoc] With a carve-out, Bear still says [c1] what Kingfisher does, [c2] which criteria it helps to meet, [c3] and what kinds of controls Bear is counting on. [ei] And both ways, Bear has to say how it checks on Kingfisher. [dr] A report that sits in a drawer isn't a check. [k1] Somebody has to read it. [k2] Does it cover the right building, and the right months? [k3] What went wrong there? [k4] And does it matter to Bear?

## Who updates the machines? (cloud)

```screen
# In the cloud, __@wdw who does which job__?
[left 38]
image rented-kitchen 1:1 w=500
[right]
text @rc Bear Co. could __@rc+0.8=line rent its servers__
text @pv7 The cloud provider is __@pv7+0.5 a vendor__, // so it comes under __@pv7+1.5=line DC7__
--- @os
# One job __@mv moves__, and two stay where they are
table The job | <__@rm=black Rent the machines__ // (infrastructure // as a service) | <__@rp=black Rent a platform__ // (platform // as a service)
- @os Update the operating system | <__@ia Bear Co.: DC5__ | <__@pa=black The provider: DC7__
- @bl Guard the building | <__@bl+0.5=black The provider__ | <__@bl+0.8=black The provider__
- @ac Decide who opens the data | <__@ac+0.5 Bear Co.__ | <__@ac+0.8 Bear Co.__
```

[rc] Now, say that Bear had no servers of its own, and rented them in the cloud. [pv7] The provider would be a vendor, just like Kingfisher. So you'd ask [wdw] who does which job. [os] Take one of them, keeping the operating system up to date. [rm] If Bear rents only the machines, that's called infrastructure as a service. [ia] Bear puts the operating system on them, so Bear updates it. It's Bear's own control, and it goes under {DC5|D C five}. [rp] If Bear rents a platform that's ready to use, that's platform as a service. [pa] Now the provider does the updates, so that job [mv] moves to {DC7|D C seven}. [bl] Two jobs never move. The building is always the provider's to guard. [ac] And it's always up to Bear who can open the data.

## What went wrong (wrong)

```screen
# DC4: was it __@inc an incident__?
fork
- @blk Did management have to step in? | @blk2 No > __@blk2+0.3=black A normal day__
- @stp Did __@cfa=line a control fail__, or __@cfp=line a main promise__? | @cf2 No > __@cf2+0.3=black Leave it out__
- @din (end) __@din+0.5 Describe it__
--- @jn
# June: __@six far more time__ than the promise allows
[left 72]
stack max=360 What 99.9% of a ((@jn2=black 30-day)) month allows
- @alw gray 43 ;; ((@alw+0.3 About 43 minutes))
stack max=360 An update that __@upd=line nobody had tested__
- @six green 360 ;; ((@six+0.5 6 hours))
--- @wr
# So the description __@fo says four things__
doc System incidents ;; Bear Co.'s description
- @w1 (hl@w1+0.4) What happened | An update took the site down
- @w2 (hl@w2+0.4) When | On June 14, from noon
- @w3 (hl@w3+0.4) How bad | Six hours, for every client
- @w4 (hl@w4+0.4) What was done | Every update is tested first
--- @tr
# Telling the story __@nf=yellow does not fix the control__
cards h=250
- @tr ![newspaper] The description ;; Now it is __@rt right__
- @ctl ![roof-leak] The control that failed ;; Its opinion __@bad=yellow can still be bad__
```

Now, what went wrong? That's [inc] {DC4|D C four}. [blk] Say that somebody tries to get in, and the firewall stops them. Nobody had to step in, [blk2] so that's a normal day. [stp] An incident is when management has to step in. And it goes in the description [cfa] if a control failed, or [cfp] if a main promise was badly broken. [cf2] If neither one happened, leave it out. [din] Otherwise, describe it. [jn] Here's Bear's. In a month of [jn2] 30 days, 99.9 percent [alw] leaves about 43 minutes. In June, [upd] an update that nobody had tested took the website down [six] for six hours. [wr] So Bear writes down [fo] four things. [w1] What happened: an update took the website down. [w2] When: on June 14, from noon. [w3] How bad it was: six hours, for every client. [w4] And what was done about it: now, every update is tested first. [tr] But here's a trap. All of that makes the description [rt] right. It [nf] doesn't fix [ctl] the control that failed. So your opinion on the controls [bad] can still be a bad one.

## Not relevant, or not done? (rel)

```screen
# DC8: a criterion __@d8+1 that does not fit__
[left 38]
image not-relevant-or-not-done 1:1 w=500
[right]
text @np __@np+0.3=line No pool__? Then __@np2 no fence around it__
text @cns Privacy has a criterion __@cns+1=line about consent__
table Who asks people? |
- @em The employers | <__@em+0.5=line They collect, and they ask__
- @ne Bear Co. | <__@ne+0.3=line Never does__
big @nr Not relevant, __@nr2* and say why__
--- @nf8
# A pool with no fence is __@nm8=yellow not met__
[left 38]
image hard-drive 1:1 w=460
[right]
list plain
- @o1 Old computers __@o1+0.5=line are thrown out__
- @o2 There are __@o2+0.5=yellow no steps for wiping them__
text @o3 "Not relevant"? __@o3b=yellow No__
big @o4 The system does it, // so the criterion __@o4+1 is relevant__
```

Next is [d8] {DC8|D C eight}. Some criteria don't fit the system at all. [np] A house with no pool [np2] doesn't need a fence around one. Here's one for Bear. [cns] When privacy is examined, one criterion is about asking people for their consent. [em] But it's the employers who collect the data, and who ask. [ne] Bear never does. [nr] So Bear can say that it isn't relevant, [nr2] and say why. [nf8] But what if there is a pool, and no fence? [o1] Bear throws out its old computers, [o2] and has no steps for wiping them first. [o3] Could it call that one "not relevant," too? [o3b] No. [o4] Bear does throw out computers, so the criterion is relevant. [nm8] It just isn't met, and that's a finding about the controls.

## What changed (chg)

```screen
# DC9: __@c9 what changed__ during the year?
timeline 0..12 pad=0
- @yr 0 w=300 January 1
- @apr 3 w=300 __@dt April 1__
- @yr 12 w=300 December 31
- @bf span gray 0..3 One signature
- @af span green 3..12 Two signatures on every pay run
text @td With only today's rule, a reader thinks // that it __@td2=yellow always took two__
--- @ty
# Only __@t2 a Type 2 report__ has DC9
table The report | <What it covers | <DC9?
- @ty Type 2 | <__@ty+0.5=black A period__ | <__@ty3 Yes: date, before, after__
- @t1 Type 1 | <__@t1+0.5=black One day__ | <__@t1b=black No__
```

The last one is {DC9|D C nine}. [c9] What changed? [yr] Take Bear's year. [bf] Until the end of March, one manager signed off every pay run. [apr] Since April 1, [af] it takes two. So Bear gives [dt] the date, and says how it worked before, and how it works now. [td] If it only wrote about today, a reader would think that [td2] it always took two. [ty] This one is for a [t2] Type 2 report, because that covers a whole period, [ty3] so there's a before and an after. [t1] A Type 1 describes the system on one day, [t1b] so it has no {DC9|D C nine}.

## Three things that spoil it (spoil)

```screen
# All nine are there, and it __@sp=yellow can still fail__
buckets h=200
- @x1 ![warehouse-going-up] It is not there
  - @x1b A second data center // that is __@x1c=yellow only a plan__
- @x2 ![dusty-files] Nobody does it
  - @x2b A control that is // __@x2c=yellow only on paper__
- @x3 ![sales-brochure-trimmed] Nobody can check it
  - @x3b "The __@x3c=yellow safest payroll__ // in the country"
```

So the page has all nine. But [sp] it can still fail. [x1] It fails if it describes something that isn't there, [x1b] like a second data center [x1c] that's only a plan. [x2] It fails if it describes a control [x2b] that's only [x2c] on paper, and nobody does it. [x3] And it fails if it makes a claim that nobody can check, [x3b] like [x3c] "the safest payroll in the country." Take those out before management signs.

## All nine on one page (recap)

```screen
# The nine criteria, __@al on one page__
recap
- @r1 :file-text: DC1, DC2 | @r1b The service, and __@r1b+1* its main promises__
- @r2 :layers: DC3 | @r2b Five parts, and __@r2b+1* where it stops__
- @r3 :users: DC5, DC6, DC7 | @r3b Controls: __@r3b* the company's, customers', vendors'__
- @r4 :triangle-alert: DC4 | @r4b Incidents: __@r4b+0.3* what, when, how bad, what was done__
- @r5 :circle-slash: DC8 | @r5b Not relevant is __@r5b+0.3* not the same as not met__
- @r6 :calendar-days: DC9 | @r6b In a Type 2: __@r6b+0.3* the date, before, and after__
```

Here they are, [al] on one page. [r1] {DC1|D C one} and two are [r1b] the service, and its main promises. [r2] {DC3|D C three} is [r2b] the five parts, and where the system stops. [r3] Five, six, and seven are the controls: [r3b] the company's own, its customers', and its vendors'. [r4] {DC4|D C four} is the incidents. [r4b] What happened, when, how bad it was, and what was done. [r5] {DC8|D C eight} is for what doesn't fit, [r5b] and that isn't the same as not met. [r6] And {DC9|D C nine} is what changed. [r6b] Give the date, the before, and the after.

## Where to go next (outro)

[links] So read a description as if you were buying the house, and ask what the seller would rather not say. [next] In the next video, we'll go back to the beginning, and see what has to be settled before the work on a {SOC|sock} report can start. [date] See you on the next page.
