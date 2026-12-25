---
number: 13.6
title: The accumulated adjustments // account and distributions
subtitle: When an S corporation still pays a dividend
bear: journal
links: S Corporation: the chapter, its practice questions, and a simulation
---

## Less than his basis, and still taxed (hook)

```screen
[left 44]
image honey-check 4:3 ;; A bear in a beekeeper's hat, holding a check and a tax form, looking puzzled beside rows of beehives
[right]
# How can $20,000 of this be taxed?
table Otto, from Sun Bear Inc.
- @bas Basis in his stock | $70,000
- @cash Cash he takes out | $60,000
- (hl@div+0.5) @div Dividend on his return | $20,000
```

Otto owns all of Sun Bear Inc., an S corporation that makes honey. [bas] His basis in the stock is $70,000. [cash] He takes out $60,000 in cash. In an S corporation, cash is tax free, up to your basis, and he has plenty. So none of it should be taxed. [div] But when he gets his tax forms, they say that $20,000 of it is a dividend. And that's correct. [title] In this video, you'll see where that dividend came from, and how to split any distribution into its parts.

## Two piles of money (piles)

```screen
# The old money has only been taxed once
timeline 0..6 pad=110
- @c0 0 Sun Bear starts
- @s0 3 S election
- 6 Today
- @cs span gray 0..3 Taxed to Sun Bear
- @ss span green 3..6 Taxed to Otto
table | C corporation years | S corporation years
- @n1 Who has paid tax on it? | Sun Bear | Otto
- @n2 What is it called? | @n2a Earnings and profits | @n2b AAA
- @n3 When Otto takes it out | @n3a Dividend | @n3b Tax free
```

Sun Bear wasn't always an S corporation. [c0] For the first few years, it was a C corporation. [s0] Then it made the election. So it has two piles of money. [cs] The first pile is from the C corporation years. [n1] Sun Bear paid tax on that, but Otto hasn't paid anything yet. [ss] The second pile is from the S corporation years, and that income went right onto Otto's own return. He's paid his tax. [n2] So the two piles have names. [n2a] The old one is called accumulated earnings and profits, or E and P. [n2b] The new one is called the accumulated adjustments account. Everybody calls it {AAA|triple A}. [n3] When Otto takes out the old money, [n3a] it's a dividend, just like it would've been before. [n3b] When he takes out the new money, it's tax free. If Sun Bear had always been an S corporation, there'd be no old pile, and you wouldn't need any of this.

## AAA is not basis (track)

```screen
# AAA skips the tax-exempt interest
table Sun Bear's 2025 | AAA | Otto's basis
- @t0 January 1 | $10,000 | $36,000
- @t1 Business income | 45,000 | 45,000
- (hl@t2+0.5) @t2 Tax-exempt interest | 0 | 4,000
- @t3 Fine | (2,000) | (2,000)
- @t4 Cash to Otto | (13,000) | (13,000)
- (total) @t5 December 31 | $40,000 | $70,000
```

So how big is the new pile? AAA is a running total that starts at zero on the day of the election. It moves a lot like Otto's stock basis, so let's do both, for 2025. [t0] They don't start at the same number, because basis has what he paid for the stock. [t1] Income goes into both. [t2] Now here's the difference. Tax-exempt interest goes into his basis, but it doesn't go into AAA. AAA is only for income that he's been taxed on. [t3] A fine comes out of both, [t4] and so does cash. [t5] So at the end of the year, AAA is $40,000, and Otto's basis is $70,000. Questions like to give you both numbers, and hope you'll mix them up.

## The order it comes out (order)

```screen
# The law picks the pile, and it starts with the new one
table | Where it comes from | For Otto
- @o1 1 | AAA | @o1b Tax free, and lowers his basis
- @o2 2 | Old earnings and profits | @o2b Dividend, and basis stays the same
- @o3 3 | What is left of his basis | @o3b Tax free, and lowers his basis
- @o4 4 | Anything more | @o4b Capital gain
```

Otto doesn't get to say which pile he's taking from. There's an order. [o1] The new money goes first, and that's good for him. [o1b] It's tax free, as long as he has the basis. [o2] When AAA is used up, the old earnings come out next. [o2b] That's a dividend. And notice that a dividend doesn't touch his basis. [o3] When that's gone, too, he gets back whatever basis is left, [o3b] and it's tax free. [o4] After that, there's nothing left to give back, [o4b] so the rest is a capital gain. Now you can see what happened at the start. He took out $60,000. The first $40,000 was AAA, and the other $20,000 was old earnings.

## Now make it $100,000 (try)

```screen
# How much is a dividend, and how much is a gain?
[left 60]
table Sun Bear, end of 2026 |
- @y1 AAA | $40,000
- @y2 Old earnings and profits | $25,000
- @y3 Otto's basis | $70,000
- @y4 Cash to Otto | $100,000
[right]
countdown
```

Let's say that he takes out more. In 2026, Sun Bear breaks even, so nothing changes until the last day of the year. [y1] AAA is still $40,000. [y2] There's $25,000 of old earnings. [y3] His basis is still $70,000. [y4] And on December 31, Sun Bear pays him $100,000. Find the dividend, and find the capital gain. [stop] Stop the video here, and work it out. [pause 8]

## Pour it down (pour)

