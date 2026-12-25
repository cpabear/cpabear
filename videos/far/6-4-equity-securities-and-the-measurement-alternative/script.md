---
number: 6.4
title: Equity securities and // the measurement alternative
subtitle: What to do when there is no price to look up
bear: crystal-ball
question: MCQ-FAR-01145
links: Investments: the chapter, practice questions, and simulations
---

## One line moves, one does not (hook)

```screen
# Koala Co. buys two stocks for $30,000 each
[left 50]
cap @a Honeycomb Foods
chart h=480 x=0..12 y=26000..38000:4000 $ xt="0 Bought, 12 A year later"
- @a line dark 0,30000 1,31200 2,29600 3,28200 4,29500 5,31800 6,30900 7,32600 8,35200 9,34100 10,35600 11,33000 12,34000 dur=2.6
[right]
cap @b Burrow Labs
chart h=480 x=0..12 y=26000..38000:4000 $ xt="0 Bought, 12 A year later"
- @b line dark 0,30000 12,30000 dur=2.6
[full]
text @priv Honeycomb is listed on an exchange, and Burrow is private
```

On the same day, Koala Co. buys stock in two companies, for $30,000 each. [a] Here's the first one, a year later. The price moved nearly every day, and now the stock is worth $34,000. [b] And here's the second. It's a flat line. So is Burrow Labs the steadier company? You can't tell. [priv] Honeycomb is listed on an exchange, so anyone can look up its price. Burrow is private. Its line is flat because there's no price to look up, not because nothing happened. [title] In this video, you'll learn how to report a stock with a price, how to report one without, and which evidence is good enough to move that second line.

## Two branches (branch)

```screen
# Can you look up the price?
tree
- @q Stock, with no significant influence
  - @yes Yes: listed ;; Honeycomb Foods
    - @fv Fair value ;; At every balance sheet date
  - @no No: private ;; Burrow Labs
    - @alt Cost, adjusted ;; If it elects the measurement alternative
note @none No amortized cost, and no OCI ;; @ni Changes go in net income on both branches.
```

First, make sure that you're on the right part of the map. [q] Koala owns about 2% of each company, so it doesn't have significant influence over either one. If it did, it would use the equity method, and that's the next video. [yes] When a stock is listed, its fair value is easy to find. The rule calls that readily determinable. [fv] So Koala reports the stock at fair value, every time. [no] When a company is private, there's often no price like that. [alt] So for a stock like Burrow, Koala may elect the measurement alternative. That means cost, adjusted only when there's good evidence. It's a choice, one investment at a time. Without it, Koala has to estimate a fair value every time. [none] Notice what isn't here. Stock never matures, so there's no amortized cost to climb toward. And stock can't be available for sale, so nothing waits in OCI. [ni] On both branches, the changes go in net income.

## The listed stock (listed)

```screen
# Listed: count each change once
[left 54]
chart h=560 x=0..2 y=26000..38000:4000 $ xt="0 Bought, 1 Year 1 ends, 2 Sold"
- @c1 line gray 0,30000 0.15,31400 0.3,28600 0.5,31600 0.7,35000 0.85,35600 1,34000 dur=1.6
- @c2 line gray 1,34000 1.15,32700 1.3,33900 1.5,36200 1.7,35200 1.85,36300 2,37000 dur=1.6
- @c1 dot dark 1,34000 at=0.78,31300 ;; $34,000
- @c2 dot dark 2,37000 at=1.62,33900 ;; $37,000
[right]
table Net income | Gain
- @g1 Year 1 | $4,000
- @g2 Year 2, on the sale | 3,000
- @g3 (total) In all | $7,000
--- @entry
# The sale starts from what is on the books
journal Koala sells Honeycomb for $37,000
- @entry Dr Cash | 37,000
- @e2 Cr Investment in equity securities | 34,000
- @e3 Cr Gain on sale of investments | 3,000
note @div Dividends are income ;; They do not change the investment.
```

Take Honeycomb first. [c1] At the end of Year 1, the stock is worth $34,000. [g1] Koala hasn't sold anything, but the $4,000 gain still goes in net income. [c2] In Year 2, it sells for $37,000. [g2] How big is the gain now? It's $3,000, not $7,000. [g3] The first $4,000 was already counted, and it can't be counted twice. [entry] The entry shows you why. Koala gets $37,000, [e2] and takes the stock off the books at $34,000, which is where Year 1 left it. [e3] The gain is what's left, $3,000. [div] And if Honeycomb pays a dividend along the way, that's dividend income. It doesn't touch the investment. Remember that, because in the next video, dividends work differently.

## The private stock (private)

```screen
# Private: the line moves in steps
[left 54]
chart h=600 x=0..3 y=10000..50000:10000 $ xt="0 Bought, 1 Year 1, 2 Year 2, 3 Year 3"
- @flat line gray 0,30000 1.5,30000 dur=1.4
- @up line green 1.5,30000 1.5,45000 2.6,45000 dur=1.4
- @down line gray 2.6,45000 2.6,20000 3,20000 dur=1.2
- @flat dot dark 0,30000 at=0.15,33000 ;; $30,000
- @up dot green 1.5,45000 at=0.55,44200 ;; $45,000
- @down dot dark 2.6,20000 at=1.62,16600 ;; $20,000
[right]
table Net income | Change
- @y1 Year 1 | $0
- @gain Year 2, new price | $15,000
- @loss Year 3, impaired | ($25,000)
```

