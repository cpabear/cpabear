---
number: 13.3
title: Subsequent events
subtitle: The year is over, but the statements are not out yet
bear: coffee
links: Subsequent Events: the chapter, practice questions, and simulations
---

## Two bankruptcies in one week (hook)

```screen
# Kodiak Corp. loses two customers in January
cards
- @a :store: Customer A ;; Owes $50,000 // Bankrupt on January 20
- @b :store: Customer B ;; Owes $50,000 // Bankrupt on January 20
big @q Which one changes last year's statements?
list plain
- @ans! [g:Only Customer A]
```

Kodiak Corp.'s year ended on December 31, but its statements won't be out until March. In between, it gets some bad news. [a] A customer that owes it $50,000 files for bankruptcy. [b] On the same day, so does another one, and it owes $50,000, too. [q] Same amount, same date. But only one of them changes the numbers for the year that just ended. [ans] It's Customer A. And nothing you've seen so far can tell you why. [title] In this video, you'll learn the one question that sorts these events, and the few places where it doesn't work.

## The window after year-end (window)

```screen
# The window closes at two different times
timeline 0..10 pad=170
- @year 0 December 31 ;; Year-end
- @other span row=2 gray 0..6 Most other companies
- @sec span row=1 green 0..10 SEC filers
- @ready 6 February 20 ;; Available to be issued
- @out 10 March 1 ;; Issued
small @means Available to be issued: complete under GAAP, with every approval
text @ex An event on February 25 counts **only for the SEC filer**
small @disclose The others also disclose the date they used
```

These are called subsequent events, and they only count if they happen inside a window. [year] It opens at year-end. When does it close? That depends on the company. [sec] For one that files with the SEC, it stays open until the statements are [out] issued. For Kodiak, that's March 1. [other] For most other companies, it closes earlier, when the statements are [ready] available to be issued. [means] That means they're complete, they follow GAAP, and everyone who has to approve them has approved them. [ex] So say that something happens on February 25. If Kodiak files with the SEC, it counts. If it doesn't, the window closed on February 20. [disclose] And a company that isn't an SEC filer has to say which date it used.

## Did it exist at year-end? (test)

```screen
# Did the cause exist at year-end?
svg h=500
<g data-at="start+0.5" data-fx="fade"><rect x="760" y="66" width="600" height="414" style="fill:var(--track);opacity:0.55" /><path d="M760 66V480M1360 66V480" fill="none" stroke-dasharray="14 12" style="stroke:var(--text);stroke-width:4" /><text x="760" y="36" text-anchor="middle" font-weight="600">December 31</text><text x="1360" y="36" text-anchor="middle" font-weight="600">Issued March 1</text></g>
<g data-at="a"><text x="0" y="204" font-weight="600">Customer A</text></g>
<g data-at="abar" data-fx="grow" data-d="0.8" style="transform-box:fill-box;transform-origin:left center"><rect x="330" y="160" width="630" height="64" rx="10" style="fill:var(--tint)" /></g>
<g data-at="abar" data-fx="fade"><text x="330" y="142">Losses since September</text></g>
<g data-at="aend" data-fx="fade"><circle cx="960" cy="192" r="13" style="fill:var(--text)" /><text x="990" y="205">Bankrupt</text></g>
<g data-at="ares" data-hide="1"><text x="1470" y="205" font-weight="600">Adjust</text></g>
<g data-at="b"><text x="0" y="394" font-weight="600">Customer B</text></g>
<g data-at="bbar" data-fx="grow" data-d="0.8" style="transform-box:fill-box;transform-origin:left center"><rect x="870" y="350" width="90" height="64" rx="10" style="fill:var(--line)" /></g>
<g data-at="bbar" data-fx="fade"><text x="870" y="332">Fire</text></g>
<g data-at="bend" data-fx="fade"><circle cx="960" cy="382" r="13" style="fill:var(--text)" /><text x="990" y="395">Bankrupt</text></g>
<g data-at="bres" data-hide="1"><text x="1470" y="395" font-weight="600">Disclose</text></g>
--- @names
# Two types, and two things to do
buckets
- @t1 Recognized (Type I) ;; The cause existed at year-end
  - @t1b **Adjust** the statements
- @t2 Nonrecognized (Type II) ;; The cause came later
  - @t2b **Disclose** it, if leaving it out would mislead the reader
note @why The balance sheet is a picture of December 31 ;; Later news can make it sharper, but it cannot change that day
```

