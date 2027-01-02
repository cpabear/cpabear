---
number: 7.4
title: Where you are and where // you want to be: the NIST CSF
subtitle: A better answer to "are we secure?"
bear: chart
spoken: shine
---

## A question with two bad answers (hook)

```screen
# The __@a0* NIST Cybersecurity Framework__
[left 42]
image framework-scaffold 1:1 w=460
[right]
list plain
- @a1 A guide to __@a1b managing cybersecurity__
- @a2 From the __@a2b National Institute of // Standards and Technology__
- @a3 For __@a3b any company__, big or small
- @a4 And __@a4b=yellow nobody has to__ use it
small CSF is short for Cybersecurity Framework
--- @h0
# __@h0b "Are we secure?"__
[left 46]
image board 1:1 w=520
[right]
list plain
- @h01 The board has __@h02 20 minutes__ for this
- @img It asks __@img2* the chief information // security officer__
--- @h1
# What can she __@h1a say__?
table Her answer | The trouble
- @h1b __@h1c Yes__ | One bad morning, and __@h1d=yellow it's wrong__
- @h2 __@h2b No__ | Then __@h2c=yellow what did she do all year__?
- @h3 __@h3b It depends__ | __@h3c=yellow Nobody can vote__ on it
```

[a0] The NIST Cybersecurity Framework is [a1] a guide to [a1b] managing cybersecurity. [a2] It comes from a U.S. agency, the [a2b] National Institute of Standards and Technology. [a3] [a3b] Any company can use it, big or small, [a4] and [a4b] nobody has to. [pause 0.8] [h0] [h01] Bear Co.'s board has [h02] twenty minutes for cybersecurity. [img] So one of the directors looks at [img2] the chief information security officer, and asks, [h0b] are we secure? [h1] [h1b] If [h1a] she says [h1c] yes, she's one bad morning away from [h1d] being wrong. [h2] If she says [h2b] no, they'll want to know what she's been [h2c] doing all year. [h3] And [h3b] "it depends" is true, but [h3c] nobody can vote on it. [title] In this video, we'll give her an answer that a board can use. It says [profile] where Bear is, where it wants to be, and what's missing [steps] in between. That's what the NIST Cybersecurity Framework is for.

## One bad night (night)

```screen
# Bear Co. has __@n0 an online store__
[left 46]
image online-store-profile 1:1 w=520
[right]
list plain
- @n1 Somebody listed __@n1b every system__
- @n1c And __@n1d what could happen__ to each one
- @n2 Only __@n2b* three people__ can change an order
--- @n3
# One night, somebody gets into __@n3b=yellow an account__
[left 46]
image alarm-watch 1:1 w=520
[right]
list plain
- @n3c __@n3d 1:10 a.m.__ An alert goes off
- @n4 __@n4b 1:25 a.m.__ The account is shut off
- @n5 __@n5b* 6:00 a.m.__ The orders are right again
- @n5c And __@n5d the customers__ have been told
--- @fx
# What did you __@fx2 just see__?
svg h=470
<g data-at="f1" data-fx="fade"><picture name="catalog" x="140" y="210" width="220" height="210" /></g><text data-at="f1" x="140" y="300" text-anchor="middle">They knew</text><text data-at="f1" x="140" y="344" text-anchor="middle">what they had</text><text data-at="f1b" x="140" y="430" text-anchor="middle" font-weight="500" hl="f1b">Identify</text>
<g data-at="f2" data-fx="fade"><picture name="castle-layers" x="465" y="210" width="220" height="210" /></g><text data-at="f2" x="465" y="300" text-anchor="middle">They limited</text><text data-at="f2" x="465" y="344" text-anchor="middle">who could touch it</text><text data-at="f2b" x="465" y="430" text-anchor="middle" font-weight="500" hl="f2b">Protect</text>
<g data-at="f3" data-fx="fade"><picture name="radar" x="790" y="210" width="220" height="210" /></g><text data-at="f3" x="790" y="300" text-anchor="middle">They</text><text data-at="f3" x="790" y="344" text-anchor="middle">noticed</text><text data-at="f3b" x="790" y="430" text-anchor="middle" font-weight="500" hl="f3b">Detect</text>
<g data-at="f4" data-fx="fade"><picture name="siren" x="1115" y="210" width="220" height="210" /></g><text data-at="f4" x="1115" y="300" text-anchor="middle">They did</text><text data-at="f4" x="1115" y="344" text-anchor="middle">something</text><text data-at="f4b" x="1115" y="430" text-anchor="middle" font-weight="500" hl="f4b">Respond</text>
<g data-at="f5" data-fx="fade"><picture name="cycle" x="1440" y="210" width="220" height="210" /></g><text data-at="f5" x="1440" y="300" text-anchor="middle">They got</text><text data-at="f5" x="1440" y="344" text-anchor="middle">back to normal</text><text data-at="f5b" x="1440" y="430" text-anchor="middle" font-weight="500" hl="f5b">Recover</text>
```

