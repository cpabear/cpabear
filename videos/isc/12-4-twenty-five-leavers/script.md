---
number: 12.4
title: Twenty-five leavers and one bad month
subtitle: Four late removals, and the day they have in common
bear: birthday-cake
question: MCQ-ISC-01184
links: SOC 2 Control Cases: the chapter, a simulation on access tests, and practice questions
---

## The last day (hook)

```screen
# Everything came back, except the login
[left 46]
doc Last day at Polar ;; February 11
- @h1 Laptop | Returned
- @h2 Badge | Returned
- (hl@h3) Login off | @h4 17 days later
[right]
image @img goodbye-cake 4:3 ;; In an office kitchen, colleagues raise paper cups to somebody who already has their coat on. A laptop and a badge lie on the counter beside a cake with one slice left, and the phone in the coat pocket glows
```

It's somebody's last day at Polar. [h1] They hand in the laptop, [h2] and the badge, and there's cake. [h3] And their login keeps working [h4] for another 17 days. [img] Nobody tried it. We know, because there's a record of every sign-in. So was there any harm done? [pause 1] No. And was anything wrong? Yes, and it's going to change the opinion. [title] In this video, we'll test 25 people who left Polar, put them on a calendar, and find out what the late ones have in common.

## How it should work (control)

```screen
# One system tells the next one who has left
svg h=360
<g data-at="c1" data-fx="fade"><icon name="users" x="150" y="0" size="96" /><text x="150" y="150" text-anchor="middle" font-weight="500">HR</text><text x="150" y="196" text-anchor="middle">Records who left</text></g><g data-at="c2" data-fx="fade"><icon name="arrow-right-left" x="760" y="0" size="96" /><text x="760" y="150" text-anchor="middle" font-weight="500">The connector</text><text x="760" y="196" text-anchor="middle">Passes it on</text></g><g data-at="c3" data-fx="fade"><icon name="key-round" x="1370" y="0" size="96" /><text x="1370" y="150" text-anchor="middle" font-weight="500">Identity system</text><text x="1370" y="196" text-anchor="middle">Turns the login off</text></g><road y="48" from="250" to="660" data-at="c2" /><road y="48" from="860" to="1270" data-at="c3" /><g data-at="c4" data-fx="fade"><path d="M760 226V262" stroke="var(--road)" stroke-width="3" fill="none" aria-hidden="true" /><icon name="bell" x="760" y="276" size="64" /><text x="816" y="322">A daily alert says whether it worked</text></g>
note @p1 210 people left that year, and payroll agrees ;; @p2 You pick 25 at random
```

Polar promises that when somebody leaves, their access is off within 24 hours. Here's how. [c1] Somebody in HR records that a person has left. [c2] A program called the connector sees that, and passes it on [c3] to the identity system, which turns the login off. Nobody has to remember anything. [c4] And every day, an alert tells the identity team whether the connector worked, so they can fix it the same day. Before you pick your sample, you make sure that the list is complete. [p1] HR has 210 people who left, and you check that against payroll. It's the same number. [p2] Then you pick 25, and for each one, you compare the day they left with the day the login went off.

## Put them on a calendar (plot)