Now for the question that does the work. Did the cause exist at year-end? Let's go back to the two customers. [a] Look at why Customer A failed. [abar] It had been losing money since September. [aend] The bankruptcy came in January, but the trouble was there on December 31. That $50,000 was already a bad receivable. Kodiak just didn't know it yet. [ares] So it adjusts the Year 1 numbers. [b] Customer B was healthy on December 31. [bbar] Then its building burned down in January, [bend] and that's what put it under. [bres] On December 31, that receivable was good. So Kodiak leaves the numbers alone, and discloses what happened. [names] Each type has a name. [t1] The first is a recognized event, or Type {I|one}. [t1b] Adjust for it. [t2] The second is a nonrecognized event, or Type {II|two}. [t2b] Don't adjust. Disclose it, if the statements would mislead someone without it. [why] Think of the balance sheet as a picture taken on December 31. News that comes later can make the picture sharper. It can't change what was there that day.

## The lawsuit that settles (lawsuit)

```screen
# A settlement in February belongs in Year 1
stack max=85000 Kodiak's liability for the lawsuit: $85,000
- @acc gray 60000 $60,000 ;; Already accrued at year-end
- @more green 25000 $25,000 ;; Add this
journal December 31, Year 1
- @j1 Dr Loss from litigation | 25,000
- @j2 Cr Estimated liability | 25,000
--- @trap
# The injury decides, not the lawsuit
timeline 0..4 pad=60
- @trap span gray 0..2 Year 1
- @trap+2 1.2 December ;; A customer is hurt
- @trap+5 2.8 January ;; The customer sues
text @still Still a **Year 1** loss
```

Here's a classic one: a lawsuit. A customer got hurt in October, and sued. [acc] At year-end, Kodiak accrued $60,000, its best estimate. Then in February, it settles for $85,000. [more] That's $25,000 more. The injury happened in Year 1, so the cause existed at year-end, and the settlement is just a better measure of it. So Kodiak adjusts Year 1. [j1] Debit the loss for the $25,000, [j2] and credit the liability. Now the balance sheet shows $85,000. So read what the question wants: the adjustment, or the balance. [trap] And watch the dates. If the injury was in December, and the customer doesn't sue until January, [still] it still belongs in Year 1. What matters is when the injury happened.

## What a disclosure says (disclose)

```screen
# No entry, but a note
[left 54]
doc Note 12 ;; Subsequent event
- @fire On January 25, Year 2,
- @fire+0.1 (hl@nature) a fire destroyed our warehouse.
- @fire+0.2 We estimate an uninsured loss of
- @fire+0.3 (hl@amount) approximately $2,000,000.
[right]
list plain
- @nature **What happened**
- @amount **What it may cost** ;; Or that it cannot be estimated
- @pro **Pro forma data** ;; Only for a very big event
- @side Shown as of December 31, // next to the real balance sheet
```

What about an event that you only disclose? Say that a fire destroys Kodiak's main warehouse on January 25, and it had no insurance. The building was still standing on December 31, so there's no entry. [fire] There's a note. It says two things: [nature] what happened, [amount] and about how much it'll cost, or that nobody can estimate it yet. [pro] Once in a while, an event is so big that words aren't enough, like a bond issue that doubles the company's debt. Then the note may show pro forma numbers, too. [side] That's the balance sheet as if the event had happened on December 31. It goes next to the real one. It doesn't replace it.

## Adjust or disclose? (sort)

```screen
# Adjust, or only disclose?
table It happens in February | What to do
- @s1 The company buys a competitor | @m1! **Disclose**
- @s2 It finds a fraud from last summer | @m2! **Adjust**
- @s3 Its investments fall in value | @m3! **Disclose**
- @s4 Inventory sells for less than cost, // and its price had dropped by year-end | @m4! **Adjust**
```

Try a few. Say adjust or disclose before I do. All of these happen in February. [s1] Kodiak buys a competitor. [pause 1.5] [m1] Disclose. That's a new transaction. [s2] It finds out about a fraud that took place last summer. [pause 1.5] [m2] Adjust. The fraud was already in the Year 1 numbers. [s3] The market falls, and its investments fall with it. [pause 1.5] [m3] Disclose. On December 31, they were worth what they were worth. [s4] And it sells some inventory for less than cost, because the price had already dropped by year-end. [pause 1.5] [m4] Adjust. That sale is evidence of the inventory's net realizable value on December 31.

