---
number: 15.2
title: Contributions: conditional, unconditional, and restricted
subtitle: One question for when, and one for where
bear: piggy
question: MCQ-FAR-00727
links: Not-for-Profit Accounting: the chapter, practice questions, and simulations
---

## Three letters (hook)

```screen
# Three letters reach a children's museum
cards
- @a :mail: Panda Industries ;; We will pay you // $100,000 on March 1.
- @b :mail: The Ursa family ;; Here is $100,000 for // free school visits.
- @c :mail: Kodiak Corp. ;; $100,000, if you raise // $100,000 first.
big @q How much is revenue this year?
eq @no1 ~~$300,000~~ | @no2 ~~$100,000~~ | @ans! **$196,000**
```

In December, the Koala Children's Museum opens three letters. [a] Panda Industries promises to pay it $100,000 on March 1. [b] The Ursa family sends a check for $100,000, for free school visits. [c] And Kodiak Corp. promises $100,000, if the museum raises $100,000 of its own first. [q] So how much of that is revenue this year? [no1] It isn't all $300,000. [no2] It isn't just the $100,000 that came in cash, either. [ans] It's $196,000. [title] In this video, you'll learn the two questions that sort out any gift, and you'll take each of these letters all the way through the books.

## Two questions, two jobs (two)

```screen
# First, is it a gift at all?
cards
- @sale :ticket: A family buys tickets ;; It gets about equal value // back: an exchange
- @gift :mail: A donor sends money ;; No equal value back: // a contribution
--- @cond
# One question for when, and one for where
buckets
- @q1 Is there a condition? ;; This decides **when**
  - @c1 No: it is revenue now
  - @c2 Yes: it has to wait
- @rest Is there a restriction? ;; This decides **which class**
  - @r1 No: without donor restrictions
  - @r2 Yes: with donor restrictions
text @same The exam likes to mix the two up
```

First, make sure it's a gift. [sale] When a family buys tickets, each side gets about what it gives. That's an exchange, and it follows the same revenue rules as any business. [gift] With a contribution, the donor doesn't get equal value back. This video is about those. [cond] For a contribution, there are two questions, and they do different jobs. [q1] Is there a condition? That one decides when. [c1] Without a condition, it's revenue right away. [c2] With one, it has to wait. [rest] And is there a restriction? That one doesn't change the timing at all. It only decides which class the revenue goes in: [r1] without donor restrictions, [r2] or with. [same] The exam likes to mix the two up, so keep them apart.

## What makes a condition (condition)

```screen
# A condition takes two things
flow
- @bar Is there a barrier? ;; Something has to happen first | @bar+3 No > Revenue now
- @back Can the donor back out? ;; A right of return, or of release | @back+4 No > Revenue now
- @wait (end) Conditional: not revenue yet
--- @test
# Only one letter has a condition
table What the letter says | Barrier? | Right of release?
- @t1 Panda: "on March 1" | @t1n No | No
- @t2 Ursa: "for free school visits" | @t2n No | No
- @t3 Kodiak: "if you raise $100,000 first" | @t3y **Yes** | @t3z **Yes**
note @say How to use the money is not a barrier ;; It is a restriction.
```

A condition takes two things, and it needs both. [bar] There has to be a barrier: something the museum has to do, or something that has to happen, before it's entitled to the money. [back] And the donor has to be able to get the money back, or walk away from the promise, if it doesn't happen. [wait] If both are there, the gift is conditional, and it isn't revenue yet. [test] Now read the letters again. [t1] Panda will pay on March 1. [t1n] That's a date, and nobody has to do anything to reach it. [t2] The Ursa family's money is for free school visits. Is that a barrier? [t2n] No. [say] It says how to use the money, and that's a restriction. [t3] Kodiak's letter says "if." [t3y] Raising the match is the barrier, [t3z] and if the museum falls short, Kodiak doesn't owe it anything. That's the only conditional one.

## Panda's pledge (pledge)

```screen
# A pledge is revenue before the cash arrives
timeline 0..100 pad=200
- @dec 0 December 1 ;; Panda promises
- @ye 33 December 31 ;; Year-end
- @mar 100 March 1 ;; Panda pays
- @why span green 0..100 Implied time restriction
journal December 1, Year 1
- @dr Dr Pledges receivable | 100,000
- @al Cr Allowance for uncollectible pledges | 4,000
- @cr Cr Contributions with donor restrictions | 96,000
--- @long
# A longer wait takes a discount
stack max=100 A pledge due in more than one year
- @pv gray 80 Present value of the cash you expect ;; Contribution revenue now
- @dis green 20 Discount
buckets
- @later As time passes, the discount becomes
  - @later (v) More **contribution revenue**
  - @not (x) Not interest income
```

