---
number: 12.2
title: Facts that surface // after the report is signed
subtitle: What you know, when you learned it, and who has the report
bear: bicycle
question: MCQ-AUD-00815
links: Subsequent Events: the chapter, practice questions, and simulations
---

## The phone rings in April (hook)

```screen
# The audit is over, and the phone rings
[left 50]
image phone 4:3 ;; An auditor at a tidy desk in spring sunlight, frowning at a ringing phone, last winter's audit binders already on the shelf
[right]
table tight Bear Co., Year 1 |
- @dated Report dated | March 5
- @rel Report released | March 12
- @call The phone rings | April 3
text @who One customer never existed
```

[dated] Our report on Bear Co. is dated March 5. [rel] We released it on March 12, and Bear's bank has had it ever since. [call] Now it's April 3, and the phone rings. It's Bear's new controller, who has been calling customers about old bills. One of them is on the December 31 list for $300,000. [who] And that customer never existed. You signed that report a month ago, and the audit is over. So can you say thank you, and hang up? [title] In this video, we'll cut one line of dates into three parts, and you'll see what an auditor has to do in each of them.

## Two dates, three parts (line)

```screen
# Two dates cut the line into three parts
timeline 0..12 pad=170
- @ye 0 December 31 ;; Year-end
- @se span green 0..4.6 We search
- @rd 4.6 March 5 ;; Report date
- @re span gray 4.6..8 We respond
- @rl 8 March 12 ;; Release date
- @af span gray 8..12 And we warn readers
[left 50]
note @ends After the report date ;; No duty to look for anything new
[right]
note @perm The release date ;; The day we let Bear use the report
```

[ye] It starts at year-end. [se] From there, we search. We ask questions, and we read minutes. That was the last video. [rd] On the date of our report, the search ends. [ends] After that, we don't have to perform any more procedures. [re] But if something comes to us, we can't pretend that we didn't hear it. We have to respond. [rl] Then there's the release date. [perm] That's the day we give Bear permission to use the report. Until then, it's in our hands, and we can change it. [af] After that, other people are relying on it, and somebody has to tell them.

## Does every phone call count? (fact)

```screen
# Two tests for a new fact
flow
- @q1 Did it exist on the report date? | @a1 No > A new event: no duty to act | Yes
- @q2 Might it have changed our report? | @a2 No > No duty to act | Yes
- @fin (end) A subsequently discovered fact: we have to respond
```

Does every phone call count? No. There are two tests. [q1] First, did it exist on the date of our report? Let's say that the controller calls because a warehouse burned down yesterday. That's bad news, but it wasn't true on March 5. There was nothing for us to miss. [a1] And now that the report is out, we have no duty to act on it. [q2] Second, if we'd known about it then, might it have changed our report? [a2] A $300 mistake wouldn't have. Now try the made-up customer. It was made up on March 5, too, and $300,000 is material to Bear. So it passes both tests. [fin] That's called a subsequently discovered fact, and we have to respond to it. Bear isn't a public company, so these are the AICPA's rules. The PCAOB's work the same way.

## Before the report goes out (before)

```screen
# March 8: the report is still in our hands
svg h=250
<trail y="110" stops="t1 280, t2 840, t3 1400" />
<g data-at="t1"><icon name="users" x="280" y="26" size="46" /><text class="sm" x="280" y="174" text-anchor="middle">Talk to<tspan x="280" dy="42">management</tspan></text></g>
<g data-at="t2"><icon name="scale" x="840" y="26" size="46" /><text class="sm" x="840" y="174" text-anchor="middle">Do the statements<tspan x="840" dy="42">need to change?</tspan></text></g>
<g data-at="t3"><icon name="pencil" x="1400" y="26" size="46" /><text class="sm" x="1400" y="174" text-anchor="middle">How will Bear<tspan x="1400" dy="42">fix them?</tspan></text></g>
[left 50]
note @yes Bear adds the note ;; We check it, and date the report again
[right]
note @no Bear refuses ;; We modify the opinion, and then release it
```

Start with the easier case. Go back to March 8. The report is dated, but it hasn't gone out. We learn that somebody sued Bear on March 3, over an accident in one of its stores in January. Nobody had told us. [t1] First, we talk to management, and to the board if we need to. [t2] Then we work out whether the statements have to change. The accident came after year-end, so the numbers stay, but a lawsuit this big belongs in the notes. [t3] And we ask what Bear is going to do about it. [yes] If Bear adds the note, we do the work on that note, and we date the report again. [no] If Bear won't, the report is still in our hands. So we modify our opinion before we let it go.

## Date it again (dual)

```screen
# One report can have two dates
[left 54]
doc Independent Auditor's Report ;; The last lines
- @firm Honeycomb & Hollow LLP
- @firm+0.2 Chicago, Illinois
- @one March 5, Year 2,
- @two (hl@two+0.4) except for Note 15, as to which
- @two+0.2 (hl@two+0.7) the date is March 10, Year 2
[right]
note @why Dual dating ;; Only Note 15 gets the later date
--- @reach
# A date says how far our work reaches
stack max=100 Dual dating
- @dg gray 72 Everything else ;; To March 5
- @dn green 28 Note 15 ;; To March 10
stack max=100 One later date
- @all gray 100 Everything ;; To March 10
[left 50]
note @costs One date costs more work ;; More questions, more minutes, new letters
[right]
note @usual Dual dating is the usual choice ;; We answer for one note
```

