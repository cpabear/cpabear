---
number: 1.6
title: Stop the bad record: // edit checks and // run-to-run totals
subtitle: Six ways to stop a mistake going in, and how to notice a loss
bear: checklist
question: MCQ-ISC-00045
links: Enterprise and Accounting Information Systems: the chapter, its practice questions, and a simulation
years: as recorded
---

## The files that were too big (hook)

```screen
# Some of the files were too big to load
svg h=690
<rect x="800" y="0" width="56" height="176" fill="var(--ahead)" /><rect x="800" y="306" width="56" height="164" fill="var(--ahead)" />
<g data-at="f1" data-fx="fade"><icon name="file-text" x="130" y="196" size="88" /><icon name="file-text" x="300" y="196" size="88" /></g>
<road y="240" from="880" to="1260" class="green" data-at="f1" /><g data-at="f1" data-fx="fade"><icon name="chart-column" x="1420" y="180" size="120" /><text x="1420" y="356" text-anchor="middle">The daily total</text></g>
<g data-at="f2" data-fx="fade" data-hide="1"><icon name="file-text" x="590" y="96" size="290" class="green" /></g><g data-at="f2+0.9" data-fx="fade" data-hide="1"><circle cx="700" cy="116" r="32" fill="var(--quiet)" /><path d="M687.8 103.8L712.2 128.2M712.2 103.8L687.8 128.2" stroke="#ffffff" stroke-width="6.4" stroke-linecap="round" /></g>
<g data-at="f1" data-fx="fade"><text x="828" y="516" text-anchor="middle" class="ax">The biggest file that it takes</text></g>
<g data-at="num" data-fx="fade"><text x="0" y="618" font-weight="500">15,841 cases left out</text><text x="0" y="670" class="ax">September 25 to October 2, 2020</text></g><g data-at="w1" data-fx="fade"><text x="1060" y="618">Wrong when it goes in</text></g><g data-at="w2" data-fx="fade"><text x="1060" y="670">Or right, and lost on the way</text></g>
```

Every day, Public Health England reported how many new cases of {COVID|Covid} there were. And in October 2020, it found that some had been left out. [f1] The test results came in as files, and an automatic process loaded them into the systems that did the counting. That process would only take a file up to a certain size. [f2] And some of the files with positive results were bigger than that. [num] So 15,841 cases, from about a week, weren't in the daily totals. The people who'd been tested still got their own results. The trouble was in one step, between the files and the count. So a record can let you down in two ways. [w1] It can be wrong when it goes in, [w2] or it can be right, and get lost on the way. [title] In this video, we'll catch both. First, six bad entries on one screen, and then one time card that goes missing in the middle of a payroll.

## Six bad fields (screen)

```screen
# How many of these would you stop?
svg h=690
<rect x="0" y="0" width="1000" height="686" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="56" y="80" font-weight="500">New order</text><text x="944" y="80" text-anchor="end" class="ax">Bear Co.</text>
<rect data-at="c1" data-fx="sweep" x="534" y="171" width="119" height="16" fill="var(--marker)" /><text x="56" y="180" class="ax">Customer number</text><text x="540" y="180">42136</text><path class="gr" d="M540 202H944" /><g data-at="n1" data-fx="fade" data-hide="1"><text x="1110" y="180" font-weight="500">Check digit</text></g>
<rect data-at="c2" data-fx="sweep" x="534" y="261" width="56" height="16" fill="var(--marker)" /><text x="56" y="270" class="ax">State</text><text x="540" y="270">ZX</text><path class="gr" d="M540 292H944" /><g data-at="n2" data-fx="fade" data-hide="1"><text x="1110" y="270" font-weight="500">Validity check</text></g>
<rect data-at="c3" data-fx="sweep" x="534" y="351" width="119" height="16" fill="var(--marker)" /><text x="56" y="360" class="ax">Quantity</text><text x="540" y="360">5,000</text><path class="gr" d="M540 382H944" /><g data-at="n3" data-fx="fade" data-hide="1"><text x="1110" y="360" font-weight="500">Limit check</text></g>
<rect data-at="c4" data-fx="sweep" x="534" y="441" width="180" height="16" fill="var(--marker)" /><text x="56" y="450" class="ax">Delivery date</text><path class="gr" d="M540 472H944" /><g data-at="n4" data-fx="fade" data-hide="1"><text x="1110" y="450" font-weight="500">Completeness check</text></g>
<rect data-at="c5" data-fx="sweep" x="534" y="531" width="98" height="16" fill="var(--marker)" /><text x="56" y="540" class="ax">Their order number</text><text x="540" y="540">3318</text><path class="gr" d="M540 562H944" /><g data-at="n5" data-fx="fade" data-hide="1"><text x="1110" y="540" font-weight="500">Duplicate check</text></g>
<rect data-at="c6" data-fx="sweep" x="534" y="621" width="140" height="16" fill="var(--marker)" /><text x="56" y="630" class="ax">Freight</text><text x="540" y="630">$4,800</text><path class="gr" d="M540 652H944" /><g data-at="n6" data-fx="fade" data-hide="1"><text x="1110" y="630" font-weight="500">Reasonableness check</text></g>
```