Take Panda's letter first. [dec] It has no condition, so it's revenue the day Panda makes the promise, [ye] even though this year ends [mar] before any cash arrives. [dr] Debit pledges receivable for the full $100,000. The museum doesn't expect to collect 4% of it. [al] So credit an allowance for $4,000, [cr] and credit contributions for the other $96,000. But look at the class. Panda never said how to use the money, so why is it with donor restrictions? Because the museum has to wait for it. [why] When the cash is due in a later period, that's an implied time restriction. Once the time passes, the restriction is released. [long] If a pledge is due in more than one year, the wait costs something, too. [pv] So record the present value of the cash you expect to collect. [dis] The rest is a discount. [later] As time goes by, it turns into more contribution revenue. [not] It isn't interest income, and the exam will offer you that.

## Kodiak's promise (promise)

```screen
# Cash that comes too early is a liability
timeline 0..100 pad=200
- @p1 0 December 1 ;; Kodiak promises
- @p2 39 February 1 ;; $40,000 arrives
- @p3 100 May 10 ;; The match is met
journal February 1, Year 2
- @a1 Dr Cash | 40,000
- @a2 Cr Refundable advance | 40,000
--- @met
# Meet the condition, and it is all revenue
journal May 10, Year 2
- @m1 Dr Refundable advance | 40,000
- @m2 Dr Pledges receivable | 60,000
- @m3 Cr Contribution revenue | 100,000
note @before Before May 10 ;; The other $60,000 is only in the notes
```

Now Kodiak's letter. [p1] On the day of the promise, the museum records nothing. No revenue, and no receivable. [p2] In February, Kodiak sends $40,000 early. The museum has the cash, but it would have to give it back if it doesn't raise the match. [a1] So debit cash, [a2] and credit a refundable advance. That's a liability, not revenue. [p3] Then on May 10, the museum reaches its $100,000. [met] The condition is met, and the whole promise counts at once. [m1] The advance isn't a liability anymore. [m2] The $60,000 that Kodiak still owes is a receivable. [m3] And all $100,000 is revenue, in Year 2. [before] What about that $60,000 before May? It isn't on the books at all. It's only in the notes, as a conditional promise.

## The Ursa family's gift (release)

```screen
# Spending the gift moves it to the other class
svg h=520
<text x="640" y="38" text-anchor="middle" style="font-weight: 500">With donor restrictions</text>
<text x="1330" y="38" text-anchor="middle" style="font-weight: 500">Without donor restrictions</text>
<path class="gr" d="M0 68H1680" fill="none" />
<g data-at="nod"><text x="0" y="136" style="font-weight: 500">Year 1</text><bar x="440" y="96" width="400" height="56" class="gray" /><text x="640" y="200" text-anchor="middle">$100,000 gift</text></g>
<text data-at="y2" x="0" y="288" style="font-weight: 500">Year 2</text><g data-at="g2"><bar x="440" y="248" width="400" height="56" class="hatch" /><text x="640" y="352" text-anchor="middle">($100,000)</text></g>
<arrow x="876" y="244" width="222" height="64" size="34" class="gray" data-at="g3" text="Released" />
<g data-at="g3"><bar x="1130" y="248" width="400" height="56" class="gray" /><bar x="1130" y="248" width="400" height="56" class="green" data-at="g3" data-fx="fade" data-hide="1" /><text x="1330" y="352" text-anchor="middle">$100,000</text></g>
<g data-at="g4"><bar x="1130" y="400" width="400" height="56" class="gray" /><text x="1330" y="504" text-anchor="middle">($100,000) school visits</text></g>
text @trap The release is **not** new revenue. The money just changes class.
--- @two
# Two special cases
buckets
- @same Spent in the same year ;; The museum may elect to skip a step
  - @s1 Reported as without donor restrictions from the start
  - @s2 Done consistently, and disclosed
- @asset For a building or equipment ;; Cash to buy it with
  - @k1 All released when the asset is **placed in service**
  - @k2 Not spread over its useful life
```

