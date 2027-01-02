---
number: 12.6
title: Review a year of sales: // the trade-in nobody entered
subtitle: Three passes over one draft schedule
bear: camera
voice: Wren
spoken: shine
strip: Is it all here? | Is each amount right? | What kind of gain?
links: Review Exercise: Asset Disposition Schedules: the chapter, its practice questions, and a simulation
---

## Three neat lines (hook)

```screen
# A disposition schedule lists __@ti1 everything that was sold__
[left 40]
image moving 1:1 w=460
[right]
list plain
- @h1 Each sale, with __@h1b its gain or loss__
- @h2 The tax return // is __@h2b built on it__
- @h3 So before you sign, __@h3b* you review it__
--- @pete
# Would you __@ti2 sign this__?
table Pete's moving company, 2026 sales, in the draft | Gain (loss)
- @a Storage lot | ((@a1=black $56,000))
- @b Loading lift | ((@b1=black (3,000)))
- @c Trailer | ((@c1=black (7,000)))
- (total) @t Total | ((@t1=black $46,000))
text @u The real gain is __@u1* over $200,000__, and one sale is __@u2* missing__
```

When a business sells property, somebody has to make a list of [ti1] everything that was sold. [h1] It shows [h1b] the gain or loss on each sale. That's called a disposition schedule, [h2] and the tax return is [h2b] built on it. [h3] So before you sign the return, [h3b] you review it. [pete] Here's one for Pete. He owns a moving company, and this is a draft of everything that it sold in 2026. [a] There's a storage lot, [a1] with a gain of $56,000. [b] There's a loading lift, [b1] with a loss of $3,000, [c] and a trailer, [c1] with a loss of $7,000. [t] The total is [t1] $46,000, and it adds up. The software did the math, so of course it does. But would you [ti2] sign this? [u] The real gain is [u1] more than $200,000. And one of his sales [u2] isn't on here at all. [title] In this video, we'll review it in three passes. First, we'll [match] go through the papers, and find [truck] the sale that's missing. Then we'll check the amounts, for [lot] the lot, and for what [messages] the software noticed, and didn't. And last, we'll sort out [kind] what kind of gain it is.

## Start from the papers (match)

```screen
strip 1
# Go __@ti1 from the papers__ to the draft
svg h=480
<text x="24" y="36" font-weight="500" hl="l0">Pete's papers</text>
<text x="1080" y="36" font-weight="500" hl="l9">Lines in the draft</text>
<rect x="24" y="59" width="616" height="2" fill="var(--line)" /><rect x="1080" y="59" width="420" height="2" fill="var(--line)" />
<g data-at="d1"><picture name="empty-lot" x="76" y="148" width="90" height="84" /><text x="150" y="120">Closing statement: a lot</text></g>
<g data-at="d2"><picture name="forklift" x="76" y="248" width="90" height="84" /><text x="150" y="220">Bill of sale: a lift</text></g>
<g data-at="d3"><picture name="trailer" x="76" y="348" width="90" height="84" /><text x="150" y="320">Bill of sale: a trailer</text></g>
<g data-at="d4"><picture name="truck" x="76" y="442" width="90" height="84" /><text x="150" y="414">Invoice: a new truck</text></g>
<g data-at="d5!"><text class="ax" x="150" y="462" hl="d5b">$50,000 off for the old truck</text></g>
<g data-at="l1"><text x="1080" y="120">Storage lot</text></g>
<g data-at="l1+0.3"><text x="1080" y="220">Loading lift</text></g>
<g data-at="l1+0.6"><text x="1080" y="320">Trailer</text></g>
<path data-at="d1+1" data-fx="draw" data-d="0.7" d="M700 108H1040" stroke="var(--text)" stroke-width="3" fill="none" />
<path data-at="d2+1" data-fx="draw" data-d="0.7" d="M700 208H1040" stroke="var(--text)" stroke-width="3" fill="none" />
<path data-at="d3+1" data-fx="draw" data-d="0.7" d="M700 308H1040" stroke="var(--text)" stroke-width="3" fill="none" />
<path data-at="no!" d="M700 402H1040" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="4 14" fill="none" />
<g data-at="no!"><text x="1080" y="414" hl="no+0.6">No line</text></g>
--- @where
strip 1
# Where does a missing sale __@ti2 leave a trace__?
table If this happened | Look at
- @w1 A trade-in | __@w1b The invoice for the new one__
- @w2 A theft or a fire | __@w2b The insurance letter__
- @w3 The lender took it back | __@w3b The lender's Form 1099__
- @w4 It was junked | __@w4b The tax depreciation schedule__
- @w5 A sale to family | __@w5b The purchase agreement__
--- @roll
strip 1
# Can the totals __@ti3 show it, too__?
table The cost of his equipment, for tax | Amount
- @q1 On January 1, and the new truck: $240,000 + $140,000 | ((@q1b=black $380,000))
- @q2 On December 31 | ((@q2b=black (165,000)))
- (total) @q3 Cost of what left | ((@q3b=black $215,000))
- @q4 The lift and the trailer, in the draft | ((@q4b=black (90,000)))
- (total) @q5 Cost of something missing | ((@q5b* $125,000))
text @q6 The old truck __@q6b cost $125,000__
```