AUD showed you how to add up a batch, and it went quickly through a few checks on a single box. Here, we'll take one record, while somebody's still typing it. The checks that run on it are called edit checks. Every box on this order has a problem. See what you can find. [pause 3] [c1] Start with the customer number. Its last digit is worked out from the other four, with a formula. Somebody swapped two of them, so the last one doesn't fit. [n1] That's a check digit. [c2] Then the state. There's no state called {ZX|Z X}. [n2] A validity check compares it with a list, and it isn't there. [c3] The quantity is 5,000, and the most that anybody can enter is 500. [n3] That's a limit check, and some people call it a range check. [c4] The delivery date's empty. [n4] A completeness check won't save the order until it's filled in. [c5] This customer already sent us an order with that number. [n5] So a duplicate check turns the second one away. [c6] And the freight is $4,800. The system allows that much, because some orders are huge. But this customer's orders usually ship for about $60. [n6] A reasonableness check asks whether it makes sense for this customer. A program can run a limit check or a reasonableness check again later, so you'll also see both of them listed with the controls over processing.

## Two that people mix up (mix)

```screen
# A real number can still be the wrong number
svg h=670
<text x="0" y="40" class="ax">The right number</text><text x="500" y="40" class="ax">What the clerk typed</text>
<g data-at="v1" data-fx="fade"><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="0" y="150" style="font-size:64px">4123</text></g><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="500" y="150" style="font-size:64px">4213</text></g></g><g data-at="v1b" data-fx="fade"><text x="1010" y="118" font-weight="500">Goes through</text><text x="1010" y="170" class="ax">It's another customer's number</text></g>
<g data-at="v2" data-fx="fade"><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="0" y="310" style="font-size:64px">4123<tspan style="fill:var(--green-text)" font-weight="500">6</tspan></text></g><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="500" y="310" style="font-size:64px">4213<tspan style="fill:var(--text)" font-weight="500">6</tspan></text></g></g><g data-at="v2b" data-fx="fade"><text x="1010" y="278" font-weight="500">Stopped</text><text x="1010" y="330" class="ax">4213 should end in 5</text></g>
<g data-at="v3" data-fx="fade"><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="0" y="470" style="font-size:64px">4123<tspan style="fill:var(--green-text)" font-weight="500">6</tspan></text></g><g style="font-family:'JetBrains Mono',monospace;font-variant-ligatures:none"><text x="500" y="470" style="font-size:64px">5108<tspan style="fill:var(--text)" font-weight="500">6</tspan></text></g></g><g data-at="v4" data-fx="fade"><text x="1010" y="438" font-weight="500">Goes through</text><text x="1010" y="490" class="ax">It's real, and the last digit fits</text></g>
<g data-at="v5" data-fx="fade"><text x="0" y="640" font-weight="500">And no check on this screen can see a record that isn't there</text></g>
```

