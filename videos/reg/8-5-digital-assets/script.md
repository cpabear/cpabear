---
number: 8.5
title: Digital assets
subtitle: One set of coins, and its basis all the way through
bear: rocket
---

## She never sold any (hook)

```screen
[left 44]
image first-coins 4:3 ;; A bear at a drawing desk covered in posters, looking at a phone that has just buzzed
[right]
# Does Zoe have anything to report?
list tight
- @a Paid in coins for a job
- @b Earned one more by holding them
- @c Swapped some for a new token
- @d Paid for a trip with the rest
text @e Dollars she received: ==@e+1 $0==
```

Zoe designs posters. Last year, a client offered to pay her in digital coins, and she likes to try new things, so she said yes. [a] That's where the coins came from. [b] She earned one more, just for holding on to them. [c] She swapped some for a new token. [d] And she paid for a trip with the rest. [e] She never got a single dollar for any of it, so she thinks that there's nothing to report. [title] In fact, she's been taxed four times. In this video, we'll follow those coins, step by step, and keep an eye on their basis.

## Treat it like stock (rule)

```screen
# A coin is property, not money
table | Money | A coin
- @a If somebody pays her with it | @a1 Income | @a2 Income
- @b If she trades it for something else | @b1 Not a sale | @b2 ==A sale==
- @c If she spends it | @c1 Not a sale | @c2 ==A sale==
text @d There is no like-kind exchange for coins. That rule is only for **real estate**.
```

There's one rule here, and almost everything comes from it. For tax, a digital coin isn't money. It's property, just like a share of stock. [a] If somebody pays her with it, [a1] [a2] it's income either way. But look what happens next. [b] [b1] When she trades dollars for something, nobody calls that a sale. [b2] When she trades a coin, she's sold it. [c] [c1] When she spends dollars on lunch, that's just lunch. [c2] When she spends a coin on lunch, she's sold the coin, and then bought the lunch. [d] And she can't put off the tax by calling it a like-kind exchange. That rule's only for real estate.

## The day she gets paid (earn)

```screen
# The coins are income on the day she gets them
[left 56]
doc Invoice ;; Zoe, for six posters
- @a Paid March 10, 2025 | 10 coins
- @b Worth, that day | $300 each
- (total) (hl@c) @c Income for 2025 | $3,000
[right]
cap @s She keeps track of
table @s
- @s1 Coins | 10
- @s2 Basis of each | $300
```

[a] So in March of 2025, she sends an invoice for six posters, and the client sends her 10 coins. [b] They're worth $300 each that day. [c] So she has $3,000 of income, just as if the client had paid in dollars. She works for herself, so it goes on her Schedule C. If she'd been an employee, it would be wages, on her W-2. [s] Now for the part that people forget to write down. [s1] She has 10 coins, [s2] and each one has a basis of $300. She's already been taxed on that much, so she won't be taxed on it again.

## Holding on (hold)

```screen
# Most of what happens next is not taxed
table What happens | Is it taxed?
- @a Each coin goes up to $400 | @a1 No
- @b She moves them to a wallet of her own | @b1 No
- @c She buys more coins with dollars | @c1 No
- (hl@d1) @d She gets a reward: 1 coin, worth $400 | @d1 Income: $400
```

Then the coins go up. [a] By the end of the year, each one is worth $400. [a1] She hasn't sold anything, so there's nothing to tax. [b] She moves them from the exchange to a wallet of her own. [b1] They're still hers, so that's nothing, either. [c] If she'd bought some more with dollars, [c1] that wouldn't be taxed. It would just give her a basis in the new ones. [d] But in January of 2026, she gets a reward. She'd set her coins aside to help run the network, which is called staking, and it pays her one coin, worth $400. [d1] That's income, on the day that she can use it. And because she's taxed on $400, that coin has a basis of $400.

## A swap is a sale (swap)

```screen
# Swapping one coin for another is a sale
stack @got max=2000 June 2026: 4 coins for a token worth $2,000
- @bas gray 1200 $1,200 ;; Basis: 4 × $300
- @gain green 800 $800 ;; Gain
table The gain | The new token
- @l1 Held since March 2025 | @n1 Basis: $2,000
- @l2 More than a year: ==long-term== | @n2 Its year starts over
```

