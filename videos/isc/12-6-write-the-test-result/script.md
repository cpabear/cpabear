---
number: 12.6
title: Write the result, // not the excuse
subtitle: One bad row in a SOC 2 report, fixed a column at a time
bear: chapters
spoken: shine
links: Reporting on SOC Engagements: the chapter, its practice questions, and a simulation
---

## Three words on page 61 (hook)

```screen
# One row in __@a0 a SOC 2 report__
[left 40]
image report-anatomy 1:1 w=460
[right]
list plain
- @a1 How well a company // __@a1b protects its customers' data__
- @a2 An auditor __@a2b tests each control__
- @a3 Each test gets __@a3b one row__
- @a4 If a test finds a problem, // the row says __@a4b* "exception noted"__
--- @g0
# An alarm at two in the morning
cards h=300
- @g1 ![dentist-chair] __@g1b Your dental office__
- @g2 ![alarm-watch] __@g2b Illini Security__ ;; At night, __@g3b they'll be awake__
--- @h0
# How bad is __@ti3=yellow "minor"__?
[left 52]
doc Illini Security ;; SOC 2 report, page 61
- @h1 Control | Alarms are reviewed
- @h2 Results | __@h2b=yellow Minor exception noted__
[right]
list plain
- @q1 __@q1b One alarm__, or half of them?
- @q2 __@q2b Five minutes__ late, or six hours?
- @q3 __@q3b Who decided__ that it's minor?
- @q4 __@q4b=yellow Would you sign?__
```

A {SOC 2|sock two} report [a0] tells customers [a1] how well a company [a1b] protects their data. [a2] An auditor [a2b] tests each of the company's controls, [a3] and every test gets [a3b] one row in the report. [a4] When a test finds a problem, that row says [a4b] "exception noted." This video's about how to write it. [pause 0.8] [g0] Come around to the other side of the desk for a minute. You run [g1] [g1b] a dental office, and you're about to hire [g2] [g2b] Illini Security to watch your computers at night. If an alarm goes off at two in the morning, [g3b] they'll be awake. [h0] [h1] You're reading their {SOC 2|sock two} report, and on page 61, there's the line about alarms. [h2] [h2b] "Minor exception noted." [q1] So did they miss [q1b] one alarm, or half of them? [q2] Were they [q2b] five minutes late, or six hours? [q3] And [q3b] who decided that [ti3] it's minor? You can't tell. [q4] Would [q4b] you sign? [title] In this video, you'll go back to your own side of the desk, and write that line the way it should've been written. [pause 0.8] You'll see [nights] what really happened, [draft] what somebody wrote about it, and then you'll fix it, [control] the control, [test] the test, [excuse] and the three sentences that have to go. [result] You'll write the new result, [letter] read what the company says about it, [sort] sort out which sentence goes where, [yours] and then write a second one.

## Two nights in April (nights)

