---
number: 12.6
title: Review a year of sales: // the trade-in nobody entered
subtitle: Three passes over one draft schedule
bear: camera
strip: Is it all here? | Is each amount right? | What kind of gain?
links: Review Exercise: Asset Disposition Schedules: the chapter, its practice questions, and a simulation
---

## Three neat lines (hook)

```screen
[left 40]
image moving 1:1 w=430
[right]
# Would you sign this?
table Pete's 2026 sales, in the draft | Gain (loss)
- @a Storage lot | $56,000
- @b Loading lift | (3,000)
- @c Trailer | (7,000)
- (total) @t Total | ==@t+1.4 $46,000==
```

Pete owns a moving company. This is a draft of everything that the business sold in 2026, and your job is to review it. [a] He sold a storage lot, [b] a loading lift, [c] and a trailer. [t] The total is $46,000, and it adds up. The software did the math, so of course it does. But the real gain for the year is more than $200,000. And one of his sales isn't on here at all. [title] In this video, you'll check a schedule like this in three passes, and you'll start by looking for the thing that isn't there.

## Start from the papers (match)

```screen
strip 1
# Go from the papers to the schedule
svg h=470
<text x="0" y="36" font-weight="500">Pete's papers</text>
<text x="1080" y="36" font-weight="500">Lines in the draft</text>
<path class="gr" d="M0 62H620" /><path class="gr" d="M1080 62H1680" />
<g data-at="d1"><icon name="landmark" x="28" y="96" size="52" /><text x="84" y="134">Closing statement: a lot</text></g>
<g data-at="d2"><icon name="receipt-text" x="28" y="196" size="52" /><text x="84" y="234">Bill of sale: a lift</text></g>
<g data-at="d3"><icon name="signature" x="28" y="296" size="52" /><text x="84" y="334">Bill of sale: a trailer, to Iris</text></g>
<g data-at="d4"><icon name="truck" x="28" y="396" size="52" /><text x="84" y="434">Invoice: a new truck</text></g>
<g data-at="l1"><text x="1080" y="134">Storage lot</text></g>
<g data-at="l1+0.3"><text x="1080" y="234">Loading lift</text></g>
<g data-at="l1+0.6"><text x="1080" y="334">Trailer</text></g>
<path data-at="d1+1" data-fx="draw" data-d="0.7" d="M660 122H1040" stroke="var(--text)" stroke-width="3" fill="none" />
<path data-at="d2+1" data-fx="draw" data-d="0.7" d="M660 222H1040" stroke="var(--text)" stroke-width="3" fill="none" />
<path data-at="d3+1" data-fx="draw" data-d="0.7" d="M660 322H1040" stroke="var(--text)" stroke-width="3" fill="none" />
<path data-at="no!" d="M660 422H1040" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="4 14" fill="none" />
<g data-at="no!"><rect x="1068" y="394" width="134" height="56" fill="var(--tint)" /><text x="1080" y="434">No line</text></g>
--- @where
strip 1
# Where a missing sale leaves a trace
[left 68]
table If this happened | Look at
- @w1 A trade-in | The invoice for the new one
- @w2 A theft or a fire | The insurance letter
- @w3 A foreclosure | The lender's Form 1099
- @w4 Something junked | The tax depreciation schedule
- @w5 A sale to family | The purchase agreement
[right]
image burned 1:1 w=360
```

[l1] If you start from the draft, you can check every line that's on it, and you still won't find the one that's missing. So start from the papers, and look for each one on the draft. [d1] There's a closing statement for a lot, and it has a line. [d2] A bill of sale for the lift, and there it is. [d3] The trailer's here, too, sold to somebody named Iris. [d4] Then there's an invoice for a new truck. That's something he bought, so why would it matter? Read to the bottom. The dealer took $50,000 off the price for his old truck. [no] So he sold a truck, and there's no line for it. [where] It's easy to see how that happened. No buyer handed him a check. [w1] That's how it goes with a trade-in, so you read the invoice for the new one. [w2] For a theft or a fire, read the letter from the insurance company. [w3] If a lender took the property back, there's usually a {Form 1099|Form ten ninety-nine}. [w4] If something was junked, it's gone from the tax depreciation schedule. [w5] And for a sale to family, you may have only the agreement.

## What did he make on the truck? (truck)