```screen
# $100,000 runs down through four layers
svg h=580
<g data-at="p1"><text x="0" y="50" font-weight="500">AAA</text><text class="ax" x="0" y="96">Tax free</text><text x="500" y="50" text-anchor="end" font-weight="500">$40,000</text></g>
<g data-at="p1" data-fx="fade"><bar x="560" y="20" width="448" class="gray" /></g>
<g data-at="p2"><text x="0" y="196" font-weight="500">Old earnings</text><text class="ax" x="0" y="242">Dividend</text><text x="500" y="196" text-anchor="end" font-weight="500">$25,000</text></g>
<g data-at="p2" data-fx="fade"><bar x="1008" y="166" width="280" class="green" /></g>
<g data-at="p3"><text x="0" y="342" font-weight="500">Basis left</text><text class="ax" x="0" y="388">Tax free</text><text x="500" y="342" text-anchor="end" font-weight="500">$30,000</text></g>
<g data-at="p3" data-fx="fade"><bar x="1288" y="312" width="336" class="gray" /></g>
<g data-at="p4"><text x="0" y="488" font-weight="500">Anything more</text><text class="ax" x="0" y="534">Capital gain</text><text x="500" y="488" text-anchor="end" font-weight="500">$5,000</text></g>
<g data-at="p4" data-fx="fade"><bar x="1624" y="458" width="56" class="green" /></g>
--- @wrong
# Three ways to miss it
table If you got | You probably
- @x1 $60,000 dividend, no gain | Called all of it past AAA a dividend
- @x2 No dividend, $30,000 gain | Forgot about the old earnings
- @x3 $25,000 dividend, $30,000 gain | Took the dividend out of his basis
```

Think of it as pouring the $100,000 down through the layers. [p1] The first $40,000 fills the AAA layer. It's tax free, and his basis drops from $70,000 to $30,000. [p2] The next $25,000 is the old earnings. That's the dividend, and his basis stays at $30,000. [p3] The next $30,000 is that basis coming back to him, tax free. [p4] That's $95,000, so there's $5,000 left, and it's a capital gain. [wrong] If you got something else, look here. [x1] A $60,000 dividend means that you stopped at the second layer. But a dividend can't be more than the old earnings, and that's $25,000. [x2] If you got no dividend at all, you treated Sun Bear like it had always been an S corporation. [x3] And if your gain was $30,000, you took the dividend out of his basis. It never does that.

## When there's a loss, too (lossyr)

```screen
# Cash comes out before the loss does
table A year with a loss | AAA
- @l1 January 1 | $20,000
- @l2 Cash to Otto, all from AAA | (15,000)
- @l3 Loss for the year | (30,000)
- (total) @l4 December 31 | ($25,000)
note @l5 A loss can take AAA below zero ;; Cash never can
```

One more case, and it's about timing. [l1] Say that AAA is $20,000 on January 1. In that year, Sun Bear loses $30,000, and it pays Otto $15,000. If you took the loss first, AAA would be gone, and the cash would be a dividend. But that's not how it works. In a year that ends with a loss, you look at AAA before the loss. [l2] So all $15,000 comes from AAA, and it's tax free if he has the basis. [l3] Then you take off the loss, [l4] and AAA is negative. [l5] That's allowed, but only a loss or an expense can do it. Cash can't. And until new income brings it back above zero, nothing can come out of AAA. The next cash that he takes will come from the old earnings.

## All of it on one screen (recap)

```screen
# Cash from a former C corporation
recap
- @r1 AAA comes out first | @r1b Tax free
- @r2 Then the old earnings | @r2b A dividend, basis stays the same
- @r3 Then the basis that is left | @r3b Tax free
- @r4 Then everything else | @r4b Capital gain
```

Here are the layers one more time. [r1] AAA comes out first, [r1b] and it's tax free, up to his basis. [r2] Then the old earnings, [r2b] and that's a dividend. It doesn't touch his basis. [r3] Then the basis that's left, [r3b] tax free. [r4] And everything after that [r4b] is a capital gain.

## Your turn (question)

Now you try one from the book. It's Kodiak, another company that used to be a C corporation, and it pays its only owner $70,000. You'll need all four layers. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Derek uses all four layers
[left 46]
table Kodiak pays $70,000 |
- @a AAA | $20,000
- (hl@b) @b Old earnings | 10,000
- @c Basis left | 25,000
- (hl@d) @d Anything more | 15,000
- (total) @e To Derek | $70,000
[right]
answers
- @ok $10,000; $15,000
- @x1 $10,000; $25,000 ;; Takes the dividend out of his basis
- @x2 $25,000; $0 ;; Calls the gain a dividend
- @x3 $50,000; $0 ;; Stops at the second layer
```

[a] AAA goes first. That's $20,000, tax free, and Derek's basis drops from $45,000 to $25,000. [b] Next is $10,000 of old earnings, so that's the dividend. His basis doesn't move. [c] He gets back the $25,000 of basis. [d] That's $55,000 so far, [e] and he was paid $70,000, so the last $15,000 is a capital gain. [ok] The dividend is $10,000, and the gain is $15,000. [x1] If you got $25,000 for the gain, you took the dividend out of his basis. [x2] If you got a $25,000 dividend and no gain, you compared the cash with his basis, and called the difference a dividend. [x3] And $50,000 is everything after AAA. But there's only $10,000 of old earnings to pay it from.

## Where to go next (outro)

So before you call a distribution tax free, ask if the company used to be a C corporation. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on these layers. [next] In the next video, an owner who works for the company wants to skip the salary, and take only distributions. The IRS has something to say about that. [date] See you there.
