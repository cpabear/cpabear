---
number: 7.4
title: Loss and // gain contingencies
subtitle: Accrue it, disclose it, or leave it out
bear: scale
question: MCQ-FAR-01201
---

## Somebody sues (hook)

```screen
# A lawsuit at Cub Entertainment
[left 54]
doc Lawsuit against Cub ;; Filed in December, Year 1
- The accident | November, Year 1
- @claim The guest wants | $2,000,000
- @law Chance of losing | Probable
- @range Likely loss | $150,000 to $450,000
- @trial The trial | Year 3
[right]
text @ask Liability at December 31:
big @ans! $150,000
```

A guest gets hurt on a ride at one of Cub Entertainment's parks, [claim] and sues Cub for $2,000,000. [law] Cub's lawyer says that a loss is probable, [range] and that it'll be somewhere between $150,000 and $450,000. [trial] But the trial isn't until Year 3. So nobody knows. [ask] It's December 31, Year 1. What does Cub put on its balance sheet? Not $2,000,000. Not zero, and not the middle of the range. [ans] $150,000. [title] In this video, you'll learn the two tests behind that number, when a note is enough, and why good news has to wait when bad news doesn't.

## What makes it a contingency (what)

```screen
# It has happened, but nobody knows how it ends
timeline 0..10 pad=170
- @cond 1 November ;; The accident
- 3 December 31
- @ver 9 Year 3 ;; The verdict
- @unk span green 1..9 The outcome is uncertain
list
- (v@a1) @q1 The lawsuit over the ride
- (x@a2) @q2 December's electric bill ;; @a2 An accrued liability, with an estimate in it
- (x@a3) @q3 A recession that might come next year ;; @a3 A risk of being in business
```

First, what counts as a contingency? Two things have to be true. [cond] Something has already happened by the balance sheet date. Here, it's the accident. [unk] And the outcome is still uncertain, [ver] until some future event settles it. Here, that's the verdict. So the lawsuit [q1] is a contingency. [a1] Now, what about December's electric bill? [q2] It hasn't come yet, so Cub has to estimate it. [a2] That's not a contingency. Cub used the power, so it owes the money. That's an ordinary accrued liability, with an estimate in it. [q3] And what if there's a recession next year, and people stop going to parks? [a3] That's not one either. Nothing has happened yet. It's just a risk of being in business, so Cub doesn't accrue it, and doesn't disclose it as a contingency.

## Two tests (grid)

```screen
# Accrue a loss only when both tests are met
svg h=590
<rect data-at="c1" data-fx="fade" x="446" y="76" width="608" height="163" rx="8" fill="var(--tint)" />
<g data-at="start+0.5" data-fx="fade">
<text x="750" y="44" text-anchor="middle" font-weight="500">Can be estimated</text><text x="1370" y="44" text-anchor="middle" font-weight="500">Cannot be estimated</text>
<path class="gr" d="M0 70H1680M0 245H1680M0 420H1680M440 0V560M1060 0V420" fill="none" /></g>
<text data-at="prob" x="0" y="150" font-weight="500">Probable</text>
<text data-at="prob" class="ax" x="0" y="198">Likely to occur</text>
<text data-at="reas" x="0" y="325" font-weight="500">Reasonably possible</text>
<text data-at="reas" class="ax" x="0" y="373">In between</text>
<text data-at="remote" x="0" y="500" font-weight="500">Remote</text>
<text data-at="remote" class="ax" x="0" y="548">Only a slight chance</text>
<text data-at="c1" x="750" y="150" text-anchor="middle" font-weight="500">Accrue it</text>
<text data-at="c1" x="750" y="198" text-anchor="middle">Debit a loss, credit a liability</text>
<text data-at="c2" x="1370" y="150" text-anchor="middle" font-weight="500">Disclose it</text>
<text data-at="c2" x="1370" y="198" text-anchor="middle">Say there is no estimate</text>
<text data-at="c3" x="750" y="325" text-anchor="middle" font-weight="500">Disclose it</text>
<text data-at="c3" x="750" y="373" text-anchor="middle">Give the amount or the range</text>
<text data-at="c3" x="1370" y="325" text-anchor="middle" font-weight="500">Disclose it</text>
<text data-at="c3" x="1370" y="373" text-anchor="middle">Say there is no estimate</text>
<text data-at="c5" x="1060" y="500" text-anchor="middle" font-weight="500">Usually nothing</text>
<text data-at="c6" x="1060" y="548" text-anchor="middle">Except a guarantee of someone else's debt</text>
```