```screen
strip 1
# What is the gain on the old truck?
[left 60]
table The old truck | Amount
- @a Allowed by the dealer | $50,000
- @b Cost, in 2023 | $125,000
- @c Tax basis on January 1, 2026 | $36,000
- @d Depreciation, full year | $14,400
[right]
countdown How much, and what kind?
image depreciation-recapture-bars 1:1 w=280
--- @done
strip 1
# Half a year of depreciation comes off first
[left 60]
table The old truck | Amount
- @s1 Allowed by the dealer | $50,000
- @s2 Basis: $36,000 - $7,200 | (28,800)
- (total) @s3 Gain | $21,200
- @s4 Depreciation, all years | $96,200
[right]
note @s5 All of it is ==@s5+1.6 ordinary== ;; The gain is less than the depreciation
note @nw The new truck ;; Its basis is its full price
image qsbs-exclusion-shield 1:1 w=280
```

So work out the line that should be there. This isn't a tax-free swap, because since 2018, that's only been for real estate. It's a sale, [a] and the price is the $50,000 that the dealer allowed. [b] The truck cost $125,000, [c] and its tax basis was $36,000 at the start of the year. [d] A full year of depreciation would be $14,400, and the truck is on the half-year convention. What's his gain, and what kind is it? [stop] Stop the video here, and work it out. [pause 8] [done] [s1] The price is $50,000. [s2] In the year that he gives it up, he still gets half a year of depreciation, and that's $7,200. So his basis is down to $28,800, [s3] and the gain is $21,200. [s4] He's deducted $96,200 on that truck. [s5] The gain is smaller than that, so it's all recapture. And look at what else has to change. [nw] For tax, the basis of the new truck is its full price, not just the cash that he paid. And the old one can't have a full year of depreciation.

## The right line, the wrong number (lot)

```screen
strip 2
# Cash to the seller is not the price
[left 66]
stack max=380 Contract price for the lot: $380,000
- @c green 211 $211,000 ;; Cash to seller
- @m gray 150 $150,000 ;; Mortgage paid off
- @k dark 19 $19,000 ;; Commission
text @c3 The draft used ==@c3+1 the cash to the seller==
[right]
image seller-note 1:1 w=370
--- @fix
strip 2
# The price is $380,000, and the gain is $206,000
[left 70]
table Storage lot | Draft | Corrected
- @g1 Price | $211,000 | @g1b! $380,000
- @g2 Basis | (155,000) | @g2b! (155,000)
- @g3 Commission | | @g3b! (19,000)
- (total) @g4 Gain | $56,000 | @g4b! $206,000
[right]
image obbba-cost-recovery-flow 1:1 w=340
```

Now the second pass. The line is there, but is the number right? For the lot, the draft has a price of $211,000. [c] That's on the closing statement, at the bottom, where it says cash to seller. [c3] But the price was $380,000. [m] Some of it paid off his mortgage. That's his own debt, so it doesn't make the price any lower. [k] And some went to the broker. The commission does count, but it goes with the basis. [fix] [g1] [g1b] So start with $380,000. [g2] [g2b] Take off his basis, $155,000, [g3] [g3b] and then the commission. [g4] [g4b] The gain is $206,000, and the draft had $56,000.

## What the software noticed (messages)

```screen
strip 2
# Trace each message back to a paper
table The software says | The paper says | So
- @m1 The lot's price doesn't match Form 1099-S | @p1! $380,000 | @s1! Fix it
- @m2 The lot has no depreciation | @p2! It's bare land | @s2! Write a note
- @m3 The lift's basis doesn't match the tax ledger | @p3! $0 | @s3! Fix it
--- @lift
strip 2
# The draft used the basis from his books
[left 70]
table Loading lift | Draft | Corrected
- @r1 Price | $22,000 | $22,000
- @r2 Basis | (25,000) | 0
- (total) @r3 Gain (loss) | ($3,000) | $22,000
[right]
image land-deal 1:1 w=340
--- @sis
strip 2
# No message mentioned the buyer
[left 52]
table The trailer | Draft | Corrected
- @t1 Price | $9,000 | $9,000
- @t2 Basis | (16,000) | (16,000)
- (total) @t3 Loss | ($7,000) | ($7,000)
- @t5 Loss allowed | ($7,000) | ==@t5+1 $0==
[right]
note @t4 Sold to Iris ;; She's his sister, so the loss is not allowed
image oven 1:1 w=280
```

