---
number: 11.5
title: The dividends-received // deduction
subtitle: Three rates, one limit, and the loss that turns the limit off
bear: pie
links: C Corporation: the chapter, its practice questions, and a simulation
---

## $100 that shrinks on the way up (hook)

```screen
# The same $100 is taxed three times
svg h=330
<g data-at="p" data-fx="fade"><icon name="factory" x="110" y="64" size="116" /></g>
<g data-at="k" data-fx="fade"><icon name="building-2" x="597" y="64" size="116" /></g>
<g data-at="g" data-fx="fade"><icon name="building" x="1083" y="64" size="116" /></g>
<g data-at="o" data-fx="fade"><icon name="user-round" x="1570" y="64" size="116" /></g>
<road y="122" from="206" to="501" data-at="d1" />
<road y="122" from="693" to="987" data-at="d2" />
<road y="122" from="1179" to="1474" data-at="d3" />
<text data-at="d1" x="353" y="84" text-anchor="middle" font-weight="500">$79</text>
<text data-at="d2" x="840" y="84" text-anchor="middle" font-weight="500">$62.41</text>
<text data-at="d3" x="1327" y="84" text-anchor="middle" font-weight="500">$49.30</text>
<g data-at="p"><text x="110" y="244" text-anchor="middle" font-weight="500">Polar</text><text class="ax" x="110" y="294" text-anchor="middle">Tax: $21</text></g>
<g data-at="k"><text x="597" y="244" text-anchor="middle" font-weight="500">Kodiak</text><text class="ax" x="597" y="294" text-anchor="middle">Tax: $16.59</text></g>
<g data-at="g"><text x="1083" y="244" text-anchor="middle" font-weight="500">Grizzly</text><text class="ax" x="1083" y="294" text-anchor="middle">Tax: $13.11</text></g>
<g data-at="o"><text x="1570" y="244" text-anchor="middle" font-weight="500">The owner</text><text class="ax" x="1570" y="294" text-anchor="middle">Taxed again</text></g>
text @half More than ==@half+0.8 half== is gone before a person sees any of it
```

[p] Polar Inc. makes $100 of profit. It pays 21% to the government, and it pays the other [d1] $79 to its shareholder, Kodiak. [k] Kodiak is a corporation, too. So that $79 is income, and it pays 21% of that. [d2] It passes on what's left, $62.41, [g] to Grizzly, which pays the tax again. [d3] By the time the money gets to [o] a real person, there's only $49.30, and that person still has to pay tax on it. [half] That's one profit, taxed again and again, just because it passed through more hands. [title] In this video, you'll learn the deduction that stops this, how to work it out, and the one odd case where making less money gives you more of it.

## Three rates (rates)

```screen
# The more it owns, the more it deducts
stack max=100 How much of the payer Kodiak owns
- @r1 gray 20 Deduct 50% ;; Under 20%
- @r2 gray 60 Deduct 65% ;; 20% to under 80%
- @r3 green 20 Deduct 100% ;; 80% or more
[left 50]
note @dom A domestic payer ;; It already paid U.S. tax
[right]
note @paid Dividends received ;; Never the ones it pays out
```

It's called the dividends-received deduction. When a corporation gets a dividend from another domestic corporation, it takes some of it back off. How much depends on how much of the payer it owns. [r1] Under 20%, it deducts half of the dividend. [r2] From 20% up to just under 80%, it's 65%. [r3] And at 80% or more, it's all of it. By then, the two are really one business, so moving the money around shouldn't cost any tax. [dom] For this deduction, the payer is a domestic corporation, because the point is that this profit has already been taxed here. A dividend from a foreign one has rules of its own. [paid] And it's only for dividends that come in. An ordinary corporation can't deduct the ones that it pays out.

## Two numbers, and take the smaller (limit)

```screen
# The deduction has a limit
table Kodiak owns 30% of Polar | Amount | 65% of it
- @a The dividends | $80,000 | $52,000
- @b Its taxable income | 70,000 | 45,500
- (total) @c The smaller one | | $45,500
--- @in
# Which taxable income is it?
table Kodiak's return | For the limit
- @i0 Income or loss from its business | Counted
- @i2 The dividends | Counted
- @i1 The charitable deduction | Already taken off
- @o1 This deduction | Not yet
- @o2 The one for an old operating loss | Not yet
- @o3 A capital loss carried back | Not yet
```

