---
number: 8.1
title: Testing a control: // how, when, and how often
subtitle: A signature is a start, but it is not proof
bear: checklist
question: MCQ-AUD-00495
links: Tests of Controls: the chapter, practice questions, and simulations
---

## Twenty-five signatures (hook)

```screen
# Can you rely on Robin all year?
[left 50]
image robin 4:3 ;; An auditor with a notepad across the desk from an accounts payable supervisor, who has one hand on a tall stack of invoices
[right]
table tight In September |
- @word Robin says | Every one
- @insp Payments you looked at | 25
- @sign Signed by Robin | 25
```

At Koala Inc., no supplier gets paid until Robin signs. Robin supervises accounts payable, and checks every invoice against what Koala ordered, and what came in. You're the auditor. It's September, and you ask if that really happens. [word] "Every one," says Robin. [insp] So you pull the papers for 25 payments, [sign] and all 25 are signed. Can you rely on this control for the whole year? Not yet. There are two holes in what you have. [title] In this video, you'll learn how to test a control, when to test it, and how often, and you'll find both of those holes.

## Do you have to? (why)

```screen
# If you want to lean on a control, test it
stack max=100 You rely on the control
- @c1 green 38 Test the control
- @c2 gray 34 Test the payments
stack max=100 You do not
- @s1 gray 100 Test the payments ;; Control risk is at the maximum
--- @must
# Three times when you have to test
table You have to test when | At Koala
- @m1 You plan to rely on the control | @m1b Yes
- @m2 Other tests alone are not enough | @m2 No
- @m3 It is an integrated audit of an issuer | @m3 No
```

First, do you even have to test it? You already know that this control is well designed, and that Koala uses it. That's part of every audit. A test of controls asks something more. Did it work, all year long? [c1] If the answer is yes, you can lean on it, [c2] and do less testing of the payments themselves. Less, but never none. [s1] Or you can skip the control, and do all of your work on the payments. Then control risk is at the maximum, as if the control did nothing. Sometimes that's faster, like when there are only a few big payments. [must] So mostly, it's your choice. But there are three times when it isn't. [m1] You plan to rely on the control. [m1b] That's us. [m2] Or your other tests can't give you enough. Think of an online store, where everything happens inside a system, and there's no paper to look at. [m3] Or it's an integrated audit of a public company, so your report covers internal control, too.

## Four ways to test it (how)

```screen
# Four ways to test, from weakest to strongest
svg h=640
<path d="M0 465.5H1680" stroke="var(--text)" stroke-width="3" />
<g data-at="ask" data-fx="fade"><column x="55" y="394" width="230" height="70" class="gray" /></g>
<g data-at="watch" data-fx="fade"><column x="495" y="314" width="230" height="150" class="gray" /></g>
<g data-at="look" data-fx="fade"><column x="935" y="224" width="230" height="240" class="gray" /></g>
<g data-at="redo" data-fx="fade"><column x="1375" y="124" width="230" height="340" class="green" /></g>
<g data-at="ask"><icon name="user" x="170" y="318" size="52" /><text x="170" y="530" text-anchor="middle" font-weight="500">Inquiry</text><text x="170" y="580" text-anchor="middle" class="ax">What Robin says</text></g>
<g data-at="watch"><icon name="binoculars" x="610" y="238" size="52" /><text x="610" y="530" text-anchor="middle" font-weight="500">Observation</text><text x="610" y="580" text-anchor="middle" class="ax">While you watch</text></g>
<g data-at="look"><icon name="signature" x="1050" y="148" size="52" /><text x="1050" y="530" text-anchor="middle" font-weight="500">Inspection</text><text x="1050" y="580" text-anchor="middle" class="ax">What Robin signed</text></g>
<g data-at="redo"><icon name="repeat" x="1490" y="48" size="52" /><text x="1490" y="530" text-anchor="middle" font-weight="500">Reperformance</text><text x="1490" y="580" text-anchor="middle" class="ax">What you get</text></g>
```

