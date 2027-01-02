---
number: 12.4
title: Twenty-five leavers and one bad month
subtitle: Four late removals, and the day they have in common
bear: birthday-cake
spoken: shine
links: SOC 2 Control Cases: the chapter, its practice questions, and simulations
---

## The last day (hook)

```screen
# When somebody leaves, __@ti1 the login has to go, too__
[left 42]
image left-but-still-has-keys 1:1 w=500
[right]
list plain
- @a1 A SOC 2 tests this, __@a1b one person at a time__
- @a2 When did they leave?
- @a3 When did __@a3b the login go off__?
--- @h0
# Everything came back, __@ti2=yellow except the login__
[left 50]
doc Last day at Polar Inc. ;; February 11
- @h1 Laptop | __@h1b Returned__
- @h2 Badge | __@h2b Returned__
- @h3 Login off | __@h4=yellow 17 days later__
[right]
list plain
- @n0 Every sign-in has a record: __@n0b nobody tried it__
- @n1 Was there __@n1c any harm__? No, none
- @n2 Was anything wrong? __@n2b=yellow Yes__
- @n3 And it will change __@n3b the opinion__
```

When somebody leaves a company, [ti1] their login has to go, too. In a {SOC 2|sock two} examination, [a1] the auditor tests that, [a1b] one person at a time. [a2] When did they leave? [a3] And when did [a3b] the login go off? Here's one of them. [pause 0.8] [h0] It's somebody's last day at Polar. [h1] They hand in [h1b] the laptop, [h2] and [h2b] the badge, and there's cake. [h3] And their login [ti2] keeps working [h4] for another 17 days. [n0] Nobody tried it. We know, because there's [n0b] a record of every sign-in. [n1] So was there [n1c] any harm done? [pause 1] No. [n2] And was anything wrong? [n2b] Yes, [n3] and it's going to change [n3b] the opinion. [title] In this video, we'll test 25 people who left Polar, put them on a calendar, and find out what the late ones have in common.

## How it should work (control)

```screen
# The promise: access is off __@ti1 within 24 hours__
svg h=236
<g data-at="c1!" data-fx="fade"><icon name="users" x="170" y="0" size="110" /><text x="170" y="170" text-anchor="middle" font-weight="500" hl="c1+0.3">HR</text><text x="170" y="218" text-anchor="middle" class="ax">Records who has left</text></g><g data-at="c2!" data-fx="fade"><icon name="arrow-right-left" x="760" y="0" size="110" /><text x="760" y="170" text-anchor="middle" font-weight="500" hl="c2+0.3">The connector</text><text x="760" y="218" text-anchor="middle" class="ax">Passes it on</text></g><g data-at="c3!" data-fx="fade"><icon name="key-round" x="1360" y="0" size="110" /><text x="1360" y="170" text-anchor="middle" font-weight="500" hl="c3+0.3">Identity system</text><text x="1360" y="218" text-anchor="middle" class="ax">Turns the login off</text></g><road y="56" from="270" to="660" class="green" data-at="c2" /><road y="56" from="860" to="1260" class="green" data-at="c3" />
list plain
- @c4 A daily alert says __@c4b whether the connector worked__
- @c5 If it didn't, they fix it __@c5b the same day__
--- @ck
# First, make sure that __@ti2 the list is complete__
table Where you look | How many people left
- @p1 HR's list | @p1 ((@p1b=black 210))
- @pr Payroll | @ps ((@p1c=black 210))
list plain
- @p2 Pick ((@p2b 25)) at random
- @p3 For each one: __@p3b the day they left__, and the day the login went off
--- @wy
# A name that is missing __@ti3=yellow can never be picked__
[left 42]
image missing-names-in-list 1:1 w=480
[right]
list plain
- @wy1 Say that HR's list had only __@wy1b=yellow 200 names__
- @wy2 You would never pick __@wy2b the other 10__
- @wy3 A perfect sample says __@wy3b=yellow nothing about them__
```

