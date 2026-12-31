---
number: 3.3
title: Direct, parallel, phased, // or pilot: switching systems
subtitle: Four ways to replace a system, and three totals to check
bear: biplane
question: MCQ-ISC-00109
links: Change Management: the chapter, its practice questions, and a simulation
years: as recorded
---

## One weekend at a bank (hook)

```screen
# TSB, April 2018
[left 48]
note The data ;; @d Moved across successfully
note @f1 The new system ;; @f2 Started to fail at once
note @b1 Back to normal ;; @b2 In December
[right]
image @img teller 1:1 w=430
```

Over one weekend in April 2018, a British bank called {TSB|T S B} moved its customers onto a new computer system. [d] And the data got there. One of its regulators looked into all of this later, and said that the data itself moved successfully. [f1] But the new system [f2] started to fail right away. The branches, the phones, the website, and the app all had trouble. [img] {TSB|T S B} had 5.2 million customers, and a significant share of them were affected. Could it go back to the old system? The regulator called that essentially impossible. [b1] It took until December [b2] before things were normal again. And the regulators fined it {£48.65 million|forty-eight point six five million pounds}. [title] In this video, we'll look at four ways to switch systems, and what each one leaves you when something goes wrong. Then we'll check that the data really came along.

## All at once (direct)

```screen
# Direct: the old one stops, and the new one starts
svg h=336
<g data-at="old" data-fx="fade"><text x="0" y="58" style="font-size:44px">Old</text><bar x="170" y="6" width="745" height="76" class="gray" /></g>
<g data-at="sw" data-fx="fade"><path class="gr" d="M930 0V270" /><text x="930" y="322" class="ax" text-anchor="middle">Monday, 8 a.m.</text></g>
<g data-at="new" data-fx="fade"><text x="0" y="194" style="font-size:44px">New</text><bar x="945" y="142" width="735" height="76" class="green" /></g>
[left 50]
note @cheap Lowest cost ;; One system, one weekend
[right]
note @risk Highest risk ;; Nothing to fall back on
```

Bear Co. is replacing its billing system, and it has the same choice to make. The first way is a direct cutover. [old] On Friday evening, the old system shuts down. [sw] And on Monday morning, [new] everybody's on the new one. [cheap] It's the cheapest way. You only ever pay for one system, and nobody does their work twice. [risk] But if the new one fails on Monday, what do you do? The old one's gone. That's the highest risk of the four. {TSB|T S B} moved most of its data in one go, too.

## Both at once (parallel)

```screen
# Parallel: run both, and compare them
svg h=336
<g data-at="old2" data-fx="fade"><text x="0" y="58" style="font-size:44px">Old</text><bar x="170" y="6" width="1060" height="76" class="gray" /></g>
<g data-at="new2" data-fx="fade"><text x="0" y="194" style="font-size:44px">New</text><bar x="620" y="142" width="1060" height="76" class="green" /></g>
<g data-at="both" data-fx="fade"><path class="gr" d="M605 0V270M1245 0V270" /><text x="925" y="322" class="ax" text-anchor="middle">Three months, both running</text></g>
[left 66]
table tight Billed | Old | New | Difference
- @oct October | $318,420 | @oct2 $318,420 | @oct3 $0
- @nov (hl@why) November | $322,905 | @nov2 $322,150 | @nov3 $755
[right]
note @low Lowest risk ;; @high Highest cost
```

The second way is the most careful. It's a parallel conversion. [old2] The old system keeps running, [new2] the new one starts beside it, [both] and for three months, every bill goes through both. Why would anybody pay for that? [oct] [oct2] Because you can compare them. In October, they agree, [oct3] to the dollar. [nov] [nov2] In November, they don't. [nov3] The new one is $755 short. [why] So something's wrong, and you've found out while the old one is still doing the real work. [low] That's the lowest risk of the four. [high] It's also the highest cost, because the billing clerks are doing everything twice.

## One place first (pilot)

```screen
# Pilot: one place goes first
svg h=350
<text x="0" y="44" style="font-size:44px">Denver</text><bar x="300" y="0" width="325" height="60" class="gray" />
<g data-at="p1" data-fx="fade"><bar x="640" y="0" width="1040" height="60" class="green" /></g>
<text x="0" y="140" style="font-size:44px">Austin</text><bar x="300" y="96" width="875" height="60" class="gray" />
<g data-at="p2" data-fx="fade"><bar x="1190" y="96" width="490" height="60" class="green" /></g>
<text x="0" y="236" style="font-size:44px">Tampa</text><bar x="300" y="192" width="875" height="60" class="gray" />
<g data-at="p2+0.2" data-fx="fade"><bar x="1190" y="192" width="490" height="60" class="green" /></g>
<text x="0" y="332" style="font-size:44px">Boston</text><bar x="300" y="288" width="875" height="60" class="gray" />
<g data-at="p2+0.4" data-fx="fade"><bar x="1190" y="288" width="490" height="60" class="green" /></g>
[left 50]
note @pgood If it fails ;; It fails in Denver only
[right]
note @pbad What could still go wrong ;; Four offices at once
```

