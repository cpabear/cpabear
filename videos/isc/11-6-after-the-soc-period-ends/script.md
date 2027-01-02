---
number: 11.6
title: After the period ends
subtitle: What you do about news that comes late
bear: lantern
spoken: shine
links: Planning and Performing SOC Engagements: the chapter, its practice questions, and a simulation
---

## Six weeks later, the phone rings (hook)

```screen
# News can come __@lat after the period ends__
cards h=250
- @se0 ![newspaper] Before you date your report ;; __@se1* Subsequent event__
- @sd0 ![phonecall] After you date your report ;; __@sd1* Subsequently // discovered fact__
--- @rep
# Your report on Kodiak Corp. __@fin is finished__
[left 56]
doc Kodiak Corp. ;; SOC 2 Type 2
- @r1 Period | __@r1b January 1 to June 30__
- @r2 Date of the report | __@r2b September 4__
- @r3 Weekly access reviews | __@r3b All signed__
[right]
image three-folders 1:1 w=340
text @now It is now __@now1 October 20__
--- @img
# Then somebody who used to work there __@img1 calls__
[left 38]
image phonecall 1:1 w=460
[right]
big @nob "Those weekly reviews? // __@nob1=yellow Nobody did them__"
text @fk "We __@fk1=yellow made up the signatures__"
text @pro Is it __@pro1 still your problem__?
```

A SOC report covers a period, but news can come [lat] after that period ends. [se0] If it comes before you date your report, it's called [se1] a subsequent event. [sd0] If it comes after that, it may be [sd1] a subsequently discovered fact. And you have to do something about both of them. [pause 0.8] [rep] You've [fin] finished a {SOC 2|sock two} report on Kodiak, which handles insurance claims. [r1] It covers [r1b] January to June, [r2] it's dated [r2b] September 4, [r3] and in your tests, there was a [r3b] signature on every weekly review of who has access. [now] It's now [now1] October 20, [img] and [img1] your phone rings. It's a person who used to work there. [nob] "Those weekly reviews," they say. [nob1] "Nobody did them. [fk] We [fk1] made up the signatures the night before you came." So what do you do? The job's finished. [pro] Is it [pro1] still your problem? [title] In this video, we'll [line] put four pieces of news on one line, and [two] see that what you have to do [call] depends on where each one lands.

## Two dates, three stretches (line)

```screen
# __@two0 Two dates__ cut the time in three
svg h=374
<g data-at="pe"><rect x="0" y="210" width="786" height="60" fill="var(--ahead)" /><text x="26" y="253">January to June</text></g>
<g data-at="rd"><rect x="792" y="210" width="280" height="60" fill="var(--marker)" /></g>
<g data-at="af"><rect x="1078" y="210" width="502" height="60" fill="var(--building)" /></g>
<g data-at="pe"><text x="789" y="322" text-anchor="middle" hl="pe+0.6">June 30</text></g>
<g data-at="rd"><text x="1075" y="322" text-anchor="middle" hl="rd+0.6">September 4</text></g>
<g data-at="evd!"><text x="1075" y="366" class="ax" text-anchor="middle" hl="evd">All the evidence is in</text></g>
<g data-at="t1"><text x="393" y="150" text-anchor="middle" font-weight="500" hl="t1">You test</text></g>
<g data-at="t2"><text x="932" y="150" text-anchor="middle" font-weight="500" hl="t2b">You look</text></g>
<g data-at="t3"><text x="1329" y="150" text-anchor="middle" font-weight="500" hl="t3b">You listen</text></g>
[left 50]
note @se __@se2* Subsequent events__ ;; Between the two dates
[right]
note @sd __@sd2* Subsequently discovered facts__ ;; You learn of them after your report
--- @ty
# A Type 1 has __@ty1* one date__, and no period
[left 38]
image calendar 1:1 w=460
[right]
big @ty2 You start looking // __@ty3 the day after that date__
text @ty4 You stop on __@ty5 the date of your report__
```