Polar promises that when somebody leaves, their access is off [ti1] within 24 hours. Here's how. [c1] Somebody in HR records that a person has left. [c2] A program called the connector sees that, and passes it on [c3] to the identity system, which turns the login off. Nobody has to remember anything. [c4] And every day, an alert tells the identity team [c4b] whether the connector worked, [c5] so they can fix it [c5b] the same day. [ck] Before you pick your sample, you make sure that [ti2] the list is complete. [p1] HR has [p1b] 210 people who left, [pr] and you check that against payroll. [ps] [p1c] It's the same number. [p2] Then you pick [p2b] 25, [p3] and for each one, you compare [p3b] the day they left with the day the login went off. [pause 0.8] [wy] Why bother with payroll? [wy1] Say that HR's list had only [wy1b] 200 names on it. [wy2] Ten people would be missing, and [ti3] you'd never pick [wy2b] one of them. [wy3] Your sample could come back perfect, and it wouldn't tell you [wy3b] a thing about those ten.

## Put them on a calendar (plot)

```screen
# __@ti1 How long__ did each login stay on?
svg h=465
<path d="M190 400H1575" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><path class="gr" d="M190 298H1575" fill="none" /><text x="166" y="310" class="ax" text-anchor="end">5 days</text><path class="gr" d="M190 195H1575" fill="none" /><text x="166" y="207" class="ax" text-anchor="end">10 days</text><path class="gr" d="M190 92H1575" fill="none" /><text x="166" y="104" class="ax" text-anchor="end">15 days</text><text x="166" y="412" class="ax" text-anchor="end">0</text><text x="190" y="452" class="ax">January</text><text x="532" y="452" class="ax">April</text><text x="877" y="452" class="ax">July</text><text x="1226" y="452" class="ax">October</text><circle cx="220" cy="396" r="12" fill="var(--quiet)" data-at="ok+0.00" data-fx="pop" /><circle cx="262" cy="390" r="12" fill="var(--quiet)" data-at="ok+0.05" data-fx="pop" /><circle cx="315" cy="384" r="12" fill="var(--quiet)" data-at="ok+0.10" data-fx="pop" /><circle cx="444" cy="396" r="12" fill="var(--quiet)" data-at="ok+0.15" data-fx="pop" /><circle cx="494" cy="390" r="12" fill="var(--quiet)" data-at="ok+0.20" data-fx="pop" /><circle cx="543" cy="384" r="12" fill="var(--quiet)" data-at="ok+0.25" data-fx="pop" /><circle cx="588" cy="396" r="12" fill="var(--quiet)" data-at="ok+0.30" data-fx="pop" /><circle cx="645" cy="390" r="12" fill="var(--quiet)" data-at="ok+0.35" data-fx="pop" /><circle cx="695" cy="384" r="12" fill="var(--quiet)" data-at="ok+0.40" data-fx="pop" /><circle cx="748" cy="396" r="12" fill="var(--quiet)" data-at="ok+0.45" data-fx="pop" /><circle cx="793" cy="390" r="12" fill="var(--quiet)" data-at="ok+0.50" data-fx="pop" /><circle cx="843" cy="384" r="12" fill="var(--quiet)" data-at="ok+0.55" data-fx="pop" /><circle cx="900" cy="396" r="12" fill="var(--quiet)" data-at="ok+0.60" data-fx="pop" /><circle cx="949" cy="390" r="12" fill="var(--quiet)" data-at="ok+0.65" data-fx="pop" /><circle cx="1002" cy="384" r="12" fill="var(--quiet)" data-at="ok+0.70" data-fx="pop" /><circle cx="1067" cy="396" r="12" fill="var(--quiet)" data-at="ok+0.75" data-fx="pop" /><circle cx="1131" cy="390" r="12" fill="var(--quiet)" data-at="ok+0.80" data-fx="pop" /><circle cx="1196" cy="384" r="12" fill="var(--quiet)" data-at="ok+0.85" data-fx="pop" /><circle cx="1264" cy="396" r="12" fill="var(--quiet)" data-at="ok+0.90" data-fx="pop" /><circle cx="1351" cy="390" r="12" fill="var(--quiet)" data-at="ok+0.95" data-fx="pop" /><circle cx="1450" cy="384" r="12" fill="var(--quiet)" data-at="ok+1.00" data-fx="pop" /><circle cx="346" cy="52" r="17" fill="var(--green)" data-at="bad+0.00" data-fx="pop" /><circle cx="357" cy="113" r="17" fill="var(--green)" data-at="bad+0.20" data-fx="pop" /><circle cx="376" cy="216" r="17" fill="var(--green)" data-at="bad+0.40" data-fx="pop" /><circle cx="395" cy="318" r="17" fill="var(--green)" data-at="bad+0.60" data-fx="pop" />
list plain
- @oka 21 logins off __@okb within a day__
- @pc 4 late out of 25 is __@pcb=yellow 16 percent__: __@pcc=yellow far too many__
--- @qq
# __@ti2=yellow Would 15 more help__?
svg h=465
<rect x="320" y="18" width="101" height="382" style="fill:var(--building)" data-at="cl" data-fx="fade" /><path d="M190 400H1575" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><path class="gr" d="M190 298H1575" fill="none" /><text x="166" y="310" class="ax" text-anchor="end">5 days</text><path class="gr" d="M190 195H1575" fill="none" /><text x="166" y="207" class="ax" text-anchor="end">10 days</text><path class="gr" d="M190 92H1575" fill="none" /><text x="166" y="104" class="ax" text-anchor="end">15 days</text><text x="166" y="412" class="ax" text-anchor="end">0</text><text x="190" y="452" class="ax">January</text><text x="532" y="452" class="ax">April</text><text x="877" y="452" class="ax">July</text><text x="1226" y="452" class="ax">October</text><circle cx="220" cy="396" r="12" fill="var(--quiet)" /><circle cx="262" cy="390" r="12" fill="var(--quiet)" /><circle cx="315" cy="384" r="12" fill="var(--quiet)" /><circle cx="444" cy="396" r="12" fill="var(--quiet)" /><circle cx="494" cy="390" r="12" fill="var(--quiet)" /><circle cx="543" cy="384" r="12" fill="var(--quiet)" /><circle cx="588" cy="396" r="12" fill="var(--quiet)" /><circle cx="645" cy="390" r="12" fill="var(--quiet)" /><circle cx="695" cy="384" r="12" fill="var(--quiet)" /><circle cx="748" cy="396" r="12" fill="var(--quiet)" /><circle cx="793" cy="390" r="12" fill="var(--quiet)" /><circle cx="843" cy="384" r="12" fill="var(--quiet)" /><circle cx="900" cy="396" r="12" fill="var(--quiet)" /><circle cx="949" cy="390" r="12" fill="var(--quiet)" /><circle cx="1002" cy="384" r="12" fill="var(--quiet)" /><circle cx="1067" cy="396" r="12" fill="var(--quiet)" /><circle cx="1131" cy="390" r="12" fill="var(--quiet)" /><circle cx="1196" cy="384" r="12" fill="var(--quiet)" /><circle cx="1264" cy="396" r="12" fill="var(--quiet)" /><circle cx="1351" cy="390" r="12" fill="var(--quiet)" /><circle cx="1450" cy="384" r="12" fill="var(--quiet)" /><circle cx="346" cy="52" r="17" fill="var(--green)" /><circle cx="357" cy="113" r="17" fill="var(--green)" /><circle cx="376" cy="216" r="17" fill="var(--green)" /><circle cx="395" cy="318" r="17" fill="var(--green)" />
list plain
- @qr2 The late ones are not spread out
- @cl2 All 4 sit in __@cl2+0.3 the same 2 weeks__. So __@qz what do they share__?
```