And the Ursa family's gift. [nod] There's no condition, so all $100,000 is revenue in Year 1, with donor restrictions. Don't defer it. A restriction never delays the revenue. [y2] In Year 2, the museum spends the money on school visits, just like the family asked. [g2] So $100,000 leaves this class, [g3] and goes to the other one. That's called net assets released from restrictions. [g4] The cost of the visits is over there, too, because expenses are always without donor restrictions. [trap] And the release isn't new revenue. It just moves from one class to the other. [two] There are two special cases to know. [same] If a gift comes in and gets spent in the same year, the museum can elect [s1] to report it as without donor restrictions from the start. [s2] It has to do that consistently, and disclose it. [asset] And if the gift is cash to buy a building or some equipment, [k1] the whole restriction ends on the day the asset goes into service. [k2] Unless the donor says how long to use it, you don't spread the release over the asset's life.

## When is it revenue? (sort)

```screen
# When is it revenue?
table What the museum gets | When? | Donor restrictions?
- @s1 $5,000 in cash, for anything | @a1! **Now** | @a1! **Without**
- @s2 "You are in my will" | @a2! **Not yet** |
- @s3 $5,000 for art supplies | @a3! **Now** | @a3! **With**
- @s4 A state grant that pays back what it spends | @a4! **As it spends** |
```

Try four quick ones. [s1] $5,000 in cash, to use for anything. [pause 1.5] [a1] Revenue now, without donor restrictions. [s2] A visitor says, "You're in my will." [pause 1.5] [a2] Nothing yet. A will can change. It becomes a promise after the donor dies, once the court declares the will valid. [s3] $5,000 for art supplies. [pause 1.5] [a3] Revenue now, with donor restrictions. [s4] And a state grant that pays the museum back for the costs it allows. [pause 1.5] [a4] Spending the money is the barrier, so it's revenue as the museum spends it.

## The three letters, solved (recap)

```screen
# The three letters, solved
table | Panda | Ursa | Kodiak
- @r1 Condition? | @r1p No | @r1u No | @r1k **Yes**
- @r2 Restriction? | @r2p Time | @r2u Purpose | @r2k No
- @r3 (total) Revenue this year | @r3p $96,000 | @r3u $100,000 | @r3k $0
eq @sum $96,000 + $100,000 | @sum2 **= ==@sum2 $196,000==, all with donor restrictions**
```

Let's go back to the three letters. [r1] Is there a condition? [r1p] Not for Panda, [r1u] not for the Ursa family, [r1k] but there is for Kodiak. [r2] Is there a restriction? [r2p] Panda's is time, [r2u] the Ursa family's is purpose, [r2k] and Kodiak didn't name one. [r3] So this year, that's [r3p] $96,000 from Panda, after the 4%, [r3u] $100,000 from the Ursa family, [r3k] and nothing from Kodiak. [sum] Add them up, [sum2] and there's our $196,000. All of it is with donor restrictions.

## Your turn (question)

Now you try one from the book. In December, a donor gives Polar University some cash for scholarships, and they're for next year. Ask your two questions, and keep them apart. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Revenue in Year 1, with donor restrictions
[left 48]
table fit Two questions | Polar's gift
- @q1 Is there a condition? | No
- @when So when is it revenue? | Year 1
- @q2 Is there a restriction? | Yes
- @class So which class is it? | With
[right]
answers
- @x1 As a liability, deferred... ;; Only a condition makes it wait
- @x2 As a contribution without donor restrictions ;; The donor said how to use it
- @ok As a contribution with donor restrictions
- @x3 In the notes only... ;; The cash is already here
```

[q1] Is there a condition? No, the question says so. [when] So it's revenue now, in Year 1, even though the students don't enroll until Year 2. [q2] Is there a restriction? Yes. The money is for scholarships. [class] So it goes in the class with donor restrictions, [ok] and that's the answer. In Year 2, when Polar awards the scholarships, it releases the money. Now the wrong answers. [x1] A liability is for money that Polar might have to give back, and there's no condition here. [x2] Without donor restrictions ignores what the donor said. [x3] And in the notes only? That's for a conditional promise that nobody has met yet. This is cash, and there's nothing left to meet.

## Where to go next (outro)

So ask two questions: is there a condition, and is there a restriction? [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, the gifts are time, canned food, and a free warehouse, and then a check that isn't meant for the charity at all. [date] See you there.