Now take a loss, and ask two questions. How likely is it? And can you estimate it? [prob] Probable means it's likely to happen. The standard doesn't give a percentage, so don't go looking for 50%. [remote] Remote is the other end. There's only a slight chance. [reas] And reasonably possible is everything in between. [c1] If a loss is probable, and you can estimate it, accrue it. Debit a loss, and credit a liability. That's the only box here where a loss gets recorded. [c2] If it's probable, but you can't estimate it, disclose it, and say that no estimate can be made. [c3] If it's only reasonably possible, disclose it too, with the amount or the range, and don't record anything. [c5] And if it's remote, you usually do nothing at all. [c6] There's one exception, a guarantee of somebody else's debt. That's always disclosed, and it's in the next video.

## Which number? (range)

```screen
# With no best estimate, take the low end
timeline 100..500 pad=60
- @low 150 ==@low $150,000== ;; Accrue this
- @mid 300 $300,000 ;; Not the middle
- 450 $450,000
- @more span gray 150..450 Disclose: up to $300,000 more
journal December 31, Year 1
- @dr Dr Litigation loss | 150,000
- @cr Cr Litigation liability | 150,000
--- @what
# Listen for a best estimate
table fit What the lawyer says | Accrue | Disclose
- @l1 $150,000 to $450,000, // and no number is better | $150,000 | Up to $300,000 more
- @l2 $150,000 to $450,000, // and $250,000 is most likely | @l2b $250,000 | @l2c Up to $200,000 more
- @l3 It is too early to say | @l3b $0 | @l3b The case, and why // there is no number
```

Cub's loss is probable, and it can be estimated, but the estimate is a range. So which number goes in the entry? If one amount is a better estimate than the others, use that one. Here, the lawyer can't pick one. [low] So accrue the low end, $150,000. [mid] Not the middle. $300,000 looks reasonable, but nobody said it was likely, so leave it alone. [more] The rest goes in the notes. The loss could be up to $300,000 more. [dr] Debit litigation loss, $150,000, [cr] and credit litigation liability. And the $2,000,000? That's what the guest is asking for. It isn't an estimate of anything. [what] So listen to what the lawyer says. [l1] No best number, so accrue the low end. [l2] But suppose the lawyer says that $250,000 is the most likely. [l2b] Then accrue $250,000, [l2c] and disclose up to $200,000 more. [l3] And suppose the lawyer says that Cub will probably lose, but it's too early to say how much. [l3b] Now there's nothing to record. It all goes in the notes.

## News after year-end (after)

```screen
# What counts is when it happened
timeline 0..9 pad=150
- @acc 1 November ;; The accident
- 2.6 Dec 31 ;; Year-end
- @set 4.8 Feb 10 ;; Case settled: // $220,000
- @iss 6.4 March 1 ;; Statements // issued
- @late 8.4 August ;; Case settled: // $220,000
- @win span green 2.6..6.4 Use what you learn
list
- @r1 Settled in February: accrue **$220,000 in Year 1**
- @r2 Settled in August: the extra **$70,000 is a Year 2 loss**
- @r3 A new accident in January: **nothing accrued in Year 1** ;; @r3b Disclose it if leaving it out would mislead
```

The books don't close on December 31. It can be weeks before the statements are issued, and news keeps coming in. [acc] The accident was in November, before year-end. [win] So until the statements are issued, Cub uses anything it learns about it. [set] Say the case settles on February 10 for $220,000. [r1] That's the best evidence there is, so Cub accrues $220,000 in Year 1, and not $150,000. [iss] Once the statements are out, that window is closed. [late] If the case settles in August instead, [r2] Year 1 stays the way it is, and the extra $70,000 is a loss in Year 2, as a change in estimate. [r3] And what if there's another accident, in January? It happened after year-end, so none of it belongs in Year 1's numbers. [r3b] Cub discloses it only if leaving it out would be misleading. So don't look at when the lawsuit was filed, or when the letter came. Look at when the event happened.

## Money coming in (gains)

```screen
# Insurance does not shrink the liability
text @pol The policy pays everything above **$50,000**
[left 50]
table @two fit Balance sheet | Year 1
- @rec Insurance receivable | $100,000
- @lia Litigation liability | $150,000
[right]
table fit Income statement | Year 1
- @loss Litigation loss | $150,000
- @cov Insurance recovery | (100,000)
- @net (double) Net loss | $50,000
[full]
text @when Record the recovery when it is **probable**, but never more than the loss
--- @gain
# A gain waits until it is realized
timeline 0..11 pad=120
- @g1 1 December, Year 1 ;; Cub will // probably win
- @g2 4.5 Year 2 ;; A jury agrees, and the // other side appeals
- @g3 8 Year 3 ;; The judgment // is final
- @note span gray 1..8 In the notes, at most
- @g3 span green 8..11 Record $300,000
note @why Losses early, gains late ;; Recorded too early, a gain may be income that never comes.
```