Here's the whole year, from left to right. The higher the dot, [ti1] the longer the login stayed on. [ok] [oka] 21 of the 25 are down on the floor, [okb] turned off within a day. That's how it should look. [bad] And here are the other four. [pc] That's [pcb] 16 percent. If it was one in 25, you might test 15 more, and see if it was the only one. But [pcc] four isn't one. [qq] So [ti2] would 15 more help? [pause 1.2] Look at where these four are sitting. [qr2] They're not spread over the year. [cl] They're all [cl2] in the same two weeks of February. When late ones sit together like that, they usually have [qz] a cause in common, so go and look for it.

## A closer look (closer)

```screen
# What do these four __@ti1 have in common__?
svg h=465
<path d="M190 400H1575" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><path class="gr" d="M190 298H1575" fill="none" /><text x="166" y="310" class="ax" text-anchor="end">5 days</text><path class="gr" d="M190 195H1575" fill="none" /><text x="166" y="207" class="ax" text-anchor="end">10 days</text><path class="gr" d="M190 92H1575" fill="none" /><text x="166" y="104" class="ax" text-anchor="end">15 days</text><text x="166" y="412" class="ax" text-anchor="end">0</text><path d="M294 52L1489 400" fill="none" stroke="var(--green)" stroke-width="5" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="ln" data-fx="draw" data-hide="1" data-d="1.2" /><g data-at="z1!" data-fx="fade"><circle cx="294" cy="52" r="17" fill="var(--green)" /><text x="324" y="38" font-weight="500" hl="z1b">17 days</text><text x="294" y="452" text-anchor="middle">Feb 11</text></g><g data-at="z2!" data-fx="fade"><circle cx="505" cy="113" r="17" fill="var(--green)" /><text x="535" y="99" font-weight="500" hl="z2b">14 days</text><text x="505" y="452" text-anchor="middle">Feb 14</text></g><g data-at="z3!" data-fx="fade"><circle cx="856" cy="216" r="17" fill="var(--green)" /><text x="886" y="202" font-weight="500" hl="z3b">9 days</text><text x="856" y="452" text-anchor="middle">Feb 19</text></g><g data-at="z4!" data-fx="fade"><circle cx="1208" cy="318" r="17" fill="var(--green)" /><text x="1238" y="304" font-weight="500" hl="z4b">4 days</text><text x="1208" y="452" text-anchor="middle">Feb 24</text></g><text data-at="d28!" data-fx="fade" x="1489" y="452" text-anchor="middle" font-weight="500" hl="d28+0.3">Feb 28</text>
list plain
- @fx They left on __@fxb 4 different days__, and all 4 logins went off __@fy* on the same one__
--- @nb
# Nobody was slow four times. __@ti2 Something was broken__
[left 42]
image night-repair-crew 1:1 w=480
[right]
list plain
- @nb1 __@nb1b February 28__: somebody fixed it
- @nb0 So look for __@nb0b one cause__
--- @iso
# __@ti3 Isolated__, or __@ti4 systematic__?
svg h=330
<many name="user-round" count="48" across="12" x="0" y="0" size="42" step="56" green="19 19" data-at="iso1" /><text data-at="iso1!" data-fx="fade" x="0" y="268" font-weight="500" hl="iso2">Isolated: one slip</text><text data-at="iso1!" data-fx="fade" x="0" y="316" class="ax">A date that somebody typed wrong</text>
<g data-at="sys!" data-fx="fade"><many name="user-round" count="48" across="12" x="880" y="0" size="42" step="56" green="2 14 26 38" data-at="sys" /><text x="880" y="268" font-weight="500" hl="sys2">Systematic: one cause</text><text x="880" y="316" class="ax">It hits everything that it touches</text></g>
list plain
- @nb2 Not always a month: __@nb3b one office__, or __@nb4 one person__
```

