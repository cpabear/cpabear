---
number: 12.6
title: Write the result, // not the excuse
subtitle: One bad row in a SOC 2 report, fixed a column at a time
bear: chapters
question: MCQ-ISC-00794
links: Reporting on SOC Engagements: the chapter, a simulation on writing test results, and practice questions
---

## Three words on page 61 (hook)

```screen
# Somebody has to be awake at night
[left 48]
note @g1 You want to hire Illini Security ;; @g1+0.6 To watch your computers at night
note @g2 An alarm at 2 a.m.? ;; @g2+0.6 They'll be awake
[right]
image @g0 report 1:1 w=430
--- @h0
# How bad is "minor"?
[left 50]
doc Illini Security ;; SOC 2 report, page 61
- @h1 Control | Alarms are reviewed
- (hl@h2) Results | @h2 Minor exception noted
[right]
list plain
- @q1 One alarm, or half of them?
- @q2 Five minutes late, or six hours?
- @q3 Who decided that it's minor?
image soc-trust-boundary 1:1 w=280
```

Come around to the other side of the desk for a minute. [g0] You run a dental office, and you're about to hire [g1] Illini Security to watch your computers at night. If an alarm goes off [g2] at two in the morning, they'll be awake. [h0] [h1] You're reading their {SOC 2|sock two} report, and on page 61, there's the line about alarms. [h2] "Minor exception noted." [q1] So did they miss one alarm, or half of them? [q2] Were they five minutes late, or six hours? [q3] And who decided that it's minor? You can't tell. Would you sign? [title] In this video, you'll go back to your own side of the desk, and write that line the way it should've been written.

## Two nights in April (nights)

```screen
# What happened: two alarms, and nobody looked
svg h=366
<path class="gr" d="M290 20V300" fill="none" /><text x="290" y="346" class="ax" text-anchor="middle">10 pm</text><path class="gr" d="M590 20V300" fill="none" /><text x="590" y="346" class="ax" text-anchor="middle">Midnight</text><path class="gr" d="M890 20V300" fill="none" /><text x="890" y="346" class="ax" text-anchor="middle">2 am</text><path class="gr" d="M1190 20V300" fill="none" /><text x="1190" y="346" class="ax" text-anchor="middle">4 am</text><path class="gr" d="M1490 20V300" fill="none" /><text x="1490" y="346" class="ax" text-anchor="middle">6 am</text><text x="0" y="102">April 12</text><g data-at="n1" data-fx="fade"><rect x="526" y="56" width="68" height="68" fill="#ffffff" /></g><g data-at="n1" data-fx="fade"><icon name="bell-ring" x="560.0000000000001" y="60" size="60" /></g><rect x="1126" y="56" width="68" height="68" fill="#ffffff" /><g data-at="o1" data-fx="fade"><icon name="eye" x="1160.0" y="60" size="60" /></g><road y="90" from="604" to="1116" class="green" data-at="o1-0.6" /><text data-at="o1" data-fx="fade" data-hide="1" x="860.0" y="58" text-anchor="middle" font-weight="500">4 hours</text><text x="0" y="242">April 13</text><g data-at="n2" data-fx="fade"><rect x="331" y="196" width="68" height="68" fill="#ffffff" /></g><g data-at="n2" data-fx="fade"><icon name="bell-ring" x="365.0" y="200" size="60" /></g><rect x="1231" y="196" width="68" height="68" fill="#ffffff" /><g data-at="o2" data-fx="fade"><icon name="eye" x="1265.0" y="200" size="60" /></g><road y="230" from="409" to="1221" class="green" data-at="o2-0.6" /><text data-at="o2" data-fx="fade" data-hide="1" x="815.0" y="198" text-anchor="middle" font-weight="500">6 hours</text>
note @pr The promise: 15 minutes, day or night ;; @on On both nights, one analyst was working instead of two
```

