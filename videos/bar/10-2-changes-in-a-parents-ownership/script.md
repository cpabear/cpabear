---
number: 10.2
title: Buy more, sell some, // lose control
subtitle: Only one of the three reaches net income
bear: star
question: MCQ-BAR-01564
---

## Three deals, one gain (hook)

```screen
# Grizzly's share of Koala, over three deals
chart h=520 x=0..8 y=0..100:25 % xt="0 Start, 2 Buys 10%, 4 Sells 20%, 6 Sells 40%" right=190
- @half gray hline 50 ;; Half
- @s0 line 0,70 2,70 dur=0.8
- @s1 line 2,70 2,80 4,80 dur=0.8
- @s2 line 4,80 4,60 6,60 dur=0.8
- @s3 line 6,60 6,20 8,20 dur=0.8
```

Grizzly Inc. [s0] owns 70% of Koala Inc. Then it makes three deals. [s1] It buys another 10%, and pays more than the books say it's worth. [s2] It sells 20%, and takes in $20,000 more than the books say. [s3] And it sells 40%, for $60,000 more. So how much of that is a gain on the income statement? The first $20,000 isn't. The $60,000 is, and so is another $30,000, on shares that Grizzly didn't even sell. [half] What decides it is this line. [title] In this video, we'll do the entry for each of the three deals, and you'll see why crossing that line changes everything.

## Where they start (start)

```screen
# Koala is on the books at $400,000
[left 56]
stack max=400000 Koala's net assets, with goodwill
- @g green 280000 $280,000 ;; Grizzly: 70%
- @n gray 120000 $120,000 ;; Everyone else: 30%
[right]
note @ten Each 10% is $40,000 ;; On the books, not at today's price
[full]
text @same To keep it simple, Koala's net assets stay at $400,000 the whole time.
```

In FAR, the outside owners' share of a subsidiary was the noncontrolling interest, NCI for short, and it moved with the subsidiary's income and dividends. BAR asks what happens when the shares themselves change hands. Here's where we start. Koala's net assets are on the consolidated books at $400,000, goodwill included. [g] Grizzly's 70% is 280, [n] and the noncontrolling interest is $120,000. [ten] So each 10% of Koala is $40,000 on the books. That's the number you'll use all the way through, and it isn't what a buyer would pay. [same] We'll keep Koala's net assets at 400, so that nothing else moves.

## Deal 1: Grizzly buys 10% (buy)

```screen
# Grizzly pays $55,000 for $40,000 of book value
[left 54]
stack max=400000 Grizzly goes from 70% to 80%
- @g green 320000 $320,000 ;; Grizzly
- @n gray 80000 $80,000 ;; Everyone else
[right]
journal Grizzly buys 10%
- @j1 Dr NCI | 40,000
- @j2 Dr APIC | 15,000
- @j3 Cr Cash | 55,000
[full]
text @why Two owners traded shares, so there is no loss and no new goodwill.
```

Deal one. Grizzly buys 10% from an outside owner, for $55,000. [j3] Cash goes down by 55. [j1] The outside owners have 10% less of Koala, so take $40,000 out of the noncontrolling interest. [g] Grizzly's at 80% now, [n] and they have $80,000 left. And there's $15,000 that doesn't fit anywhere. It isn't a loss. It isn't goodwill, either. [j2] It comes out of Grizzly's additional paid-in capital. [why] Why? Because once you consolidate, Grizzly and the outside owners are both owners of the same company. One owner bought out part of another. A company doesn't make or lose money when its owners trade shares. And Koala's still inside, with the same assets as yesterday, so nothing gets a new value.

## Deal 2: Grizzly sells 20% (sell)

```screen
# Grizzly gets $100,000 for $80,000 of book value
[left 54]
stack max=400000 Grizzly goes from 80% to 60%
- @g green 240000 $240,000 ;; Grizzly
- @n gray 160000 $160,000 ;; Everyone else
[right]
journal Grizzly sells 20%
- @j1 Dr Cash | 100,000
- @j2! Cr NCI | 80,000
- @j3! Cr APIC | 20,000
[full]
text @same If Koala issues new shares itself, the difference goes to APIC too.
```