In June, Zoe trades 4 of her first coins for a new token. [got] The token's worth $2,000. No dollars moved, but it's as if she sold the coins for $2,000, and then bought the token. [bas] Those 4 coins have a basis of $300 each, so that's $1,200. [gain] The other $800 is a gain. [l1] She's had them since March of last year. [l2] That's more than a year, so it's long-term. [n1] And what about the token? Its basis is $2,000, because that's what she gave up to get it. [n2] And its holding period starts all over again, on the next day. Don't carry the old $1,200 over. That's what a like-kind exchange would do, and this isn't one.

## So is a purchase (spend)

```screen
# Paying for the trip is a sale, too
stack @t max=3600 September 2026: 6 coins for a $3,600 trip
- @bas gray 1800 $1,800 ;; Basis: 6 × $300
- @gain green 1800 $1,800 ;; Long-term gain
note @same The same as two steps ;; Sell 6 coins for $3,600, and then pay for the trip in dollars
```

In September, she spends the other 6 on a trip to the coast. [t] The trip costs $3,600. It feels like shopping, but remember, a coin isn't money. [same] It's as if she sold the coins, and then paid with the cash. [bas] Their basis is 6 times $300, or $1,800. [gain] So she has another gain, of $1,800, and it's long-term, too. That would be true for a television, or for a cup of coffee. The gain on the coffee would be tiny, but it's there.

## Its whole life (life)

```screen
# Each time she is taxed, write down the new basis
svg h=440
<trail y="190" stops="a 210, b 630, c 1050, d 1470" />
<g data-at="a"><icon name="palette" x="210" y="76" size="64" /><text x="210" y="276" text-anchor="middle"><tspan font-weight="500">Earned</tspan><tspan class="ax" x="210" dy="46">$3,000 of income</tspan></text></g>
<g data-at="b"><icon name="gift" x="630" y="76" size="64" /><text x="630" y="276" text-anchor="middle"><tspan font-weight="500">Reward</tspan><tspan class="ax" x="630" dy="46">$400 of income</tspan></text></g>
<g data-at="c"><icon name="repeat" x="1050" y="76" size="64" /><text x="1050" y="276" text-anchor="middle"><tspan font-weight="500">Swapped</tspan><tspan class="ax" x="1050" dy="46">$800 gain</tspan></text></g>
<g data-at="d"><icon name="plane" x="1470" y="76" size="64" /><text x="1470" y="276" text-anchor="middle"><tspan font-weight="500">Spent</tspan><tspan class="ax" x="1470" dy="46">$1,800 gain</tspan></text></g>
<g data-at="a2"><text x="210" y="408" text-anchor="middle">Basis: $300 each</text></g>
<g data-at="b2"><text x="630" y="408" text-anchor="middle">Basis: $400</text></g>
<g data-at="c2"><text x="1050" y="408" text-anchor="middle">Token: $2,000</text></g>
<g data-at="d2"><text x="1470" y="408" text-anchor="middle">First 10: gone</text></g>
```

So look at it from the start. [a] She earned the coins. That was income, [a2] and it gave her a basis. [b] She got a reward. That was income, [b2] and it gave her a basis. [c] She swapped some, and that was a gain. [c2] The token got a basis of its own. [d] And she spent the rest, which was a gain. [d2] So those are gone. Four times she was taxed, and she never saw a dollar.

## Two more sales (try)

```screen
# What gain or loss does she have in November?
[left 58]
table What she sells for dollars | Gets
- @a The token from June | $1,500
- @b The coin from January | $650
[right]
countdown
[full]
text @c The next day, she buys the same token again. ==@c+2 Does that change anything?==
--- @done
# A $500 loss, and a $250 gain
table | Token | Coin
- @w1 She gets | $1,500 | $650
- @w2 Basis | 2,000 | 400
- (total) @w3 Gain or loss | ($500) | $250
note @wash The loss still counts ;; The wash sale rule is for stock and securities, not for coins like these
```

Now you do the last two. In November, she needs some cash, so she sells what's left. [a] The token that she got in June brings $1,500. [b] The coin from January brings $650. [c] The next day, she changes her mind about the token, and buys it back. What's her gain, or her loss, on each one? [stop] Stop the video here, and work it out. [pause 8] [done] [w1] Start with what she got, [w2] and take off the basis. The token's is $2,000, from the day of the swap. The coin's is $400, from the day of the reward. [w3] So she has a loss of $500, and a gain of $250. Both are short-term. [wash] And buying it back doesn't matter. With stock, that would be a wash sale, and she'd have to wait for her loss. But that rule only covers stock and securities, so here, the loss counts now.