Here's what you found when you tested it. [pr] Illini promises that somebody opens every serious alarm within 15 minutes, day or night. You looked at 25 alarms, and 23 of them were fine. [n1] Then there's April 12. An alarm goes off just before midnight, [o1] and it's opened at almost four in the morning. That's four hours. [n2] And the next night, there's one at 10:30, [o2] and it's opened six hours later. There are supposed to be two analysts on the night shift, and the schedule shows that [on] on both of those nights, there was only one. So those are the facts. Now look at what somebody did with them.

## The row in the draft (draft)

```screen
# Here's the row, and every column has a problem
svg h=420
<rect x="0" y="8" width="1680" height="398" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="44" y="66" font-weight="500" style="font-size:34px;font-family:'Source Serif 4',serif">Criterion</text><text data-at="b1" data-fx="fade" x="44" y="140" style="font-size:34px;font-family:'Source Serif 4',serif">Security</text><text x="268" y="66" font-weight="500" style="font-size:34px;font-family:'Source Serif 4',serif">Control</text><text data-at="b2" data-fx="fade" x="268" y="140" style="font-size:34px;font-family:'Source Serif 4',serif">Alarms are reviewed<tspan x="268" dy="44">promptly</tspan></text><text x="704" y="66" font-weight="500" style="font-size:34px;font-family:'Source Serif 4',serif">Test performed</text><text data-at="b3" data-fx="fade" x="704" y="140" style="font-size:34px;font-family:'Source Serif 4',serif">Discussed with the night<tspan x="704" dy="44">manager</tspan></text><text x="1188" y="66" font-weight="500" style="font-size:34px;font-family:'Source Serif 4',serif">Results</text><text data-at="b4" data-fx="fade" x="1188" y="140" style="font-size:34px;font-family:'Source Serif 4',serif">Minor exception noted. It<tspan x="1188" dy="44">was isolated and not</tspan><tspan x="1188" dy="44">significant. Management</tspan><tspan x="1188" dy="44">has since corrected the</tspan><tspan x="1188" dy="44">issue.</tspan></text><path class="gr" d="M44 90H1636" fill="none" />
note @b5 This is Section IV of the report ;; Criteria, controls, tests, and results
```

This is the draft. In a Type 2 report, the fourth section is a long table, [b5] and each control gets a row like this one. [b1] First, the criterion. [b2] Then the control, [b3] what you did to test it, [b4] and what you found. Read it again as the dentist. It sounds calm, and it doesn't tell you anything. Every column has a problem, so we'll take them from left to right.

## The first two columns (control)