It's easier if something goes wrong, so let's break something. Bear has [n0] an online store. [n1] Weeks ago, somebody listed [n1b] every system that it runs on, [n1c] and [n1d] what could happen to each one. [n2] They made sure that only [n2b] three people can change an order. [n3] Then, one night, somebody gets into [n3b] one of those three accounts, and starts changing where the orders go. [n3c] At [n3d] ten past one, an alert goes off. [n4] By [n4b] 1:25, the account's shut off. [n5] And by [n5b] six, the orders are right again, [n5c] and [n5d] the customers have been told. [fx] Now look at what you [fx2] just saw. [f1] They knew what they had. That's [f1b] Identify. [f2] They limited who could touch it. [f2b] Protect. [f3] They noticed. [f3b] Detect. [f4] They did something about it. [f4b] Respond. [f5] And they got back to normal. [f5b] Recover. Those are five of the six functions in the framework.

## The one in the middle (ring)

```screen
# Who decided on __@g0 only three people__?
[left 42]
image compass 1:1 w=450
[right]
big @gv The sixth function: __@gv2* Govern__
list plain
- @gv3 __@gv3b The strategy__, and __@gv3c the policies__
- @gv4 And __@gv4b who is responsible__ for what
- @gv5 New in __@gv5b version 2.0__, from __@gv5c 2024__
--- @rg
# The other five __@nos=yellow* aren't steps__
svg h=620
<path d="M480 204L480 152.2" fill="none" stroke="var(--road)" stroke-width="4" /><picture name="catalog" x="480" y="143.2" width="130" height="130" /><text x="561" y="90.2" font-weight="500" hl="r1">Identify</text>
<path d="M578.9 270.3L645.3 254.3" fill="none" stroke="var(--road)" stroke-width="4" /><picture name="castle-layers" x="740.4" y="296.4" width="130" height="130" /><text x="821.4" y="243.4" font-weight="500" hl="r2">Protect</text>
<path d="M568.2 411.6L582.2 419.6" fill="none" stroke="var(--road)" stroke-width="4" /><picture name="radar" x="640.9" y="544.5" width="130" height="130" /><text x="640.9" y="586.5" text-anchor="middle" font-weight="500" hl="r3">Detect</text>
<path d="M391.8 411.6L377.8 419.6" fill="none" stroke="var(--road)" stroke-width="4" /><picture name="siren" x="319.1" y="544.5" width="130" height="130" /><text x="319.1" y="586.5" text-anchor="middle" font-weight="500" hl="r4">Respond</text>
<path d="M381.1 270.3L314.7 254.3" fill="none" stroke="var(--road)" stroke-width="4" /><picture name="cycle" x="219.6" y="296.4" width="130" height="130" /><text x="138.6" y="243.4" text-anchor="end" font-weight="500" hl="r5">Recover</text>
<picture name="compass" x="480" y="344" width="140" height="140" /><text x="480" y="386" text-anchor="middle" font-weight="500" hl="rg2">Govern</text>
<text data-at="rg2" x="1060" y="246" font-weight="500">Govern steers the others</text>
<text data-at="all" x="1060" y="346" font-weight="500" hl="all2*">All six run all the time</text>
```