Deal two goes the other way. Grizzly sells 20% of Koala for $100,000. [j1] Cash goes up by 100. You try the rest. How much goes to the noncontrolling interest, and where does the difference go? [pause 3] [j2] It's 20% of $400,000, so $80,000. [n] The outside owners now have 160. [g] And Grizzly still has 60%, so it still has control. [j3] The other $20,000 goes to additional paid-in capital. This is the one that catches people. Grizzly really did sell something for more than its book value. But it sold it to another owner of the same company, so there's no gain. [same] It works the same way if Koala issues new shares to outsiders. The percentages move, and the difference goes to paid-in capital, as long as Grizzly keeps control.

## Deal 3: past the line (lose)

```screen
# Now Grizzly has 20%, and Koala has to come out
svg h=600
<building x="0" y="0" width="1040" height="400" green="hold" /><text x="520" y="476" text-anchor="middle" font-weight="500">Grizzly's consolidated balance sheet</text>
<g data-at="out" data-fx="fade" data-hide="1"><icon name="arrow-right" x="1130" y="190" size="100" /></g>
<g data-at="hold"><icon name="factory" x="180" y="200" size="120" /><text x="180" y="378" text-anchor="middle">Assets</text><icon name="landmark" x="520" y="200" size="120" /><text x="520" y="378" text-anchor="middle">Debts</text><icon name="gem" x="860" y="200" size="120" /><text x="860" y="378" text-anchor="middle">Goodwill</text></g>
<g data-at="out"><text x="1290" y="200" font-weight="500">Koala's assets</text><text x="1290" y="262" font-weight="500">Koala's debts</text><text x="1290" y="324" font-weight="500">Koala's goodwill</text></g>
<g data-at="out2"><text x="1290" y="386" font-weight="500">Outside owners' share</text></g>
```

Deal three. Grizzly sells 40% of Koala, for $220,000. It's left with 20%, and it doesn't control Koala anymore. [hold] Until today, everything that Koala has was on Grizzly's balance sheet, line by line. [out] Now all of it has to come off. That's called deconsolidating. The assets, the debts, and the goodwill go, [out2] and so does the outside owners' share. This time, Grizzly didn't trade with another owner of the same company. Koala isn't part of the company now. Grizzly had a business, and it gave it up. So this time there's a real gain or loss, and it goes in net income.

## What it got, and what it gave up (gain)

```screen
# Add up what replaces Koala, and take off its book value
[left 62]
table tight
- @c Cash for the 40% | $220,000
- @f The 20% it kept, at fair value | 110,000
- @n The outside owners' share | 160,000
- (total) @t What Grizzly has instead | $490,000
- @b Less Koala's net assets | (400,000)
- (double) @g Gain in net income | $90,000
[right]
columns h=430 $ stacked
- @s1 Gain | 60,000 | 30,000
- (legend) green On the 40% it sold
- (legend) gray On the 20% it kept
```

Here's how you measure it. Add up three things. [c] The cash for the 40%, $220,000. [f] The 20% that Grizzly kept, and it goes in at fair value. Say that's $110,000. [n] And the noncontrolling interest, $160,000, because the outside owners' share comes off the books, too. [t] That's 490. [b] Take away Koala's net assets, $400,000, [g] and the gain is $90,000. [s1] Where did it come from? The 40% that it sold was on the books for 160, so there's $60,000. The 20% that it kept was on the books for 80, and it's worth 110. That's the other $30,000. Grizzly still holds those shares. But it's a different investment now, so it starts over at today's value.

## The entry (entry)

```screen
# Koala goes out, and an investment comes in
[left 58]
journal Grizzly sells 40%
- @c Dr Cash | 220,000
- @i Dr Investment in Koala | 110,000
- @n Dr NCI | 160,000
- @k Cr Koala's net assets | 400,000
- @g Cr Gain | 90,000
[right]
note @eq From here on, $110,000 is the starting point ;; With 20%, that is probably the equity method
note @oci One more thing can come out ;; Koala's accumulated OCI
```

