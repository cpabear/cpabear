---
number: 11.4
title: Taxable or not: // review four files
subtitle: Four clients, and the same questions for each one
bear: textbook
links: Nontaxable Disposition of Assets, and C Corporations: the chapters, practice questions, and a simulation
---

## Four folders on a desk (hook)

```screen
[left 34]
image three-folders 1:1 w=430
[right]
# How many of these are right?
table The client | The draft
- @f1 Ravi sold a lot, bought another | No gain
- @f2 Panda sold a lot to the city | $160,000 gain
- @f3 Elsa swapped land, and got cash | $30,000 loss
- @f4 Boyd's building, to his company | $180,000 gain
```

There are four folders on your desk. Each one has a client who let go of some property in 2027, and a draft that says how much is taxed. [f1] Ravi sold a lot and bought another one, so the draft says that he has no gain. [f2] Panda Industries sold a lot to the city, and it's taxed on $160,000. [f3] Elsa swapped some land, and she's deducting a loss of $30,000. [f4] And Boyd put a building into his own company, and he's taxed on $180,000. So how many of these are right? [title] None of them. In this video, we'll open each folder, ask the same questions, and fix it.

## The same questions, in order (ask)

```screen
# Ask in this order, and stop at the first yes
svg h=450
<g data-at="q1" data-fx="fade"><icon name="flame" x="200" y="10" size="100" /><text x="200" y="180" text-anchor="middle">Did they lose it?</text></g>
<g data-at="w1" data-fx="fade"><text x="200" y="385" text-anchor="middle" font-weight="500">Section 1033</text><text class="ax" x="200" y="435" text-anchor="middle">What did they reinvest?</text></g>
<g data-at="q2" data-fx="fade"><icon name="arrow-left-right" x="627" y="10" size="100" /><text x="627" y="180" text-anchor="middle">Real estate for</text><text x="627" y="230" text-anchor="middle">real estate?</text></g>
<g data-at="w2" data-fx="fade"><text x="627" y="385" text-anchor="middle" font-weight="500">Section 1031</text><text class="ax" x="627" y="435" text-anchor="middle">Did they get boot?</text></g>
<g data-at="q3" data-fx="fade"><icon name="factory" x="1053" y="10" size="100" /><text x="1053" y="180" text-anchor="middle">Into a corporation</text><text x="1053" y="230" text-anchor="middle">they control?</text></g>
<g data-at="w3" data-fx="fade"><text x="1053" y="385" text-anchor="middle" font-weight="500">Section 351</text><text class="ax" x="1053" y="435" text-anchor="middle">Did they get boot?</text></g>
<g data-at="q4" data-fx="fade"><icon name="banknote" x="1480" y="10" size="100" /><text x="1480" y="180" text-anchor="middle">None of these</text></g>
<g data-at="w4" data-fx="fade"><text x="1480" y="385" text-anchor="middle" font-weight="500">A sale</text><text class="ax" x="1480" y="435" text-anchor="middle">All the gain is taxed</text></g>
<trail y="300" stops="q1 200, q2 627, q3 1053, q4 1480" />
```

Here's what you ask, and the order matters. [q1] First, did they lose it? That's a fire, a theft, or a city that's taking it. [w1] If so, it's an involuntary conversion, and you look at what they reinvested. [q2] If not, did they trade real estate for real estate, and was it all for business or investment? [w2] Then it's a like-kind exchange, and you look for boot. [q3] And if it's not that, did they put it into a corporation that they control, for stock? [w3] That was Section 351, back when we formed one. [q4] If it's no three times, [w4] then it's just a sale, and the gain is taxed. There are a few other ways out, like a sale of your own home, but these four files don't need them.

## Ravi's folder (ravi)

```screen
# Follow the cash from Ravi's lot
svg h=300
<g data-at="a1" data-fx="fade"><icon name="user-round" x="150" y="30" size="110" /><text x="150" y="215" text-anchor="middle" font-weight="500">The buyer</text></g>
<road y="85" from="270" to="700" data-at="b2" /><text class="ax" data-at="b2" x="485" y="45" text-anchor="middle">$240,000</text>
<g data-at="b2" data-fx="fade"><icon name="landmark" x="840" y="30" size="110" /><text x="840" y="215" text-anchor="middle" font-weight="500">Ravi's bank account</text></g>
<road y="85" from="980" to="1410" data-at="c2" /><text class="ax" data-at="c2" x="1195" y="45" text-anchor="middle">Two months later</text>
<g data-at="c2" data-fx="fade"><icon name="land-plot" x="1530" y="30" size="110" /><text x="1530" y="215" text-anchor="middle" font-weight="500">Another lot</text></g>
eq @a1 $240,000 | @a2 - $150,000 of basis | @a3 = $90,000 of gain
text @s! ==@s+0.3 All $90,000 is taxed==
```