There are [two0] two dates that matter. [pe] The period ends on June 30. [rd] And you date your report September 4, because by then [evd] you've got all your evidence, with the final description, and the signed assertion. [af] After that, it's out in the world. So there are three stretches, and you do something different in each one. [t1] In the first, you test controls. [t2] In the second, you may still be finishing those tests. But [t2b] you're also looking for news. [se] What happens in there, or comes out in there, is called [se2] a subsequent event. [t3] In the third, you've stopped looking, too. But [t3b] if somebody calls, you can't hang up. [sd] What you hear then, about something that was already true when you signed, is called [sd2] a subsequently discovered fact. [pause 0.8] [ty] That's a Type 2 report. A Type 1 [ty1] has only one date, so you start looking [ty2] [ty3] the day after that, [ty4] and you stop on [ty5] the date of your report.

## What you read in the summer (look)

```screen
# From July to September, you __@i0 read__
[left 56]
doc Internal audit report ;; __@i1a July 15__
- @i1b Somebody else used __@i1c an administrator's account__ in __@i1d* March__
[right]
image user-auditor-reads-report 1:1 w=360
--- @i2
# Then you read __@i2a the minutes of a meeting__
[left 56]
doc Minutes ;; __@i2c August 12__
- @i2b The claims system moved to __@i2d* a new data center__ on August 10
[right]
image moving 1:1 w=360
--- @ot
# Then you read more, and __@as0 you ask__
cards h=250
- @ot1 ![four-regulators-desk] Read ;; What the // __@ot2 regulators wrote__
- @as ![interview-the-teams] Ask management ;; What has happened // __@as1 since June 30__?
- @unt ![calendar] Keep going ;; Until __@unt1 the date // of your report__
--- @nt
# What you __@nt1=yellow don't do__ is test July and August
[left 38]
image test-the-lock 1:1 w=460
[right]
big @nt2 That __@nt3 isn't your period__
```

So how do you look? [i0] You read. [i1a] Here's a report from Kodiak's own internal auditors, from July. [i1b] They found that somebody else had used [i1c] an administrator's account, [i1d] back in March. [i2] And here are [i2a] the minutes of a meeting [i2c] in August. [i2b] The claims system has moved to [i2d] a new data center. [ot] [ot1] You read what [ot2] the regulators wrote, too. [as] And [as0] you ask management straight out: has anything happened [as1] since June that could change what you're telling us? [unt] You keep this up until [unt1] the day that you date your report. [nt] What you [nt1] don't do is test how the controls worked in July and August. [nt2] That [nt3] isn't your period.

## When was it already true? (two)

```screen
# When was it __@ti1 already true__?
svg h=340
<rect x="0" y="210" width="786" height="60" fill="var(--ahead)" /><text x="26" y="253">January to June</text>
<rect x="792" y="210" width="280" height="60" fill="var(--marker)" />
<rect x="1078" y="210" width="502" height="60" fill="var(--building)" />
<text x="789" y="322" text-anchor="middle">June 30</text>
<text x="1075" y="322" text-anchor="middle">September 4</text>
<g data-at="p1!"><path d="M852 210V16" stroke="var(--text)" stroke-width="4" /><circle cx="852" cy="240" r="13" fill="var(--text)" /><text x="834" y="44" text-anchor="end" font-weight="500" hl="p1">July 15</text><text x="834" y="90" text-anchor="end">You hear of the break-in</text></g>
<g data-at="a1!"><path data-at="a1!" data-fx="draw" d="M852 206Q590 110 330 206" pathLength="1000" stroke-dasharray="1000" fill="none" stroke="var(--green)" stroke-width="6" /><circle cx="330" cy="240" r="13" fill="var(--green)" /><text x="330" y="160" text-anchor="middle" font-weight="500" hl="a1+0.5">March</text></g>
[left 50]
note @n1 In March, __@n1a* inside the period__ ;; Kodiak Corp. may have to __@n1b describe it__
[right]
note @op Your opinion ;; __@op1* It can change, too__
--- @p2
# __@p2a The move__ is different
svg h=340
<rect x="0" y="210" width="786" height="60" fill="var(--ahead)" /><text x="26" y="253">January to June</text>
<rect x="792" y="210" width="280" height="60" fill="var(--marker)" />
<rect x="1078" y="210" width="502" height="60" fill="var(--building)" />
<text x="789" y="322" text-anchor="middle">June 30</text>
<text x="1075" y="322" text-anchor="middle">September 4</text>
<g><path d="M966 210V16" stroke="var(--text)" stroke-width="4" /><circle cx="966" cy="240" r="13" fill="var(--text)" /><text x="984" y="44" font-weight="500">August 10</text><text x="984" y="90" hl="p2+0.4">The servers move</text></g>
[left 50]
note @n2 On June 30 ;; The servers were __@n2a still in the old building__
[right]
note @op2 Your opinion ;; __@op3* It stays the same__
--- @n2b
# Would a reader be __@n2c misled without it__?
buckets h=250
- @ds1 ![owner-writes-the-story] First choice ;; __@ds1b* Kodiak Corp. says it__
  - @ds1c In its description
- @ds2 ![signs-report] If it won't ;; __@ds2b* You say it__
  - @ds2c In your report
--- @pnt
# Not all news __@pnt1 has to go in__
[left 38]
image wall-paint 1:1 w=460
[right]
note @pn2 The office is painted in August ;; Is a reader misled without it? __@pn3=yellow No__
big @pn4 So you __@pn5 leave it out__
```