Let's look at those two weeks up close. [z1] The first one left on February 11, and the login stayed on for [z1b] 17 days. [z2] The next one left on the 14th, and it took [z2b] 14 days. [z3] The one who left on the 19th, [z3b] nine days. [z4] And the 24th, [z4b] four days. Now add those days to the day that each one left. [pause 0.8] [ln] They're all [ti1] on one line, [d28] and they all end on February 28. [fx] They left on [fxb] four different days, [fy] and all four logins went off on the same one. [nb] Nobody was slow four times. [ti2] Something was broken, [nb1] and [nb1b] on the 28th, [nb0] [nb0b] somebody fixed it. [pause 0.8] [iso] There are two words for this. [iso1] One slip, like a date that somebody typed wrong, [iso2] is called [ti3] isolated. [sys] When one cause hits everything that it touches, [sys2] that's called [ti4] systematic. [nb2] And it won't always show up as a month. It can be [nb3b] one office, or [nb4] one person who never got the training. So line the failures up in every way that you can think of.

## What broke (cause)

```screen
# The upgrade __@ti1 broke the connector__
timeline 8..30 pad=150
- @b2 10 w=420 February 10 ;; HR's system is upgraded
- @b4 28 w=300 February 28 ;; IT fixes it
- @b3 span green 10..28 Every leaver rejected
list plain
- @n1 The upgrade changed the way that it __@n1b writes a date__
- @n2 The connector __@n2b=yellow couldn't read it__
- @b5 18 days, and every person who left was __@b5b=yellow rejected__
--- @wt
# Wasn't there an alert __@ti2 for exactly this__?
[left 42]
image unread 1:1 w=480
[right]
list plain
- @n3 It went out __@n3b every day__
- @b1 In January, Polar Inc. __@b1b moved its email__
- @b6 The alert's mailing list __@b6b=yellow was deleted__
- @n4 So it went __@n4b=yellow to nobody__
--- @vf
# An answer is not proof, so __@ti3 check it__
list plain
- @v1 The upgrade: read __@v1b the record of the change__
- @v2 The 18 days: read __@v2b the connector's own log__
table The cause points to | So you look at this, too
- @v3 Did anybody test the upgrade? | @v3b __@v3c Changes: CC8.1__
- @v4 Who was watching the alert? | @v4b __@v4c Monitoring: CC7.2__
--- @oz
# One test in December __@ti4b=yellow would have passed__
svg h=230
<text x="60" y="36" text-anchor="middle" class="ax">Jan</text><rect x="0" y="60" width="120" height="110" rx="6" style="fill:var(--building)" /><text x="191" y="36" text-anchor="middle" class="ax">Feb</text><rect x="131" y="60" width="120" height="110" rx="6" style="fill:var(--building)" /><text x="322" y="36" text-anchor="middle" class="ax">Mar</text><rect x="262" y="60" width="120" height="110" rx="6" style="fill:var(--building)" /><text x="453" y="36" text-anchor="middle" class="ax">Apr</text><rect x="393" y="60" width="120" height="110" rx="6" style="fill:var(--building)" /><text x="584" y="36" text-anchor="middle" class="ax">May</text><rect x="524" y="60" width="120" height="110" rx="6" style="fill:var(--building)" /><text x="715" y="36" text-anchor="middle" class="ax">Jun</text><rect x="655" y="60" width="120" height="110" rx="6" style="fill:var(--building)" /><text x="846" y="36" text-anchor="middle" class="ax">Jul</text><rect x="786" y="60" width="120" height="110" rx="6" style="fill:var(--building)" /><text x="977" y="36" text-anchor="middle" class="ax">Aug</text><rect x="917" y="60" width="120" height="110" rx="6" style="fill:var(--building)" /><text x="1108" y="36" text-anchor="middle" class="ax">Sep</text><rect x="1048" y="60" width="120" height="110" rx="6" style="fill:var(--building)" /><text x="1239" y="36" text-anchor="middle" class="ax">Oct</text><rect x="1179" y="60" width="120" height="110" rx="6" style="fill:var(--building)" /><text x="1370" y="36" text-anchor="middle" class="ax">Nov</text><rect x="1310" y="60" width="120" height="110" rx="6" style="fill:var(--building)" /><text x="1501" y="36" text-anchor="middle" class="ax">Dec</text><rect x="1441" y="60" width="120" height="110" rx="6" style="fill:var(--building)" /><rect x="131" y="60" width="120" height="110" rx="6" fill="none" stroke="var(--red)" stroke-width="5" data-at="febm!" data-fx="pop" /><text data-at="febm!" data-fx="fade" x="191" y="216" text-anchor="middle" font-weight="500" fill="var(--red)">Broken</text><rect x="1441" y="60" width="120" height="110" rx="6" fill="var(--green)" data-at="dec!" data-fx="pop" /><text data-at="dec!" data-fx="fade" x="1501" y="216" text-anchor="middle" font-weight="500">Passed</text>
list plain
- @oz1 A computer does the same thing every time, so __@oz1b one test can be enough__
- @oz2 But only until __@oz2b=yellow somebody changes something__
```