Here's how to work it out. Say that Kodiak owns 30% of Polar, and it gets $80,000 of dividends. [a] 65% of that is $52,000. But there's a limit. Take the same 65%, and use it on taxable income. [b] Kodiak has $70,000 of taxable income this year, so the limit is $45,500. [c] It takes the smaller one, $45,500. [in] Be careful about which taxable income you use. [i0] It has the income or the loss from Kodiak's business, [i2] and the dividends are still in it. [i1] The charitable deduction, from the last video, has already come off. But three other things haven't. [o1] This deduction itself, [o2] the one for an old operating loss, [o3] and any capital loss that's carried back. One more thing. The 100% rate doesn't have this limit. It's only for the 50% and the 65%.

## When the limit turns off (loss)

```screen
# A loss turns the limit off
table | Full deduction | The limit
- @a Taxable income before it | $50,000 | $50,000
- @b2 The deduction | @b1 (52,000) | @b2 (32,500)
- (total) @c2 Taxable income | @c1 ($2,000) | @c2 $17,500
text @rule If the full deduction makes a loss, ==@take take the full deduction==
```

Now the odd part. Suppose that business was worse, and Kodiak had only $50,000 of taxable income. [a] The limit would be 65% of that. [b2] That's $32,500, [c2] and Kodiak would pay tax on $17,500. But before you use the limit, try the full deduction. [b1] $50,000 less $52,000 [c1] is a loss of $2,000. [rule] And here's the exception. If the full deduction makes a net operating loss, or makes one bigger, the limit doesn't apply at all. [take] So Kodiak deducts the whole $52,000, and it pays nothing. It made less money, and it got a bigger deduction.

## The jump in the line (jump)

```screen
# Less income, and a bigger deduction
chart h=560 x=0..110000 y=0..60000:20000 $ xt="0 Less income, 110000 More income"
- @lim vline gray 80000 at=81500,8000 ;; Income: $80,000
- @los vline gray 52000 at=27500,8000 ;; Income: $52,000
- @ln line green 0,52000 52000,52000 52000,33800 80000,52000 110000,52000
- @p3 dot dark 97000,52000 at=94000,44800 ;; $52,000
- @p1 dot dark 70000,45500 at=63000,28500 ;; $45,500
- @p2 dot dark 45000,52000 at=33000,44800 ;; $52,000
small @ln Kodiak's deduction, by its taxable income before the deduction
```

Here's the whole rule in one line. [ln] Kodiak's income is along the bottom, and its deduction goes up the side. [p3] Way over on the right, there's plenty of income, so it gets the full $52,000. Now go left. [lim] Under $80,000, the limit takes over, [p1] and the deduction falls along with the income. Then [los] you get to $52,000, and the line jumps back up. [p2] To the left of that, the full deduction makes a loss, so the limit is gone. That jump is what the exam likes to ask about. So always test for a loss before you use the limit.

## Work out two years for Grizzly (try)

```screen
# What does Grizzly deduct each year?
[left 60]
table Grizzly owns 12% | Year A | Year B
- @a Dividends | $60,000 | $60,000
- @b Taxable income before it | $40,000 | $25,000
[right]
countdown
--- @go
# Year B makes a loss, and Year A does not
table Grizzly | Year A | Year B
- @t1 50% of the dividends | $30,000 | $30,000
- @t2 If it takes all of that | @t2a $10,000 ;; Still income | @t2b ($5,000) ;; A loss
- @t3a The limit | @t3a $20,000 | @t3b Turned off
- (total) @t4a The deduction | @t4a $20,000 | @t4b $30,000
```