The other two are in between. Bear Co. has four offices. [p1] In a pilot, Denver goes first, and the other three stay where they are. [pgood] If the new system falls over, it falls over in Denver, and you fix it there. [p2] Once it's working, the rest of them switch. [pbad] So what could you still miss? Denver only sends a few hundred bills. The new system might be fine with those, and choke when all four offices are on it.

## One piece at a time (phased)

```screen
# Phased: one piece goes first
svg h=350
<text x="0" y="44" style="font-size:44px">Billing</text><bar x="300" y="0" width="245" height="60" class="gray" />
<g data-at="h1" data-fx="fade"><bar x="560" y="0" width="1120" height="60" class="green" /></g>
<text x="0" y="140" style="font-size:44px">Payables</text><bar x="300" y="96" width="525" height="60" class="gray" />
<g data-at="h2" data-fx="fade"><bar x="840" y="96" width="840" height="60" class="green" /></g>
<text x="0" y="236" style="font-size:44px">Inventory</text><bar x="300" y="192" width="805" height="60" class="gray" />
<g data-at="h3" data-fx="fade"><bar x="1120" y="192" width="560" height="60" class="green" /></g>
<text x="0" y="332" style="font-size:44px">Ledger</text><bar x="300" y="288" width="1085" height="60" class="gray" />
<g data-at="h4" data-fx="fade"><bar x="1400" y="288" width="280" height="60" class="green" /></g>
[left 50]
note @hgood If it fails ;; Only one piece is affected
[right]
note @hbad In the meantime ;; Old and new have to connect
```

A phased conversion looks a lot like that, so watch what's on the left now. It isn't offices anymore. It's parts of the system. [h1] Everybody at Bear Co. gets the new billing first. [h2] A few months later, everybody gets payables, [h3] and then inventory, [h4] and then the ledger. [hgood] Each step is small enough to handle. But for a year, the new billing has to pass its numbers [hbad] to the old ledger, and somebody has to build that. So a pilot is one place, with the whole system. Phased is every place, with one piece.

## What you pay, and what you risk (trade)

```screen
# The less you spend, the more you risk
svg h=560
<g data-at="ax1" data-fx="fade"><path d="M260 0V480" fill="none" stroke="var(--quiet)" stroke-width="3" /><text x="230" y="44" class="ax" text-anchor="end">More risk</text><text x="230" y="470" class="ax" text-anchor="end">Less risk</text></g>
<g data-at="ax2" data-fx="fade"><path d="M260 480H1680" fill="none" stroke="var(--quiet)" stroke-width="3" /><text x="260" y="540" class="ax">Less cost</text><text x="1680" y="540" class="ax" text-anchor="end">More cost</text></g>
<rect data-at="rooms" data-fx="sweep" x="400" y="59" width="126" height="20" fill="var(--marker)" />
<g data-at="dd" data-fx="fade" data-hide="1"><circle cx="360" cy="60" r="20" fill="var(--green)" /><text x="402" y="75" style="font-size:44px">Direct</text></g>
<rect data-at="bear" data-fx="sweep" x="1400" y="399" width="160" height="20" fill="var(--marker)" />
<g data-at="pp" data-fx="fade" data-hide="1"><circle cx="1360" cy="400" r="20" fill="var(--green)" /><text x="1402" y="415" style="font-size:44px">Parallel</text></g>
<g data-at="mm" data-fx="fade" data-hide="1"><circle cx="820" cy="230" r="20" fill="var(--green)" /><text x="862" y="245" style="font-size:44px">Pilot and phased</text></g>
```

So put all four on one picture. [ax1] Up is more risk, [ax2] and to the right is more cost. [dd] Direct is up here. It's cheap, and it's scary. [pp] Parallel is down here. It's safe, and it's expensive. [mm] And pilot and phased are both in the middle. Which one should Bear Co. pick for billing? [pause 1.5] It could go either way, but every sale that it reports starts with one of those bills. When the financial statements depend on a system, [bear] it's easy to see why a company would pay for parallel. For the software that books the meeting rooms, [rooms] you'd probably just switch.

## Which one is it? (which)

```screen
# Which way is this?
[left 68]
table What the company does | <The approach
- @w1 One of 40 stores tries it for two months | <@w1b! Pilot
- @w2 Payroll runs in both systems, and they compare | <@w2b! Parallel
- @w3 Purchasing in spring, and the ledger in fall | <@w3b! Phased
- @w4 The old one is switched off on Sunday night | <@w4b! Direct
[right]
image sql-table-join 1:1 w=370
```