Now Burrow. Koala paid $30 a share for 1,000 shares, and it elects the measurement alternative. [flat] So it starts at cost, $30,000. At the end of Year 1, nobody has traded the stock, [y1] so it stays there. In Year 2, [up] Burrow raises money, and sells the same kind of shares to a new investor at $45. That's a real price, so Koala uses it. 1,000 shares at $45 is $45,000, [gain] and the $15,000 increase goes in net income. Koala didn't sell a thing. But now there's evidence, and the line jumps. In Year 3, [down] Burrow loses its biggest customer. The stock is impaired, and its fair value is only $20,000. So Koala writes it down, [loss] and the $25,000 loss goes in net income too.

## What counts as evidence (evidence)

```screen
# What can move the line?
text @tests **Observable**, **orderly**, and for **the same issuer's** stock
table The evidence | Use it? | Why
- @r1 Burrow sells identical shares | @r1a Yes | @r1a Passes all three
- @r2 Burrow sells similar shares | @r2a Yes | @r2a Close enough
- @r3 An owner sells in a panic | @r3a No | @r3a Not orderly
- @r4 Koala's own model says $52 | @r4a No | @r4a Not observable
- @r5 A company like Burrow sells shares | @r5a No | @r5a Another issuer
```

So what's good enough to move that line? Up or down, a price has to pass three tests. [tests] It has to be observable. It has to come from an orderly deal. And it has to be for the identical or a similar security of the same issuer. Let's try some. [r1] Burrow sells identical shares to a new investor, in a normal deal. [r1a] Yes. [r2] It sells similar shares instead. [r2a] That's a yes too. They don't have to be identical. [r3] An owner is desperate for cash, and has to sell overnight, at any price. [r3a] No. A forced sale isn't orderly. [r4] Koala builds its own model, and it says $52 a share. [r4a] No. Nobody paid that, so it isn't observable. The exam really likes this one. [r5] And a company a lot like Burrow sells shares at a high price. [r5a] No again. It's a different issuer.

## Impairment (impair)

```screen
# Impairment does not wait for a sale
flow
- @ask Does anything suggest that // the stock is impaired? | @no No > Leave it alone
- @wd (end) Write it down to fair value
eq @cv $45,000 | @fv - $20,000 | @loss **= $25,000 loss**
text @when Ask at every balance sheet date
```

Bad news is different. It doesn't need a sale to count. [when] At every balance sheet date, [ask] Koala asks one question about Burrow. Does anything suggest that this stock is impaired? It's a qualitative assessment, which means that Koala looks at the facts, and doesn't have to work out a value first. [no] If nothing's wrong, it leaves the number alone. [wd] If the stock is impaired, it's written down to fair value. That's when Koala needs a number. [cv] Burrow was at $45,000, [fv] and it's worth $20,000 now. [loss] So the loss is $25,000, in net income.

## Side by side (recap)

```screen
# The two branches, side by side
table | Fair value | Measurement alternative
- @r1 For | Listed stock | Stock with no ready price
- @r2 On the balance sheet | Today's price | Cost, adjusted
- @r3 It moves | At every balance // sheet date | On an observable price, // or impairment
- @r4 Changes go in | @r4b Net income | @r4b Net income
- @r5 Dividends | @r5b Income | @r5b Income
```

Here are the two branches together. [r1] Fair value is for stock with a price you can look up. The measurement alternative is for stock without one. [r2] One shows today's price. The other shows cost, adjusted. [r3] The first moves at every balance sheet date. The second moves only when somebody else's deal shows a new price, or when it's impaired. [r4] And the rest is the same. [r4b] Changes go in net income, [r5] and dividends are [r5b] income too.

## Your turn (question)

Now you try one from the book. This stock is listed, so you can look up its price. Kodiak Partners gets a dividend, sells half of its shares, and keeps the other half. You want everything that lands in net income in Year 2, and only in Year 2. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Year 2 starts from $80,000, not from cost
stack max=80000 On the books, January 1: 2,000 shares at $40
- @a1 gray 40000 $40,000 ;; The 1,000 shares it sells
- @a2 green 40000 $40,000 ;; The 1,000 shares it keeps
table | On the books | In Year 2 | Change
- @b1 Sold in October | $40,000 | $43,000 | $3,000
- @c1 Kept | 40,000 | 38,000 | (2,000)
--- @sum
# Kodiak: $4,000 in net income
[left 56]
table Year 2 | Net income
- @d1 Dividends | $3,000
- @d2 Gain on the shares sold | 3,000
- @d3 Drop on the shares kept | (2,000)
- @ok (double) Total | $4,000
[right]
answers
- @ok $4,000
- @x1 $6,000 ;; Leaves out the drop
- @x2 $11,000 ;; Counts the sale from cost
- @x3 $14,000 ;; Counts it all from cost
```

Start with what's on the books. At the end of Year 1, the 2,000 shares were worth $80,000, or $40 a share. Kodiak put that rise in Year 1's net income, so you don't count it again. [a1] Half of the shares get sold, [a2] and half stay. [b1] The ones it sold were on the books at $40,000, and they brought in $43,000. That's a gain of $3,000. [c1] The ones it kept were at $40,000 too, and now they're worth $38,000. That's a drop of $2,000, and it counts, even though Kodiak hasn't sold them. [sum] Now add it up. [d1] The dividends are income, $3,000. [d2] Add the $3,000 gain, [d3] and take off the $2,000 drop. [ok] The answer is $4,000. Now the wrong answers. [x1] $6,000 leaves out the drop on the shares that Kodiak kept, as if it could wait in OCI. For stock, it can't. [x2] $11,000 counts the sale from the $35 a share that Kodiak paid, and ignores the shares it kept. [x3] And $14,000 counts all of the shares from cost. Both of those use the rise from Year 1 a second time.

## Where to go next (outro)

That's equity without influence. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with four stocks to value, two listed and two private. [next] In the next video, the stake gets bigger. Once a company has a real say, a stock price no longer tells the whole story. That's the equity method. [date] See you there.