And who decided that [g0] only three people could change an order? [gv] That's the sixth one, [gv2] Govern. [gv3] It covers [gv3b] the strategy, [gv3c] the policies, [gv4] and [gv4b] who's responsible for what. [gv5] It's new in [gv5b] version 2.0, which came out in [gv5c] 2024, [rg] and it sits in the middle, because [rg2] it steers all of the others. And they [nos] aren't steps. In the story, they came one after another. But Bear doesn't stop [r1] identifying when it starts to [r2] protect. [r3] Somebody's watching tonight, and the plans for [r4] responding and [r5] recovering have to be ready before anybody needs them. [all] All six run at the same time, [all2] all the time.

## What moved to Govern (moved)

```screen
# Identify __@s1b finds things out__
[left 42]
image catalog 1:1 w=450
[right]
list plain
- @s1c What __@s1d the store runs on__
- @s1e And __@s1f what could happen__ to it
--- @s2
# Somebody has to decide __@s2b how much risk is OK__
[left 46]
image board 1:1 w=520
[right]
list
- (v@s2c) The store is __@s2d down for an afternoon__
- (x@s2e) __@s2f=yellow The customer list__ gets out
text @s2g That is __@s2h* the risk management strategy__
--- @s3
# Where does __@s3a the strategy__ go?
buckets h=230
- @s3b ![catalog] Version 1.1
  - @s3c __@s3d Identify__
- @s4 ![compass] Version 2.0
  - @s4b __@s4c* Govern__
text @s5 Govern is where __@s5b you set the rules__
--- @u1
# __@u1b* Suppliers__ moved to Govern, too
[left 46]
image watching-the-provider 1:1 w=520
[right]
list plain
- @u2 Decide __@u2b what they have to do__
- @u3 Check them __@u3b before you sign__
- @u4 Watch them __@u4b as long as it lasts__
--- @i1
# What did the bad night __@i1b teach them__?
[left 42]
image diary-with-gaps 1:1 w=440
[right]
big @i2 __@i2b* Identify__ has a place for improvements
text @i3 Lessons from __@i3b all six functions__ go there
```

Some of the work moved when Govern arrived. Under Identify, Bear [s1b] finds things out, [s1c] like what [s1d] the store runs on, [s1e] and [s1f] what could happen to it. [s2] But somebody has to decide [s2b] how much of that risk Bear can live with. [s2c] The directors say that the store can be [s2d] down for an afternoon, [s2e] but [s2f] the customer list can't get out. [s2g] That's part of [s2h] the risk management strategy. [s3] [s3b] In version 1.1, [s3a] the strategy was [s3c] under [s3d] Identify, too. [s4] In 2.0, [s4b] it's in [s4c] Govern, and it isn't the only thing that moved. [s5] So think of Govern as the place where Bear [s5b] sets the rules, for its own people, and for anybody else it depends on. [pause 0.8] [u1] That's why [u1b] the risk from suppliers is there now, too. [u2] You decide [u2b] what a supplier has to do about security. [u3] You check it [u3b] before you sign. [u4] And you watch it for [u4b] as long as the contract lasts. [i1] And what about the lessons from [i1b] that bad night? [i2] Those go under [i2b] Identify. [i3] It collects what to improve [i3b] from all six functions.

## Where Bear is (profile)