```screen
# How long did each login stay on?
svg h=490
<rect x="353" y="28" width="69" height="402" fill="var(--marker)" data-at="cl" data-fx="fade" data-hide="1" /><path d="M190 430H1680" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><path class="gr" d="M190 325H1680" fill="none" /><text x="166" y="337" class="ax" text-anchor="end">5 days</text><path class="gr" d="M190 220H1680" fill="none" /><text x="166" y="232" class="ax" text-anchor="end">10 days</text><path class="gr" d="M190 115H1680" fill="none" /><text x="166" y="127" class="ax" text-anchor="end">15 days</text><text x="166" y="442" class="ax" text-anchor="end">0</text><text x="190.0" y="484" class="ax">January</text><text x="557.3972602739726" y="484" class="ax">April</text><text x="928.8767123287672" y="484" class="ax">July</text><text x="1304.4383561643835" y="484" class="ax">October</text><circle cx="223" cy="427" r="12" fill="var(--quiet)" data-at="ok+0.00" data-fx="pop" /><circle cx="268" cy="413" r="12" fill="var(--quiet)" data-at="ok+0.05" data-fx="pop" /><circle cx="325" cy="415" r="12" fill="var(--quiet)" data-at="ok+0.10" data-fx="pop" /><circle cx="459" cy="417" r="12" fill="var(--quiet)" data-at="ok+0.15" data-fx="pop" /><circle cx="512" cy="419" r="12" fill="var(--quiet)" data-at="ok+0.20" data-fx="pop" /><circle cx="566" cy="421" r="12" fill="var(--quiet)" data-at="ok+0.25" data-fx="pop" /><circle cx="615" cy="423" r="12" fill="var(--quiet)" data-at="ok+0.30" data-fx="pop" /><circle cx="672" cy="425" r="12" fill="var(--quiet)" data-at="ok+0.35" data-fx="pop" /><circle cx="725" cy="427" r="12" fill="var(--quiet)" data-at="ok+0.40" data-fx="pop" /><circle cx="770" cy="413" r="12" fill="var(--quiet)" data-at="ok+0.45" data-fx="pop" /><circle cx="835" cy="415" r="12" fill="var(--quiet)" data-at="ok+0.50" data-fx="pop" /><circle cx="888" cy="417" r="12" fill="var(--quiet)" data-at="ok+0.55" data-fx="pop" /><circle cx="949" cy="419" r="12" fill="var(--quiet)" data-at="ok+0.60" data-fx="pop" /><circle cx="1002" cy="421" r="12" fill="var(--quiet)" data-at="ok+0.65" data-fx="pop" /><circle cx="1060" cy="423" r="12" fill="var(--quiet)" data-at="ok+0.70" data-fx="pop" /><circle cx="1121" cy="425" r="12" fill="var(--quiet)" data-at="ok+0.75" data-fx="pop" /><circle cx="1194" cy="427" r="12" fill="var(--quiet)" data-at="ok+0.80" data-fx="pop" /><circle cx="1260" cy="413" r="12" fill="var(--quiet)" data-at="ok+0.85" data-fx="pop" /><circle cx="1337" cy="415" r="12" fill="var(--quiet)" data-at="ok+0.90" data-fx="pop" /><circle cx="1435" cy="417" r="12" fill="var(--quiet)" data-at="ok+0.95" data-fx="pop" /><circle cx="1545" cy="419" r="12" fill="var(--quiet)" data-at="ok+1.00" data-fx="pop" /><circle cx="361" cy="73" r="15" fill="var(--green)" data-at="bad+0.00" data-fx="pop" data-hide="1" /><circle cx="374" cy="136" r="15" fill="var(--green)" data-at="bad+0.15" data-fx="pop" data-hide="1" /><circle cx="394" cy="241" r="15" fill="var(--green)" data-at="bad+0.30" data-fx="pop" data-hide="1" /><circle cx="415" cy="346" r="15" fill="var(--green)" data-at="bad+0.45" data-fx="pop" data-hide="1" /><text data-at="pc" data-fx="fade" data-hide="1" x="443.09589041095893" y="102.40000000000003" font-weight="500">4 of 25: 16%</text>
note @qq Would you test 15 more? ;; @qr Look at where the late ones sit
```

Here's the whole year, from left to right. The higher the dot, the longer the login stayed on. [ok] 21 of the 25 are down on the floor, turned off within a day. That's how it should look. [bad] And here are the other four. [pc] That's 16 percent. In 12.2, we said that one failure in 25 might be all right, if you test 15 more. Four isn't one. [qq] But let's say that you're tempted. Would 15 more help? [pause 1.2] [qr] Look at where these four are sitting. They're not spread over the year. [cl] They're all in the same two weeks of February. When late ones sit together like that, they usually have a cause in common, so go and look for it.