Open the first one. [a1] Ravi sold a vacant lot for $240,000. [a2] His basis was $150,000, [a3] so his gain is $90,000. Two months later, he bought another lot for the same price. The draft calls that a like-kind exchange. Did he lose the lot? No. He put it up for sale. [b2] Was it real estate for real estate? Look at where the money went. The closing statement says that it was wired to his bank account. So what do you think? [pause 1.5] It was a sale for cash. There wasn't an intermediary, [c2] and it doesn't matter how fast he bought the next one. And no company was involved. [s] So that's a sale, and he's taxed on all $90,000. His basis in the new lot is what he paid for it.

## Panda's folder (panda)

```screen
# Panda had to sell, so most of the gain waits
stack @a1 max=260 The $260,000 from the city
- @a4 gray 230 $230,000 ;; Spent on another lot
- @k2 green 30 $30,000 ;; Kept
stack @a3 max=260 Its $160,000 gain
- @w gray 130 $130,000 ;; Waits
- @s green 30 $30,000 ;; Taxed now
list plain
- @l The city's letter came before the sale
- @c1 So it's an ==@c1+1 involuntary conversion==
```

[a1] Panda sold its parking lot to the city for $260,000. [a3] Its basis was $100,000, so its gain is $160,000. The draft says that it's a sale, so it's all taxed. But go through the folder, and [l] there's a letter from the city. It says that they're going to take that lot for a road, and it came before Panda sold. So did Panda lose it? [c1] It did. It signed a sale, but it didn't have a choice. That's a threat of condemnation. [a4] Then it bought another lot for $230,000, and it made the election. So what did it keep? [k2] $30,000. [s] That's all that's taxed. [w] The other $130,000 waits. Before you close the folder, check the date on the new lot. This was business real estate, so Panda had three years after 2027.

## Elsa's folder (elsa)

```screen
# Elsa's land went down, and she got some cash
[left 50]
table In Elsa's folder | Amount
- @a1 Land she got | $270,000
- @a2 Cash she got | 30,000
- @a3 Her basis in the old land | (420,000)
- (total) @a4 Her loss | ($120,000)
[right]
table The questions | Elsa
- @b1 Did she lose it? | No
- @b2 Real estate for real estate? | @c2 Yes
- (total) @s! Loss she can deduct | ==@s+0.5 $0==
- @n! Her basis in the new land | @n2! $390,000
```

Now Elsa. She had some land as an investment, and it's gone down. She traded it for other land. [a1] What she got is worth $270,000, [a2] and she got $30,000 in cash, too. [a3] She'd paid $420,000 for the old land, [a4] so she's down $120,000. The draft says that she got $30,000 of boot, so she can deduct $30,000 of the loss. That sounds about right, doesn't it? With a gain, you'd be taxed up to the boot. [b1] So ask the questions. She didn't lose it. [b2] [c2] But it is real estate for real estate, and Section 1031 isn't a choice. So how much of the loss does she get? [pause 2] [s] None of it. Boot can bring out a gain, but it never brings out a loss. The whole loss waits. [n] So her new basis has to be higher than what the land's worth. [n2] It's $270,000, plus the $120,000 that's waiting.

## Boyd's folder is yours (try)

```screen
# The last folder is yours
[left 60]
table In Boyd's folder | Amount
- @a1 His building is worth | $500,000
- @a2 His basis | (320,000)
- (total) @a3 His gain | $180,000
- @a4 Stock he got, all of it | $460,000
- @a5 Cash he got | 40,000
[right]
countdown How much is taxed?
image like-kind-bridge 1:1 w=280
```

The last folder is yours. Boyd started a corporation, and he put a building into it. [a1] It's worth $500,000, [a2] his basis is $320,000, [a3] and so the gain is $180,000. [a4] He got all of the stock, [a5] and the company paid him $40,000 in cash. The draft says that it's a sale to his own company, and taxes the whole gain. Ask the three questions. How much is taxed? [stop] Stop the video here, and work it out. [pause 8]

## Boyd's folder (boyd)

```screen
# Boyd still owns it, through his stock
[left 68]
table The questions | Boyd
- @b1 Did he lose it? | No
- @b2 Real estate for real estate? | @c2 No, for stock
- @b3 Into a corporation he controls? | @c3 Yes, he has all of the stock
- (total) @s Taxed now | ==@s+0.5 $40,000, the cash==
- @w Waits | $140,000
[right]
image exchange 1:1 w=360
```

[b1] He didn't lose it. [b2] Was it real estate for real estate? He gave a building, [c2] but he got stock, so no. [b3] Did it go into a corporation that he controls? [c3] Yes. He got stock for it, and he has all of the stock. So that's Section 351, [s] and he's taxed on the smaller of the boot and the gain. The boot is his $40,000 of cash. [w] The other $140,000 waits. So the draft had the right gain, but it stopped before the third question.

## What the papers tell you (papers)

```screen
# The papers answer the questions
[left 68]
table In the folder | What it tells you
- @p1 The closing statement | Who got the cash
- @p2 The exchange agreement | Who held the money, and from when
- @p3 The 45-day notice | What was named, and when
- @p4 The city's letter, or the claim | If they really lost it
- @p5 Leases and tax returns | How they used the property
[right]
image bridge 1:1 w=360
```

