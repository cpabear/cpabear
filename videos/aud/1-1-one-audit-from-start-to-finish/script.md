---
number: 1.1
title: One audit // from start to finish
subtitle: Bear Co., from the first call to the signed report
bear: flag
strip: Accept | Plan | Controls | Balances | Report
question: MCQ-AUD-00176
---

## When should they show up? (hook)

```screen
# When should Bear's auditors show up?
[left 42]
image count 4:3 ;; Workers counting boxes of tents in a warehouse on New Year's Eve, next to an empty chair with a visitor's badge on it
[right]
table Bear Co. | Date
- @year Year-end | December 31
- @due Report due | March 15
- (hl@show) @show Auditors arrive | January?
```

Bear Co. sells tents and sleeping bags. [year] Its year ends on December 31, [due] and its bank wants audited financial statements by the middle of March. So when should the auditors show up? [show] Most people would say January. The year is over, so now there's something to audit. But by then, they've missed something that happened in Bear's warehouse on the last day of the year. And that's not even their biggest problem. [title] In this video, we'll follow Bear's audit from the first phone call to the signed report, and you'll see why it takes eight months.

## What the bank is paying for (what)

```screen
# An audit helps the bank trust the numbers
cards
- @m :briefcase: Bear's managers ;; Prepare the statements
- @a :search-check: The auditor ;; Gives an opinion on them
- @b :landmark: The bank ;; Can rely on them more
note @r Reasonable assurance ;; High, but not a guarantee
```

Why does the bank want an audit at all? [m] Well, Bear's managers prepared the statements, and Bear's managers want the loan. [b] So the bank would like somebody else to take a look. [a] That's us. We're Honeycomb and Hollow, a CPA firm. The numbers belong to Bear. We go and check them, and then we give an opinion on whether they're presented fairly, in all material respects. [r] And that opinion gives the bank reasonable assurance. That's high, but it's not a guarantee. We test some of the sales, not all of them, and somebody who works hard to hide a fraud might hide it from us, too. And Bear is a private company, so we'll follow the AICPA's standards.

## The whole audit on one line (map)

```screen
# Much of an audit comes before year-end
timeline 0..8.2
- @jul 0 July ;; Say yes
- @sep 2 September ;; Plan
- @oct 3.5 October ;; Test the controls
- @dec 6 December 31 ;; Watch the count
- @sign 8.2 March 5 ;; Sign
- @before span green 0..6 Before the year is over
- @bal span gray 6..8.2 Test the balances
```

Here's the whole audit on one line. [jul] In July, we decide if we should do it at all. [sep] In September, we plan. [oct] In October, we go in, and test how well Bear's own controls work. [dec] On December 31, we're in the warehouse. [bal] In January and February, we test the balances. [sign] And on March 5, we sign the report. [before] Look at how much of that comes before the year is even over. That's because each step decides what the next one has to do.

## Three checks before anything else (accept)

```screen
strip 1
# Three checks before any other work
list numbers
- @c1 Do we want this client? ;; Honest managers, and time to do it
- @c2 Are we independent? ;; Nobody here owns part of Bear
- @c3 What are we agreeing to? ;; A signed engagement letter
note @every Every year, for every client ;; @cont A new client is acceptance. An old one is continuance.
--- @letter
strip done 1 @no July
# The letter says who does what
[left 58]
doc Engagement letter ;; Honeycomb & Hollow LLP, July 20
- @d1 Prepare the statements | Bear
- @d2 Run internal control | Bear
- @d3 Give us full access | Bear
- @d4 Audit, and give an opinion | We do
[right]
note @no If Bear says no ;; We should not take the job
```

It's July, and Bear's owner is on the phone. Before we do any work, there are three checks. [c1] Do we want this client? If we can't trust the people who run it, we'd have to wonder about every answer they give us. And do we have the time? [c2] Are we independent? If somebody on our team owned part of Bear, the bank would be right to ask whose side we're on. [c3] And what exactly are we agreeing to? Those are called the preliminary engagement activities. [every] And here's what the exam likes about them. You do all three every year, even for a client that you've had for ten years. [cont] The first one just gets a different name. For a new client, it's acceptance, and for an old one, it's continuance. [letter] The third check ends in a letter. [d1] Bear prepares the statements. [d2] Bear runs the controls that keep mistakes out of them. [d3] And Bear gives us everything that we ask for. [d4] Our part is the audit, and the opinion. [no] If Bear's managers won't agree to their part, we shouldn't take the job.

## Where could it be wrong? (plan)

```screen
strip 2
# Put the hours where the mistakes could be
stack max=400 Bear's audit: 400 hours
- @rev green 160 160 ;; Sales and receivables
- @inv gray 100 100 ;; Inventory
- @pay gray 80 80 ;; Payables
- @oth gray 60 60 ;; Cash and more
table fit Two levels of planning | What each one settles
- @str The strategy | What is material, who goes, and when
- @pl The audit plan | Which tests, on which accounts
```

It's September. We talk to the people at Bear, and we ask what's changed. [rev] And we find out that it has three big new customers, and that its sales team gets a bonus on every sale. So if the numbers are wrong, that's a likely place, and it gets the most hours. [inv] Inventory gets a lot of time, too. [pay] Then the bills that Bear owes, [oth] and cash. We put the time where the risk is. [str] We plan this at two levels. The strategy comes first. How big would a mistake have to be before it mattered to somebody like the bank? That's materiality. And who goes, and when? [pl] Then the audit plan has the details: which tests, on which accounts, and how many items.

## Does Bear catch its own mistakes? (controls)