## A closer look (closer)

```screen
# What do these four have in common?
svg h=490
<path d="M190 430H1680" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><path class="gr" d="M190 325H1680" fill="none" /><text x="166" y="337" class="ax" text-anchor="end">5 days</text><path class="gr" d="M190 220H1680" fill="none" /><text x="166" y="232" class="ax" text-anchor="end">10 days</text><path class="gr" d="M190 115H1680" fill="none" /><text x="166" y="127" class="ax" text-anchor="end">15 days</text><text x="166" y="442" class="ax" text-anchor="end">0</text><path d="M287 73L1600 430" fill="none" stroke="var(--green)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" pathLength="1000" stroke-dasharray="1000" data-at="ln" data-fx="draw" data-hide="1" data-d="1.2" /><rect data-at="d28" data-fx="fade" data-hide="1" x="1484" y="454" width="126" height="38" fill="var(--marker)" /><g data-at="z1" data-fx="fade"><circle cx="287" cy="73" r="17" fill="var(--green)" /><text x="319.22222222222223" y="59" font-weight="500">17 days</text><text x="287.22222222222223" y="484" text-anchor="middle">Feb 11</text></g><g data-at="z2" data-fx="fade"><circle cx="519" cy="136" r="17" fill="var(--green)" /><text x="550.8888888888889" y="122" font-weight="500">14 days</text><text x="518.8888888888889" y="484" text-anchor="middle">Feb 14</text></g><g data-at="z3" data-fx="fade"><circle cx="905" cy="241" r="17" fill="var(--green)" /><text x="937.0" y="227" font-weight="500">9 days</text><text x="905.0" y="484" text-anchor="middle">Feb 19</text></g><g data-at="z4" data-fx="fade"><circle cx="1291" cy="346" r="17" fill="var(--green)" /><text x="1323.1111111111113" y="332" font-weight="500">4 days</text><text x="1291.1111111111113" y="484" text-anchor="middle">Feb 24</text></g><text data-at="d28" data-fx="fade" data-hide="1" x="1600.0" y="484" text-anchor="end" font-weight="500">Feb 28</text>
note @fx 4 different days to leave ;; @fy And 1 day when all 4 logins went off
```

Let's look at those two weeks up close. [z1] The first one left on February 11, and the login stayed on for 17 days. [z2] The next one left on the 14th, and it took 14 days. [z3] The one who left on the 19th, nine days. [z4] And the 24th, four days. Do you see it? Work out the day that each login went off. [pause 2] [ln] They're all on one line, [d28] and they all end on February 28. [fx] They left on four different days, [fy] and all four logins went off on the same one. Nobody was slow four times. Something was broken, and on the 28th, somebody fixed it.

## What broke (cause)

```screen
# The connector broke, and so did its alarm
timeline 0..58 pad=150
- @b1 14 w=400 January ;; The alert's mailing list is deleted
- @b2 40 ^ w=460 February 10 ;; HR's system is upgraded
- @b4 58 w=300 February 28 ;; Fixed
- @b3 span green 40..58 Every leaver rejected
[left 50]
note @n1 The connector ;; @n2 It couldn't read the new date format
[right]
note @n3 The daily alert ;; @n4 It went out every day, to nobody
```

So you ask what happened that month. [b2] On February 10, HR's system was upgraded, [n1] and the upgrade changed the way that it writes a date. [n2] The connector couldn't read the new format. [b3] So it rejected every single person who left, for 18 days, [b4] until IT fixed it. But wait. Wasn't there an alert for exactly this? [n3] There was, and it went out every day. [b1] But back in January, Polar had moved its email, and the mailing list for that alert got deleted. [n4] Nobody was on the other end. You've met both of these. In 3.5, a change to a setting switched off a control. And at Equifax, the warning went to an old list.

## Get all of them (all)

