---
number: 9.3
title: Attribute sampling 2: // did the control pass?
subtitle: The rate you found is not the rate you compare
bear: scale
links: Sampling for Tests of Controls: the chapter, practice questions, and a simulation
---

## Two misses out of a hundred (hook)

```screen
# 2% is well under 6%, so does it pass?
stack max=8 100 vendor invoices tested
- @two green 2 2% ;; Missing an approval
- (mark) @line 6 The most you can tolerate: 6%
[left 50]
note @yes It looks fine ;; Only 2 of 100 failed
[right]
note @no! It failed ;; You cannot rely on this control
```

Honey Entertainment wants two approvals on every vendor invoice over $1,000. The auditor tests 100 of them. [two] 98 are fine, and two are missing an approval. So that's 2%. [line] Before starting, the auditor decided that 6% was the most they could tolerate. [yes] And 2% is only a third of that, so the control passes. Right? [no] It doesn't. The auditor can't rely on this control. [title] In this video, you'll see why 2% isn't good enough, what number you really compare with the 6%, and what the auditor does next.

## Does it count? (count)

```screen
# First, decide which ones are deviations
[left 45]
doc Vendor invoice ;; Honey Entertainment
- @d1 Stage lights | $4,200
- @d2 First approval | M. Otter
- @d3 (hl@a) Second approval | None
[right]
table What you find | A deviation?
- @a0 One approval | @a1 Yes
- @b It was voided | @b1 No, pick another
- @c It is missing | @c1 Yes
```

In the last video, we sized a sample for Honey. The table asked for 78, and the auditor took a round 100. Now we open them up, and the first job is to count. That sounds easy, but some of them are odd. [d1] Here's one for some stage lights. The bill is right, to the penny. [d2] There's one approval, [d3] and there's no second one. [a] So is that a deviation, even though the bill was right? [a0] [a1] It is. You're testing whether two people approved it, and they didn't. [b] This one was voided. Nobody was ever going to approve it, [b1] so it doesn't count either way. Put it back, and pick another. [c] And this one's missing. Nobody can find it. [c1] That's a deviation, too. You've got no evidence that anybody approved it, so you can't give Honey the benefit of the doubt.

## Your best guess, and the worst case (upper)

```screen
# What if your sample was a lucky one?
[left 50]
table tight One deviation in 100 |
- @r Sample deviation rate | 1.0%
- @al Allowance for sampling risk | 3.7%
- (total) @up Upper deviation rate | [g:4.7%]
[right]
note @best The sample rate ;; Your best guess
note @luck The upper rate ;; @worst How bad it could be
```

Let's say that only one of the 100 was a deviation. [r] One out of 100 is 1%. That's the sample deviation rate, [best] and it's your best guess for the whole year. But it's only a guess. You tested 100 invoices out of thousands, and maybe you got the good ones. [luck] So how bad could it really be? [al] You add an allowance for sampling risk. It comes from a table, or from software, and here it's 3.7 points. [up] That gives you 4.7%, and it's called the upper deviation rate. [worst] It means you can be 95% confident that the real rate isn't any higher than that. This is the number that you compare.

## One, and then two (compare)

```screen
# One deviation passes, and two do not
stack max=8 One deviation: an upper rate of 4.7%
- @one green 1 1% ;; Found
- 3.7 3.7% ;; Allowance
- (mark) @tol 6 Tolerable: 6%
stack max=8 Two deviations: an upper rate of 6.2%
- @two green 2 2% ;; Found
- 4.2 4.2% ;; Allowance
- (mark) @two+0.6 6 
```

So let's compare. [one] With one deviation, the upper rate is 4.7%. [tol] Honey's line is at 6%, so it's under. You can rely on the control. [two] Now add one more. The sample rate is 2%, and the allowance grows a little, too, to 4.2. That makes 6.2%, and it's over the line. So with two deviations out of 100, the control fails. Think about what that says. You're not saying that more than 6% of Honey's invoices are bad. Your best guess is still 2%. You're saying that you can't be 95% sure that it's 6% or less, and that's what you'd need to rely on it. On the exam, the 2% is the bait. Look for the upper rate.

## Not just how many, but why (nature)

```screen
# One deviation can matter more than the rate
[left 50]
image override 4:3 ;; An impatient executive holding out an invoice and pointing at the payment desk, while the second approver's chair sits empty and a clerk looks worried
[right]
list
- @n0 The rate is still 1%
- @n1 Was it on purpose?
- @n2 Is it always the same person?
- @n3 Did a manager go around the control?
```

But don't stop at the number. Even when the upper rate is fine, ask why it happened. Say that there was one deviation, and somebody was on vacation. That's one thing. But what if the invoice belongs to the chief executive's cousin, and somebody told the clerk to pay it and be quiet? That's one deviation, too. [n0] The rate is the same 1%. [n1] So ask if it was done on purpose. [n2] If there's more than one, ask if they all come from the same person, or the same month. [n3] And ask if a manager went around the control. If it looks like fraud, you investigate, and no table can tell you that it's fine.

## When it fails (fail)

