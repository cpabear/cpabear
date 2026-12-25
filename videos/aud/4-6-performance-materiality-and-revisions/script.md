---
number: 4.6
title: Materiality 2: performance materiality, // and changing your mind
subtitle: Leave some room for what you'll never find
bear: biplane
links: Materiality: the chapter, practice questions, and a simulation
question: MCQ-AUD-00226
---

## The holes in the net (hook)

```screen
# Three small mistakes got through
[left 46]
image net 4:3 ;; A fisher on a small boat holding up a net with holes that are too large, while three small fish slip out and back into the sea
[right]
table What you missed | Too high by
- @m1 Inventory | $80,000
- @m2 Receivables | $80,000
- @m3 Equipment | $80,000
- (total) @tot Together | $240,000
```

You're auditing Grizzly Inc., a bakery. Materiality is $200,000, so you went looking for mistakes of $200,000. In every account, you tested until you were sure that there wasn't one that big. And you were right. There wasn't. But [m1] inventory was too high by $80,000, and you didn't see it. [m2] Receivables, too. [m3] And equipment. [tot] Together, that's $240,000, and your opinion says that the statements are fine. What went wrong? Every hole in your net was as big as the fish that you were trying to catch. [title] In this video, we'll make the holes smaller. And then we'll see what to do when, halfway through, the fish that matters turns out to be smaller than you thought.

## Leave a cushion (cushion)

```screen
# Test with a smaller number, and keep the rest as a cushion
stack max=200000 Materiality for the statements as a whole: $200,000
- @pm green 140000 $140,000 ;; Performance materiality, 70%
- (hatch) @cu 60000 $60,000 ;; Cushion
[left 50]
note @why The cushion is for two things ;; Mistakes that nobody corrected, and mistakes that nobody found
[right]
note @tot In total, not one at a time ;; They should not add up to more than $200,000
```

Here's the fix. [pm] We take a smaller number, say $140,000, and we plan our tests with that. It's called performance materiality. [cu] The other $60,000 is a cushion. What's it for? [why] Some mistakes we'll find, and the client won't fix them. And some, we'll never find at all, because we don't look at everything. [tot] When you add all of those together, we want it to be very unlikely that they go over $200,000. So performance materiality is always below materiality for the statements as a whole.

## How big a cushion? (how)

```screen
# The more trouble you expect, the smaller the number
stack max=200000 A client that you know well: 75%
- @g1 green 150000 $150,000
- (hatch) @g1 50000 $50,000
stack max=200000 A client with trouble: 50%
- @g2 green 100000 $100,000
- (hatch) @g2 100000 $100,000
--- @tr
# Three reasons to go lower
table Is there trouble? | At Grizzly
- @l1 Last year's audit found many misstatements | Yes
- @l2 You expect more of them this year | No
- @l3 It is your first year with this client | No
note @go So we chose 70% ;; Of $200,000, that is $140,000
```

How big should the cushion be? That's your judgment. A lot of firms land somewhere between 50 and 75%. [g1] If you know the client well, and it's usually clean, you can go near the top. [g2] If you expect trouble, you go down. [tr] What counts as trouble? [l1] Maybe last year's audit found a lot of misstatements. At Grizzly, it did. [l2] Maybe something changed, and you expect more of them this year. Not here. [l3] Or it's your first year, and you don't know the place yet. We know Grizzly pretty well. [go] So we came down a little, to 70%. Watch the direction. More trouble means a lower number, and a lower number means more work.

## Two numbers, two jobs (jobs)

```screen
# One number for the testing, and one for the end
timeline 0..12
- @s1 span green 1..8.2 Plan and test: $140,000
- @s2 10.4 At the end ;; Evaluate: $200,000
note @s3 Don't test with $200,000 ;; And don't use $140,000 to judge what is left at the end
--- @names
# Check who the client is before you pick a term
table  | AICPA, for a nonissuer | PCAOB, for an issuer
- @t2 Performance materiality | <To plan and test | <Not used
- @t3 Tolerable misstatement | <For one sample | @t4 For an account
```

So now you have two numbers, and people mix them up. [s1] Performance materiality is for planning and testing. [s2] At the end, when you ask whether everything that's left uncorrected is material, you go back to the $200,000. [s3] So don't swap them. [names] Then there are the names. Grizzly is private, so we use the AICPA's words. [t2] We plan and test with performance materiality. [t3] When we apply that to one sample, like a sample of receivables, it's called tolerable misstatement. It can be the same $140,000, or less. The PCAOB doesn't use the words performance materiality at all. [t4] For a public company, the lower number for an account is what's called tolerable misstatement. So when a question says issuer, expect that one.