```screen
# Now __@ti1 you're the auditor__
[left 38]
image it-auditor-at-rack 1:1 w=480
[right]
table Who and what | In this case
- @u1 Service auditor | __@u1b You__
- @u2 Service organization | __@u2b Illini Security__
- @u3 Type 2 report | Did the controls work // __@u3b* for the whole period__?
- @u4 The period | __@u4b One year__
--- @pr
# The promise: __@pr2* within 15 minutes__
[left 46]
svg h=540 w=640
<many name="bell-ring" count="25" across="5" x="20" y="10" size="72" step="106" green="8 9" data-at="two" />
[right]
list plain
- @a25 Tested: __@a25b 25 alarms__
- @a23 Opened in time: __@a23b 23__
- @two Opened late: __@two2=yellow 2__
--- @n0
# Two alarms, and __@ti2=yellow nobody looked__
svg h=366
<path class="gr" d="M290 20V300" fill="none" /><text x="290" y="346" class="ax" text-anchor="middle">10 pm</text><path class="gr" d="M590 20V300" fill="none" /><text x="590" y="346" class="ax" text-anchor="middle">Midnight</text><path class="gr" d="M890 20V300" fill="none" /><text x="890" y="346" class="ax" text-anchor="middle">2 am</text><path class="gr" d="M1190 20V300" fill="none" /><text x="1190" y="346" class="ax" text-anchor="middle">4 am</text><path class="gr" d="M1490 20V300" fill="none" /><text x="1490" y="346" class="ax" text-anchor="middle">6 am</text>
<text x="0" y="102" hl="n1b">April 12</text><g data-at="n1" data-fx="fade"><rect x="526" y="56" width="68" height="68" fill="#ffffff" /><icon name="bell-ring" x="560" y="60" size="60" /></g><rect x="1126" y="56" width="68" height="68" fill="#ffffff" /><g data-at="o1" data-fx="fade"><icon name="eye" x="1160" y="60" size="60" /></g><road y="90" from="604" to="1116" class="green" data-at="o1-0.6" /><text data-at="o1b" x="860" y="58" text-anchor="middle" font-weight="500" ring="o1b">4 hours</text>
<text x="0" y="242" hl="n2b">April 13</text><g data-at="n2" data-fx="fade"><rect x="331" y="196" width="68" height="68" fill="#ffffff" /><icon name="bell-ring" x="365" y="200" size="60" /></g><rect x="1231" y="196" width="68" height="68" fill="#ffffff" /><g data-at="o2" data-fx="fade"><icon name="eye" x="1265" y="200" size="60" /></g><road y="230" from="409" to="1221" class="green" data-at="o2-0.6" /><text data-at="n2" x="365" y="186" text-anchor="middle">10:30</text><text data-at="o2b" x="815" y="198" text-anchor="middle" font-weight="500" ring="o2b">6 hours</text>
--- @sh
# Why? __@ti4 The night shift__
[left 42]
image shifts 1:1 w=500
[right]
list plain
- @on1 On the night shift: __@on1b two analysts__
- @on2 On both of those nights: // __@on2b=yellow only one__
text @on3 So those are __@on3b the facts__
```

So now [ti1] you're the auditor. [u1] For this kind of report, that's called [u1b] the service auditor, [u2] and the company is [u2b] the service organization. [u3] It's a Type 2 report, so you test whether the controls worked [u3b] for a whole period. [u4] Here, that's [u4b] one year. [pause 0.8] Here's what you found when you tested it. [pr] Illini promises that somebody opens every serious alarm [pr2] within 15 minutes, day or night. [a25] You looked at [a25b] 25 alarms, [a23] and [a23b] 23 of them were fine. [two] [two2] Then there's [n0] [n1b] April 12. [n1] An alarm goes off just before midnight, [o1] and it's opened at almost four in the morning. That's [o1b] four hours. [ti2] And [n2b] the next night, [n2] there's one at 10:30, [o2] and it's opened [o2b] six hours later. [sh] There are supposed to be [on1] [on1b] two analysts on [ti4] the night shift, and the schedule shows that [on2] on both of those nights, there was [on2b] only one. [on3] So those are [on3b] the facts. Now look at what somebody did with them.

## The row in the draft (draft)

```screen
# __@b5 Section IV__ has a row for each control
table Criterion | Control | Test performed | Results
- @b1 Security | @b2 Alarms are // reviewed // promptly | @b3 Discussed // with the night // manager | @b4 Minor exception noted. // It was isolated and // not significant. // Management has since // corrected the issue.
text @b6 It sounds calm, and it __@b7=yellow tells you nothing__. __@k5b=yellow Every column has a problem__
```

This is the draft. In a Type 2 report, [b5] the fourth section is a long table, and each control gets a row like this one. [b1] First, the criterion. [b2] Then the control, [b3] what you did to test it, [b4] and what you found. [b6] Read it again as the dentist. It sounds calm, and [b7] it doesn't tell you anything. [k5b] Every column has a problem, so we'll take them from left to right.

