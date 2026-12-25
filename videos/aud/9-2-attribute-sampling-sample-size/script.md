---
number: 9.2
title: Attribute sampling 1: // how many items to test
subtitle: Three judgments that set the size of the sample
bear: checklist
links: Sampling for Tests of Controls: the chapter, practice questions, and simulations
---

## Ten times as many (hook)

```screen
# If you test 59 here, how many do you test there?
svg h=430
<g data-at="p"><text x="0" y="36" font-weight="500">Polar Inc.</text><bar x="0" y="62" width="168" class="gray" /><text x="0" y="186">4,000 purchase orders</text><text x="620" y="186">Test 59</text></g>
<g data-at="g"><text x="0" y="278" font-weight="500">Grizzly Industries</text><bar x="0" y="304" width="1680" class="gray" /><text x="0" y="428">40,000 purchase orders</text><text data-at="ask" x="620" y="428">Test how many?</text></g>
```

[p] Polar Inc. issued 4,000 purchase orders this year. [g] Grizzly Industries issued 40,000, ten times as many. You want to test the same control at both of them: did a manager approve each order? Let's say that you need 59 orders at Polar. [ask] So how many do you need at Grizzly? Most people say 590, or at least a few hundred. They're not even close. [title] In this video, you'll learn the three things that set the size of a sample, and which way each one pushes. And by the end, you'll have the number for Grizzly.

## Yes or no (deviation)

```screen
# First, decide what counts as a failure
[left 54]
doc Purchase order ;; Polar Inc.
- @l1 Office chairs | $2,400
- @l2 Ordered by | R. Sloth
- @l3 (hl@dev) Approved by | None
[right]
note @dev A deviation ;; The control did not happen
note @cnt It counts once ;; The dollars do not matter
note @att Attribute sampling ;; Every order is a yes or a no
```

Before you count anything, decide what a failure looks like. Polar has a simple rule. A manager approves every purchase order. [l1] Here's one for some office chairs. [l2] Somebody ordered them, [l3] and nobody approved it. [dev] That's called a deviation. The control was supposed to happen, and it didn't. [cnt] And it counts once. It doesn't matter if the order was for $24 or $24,000, because you're not adding up dollars. You're asking how often the control fails. [att] Every order is a yes or a no, and that's what makes this attribute sampling.

## How much can you live with? (tolerable)

```screen
# The more you rely on it, the less you can tolerate
table You plan to rely on it | ==@tdr Failures you can tolerate== | Your sample
- @a A lot | @a1 Very few | @a2 Larger
- @b A little | @b1 A few more | @b2 Smaller
- @c Not at all | @c1 Any number | @c2 No test
```

Now for the first of the three. No control is perfect. People forget. So before you pick a single order, decide how often this control could fail, and you'd still be willing to rely on it. [tdr] That's the tolerable deviation rate. [a] Say that you plan to lean on this control, and do a lot less testing later because of it. Then it has to work nearly every time. [a1] You can only tolerate a few failures, [a2] and you need a larger sample to show that there aren't more. [b] If you're only leaning on it a little, [b1] you can live with a few more, [b2] and a smaller sample will do. [c] And if you don't plan to rely on it at all, [c1] [c2] don't test it. You'd be proving something that you're not going to use.

## The other two (plan)

```screen
# Three judgments, before you pick anything
cards
- @t :target: 5% ;; Tolerable deviation rate
- @e :binoculars: None ;; Expected deviation rate
- @c :shield-check: 95% ;; @conf Confidence level
note @two Two different 5%s ;; One is how often it fails, and one is how often you are wrong
```

[t] At Polar, let's say that you can tolerate 5%. [e] The second one is the expected deviation rate. How often do you think that it really fails? Maybe you tested the same control last year, and it was clean. So let's say none. [c] The third one is confidence. In the last video, we talked about the risk of overreliance, where the sample says that a control works, and it doesn't. If you'll accept a 5% chance of that, [conf] you're working at 95% confidence. The two always add up to 100. [two] Be careful here, because that's two different 5%s. The tolerable rate is how often the control can fail. The other one is how often your sample can fool you.

## Read the table (read)

```screen
# Go down to your row, and across to your column
table You expect | ==@col Tolerate 5%== | 6% | 8% | 10%
- ==@row None== | @hit [g:59] | 49 | 36 | 29
- 1% | 93 | 78 | 58 | 46
- 2% | 181 | 127 | 77 | 46
small Sample sizes at 95% confidence
```

You don't work out the size by hand. You look it up. This is part of a table for 95% confidence. [col] Find the column for what you can tolerate, 5%. [row] Then find the row for what you expect, none. [hit] And they meet at 59. So that's where our 59 came from. You don't need to memorize any of these. What you need to know is which way they move, so let's move them.

## Turn one dial at a time (dials)

```screen
# Change one thing, and watch the sample
svg h=650
<g data-at="base"><text x="0" y="51" font-weight="500">The plan</text><bar x="500" y="0" width="330" class="dark" /><text x="858" y="51" font-weight="500">59</text></g>
<g data-at="tol"><text x="0" y="193">Tolerate 10%, not 5%</text><bar x="500" y="142" width="162" class="green" /><text x="690" y="193" font-weight="500">29</text></g>
<g data-at="exp1"><text x="0" y="335">Expect 1%, not none</text><bar x="500" y="284" width="521" class="gray" /><text x="1049" y="335" font-weight="500">93</text></g>
<g data-at="exp2"><text x="0" y="477">Expect 2%</text><bar x="500" y="426" width="1014" class="gray" /><text x="1542" y="477" font-weight="500">181</text></g>
<g data-at="conf"><text x="0" y="619">90% confident, not 95%</text><bar x="500" y="568" width="252" class="green" /><text x="780" y="619" font-weight="500">45</text></g>
```