```screen
# __@c0* The Core__ is a long list of outcomes
[left 42]
image checklist 1:1 w=450
[right]
big @c1 __@c1b "Backups are tested."__
list plain
- @c2 It says __@c2b what should be true__
- @c3 It __@c3b=yellow doesn't say how__
- @c4 The store chooses __@c4b 40__
small The 40 are its own choice, and not the framework's.
--- @p0
# Where it is, and __@p0b where it wants to be__
svg h=490
<text x="0" y="44">Govern</text><g data-at="p1" data-fx="fade"><rect x="230" y="0" width="60" height="60" fill="var(--building)" /><rect x="306" y="0" width="60" height="60" fill="var(--building)" /><rect x="382" y="0" width="60" height="60" fill="var(--building)" /><rect x="458" y="0" width="60" height="60" fill="var(--building)" /><rect x="534" y="0" width="60" height="60" fill="var(--building)" /></g><g data-at="p2!" data-fx="fade"><rect x="610" y="0" width="60" height="60" fill="var(--track)" /><rect x="686" y="0" width="60" height="60" fill="var(--track)" /><rect x="762" y="0" width="60" height="60" fill="var(--track)" /></g><g data-at="p3!" data-fx="fade"><rect x="610" y="0" width="60" height="60" fill="var(--green)" /><rect x="686" y="0" width="60" height="60" fill="var(--green)" /><rect x="762" y="0" width="60" height="60" fill="var(--green)" /></g><text x="0" y="128">Identify</text><g data-at="p1" data-fx="fade"><rect x="230" y="84" width="60" height="60" fill="var(--building)" /><rect x="306" y="84" width="60" height="60" fill="var(--building)" /><rect x="382" y="84" width="60" height="60" fill="var(--building)" /><rect x="458" y="84" width="60" height="60" fill="var(--building)" /><rect x="534" y="84" width="60" height="60" fill="var(--building)" /><rect x="610" y="84" width="60" height="60" fill="var(--building)" /></g><g data-at="p2!" data-fx="fade"><rect x="686" y="84" width="60" height="60" fill="var(--track)" /></g><g data-at="p3!" data-fx="fade"><rect x="686" y="84" width="60" height="60" fill="var(--green)" /></g><text x="0" y="212">Protect</text><g data-at="p1" data-fx="fade"><rect x="230" y="168" width="60" height="60" fill="var(--building)" /><rect x="306" y="168" width="60" height="60" fill="var(--building)" /><rect x="382" y="168" width="60" height="60" fill="var(--building)" /><rect x="458" y="168" width="60" height="60" fill="var(--building)" /><rect x="534" y="168" width="60" height="60" fill="var(--building)" /><rect x="610" y="168" width="60" height="60" fill="var(--building)" /><rect x="686" y="168" width="60" height="60" fill="var(--building)" /></g><g data-at="p2!" data-fx="fade"><rect x="762" y="168" width="60" height="60" fill="var(--track)" /><rect x="838" y="168" width="60" height="60" fill="var(--track)" /></g><g data-at="p3!" data-fx="fade"><rect x="762" y="168" width="60" height="60" fill="var(--green)" /><rect x="838" y="168" width="60" height="60" fill="var(--green)" /></g><text x="0" y="296">Detect</text><g data-at="p1" data-fx="fade"><rect x="230" y="252" width="60" height="60" fill="var(--building)" /><rect x="306" y="252" width="60" height="60" fill="var(--building)" /><rect x="382" y="252" width="60" height="60" fill="var(--building)" /><rect x="458" y="252" width="60" height="60" fill="var(--building)" /></g><g data-at="p2!" data-fx="fade"><rect x="534" y="252" width="60" height="60" fill="var(--track)" /><rect x="610" y="252" width="60" height="60" fill="var(--track)" /></g><g data-at="p3!" data-fx="fade"><rect x="534" y="252" width="60" height="60" fill="var(--green)" /><rect x="610" y="252" width="60" height="60" fill="var(--green)" /></g><text x="0" y="380">Respond</text><g data-at="p1" data-fx="fade"><rect x="230" y="336" width="60" height="60" fill="var(--building)" /><rect x="306" y="336" width="60" height="60" fill="var(--building)" /><rect x="382" y="336" width="60" height="60" fill="var(--building)" /><rect x="458" y="336" width="60" height="60" fill="var(--building)" /></g><g data-at="p2!" data-fx="fade"><rect x="534" y="336" width="60" height="60" fill="var(--track)" /></g><g data-at="p3!" data-fx="fade"><rect x="534" y="336" width="60" height="60" fill="var(--green)" /></g><text x="0" y="464">Recover</text><g data-at="p1" data-fx="fade"><rect x="230" y="420" width="60" height="60" fill="var(--building)" /><rect x="306" y="420" width="60" height="60" fill="var(--building)" /></g><g data-at="p2!" data-fx="fade"><rect x="382" y="420" width="60" height="60" fill="var(--track)" /><rect x="458" y="420" width="60" height="60" fill="var(--track)" /><rect x="534" y="420" width="60" height="60" fill="var(--track)" /></g><g data-at="p3!" data-fx="fade"><rect x="382" y="420" width="60" height="60" fill="var(--green)" /><rect x="458" y="420" width="60" height="60" fill="var(--green)" /><rect x="534" y="420" width="60" height="60" fill="var(--green)" /></g><g data-at="p1" data-fx="fade"><text x="1060" y="96" font-weight="500" style="font-size:84px">28</text><text x="1190" y="124" class="ax">True today</text></g><text data-at="p1" x="1190" y="76" hl="p1b*">Current Profile</text><g data-at="p2" data-fx="fade"><text x="1060" y="266" font-weight="500" style="font-size:84px">40</text></g><text data-at="p2" x="1190" y="256" hl="p2b*">Target Profile</text><g data-at="p3" data-fx="fade"><text x="1060" y="436" font-weight="500" style="font-size:84px">12</text></g><text data-at="p3" x="1190" y="426" hl="p3b*">The gap</text>
--- @w1
# Now she has __@w1b something to say__
[left 46]
image now-and-goal-profiles 1:1 w=500
[right]
list plain
- @w2 __@w2b We are here__: 28
- @w3 __@w3b We want to be there__: 40
- @w4 __@w4b* These 12__ are what is missing
--- @w5
# 28 out of 40 __@w5b=yellow* isn't a grade__
[left 42]
image gauge 1:1 w=440
[right]
list plain
- @w6 The framework __@w6b doesn't give any__
- @w7 It is __@w7b* voluntary__, so nobody checks
--- @k1
# What if you don't know __@k1b what to aim for__?
[left 42]
image signpost 1:1 w=440
[right]
big @k2 Look for __@k2b* a Community Profile__
text @k3 Made by a group, such as __@k3b your industry__, // for companies with __@k3c the same needs__
```