You might've noticed that the answer was usually in the papers, and not in what the client said. [p1] The closing statement tells you who got the cash. That's the one that gave Ravi away. [p2] If he'd had an exchange, there'd be an agreement with an intermediary, and it'd be signed before the sale. [p3] There'd be a 45-day notice, with a date on it. [p4] For a conversion, look for the city's letter, or the insurance claim. [p5] And leases and old tax returns tell you if it was really held for a business or an investment. If a paper's missing, ask for it before you sign off.

## The whole thing (recap)

```screen
# None of the four drafts was right
svg h=470
<g data-at="r1" data-fx="fade"><icon name="folder" x="200" y="10" size="120" /><text x="200" y="200" text-anchor="middle" font-weight="500">Ravi</text><text class="ax" x="200" y="280" text-anchor="middle">The draft</text><text x="200" y="325" text-anchor="middle" style="fill:var(--quiet)">No gain</text></g>
<g data-at="g1" data-fx="fade"><text class="ax" x="200" y="410" text-anchor="middle">After your review</text><text x="200" y="455" text-anchor="middle" font-weight="500">$90,000 gain</text></g>
<g data-at="r2" data-fx="fade"><icon name="folder" x="627" y="10" size="120" /><text x="627" y="200" text-anchor="middle" font-weight="500">Panda</text><text class="ax" x="627" y="280" text-anchor="middle">The draft</text><text x="627" y="325" text-anchor="middle" style="fill:var(--quiet)">$160,000 gain</text></g>
<g data-at="g2" data-fx="fade"><text class="ax" x="627" y="410" text-anchor="middle">After your review</text><text x="627" y="455" text-anchor="middle" font-weight="500">$30,000 gain</text></g>
<g data-at="r3" data-fx="fade"><icon name="folder" x="1053" y="10" size="120" /><text x="1053" y="200" text-anchor="middle" font-weight="500">Elsa</text><text class="ax" x="1053" y="280" text-anchor="middle">The draft</text><text x="1053" y="325" text-anchor="middle" style="fill:var(--quiet)">$30,000 loss</text></g>
<g data-at="g3" data-fx="fade"><text class="ax" x="1053" y="410" text-anchor="middle">After your review</text><text x="1053" y="455" text-anchor="middle" font-weight="500">No loss</text></g>
<g data-at="r4" data-fx="fade"><icon name="folder" x="1480" y="10" size="120" /><text x="1480" y="200" text-anchor="middle" font-weight="500">Boyd</text><text class="ax" x="1480" y="280" text-anchor="middle">The draft</text><text x="1480" y="325" text-anchor="middle" style="fill:var(--quiet)">$180,000 gain</text></g>
<g data-at="g4" data-fx="fade"><text class="ax" x="1480" y="410" text-anchor="middle">After your review</text><text x="1480" y="455" text-anchor="middle" font-weight="500">$40,000 gain</text></g>
```

So here are all four, and none of them came out the way the draft did. [r1] Ravi had the cash in his hands, [g1] so it's all taxed. [r2] Panda had to sell, [g2] so it's taxed on what it kept. [r3] Elsa traded land for land, [g3] so her loss waits, and she can't choose. [r4] And Boyd still owns his building through the stock, [g4] so only the cash is taxed.

## One from the book (question)

Now one from the chapter. This time, nobody's made the mistake yet. The company has land that's gone down in value, and it wants to take the loss. There are four ways to do the deal. For each one, ask what the company gets, and who it gets it from. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# To take the loss, it has to be a real sale
[left 64]
answers
- @ok Sell the land for cash to an unrelated buyer, then buy the other land
- @x1 Exchange the land directly with the owner of the other parcel ;; Land for land, so the loss waits
- @x2 Transfer the land to a qualified intermediary, which buys the other land ;; Still an exchange
- @x3 Sell the land for cash to Bear's sole shareholder, then buy the other land ;; A loss on a sale to a related party
[right]
image family 1:1 w=380
```

Bear's land is worth $380,000, and its basis is $500,000. So there's a $120,000 loss, and it wants to use it. [ok] It has to sell the land for cash, to somebody who isn't related, and then go and buy the other piece. That's what Ravi did, and it cost him. But with a loss, it's just what you want. [x1] If it trades with the other owner, that's land for land, and the loss waits. [x2] An intermediary doesn't change that. It's still an exchange. [x3] And the last one is a sale for cash, but the buyer owns all of Bear. You can't deduct a loss on a sale to somebody who owns more than half of the company.

## Where to go next (outro)

So don't start with what the draft says. Start with the questions. [links] There's a simulation on cpabear.com where you review a draft memo just like this. This chapter's there, too, and so is the one with Section 351. It's all free. [next] That's four videos on gains that wait. Next, you'll sell some business property. The gain is often taxed like a long-term gain. But a loss from the last five years can change that. [date] See you there.