What if Cub has insurance? [pol] Say the policy covers everything above a $50,000 deductible, and the insurer has accepted the claim. It's tempting to show a liability of just $50,000. Don't. [two] The insurer owes Cub, and Cub owes the guest. Those are two different parties, so they stay in two places. [rec] There's an asset of $100,000, [lia] and a liability of $150,000. The income statement is where they can meet. [loss] The loss is $150,000, [cov] less the $100,000 of insurance, [net] so Cub is out $50,000. [when] Record the insurance when it's probable, but never for more than the loss that's on the books. Anything above that would be a gain. [gain] And gains have a rule of their own. Cub is also suing the company that built one of its rides, for $300,000. [g1] The lawyer says that Cub will probably win. If that were a loss, Cub would accrue it. But it's a gain, [note] so all Cub can do is mention it in the notes, with care. [g2] Say a jury agrees with Cub, and the other side appeals. Still nothing. [g3] The gain is recorded when it's realized. That's when the judgment is final, or there's a settlement. [why] It isn't fair, but it's careful. Record a gain too early, and you might report income that never comes.

## Sort Cub's letters (recap)

```screen
# Five letters on Cub's desk
table What the lawyer writes | What Cub does
- @p1 Probable: $150,000 to $450,000 | @r1! **Accrue $150,000**, disclose the rest
- @p2 Reasonably possible: $60,000 | @r2! **Disclose** it, with the amount
- @p3 Remote: $900,000 | @r3! **Nothing**
- @p4 Probable that Cub wins $300,000 | @r4! **Disclose** it at most
- @p5 A ride might break down next year | @r5! **Nothing**
```

Let's see if you can do it. Cub has five letters from its lawyer. Say what you'd do with each one before I do. [p1] A loss is probable, between $150,000 and $450,000, and there's no best estimate. [pause 1.5] [r1] Accrue the low end, and disclose the rest. [p2] A loss of $60,000 is reasonably possible. [pause 1.5] [r2] Disclose it, and record nothing. [p3] A claim for $900,000, and the chance of losing is remote. [pause 1.5] [r3] Nothing. A big number doesn't change that. [p4] Cub is suing somebody else, and it'll probably win $300,000. [pause 1.5] [r4] It can disclose that, carefully. It can't record it. [p5] And a ride might break down next year. [pause 1.5] [r5] Nothing. It hasn't happened.

## Your turn (question)

Now you try one from the book. Bear Co. has four lawsuits, and the question tells you what its lawyer thinks of each one. Put every suit through the two tests, and find the one that passes both. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Bear accrues $80,000 on the first suit
[left 52]
table fit Suit | Probable? | Estimate? | Accrue
- @a First | @a1 Yes | @a2 Yes | @ok **$80,000**
- @b Second | @b1 No | Yes | 0
- @c Third | Yes | @c1 No | 0
- @d Fourth | @d1 No | | 0
[right]
answers
- @ok A loss is probable, with a range...
- @x1 A loss is reasonably possible... ;; Disclose it, with the $120,000
- @x2 A loss is probable, but no amount... ;; Disclose it, with no estimate
- @x3 A loss is remote... ;; Usually nothing
```

Take them one at a time. [a] For the first suit, [a1] a loss is probable. [a2] There's a range, and a range counts as an estimate. So it passes both tests. [ok] There's no best number in it, so Bear accrues the low end, $80,000, and discloses up to $120,000 more. [b] The second suit has a good estimate, [b1] but the loss is only reasonably possible. It fails the first test. [x1] So Bear discloses it, and records nothing. [c] In the third, the loss is probable, [c1] but nobody can put a number on it, so it fails the second test. [x2] Bear discloses that one, too, and says there's no estimate. [d] And the fourth [d1] is remote. [x3] The $2,000,000 is only what the plaintiff wants, so don't let the size of it worry you. Usually, Bear doesn't even disclose it.

## Where to go next (outro)

So with a loss, ask how likely, and then ask how much. With a gain, wait. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll look at promises: the ones you usually don't record, and the ones you record even when you'll probably never pay. [date] See you there.