Let's try a few. You say it before I do. [w1] A chain has 40 stores, and one of them tries the new system for two months. [pause 1.5] [w1b] That's a pilot. [w2] Payroll gets run in both systems, and somebody compares every check. [pause 1.5] [w2b] Parallel. [w3] Purchasing goes live in the spring, and the ledger in the fall. [pause 1.5] [w3b] That's phased. [w4] And the old one gets switched off on Sunday night. [pause 1] [w4b] That's direct.

## Did the data come along? (totals)

```screen
# 4,800 open invoices, before and after
[left 62]
table Added up | Old system | New system
- @c1 Invoices | 4,800 | @c1b 4,800
- @c2 Dollars | $2,150,000 | @c2b $2,150,000
- @c3 (hl@bad) Customer numbers | 231,648,210 | @c3b! 231,648,930
[right]
note @m1 If the count differs ;; One was lost, or doubled
note @m2 If the dollars differ ;; An amount changed
note @m3 If the hash total differs ;; A customer number changed
image tracker 1:1 w=280
```

Whichever way you go, the old data has to move into the new system. First, you clean it up. There's no point in moving customers who left ten years ago. Then you move it, and prove that it got there. [c1] Bear Co. has 4,800 unpaid invoices, so count them on both sides. [c1b] 4,800, and 4,800. [m1] If that were off, an invoice got lost, or came in twice. [c2] Now add up the dollars. [c2b] $2,150,000 on both sides. [m2] So no amount has changed. Is that enough? [pause 1.5] [c3] One more. Add up all of the customer numbers. That sum doesn't mean anything. It's only good for this. It's called a hash total. [c3b] And it's off by 720. [bad] [m3] So the invoices are all there, and the amounts are right, but at least one of them is on the wrong customer.

## Find it before you sign (fix)

```screen
# One invoice, on the wrong account
[left 50]
doc Invoice 20715 ;; $6,400
- @o Customer, old system | 48192
- (hl@diff) @n Customer, new system | 48912
[right]
list numbers
- @s1 Find it, fix it, and load it again
- @s2 The controller compares the balances, and signs
- @s3 The old data stays, but nobody can change it
- @s4 A few months later, look back
image three-gates 1:1 w=280
```

Here's what happened. [o] Invoice 20715 belonged to customer 48192. [n] In the new system, it's on customer 48912. [diff] Two digits traded places, and that's your 720. Nobody lost a dollar, but one customer is about to get a bill for $6,400 that isn't theirs. [s1] So you fix it, and run the totals again. [s2] Then the people who own the numbers, like the controller, compare the old closing balances with the new opening ones, and they sign. It shouldn't be IT. [s3] The old data gets kept, so that anybody can still look something up, but nobody can change it. [s4] And a few months later, somebody should ask if the new system does what it was bought to do. That's the post-implementation review.

## What you can fall back on (recap)

```screen
# If the new system fails, what do you have?
[left 66]
recap
- @r1 Direct | Nothing: highest risk, lowest cost
- @r2 Parallel | All of it: lowest risk, highest cost
- @r3 Pilot | Every other office
- @r4 Phased | Every other piece
- @r5 The data | A count, the dollars, and a hash total
[right]
image two-key-encryption 1:1 w=360
```

So here's one question that sorts them out. If the new system fails, what do you have left? [r1] With direct, nothing. It's the riskiest and the cheapest. [r2] With parallel, you have the whole old system, still running. That's the safest, and you pay for it. [r3] With a pilot, only one place is in trouble. [r4] With phased, only one piece is. [r5] And whichever one you pick, prove the data with a count, a dollar total, and a hash total.

## One from the book (question)

Here's one from the chapter, about a payroll system and a holiday weekend. Work out which approach it is first, and then what goes with it. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# One weekend, and the old system is off
[left 34]
note @a1 The approach ;; Direct cutover
note @a2 What is left ;; Nothing
image product-test 1:1 w=260
[right]
answers
- @ok The new system may fail with no old system to fall back on
- @x1 Payroll staff must enter every transaction in both systems at once ;; Parallel
- @x2 Some problems may surface only once the system reaches every location ;; Pilot
- @x3 Differences between the two systems' results must be reconciled ;; Parallel again
```

[a1] The old one stops, and the new one starts, all in one weekend. So that's a direct cutover. [a2] And what's left if it fails? Nothing. [ok] So the risk is that the new system fails, with no old one to go back to. [x1] Entering everything twice is what you'd pay for with parallel. [x2] Problems that only show up once every location is on it, that's a pilot. [x3] And if you're explaining differences between two systems, they're both still running, so that's parallel again.

## Where to go next (outro)

So before anybody turns the old system off, ask them what they'll do if the new one doesn't work. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on all of this. [next] In the next video, we go the other way. The changes are tiny, there are more than a dozen a day, and nobody presses a button to send them out. So where did the approval go? [date] See you there.
