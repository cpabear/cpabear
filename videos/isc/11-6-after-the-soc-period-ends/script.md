---
number: 11.6
title: After the period ends
subtitle: What you do about news that comes late
bear: lantern
question: MCQ-ISC-01143
links: Planning and Performing SOC Engagements: the chapter, its practice questions, and a simulation
---

## Six weeks later, the phone rings (hook)

```screen
# Your report has been out for six weeks
[left 50]
doc Your report on Kodiak ;; SOC 2 Type 2
- @r1 Period | January 1 to June 30
- @r2 Date of the report | September 4
- @r3 (hl@fk) Weekly reviews | No exceptions
[right]
image @img phonecall 1:1 w=430
```

You've finished a {SOC 2|sock two} report on Kodiak, which handles insurance claims. [r1] It covers January to June, [r2] it's dated September 4, [r3] and in your tests, there was a signature on every weekly review of who has access. It's now October 20, [img] and your phone rings. It's a person who used to work there. "Those weekly reviews," they say. "Nobody did them. [fk] We made up the signatures the night before you came." So what do you do? The job's finished. Is it still your problem? [title] In this video, we'll put four pieces of news on one line, and see that what you have to do depends on where each one lands.

## Two dates, three stretches (line)

```screen
# Two dates cut the time in three
svg h=350
<g data-at="pe"><rect x="0" y="210" width="836" height="60" fill="var(--ahead)" /><text x="26" y="253">January to June</text></g>
<g data-at="rd"><rect x="842" y="210" width="292" height="60" fill="var(--marker)" /></g>
<g data-at="af"><rect x="1140" y="210" width="540" height="60" fill="var(--building)" /></g>
<g data-at="pe"><text x="839" y="322" text-anchor="middle">June 30</text></g>
<g data-at="rd"><text x="1137" y="322" text-anchor="middle">September 4</text></g>
<g data-at="t1"><text x="418" y="150" text-anchor="middle" font-weight="500">You test</text></g>
<g data-at="t2"><text x="988" y="150" text-anchor="middle" font-weight="500">You look</text></g>
<g data-at="t3"><text x="1410" y="150" text-anchor="middle" font-weight="500">You listen</text></g>
[left 50]
note @se Subsequent events ;; Between the two dates
[right]
note @sd Subsequently discovered facts ;; You learn of them after your report
```

There are two dates that matter. [pe] The period ends on June 30. [rd] And you date your report September 4, because by then you've got all your evidence, with the final description, and the signed assertion. [af] After that, it's out in the world. So there are three stretches, and you do something different in each one. [t1] In the first, you test controls. [t2] In the second, you may still be finishing those tests. But you're also looking for news. [se] What happens in there, or comes out in there, is called a subsequent event. [t3] In the third, you've stopped looking, too. But if somebody calls, you can't hang up. [sd] What you hear then, about something that was already true when you signed, is called a subsequently discovered fact.

## What you read in the summer (look)

```screen
# From July to September, you read and you ask
[left 50]
doc Internal audit report ;; July 15
- @i1 (hl@i1b) Somebody else used an administrator's account in March
note @ot You also read ;; Regulators' reports
[right]
doc Minutes ;; August 12
- @i2 (hl@i2b) The claims system moved to a new data center on August 10
note @as And you ask management ;; Has anything happened since June 30?
note @nt You don't test July and August
```

So how do you look? You read. [i1] Here's a report from Kodiak's own internal auditors, from July. [i1b] They found that somebody else had used an administrator's account, back in March. [i2] And here are the minutes of a meeting in August. [i2b] The claims system has moved to a new data center. [ot] You read what the regulators wrote, too. [as] And you ask management straight out: has anything happened since June that could change what you're telling us? You keep this up until the day that you date your report. [nt] What you don't do is test how the controls worked in July and August. That isn't your period.

## When was it already true? (two)