You try it. Grizzly has a smaller piece of Polar, only 12%. [a] It gets $60,000 of dividends each year. [b] One year, its taxable income is $40,000, and the other year, it's $25,000. [stop] Stop the video here, and work it out. [pause 8] [go] At 12%, the rate is one half. [t1] So the full deduction is $30,000. [t2] Now try it. [t2a] In the first year, that leaves $10,000 of income. There's no loss, so [t3a] the limit applies, and half of $40,000 is $20,000. [t4a] Grizzly deducts $20,000. [t2b] In the second year, the full deduction makes a loss of $5,000. [t3b] So forget the limit, [t4b] and deduct all $30,000.

## Dividends that get nothing (none)

```screen
# If nobody was taxed on it, there is nothing to undo
table A dividend from | Deduction | Because
- @n1 A real estate investment trust | None | It deducts what it pays
- @n2 A tax-exempt corporation | None | It never paid tax
- @n3 A bond fund | None | It passes on interest
--- @hold
# Kodiak has to keep the stock for a while
timeline 0..90 pad=90
- @w span row=2 gray 0..90 91 days
- @h span row=1 green 38..52 2 weeks
- @x 45 The ex-dividend date
text @need It needs **more than 45 days** in that window
```

Some dividends don't qualify at all. The idea is to stop a second tax, so somebody has to have paid the first one. [n1] A real estate investment trust gets to deduct the dividends that it pays, so it hasn't. [n2] A corporation that's exempt from tax never paid any. [n3] And a mutual fund that owns bonds is only passing on interest. A fund that owns stocks can qualify, for the part that came from good dividends. [hold] There's a waiting rule, too. Kodiak can't buy a stock just before the dividend, collect it, sell the next week, and still take the deduction. [x] Find the ex-dividend date. If you buy on that date, or later, you don't get the dividend. [w] Now take the 91 days around it. [need] Kodiak needs more than 45 of those days. [h] If it holds the stock for two weeks, the whole dividend is taxed.

## In this order (recap)

```screen
# Five steps, in this order
recap
- @r1 Does the dividend qualify? | @r1b Domestic, taxed once, held long enough
- @r2 Find the rate | @r2b 50%, 65%, or 100%
- @r3 Try the full deduction | @r3b Is there a loss?
- @r4 If there is a loss | @r4b Keep the full deduction
- @r5 If there is not | @r5b Take the smaller one
```

So work in this order. [r1] First, does the dividend qualify? [r1b] It comes from a domestic corporation that paid tax, and the stock was held long enough. [r2] Then find the rate, [r2b] from the percentage that it owns. [r3] Try the full deduction, [r3b] and look for a loss. [r4] If there is one, [r4b] you're done. [r5] If there isn't, work out the limit, [r5b] and take the smaller number.

## Your turn (question)

Now you try one from the book. Bear Co. had a bad year in its own business, and then it got a big dividend. Put the two together before you do anything else. And be careful. A loss from operations isn't the same as a loss after the deduction. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Bear still has income, so the limit applies
[left 54]
table Bear, 2026 | Amount
- @a Loss from operations | ($20,000)
- @b Dividends received | 200,000
- (total) @c Before the deduction | $180,000
- @d 65% of the dividends | $130,000
- @e 65% of $180,000 | $117,000
[right]
answers
- @x1 $90,000 ;; The 50% rate
- @x2 $97,500 ;; Deducts what Bear paid
- @ok $117,000
- @x3 $130,000 ;; No limit
```

[a] Bear lost $20,000 in its own business. [b] Add the $200,000 of dividends, [c] and it has $180,000. It owns 40% of Grizzly, so the rate is 65%. [d] The full deduction would be $130,000. Try it. It leaves $50,000, so there's no loss, and the limit applies. [e] 65% of $180,000 is $117,000. That's the smaller number, [ok] so that's the answer. Now the wrong ones. [x1] $90,000 uses the 50% rate, which is for owning less than 20%. [x2] $97,500 takes off the dividends that Bear paid to its own shareholders, and those are never a deduction. [x3] And $130,000 skips the limit. That's the trap. The business lost money, but Bear didn't end up with a loss.

## Where to go next (outro)

So try the full deduction first, and let the loss tell you what to do. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation that puts this deduction together with charitable gifts. [next] In the next video, we'll add old losses, and take every one of these limits in the right order. [date] See you there.