So how do you date it again? [firm] Here's the end of our report. [one] We can leave March 5 where it is, [two] and add, "except for Note 15, as to which the date is March 10." [why] It's called dual dating. We could do the same for something brand new, like a flood on March 9, if Bear adds a note about it before the report goes out. [reach] The date tells the reader how far our work reaches. [dg] With two dates, nearly everything still stops at March 5. [dn] Only the new note goes to March 10. [all] Or we could put one date on the whole report, March 10. But then we're saying that we searched for everything up to March 10. [costs] So we'd have to ask the questions again, read any new minutes, get a new representation letter, and usually hear from the lawyer again. [usual] That's why most auditors dual date. The extra work stops at one note.

## After the report goes out (after)

```screen
# April 3: the bank already has the report
buckets
- @co Bear fixes it
  - @c1 We audit the correction
  - @c2 New report, with an emphasis-of-matter paragraph
  - @c3 Bear tells everyone who has the old one
- @re Bear does nothing
  - @n1 We warn management and the board
  - @n2 Then we act to stop people from relying on our report
```

Now, the phone call on April 3. The first three steps are the same. [co] Say that Bear restates. [c1] We audit the correction, [c2] and we issue a new report. It has an emphasis-of-matter paragraph, which says that the statements were restated, and points to the note that explains why. [c3] But the bank still has the old report. So we also check that Bear is telling everybody who got it, and quickly. [re] And what if Bear won't restate, or won't tell the bank? [n1] Then we notify management and the board that we're going to try to stop people from relying on our report. [n2] If they still don't move, we do it. That may mean telling the regulators and the bank ourselves, and we'd usually call our own lawyer first.

## When the mistake is ours (omit)

```screen
# What if we skipped a test?
list numbers
- @o1 Does our other work make up for it? ;; Then we are done
- @o2 If not, do people still rely on the report? ;; Do the test now
- @o3 Did the test turn up an old fact? ;; Respond, as we just did
- @o4 Is it too late to do the test? ;; Call our lawyer
```

There's one more kind of surprise, and this time, the problem is us. A year later, somebody at our own firm looks through the file, and finds a test that we never did. We don't have to go hunting through old audits for this. But now we know. [o1] First, look at the rest of our work. Maybe we forgot to confirm the receivables, but we watched the cash come in after year-end. Then we can still support our opinion. [o2] If we can't, and people are relying on the report, we do the test now, or another one that does the same job. [o3] If it turns up something that was there all along, we're back to the phone call. [o4] And if it's too late to do the test, we call our lawyer.

## Three calls (try)

```screen
# Do we have to act?
[left 64]
table tight Date | What we learn
- @p1 March 9 | <The bank called the loan March 1
- @p2 March 20 | <A flood hit a store March 18
- @p3 May 2 | <Goods were counted twice
[right]
countdown
--- @done
# Ask what was true on March 5
table | True on March 5? | What happens
- @s1 The loan | @y1 Yes, and we still have the report | @w1 Bear revises, or we modify
- @s2 The flood | @y2 No | @w2 No duty to act
- @s3 The count | @y3 Yes, and the bank has the report | @w3 Bear restates, and tells readers
```

Your turn. We learn three things about Bear, and all of them are material. Our report still has the same dates. [p1] On March 9, we learn that the bank called Bear's loan on March 1. [p2] On March 20, we hear about a flood, two days before. [p3] And on May 2, we find out that a truckload of goods was counted twice at year-end. Which ones do we have to act on, and how? [stop] Stop the video here, and work it out. [pause 8] [done] Look at what was true on March 5. [s1] The bank had already called the loan, [y1] and our report hasn't gone out. [w1] So Bear revises, or we modify our opinion. [s2] The flood hadn't happened yet. [y2] [w2] We have no duty to act. [s3] The goods were counted twice on December 31, so that was true on March 5. [y3] But now the bank has our report. [w3] So Bear restates, and the people who are relying on the old one have to be told.

## The whole line (recap)

```screen
# When did you learn it, and who has the report?
recap
- @r1 Up to the report date | Search
- @r2 After it | Respond to what was already true
- @r3 Not released yet | Revise, or modify the opinion
- @r4 Already released | Restate, and tell the readers
- @r5 One new note | Dual date the report
```

So here's the whole line. [r1] Up to the date of our report, we search. [r2] After that, we stop searching, but we respond to what was already true by then. [r3] If the report hasn't gone out, Bear revises, or we modify the opinion. [r4] If it has gone out, the statements have to be fixed, and the readers have to know. [r5] And if one note is all that changed, dual date it.

## Your turn (question)

Now one from the book. The client is Grizzly Industries, and the dates are just like ours. In April, the auditor hears about four things, and all of them are bad news. But only one of them means that the auditor has to respond. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only one was already true on March 5
[left 44]
table In April, we hear of | On March 5
- @x1 A fire | Not yet
- @x2 A lost customer | Not yet
- @x3 A new tariff | Not yet
- @ok Inventory already sold | [g:Already true]
[right]
answers
- @x1 A fire on April 2 destroyed... ;; New in April
- @x2 Grizzly lost its largest... ;; New in April
- @x3 A new tariff in April... ;; New in April
- @ok Year-end inventory included...
```

For each one, ask if it was true on March 5. [x1] The fire was on April 2. So on March 5, the warehouse was still there. [x2] Grizzly lost its largest customer in April. That hurts, but it's new. [x3] So is the tariff. [ok] And then there's the inventory. Some of the goods that Grizzly counted at year-end had already been sold and shipped. That was wrong on December 31, and it was still wrong on March 5. If we'd known, we might have changed our report. So that's the one that we have to respond to. The other three may be worse for Grizzly, but on March 5, they weren't true.

## Where to go next (outro)

So don't hang up on the controller. Ask what was true on the date of your report. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, every number is right, and there's money in the bank. We'll ask if the company will still be here in a year. [date] See you there.