```screen
strip 3
strip done 2 September
# Does Bear catch its own mistakes?
blocks 25 ;; Sale 1 | Sale 25
- @t gray 25
flow
- @q Did the control work? | @y Yes > Fewer tests in January
- @n (end) More tests in January
text @never Fewer, but ==@never2 never none==
```

In October, we go in for the first time. Bear has a rule. Nobody can send a customer an invoice until the truck has left. That's a control. It's how Bear catches its own mistakes. [t] So we pick 25 sales, and for each one, we look for the shipping paper. All 25 are fine. [q] Why do we care? [y] Because if the control works, we can do fewer tests in January. [n] If it didn't, we'd have to do more. [never] But fewer doesn't mean none. [never2] We could be wrong about the risk, and any control can fail. So we always test the balances that matter. And since October isn't the end of the year, we'll go back and ask if anything has changed.

## Test the balances (balances)

```screen
strip 4
strip done 3 October
# Now test the balances themselves
table  | What we do | What we find
- @i Inventory | @i1 Watch the count on December 31 | @i2 Our counts agree with theirs
- @p Payables | @p1 Look at what Bear paid in January | @p2 Nothing is missing
- (hl@r2) @r Receivables | @r1 Ask the customers what they owe | @r2 One does not agree
--- @reply
# One customer says that it owes less
[left 54]
doc Reply from Sun Bear Sporting ;; January 14, Year 2
- @d1 Your balance | $34,000
- @d2 40 tents we sent back | (7,400)
- (total) @d3 What we owe | $26,600
[right]
list
- @is Bear never recorded the return
- @only Was it the only one? ;; @three We look, and find three more
- @fix Bear corrects all four ;; $21,000
```

[i] Now here's what you can't do in January. [i1] On December 31, Bear's people count everything in the warehouse, and we're there. We watch how they do it, and we count some of it ourselves. [i2] Our counts agree with theirs. [p] Then, in the new year, [p1] we look at what Bear paid in January, in case one of those bills belonged in December. [p2] Nothing's missing. [r] And for receivables, [r1] we write to the customers, and ask them what they owe. [r2] One of them doesn't agree. [reply] Sun Bear Sporting wrote back. [d1] Bear's books say that it owes $34,000. [d2] But it sent back 40 tents in December, [d3] so it only owes $26,600. [is] We check, and it's right. The tents came back, and nobody took them off the bill. Now here's what a good auditor asks. [only] Was it the only one? Our plan didn't have much about returns. So we change the plan. [three] We test the other returns from December, and we find three more. [fix] That's $21,000 in all, and Bear corrects it. So you don't finish planning in September. When you learn something new, you go back to it.

## Can we sign? (report)

```screen
strip 5
strip done 4 January
# Three checks before we sign
[left 50]
list ticks
- @s1 We looked at events after year-end
- @s2 Management put it in writing
- @s3 We have enough evidence
[right]
doc Independent Auditor's Report ;; Honeycomb & Hollow LLP
- @o Who | Bear Co.
- @o What | Year 1 statements
- @o1 Opinion | Present fairly
- (hl@dt2) @dt Dated | March 5, Year 2
```

It's the start of March. Can we sign? Not yet. [s1] We look at what's happened since year-end. If a customer went bankrupt in January, that may tell us something about what Bear was really owed in December. [s2] Bear's managers put what they've told us in writing, in a letter that they sign. [s3] And the partner goes back over all of it, and asks if it's enough. [o] Then we write the report. [o1] We say that the statements present fairly, in all material respects, the way Bear stands. [dt] And we date it March 5. Why that day? [dt2] Because that's when we finally had all the evidence that we needed, and that letter is part of it.

## Why January was too late (recap)

```screen
# Each step decides the next one
recap
- @r1 July | Should we do this at all?
- @r2 September | Where could the numbers be wrong?
- @r3 October | Does Bear catch its own mistakes?
- @r4 December 31 to February | Are the balances right?
- @r5 March 5 | Do we have enough to sign?
```

So why couldn't we show up in January? [r1] Because first, somebody had to ask if we should do this at all. [r2] Because the plan told us where to look. [r3] Because what we saw in October decided how much we'd have to do later. [r4] And because one of those tests only happens once, on December 31. [r5] By March 5, we could sign, since every step before it had done its job. The rest of this series takes these steps one at a time. When you're not sure where you are, come back to this list.

## One from the book (question)

Here's one from the book. The client is Grizzly Inc., and this is the firm's fourth audit of it. All four choices are things that an auditor really does. So ask yourself when each one happens, and pick the one that comes at the very start. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Even the fourth year starts with three checks
list numbers
- @p1 The client ;; Do we want to stay?
- @p2 Our independence ;; Has anything changed?
- @p3 The terms ;; Do we still agree?
--- @ok
# The other three come later
answers
- @x1 Setting materiality for the financial statements as a whole ;; Part of the strategy
- @ok Evaluating whether the firm remains independent of Grizzly
- @x2 Selecting the customer balances to confirm at year-end ;; Part of the audit plan
- @x3 Obtaining written representations from Grizzly's management ;; At the end
```

It's the fourth year, so it's easy to think that the early steps are behind us. They're not. [p1] Every year, we ask if we should keep the client, [p2] if we're still independent, [p3] and if we still agree on the terms. So a lot can stay the same, and we still have to check. [ok] Evaluating independence is the one that comes at the start. [x1] Setting materiality comes next, with the strategy. [x2] Picking which customers to write to is a detail, so it goes in the audit plan. [x3] And written representations come at the end, on the date of the report.

## Where to go next (outro)

So the next time that somebody says audit season is in January, you'll know better. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, a company needs financial statements, but it may not need an audit. We'll see what else a CPA can do, and what each one is worth to a bank. [date] See you there.