[base] Here's our plan again: tolerate 5%, expect none, and be 95% confident. That's 59. Now change one thing at a time. [tol] What if you could tolerate 10%? Then 29 is enough. It's easier to clear a line at 10% than a line at 5%. So when the tolerable rate goes up, the sample goes down. [exp1] Go back to 5%, but this time, expect 1% of the orders to fail. Now you need 93. [exp2] Expect 2%, and it's 181. Why so many? Because the real rate is getting closer to the line, and you need a sharper picture to be sure which side it's on. [conf] And go back to none, but settle for 90% confidence. Then it's 45. If you can live with being wrong more often, you don't have to look as hard.

## So what about Grizzly? (population)

```screen
# A bigger population hardly changes the sample
[left 40]
image soup 4:3 ;; A bear cook tasting one spoonful from a huge steaming pot of soup, with a small pot of the same soup beside it
[right]
table  | Orders | Sample
- @s1 Polar | 4,000 | 59
- @s2 Grizzly | 40,000 | @s3! About 59
[full]
note @taste What matters is how many you test ;; @small Unless the population is very small
```

Did you notice what we never asked? We never asked how many purchase orders there are. [s1] Polar has 4,000, and we need 59. [s2] Grizzly has 40,000. [s3] And we need about 59. Think of a pot of soup. If it's stirred well, one spoonful tells you if it needs salt, and it doesn't matter how big the pot is. A random sample works the same way. [taste] What matters is how many you taste, not what share of the pot that is. [small] The population only matters when it's very small. So if a question tells you that the population went from thousands to tens of thousands, that's there to distract you.

## Two reasons to stop (skip)

```screen
# Sometimes you should not sample at all
flow
- @q1 Do you plan to rely on the control? | No > @n1 Do not test it
- @q2 Do you expect fewer failures than you can tolerate? | No > @n2 Do not test it, and assess control risk at the maximum
- @fin (end) Look up the sample size
```

Before you size a sample, check that you need one. [q1] Do you plan to rely on the control? [n1] If you don't, there's nothing to test. [q2] Then compare two of our numbers. Do you expect fewer failures than you can tolerate? Say that you can tolerate 5%, and last year, 6% of the orders had no approval. Nothing has changed since. Then you already know how this test would come out, so why run it? [n2] You assess control risk at the maximum, and you do more work on the balances instead. [fin] If you get past both of those, go to the table.

## Two plans (try)

```screen
# Find the sample size for each plan
[left 42]
table Company | Tolerate | Expect
- @p1 Honey | 6% | 1%
- @p2 Sloth | 8% | 2%
countdown Two sizes
[right]
table You expect | Tolerate 5% | 6% | 8% | 10%
- None | 59 | 49 | 36 | 29
- 1% | 93 | ==@h1 78== | 58 | 46
- 2% | 181 | 127 | ==@h2 77== | 46
```

Your turn, with two other companies. [p1] At Honey Entertainment, the auditor can tolerate 6%, and expects 1%. [p2] At Sloth Security, the auditor can tolerate 8%, and expects 2%. How many does each one test? And why do they come out so close? [stop] Stop the video here, and work it out. [pause 8] [h1] Honey needs 78. [h2] Sloth needs 77. Here's why they're so close. Sloth can tolerate more, and that pushes the sample down. But it also expects more, and that pushes it back up. The two nearly cancel out.

## Which way does it push? (recap)

```screen
# Only one of them goes the opposite way
table When this goes up | The sample | Because
- @r1 Confidence level | Goes up | You want to be surer
- @r2 Expected deviation rate | Goes up | You are closer to the line
- (hl@r3b) @r3 Tolerable deviation rate | Goes down | The line is easier to clear
- @r4 Population | Hardly moves | Unless it is very small
```

Let's put it on one screen. [r1] If you want more confidence, you need a larger sample. [r2] If you expect more deviations, you need a larger sample. [r3] If you can tolerate more, [r3b] you need a smaller one. That's the only one that goes the opposite way, so it's the one the exam likes to ask about. [r4] And the population hardly matters.

## One from the book (question)

Here's one from the book. The auditor of Bear Co. is testing how credit memos get approved, and there are four changes to the plan. Only one of them makes the sample smaller. Ask which way each one pushes. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only one change pushes down
[left 40]
table The change | The sample
- @a Tolerable rate up | @a1 Smaller
- @b Confidence up | @b1 Larger
- @c Expected rate up | @c1 Larger
- @d Population up | @d1 The same
[right]
answers
- @ok Raising the tolerable deviation rate... ;; You can live with more failures
- @x1 Raising the confidence level... ;; You want to be surer
- @x2 Raising the expected deviation rate... ;; You are closer to the line
- @x3 Increasing the population... ;; It hardly matters
```

Look for the one that goes the opposite way. [a] The tolerable rate goes from 5% to 8%. [ok] You can live with more failures, [a1] so you need fewer items to show that you're under the line. That's the answer. Maybe the auditor decided to rely on the control a little less. [b] What about more confidence? [x1] You want to be wrong less often, [b1] so you have to look at more. [c] If you expect more deviations, [x2] you're closer to the line, [c1] and that takes a larger sample, too. [d] And the population goes from 5,000 to 50,000. [x3] That's the pot of soup. [d1] It hardly changes anything, and if it did, the sample would go up, not down.

## Where to go next (outro)

So the next time you hear how big the company is, you'll know that it's not what sets the size of the sample. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation that uses a table like ours. [next] In the next video, we'll test the sample at Honey, and find out if one mistake is enough to fail it. [date] See you there.