So back to the board. Under those six functions, the framework has a long list of outcomes. That list is called [c0] the Core. An outcome says what should be true, like, [c1] [c1b] "backups are tested." [c2] [c2b] [c3] It doesn't say [c3b] how. Bear goes through the list for its online store, [c4] and picks [c4b] 40 that matter. That's Bear's own number, and not the framework's. [p0] [p1] Today, 28 of them are true. That's its [p1b] Current Profile. [p2] It [p0b] wants all 40. That's its [p2b] Target Profile. [p3] And the 12 in green are [p3b] the gap. [w1] Now she's got [w1b] something to say. Not yes, and not no. [w2] [w2b] We're here, [w3] [w3b] we want to be there, [w4] and [w4b] these 12 are what's missing. [w5] But 28 out of 40 [w5b] isn't a grade. [w6] The framework [w6b] doesn't give any. [w7] It's [w7b] voluntary, so nobody's checking up on Bear. [pause 0.8] [k1] What if you don't know [k1b] what to aim for? [k2] There may be [k2b] a Community Profile. [k3] That's a list that a group has made, say, [k3b] your industry, for companies with [k3c] the same needs.

## Closing one gap (steps)

```screen
# __@e0 Five steps__ close a gap
table Step | What it means
- @e1 1. __@e1b* Scope the Profile__ | It covers __@e1d only the store__
- @e2 2. __@e2b* Gather the information__ | __@e2d Policies__, and the store's needs
- @e3 3. __@e3b* Create the Profile__ | What is true __@e3d now__, and what you __@e3e want__
--- @e4
# Step four: __@e4b* analyze the gaps__, and __@e4c plan__
[left 46]
image restore-test 1:1 w=520
[right]
buckets
- @d1 Now
  - @d1b __@d1c Backed up__ nightly
  - @d1d __@d1e=yellow Never restored__
- @d2 Wanted
  - @d2b __@d2c A tested restore__
--- @e5
# Step five: __@e5b* implement it__, and __@e5c update__
doc Action plan ;; Bear Co., online store
- @d3 (hl@d3) Who | The IT manager
- @d4 (hl@d4) What | Test one restore
- @d5 (hl@d5) How often | Every quarter
- @d6 (hl@d6) Starting | By a set date
text @d7 Then update __@d7b the Current Profile__, and __@d8 start again__
--- @o1
# __@o1b How__ do you test a restore?
buckets h=200
- @o2 ![signpost] __@o2b* Informative References__
  - @o2c Where __@o2d another standard__ covers it
- @o3 ![plan] __@o3b* Implementation Examples__
  - @o3c __@o3d Ideas__ for doing it
- @o4 ![ladder] __@o4b* Quick-Start Guides__
  - @o4c Short, for __@o4d beginners__
text @o5 They help, and __@o5b=yellow none of them is required__
```