```screen
# When was it already true?
svg h=350
<rect x="0" y="210" width="836" height="60" fill="var(--ahead)" /><text x="26" y="253">January to June</text>
<rect x="842" y="210" width="292" height="60" fill="var(--marker)" />
<rect x="1140" y="210" width="540" height="60" fill="var(--building)" />
<text x="839" y="322" text-anchor="middle">June 30</text>
<text x="1137" y="322" text-anchor="middle">September 4</text>
<g data-at="p1!"><path d="M910 210V16" stroke="var(--text)" stroke-width="4" /><circle cx="910" cy="240" r="13" fill="var(--text)" /><text x="892" y="44" text-anchor="end" font-weight="500">July 15</text><text x="892" y="90" text-anchor="end">Break-in found</text></g><g data-at="a1!"><path data-at="a1!" data-fx="draw" d="M910 206Q630 60 350 206" pathLength="1000" stroke-dasharray="1000" fill="none" stroke="var(--green)" stroke-width="6" /><circle cx="350" cy="240" r="13" fill="var(--green)" /></g>
<g data-at="p2!"><path d="M1026 210V16" stroke="var(--text)" stroke-width="4" /><circle cx="1026" cy="240" r="13" fill="var(--text)" /><text x="1044" y="44" text-anchor="start" font-weight="500">August 10</text><text x="1044" y="90" text-anchor="start">Servers moved</text></g>
[left 50]
note @n1 In March, inside the period ;; It can change the description, and your opinion
[right]
note @n2 Not until August ;; @n2b Your opinion stays, but readers may need to be told
```

Now put those two on the line. For each one, ask: when was it already true? [p1] You heard about the account in July. [a1] But the break-in was in March, and March is in your period. [n1] So this is evidence about the thing you're reporting on. Kodiak may have to put the incident in its description, and you have to think again about your opinion on who gets in. [p2] The move is different. [n2] On June 30, those servers were still in the old building, and that's the system that you tested. So your opinion about January to June doesn't change. [n2b] But would a reader be misled if nobody told them? If so, it has to be disclosed. Kodiak should do that, in its description. And if it won't, you do it, in your report.

## The letter at the end (letter)

```screen
# One line is crossed out
[left 58]
doc Letter from Kodiak's management ;; September 4
- @l1 We stand by our assertion
- @l2 We're responsible for the description
- @l3 We gave you all the information
- @l4 ~~@x1 We told you about every incident~~
- @l5 We told you about events since June
[right]
note @x2 If the line stays out ;; Usually, no clean opinion
note @x3 What is left ;; Qualify it, disclaim, or withdraw
image firewall-shield-wall 1:1 w=280
```

On the last day, management signs a letter. These are the written representations, and you need them every time. They're dated the same day as your report. [l1] Management stands by its assertion. [l2] The description is its own responsibility. [l3] It gave you everything that you asked for. [l4] It told you about every incident, [l5] and about whatever happened after June 30. So the letter comes back, [x1] and somebody's crossed out a line. Kodiak won't say that it told you about every incident. How would that make you feel about everything else it's told you? [x2] That's a limit on your scope. So you talk to management, and you ask yourself if you can still trust the rest. If the line stays out, you usually can't give a clean opinion. [x3] It might be qualified, it might be a disclaimer, or you might walk away. In the end, Kodiak puts the line back, and you sign.

## Back to the phone call (call)

```screen
# After your report, ask the same question
svg h=436
<rect x="0" y="210" width="836" height="60" fill="var(--ahead)" /><text x="26" y="253">January to June</text>
<rect x="842" y="210" width="292" height="60" fill="var(--marker)" />
<rect x="1140" y="210" width="540" height="60" fill="var(--building)" />
<text x="839" y="322" text-anchor="middle">June 30</text>
<text x="1137" y="322" text-anchor="middle">September 4</text>
<g data-at="p3!"><path d="M1353 210V16" stroke="var(--text)" stroke-width="4" /><circle cx="1353" cy="240" r="13" fill="var(--text)" /><text x="1371" y="44" text-anchor="start" font-weight="500">October 20</text><text x="1371" y="90" text-anchor="start">The phone call</text></g>
<g data-at="a3!"><path data-at="a3!" data-fx="draw" d="M1353 274Q990 520 560 274" pathLength="1000" stroke-dasharray="1000" fill="none" stroke="var(--green)" stroke-width="6" /><circle cx="560" cy="240" r="13" fill="var(--green)" /></g>
<g data-at="p4!"><path d="M1456 270V430" stroke="var(--text)" stroke-width="4" /><circle cx="1456" cy="240" r="13" fill="var(--text)" /><text x="1474" y="384" text-anchor="start" font-weight="500">November 12</text><text x="1474" y="430" text-anchor="start">An outage</text></g>
[left 50]
note @c1 Already true on September 4 ;; It may change your report
[right]
note @c2 Not true until November ;; @c2b Not a subsequently discovered fact
```