And here's the entry. [c] Debit the cash. [i] Debit the investment, at $110,000. [n] Take out the noncontrolling interest. [k] Credit Koala's net assets, every line of them, [g] and the $90,000 is the gain. [eq] That $110,000 is where the investment starts. If Grizzly still has significant influence, and with 20% it probably does, it uses the equity method from here. [oci] One more thing. If Koala had left anything in Grizzly's accumulated OCI, like a currency adjustment, that comes out too, and it changes the gain. We'll do that one at the end of this unit.

## The same sale, on both sides of the line (compare)

```screen
# First ask whether control is still there
[left 34]
image shares 4:3 ;; Two owners of a toy factory trading one gold share certificate across a table inside the factory, while the machines keep running behind them
[right]
table | Keeps control | Loses control
- @r1 The difference | APIC | Net income
- @r2 Shares it keeps | Not remeasured | Fair value
- @r3 Goodwill | No change | Comes off
- @r4 Outside owners | At book value | Come off
```

So put the two side by side. [r1] If the parent keeps control, the difference goes to paid-in capital. If it loses control, it goes to net income. [r2] The shares it keeps aren't remeasured, or they go to fair value. [r3] Goodwill doesn't change, or it comes off with everything else. [r4] And the outside owners' share moves at book value, or it's gone. The exam likes to put an appraisal in the question, or today's stock price. If the parent keeps control, you don't need it. It's there to see if you'll use it.

## Before you do any math (recap)

```screen
# Does the parent still have control?
recap
- @r1 It buys more | @r1 Lower the NCI, and put the difference in APIC
- @r2 It sells some, and keeps control | @r2 Raise the NCI, and put the difference in APIC
- @r3 It loses control | @r3 Take everything off, with a gain or loss
- @r4 It keeps a few shares after that | @r4 Fair value, and that is in the gain
```

So before you do any math, ask one thing. Does the parent still have control when the deal's done? [r1] If it buys more, lower the noncontrolling interest by the book value of those shares. [r2] If it sells some and still has control, raise it the same way. Either way, the difference goes to paid-in capital. [r3] If it loses control, take everything off, and the gain or loss is in net income. [r4] And if it keeps a few shares, they go to fair value, and that's part of the gain.

## A parent sells 15% (question)

Here's one from the practice set. A parent owns 90% of a subsidiary, and it sells 15% to an outside investor. You want the noncontrolling interest right after that. There are more numbers here than you need, so watch out for the extra ones. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Bear keeps 75%, so everything stays at book value
[left 50]
table
- @a NCI before | $200,000
- @b 15% of $2,000,000 | 300,000
- (total) @c NCI after | $500,000
- @d (quiet) Cash received | $270,000
- @e (quiet) Taken out of APIC | $30,000
[right]
answers
- @x1 $300,000 ;; Only the shares just sold
- @x2 $450,000 ;; Uses the appraisal
- @x3 $470,000 ;; Adds the price, not the book value
- @ok $500,000
```

Does Bear still have control? It goes from 90% to 75%, so yes. Everything stays at book value. [a] The outside owners already had $200,000. [b] They're getting 15% more, and 15% of $2 million is $300,000. [c] [ok] So it's $500,000. [d] What about the price? Bear only got $270,000 for those shares. [e] The $30,000 that's missing comes out of paid-in capital. It isn't a loss. [x1] If you got 300, you forgot what the outside owners already had. [x2] 450 is 25% of the appraisal, but nothing is remeasured while Bear has control. [x3] And 470 adds the cash, not the book value of the shares.

## Where to go next (outro)

So when a parent sells shares at a great price, don't reach for a gain yet. Look at what it has left. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, we start on foreign subsidiaries. Say that one of them keeps its books in one currency, does business in another, and has a parent that reports in a third. Which one do you measure it in? [date] See you there.