So you ask what happened that month. [b2] On February 10, HR's system was upgraded, [n1] and the upgrade changed the way that it [n1b] writes a date. [n2] The connector [ti1] [n2b] couldn't read the new format. [b3] So it [b5] rejected [b5b] every single person who left, for 18 days, [b4] until IT fixed it. [pause 0.8] [wt] But wait. Wasn't there an alert [ti2] for exactly this? [n3] There was, and it went out [n3b] every day. [b1] But back in January, Polar had [b1b] moved its email, [b6] and the mailing list for that alert [b6b] got deleted. [n4] So every warning went [n4b] to nobody. [pause 0.8] [vf] That's what the manager tells you, and [ti3] you check it. [v1] You read [v1b] the record of the upgrade, [v2] and [v2b] the connector's own log. And it gives you two more places to look. [v3] Did anybody test that upgrade before it went live? [v3b] [v3c] That's change management, {CC8.1|C C eight point one}. [v4] And who was watching the alert? [v4b] [v4c] That's monitoring, {CC7.2|C C seven point two}. [pause 0.8] [oz] One more thing about that connector. It's a computer, [oz1] and a computer does the same thing every time, so [oz1b] one test can be enough. [oz2] But that's only true until [oz2b] somebody changes something, and here, somebody did. [dec] One test in December [ti4b] would've passed, [febm] and you'd never have seen February.