```screen
# When the cause hits everybody, get everybody
svg h=490
<path d="M190 430H1680" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><path class="gr" d="M190 325H1680" fill="none" /><text x="166" y="337" class="ax" text-anchor="end">5 days</text><path class="gr" d="M190 220H1680" fill="none" /><text x="166" y="232" class="ax" text-anchor="end">10 days</text><path class="gr" d="M190 115H1680" fill="none" /><text x="166" y="127" class="ax" text-anchor="end">15 days</text><text x="166" y="442" class="ax" text-anchor="end">0</text><circle cx="193" cy="52" r="15" fill="var(--quiet)" data-at="al+0.00" data-fx="pop" /><circle cx="227" cy="52" r="15" fill="var(--quiet)" data-at="al+0.05" data-fx="pop" /><circle cx="227" cy="52" r="18" fill="var(--green)" data-at="pv" data-fx="pop" data-hide="1" /><circle cx="287" cy="73" r="15" fill="var(--quiet)" data-at="al+0.10" data-fx="pop" /><circle cx="347" cy="94" r="15" fill="var(--quiet)" data-at="al+0.15" data-fx="pop" /><circle cx="381" cy="94" r="15" fill="var(--quiet)" data-at="al+0.20" data-fx="pop" /><circle cx="442" cy="115" r="15" fill="var(--quiet)" data-at="al+0.25" data-fx="pop" /><circle cx="502" cy="136" r="15" fill="var(--quiet)" data-at="al+0.30" data-fx="pop" /><circle cx="536" cy="136" r="15" fill="var(--quiet)" data-at="al+0.35" data-fx="pop" /><circle cx="751" cy="199" r="15" fill="var(--quiet)" data-at="al+0.40" data-fx="pop" /><circle cx="751" cy="199" r="18" fill="var(--green)" data-at="pv" data-fx="pop" data-hide="1" /><circle cx="811" cy="220" r="15" fill="var(--quiet)" data-at="al+0.45" data-fx="pop" /><circle cx="845" cy="220" r="15" fill="var(--quiet)" data-at="al+0.50" data-fx="pop" /><circle cx="905" cy="241" r="15" fill="var(--quiet)" data-at="al+0.55" data-fx="pop" /><circle cx="982" cy="262" r="15" fill="var(--quiet)" data-at="al+0.60" data-fx="pop" /><circle cx="1059" cy="283" r="15" fill="var(--quiet)" data-at="al+0.65" data-fx="pop" /><circle cx="1059" cy="283" r="18" fill="var(--green)" data-at="pv" data-fx="pop" data-hide="1" /><circle cx="1274" cy="346" r="15" fill="var(--quiet)" data-at="al+0.70" data-fx="pop" /><circle cx="1308" cy="346" r="15" fill="var(--quiet)" data-at="al+0.75" data-fx="pop" /><circle cx="1368" cy="367" r="15" fill="var(--quiet)" data-at="al+0.80" data-fx="pop" /><circle cx="1446" cy="388" r="15" fill="var(--quiet)" data-at="al+0.85" data-fx="pop" /><text x="210.0" y="484" text-anchor="middle">Feb 10</text><text x="905.0" y="484" text-anchor="middle">Feb 19</text><text x="1600.0" y="484" text-anchor="end">Feb 28</text>
note @r1 18 people, and 18 late logins ;; @r2 3 of them had powerful access to the live system
```

Now you know that the cause is systematic. It hit everybody who left while it was broken. So you don't draw 15 more at random. You get the whole list from those days. [al] There were 18 people, [r1] and all 18 were late. It took two to 18 days. That's 18 out of the year's 210, or 8.6 percent. [pv] And three of them had privileged access to production. [r2] They could've changed almost anything. You check the sign-in logs, too. Not one of those 18 logins was used after the person left.

## Did anything save it (saved)