## What the IRS already knows (report)

```screen
# Zoe has to say yes
[left 56]
doc Form 1040 ;; Zoe, 2026
- @q Any digital assets this year? | @y Yes
- @a Ordinary income | 400
- @b Long-term gains | 2,600
- @c Short-term loss | (250)
[right]
note @where Form 8949 ;; Each sale has a line
note @tot Schedule D ;; The totals
--- @f
# The broker's form does not tell the whole story
table What Zoe has | On Form 1099-DA?
- @b1 Sales through a broker | @b2 Yes
- @a1 Coins from the network, or a client | @a2 No
- @c1 The basis of what she sold | @c2 Only if bought there since 2026
text @own For the rest, she needs ==@own+0.6 her own records==
```

So here's her return for 2026. [q] First, there's a question that everybody has to answer. Did you receive, sell, or spend any digital assets? [y] For Zoe, it's a yes. [a] Then there's $400 of ordinary income, for the reward. [b] There's $2,600 of long-term gain, from the swap and the trip. [c] And from November, a short-term loss of $250. [where] Each sale gets a line on Form 8949, [tot] and the totals go to Schedule D. [f] So how much of this does the IRS know about already? There's a new form, the {1099-DA|ten ninety-nine D A}. [b1] It comes from a broker, like an exchange, [b2] and it shows what she sold there. [a1] It doesn't show the coins that she was given, [a2] by a client or by the network. [c1] And it only shows the basis [c2] if she bought the coins in that same account, in 2026 or later. [own] For everything else, it's up to her.

## Taxed, or not (recap)

```screen
# When is a coin taxed?
recap
- @r1 Paid in coins, or a reward | @r1b Income, at that day's value
- @r2 Bought, held, or moved | @r2b Not taxed
- @r3 Sold, swapped, or spent | @r3b Gain or loss
- @r4 Basis | @r4b Its value when she got it, or its cost
- @r5 A loss, and she buys it back | @r5b The loss still counts
```

So when is a coin taxed? [r1] When it comes in as pay, or as a reward, [r1b] it's income, at what it's worth that day. [r2] When she buys it, holds it, or moves it, [r2b] nothing happens. [r3] When she sells it, swaps it, or spends it, [r3b] there's a gain or a loss. [r4] Her basis is [r4b] what she was taxed on when she got it, or what she paid for it, with the fees. [r5] And if she sells at a loss, and buys it back, [r5b] the loss still counts.

## Your turn (question)

Now you try one from the book. Marcus does four things with digital assets in 2026, and only two of them matter. Keep the ordinary income apart from the capital gain. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# A reward is income, and a television is a sale
[left 56]
table What Marcus did | Income | Gain
- @a Staking reward | @a1 $400 | @a1 0
- @b Spent on a television | @b1 0 | @b1 $3,000
- @c Bought new units | @c1 0 | @c1 0
- @d Moved to his wallet | @d1 0 | @d1 0
eq @e Television: | @e1 $5,000 - $2,000 | @e2 **= $3,000**
[right]
answers
- @ok $400; $3,000
- @x1 $0; $3,000 ;; Waits for a sale to tax the reward
- @x2 $0; $3,400 ;; Calls the reward a gain
- @x3 $400; $0 ;; Forgets that spending is a sale
```

[a] The reward is income when he gets it, [a1] so that's $400. [b] The television is a sale. [e] It's worth $5,000, [e1] and the coins cost him $2,000. [e2] [b1] So that's a gain of $3,000. [c] [c1] Buying new coins with dollars is nothing, [d] and [d1] so is moving them to his own wallet. [ok] So it's $400 of income, and $3,000 of gain. [x1] If you said zero and $3,000, you waited for a sale before you taxed the reward. [x2] Zero and $3,400 has the right total, but the reward isn't a gain. [x3] And $400 and zero forgets that when you spend a coin, you've sold it.

## Where to go next (outro)

So treat a coin like a share of stock, and write down what it was worth on the day that you got it. [links] The full chapter is free on cpabear.com, along with practice questions on digital assets. [next] In the next video, somebody has a very good idea for paying less tax. They'll just have the money sent to someone else. We'll see how that goes, with a tree, and some fruit. [date] See you there.