Here's the first question. Is it all here? [l1] If you start from the draft, you can check every line that's on it. But you still won't find [l9] the one that's missing. So go the other way. [l0] Start [ti1] from the papers, and look for each one on the draft. [d1] There's a closing statement for a lot, and it has a line. [d2] There's a bill of sale for the lift, and there it is. [d3] The trailer's here, too. [d4] Then there's an invoice for a new truck. That's something he bought, so why would it matter? [d5] Read to the bottom. The dealer took [d5b] $50,000 off the price for his old truck. [no] So he sold a truck, and there's no line for it. [where] It's easy to see how that happened, because nobody handed him a check. So where does a missing sale [ti2] leave a trace? [w1] For a trade-in, look at [w1b] the invoice for the new one. [w2] For a theft or a fire, it's [w2b] the letter from the insurance company. [w3] If a lender took the property back, there's usually [w3b] a {Form 1099|Form ten ninety-nine}. [w4] If something was junked, it's gone from [w4b] the tax depreciation schedule. [w5] And for a sale to family, you may have only [w5b] the agreement. [roll] The totals can [ti3] show it, too. [q1] Take the cost of all his equipment in January, and add the new truck. That's [q1b] $380,000. [q2] In December, the schedule shows only [q2b] $165,000. [q3] So equipment that cost [q3b] $215,000 left during the year. [q4] The lift and the trailer are [q4b] $90,000 of that. [q5] So something that cost [q5b] $125,000 is missing. [q6] And when Pete bought that old truck, [q6b] that's just what it cost.

## What did he make on the truck? (truck)

```screen
strip 1
# Is a trade-in __@ti1 a sale__?
[left 40]
image truck-sale 1:1 w=480
[right]
list plain
- @y1 Tax-free swaps are __@y1b* only for real estate__ ;; since 2018
- @y2 So he sold the old truck // __@y2b* to the dealer__
- @y3 The price is what the dealer allowed: // __@y3b $50,000__
--- @bas
strip 1
# What is his basis __@ti2 when he gives it up__?
table The old truck | Amount
- @b1 Basis on January 1, 2026 | ((@b1b=black $36,000))
- @b2 Depreciation for 2026: __@b2c half__ of __@b2a $14,400__ | ((@b2b=black (7,200)))
- (total) @b3 Basis that day | ((@b3b* $28,800))
--- @conv
strip 1
# How much depreciation __@ti9 in the year of sale__?
table What he sells | Depreciation that year
- @e1 Most equipment | __@e1b Half of a full year__
- @e2 Equipment, with the mid-quarter rule | __@e2b To the middle of the quarter__
- @e3 A building | __@e3b To the middle of the month__
- @e4 Bought and sold in the same year | __@e4b=yellow* None__
--- @gain
strip 1
# So what is the gain, and __@ti3 what kind__?
table The old truck | Amount
- @g1 Price | $50,000
- @g2 Basis | (28,800)
- (total) @g3 Gain | ((@g3b* $21,200))
- @g4 Depreciation, all years: $125,000 - $28,800 | ((@g4b=black $96,200))
text @g5 The gain is smaller, so __@g5b* all of it is ordinary__
--- @newt
strip 1
# What __@ti4 else__ does this change?
table The new truck's basis | Draft | Corrected
- @n1 Cash that he paid | $90,000 | $90,000
- @n2 Old truck, traded in | @n2a 0 | @n2b ((@n2c=black 50,000))
- (total) @n3 Basis | @n3a $90,000 | @n3b ((@n3c* $140,000))
```