Now put those two on the line. For each one, ask: when was it [ti1] already true? [p1] You heard about the account in July. [a1] But the break-in was in March, [n1] and March is [n1a] in your period. So this is evidence about the thing you're reporting on. Kodiak may have to [n1b] put the incident in its description, [op] and you have to [op1] think again about your opinion on who gets in. [p2] [p2a] The move is different. [n2] On June 30, those servers were [n2a] still in the old building, and that's the system that you tested. [op2] So your opinion about January to June [op3] doesn't change. [n2b] But would a reader be [n2c] misled if nobody told them? If so, it has to be disclosed. [ds1] Kodiak [ds1b] should do that, [ds1c] in its description. [ds2] And if it won't, [ds2b] you do it, [ds2c] in your report. [pause 0.8] [pnt] Not all news [pnt1] has to go in. [pn2] Say that Kodiak paints its office in August. Is a reader misled without that? [pn3] No. [pn4] So you [pn5] leave it out.

## The letter at the end (letter)

```screen
# Management signs __@ti1 written representations__
[left 60]
doc Letter from Kodiak Corp.'s management ;; __@dt September 4__
- @l1 We __@l1b stand by our assertion__
- @l2 We're __@l2b responsible for the description__
- @l3 We gave you __@l3b all the information__
- @l4 We told you about __@l4b every incident__
- @l5 We told you about __@l5b events since June__
[right]
image letter-desk 1:1 w=340
--- @back
# Then the letter comes back, and __@cro=yellow one line is crossed out__
[left 60]
doc Letter from Kodiak Corp.'s management ;; September 4
- We stand by our assertion
- We're responsible for the description
- We gave you all the information
- ~~@x1 We told you about every incident~~
- We told you about events since June
[right]
image lawyer 1:1 w=340
text @tr Can you still __@tr1 trust the rest__?
--- @x2
# A missing line is __@x2a* a limit on your scope__
cards h=250
- @tk ![interview-the-teams] First ;; You __@tk1 talk to management__
- @x3 ![torn-report] If it stays out ;; Usually __@x3a=yellow no clean opinion__
text @x4 __@x5 Qualified__, or __@x6 a disclaimer__, or you __@x7 walk away__
text @bk In the end, Kodiak Corp. __@bk1* puts the line back__
--- @inc
# Under the inclusive method, you need __@inc1 two letters__
cards h=250
- @inc2 ![boss] The company's management ;; __@inc3 One letter__
- @inc4 ![supplier-room-opened] The subservice // organization's management ;; __@inc5* One more letter__
```