```screen
# If it fails, find your evidence somewhere else
list numbers
- @f1 Raise control risk ;; For the assertions it was protecting
- @f2 Do more substantive work ;; You have less to lean on
- @f3 Look for another control ;; One that covers the same risk
- @f4 Report it, if it matters ;; It is a control deficiency
note @trap Testing more items? ;; @all Judge the old and the new ones together
```

So Honey had two, and the control failed. What now? [f1] The auditor assesses control risk higher for the assertions that this control was protecting. [f2] That means more substantive testing, to make up for what they can't rely on anymore. [f3] They can look for another control that covers the same risk, and test that. [f4] And the failure is a control deficiency, which they may have to tell management and the board about. [trap] What about testing 50 more invoices, and hoping for better luck? You can test more. [all] But you have to judge all 150 together. You can't throw away the first two, or keep adding until you like the answer.

## One sample, two controls (attributes)

```screen
# Count down each column, not across the rows
table Invoices with a problem | Approved twice | Receiving report
- @i1 1142 | No | Yes
- @i2 1367 | No | No
- @i3 1520 | Yes | No
- @i4 1688 | Yes | No
- (total) @sum Deviations in 100 | @s1 2 | @s2 3
- @rt Sample rate | @s3 2% | @s4 3%
```

There's one more thing that the exam likes. Pulling 100 invoices is a lot of work, so while the auditor has them, they check a second control. Was there a receiving report attached? Each of these is called an attribute. Here are the four invoices with a problem. [i1] The first has no second approval. [i2] The next one is missing both. [i3] [i4] And the last two have no receiving report. [sum] So how many deviations is that? It's not four, and it's not five. You count each control by itself, down the column. [s1] Two for the approvals, [s2] and three for the receiving reports. The one that's missing both counts once in each. [rt] So the rates are [s3] 2% [s4] and 3%, and each one gets its own upper rate and its own line. One control can pass while the other one fails.

## Rely on it, or not? (try)

```screen
# Which of these can you rely on?
[left 66]
table  | Found | Upper | Tolerable
- @t1 Credit check | 1 | 5.0% | 5%
- @t2 Price check | 2 | 6.7% | 6%
- @t3 Shipping check | 2 | 6.7% | 8%
[right]
countdown Yes or no
--- @done
# Compare the last two numbers, and nothing else
table  | Upper rate | Tolerable | Rely on it?
- @a1 Credit check | 5.0% | 5% | @b1 Yes, it is not over
- @a2 Price check | 6.7% | 6% | @b2 No
- @a3 Shipping check | 6.7% | 8% | @b3 Yes
```

Your turn. Here are three controls at Sloth Security, with 93 items tested for each. [t1] One deviation in the credit check, [t2] two in the price check, [t3] and two in the shipping check. The upper rates are already looked up for you. Which ones can you rely on? [stop] Stop the video here, and work it out. [pause 8] [done] You only need the last two numbers. [a1] The first is 5%, against 5%. [b1] It's not over the line, so you can rely on it. [a2] The second is 6.7%, against 6%. [b2] No. [a3] And the third has the same two deviations, and the same upper rate. [b3] But this time, the auditor could tolerate 8%, so it's a yes. The same result can pass in one test and fail in another, and it depends on how much you planned to rely on it.

## From the count to the decision (recap)

```screen
# Once you have the sample, go in this order
recap
- @r1 Count each control by itself | Missing papers count
- @r2 Find the sample rate | Deviations ÷ items tested
- @r3 Look up the upper rate | Sample rate + allowance
- @r4 Compare it with tolerable | Over the line, do not rely
- @r5 Ask why it happened | One can still be fraud
```

[r1] So count the deviations, one control at a time. [r2] Divide by the number of items that you tested. [r3] Look up the upper deviation rate, which adds the allowance for sampling risk. [r4] Compare that one with the tolerable rate. If it's over, you don't rely on the control as planned. [r5] And ask why the deviations happened, even if you're under the line.

## One from the book (question)

Here's one from the book. The auditor of Kodiak tests 60 vouchers for two controls at once, and one voucher fails both of them. You need the sample rate for just one of the controls. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only the approvals count here
[left 50]
table Kodiak | Approval | Report
- @a Missing | @a1 2 | @a2 3
- @b ÷ Tested | 60 | 60
- (total) @c Sample rate | @c1 [g:3.3%] | @c2 5.0%
[right]
answers
- @ok 3.3%
- @x1 5.0% ;; The receiving reports
- @x2 6.7% ;; Counts every bad voucher
- @x3 8.3% ;; Adds the two controls
```

[a] Two vouchers have no approval, [a1] so that's two. It doesn't matter that one of them has no receiving report, either. [b] Divide by the 60 that were tested, [c] [c1] [ok] and you get 3.3%. [a2] The other control has three, [c2] and that's 5%. [x1] It's a real number, but it answers a different question. [x2] If you got 6.7%, you counted the four vouchers that had any problem at all. [x3] And 8.3% adds the two and the three together, so it mixes two controls into one rate. Then you'd look up an upper rate for each control, and compare each one with its own line.

## Where to go next (outro)

So 2% against 6% was never the right comparison. It was 6.2% against 6%. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you test three controls with one sample. [next] In the next video, we'll go from counting mistakes to counting dollars, and every dollar gets a number. [date] See you there.