```screen
# "Promptly" can't be tested
svg h=420
<rect x="0" y="8" width="1680" height="398" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="44" y="66" font-weight="500" style="font-size:34px;font-family:'Source Serif 4',serif">Criterion</text><text x="44" y="140" style="font-size:34px;font-family:'Source Serif 4',serif">Security</text><text x="268" y="66" font-weight="500" style="font-size:34px;font-family:'Source Serif 4',serif">Control</text><text x="268" y="140" style="font-size:34px;font-family:'Source Serif 4',serif">Alarms are reviewed<tspan x="268" dy="44">promptly</tspan></text><text x="704" y="66" font-weight="500" style="font-size:34px;font-family:'Source Serif 4',serif">Test performed</text><text x="704" y="140" style="font-size:34px;font-family:'Source Serif 4',serif">Discussed with the night<tspan x="704" dy="44">manager</tspan></text><text x="1188" y="66" font-weight="500" style="font-size:34px;font-family:'Source Serif 4',serif">Results</text><text x="1188" y="140" style="font-size:34px;font-family:'Source Serif 4',serif">Minor exception noted. It<tspan x="1188" dy="44">was isolated and not</tspan><tspan x="1188" dy="44">significant. Management</tspan><tspan x="1188" dy="44">has since corrected the</tspan><tspan x="1188" dy="44">issue.</tspan></text><path class="gr" d="M44 90H1636" fill="none" />
note @c2 Say which criterion, by its number
note @c3 Copy the control from the description ;; @c4 Then the reader has something to compare with
--- @c1
# "Promptly" can't be tested
svg h=420
<rect x="0" y="8" width="1680" height="398" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="44" y="66" font-weight="500" style="font-size:34px;font-family:'Source Serif 4',serif">Criterion</text><rect data-at="c1+0.30" data-fx="sweep" data-hide="1" x="39.0" y="128.1" width="99.5" height="14.0" fill="var(--marker)" /><text x="44" y="140" style="font-size:34px;font-family:'Source Serif 4',serif">CC7.2</text><text x="268" y="66" font-weight="500" style="font-size:34px;font-family:'Source Serif 4',serif">Control</text><rect data-at="c3" data-fx="sweep" data-hide="1" x="263.0" y="128.1" width="361.0" height="14.0" fill="var(--marker)" /><rect data-at="c3+0.15" data-fx="sweep" data-hide="1" x="263.0" y="172.1" width="317.4" height="14.0" fill="var(--marker)" /><rect data-at="c3+0.30" data-fx="sweep" data-hide="1" x="263.0" y="216.1" width="369.7" height="14.0" fill="var(--marker)" /><rect data-at="c3+0.45" data-fx="sweep" data-hide="1" x="263.0" y="260.1" width="135.8" height="14.0" fill="var(--marker)" /><text x="268" y="140" style="font-size:34px;font-family:'Source Serif 4',serif">An analyst opens each<tspan x="268" dy="44">high-priority alarm</tspan><tspan x="268" dy="44">within 15 minutes, day</tspan><tspan x="268" dy="44">or night</tspan></text><text x="704" y="66" font-weight="500" style="font-size:34px;font-family:'Source Serif 4',serif">Test performed</text><text x="704" y="140" style="font-size:34px;font-family:'Source Serif 4',serif">Discussed with the night<tspan x="704" dy="44">manager</tspan></text><text x="1188" y="66" font-weight="500" style="font-size:34px;font-family:'Source Serif 4',serif">Results</text><text x="1188" y="140" style="font-size:34px;font-family:'Source Serif 4',serif">Minor exception noted. It<tspan x="1188" dy="44">was isolated and not</tspan><tspan x="1188" dy="44">significant. Management</tspan><tspan x="1188" dy="44">has since corrected the</tspan><tspan x="1188" dy="44">issue.</tspan></text><path class="gr" d="M44 90H1636" fill="none" />
note @c2 Say which criterion, by its number
note @c3 Copy the control from the description ;; @c4 Then the reader has something to compare with
```

The criterion says "Security." That's a whole category, with dozens of criteria in it. Which one? [c1] This one's {CC7.2|C C seven point two}, about watching the system for signs of trouble. [c2] So write the number. And then, "Alarms are reviewed promptly." How long is promptly? [c3] You don't have to come up with your own words here. You use the control the way that the description states it. Within 15 minutes, day or night. [c4] Now, when the reader gets to "four hours," they know that it should've been 15 minutes.

## What did you do? (test)