## Get all of them (all)

```screen
# When the cause hits everybody, __@ti1 get everybody__
svg h=465
<path d="M190 400H1575" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><path class="gr" d="M190 298H1575" fill="none" /><text x="166" y="310" class="ax" text-anchor="end">5 days</text><path class="gr" d="M190 195H1575" fill="none" /><text x="166" y="207" class="ax" text-anchor="end">10 days</text><path class="gr" d="M190 92H1575" fill="none" /><text x="166" y="104" class="ax" text-anchor="end">15 days</text><text x="166" y="412" class="ax" text-anchor="end">0</text><text x="224" y="452" text-anchor="middle">Feb 10</text><text x="1489" y="452" text-anchor="middle">Feb 28</text><circle cx="207" cy="31" r="15" fill="var(--quiet)" data-at="al+0.00" data-fx="pop" /><circle cx="241" cy="31" r="15" fill="var(--quiet)" data-at="al+0.05" data-fx="pop" /><circle cx="294" cy="52" r="15" fill="var(--quiet)" data-at="al+0.10" data-fx="pop" /><circle cx="348" cy="72" r="15" fill="var(--quiet)" data-at="al+0.15" data-fx="pop" /><circle cx="382" cy="72" r="15" fill="var(--quiet)" data-at="al+0.20" data-fx="pop" /><circle cx="435" cy="92" r="15" fill="var(--quiet)" data-at="al+0.25" data-fx="pop" /><circle cx="488" cy="113" r="15" fill="var(--quiet)" data-at="al+0.30" data-fx="pop" /><circle cx="522" cy="113" r="15" fill="var(--quiet)" data-at="al+0.35" data-fx="pop" /><circle cx="716" cy="174" r="15" fill="var(--quiet)" data-at="al+0.40" data-fx="pop" /><circle cx="769" cy="195" r="15" fill="var(--quiet)" data-at="al+0.45" data-fx="pop" /><circle cx="803" cy="195" r="15" fill="var(--quiet)" data-at="al+0.50" data-fx="pop" /><circle cx="856" cy="216" r="15" fill="var(--quiet)" data-at="al+0.55" data-fx="pop" /><circle cx="927" cy="236" r="15" fill="var(--quiet)" data-at="al+0.60" data-fx="pop" /><circle cx="997" cy="256" r="15" fill="var(--quiet)" data-at="al+0.65" data-fx="pop" /><circle cx="1191" cy="318" r="15" fill="var(--quiet)" data-at="al+0.70" data-fx="pop" /><circle cx="1225" cy="318" r="15" fill="var(--quiet)" data-at="al+0.75" data-fx="pop" /><circle cx="1278" cy="338" r="15" fill="var(--quiet)" data-at="al+0.80" data-fx="pop" /><circle cx="1348" cy="359" r="15" fill="var(--quiet)" data-at="al+0.85" data-fx="pop" />
list plain
- @x15 Not 15 more at random: __@al0 the whole list__ from those days
- @r1 18 people left in those days, and __@r1b=yellow all 18 were late__
--- @r2
# 18 out of the year's 210 is __@ti2 8.6 percent__
svg h=250
<many name="user-round" count="210" across="42" x="0" y="0" size="34" step="37.5" green="25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42" data-at="yr" />
list plain
- @r2 It took __@r2b=yellow 2 to 18 days__
--- @pv
# Three of them had __@pwb=yellow privileged access__
[left 42]
image keys 1:1 w=480
[right]
list plain
- @pv ((@pvb=black 3)) of the 18
- @pw2 On the live system, they could have // __@pw2b=yellow changed almost anything__
- @lg The sign-in logs: not one login // was __@lgb used afterwards__
```