The first two are easy to mix up, so let's go back to that customer number. [v1] Say that Bear's numbers had only four digits, and no check digit. The customer is {4123|four one two three}, and the clerk types {4213|four two one three}. Is that on the list? [v1b] It is. It's somebody else. So the validity check says it's fine, and the wrong company gets the order. [v2] Now say that every number gets a check digit on the end. The clerk makes the same swap, but {4213|four two one three} should end in 5, and this one ends in 6. [v2b] So it stops. A swap like that almost never gets past the formula. [v3] But what if the clerk picks the wrong customer altogether? [v4] It's a real number, and the last digit fits. Every check says yes. [v5] So these checks only stop what they can see. And there's one thing that none of them can see, and that's a record that isn't there.

## One missing card (runs)

```screen
# The same totals, handed from run to run
svg h=650
<g data-at="r1" data-fx="fade"><icon name="clock" x="150" y="0" size="110" /><text x="150" y="170" text-anchor="middle" font-weight="500">Time entry</text></g>
<g data-at="r2" data-fx="fade"><icon name="calculator" x="840" y="0" size="110" /><text x="840" y="170" text-anchor="middle" font-weight="500">Pay calculation</text></g>
<g data-at="r3" data-fx="fade"><icon name="notebook-pen" x="1530" y="0" size="110" /><text x="1530" y="170" text-anchor="middle" font-weight="500">Posting</text></g>
<road y="55" from="250" to="740" class="green" data-at="t1" />
<road y="55" from="940" to="1430" data-at="r3" />
<g data-at="t1" data-fx="fade"><text x="150" y="262" text-anchor="middle" class="ax">Closes with</text><text x="150" y="316" text-anchor="middle">310 cards</text><text x="150" y="368" text-anchor="middle">12,480 hours</text></g>
<g data-at="t2" data-fx="fade" data-hide="1"><text x="840" y="262" text-anchor="middle" class="ax">Opens with</text><text x="840" y="316" text-anchor="middle">309 cards</text><text x="840" y="368" text-anchor="middle">12,440 hours</text></g><g data-at="t2+1.2" data-fx="fade" data-hide="1"><circle cx="896" cy="6" r="28" fill="var(--quiet)" /><path d="M885.4 -4.6L906.6 16.6M906.6 -4.6L885.4 16.6" stroke="#ffffff" stroke-width="5.6" stroke-linecap="round" /></g>
<g data-at="t4" data-fx="fade" data-hide="1"><text x="1530" y="262" text-anchor="middle" class="ax">Doesn't start</text></g>
<g data-at="t3" data-fx="drop" data-hide="1"><rect x="397" y="240" width="196" height="150" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><icon name="clock" x="495" y="262" size="56" class="green" /><text x="495" y="362" text-anchor="middle" class="sm">40 hours</text></g>
<g data-at="t3+0.6" data-fx="fade" data-hide="1"><text x="495" y="458" text-anchor="middle" font-weight="500">One card is missing</text></g>
<g data-at="t6" data-fx="fade"><text x="0" y="568" font-weight="500">Batch total</text><text x="330" y="568">Checks what goes in</text></g><g data-at="t5" data-fx="fade"><text x="0" y="624" font-weight="500">Run-to-run total</text></g><g data-at="t7" data-fx="fade"><text x="330" y="624">Checks every step after that</text></g>
```

Bear Co. does its payroll in three runs. [r1] First, the time cards go in. [r2] Then the system works out the pay. [r3] And then it posts to the ledger. [t1] The first run finishes with 310 cards, and 12,480 hours. It writes those two numbers down, and hands them on. [t2] The second run counts what it got before it does anything. It's got 309 cards, and 12,440 hours. What's missing? [pause 2] [t3] One card, with 40 hours on it. Somebody was about to not get paid. [t4] So payroll stops there, and nothing gets posted until they find it. [t5] That's a run-to-run total. [t6] The batch total that you learned in AUD checks what went in at the start. [t7] This one's carried all the way through, so it notices a loss in the middle, and it tells you which step lost it. Without it, the second run would've worked perfectly, on 309 cards.

## Gaps in the numbers (sequence)