## The very small ones (trivial)

```screen
# Which ones go on your list?
svg h=470
<bar data-at="m1" x="0" y="60" width="129" lines="9" class="gray" /><text data-at="m1" x="153" y="102"></text><bar data-at="m2" x="0" y="164" width="291" lines="20" class="gray" /><text data-at="m2" x="315" y="206"></text><bar data-at="m3" x="0" y="268" width="969" lines="69" class="green" /><text data-at="m3" x="993" y="310">$30,000</text><bar data-at="m4" x="0" y="372" width="1454" lines="103" class="green" /><text data-at="m4" x="1478" y="414">$45,000</text>
<text data-at="m1" x="347" y="102">$4,000</text><text data-at="m2" x="347" y="206">$9,000</text>
<path data-at="line" d="M323 44V450" stroke="var(--text)" stroke-width="4" stroke-dasharray="10 8" fill="none" /><text data-at="line" x="323" y="26" text-anchor="middle">Clearly trivial: $10,000</text>
note @sum On the list: $30,000 + $45,000 = $75,000
```

There's one more number, and it's tiny. While you're testing, you find mistakes of every size. Do you have to write all of them down? [line] No. You set an amount that's clearly trivial. For Grizzly, let's say it's $10,000. Below that, a mistake doesn't matter, even if you add up all the small ones. Now here's what we found. [m1] $4,000. It's below the line, so we leave it. [m2] $9,000, the same. [m3] $30,000 is above the line, so it goes on our list. All of it goes on, and not only the part above $10,000. [m4] And $45,000 goes on, too. [sum] So our list has $75,000 on it. Notice that both of those are far below materiality. They're still on the list, because small ones add up. You saw that in the net.

## In February, the year is over (change)

```screen
# The big customer left, and the bar gets shorter
stack max=200000 Planned in October: 5% of $4,000,000
- @o1 gray 140000 $140,000
- (hatch) @o1 60000 $60,000
stack max=200000 Now: 5% of $3,000,000
- @n1 green 105000 $105,000 ;; Performance materiality, 70%
- (hatch) @n2 45000 $45,000 ;; Cushion
- (mark) @n0 150000 $150,000
note @last Is it for good? ;; The customer is not coming back, so this is Grizzly's new normal
```

Now it's February. When we planned this audit, [o1] we thought that Grizzly would make $4,000,000. Then, in November, its biggest customer went to another bakery. The real number came in at $3,000,000. If we'd known that in October, would we have chosen a different materiality? Yes, we would. So we have to change it. That's the test. [n0] Five percent of $3,000,000 is $150,000. [n1] Performance materiality is 70% of that, so $105,000. [n2] And the cushion is $45,000. [last] But first, ask if the drop is for good. After a fire, you might leave the fire out, and use a normal year. This customer isn't coming back. A lower profit is what Grizzly looks like now.

## Is the work still enough? (enough)

```screen
# A lower number: is the work still enough?
table Account | Tested with | We need | Is it enough?
- (hl@e2) @e1 Receivables | $140,000 | $105,000 | @e2 Look again
- @f1 Inventory | $90,000 | $105,000 | @f2 Yes
buckets
- @w1 Nature ;; A better kind of evidence
- @w2 Timing ;; Closer to the end of the year
- @w3 Extent ;; More of it
```

Changing the number is the easy part. The testing that you've done was planned with the old one. [e1] For receivables, we sized our sample so that it would find $140,000. Now we need $105,000. [e2] So that sample may be too small, and we have to look at it again. [f1] We were more careful with inventory, and we used $90,000. [f2] That's still fine. For receivables, we ask three questions. [w1] Do we need a better kind of evidence? [w2] Do we need it from a time closer to the end of the year? [w3] Or do we need more of it? That's the nature, the timing, and the extent of our procedures. So when materiality goes down, the work goes up.

## Your numbers (try)

```screen
# Panda's year did not end as planned
[left 66]
table  | Planned | Actual
- @p1 Income before taxes | $6,000,000 | @p2 $5,000,000
- @p3 Materiality, 5% | $300,000 | ?
- @p4 Performance materiality, 60% | $180,000 | ?
[right]
countdown Two numbers
--- @done
# Both numbers go down together
table  | Planned | Actual
- Income before taxes | $6,000,000 | $5,000,000
- Materiality, 5% | $300,000 | @a1 **$250,000**
- Performance materiality, 60% | $180,000 | @a2 $150,000
note @a3 The cushion is $100,000 ;; And a sample planned with $180,000 needs another look
```