On the last day, management signs a letter. These are [ti1] the written representations, and you need them every time. [dt] They're dated the same day as your report. [l1] Management [l1b] stands by its assertion. [l2] The description is [l2b] its own responsibility. [l3] It gave you [l3b] everything that you asked for. [l4] It told you about [l4b] every incident, [l5] and about [l5b] whatever happened after June 30. [back] So the letter comes back, [cro] [x1] and somebody's crossed out a line. Kodiak won't say that it told you about every incident. [tr] How would that make you feel about [tr1] everything else it's told you? [x2] That's [x2a] a limit on your scope. [tk] So you [tk1] talk to management, and you ask yourself if you can still trust the rest. [x3] If the line stays out, you usually [x3a] can't give a clean opinion. [x4] It might be [x5] qualified, it might be [x6] a disclaimer, or you might [x7] walk away. [bk] In the end, Kodiak [bk1] puts the line back, and you sign. [pause 0.8] [inc] One more thing. If another company is inside the report, under the inclusive method, you need [inc1] two letters. [inc2] [inc3] One comes from the company itself, [inc4] and [inc5] one comes from the other company's management.

## Back to the phone call (call)

```screen
# After your report, __@ti1 ask the same question__
svg h=340
<rect x="0" y="210" width="786" height="60" fill="var(--ahead)" /><text x="26" y="253">January to June</text>
<rect x="792" y="210" width="280" height="60" fill="var(--marker)" />
<rect x="1078" y="210" width="502" height="60" fill="var(--building)" />
<text x="789" y="322" text-anchor="middle">June 30</text>
<text x="1075" y="322" text-anchor="middle">September 4</text>
<g><path d="M1272 210V16" stroke="var(--text)" stroke-width="4" /><circle cx="1272" cy="240" r="13" fill="var(--text)" /><text x="1290" y="44" font-weight="500">October 20</text><text x="1290" y="90" hl="p3">The phone call</text></g>
<g data-at="a3!"><path data-at="a3!" data-fx="draw" d="M1272 206Q900 40 520 206" pathLength="1000" stroke-dasharray="1000" fill="none" stroke="var(--green)" stroke-width="6" /><circle cx="520" cy="240" r="13" fill="var(--green)" /><text x="520" y="150" text-anchor="middle" font-weight="500" hl="a3+0.5">Spring</text></g>
[left 50]
note @c0 Did you have to go looking? ;; __@c0a=yellow No__
[right]
note @c1 Already true __@c1a on September 4__ ;; __@c1b* It may change your report__
--- @p4
# Here is __@p4a another piece of news__
svg h=340
<rect x="0" y="210" width="786" height="60" fill="var(--ahead)" /><text x="26" y="253">January to June</text>
<rect x="792" y="210" width="280" height="60" fill="var(--marker)" />
<rect x="1078" y="210" width="502" height="60" fill="var(--building)" />
<text x="789" y="322" text-anchor="middle">June 30</text>
<text x="1075" y="322" text-anchor="middle">September 4</text>
<g><path d="M1390 210V16" stroke="var(--text)" stroke-width="4" /><circle cx="1390" cy="240" r="13" fill="var(--text)" /><text x="1372" y="44" text-anchor="end" font-weight="500">November 12</text><text x="1372" y="90" text-anchor="end" hl="p4b">Down for two days</text></g>
[left 50]
note @c2 True on September 4? ;; __@c2a=yellow Not yet__
[right]
note @c2b So it __@c2c=yellow* isn't__ a discovered fact ;; That has to be __@c2d true when you signed__
```

And that brings us back to October. [p3] You didn't go looking for this call, and you didn't have to. [c0] Nobody expects you to [c0a] keep searching once the report's out. But now you know. So [ti1] when was it already true? [a3] The reviews were missing in the spring, long before you signed. [c1] If you'd known that [c1a] on September 4, [c1b] you might have written a different report. [p4] Now here's [p4a] one more. In November, Kodiak's system [p4b] goes down for two days. That's bad news for its clients. [c2] But on September 4, [c2a] it hadn't happened. You couldn't have known it, and nobody could. [c2b] So it [c2c] isn't a subsequently discovered fact. That name is only for something that was [c2d] already true when you signed.

## What you do first (first)

