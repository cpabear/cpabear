---
number: 11.2
title: Three hedges, // and where the gains go
subtitle: The reason decides, and it has to be in writing
bear: globe
---

## One gain, and one missing fact (hook)

```screen
# A $40,000 gain, but where does it go?
[left 46]
image forecast-hedge-shield 1:1 w=440
[right]
doc Forward contract ;; Grizzly Inc. and its bank
- @b Signed | October 1, Year 1
- @a Grizzly sells | Euros, next year
- @c Gain so far | $40,000
- (hl@d) @d Reason | ?
```

[b] In October, Grizzly Inc. signed a forward contract [a] to sell euros next year. [c] Since then, the euro has fallen, so on December 31, Grizzly has a gain of $40,000. Nobody argues about the number. But the controller can't write the entry yet, because there's something that the bank's statement doesn't say. [d] Why did Grizzly sign this? That gain could go into net income. It could go into net income with a loss right beside it. Or it could stay out of net income for years. [title] In this video, we'll put the same gain in four places, and you'll see what sends it to each one.

## No reason (default)

```screen
# Without a reason, it goes to earnings
[left 66]
journal December 31, Year 1
- @dr Dr Forward contract | 40,000
- @cr Cr Gain on forward contract | 40,000
[right]
image currency-option-floor 1:1 w=380
--- @odd
# The gain comes a year before the loss
svg h=520
<path d="M200 262H1480" stroke="var(--text)" stroke-width="3" />
<g data-at="up" data-fx="fade"><rect x="380" y="92" width="280" height="168" fill="var(--tint)" /><rect x="380" y="92" width="280" height="5" fill="var(--green)" /><text x="700" y="164" font-weight="500">$40,000 gain</text><text x="700" y="214" class="ax">On the forward</text></g>
<g data-at="dn" data-fx="fade"><rect x="1000" y="264" width="280" height="168" fill="var(--track)" /><rect x="1000" y="427" width="280" height="5" fill="var(--quiet)" /><text x="960" y="352" text-anchor="end" font-weight="500">$40,000 less</text><text x="960" y="402" text-anchor="end" class="ax">From sales in euros</text></g>
<text x="520" y="320" text-anchor="middle">Year 1</text>
<text x="1140" y="232" text-anchor="middle">Year 2</text>
```

Let's start with the simplest answer. Nobody wrote down a reason. Then you get the default. [dr] The forward goes on the balance sheet at fair value, [cr] and the change goes into earnings, right away. [odd] But suppose there was a reason. Grizzly expects to sell boats in France next year, and to be paid in euros. The euro is down, so those sales will bring in $40,000 less. [up] The gain on the forward is in Year 1. [dn] The smaller sales are in Year 2. Grizzly did the careful thing, and now it has one year that looks too good, and one that looks too bad. Hedge accounting was made to fix that.

## You have to earn it (earn)

```screen
# Hedge accounting is a choice, and you earn it
[left 64]
list numbers
- @n1 Write it down on the first day ;; What, why, and how it is tested
- @n2 Protect something that qualifies ;; An item, a firm commitment, or a probable sale
- @n3 Use a derivative ;; With a few exceptions for currency
- @n4 Expect it to work ;; Checked at least every three months
[right]
image option-shares 1:1 w=400
--- @eff
# It has to offset about 80% to 125%
timeline 60..145 pad=60
- @eff span green 80..125 Highly effective
- @eff 80 80%
- @eff 125 125%
- @ours 95 ^ Grizzly's forward, 95%
```

Hedge accounting is a choice. Nobody makes you do it. But you have to earn it, and there are four requirements. [n1] Grizzly has to write it down on the first day: what it's protecting, what it's using, and how it'll test it. [n2] The thing that it's protecting has to qualify. That can be something on the books, a firm commitment, or a sale or purchase that it only expects, as long as it's probable. [n3] It has to use a derivative, in most cases. [n4] And the hedge has to be highly effective, from the first day on. [eff] In practice, that means the two sides offset each other by about 80% to 125%. [ours] So it doesn't have to be perfect. If the forward makes up for 95% of the change, that's fine.

## The memo came late (late)

```screen
# A late memo does not reach back
timeline 0..3 pad=70
- @s1 span gray 0..1.5 Gains to earnings
- @s2 span green 1.5..3 Hedge accounting
- @s0 0 October 1 ;; Forward signed
- @memo 1.5 November 15 ;; Memo signed
- @s2 3 December 31
note @priv Some private companies get more time ;; A public company does not
```