Try one. This is Panda, another client. [p1] We planned with income of $6,000,000. [p3] So materiality was $300,000, [p4] and we set performance materiality at 60% of that, or $180,000. [p2] Then the year ended at $5,000,000, and nothing unusual happened. What are the two new numbers? And is a sample that was planned with $180,000 still enough? [stop] Stop the video here, and work it out. [pause 8] [done] [a1] Five percent of $5,000,000 is $250,000. [a2] Sixty percent of that is $150,000. If you only changed the first one, that's an easy mistake to make. They move together. [a3] And no, that sample may not be enough. It was looking for $180,000, and now we need $150,000.

## Leave a trail (file)

```screen
# The file keeps the old number and the new one
svg h=440
<rect x="0" y="0" width="1450" height="420" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif"><text x="48" y="74" font-weight="500">Grizzly Inc., materiality</text><text class="ax" x="1000" y="74" text-anchor="end">October</text><text x="1400" y="74" text-anchor="end" font-weight="500">February</text><path class="gr" d="M48 106H1400" /><text data-at="h1" x="48" y="174">Income before taxes</text><text data-at="h1" class="ax" x="1000" y="174" text-anchor="end">$4,000,000</text><text data-at="h1" x="1400" y="174" text-anchor="end">$3,000,000</text><text data-at="h2" x="48" y="242">Materiality, 5%</text><text data-at="h2" class="ax" x="1000" y="242" text-anchor="end">$200,000</text><text data-at="h2" x="1400" y="242" text-anchor="end">$150,000</text><text data-at="h3" x="48" y="310">Performance materiality, 70%</text><text data-at="h3" class="ax" x="1000" y="310" text-anchor="end">$140,000</text><text data-at="h3" x="1400" y="310" text-anchor="end">$105,000</text><text data-at="h5" x="48" y="378">Why it changed</text><text data-at="h5" x="1400" y="378" text-anchor="end">A large customer left</text></g>
note @h6 Nothing says that the client has to approve it ;; Materiality is your judgment
```

Then you write it down. [h1] Which benchmark did you use, [h2] what's the materiality, [h3] and what's performance materiality? And say why you chose each one. When a number changes, don't erase the old one. The file keeps both, [h5] with the reason. [h6] And the client doesn't have to approve any of this. In fact, auditors usually don't share the exact amounts. If somebody knew that you were testing with $105,000, what size of mistake would they hide?

## Four numbers (recap)

```screen
# Four numbers, from the largest to the smallest
recap
- @r1 Materiality | Judge what is left at the end
- @r2 Performance materiality | Plan and test, with a cushion
- @r3 Tolerable misstatement | The same idea, for one sample
- @r4 Clearly trivial | Below it, leave it off the list
- @r5 New facts? | Change them, and check the work
```

So [r1] materiality is for the end, when you judge what's left. [r2] Performance materiality is lower, and you test with it. [r3] Tolerable misstatement takes that down to one sample, and at a public company, it's the name for the account's number, too. [r4] Clearly trivial is the tiny one, and everything above it goes on your list, in full. [r5] And if you learn something that would've changed your number in October, change it now, and check if your work is still enough.

## Four mistakes (question)

Here's one from the book. You get three amounts that the auditor set, and four mistakes that turned up. How much goes on the list? You won't need all three amounts, so decide which one matters first. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Above $20,000, all of it goes on the list
[left 40]
table Found | On the list
- @a $8,000 | -
- @b $15,000 | -
- @c $45,000 | $45,000
- @d $70,000 | $70,000
- (total) @e Total | $115,000
[right]
answers
- @x1 $0 ;; Trivial is not the same as immaterial
- @x2 $75,000 ;; Took $20,000 off each one
- @ok $115,000
- @x3 $138,000 ;; Added the trivial ones
```

The amount that you need is the clearly trivial one, $20,000. [a] $8,000 is below it. [b] So is $15,000. Leave those two out. [c] $45,000 is above it, [d] and so is $70,000. [e] Add them together, and you get $115,000. [ok] That's what goes on the list. [x1] If you said nothing, you compared each one with materiality. That comes later, for the total. [x2] If you got $75,000, you took $20,000 off each one, like a deductible. A mistake goes on the list in full. [x3] And $138,000 is all four of them. The two small ones don't belong.

## Where to go next (outro)

That's materiality, from the first number to the last one. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation about a client whose year didn't end the way the auditor planned it. [next] In the next video, we'll put numbers on the audit risk model, and see how much testing you need when a client is risky. [date] See you there.