There are four ways to test a control, and they aren't equally good. [ask] The weakest is inquiry. You ask. But that's only Robin's word, so it's never enough by itself. [watch] Next is observation. You stand there and watch. But people are careful when an auditor is watching, and it only tells you about that one day. Use it when a control leaves nothing behind, like who opens the mail. [look] Then there's inspection. You look at the papers for the signature. That's strong, because the paper is there for any day that you pick. [redo] And the strongest is reperformance. You do the check yourself, and see if you get what Robin got.

## What a signature misses (sign)

```screen
# Robin signed this one. Would you?
svg h=450
<rect x="0" y="0" width="500" height="420" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="590" y="0" width="500" height="420" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="1180" y="0" width="500" height="420" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="bad" data-fx="sweep" x="1215.5" y="166" width="175.9" height="15" fill="var(--marker)" />
<g style="font-family:'Source Serif 4',serif">
<g data-at="po" data-fx="fade"><text x="40" y="72" font-weight="500">Purchase order</text><path class="gr" d="M40 106H460" /><text x="40" y="180">100 chairs</text></g>
<g data-at="rr" data-fx="fade"><text x="630" y="72" font-weight="500">Receiving report</text><path class="gr" d="M630 106H1050" /><text x="630" y="180">100 chairs</text></g>
<g data-at="inv" data-fx="fade"><text x="1220" y="72" font-weight="500">Invoice</text><path class="gr" d="M1220 106H1640" /><text x="1220" y="180">120 chairs</text></g>
<g data-at="sig" data-fx="fade"><text x="1220" y="350" class="ax">Approved</text><text x="1640" y="350" text-anchor="end" font-style="italic">Robin</text></g>
</g>
[left 50]
note @s1 The signature ;; Somebody looked at it
[right]
note @s2 Doing it again ;; Whether the check worked
```

And here's why that matters. Say that one of your 25 payments looked like this. [po] Koala ordered 100 chairs. [rr] It received 100 chairs. [inv] The supplier billed it for 120. [sig] And there's Robin's signature. If all you do is look for a signature, this one passes. [bad] If you match the papers yourself, it fails. So this is the first hole. [s1] A signature tells you that somebody looked. [s2] Only doing it again tells you whether the check worked. So you go back, and you match all 25 yourself. And at Koala, all 25 agree.

## A person or a program? (auto)

```screen
# People get tired, and programs do not
table The check is done by | A person | A program
- @same Same way every time? | @p1 No | @a1 Yes, until it changes
- @test So you test | @p2 A sample | @a2 As little as one
- @p3 As long as | @p3 It covers the year | @a3 ==@a3 The IT controls work==
```

How many do you need to test? It depends on who does the check. [same] A person gets tired, [p1] and has bad days. [a1] A program does the same thing every time, until somebody changes it. [test] So for a person, [p2] you test a sample, [p3] and it has to come from all over the year. [a2] For a program, one test may be enough, [a3] as long as the IT general controls work. Those control who can get into the program, and who can change it. Robin's a person. So let's look at the calendar.

## The three months you didn't see (interim)

```screen
# What about October, November, and December?
timeline 0..12 pad=130
- @jan 0 January 1
- @sep 9 September 30 ;; The interim test
- @dec 12 December 31 ;; Year-end
- @span1 span green 0..9 25 payments, and no deviations
- @span2 span gray 9..12 Not tested
[full]
list numbers
- @one Find out what changed ;; Any significant change to the control
- @two Decide what more you need ;; For the months that are left
```

Here's Koala's year. [jan] [span1] You tested payments from January [sep] through September. That's called testing at an interim date. [span2] But look at what's left. There are three months that you know nothing about, [dec] and you want to rely on the control all the way to year-end. That's the second hole. So you have to roll your results forward, and the standard asks for two things. [one] First, get evidence about any significant changes since September. [two] And second, decide what more you need for the time that's left.

## What changed? (change)