Let's take one green square, and close it. The framework has [e0] five steps for this. [e1] First, [e1b] scope the Profile, which means deciding what it covers. It doesn't have to be the whole company. Bear's covers [e1d] only its online store. [e2] Second, [e2b] gather the information, like [e2d] the policies, and the analysis of what the business can't do without. [e3] Third, [e3b] create the Profile, both what's true [e3d] now and what you [e3e] want. [e4] Fourth, [e4b] analyze the gaps between them, and make [e4c] a plan. [d1] [d1b] Bear [d1c] backs up its customer data every night, [d1d] but nobody has ever [d1e] tried to restore it. [d2] [d2b] It wants to know that [d2c] a restore works. [e5] And fifth, [e5b] implement the plan, and [e5c] update the Profile. [d3] The IT manager [d4] will test one [d5] every quarter, [d6] starting by a set date. [d7] Once that's running, Bear updates [d7b] its Current Profile. That square isn't green anymore, and it [d8] starts again with the next one. [pause 0.8] [o1] The framework doesn't tell Bear [o1b] how to test a restore. But NIST's website can help. [o2] [o2b] Informative References show you [o2c] where [o2d] another standard covers the same thing. [o3] [o3b] Implementation Examples give you [o3c] [o3d] ideas for doing it. [o4] And [o4b] Quick-Start Guides [o4c] are short, for [o4d] somebody who's just starting. [o5] They're all there to help, and [o5b] none of them is required.

## The third part (parts)

```screen
# The framework has __@t0 three parts__
cards h=230
- @t1 ![checklist] __@t1b* The Core__ ;; @t1c What should be true
- @t2 ![now-and-goal-profiles] __@t2b* Profiles__ ;; @t2c What is true here
- @t3 ![ladder] __@t3b* Tiers__ ;; @t3c How rigorous you are
--- @t4
# A Tier says __@t4b* how rigorous you are__
[left 42]
image ladder 1:1 w=440
[right]
list plain
- @t5 It __@t5b=yellow isn't a grade__, either
- @t6 Pick the one that __@t6b fits your risks__
- @t7 And what you __@t7b can spend__
```

So you've seen two of the framework's [t0] three parts. [t1] [t1b] The Core is the long list of [t1c] what should be true. [t2] The Organizational [t2b] Profiles say which of it [t2c] is true for Bear, now and later. [t3] And the third part is [t3b] the Tiers. [t3c] [t4] A Tier says [t4b] how rigorous you are about managing the risk. [t5] It [t5b] isn't a grade, either. [t6] You pick the Tier that [t6b] fits your risks, [t7] and what you [t7b] can spend. The chapter has a table with all four.

## Four Tiers (tiers)

```screen
# An alert goes off. __@v0 What happens__?
table Tier | What happens
- @v1 __@v1b* 1__ Partial | Whoever is there __@v1c does what they can__
- @v2 __@v2b* 2__ Risk Informed | Managers approved a plan, but __@v2c not for everybody__
- @v3 __@v3b* 3__ Repeatable | It is __@v3c the whole company's policy__
- @v4 __@v4b* 4__ Adaptive | They __@v4c learn from it__, and change
--- @x0
# What about __@x0b suppliers__?
table Tier | The risk they bring
- @x1 1 Partial | It __@x1b=yellow doesn't know__ about it
- @x2 2 Risk Informed | It knows, but acts __@x2b=yellow now and then__
- @x3 3 Repeatable | It is in __@x3b written agreements__
- @x4 4 Adaptive | It watches __@x4b almost in real time__
```