So let's work out the line that should be there. Is a trade-in really [ti1] a sale? [y1] It used to be a tax-free swap. But since 2018, those are [y1b] only for real estate. [y2] So he sold his old truck [y2b] to the dealer, [y3] and the price is what the dealer allowed, [y3b] $50,000. [bas] Next, what's his basis on the day [ti2] when he gives it up? [b1] It started the year at [b1b] $36,000. [b2] A full year of depreciation would be [b2a] $14,400. But in the year that he lets it go, the truck gets [b2c] half of that, [b2b] or $7,200. [b3] So his basis is [b3b] $28,800. [conv] The draft had taken the whole year, because nobody told the software about the sale. So always check the depreciation [ti9] in the year of sale. [e1] For most equipment, it's [e1b] half of a full year, no matter which month it's sold in. [e2] If it's on the mid-quarter rule, count [e2b] to the middle of the quarter. [e3] For a building, count [e3b] to the middle of the month. [e4] And if he buys something and sells it in the same year, he gets [e4b] none. [gain] [g1] Take the price, [g2] subtract the basis, [g3] and the gain is [g3b] $21,200. Now, [ti3] what kind is it? [g4] The truck cost $125,000, so he's deducted [g4b] $96,200 over the years. [g5] The gain is smaller than that, [g5b] so all of it is recapture, and it's ordinary income. [newt] And what [ti4] else does this change? [n1] He paid $90,000 in cash for the new truck, [n2] and [n2a] the draft stopped there. [n2b] But he paid with the old truck, too, and that was worth [n2c] $50,000. [n3] [n3a] So his basis in the new one isn't $90,000. [n3b] It's the full price, [n3c] $140,000.

## The right line, the wrong number (lot)

```screen
strip 2
# The cash he got __@ti1 is not the price__
text @c0 The draft has a price of __@c0b=yellow $211,000__
stack max=380 Contract price for the lot: $380,000
- @c green 211 __@c1 $211,000__ ;; Cash to seller
- @m gray 150 __@m1 $150,000__ ;; Mortgage paid off
- @k dark 19 __@k1 $19,000__ ;; Commission
text @c3 If the buyer takes over the mortgage, __@c3b* it still counts__
--- @fix
strip 2
# What did he __@ti2 really gain__?
[left 32]
image empty-lot 1:1 w=380
[right]
table Storage lot | Draft | Corrected
- @g1 Price | $211,000 | @g1b ((@g1c=black $380,000))
- @g2 Basis | (155,000) | @g2b (155,000)
- @g3 Commission | 0 | @g3b ((@g3c=black (19,000)))
- (total) @g4 Gain | $56,000 | @g4b ((@g4c* $206,000))
```

Now the second pass. Is each amount right? [c0] The lot is on the draft, but look at the price, [c0b] $211,000. [c] That's [c1] on the closing statement, at the bottom, where it says cash to seller. And the cash that he got [ti1] isn't the price. The contract says $380,000. [m] Some of it paid off [m1] his mortgage. That's his own debt, so it doesn't make the price any lower. [k] And some went to [k1] the broker. [c3] And if the buyer had taken over his mortgage, [c3b] that would count, too. [fix] What did he [ti2] really gain? [g1] [g1b] Start with [g1c] $380,000. [g2] [g2b] Take off his basis, $155,000. [g3] The commission does count, [g3b] but it comes off here, [g3c] with the basis. [g4] [g4b] So the gain is [g4c] $206,000, and the draft had only $56,000.