Now you know that the cause is systematic. It hit everybody who left while it was broken. So you don't draw [x15] 15 more at random. [ti1] You get [al0] the whole list from those days. [al] There were 18 people, [r1] and [r1b] all 18 were late. [r2] It took [r2b] two to 18 days. [yr] That's 18 out of the year's 210, or [ti2] 8.6 percent. [pv] And [pvb] three of them had [pwb] privileged access to production. [pw2] They could've [pw2b] changed almost anything. [lg] You check the sign-in logs, too. Not one of those 18 logins was [lgb] used after the person left.

## Did anything save it (saved)

```screen
# Good design, and __@ti1 a bad day__
fork
- @en Connector works, and somebody reads the alert: // would that __@enb be enough__? | No > A design deficiency
- (no) @di __@en1 Yes__. Did it always work? | @di1 No > __@di2* An operating deviation__, 18 times
- (end) Neither one
--- @mt
# Did anything else turn them off __@ti2 in time__?
table What you hope for | Why it doesn't help
- @w1 They gave back the laptop | @w2 The sign-in app is __@w2b=yellow on their own phone__
- @w3 Managers review access every quarter | @w4 __@w4b=yellow Too slow__ for 24 hours
- @w5 Nobody used the logins | @w6 __@w6b=yellow Luck__ isn't a control
text @nm So the criterion __@nmb=yellow isn't met__
```

So put it through the questions. [en] If the connector always worked, and somebody read the alert, would it [enb] be enough? [en1] Yes. The design's good. [di] Did it always work? [di1] No. That's [ti1] [di2] an operating deviation, 18 times over. [mt] And is the criterion still met? For that, something else has to turn those logins off [ti2] in time. [w1] What about the laptop? They gave it back. [w2] But Polar's sign-in uses an app [w2b] on your own phone, and you take that home. [w3] What about the review that managers do every quarter? [w4] That's [w4b] far too slow for a promise of 24 hours. [w5] And nobody used the logins. Doesn't that count? [pause 1] [w6] No. That's [w6b] good luck, and luck isn't a control. [nm] So the criterion [nmb] isn't met.

## The review has two halves (review)

```screen
# Marking a name __@ti1=yellow removes nothing__
buckets h=230
- @q1 ![access-list-review] The first half
  - @q1 A manager reads the whole list
  - @q2 And __@q2b marks__ who should be gone
- @q3 ![zero-trust-keycard] The second half
  - @q3 Somebody __@q3b turns those logins off__
  - @q4 By a date
--- @qx
# Eleven names marked, and __@ti2=yellow one still works__
svg h=200
<many name="user-round" count="11" across="11" x="0" y="20" size="92" step="118" green="11 11" data-at="qx2" />
list plain
- @qx1 ((@qx1b=black 11)) names, and each one gone __@qx1c within a week__
- @qx2 A month later, 10 are off, and __@qx2b=yellow 1 still works__
- @qx3 The control didn't finish its job: __@qx3b* a deviation__
- @qx4 No second half at all? Then it is __@qx4b* bad design__
```

That review every quarter is a control, too, so you test it. And it has two halves. [q1] In the first one, a manager reads the whole list, [q2] and [q2b] marks anybody who shouldn't be on it. But [ti1] a mark doesn't turn anything off. [q3] So in the second half, somebody [q3b] turns those logins off, [q4] by a certain date. [qx] Say that the managers [qx1] marked [qx1b] 11 names, and each one had to be gone [qx1c] within a week. [qx2] You look in the system itself, a month later. Ten are gone, and [ti2] [qx2b] one still works. [qx3] The control didn't finish its job, so that's [qx3b] a deviation. [qx4] And if Polar never had a second half at all, that would be [qx4b] bad design.

## In the report (report)