## The first two columns (control)

```screen
# A criterion is __@ti1 what you measure against__
[left 38]
image criteria-measuring-stick 1:1 w=480
[right]
list plain
- @v1 One thing that the company's // controls __@v1b have to achieve__
- @v2 They come from __@v2b one list__: // the Trust Services Criteria
- @v3 Each has __@v3b* a number__
--- @s0
# "Security" is __@s1=yellow a whole category__
[left 38]
image siem-log-radar 1:1 w=480
[right]
table Criterion | In the report
- As drafted | __@s2=yellow Security__
- @c1 Fixed | __@c1b CC7.2__
text @c1c Watching the system for __@c1d signs of trouble__
--- @p0
# "Promptly" __@p2=yellow can't be tested__
doc Control, as drafted
- Alarms are reviewed __@p1=yellow promptly__.
doc Control, as the description states it
- @c3 An analyst opens each high-priority alarm __@c3b* within 15 minutes__, day or night.
--- @c4
# Now a reader __@c4b can compare__
stack max=240 The control
- @m1 green 15 15 minutes
stack max=240 April 12
- @m2 gray 240 __@m2b=yellow 4 hours__
text @m4 If the description is vague, too: __@m5 ask management to fix it__. // The number __@m6* has to come from them__
```

[ti1] A criterion is [v1] one thing that the company's controls [v1b] have to achieve. [v2] For this kind of report, they come from [v2b] one standard list, the Trust Services Criteria, [v3] and each one has [v3b] its own number. [pause 0.8] [s0] The criterion says [s2] "Security." That's [s1] a whole category, with dozens of criteria in it. Which one? [c1] This one's [c1b] {CC7.2|C C seven point two}, [c1c] about watching the system for [c1d] signs of trouble. So write the number. [p0] And then, "Alarms are reviewed [p1] promptly." [p2] How long is promptly? [c3] You don't have to come up with your own words here. You use the control the way that the description states it. [c3b] Within 15 minutes, day or night. [c4] Now, when the reader gets to [m2] [m2b] "four hours," they know that [m1] it should've been [c4b] 15 minutes. [pause 0.8] [m4] And what if the description says "promptly," too? Then [m5] you ask management to fix that first. It's their description, so [m6] the number has to come from them.

## What did you do? (test)

```screen
# There are __@t0 four ways__ to test a control
cards h=250
- @t1 ![interview-the-teams] Ask ;; __@t1b Inquiry__
- @t2 ![watched-count] Watch ;; __@t2b Observation__
- @t3 ![audit] Read ;; __@t3b Inspection__
- @t4 ![calculator-tape] Do it again ;; __@t4b Reperformance__
text @i1 Asking alone is __@i1b=yellow never enough__. __@i2 Add one of the others__
--- @d0
# Say __@d0b what you did__, and __@d3a to how many__
doc Test performed, as drafted
- __@d0c=yellow Discussed__ with the night manager.
doc Test performed, fixed
- @d1 __@d2 Inquired__ of the night manager, and __@d2b inspected__ the log for __@d3* 25 of the year's 1,460 alarms__.
--- @e0
# What a reader can do __@e0b with those numbers__
[left 40]
image statement-detective 1:1 w=480
[right]
list plain
- @e1 In the sample: __@e1b 2 of 25, or 8%__
- @e2 In the whole year: // 8% × 1,460 = ((@e2b about 117 alarms))
text @e3 A rough guess, so __@e3b=yellow it stays out of the row__
text @e4 A reader can do it because __@e4b* you gave the numbers__
--- @j0
# Two more things __@j0b the row may say__
buckets h=240
- @j1 ![samples-through-the-year] You tested __@j1b every alarm__
  - @j1c Then say that it's all of them
- @j2 ![borrowed-helpers] Illini's __@j2b own internal auditors__ tested some
  - @j2c Say what they did, // and __@j2d how you checked it__
```