```screen
# Good design, a bad day, and nothing behind it
table Ask | <And the answer
- @en Is the design enough? | <@en1 Yes
- @di Did it always work? | <@di1 No, 18 times
- @w1 They handed in the laptop | <@w2 The code is on their own phone
- @w3 Access is reviewed every quarter | <@w4 Too late for 24 hours
- (hl@w6h) @w5 Nobody used the logins | <@w6 That's luck, and not a control
```

So put it through the questions. If the connector always worked, and somebody read the alert, would it be enough? [en] [en1] Yes. The design's good. [di] Did it always work? [di1] No. That's an operating deviation, 18 times over. And is the criterion still met? For that, something else has to turn those logins off in time. [w1] What about the laptop? They gave it back. [w2] But Polar's sign-in uses an app on your own phone, and you take that home. [w3] What about the review that managers do every quarter? [w4] That's far too slow for a promise of 24 hours. [w5] And nobody used the logins. Doesn't that count? [pause 1] [w6] No. [w6h] That's good luck, and luck isn't a control. So the criterion isn't met.

## In the report (report)

```screen
# The opinion on operation is qualified, and the design is fine
doc Basis for Qualified Opinion
- @g1 ... access for the ==@g2 18 users== whose employment ended from February 10 through February 26 ... including ==@g3 3 users with privileged access==, was not disabled until ==@g4 2 to 18 days== after termination.
- @g5 As a result, controls were ==@g6 not operating effectively throughout the period== ... based on the applicable trust services criterion CC6.2.
```

The criterion's {CC6.2|C C six point two}, about giving people logins and taking them away. So the opinion on how the controls operated is qualified for that one. The opinion on the design isn't touched. [g1] And here's the paragraph that explains it, right before the opinion. Look at how much it tells the reader. [g2] How many people. [g3] Which ones could do the most damage. [g4] How long it took. [g5] And then what it means. [g6] Controls weren't operating effectively throughout the period. Notice what isn't in there. It doesn't say that nobody got in, to make it sound better.

## From four dots to an opinion (recap)

```screen
# Look for what the late ones share
recap
- @c1 Put them on a calendar | They sit together
- @c2 Find the cause | An upgrade, and an alert that nobody got
- @c3 Get every item it touched | 18, instead of 15 more at random
- @c4 Look for another control in time | None
- @c5 Nobody got hurt | It doesn't change the answer
```

So let's go back over it. [c1] Four late ones in 25, and on a calendar, they sit together. That's your hint that it's systematic, and it won't always be a month. [c2] Then find the cause. [c3] Get every item that it touched, [c4] and ask if any other control did the job in time. Here, nothing did. [c5] And whether anybody got hurt isn't the test.

## One from the book (question)

Here's one from the chapters. It's Bear's help desk, and three tickets out of 25 have something missing. Which fact would tell you that they have the same cause? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# What do the three have in common?
[left 38]
note @k1 One cause that hits many items ;; @k2 Look for the same month, person, or place
note @k3 Separate slips ;; @k4 Nothing in common
[right]
answers
- @ok All 3 tickets were handled in the same office
- @x2 The 3 tickets were handled by different technicians in different months ;; Nothing in common
- @x3 The technicians said they forgot to record the verification ;; Forgetting is a one-time slip
- @x4 Bear has since made the verification field required in tickets ;; A fix, and not a cause
```

You're looking for a systematic cause, [k1] so you want something that the three have in common. [k2] The same month, the same person, or the same place. [x2] Different technicians, in different months? That's the opposite. [k3] [k4] They have nothing in common. [x3] They said that they forgot? Forgetting is a one-time slip, and you only have their word for it. [x4] And Bear has fixed the form since then. That's nice, but it doesn't tell you what went wrong. [ok] All three from the same office? That's a place, and maybe nobody there was ever trained. That's the answer. And what would you do next? Get every reset that office did.

## Where to go next (outro)

So before you count failures, look at when they happened. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you test who got access, and who lost it. [next] In the next video, 25 customers leave Polar, and their data is supposed to go with them. We'll look for it anyway. [date] See you there.