```screen
# The process stayed the same, but the person did not
timeline 9..12 pad=190
- @s0 9 September 30 ;; You left
- @left 9.8 October 24 ;; Robin leaves
- @new 12 December 31 ;; Year-end
- @new span green 9.8..12 A new supervisor checks the invoices
[left 50]
note @ask Ask, and then inspect ;; Who signed in the fourth quarter?
[right]
note @more Test some more payments ;; From the new supervisor's weeks
--- @how
# You decide how much more to test
table You need more when | At Koala
- @h1 A lot of the year is left | @h1+0.8 Three months
- @h2 Your first tests found problems | @h2+0.8 None
- @h3 You plan to cut a lot of other work | @h3+0.8 Yes
```

So you go back to Koala in January, and you ask what's changed. [s0] The process is the same. The papers are the same. [left] But Robin left in October, [new] and somebody new has been checking the invoices ever since. [ask] You don't just take their word for it. You inspect the fourth-quarter papers, and see who signed. [more] Then you test some more payments, from the new supervisor's weeks. Do you have to do all 25 over again? No. [how] The standard doesn't give you a number. [h1] You need more when a lot of the year is left, [h2] or when your first tests found problems, [h3] or when you're planning to cut back a lot on your other work. It's your judgment. But "nothing" is never the answer.

## Can you use last year's test? (prior)

```screen
# Can you use a test from an earlier audit?
svg h=600
<g data-at="start"><text x="860" y="44" text-anchor="middle" font-weight="500">Year 1</text><text x="1100" y="44" text-anchor="middle" font-weight="500">Year 2</text><text x="1340" y="44" text-anchor="middle" font-weight="500">Year 3</text><text x="1580" y="44" text-anchor="middle" font-weight="500">Year 4</text></g>
<path class="gr" d="M0 76H1680" /><path class="gr" d="M0 176H1680" /><path class="gr" d="M0 276H1680" /><path class="gr" d="M0 376H1680" />
<text data-at="same" x="0" y="140">Nothing changed</text>
<text data-at="chg" x="0" y="240">Changed in Year 2</text>
<text data-at="sigr" x="0" y="340">Addresses a significant risk</text>
<text data-at="iss" x="0" y="440">Any control at an issuer</text>
<circle data-at="same" data-fx="fade" cx="860" cy="128" r="17" fill="var(--green)" /><circle data-at="skip" data-fx="fade" cx="1100" cy="128" r="15" fill="none" stroke="var(--quiet)" stroke-width="4" /><circle data-at="skip" data-fx="fade" cx="1340" cy="128" r="15" fill="none" stroke="var(--quiet)" stroke-width="4" /><circle data-at="four" data-fx="fade" cx="1580" cy="128" r="17" fill="var(--green)" />
<circle data-at="chg" data-fx="fade" cx="860" cy="228" r="17" fill="var(--green)" /><circle data-at="chg2" data-fx="fade" cx="1100" cy="228" r="17" fill="var(--green)" /><circle data-at="chg2" data-fx="fade" cx="1340" cy="228" r="15" fill="none" stroke="var(--quiet)" stroke-width="4" /><circle data-at="chg2" data-fx="fade" cx="1580" cy="228" r="15" fill="none" stroke="var(--quiet)" stroke-width="4" />
<circle data-at="sigr" data-fx="fade" cx="860" cy="328" r="17" fill="var(--green)" /><circle data-at="sigr" data-fx="fade" cx="1100" cy="328" r="17" fill="var(--green)" /><circle data-at="sigr" data-fx="fade" cx="1340" cy="328" r="17" fill="var(--green)" /><circle data-at="sigr" data-fx="fade" cx="1580" cy="328" r="17" fill="var(--green)" />
<circle data-at="iss2" data-fx="fade" cx="860" cy="428" r="17" fill="var(--green)" /><circle data-at="iss2" data-fx="fade" cx="1100" cy="428" r="17" fill="var(--green)" /><circle data-at="iss2" data-fx="fade" cx="1340" cy="428" r="17" fill="var(--green)" /><circle data-at="iss2" data-fx="fade" cx="1580" cy="428" r="17" fill="var(--green)" />
<g data-at="same" data-fx="fade"><circle cx="17" cy="558" r="17" fill="var(--green)" /><text x="52" y="571" class="ax">Test it</text></g>
<g data-at="skip" data-fx="fade"><circle cx="262" cy="558" r="15" fill="none" stroke="var(--quiet)" stroke-width="4" /><text x="297" y="571" class="ax">Check that it has not changed</text></g>
```