Next column. "Discussed with the night manager." So you had a talk. There are [t0] four ways to test a control. [t1] You can ask somebody how it works. That's [t1b] inquiry. [t2] You can watch them do it. That's [t2b] observation. [t3] You can look at the records. That's [t3b] inspection. [t4] And you can do it again yourself, and see if you get the same answer. That's [t4b] reperformance. [i1] Asking is where you start, but asking alone [i1b] is never enough, [i2] so you need one of the others with it. [d0] [d0c] And you did more than talk. You went through the log. [d1] So [d0b] say so. [d2] You inquired, [d2b] and you inspected. [d3a] And say how many. [d3] It was 25 alarms, out of the year's 1,460. [e0] A reader can do something with that. [pause 0.8] Look at what they can do [e0b] with those two numbers. [e1] Two late alarms out of 25 [e1b] is 8%. [e2] If the whole year went like that, 8% of 1,460 is [e2b] about 117 alarms. [e3] It's only a rough guess, [e3b] so you don't put it in the row. [e4] But your reader can work it out, because [e4b] you said how many you tested. [j0] There are two more things that [j0b] the row may have to say. [j1] If you'd looked at [j1b] every alarm, [j1c] you'd say that it was all of them. [j2] And if Illini's [j2b] own internal auditors had done some of the testing, [j2c] you'd say what they did, [j2d] and how you checked their work.

## Three sentences to cross out (excuse)

```screen
# The results: __@w0=yellow all three have to go__
doc Results, as drafted
- @s1 __@w1=yellow Minor exception noted.__
- @s1 It was isolated and not significant.
- @s1 Management has since corrected the issue.
text @w1b "Minor" has __@w1c=yellow no number in it__
--- @x2
# "Not significant" is __@w2=yellow a conclusion__
[left 38]
image joan 1:1 w=480
[right]
list plain
- @x3 In the results: __@fw the facts__
- @x4 In the opinion: __@x4b what you think of them__
text @x5 Six hours at night // might be __@x5b=yellow everything to a dentist__
--- @x6
# "Management has __@ti3=yellow since corrected__ the issue"
[left 38]
image boss 1:1 w=480
[right]
list plain
- @w3 Did you test that? __@w3b=yellow No__
- @w4 Who says so? __@w4b Management__
- @w5 It doesn't change // __@w5b what happened in April__
```

And now the last column. [s1] There are three sentences in it, [w0] and all three have to go. [w1] "Minor exception noted." [w1b] You know what's wrong with that one, because you were the dentist. There's [w1c] no number in it. [x2] "It was isolated, and not significant." That's [w2] a conclusion. [x4] You do have to think about that, but [x4b] it goes into your opinion. [x3] Here, you give [fw] the facts, and the reader decides what they mean to them. [x5] For a dentist, six hours at night [x5b] might be everything. [x6] "Management [ti3] has since corrected the issue." [w3] Did you test that? [w3b] No. [w4] It's what [w4b] management told you. [w5] And even if it's true, it doesn't change [w5b] what happened in April.

## Now write it (result)

```screen
# __@r3a How many__, __@r4a how late__, and __@r5a why__
doc Results
- @r1 __@r1b* Exception noted.__ For __@r3 2__ of the __@r2 25 alarms sampled__, an analyst opened the alarm __@r4 4 hours and 6 hours__ after it sounded. On both nights, __@r5 one analyst was on shift instead of two__.
--- @r6
# Only __@r6a the facts__
[left 40]
image messy-to-clean-text 1:1 w=500
[right]
list plain
- @r6b No __@r6c=yellow "only"__
- @r6d No __@r6e=yellow "minor"__
- @r7 Was the control good enough? // __@r7b The row doesn't say__
- @r8 It goes in __@r8b* even if the criterion was met__
--- @nx
# And if you'd found __@nx0 nothing__?
doc Results
- @nx1 __@nx2* No exceptions noted.__
text @nx3 Another word for an exception: __@nx4* a deviation__
--- @y0
# __@y0b Find the cause__ before you write it
[left 40]
image follow-one-case 1:1 w=500
[right]
list plain
- @y1 __@y1b Why__ did it happen?
- @y2 Was it __@y2b only these two nights__?
- @y3 Did __@y3b anything else__ catch the alarm?
text @y4 The answers __@y4b decide your opinion__
```