Here's the short version. Say an alert goes off. [v0] What happens? [v1] At [v1b] Tier 1, Partial, whoever's there [v1c] does what they can. [v2] At [v2b] Tier 2, Risk Informed, managers have approved a plan, but it's [v2c] not a policy for the whole company. [v3] At [v3b] Tier 3, Repeatable, [v3c] it is. It's written down, and they keep it up to date. [v4] And at [v4b] Tier 4, Adaptive, they [v4c] learn from every alert, and change before the next one. [x0] You can also tell them apart by what they do about [x0b] suppliers. [x1] Tier 1 [x1b] doesn't know what risk they bring. [x2] Tier 2 knows, but it only acts on it [x2b] now and then. [x3] Tier 3 puts it in [x3b] written agreements. [x4] And Tier 4 watches it [x4b] almost in real time.

## When nothing was hacked (privacy)

```screen
# Does that __@y0 protect the customers__?
buckets h=230
- @y1 ![servers] __@y1b* Cybersecurity risk__
  - @y1c A threat to __@y1d your systems or data__
- @y2 ![blinds-on-windows] __@y2b* Privacy risk__
  - @y2c Using people's data __@y2d causes them a problem__
--- @y3
# They __@y3b overlap__, but aren't the same
svg h=560
<ellipse cx="540" cy="250" rx="510" ry="250" fill="var(--track)" /><ellipse cx="1040" cy="250" rx="510" ry="250" fill="var(--track)" /><path d="M790 32A510 250 0 0 1 790 468A510 250 0 0 1 790 32" fill="var(--tint)" />
<text x="300" y="548" text-anchor="middle" font-weight="500">Cybersecurity risk</text><text x="1280" y="548" text-anchor="middle" font-weight="500">Privacy risk</text>
<g data-at="z1" data-fx="fade" data-hide="1"><picture name="servers" x="290" y="270" width="180" height="180" /></g><text data-at="z1" x="290" y="326" text-anchor="middle" hl="z1b">The store is down</text>
<g data-at="z2" data-fx="fade" data-hide="1"><picture name="laptop-thief" x="790" y="270" width="180" height="180" /></g><text data-at="z2" x="790" y="326" text-anchor="middle" hl="z2b">The list is stolen</text>
<g data-at="z3" data-fx="fade" data-hide="1"><picture name="map-and-footprints" x="1290" y="270" width="190" height="190" /></g><text data-at="z3" x="1290" y="326" text-anchor="middle" hl="z3b">The app follows you</text>
--- @z4
# It works __@z4b=yellow the way it was designed__
[left 42]
image map-and-footprints 1:1 w=460
[right]
list plain
- @z5 __@z5b Nobody__ broke in
- @z6 It is __@z6b* privacy risk only__
- @z7 And __@z7b a firewall__ won't help
```

Now, would all of that [y0] protect Bear's customers? [y1] Here's [y1b] cybersecurity risk. [y1c] That's a threat to [y1d] your systems or your data. [y2] And here's [y2b] privacy risk. [y2c] That's when using people's data [y2d] causes a problem for the people. [y3] They [y3b] overlap, but they aren't the same. Where would you put these three? [z1] [z1b] The store's down for an afternoon, and no personal data's involved. That's security only. [z2] [z2b] Somebody steals the customer list. That's both. It's called a cybersecurity-related privacy event. [z3] And the last one. Bear's app records [z3b] where its customers go, all day. [z4] [z5] [z5b] Nobody broke in. It's working exactly [z4b] the way it was designed. [pause 1.5] [z6] That's [z6b] privacy only, [z7] and [z7b] a firewall won't help.

## Its own framework (pf)

```screen
# NIST has __@v10* a Privacy Framework__, too
[left 42]
image blinds-on-windows 1:1 w=460
[right]
big @v11 __@v11b Five functions__, with a P after each name
list plain
- @v12 You know __@v12b three of them__
text @v13 __@v13b Govern-P, Identify-P, and Protect-P__
--- @v2
# Two of them are __@v2b new__
buckets h=230
- @v2c ![eraser] __@v2d* Control-P__
  - @v2e People can __@v2f say what they want__
  - @v2g And __@v2h see it__, or __@v2i have it deleted__
- @v3 ![megaphone] __@v3b* Communicate-P__
  - @v3c __@v3d Tell people__ what you do with it
--- @v4
# What if __@v4a there is a breach__?
[left 42]
image siren 1:1 w=440
[right]
big @v4b Use __@v4c* the Cybersecurity Framework's__
list plain
- @v4d Detect, Respond, and Recover
--- @v5
# Watch __@v5b the names__ of its parts
table Version 1.0 | Version 1.1, December 2026
- @v6 Framework Core | The same
- @v7 Framework Profiles | __@v7b=yellow Organizational Profiles__
- @v8 Framework Implementation Tiers | __@v8b=yellow Tiers__
text @v9 The 2027 blueprint uses __@v9b* version 1.0's names__
```