## Where the question doesn't work (exceptions)

```screen
# Two kinds that wait for Year 2
buckets
- @gain A lawsuit Kodiak **wins** ;; It sued a competitor in Year 1
  - @g1 Settled in February for $300,000
  - @g2 A gain waits until it is **realized**
- @tax Income taxes ;; A dispute settles, or the rate changes
  - @x1 Measured with the law and the facts at December 31
  - @x2 The change goes in **Year 2**
--- @divs
# Dividends declared after year-end
table | The balance sheet | Earnings per share
- @cash Cash dividend | @cash No liability | @cash No change
- @stock Stock dividend or split | @stock No change | @eps **Use the new share count**
eq @e1 $330,000 ÷ 100,000 = $3.30 | @e2 becomes **$330,000 ÷ 110,000 = $3.00**
```

Now the places where that question gives the wrong answer. [gain] The first is a gain. Kodiak sued a competitor in Year 1, [g1] and in February, the competitor agrees to pay $300,000. The case existed at year-end, but this is a gain contingency. [g2] It has to wait until it's realized, and that's in Year 2. So if you're the one paying, adjust. If you're the one collecting, only disclose. [tax] The second is income tax. Say that a tax dispute settles in January, or a new tax rate becomes law. [x1] Deferred taxes and tax positions use the law and the facts as of December 31. [x2] So the change goes in Year 2, and you disclose it if it's significant. [divs] And then there are dividends. [cash] A cash dividend declared in January isn't a liability on December 31, because nobody had declared it yet. [stock] A stock dividend isn't in the balance sheet either. [eps] But it does change one number in the Year 1 statements: earnings per share. [e1] Say that Kodiak earned $330,000, and had 100,000 shares. That's $3.30 a share. [e2] After a 10% stock dividend in January, there are 110,000 shares, and nothing new came into the company. So Year 1 reports $3.00.

## The whole thing on one screen (recap)

```screen
# Two questions, in order
flow
- @q1 Did it happen before the window closed? | @a1 No > Leave it out // of this year | Yes
- @q2 Did the cause exist at year-end? | @a2 Yes > **Adjust**
- @end2 (end) Disclose, if leaving it out would mislead
small @ex Never adjust for a gain or for income taxes. A stock dividend changes earnings per share.
```

Here's all of it on one screen. [q1] First, did it happen before the window closed? [a1] If it didn't, it isn't part of these statements. [q2] Then, did the cause exist at year-end? [a2] If it did, adjust. [end2] If it didn't, disclose it, when leaving it out would mislead someone. [ex] And remember the exceptions: gains and income taxes wait for Year 2, and a stock dividend changes earnings per share.

## Your turn (question)

Now you try one from the book. Grizzly Inc. has four events in February, and only one of them goes in the Year 1 numbers. For each one, ask when the cause arose. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which cause was there on December 31?
[left 42]
table The cause | <When
- @c1 New bonds | < February
- @c2 A product injury | < **Year 1**
- @c3 The market fell | < February
- @c4 A fire | < February
[right]
answers
- @c1 The issuance of bonds to... ;; A new transaction
- @c2 The settlement of a lawsuit over... ;; The injury happened in Year 1
- @c3 A decline in the fair value... ;; New market conditions
- @c4 A customer's bankruptcy caused... ;; The fire came after year-end
```

Find the cause behind each one. [c1] The bonds are brand new in February. Disclose them if they're material. [c2] The lawsuit settled in February, too, but it's about an injury in Year 1. That existed on December 31, so Grizzly adjusts its accrual to the settlement. That's the answer. [c3] The investments fell because the market fell, and that happened after year-end. They stay at their December 31 fair value. [c4] And the customer is our Customer B all over again. It could pay on December 31, and then its warehouse burned down in February. So Grizzly leaves its receivables alone.

## Where to go next (outro)

That's subsequent events. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation with a set of events to sort. [next] In the next video, we'll ask what fair value really means, when the same asset sells for two different prices. [date] See you there.