```screen
# Do you __@wr write to every client__ tonight?
[left 38]
image mailbox 1:1 w=460
[right]
big @nn __@nna=yellow Not yet__
text @one All you have is // __@one1 one person's word__
--- @stp
# Take it __@stp1 one step at a time__
[left 60]
list numbers
- @f1 __@f1a Talk__ to Kodiak Corp.'s management
- @f2 Find out if __@f2a it's true__, and if it would have __@f2b changed your report__
- @f3 If so, work with Kodiak Corp. // to __@f3a tell the readers__
- @f4 If it won't, __@f4a act on your own__, // usually with __@f4b a lawyer__
[right]
image discovery-day 1:1 w=340
text @rv You may have to // __@rv1 revise the report__
text @nn2 It is __@nn3=yellow* never "too late"__
```

So what do you do about the call? You might want to [wr] write to every client tonight. [nn] [nna] Not yet. Right now, [one] all you have is [one1] one person's word. [stp] [f1] First, you [f1a] talk to Kodiak's management. [f2] You find out if [f2a] it's true, and if it would have [f2b] changed your report. [f3] If it would have, somebody has to [f3a] tell the people who are relying on it, and you work on that with Kodiak. [rv] You may have to [rv1] revise the report, too. [f4] And if Kodiak won't help, you [f4a] act on your own, usually with [f4b] a lawyer, so that nobody goes on trusting it. [stp1] What you can't do is say that the report's out, [nn2] so [nn3] it's too late.

## Three at Panda Industries (try)

```screen
# Panda Industries' period is __@yr all of Year 1__
cards h=250
- @v1 ![backup-ages-out] You learn on January 9 ;; Backups __@v1b stopped // in October__
- @v2 ![company-handover-deal] January 28 ;; It __@v2b buys a rival__, // and moves its clients in
- @v3 ![fake-receipt] You learn on April 3 ;; Year 1's access list // __@v3b was fake__
text @dt2 You date your report __@dt3 February 20__
--- @ans
# Find when it was __@ti2 already true__
table The news | Already true in | So
- @a1 The backups stopped | __@a1a October, Year 1__ | @a1b __@a1c* It can change your opinion__
- @a2 It bought a rival | __@a2a January, Year 2__ | @a2b __@a2c* Your opinion stays. // Tell readers, if they need it__
- @a3 The list was fake | __@a3a Year 1__ | @a3b __@a3c* Ask management if it's true__
```

Now let's do the same for Panda. [yr] Its period is all of Year 1, and [dt2] you'll date your report [dt3] February 20. [v1] On January 9, you learn that [v1b] the backups stopped running in October. [v2] On January 28, Panda [v2b] buys a rival, and moves all of that company's clients onto its system. [v3] And on April 3, a client tells you that the access list you looked at [v3b] was a fake. What does each one do to your report? [pause 1.5] [ans] [a1] The backups stopped [a1a] in October, and that's inside the period. [a1b] So it can [a1c] change the description, and your opinion. [a2] Panda bought the rival [a2a] in January, after the period. [a2b] Your opinion [a2c] stays the same, but readers may need to know. [a3] And the list was fake [a3a] all along, but you heard about it after your report. [a3b] So you [a3c] go to Panda, and you find out if it's true. [ti2]

## Where the news lands (recap)

```screen
# Ask __@ti1 when it was already true__
recap
- @e1 :calendar-check: True in the period | @e1b __@e1c* The opinion__ may change
- @e2 :calendar-plus: True only after it | @e2b The opinion stays. __@e2c* Tell readers, if they'd be misled__
- @e3 :phone: Heard after the report | @e3b __@e3c* Ask management__, if it was true when you signed
- @e4 :search: How long you look | @e4b __@e4c* Until the date of your report__
- @e5 :pen-line: The letter | @e5b __@e5c* Same date__ as your report
```

So when news comes, ask [ti1] when it was already true. [e1] If it was true in the period, [e1b] [e1c] your opinion may change. [e2] If it only became true after the period, [e2b] your opinion stays, [e2c] but you tell the readers if they'd be misled without it. [e3] If you hear it after your report, and it was true when you signed, [e3b] [e3c] you start with management. [e4] You keep looking [e4b] [e4c] until the date of your report. [e5] And management's letter [e5b] has [e5c] that same date.

## Where to go next (outro)

[links] So when news comes late, don't start with when you heard it. Ask when it was already true. [next] In the next video, we'll draw a line round Bear's payroll system, and decide what goes inside.