So NIST has a second one, [v10] the Privacy Framework. [v11] It's built the same way, with [v11b] five functions, and a P after each name. [v12] [v12b] Three of them [v13] [v13b] you've already met. [v2] The [v2b] new ones are what the app was missing. [v2c] [v2d] Control-P is about managing the data closely enough that [v2e] customers can [v2f] say what they want, [v2g] and [v2h] see it, or [v2i] have it deleted. [v3] [v3b] Communicate-P is about [v3c] [v3d] telling people what you do with it. [v4] And for finding [v4a] a breach, and getting over it, you go back to [v4b] [v4c] [v4d] the first framework. [v5] Watch [v5b] the names [v6] of the parts. Version 1.1 of this one [v7] came out in December 2026, [v8] and it changed [v7b] two [v8b] of them. [v9] The 2027 blueprint still uses [v9b] the names from version 1.0, so learn those.

## Four answers to a privacy risk (answers)

```screen
# How big is __@b0 the privacy risk__?
[left 42]
image map-and-footprints 1:1 w=450
[right]
big @b1 Look at it from __@b1b* the customer's side__
list plain
- @b2 __@b2b How likely__ is a problem for them?
- @b3 And __@b3b how bad__ would it be?
--- @b4
# There are __@b4b four answers__
table Answer | What the app could do
- @b5 __@b5b* Mitigate__ | Save __@b5c the city__, and not the street
- @b6 __@b6b* Share__ | __@b6c Explain it__, and ask each customer
- @b7 __@b7b* Avoid__ | __@b7c Stop__ recording it
- @b8 __@b8b* Accept__ | A problem is unlikely, so __@b8c go on__
```

So how big is [b0] that risk? [b1] The Privacy Framework looks at it from [b1b] the customer's side. [b2] [b2b] How likely is it that they'll have a problem, [b3] and [b3b] how bad would it be? [b4] Then there are [b4b] four answers. [b5] You can [b5b] mitigate the risk, which makes it smaller. Save [b5c] the city, say, and not the street. [b6] You can [b6b] share it. [b6c] Explain what the app does, and let each customer say yes or no. [b7] You can [b7b] avoid it, [b7c] and stop recording where they go. [b8] Or, if a problem's unlikely, or it would hardly matter, you can [b8b] accept it, and [b8c] go on.

## What to tell the board (recap)

```screen
# __@r0 "Here's where we are"__
recap
- @r1 :compass: Six functions | @r1b All at once, with __@r1c* Govern__ in the middle
- @r2 :scale: The risk strategy | @r2b In __@r2c* Govern__, since version 2.0
- @r3 :target: Current and Target Profile | @r3b __@r3c* The gap__ is the plan
- @r4 :layers: Three parts | @r4b __@r4c* Core, Profiles, Tiers__
- @r5 :eye: Privacy risk | @r5b Even when __@r5c* nobody breaks in__
```

So here's [r0] what to keep. [r1] There are six functions, [r1b] and they run together, with [r1c] Govern in the middle. [r2] The strategy for risk [r2b] has been in [r2c] Govern since version 2.0. [r3] The Current Profile is where you are, the Target Profile is where you want to be, [r3b] and [r3c] the gap is your plan. [r4] The framework's three parts are [r4b] [r4c] the Core, the Profiles, and the Tiers. [r5] And privacy can go wrong [r5b] [r5c] when security doesn't.

## Where to go next (outro)

[links] So the next time somebody asks whether you're secure, tell them where you are, and where you want to be. [next] The framework told Bear what should be true, and it left out how. In the next video, we'll go and get the how. We'll open a catalog of controls, and find out why the most important number in one of them has been left blank.