The first one is where the exam likes to catch you. [s0] Grizzly signs the forward on October 1. [memo] But nobody writes the memo until November 15. What happens? [s2] Hedge accounting can start on November 15. [s1] For the first six weeks, the gains and losses stay in earnings, and nobody can go back and change that. [priv] Some private companies get more time for the paperwork. A public company doesn't. So check the date of the memo before you look at anything else. From here on, let's say that Grizzly's memo was on time.

## Reason 1: a signed order (fair)

```screen
# Fair value hedge: the loss shows up, too
[left 56]
table Net income, Year 1
- @g Gain on the forward | $40,000
- @l Loss on the signed order | (40,000)
- (total) @z Effect | $0
[right]
list plain
- @com A signed order ;; At a fixed price in euros
- @it The order is adjusted, too ;; That is how you spot this hedge
image eoq-order-cycle 1:1 w=310
```

So what does the memo say? [com] Say that Grizzly already has a signed order from a customer in France, at a fixed price in euros. That's a firm commitment. The euro fell, so that order is worth $40,000 less in dollars. What Grizzly is protecting is the value of something that it already has. That's a fair value hedge. [g] The gain on the forward goes to earnings, the same as before. [l] But now the loss on the order goes there with it, in the same year and on the same line. [z] And they cancel. [it] Notice what else changed. Grizzly normally wouldn't put a loss on a signed order on its books at all. In a fair value hedge, the thing that you're protecting gets adjusted, and that's how you spot one.

## Reason 2: sales it expects (cash)

```screen
# Cash flow hedge: the gain waits for the sale
svg h=440
<trail y="180" stops="s1 230, s2 840, s3 1450" />
<g data-at="s1"><icon name="trending-up" x="230" y="74" size="64" /><text x="230" y="250" text-anchor="middle" font-weight="500">December 31</text><text x="230" y="302" text-anchor="middle" class="ax">Gain goes to OCI</text></g>
<g data-at="s2"><icon name="sailboat" x="840" y="74" size="64" /><text x="840" y="250" text-anchor="middle" font-weight="500">Year 2</text><text x="840" y="302" text-anchor="middle" class="ax">Boats are sold</text></g>
<g data-at="s3"><icon name="receipt-euro" x="1450" y="74" size="64" /><text x="1450" y="250" text-anchor="middle" font-weight="500">The same day</text><text x="1450" y="302" text-anchor="middle" class="ax">Gain goes to sales</text></g>
text @no Nothing else is adjusted
```

What if there isn't an order yet? Grizzly just expects those sales, and they're probable. Then there's nothing on the books to adjust. What it's protecting is the cash that'll come in, so it's a cash flow hedge. [s1] On December 31, the gain skips earnings, and it goes to other comprehensive income. [s2] It waits there, in equity, until the boats are sold. [s3] Then it moves to earnings, on the same line as the sales that it was protecting. So the gain and the smaller sales end up in the same year. [no] And there's no loss beside it, because sales that haven't happened yet can't be adjusted.

## Reason 3: a company in France (net)

```screen
# Net investment hedge: it joins the translation
[left 64]
tacct Cumulative translation adjustment, in AOCI
- @tl left Subsidiary's net assets | 40,000
- @tg right Gain on the forward | 40,000
text @until Both wait until Grizzly ==@until+1 sells the subsidiary==
[right]
image coin-swap 1:1 w=400
```

There's one more reason to sell euros. Say that Grizzly owns a whole company in France. You've seen what happens there: when the euro falls, its net assets are worth less in dollars, [tl] and that loss goes to the cumulative translation adjustment, in equity. If the forward is there to protect that investment, it's a net investment hedge. [tg] So the gain goes to the same place. It's still OCI, but it sits with the translation adjustment. [until] And it stays there until Grizzly sells the subsidiary, or liquidates it.

## One part of an option (option)

```screen
# An option has a part that goes its own way
[left 66]
stack max=14000 An option that hedges a purchase, worth $14,000
- @iv gray 10000 $10,000 ;; Its value if used today // Changes go to OCI
- @tv green 4000 $4,000 ;; Time value // Usually to earnings
[right]
image shield 1:1 w=380
```

Those are the three. But there's a detail if the derivative is an option. An option's price has two parts. [iv] One is what you'd gain by using it today. That's the part that does the hedging, so in a cash flow hedge, it goes to OCI. [tv] The other is time value, the price of the chance that it might be worth more later. Nothing that you're protecting behaves like that, so companies often leave it out of the test. Then it goes to earnings, usually a little at a time over the option's life.

## Three quick ones (try)