So what do you write? [r1] [r1b] "Exception noted." Then the facts. [r2] How many did you test? 25. [r3a] How many failed? [r3] Two. [r4a] What went wrong? [r4] They were opened four hours and six hours after the alarm. [r5a] And if you know why, [r5] say why. It helps the reader to see if it could happen again. [r6] [r6a] That's it. [r6b] There's [r6c] no "only," [r6d] [r6e] no "minor," and nothing that's sorry about it. [r7] And notice that [r7b] it doesn't say whether the control was good enough. [r8] This goes in [r8b] even if the criterion was met. [nx] If you'd found [nx0] nothing at all, [nx1] it'd be three words: [nx2] "No exceptions noted." [pause 0.8] [nx3] The standards have another word for an exception. They call it [nx4] a deviation. [y0] And you don't guess at the cause. [y0b] You look into every one of them. [y1] [y1b] Why did it happen? [y2] Was it [y2b] only these two nights, or any night with one analyst? [y3] Did [y3b] anything else catch the alarm? [y4] You'll need those answers [y4b] when you decide on your opinion.

## Management has something to say (letter)

```screen
# Their answer goes in __@ti1 a section of its own__
[left 54]
doc Section V: Other information ;; Management's response
- @m1 We now have __@m1b two analysts__ on every night shift.
- @m2 The __@m5=yellow one alarm__ that was opened late did no harm.
[right]
image letter 1:1 w=300
list plain
- @m3 Your opinion __@m3b doesn't cover it__
- @m4 You __@m4b* still read it__
--- @m6
# The letter and __@m6a the results__ don't agree
table Who says it | Late alarms
- @m6b Management | __@m6c=yellow 1__
- @m6d You | ((@m6e 2))
text @m7 Ask management to __@m7b* correct it__
--- @z0
# What if they __@z0b=yellow won't correct it__?
cards h=250
- @z1 ![pen-change] __@z1b Point it out__ ;; In your own report
- @z2 ![cabinet-guard] __@z2b Hold the report__ ;; Until it's corrected
- @z3 ![leaving] __@z3b Step away__ ;; And leave the job
text @z4 Talk to a lawyer first. And your opinion __@z4b* stays the same__
```

Illini would like to answer. That's fair. But it doesn't go in your column. It goes in [ti1] a section of its own, usually the fifth, called other information. [m1] "We now have [m1b] two analysts on every night shift." Good for them. [m3] And your report says that [m3b] your opinion doesn't cover that section. So can you skip it? [m4] No, [m4b] you still read it, and check it against the rest of the report. [m2] "The [m5] one alarm that was opened late did no harm." [m6] Wait. [m6b] [m6c] One? [m6d] You found [m6a] [m6e] two. [m7] So you ask management to [m7b] correct it, before the report goes out. [pause 1.5] [z0] And what if they [z0b] won't? You can't leave your readers with two different numbers. [z1] So you can [z1b] point out the difference in your own report. [z2] You can [z2b] hold the report until they correct it. [z3] Or you can [z3b] step away from the job. [z4] You'd normally talk to a lawyer before that. And your opinion [z4b] stays the same, because it never covered that section.

## Which sentence goes where? (sort)

```screen
# One question: __@l0 whose words are they__?
table The sentence | Where it goes
- @l1 2 of the 25 alarms were opened late | @l1a __@l1b The results__
- @l2 One analyst was on shift | @l2a __@l2b The results__
- @l3 The criterion was met | @l3a __@l3b* Your opinion__
- @l4 We've hired another analyst | @l4a __@l4b* Other information__
```