```screen
# A gap is a question that somebody has to answer
[left 48]
doc Sequence report ;; Bear's paychecks, this week
- @s1 First number | 5041
- @s1+0.3 Last number | 5351
- @s2 (hl@s2+0.6) Missing | 5107
- @s3 Used twice | None
[right]
list plain
- @s4 Was it voided?
- @s5 Was it lost?
- @s6 Did somebody take it?
- @s7 Shipping papers: was it billed?
```

There's another way to find something that isn't there, if your records are numbered. [s1] Bear's paychecks run from 5041 to 5351. A sequence check goes down the numbers, and looks for gaps and repeats. [s2] 5107 is missing. [s3] And nothing's there twice. So what happened to it? [s4] It might have been voided. [s5] It might be lost. [s6] Or somebody might have it. The report can't tell you that. It can only tell you to go and look. [s7] It works for other papers too. If there's a gap in the shipping documents, you might've sent something out and never billed for it. But if the report comes out every week, and nobody follows it up, it isn't much of a control.

## What comes out (output)

```screen
# Check it before it leaves, and watch where it goes
[left 46]
image payroll-on-the-printer 4:3 ;; A payroll report sits in the tray of a shared office printer, and a passing coworker glances down at the top page
[right]
list plain
- @o1 Is it all there? ;; Compare it with the run it came from
- @o2 Does it look right? ;; Somebody reads it
- @o3 Who can see it? ;; Only the people on the list
```

Now they've found the card, and payroll's finished. There are still three things to ask about what comes out. [o1] First, is it all there? The payroll register should agree with the run that it came from. [o2] Second, does it look right? If somebody's rate was typed as $350 an hour instead of $35, every total will still agree, because it's the same mistake all the way through. It takes a person to notice that. [o3] And third, who can see it? A payroll report that sits on a shared printer tells everybody what everybody makes. So it goes to a short list of people, there's a record of who opened it, and once it's been kept as long as it has to be, it's destroyed.

## In, through, and out (recap)

```screen
# Input, processing, and output controls
recap
- @r1 Going in | Six checks on each record
- @r2 From run to run | The same totals, carried along
- @r3 In the numbers | No gaps, and no repeats
- @r4 Coming out | Compare it, and read it
- @r5 After that | Only the right people see it
```

So there are three places to look. [r1] Going in, you check each record, one box at a time. Those are input controls. [r2] On the way through, you carry the totals from run to run, [r3] and you look for gaps in the numbers. Those are processing controls. [r4] Coming out, you compare it with where it came from, and somebody reads it. [r5] And after that, only the right people see it. Those are output controls.

## One from the book (question)

Here's one from the chapter. Kingfisher Industries runs payroll for other companies, and it's about to send a file to the bank. The question asks how to be sure that the file is complete and accurate. Hold on to those two words. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Complete and accurate means that somebody compared it
[left 42]
table Compare | <What it shows
- @k1 The count | <Nobody's left out
- @k2 The total | <The money agrees
[right]
answers
- @ok Agreeing the file's count and total to the payroll register
- @x1 Encrypting the file before sending it to the bank ;; A wrong file can be private
- @x2 Sending the file only to addresses on a distribution list ;; That's who gets it
- @x3 Keeping a copy of the file for the required retention period ;; That's for later
```

Complete means that nothing's missing, and accurate means that nothing's changed. So what would show you both? You'd put the file next to the payroll register. [k1] If the number of payments is the same, nobody's been left out. [k2] If the total's the same, the money agrees too. [ok] So that's the one. Agree the count and the total to the register. [x1] Encrypting it keeps it private, but you can encrypt a file that's wrong. [x2] The distribution list is about who gets it. [x3] And keeping a copy helps you later, after it's gone out. Those are all worth doing. They just don't answer this question. When you see complete and accurate, look for the choice where two things get compared.

## Where to go next (outro)

So check each record on its way in, and count them on the way through. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on all of this. [next] In the next video, it isn't one record that's missing. The whole system's down, and we'll work out how long a company can wait, and how much data it can stand to lose. [date] See you there.