## What the software noticed (messages)

```screen
strip 2
# What do the messages __@ti1 mean__?
buckets h=190
- @v1 ![magnifier] Two records don't match
  - @v1a This is called // __@v1b a validation check__
- @v2 ![siren] Something looks odd
  - @v2a This is called // __@v2b a diagnostic__
text @v3 Trace every message __@v3b* back to a paper__
--- @three
strip 2
# Pete's software left __@ti2 three messages__
table The software says | The paper says | So
- @m1 The lot's price doesn't match Form 1099-S | @p1 __@p1b $380,000__ | @s1 __@s1b Fix it__
- @m2 The lot has no depreciation | @p2 __@p2b It's bare land__ | @s2 __@s2b* Write a note__
- @m3 The lift's basis doesn't match the tax records | @p3 __@p3b $0__ | @s3 __@s3b Fix it__
--- @lift
strip 2
# The draft used the basis __@ti3 from his books__
[left 34]
image forklift 1:1 w=400
[right]
table Loading lift | Draft | Corrected
- @r1 Price | $22,000 | @r1b $22,000
- @r2 Basis | ((@r2c=black (25,000))) | @r2b ((@r2d=black 0))
- (total) @r3 Gain (loss) | ($3,000) | @r3b ((@r3c* $22,000))
--- @sis
strip 2
# Nobody __@ti4 warned you about this one__
[left 34]
image trailer 1:1 w=400
[right]
table The trailer, sold to Iris | Draft | Corrected
- @t1 Price | $9,000 | $9,000
- @t2 Basis | (16,000) | (16,000)
- (total) @t3 Loss | ($7,000) | ($7,000)
- @t5 Loss allowed | ($7,000) | @t5a ((@t5b* $0))
text @t4 Iris is __@t4b=yellow* his sister__
--- @ever
strip 2
# Is his loss __@ti8 gone for good__?
[left 40]
image loss-stays-in-the-family 1:1 w=460
[right]
list plain
- @t6 Say that Iris sells it at a gain
- @t7 His lost $7,000 // __@t6b* can make her gain smaller__
- @t8 Software __@t8b=yellow* can't read a bill of sale__, // so look at every buyer yourself
```

The software left some messages, too. [ti1] They come in two kinds. [v1] Sometimes two records don't match, [v1a] and that's called [v1b] a validation check. [v2] Sometimes one number just looks odd, [v2a] and that's [v2b] a diagnostic. [v3] Either way, you take each one [v3b] back to a paper. [three] Pete's software left [ti2] three of them. [m1] The first says that the price of the lot is wrong. The closing agent sent the IRS a {Form 1099-S|Form ten ninety-nine S}, [p1] with [p1b] the full price on it. [s1] You've [s1b] fixed that one. [m2] The second says that the lot has no depreciation. [p2] Well, [p2b] it's bare land. [s2] So the draft is right, and you [s2b] write down why. Don't change a number just to make a message go away. [m3] The third is about the loading lift. The draft has a basis that isn't zero, [p3] and the tax records say [p3b] zero. [s3] So [s3b] that one's wrong, too. [lift] [r1] [r1b] He sold the lift for $22,000. [r2] The draft used [r2c] the basis [ti3] from his books. [r2b] But for tax, he deducted the whole cost in the first year, so his basis is [r2d] zero. [r3] So he didn't lose $3,000. [r3b] All of [r3c] the $22,000 is gain. [sis] That's every message, so are you done? No, because [ti4] nobody warned you about the trailer. [t1] The price is right, [t2] the basis is right, [t3] and he did lose $7,000. [t4] But read the buyer's name on the bill of sale. It's Iris, and she's [t4b] his sister. [t5] A loss on a sale to your sister isn't allowed, even at a fair price, [t5a] so he can deduct [t5b] none of it. [ever] Is that loss [ti8] gone for good? For him, yes. [t6] But say that Iris sells the trailer at a gain someday. [t7] Then his $7,000 [t6b] can make her gain smaller. [t8] And notice why there was no message. The software [t8b] can't read a bill of sale, so it never knew who she was. You have to look at every buyer yourself.