So there are three places for a sentence to go. [l0] Ask whose words they are, and if they're a fact. [l1] "Two of the 25 alarms were opened late." You tested that, and it's a fact. [l1a] So it goes [l1b] in the results. [l2] "One analyst was on shift." You saw it on the schedule, so it's a fact, too. [l2a] That's also [l2b] the results. [l3] "The criterion was met." That's what you think, after you've looked at everything. [l3a] It goes in [l3b] your opinion. [l4] And "We've hired another analyst." That's management talking. [l4a] So that goes in [l4b] other information.

## A second row, for people who left (yours)

```screen
# The same company, __@ti1 another control__
[left 40]
image left-but-still-has-keys 1:1 w=480
[right]
table People who left | Illini Security
- @y1 The promise | Login off // __@y1b within 24 hours__
- @y2 Tested | __@y2b 25 people__
- @y3 Late | __@y3b=yellow 2 of them__
- @y4 How late | __@y4b=yellow 25 hours__, __@y4c=yellow 48 hours__
--- @z0
# So __@z0b what do you write__?
doc Results
- @z1 __@z1b* Exception noted.__ For __@z2 2 of the 25 terminations sampled__, access was removed __@z3 between 25 and 48 hours after termination__.
--- @z4
# One hour late __@z4b=yellow is still late__
stack max=30 The promise
- @h1 green 24 __@h1b 24 hours__
stack max=30 What happened
- @h2 gray 25 __@h2b=yellow 25 hours__
text @z5 So it __@z6* goes in__, and the reader can see that __@z5b it was close__
```

Let's do one more. It's [ti1] the same company, with a different control. [y1] When somebody leaves, their login's off [y1b] within 24 hours. [y2] You tested [y2b] 25 people who left. [y3] [y3b] Two were late. [y4] One took [y4b] 25 hours, and the other took [y4c] 48. [z0] So [z0b] what do you write? [pause 1.5] [z1] [z1b] "Exception noted. [z2] For 2 of the 25 terminations sampled, [z3] access was removed between 25 and 48 hours after termination." [z4] Did you want to leave out the one that [z4b] missed by an hour? A lot of people do. [h1] But the promise was [h1b] 24, [h2] and [h2b] 25 isn't 24. [z5] [z6] The reader can see that [z5b] it was close.

## The whole row (recap)

```screen
# The same two nights, and now __@e7 you can see them__
table Criterion | Control | Test performed | Results
- @e1 __@e1b CC7.2__ | @e2 An analyst opens each // high-priority alarm // __@e2b within 15 minutes__, // day or night | @e3 __@e3b Inquired__ of the night // manager, and __@e3c inspected__ // the log for 25 of the // year's 1,460 alarms | @e4 Exception noted. For __@e4b 2 of // the 25 alarms__ sampled, an // analyst opened the alarm // __@e4c 4 hours and 6 hours__ after // it sounded. On both nights, // __@e4d one analyst__ was on shift // instead of two.
--- @e5
# Three places for __@e6a three kinds of sentence__
recap
- @e5a :clipboard-list: Facts | @e5a __@e5c* The results__
- @e6 :scale: Conclusions | @e6 __@e6c* The opinion__
- @e8 :message-circle: Explanations | @e8 __@e8c* Other information__
```

So here's the whole row again. [e1] It has [e1b] the criterion, by number. [e2] It has the control, [e2b] word for word. [e3] It has [e3b] what you did, [e3c] and to how many. [e4] And it has what you found, with [e4b] how many, [e4c] how bad, [e4d] and why. It's the same two nights in April, and now [e7] the dentist can decide. [e5] [e5a] So facts go [e5c] here. [e6] Your conclusions go in [e6c] the opinion, [e8] and management's explanations [e6a] go in [e8c] the section at the back.

## Where to go next (outro)

[links] So the next time you want to write "minor," write the number. [next] In the next video, all of these results come together in the opinion. There are three of them in one report, and we'll work out which one each problem changes.