```screen
# Which hedge is each one?
[left 62]
table tight | Protected | Derivative
- @q1 1 | A fixed-rate note that it owes | A swap
- @q2 2 | Fuel that it will buy next year | A forward
- @q3 3 | Rent in euros, with no memo | A forward
[right]
countdown Name the hedge and the place
image globe 1:1 w=290
--- @done
# Ask what is protected, and if there is a memo
[left 70]
table Protected | Kind of hedge | The gain goes to
- @a1 A fixed-rate note | Fair value | Earnings
- @a2 Fuel for next year | Cash flow | OCI, then earnings
- @a3 Rent in euros, but no memo | None | Earnings
[right]
image working-capital-pipes 1:1 w=360
```

Now you name them. Each of these derivatives has a gain. [q1] The first one protects a fixed-rate note. [q2] The second protects the price of fuel that a company will buy next year. [q3] The third is on rent that somebody expects to collect in euros, but nobody wrote a memo. Which hedge is it, and where does the gain go? [stop] Stop the video here, and work it out. [pause 8] [done] [a1] A fixed-rate note is on the books, and it's the value that moves. That's a fair value hedge, so the gain goes to earnings, with the change in the note beside it. [a2] The fuel hasn't been bought. That's a cash flow hedge, so the gain goes to OCI first. [a3] And the third isn't a hedge at all, as far as the books go. No memo, no hedge accounting. It all goes to earnings.

## The whole grid (recap)

```screen
# One gain, and four places for it
svg h=660
<text x="620" y="34" font-weight="500">Net income</text><text x="1180" y="34" font-weight="500">OCI</text>
<path d="M0 66H1680" stroke="var(--text)" stroke-width="3" />
<text data-at="r1" x="0" y="130">No hedge</text>
<bar x="620" y="90" width="250" height="52" class="green" data-at="r1+0.6" />
<path class="gr" d="M0 214H1680" />
<text data-at="r2" x="0" y="278">Fair value</text>
<bar x="620" y="238" width="250" height="52" class="green" data-at="r2+0.6" /><bar x="900" y="238" width="220" height="52" class="gray" data-at="r2b" /><text data-at="r2b" x="900" y="336" class="ax">The loss</text>
<path class="gr" d="M0 362H1680" />
<text data-at="r3" x="0" y="426">Cash flow</text>
<bar x="1180" y="386" width="250" height="52" class="green" data-at="r3+0.6" /><text data-at="r3+0.6" x="1180" y="484" class="ax">First</text><bar x="620" y="386" width="250" height="52" class="hatch" data-at="r3b" /><text data-at="r3b" x="620" y="484" class="ax">Later</text>
<path class="gr" d="M0 510H1680" />
<text data-at="r4" x="0" y="574">Net investment</text>
<bar x="1180" y="534" width="250" height="52" class="green" data-at="r4+0.6" /><text data-at="r4b" x="1180" y="632" class="ax">With the translation</text>
```

So here's Grizzly's $40,000, in all four places. [r1] With no hedge, it's in net income. [r2] In a fair value hedge, it's in net income, too, [r2b] but the loss on the hedged item is right beside it. [r3] In a cash flow hedge, it goes to OCI, [r3b] and it moves to net income later, when the thing that you're protecting gets there. [r4] And in a net investment hedge, it goes to OCI, [r4b] with the translation adjustment, until the investment is sold.

## One from the book (question)

Here's one from the book. Kodiak has a swap on its bank loan, and it wants to use hedge accounting from the first day. One of these facts gets in the way. Go back to the four requirements, and check each choice against them. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Look for the requirement that is missing
[left 44]
table Requirement | Met?
- (hl@c1) @c1 In writing, on March 1 | No
- @c2 Expected to work | Yes
- @c3 Something that qualifies | Yes
- @c4 A derivative | Yes
[right]
answers
- @ok Kodiak documented the hedging relationship ...
- @x1 Kodiak expects the swap to offset about 90% ... ;; Between 80% and 125%
- @x2 The hedged interest payments are forecasted ... ;; Fine, if they are probable
- @x3 Kodiak hedged with an interest rate swap ... ;; Any common derivative works
```

[c1] Kodiak wrote its documentation four months late, [ok] and that's the one. Hedge accounting can only start on the day that it's written down, and Kodiak is a public company, so it doesn't get any extra time. [c2] [x1] Offsetting 90% is well inside the range. [c3] [x2] Payments that haven't happened yet can be hedged, as long as they're probable. That's what a cash flow hedge is for. [c4] [x3] And a swap is a perfectly good derivative for the job. It's the usual one.

## Where to go next (outro)

So when you see a gain on a derivative, don't start with the entry. Start with the memo. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll follow the first of these hedges through real entries, and you'll see a company's debt go down before it pays back a dollar. [date] See you there.