## What kind of gain (kind)

```screen
strip 3
# Now __@ti1 every gain gets a kind__
table Corrected | Gain | Ordinary | Section 1231
- @a Storage lot | $206,000 | | @a1 ((@a2=black $206,000))
- @b Loading lift | 22,000 | @b1 ((@b2=black $22,000)) |
- @c Trailer | @c1 0 | |
- @d Old truck | 21,200 | @d1 ((@d2=black 21,200)) |
- (total) @t Total | __@t1 $249,200__ | @t2 ((@t3* $43,200)) | @t4 $206,000
--- @look
strip 3
# One more place to look: __@ti2 his last five returns__
[left 40]
image marked-return 1:1 w=440
[right]
list plain
- @l1 Did he deduct a Section 1231 loss // __@l1b in the last five years__?
- @l2 Then that much of this gain // __@l2b=yellow* would be ordinary__
- @l3 New software __@l3b may not have // the old returns__
--- @br
strip 3
# Can you __@ti3 explain the whole difference__?
bridge h=330 $
- @b0 (start) Draft | 46,000
- @x1 Lot | +150,000
- @x2 Lift | +25,000
- @x3 Trailer | +7,000
- @x4 Truck | +21,200
- @x5 (total) Corrected | 249,200
```

The third pass is the kind of gain. The amounts are right now, so [ti1] every gain gets a kind. [a] He used the lot in the business for years, and land has no depreciation. [a1] So it's all Section 1231 gain, [a2] $206,000. [b] The lift is all recapture, [b1] so that gain is ordinary, [b2] $22,000. [c] The trailer [c1] is zero. [d] And the truck is all recapture, too, [d1] so there's [d2] $21,200 more. [t] So the total is [t1] $249,200. [t2] Of that, [t3] $43,200 is ordinary. [t4] The rest is Section 1231 gain. [look] But there's one more place to look, and that's [ti2] his last five returns. [l1] If he deducted a Section 1231 loss [l1b] in any of those years, [l2] that much of this gain [l2b] would turn ordinary. [l3] And if the software is new this year, [l3b] it may not have the old returns. Say that he had no losses. [br] Last, [ti3] explain the whole difference. [b0] The draft had $46,000. [x1] The lot adds $150,000, and all of that came from copying the wrong number. [x2] The lift adds $25,000. [x3] The loss on the trailer comes out, and that adds $7,000. [x4] And the truck adds $21,200. [x5] That's $249,200, so nothing is left to explain.

## The order matters (recap)

```screen
strip done 3 @r3
# Three passes, __@ti1 and then the messages__
recap
- @r1 :files: Is it all here? | @r1b __@r1c* Start from the papers__
- @r2 :calculator: Is each amount right? | @r2b __@r2c* Contract price, tax basis, buyer__
- @r3 :tag: What kind of gain is it? | @r3b __@r3c* Recapture, then old losses__
- @r4 :message-square: Is every message traced? | @r4b __@r4c* Fix it, or write down why__
```

So go in this order. [r1] First, is it all here? [r1b] [r1c] Start from the papers, and not from the draft. [r2] Next, is each amount right? [r2b] Use [r2c] the contract price and the tax basis, and read the buyer's name. [r3] Then ask what kind of gain it is. [r3b] Look for [r3c] recapture, and then for old losses. There's no use doing that for the wrong number. [r4] [ti1] And take every message back to a paper. [r4b] Then [r4c] fix it, or write down why it's right.

## Where to go next (outro)

[links] So when you review a list, start with what isn't on it. [next] In the next video, we'll come back to the buyer's name. Sometimes the buyer is a company, and you have to work out who really owns it. [date] Thanks for watching.