Now, how often? Do you need to do this every year? Koala isn't a public company, so the AICPA's rules apply. [same] Say that you test a control in Year 1. [skip] You can use that evidence in Year 2 and Year 3, as long as nothing has changed. And you have to check that each year. Asking isn't enough. You ask, and you also observe or inspect. [four] But you can't do that forever. You have to test it at least once in every third audit, so by Year 4, it's time again. And you should test some of your controls every year, so they don't all come due at once. [chg] What if a control changes? [chg2] Then you test the new version, that year. [sigr] And if it addresses a significant risk, you test it every year. [iss] For a public company, it's simpler. The PCAOB doesn't have a three-year rule. [iss2] You need evidence every year, for every control that you rely on, though what you know from earlier audits can make the test smaller.

## Three controls (try)

```screen
# It is Year 3. Which ones do you have to test?
[left 64]
table tight Control | Last test | This year
- @t1 New vendors | Year 1 | Nothing changed
- @t2 Price changes | Year 2 | New software
- @t3 Late sales | Year 2 | A significant risk
[right]
countdown
--- @done
# Two of the three, and one is due next year
table Control | Test it? | Why
- @d1 New vendors | @e1 No | @e1 Year 1 still counts
- @d2 Price changes | @e2 Yes | @e2 It changed
- @d3 Late sales | @e3 Yes | @e3 Every year
```

Try this one. It's the Year 3 audit, and you want to rely on three controls. [t1] The approval of new vendors was tested in Year 1, and nothing's changed. [t2] The approval of price changes was tested last year, but it runs on new software now. [t3] And the review of sales at the end of the year hasn't changed, but it addresses a significant risk. Which ones do you have to test this year? [stop] Stop the video here, and work it out. [pause 8] [done] [d1] New vendors? [e1] You don't have to. Year 1 still counts for this audit, but it won't for the next one. [d2] Price changes? [e2] Yes. It's a different control now. [d3] And the review of late sales? [e3] Yes. A significant risk means a new test, every year.

## All of it on one screen (recap)

```screen
# Did it work, all year long?
recap
- @r1 Do you have to test it? | If you plan to rely on it
- @r2 How? | Ask, and then watch, inspect, or redo
- @r3 When? | Early is fine, if you roll it forward
- @r4 How often? | By the third audit, or every year
```

So here's the whole thing. [r1] If you want to rely on a control, you test it. [r2] Asking is never enough by itself, so you also watch, inspect, or do it over. [r3] You can test early in the year, but then you have to find out what changed, and decide what more you need. [r4] And how often? For a control that hasn't changed, at least once in every third audit. For a significant risk, or a public company, every year.

## One from the book (question)

Here's one from the book. It's about Polar Inc., which isn't a public company, and its auditor tested a control through September. Look at what the auditor plans to rely on, and what's missing. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The last three months need two steps
[left 42]
table tight Year 1 | Evidence
- @jan January to September | No deviations
- (hl@oct) @oct October to December | None yet
[right]
answers
- @ok Obtain evidence about significant changes... ;; The two steps that roll it forward
- @x1 Nothing more... ;; Three months have no evidence
- @x2 Repeat the full interim sample... ;; More than the standard asks
- @x3 Obtain a written representation... ;; Only management's word
```

[jan] The auditor has nine good months. [oct] And it wants to rely on the control for twelve. So it needs something for October through December, and that's our two steps. [ok] Get evidence about significant changes, and decide what more is needed. [x1] What about doing nothing? Nine good months don't tell you about the other three. [x2] Repeating the whole sample goes too far the other way. Testing a few more might be part of it, but nobody says that it has to be the whole thing. [x3] And a written representation is management saying that nothing changed. That's still just somebody's word.

## Where to go next (outro)

So the next time that you see a signature, ask two things. Did the check really work? And what happened after I left? [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll test the rent from 400 apartments, and most of the work will be a little multiplication. [date] See you there.