```screen
# There are four ways to test a control
svg h=210
<g data-at="t1" data-fx="fade"><icon name="message-circle" x="190" y="0" size="92" /><text x="190" y="146" text-anchor="middle" font-weight="500">Ask</text><text x="190" y="192" text-anchor="middle">Inquiry</text></g><g data-at="t2" data-fx="fade"><icon name="eye" x="623" y="0" size="92" /><text x="623" y="146" text-anchor="middle" font-weight="500">Watch</text><text x="623" y="192" text-anchor="middle">Observation</text></g><g data-at="t3" data-fx="fade"><icon name="scroll-text" x="1056" y="0" size="92" /><text x="1056" y="146" text-anchor="middle" font-weight="500">Read</text><text x="1056" y="192" text-anchor="middle">Inspection</text></g><g data-at="t4" data-fx="fade"><icon name="repeat-2" x="1489" y="0" size="92" /><text x="1489" y="146" text-anchor="middle" font-weight="500">Do it yourself</text><text x="1489" y="192" text-anchor="middle">Reperformance</text></g>
note @i1 Asking alone is never enough ;; @i2 Add at least one of the others
--- @d1
# Say what you did, and to how many
svg h=420
<rect x="0" y="8" width="1680" height="398" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="44" y="66" font-weight="500" style="font-size:34px;font-family:'Source Serif 4',serif">Criterion</text><text x="44" y="140" style="font-size:34px;font-family:'Source Serif 4',serif">CC7.2</text><text x="268" y="66" font-weight="500" style="font-size:34px;font-family:'Source Serif 4',serif">Control</text><text x="268" y="140" style="font-size:34px;font-family:'Source Serif 4',serif">An analyst opens each<tspan x="268" dy="44">high-priority alarm</tspan><tspan x="268" dy="44">within 15 minutes, day</tspan><tspan x="268" dy="44">or night</tspan></text><text x="704" y="66" font-weight="500" style="font-size:34px;font-family:'Source Serif 4',serif">Test performed</text><rect data-at="d1+0.40" data-fx="sweep" data-hide="1" x="699.0" y="128.1" width="338.3" height="14.0" fill="var(--marker)" /><rect data-at="d1+0.55" data-fx="sweep" data-hide="1" x="699.0" y="172.1" width="445.1" height="14.0" fill="var(--marker)" /><rect data-at="d1+0.70" data-fx="sweep" data-hide="1" x="699.0" y="216.1" width="440.0" height="14.0" fill="var(--marker)" /><rect data-at="d1+0.85" data-fx="sweep" data-hide="1" x="699.0" y="260.1" width="119.3" height="14.0" fill="var(--marker)" /><text x="704" y="140" style="font-size:34px;font-family:'Source Serif 4',serif">Inquired of the night<tspan x="704" dy="44">manager, and inspected the</tspan><tspan x="704" dy="44">log for 25 of the year's 1,460</tspan><tspan x="704" dy="44">alarms</tspan></text><text x="1188" y="66" font-weight="500" style="font-size:34px;font-family:'Source Serif 4',serif">Results</text><text x="1188" y="140" style="font-size:34px;font-family:'Source Serif 4',serif">Minor exception noted. It<tspan x="1188" dy="44">was isolated and not</tspan><tspan x="1188" dy="44">significant. Management</tspan><tspan x="1188" dy="44">has since corrected the</tspan><tspan x="1188" dy="44">issue.</tspan></text><path class="gr" d="M44 90H1636" fill="none" />
note @d2 What kind of test? ;; You asked, and you looked at records
note @d3 How many? ;; 25 alarms, out of 1,460
```

Next column. "Discussed with the night manager." So you had a talk. There are four ways to test a control. [t1] You can ask somebody how it works. That's inquiry. [t2] You can watch them do it. That's observation. [t3] You can look at the records. That's inspection. [t4] And you can do it again yourself, and see if you get the same answer. That's reperformance. [i1] Asking is where you start, but asking alone is never enough, [i2] so you need one of the others with it. And you did more than talk. You went through the log. [d1] So say so. [d2] You inquired, and you inspected. [d3] And say how many. It was 25 alarms, out of the year's 1,460. A reader can do something with that.

## Three sentences to cross out (excuse)

```screen
# None of these belongs in the results
[left 60]
doc Results, as drafted
- @s1 ~~@w1 Minor exception noted.~~
- @s2 ~~@w2 It was isolated and not significant.~~
- @s3 ~~@w3 Management has since~~ // ~~@w3+0.4 corrected the issue.~~
[right]
note @w1+0.3 How minor? ;; @w1+0.9 1 out of 25, or 12?
note @w2+0.3 That's a conclusion ;; @fw The reader wants the facts
note @w3+0.3 Who says so? ;; @w3+0.9 Management, and not you
image signs-report 1:1 w=280
```