```screen
# CC6.2 isn't met, so __@ti1 one opinion is qualified__
table In the report | For CC6.2
- @o1 How the controls operated | @o1 __@o1b=yellow Qualified__
- @o2 The design | @o2 __@o2b Not touched__
text @o0 CC6.2: giving people logins, and __@o0b taking them away__
--- @g1
# This paragraph goes __@ti2 right before the opinion__
doc Basis for Qualified Opinion
- @g1 ... access for the ==@g2 18 users== whose employment ended from February 10 through February 26 ... including ==@g3 3 users with privileged access==, was not disabled until ==@g4 2 to 18 days== after termination.
- @g5 As a result, controls were ==@g6 not operating effectively throughout the period== ... based on the applicable trust services criterion CC6.2.
text @g7 Not in there: __@g7b=yellow nobody used the logins__
--- @tb
# The table of results gives __@ti3 both counts__
buckets h=0
- @tb1 What you sampled
  - @tb1 ((@tb1b=black 4 of the 25)) were late
- @tb2 What you looked at next
  - @tb2 ((@tb2b All 18)) from those days were late
  - @tb3 With __@tb3b the cause__
```

[o0] The criterion's {CC6.2|C C six point two}, about giving people logins and [o0b] taking them away. [o1] So the opinion on how the controls operated is [ti1] [o1b] qualified for that one. [o2] The opinion on the design [o2b] isn't touched. [g1] And here's the paragraph that explains it, [ti2] right before the opinion. Look at how much it tells the reader. [g2] How many people. [g3] Which ones could do the most damage. [g4] How long it took. [g5] And then what it means. [g6] Controls weren't operating effectively throughout the period. [g7] Notice what isn't in there. It doesn't say that [g7b] nobody got in, to make it sound better. [pause 0.8] [tb] And in the table of test results, the reader gets [ti3] both counts. [tb1] [tb1b] Four of the 25 that you sampled, [tb2] and then [tb2b] all 18 that you looked at because of them, [tb3] along with [tb3b] the cause.

## Three that sit close together (near)

```screen
# Three criteria that are __@ti1 easy to mix up__
table What you find | Which one
- @e1 They left, and __@e1b the login still works__ | @e1c __@e1d* CC6.2__: who has a login
- @e2 They changed jobs, and __@e2b kept the old access__ | @e2c __@e2d* CC6.3__: what it lets them do
- @e3 They left, and __@e3b the badge still opens the door__ | @e3c __@e3d* CC6.4__: the building
```

One more thing for the exam. Three criteria about access [ti1] are easy to mix up. [e1] Somebody left, and [e1b] the login still works. [e1c] That's [e1d] {CC6.2|C C six point two}, who should have a login at all. [e2] Somebody moved from payroll to sales, and [e2b] kept the payroll access. [e2c] That's [e2d] {CC6.3|C C six point three}, what your login lets you do. [e3] And somebody left, and [e3b] their badge still opens the door. [e3c] That's [e3d] {CC6.4|C C six point four}, who can get into the building.

## From four dots to an opinion (recap)

```screen
# Look for __@ti1 what the late ones share__
recap
- @c1 :calendar-days: 4 late ones in 25 | @c1b On a calendar, __@c1c* they sit together__
- @c2 :search: Find the cause | @c2 __@c2b* An upgrade__, and an alert that nobody got
- @c3 :users: Get every item | @c3b __@c3c* All 18__, and not 15 more at random
- @c4 :clock: Anything else in time? | @c4b __@c4c* Nothing__
- @c5 :shield-off: Nobody got hurt | @c5b __@c5c* That isn't the test__
```

So let's go back over it. [c1] Four late ones in 25, [c1b] and on a calendar, [c1c] they sit together. That's [ti1] your hint that it's systematic, and it won't always be a month. [c2] Then [c2b] find the cause. [c3] Get [c3b] [c3c] every item that it touched, [c4] and ask if any other control did the job in time. [c4b] Here, [c4c] nothing did. [c5] And whether anybody got hurt [c5b] [c5c] isn't the test.

## Where to go next (outro)

[links] So before you count failures, look at when they happened. [next] In the next video, 25 customers leave Polar, and their data is supposed to go with them. We'll look for it anyway.