And that brings us back to October. [p3] You didn't go looking for this call, and you didn't have to. Nobody expects you to keep searching once the report's out. But now you know. So when was it already true? [a3] The reviews were missing in the spring, long before you signed. [c1] If you'd known that on September 4, you might have written a different report. Now here's one more. [p4] In November, Kodiak's system goes down for two days. That's bad news for its clients. [c2] But on September 4, it hadn't happened. You couldn't have known it, and nobody could. [c2b] So it isn't a subsequently discovered fact. That name is only for something that was already true when you signed.

## What you do first (first)

```screen
# After the call, one step at a time
[left 56]
list numbers
- @f1 Talk to Kodiak's management
- @f2 Find out if it's true, and if it would have changed your report
- @f3 If so, work with Kodiak to tell the readers
- @f4 If Kodiak won't, act on your own ;; Usually with a lawyer
[right]
note @nn Not first ;; A letter to every client
note @nn2 Not ever ;; "The report's out, so it's too late"
image soc-trust-boundary 1:1 w=280
```

So what do you do about the call? You might want to write to every client tonight. [nn] Not yet. Right now, all you have is one person's word. [f1] First, you talk to Kodiak's management. [f2] You find out if it's true, and if it would have changed your report. [f3] If it would have, somebody has to tell the people who are relying on it, and you work on that with Kodiak. You may have to revise the report, too. [f4] And if Kodiak won't help, you act on your own, usually with a lawyer, so that nobody goes on trusting it. [nn2] What you can't do is say that the report's out, so it's too late.

## Three at Panda (try)

```screen
# Panda: Year 1, with a report on February 20
[left 58]
list numbers
- @v1 January 9: you learn that the backups stopped in October
- @v2 January 28: Panda buys a rival, and moves its clients in
- @v3 April 3: a client says that Year 1's access list was fake
[right]
countdown What does each one do to your report?
image zero-trust-keycard 1:1 w=280
--- @ans
# Find when it was already true
[left 68]
table You learn of it | <Already true in | <So
- @a1 January 9 | October, Year 1 | ==@a1+0.8 It can change your opinion==
- @a2 January 28 | January, Year 2 | Disclose it, if readers would be misled
- @a3 April 3 | Year 1 | Ask Panda, and find out if it's true
[right]
image three-gates 1:1 w=340
```

Try it with Panda. Its period is all of Year 1, and you'll date your report February 20. [v1] On January 9, you learn that the backups stopped running in October. [v2] On January 28, Panda buys a rival, and moves all of that company's clients onto its system. [v3] And on April 3, a client tells you that the access list you looked at was a fake. What does each one do to your report? [stop] Stop the video here, and work it out. [pause 8] [ans] [a1] The backups stopped in October, and that's inside the period. So it can change the description, and your opinion. [a2] Panda bought the rival in January, after the period. Your opinion stays the same, but readers may need to know. [a3] And the list was fake all along, but you heard about it after your report. So you go to Panda, and you find out if it's true.

## One from the book (question)

Here's Bear, with its year ended December 31, and a report dated March 6. You're picking a procedure this time. Ask which stretch each one looks at. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which stretch does it look at?
[left 30]
note @w1 The right stretch ;; January 1 to March 6, Year 2
note @w2 The right job ;; Look for news
image four-envelopes 1:1 w=260
[right]
answers
- @x1 Read internal audit reports issued through December 31, Year 1 ;; It stops too soon
- @x2 Test how the controls operated in January and February, Year 2 ;; That's testing, for another period
- @x3 Plan to search for new facts for a year after March 6, Year 2 ;; You don't have to look any more
- @ok Read regulatory reports and minutes through March 6, Year 2
```

[w1] The stretch we want starts after December 31, and it ends on March 6. [w2] And the job there is to look for news. [x1] Reading internal audit's reports is a good idea, but these stop on December 31, just when you should start. [x2] Testing January and February has the right months, and the wrong job. The opinion's about Year 1. [x3] Searching for a year after March 6 is more than anybody asks of you. You listen, but you don't look. [ok] So it's reading the regulators' reports and the minutes, all the way to the date of the report.

## Where to go next (outro)

So when news comes late, don't start with when you heard it. Ask when it was already true. [links] The full chapter is free on cpabear.com, with practice questions and a simulation. [next] In the next video, we'll draw a line round Bear's payroll system, and decide what goes inside. [date] See you there.