And now the last column. There are three sentences in it, and all three have to go. [s1] "Minor exception noted." [w1] You know what's wrong with that one, because you were the dentist. There's no number in it. [s2] "It was isolated, and not significant." [w2] That's a conclusion. You do have to think about that, but it goes into your opinion. [fw] Here, you give the facts, and the reader decides what they mean to them. For a dentist, six hours at night might be everything. [s3] "Management has since corrected the issue." [w3] Did you test that? No. It's what management told you. And even if it's true, it doesn't change what happened in April.

## Now write it (result)

```screen
# How many, how late, and why
doc Results
- @r1 Exception noted. For ==@r3 2== of the ==@r2 25 alarms sampled==, an analyst opened the alarm ==@r4 4 hours and 6 hours== after it sounded. On both nights, ==@r5 one analyst was on shift instead of two==.
note @r6 No "only", no "minor", and no "unfortunately" ;; @r7 Whether the criterion was met is for the opinion
text @nx And if you found nothing: "No exceptions noted."
```

So what do you write? [r1] "Exception noted." Then the facts. [r2] How many did you test? 25. [r3] How many failed? Two. [r4] What went wrong? They were opened four hours and six hours after the alarm. [r5] And if you know why, say why. It helps the reader to see if it could happen again. [r6] That's it. There's no "only," no "minor," and nothing that's sorry about it. [r7] And notice that it doesn't say whether the control was good enough. This goes in even if the criterion was met. [nx] If you'd found nothing at all, it'd be three words: "No exceptions noted."

## Management has something to say (letter)

```screen
# Their answer goes in a section of its own
[left 56]
doc Section V: Other information ;; Management's response
- @m1 We now have two analysts on every night shift.
- @m2 The ==@m5 one== alarm that was opened late did no harm.
[right]
note @m3 Your opinion doesn't cover this ;; @m4 But you do read it
note @m6 Your results say 2 ;; @m7 So ask them to correct it
image torn-report 1:1 w=280
```

Illini would like to answer. That's fair. But it doesn't go in your column. It goes in a section of its own, usually the fifth, called other information. [m1] "We now have two analysts on every night shift." Good for them. [m3] And your report says that your opinion doesn't cover that section. So can you skip it? [m4] No, you still read it, and check it against the rest of the report. [m2] "The one alarm that was opened late did no harm." Wait. [m5] One? [m6] You found two. [m7] So you ask management to correct it, before the report goes out.

## Now you write one (yours)

```screen
# Your turn: write the result in one sentence
[left 58]
doc People who left Illini Security
- @y1 The promise | Off within 24 hours
- @y2 People you tested | 25
- @y3 Late | 2 of them
- @y4 How late | 25 hours, and 48 hours
[right]
countdown Write one sentence
image scale 1:1 w=280
--- @z0
# Exception noted
doc Results
- @z1 Exception noted. For ==@z2 2 of the 25 terminations sampled==, access was removed ==@z3 between 25 and 48 hours after termination==.
note @z4 The first one missed by an hour ;; @z5 It still goes in
```

Now you do one. It's the same company, with a different control. [y1] When somebody leaves, their login's off within 24 hours. [y2] You tested 25 people who left. [y3] Two were late. [y4] One took 25 hours, and the other took 48. What do you write? [stop] Stop the video, and write one sentence. [pause 8] [z0] [z1] "Exception noted. [z2] For 2 of the 25 terminations sampled, [z3] access was removed between 25 and 48 hours after termination." [z4] Did you want to leave out the one that missed by an hour? A lot of people do. [z5] But the promise was 24, and 25 isn't 24. The reader can see that it was close.

## The whole row (recap)