The software left some messages, too. Take each one back to a paper. [m1] The first says that the price of the lot is wrong. The closing agent sent the IRS a {Form 1099-S|Form ten ninety-nine S}, [p1] with the full price on it. [s1] You've fixed that one. [m2] The second says that the lot has no depreciation. [p2] Well, it's bare land. [s2] So the draft is right, and you write down why. Don't change a number just to make a message go away. [m3] The third is about the loading lift. The draft has a basis of $25,000, [p3] and the tax ledger says zero. [s3] That one's wrong, too. [lift] [r1] He sold the lift for $22,000. [r2] The draft used the basis from his books, but for tax, he deducted the whole cost in the first year. [r3] So he didn't lose $3,000. All of the $22,000 is gain. [sis] That's every message, so are you done? Look at the trailer. [t1] The price is right, [t2] the basis is right, [t3] and he did lose $7,000. [t4] But read the buyer's name on the bill of sale. It's Iris, and she's his sister. A loss on a sale to your sister isn't allowed, even at a fair price, [t5] so he can't deduct any of it. The software didn't know who she was.

## What kind of gain (kind)

```screen
strip 3
# Every gain gets a kind
table Corrected | Gain | Ordinary | Section 1231
- @a Storage lot | $206,000 | | $206,000
- @b Loading lift | 22,000 | $22,000 |
- @c Trailer | 0 | |
- @d Old truck | 21,200 | 21,200 |
- (total) @t Total | $249,200 | $43,200 | $206,000
small @l Assumes no Section 1231 losses on his last five returns
--- @br
strip 3
# From the draft to the right total
bridge h=330 $
- @b0 (start) Draft | 46,000
- @b1 Lot | +150,000
- @b2 Lift | +25,000
- @b3 Trailer | +7,000
- @b4 Truck | +21,200
- @b5 (total) Corrected | 249,200
```

The third pass is the kind of gain, and you know these rules already. [a] He held the lot for years, and land has no depreciation, so it's Section 1231 gain. [l] And pull his last five returns to look for old losses, because if the software is new this year, it may not have them. Say that there aren't any. [b] The lift is recapture. [c] The trailer is zero, [d] and the truck is recapture, too. [t] So the total is $249,200, and $43,200 of it is ordinary. [br] In the last review, the total couldn't change, because the amounts were right. This time, it does. [b0] The draft had $46,000. [b1] The lot adds $150,000, and all of that came from copying the wrong number. [b2] The lift adds $25,000, [b3] the loss on the trailer comes out, [b4] and the truck adds $21,200. [b5] That's $249,200, so you've explained the whole difference.

## The order matters (recap)

```screen
strip done 3 @r3 
# Three passes, and then the messages
[left 64]
list numbers
- @r1 Is it all here? ;; From the papers to the schedule
- @r2 Is each amount right? ;; Contract price, and tax basis
- @r3 What kind of gain? ;; Recapture, then the lookback
- @r4 Has every message been traced? ;; Fix it, or write down why it's right
[right]
image marked-return 1:1 w=380
```

So go in this order. [r1] First, is it all here? Start from the papers. [r2] Next, is each amount right? Use the contract price, and the tax basis, and read the buyer's name. [r3] Then ask what kind of gain it is. There's no use working that out for the wrong number. [r4] And trace every message back to a paper.

## One from the book (question)

Here's one from the chapter before the exercise. A reviewer has found four things that aren't on the draft. Read the question carefully, because it asks for the one that should stay off. For each one, ask if the company still owns it. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which one does Bear still own?
[left 44]
table What happened | Still Bear's?
- @a Traded in | No, sold
- @b Exchanged | No
- @c Stolen | No
- @d Moved | ==@d+0.8 Yes==
[right]
answers
- @ok A packaging line moved between two of Bear's plants
- @x1 A forklift traded in toward the purchase of a new forklift
- @x2 A warehouse exchanged for another building in a like-kind exchange
- @x3 A delivery truck stolen and reimbursed by Bear's insurer
```

[a] The forklift went to a dealer, [x1] so that's a sale, just like Pete's truck. [b] The warehouse was exchanged for another building. [x2] The tax on that may be put off, but Bear doesn't own the old one anymore, so it needs a line. [c] The delivery truck was stolen, [x3] and the insurance paid for it. That's a disposition, too, and there could even be a gain. [d] The packaging line only moved, from one plant to the other. Bear still owns it, [ok] so there's nothing to report. It just stays on the depreciation schedule.

## Where to go next (outro)

So when you review a list, start with what isn't on it. [links] The full chapter is free on cpabear.com, with two whole reviews to work, practice questions, and a simulation. [next] In the next video, we'll come back to the buyer's name. Sometimes the buyer is a company, and you have to work out who really owns it. [date] See you there.