```screen
# The same two nights, and now you can see them
svg h=466
<rect x="0" y="8" width="1680" height="444" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="44" y="66" font-weight="500" style="font-size:34px;font-family:'Source Serif 4',serif">Criterion</text><text data-at="e1" data-fx="fade" x="44" y="140" style="font-size:34px;font-family:'Source Serif 4',serif">CC7.2</text><text x="268" y="66" font-weight="500" style="font-size:34px;font-family:'Source Serif 4',serif">Control</text><text data-at="e2" data-fx="fade" x="268" y="140" style="font-size:34px;font-family:'Source Serif 4',serif">An analyst opens each<tspan x="268" dy="44">high-priority alarm</tspan><tspan x="268" dy="44">within 15 minutes, day</tspan><tspan x="268" dy="44">or night</tspan></text><text x="704" y="66" font-weight="500" style="font-size:34px;font-family:'Source Serif 4',serif">Test performed</text><text data-at="e3" data-fx="fade" x="704" y="140" style="font-size:34px;font-family:'Source Serif 4',serif">Inquired of the night<tspan x="704" dy="44">manager, and inspected the</tspan><tspan x="704" dy="44">log for 25 of the year's 1,460</tspan><tspan x="704" dy="44">alarms</tspan></text><text x="1188" y="66" font-weight="500" style="font-size:34px;font-family:'Source Serif 4',serif">Results</text><text data-at="e4" data-fx="fade" x="1188" y="140" style="font-size:34px;font-family:'Source Serif 4',serif">Exception noted. For 2 of the<tspan x="1188" dy="44">25 alarms sampled, an</tspan><tspan x="1188" dy="44">analyst opened the alarm 4</tspan><tspan x="1188" dy="44">hours and 6 hours after it</tspan><tspan x="1188" dy="44">sounded. On both nights,</tspan><tspan x="1188" dy="44">one analyst was on shift</tspan><tspan x="1188" dy="44">instead of two.</tspan></text><path class="gr" d="M44 90H1636" fill="none" />
note @e5 Facts here ;; @e6 Conclusions in the opinion, and explanations in Section V
```

So here's the whole row again. [e1] It has the criterion, by number. [e2] It has the control, word for word. [e3] It has what you did, and to how many. [e4] And it has what you found, with how many, how bad, and why. It's the same two nights in April, and now the dentist can decide. [e5] So facts go here. [e6] Your conclusions go in the opinion, and management's explanations go in the section at the back.

## One from the book (question)

Here's one from the chapters. This time nothing went wrong, and the result says, "No exceptions noted." But which test gives you the right to say that? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which one looked at whether it happened?
[left 38]
note @a1 A review, every week, all year ;; @a2 You need proof that it was done
note @a3 Asking alone is never enough ;; @a4 Asking and looking can be
image two-key-encryption 1:1 w=260
[right]
answers
- @x1 Inquired of the security manager about how the weekly review is performed ;; Only a talk
- @x2 Inspected the security policy that requires a weekly review and sign-off ;; Only the plan
- @ok Inquired of the manager and inspected sign-offs for 10 of the 52 weeks
- @x4 Obtained management's written representation that every review was done ;; Not a test
```

[a1] Somebody's supposed to review a report and sign it, every week of the year. [a2] So you need something that shows it was done. [x1] Asking the manager how it's done? [a3] That's only inquiry. [x2] Reading the policy? A policy tells you what's supposed to happen. It's the plan, and not the proof. [x4] A signed letter from management? That's their word again, and it isn't a test at all. [a4] [ok] And here, you asked, and then you looked at the signatures for 10 of the 52 weeks. It says what you did, and to how many. That's the one.

## Where to go next (outro)

So the next time you want to write "minor," write the number. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you write this section yourself. [next] In the next video, all of these results come together in the opinion. There are three of them in one report, and we'll work out which one each problem changes. [date] See you there.
