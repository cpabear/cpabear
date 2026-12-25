---
number: 9.3
title: Treasury stock
subtitle: Two methods, and never a gain or a loss
bear: scale
links: Stockholders' Equity: the chapter, practice questions, and simulations
---

## Easy money (hook)

```screen
# Buy at $35, sell at $40
chart h=490 x=0..10 y=30..45:5 $ xt="0 March, 10 September"
- @buy line dark 0,34 1,35 2.5,34.2 4,36.5 5.5,37.6 7,38.4 8.5,40 10,40.6 dur=2.4
- @buy dot dark 1,35 at=1.2,32.4 ;; Buys 1,000 shares at $35
- @sell dot dark 8.5,40 at=5.2,42.2 ;; Sells 400 of them at $40
eq @profit 400 × $5 = $2,000 ahead
eq @q Gain on the income statement? | @zero! [g:**$0**]
```

Here's a trade that looks like easy money. [buy] Polar Co. buys 1,000 shares of stock at $35 each. [sell] A few months later, it sells 400 of them at $40. [profit] That's $5 better on every share, or $2,000 in all. [q] So how big is the gain on Polar's income statement? [zero] Zero. Because the stock it bought and sold was its own. [title] In this video, you'll see where that $2,000 goes instead, what happens when the price falls, and how a second method records the same shares in a different way.

## A company cannot own itself (own)

```screen
# A company cannot own itself
stack max=10000 Polar's 10,000 issued shares
- @out gray 9000 9,000 ;; Outstanding, in the hands of stockholders
- @back green 1000 1,000
list
- @rights **Not outstanding**, so no vote and no dividends
- @asset **Not an asset**, but a deduction from equity
- @gain **No gain or loss** on dealings with its own stockholders
```

When a company buys back its own shares and holds on to them, they're called treasury stock. Say Polar has issued 10,000 shares. [back] It buys back 1,000, [out] so 9,000 are still outstanding, in the hands of stockholders. [rights] The other 1,000 are issued, but they're not outstanding. They don't vote, and they don't get dividends. [asset] It's tempting to call them an investment. But a company can't own itself, so treasury stock isn't an asset. It's subtracted from equity. [gain] And that's why there's never a gain or a loss. When Polar buys or sells its own shares, it's dealing with its own stockholders. That can change equity, but it can't create income.

## Four prices, two methods (prices)

```screen
# The same shares, at four prices
timeline 0..10 pad=230
- @i 0 $25 ;; Original issue, // $5 par
- @b 3.33 $35 ;; 1,000 shares // bought back
- @s1 6.67 $40 ;; 400 shares // sold again
- @s2 10 $30 ;; 600 shares // sold again
buckets
- @cost Cost method ;; Starts from the $35 that Polar paid
- @par Par value method ;; Starts from the original $25
```

Here's the whole story. [i] Polar originally issued these shares at $25 each, and the par value is $5. [b] Later, it bought 1,000 of them back at $35. [s1] It sold 400 again at $40, [s2] and then the last 600 at $30. There are two ways to record all that. [cost] The cost method starts from the $35, what Polar paid. [par] The par value method goes back to the beginning, to the par and the $25. The cost method is far more common, so let's do that one first.

## The cost method (cost)

```screen
# The cost method records what Polar paid
journal Buys back 1,000 shares at $35
- @dr Dr Treasury stock | 35,000
- @cr Cr Cash | 35,000
list
- @same No change to common stock
- @same2 No change to APIC, the additional paid-in capital
--- @above
# Above cost, the extra goes to APIC
stack max=16000 400 shares sold at $40: $16,000
- @take gray 14000 $14,000 ;; What those shares cost, at $35
- @extra green 2000 $2,000
journal Sells 400 shares at $40
- @above Dr Cash | 16,000
- @take Cr Treasury stock | 14,000
- @extra Cr APIC (treasury stock) | 2,000
```

[dr] Debit treasury stock for what Polar paid. 1,000 shares at $35 is $35,000. [cr] Credit cash. That's the whole entry. [same] Common stock doesn't change, [same2] and neither does additional paid-in capital, or APIC. [above] Now the first sale. 400 shares at $40 bring in $16,000. [take] Credit treasury stock for what those shares cost, not for what they sold for. That's 400 times $35, or $14,000. [extra] The extra $2,000 goes to APIC, in an account just for treasury stock. It doesn't go to retained earnings, and it never touches the income statement. It came from stockholders, so it goes straight into equity.

## When the price falls (below)

```screen
# Below cost, equity takes the shortfall
stack max=21000 The other 600 shares cost $21,000
- @cash gray 18000 $18,000 ;; Cash, from selling at $30
- @short (hatch) 3000 $3,000 ;; Short
stack max=3000 Where the $3,000 comes from
- @first green 2000 $2,000 ;; First, APIC (treasury stock)
- @then gray 1000 $1,000 ;; Then retained earnings
--- @entry
# Retained earnings pays only what is left
journal Sells 600 shares at $30
- @entry Dr Cash | 18,000
- @e2 Dr APIC (treasury stock) | 2,000
- @e3 Dr Retained earnings | 1,000
- @e4 Cr Treasury stock | 21,000
--- @zero
# Use the right APIC, and stop at zero
[left 50]
tacct APIC (treasury stock)
- @zero right At $40 | 2,000
- @zero+0.8 left At $30 | 2,000
- @zero+1.6 right (total) Balance | 0
[right]
tacct APIC (common)
- @trap right Issued | 200,000
[full]
note @trap2 The trap ;; APIC from the original issue cannot cover a shortfall on treasury stock.
```

Now the price falls, and this is the part to slow down for. The other 600 shares cost Polar $21,000. [cash] At $30 each, they bring in only $18,000. [short] So Polar is $3,000 short. It can't call that a loss, so equity has to take it, and the order matters. [first] First, use up the APIC from treasury stock. There's $2,000 in there from the last sale. [then] The other $1,000 comes out of retained earnings. [entry] Here's the entry. Debit cash for $18,000. [e2] Debit that APIC for $2,000, [e3] and retained earnings for $1,000. [e4] Then credit treasury stock for the full cost, $21,000. [zero] The treasury stock APIC went up by $2,000, and came back down by $2,000. Now it's empty, and it can never go below zero. [trap] But look at the other APIC account. Polar has $200,000 in there from the original issue. [trap2] It's tempting, but you can't use it. Only the APIC from earlier treasury stock sales can cover a shortfall.

## The par value method (par)

```screen
# The par value method undoes the original issue
stack max=35 Each share, issued at $25
- @i1 gray 5 $5 ;; Par
- @i2 gray 20 $20 ;; APIC (common)
stack max=35 Each share, bought back at $35
- @p1 gray 5 $5 ;; Par
- @p2 gray 20 $20 ;; APIC (common)
- @p3 green 10 $10 ;; Retained earnings
--- @j1
# So the buyback touches three accounts
journal Buys back 1,000 shares at $35
- @j1 Dr Treasury stock | 5,000
- @j2 Dr APIC (common) | 20,000
- @j3 Dr Retained earnings | 10,000
- @j4 Cr Cash | 35,000
--- @again
# Then each sale is like a new issue
table | 400 shares at $40 | 600 shares at $30
- @t1 Debit cash | $16,000 | $18,000
- @t2 Credit treasury stock, at par | 2,000 | 3,000
- @t3 Credit APIC (common) | 14,000 | 15,000
note @done No shortfall at $30 ;; Retained earnings was charged when Polar bought the shares.
```

Now the second method. The par value method treats the buyback as if those shares were gone for good, so it undoes the original issue. [i1] When Polar issued a share for $25, $5 of it was par, [i2] and $20 went to APIC. Now Polar pays $35 to get it back. [p1] $5 is par, and that's all that goes into treasury stock. [p2] $20 takes the original APIC back out. [p3] And the last $10 is more than the share ever brought in, so it comes out of retained earnings. [j1] For 1,000 shares, debit treasury stock for $5,000, [j2] APIC for $20,000, [j3] and retained earnings for $10,000. [j4] Credit cash for the $35,000. [again] When Polar sells the shares again, it's just like issuing new stock. [t1] Take the cash, [t2] credit treasury stock for the par, [t3] and put the rest in APIC. [done] Even at $30, there's no shortfall to deal with. Retained earnings already took its charge, on the day Polar bought the shares.

## Side by side (compare)

```screen
# Polar's equity: different lines, same total
statement | Before | Cost | Par value
- @cs Common stock | $50,000 | $50,000 | $50,000
- @tp Treasury stock, at par | | | (5,000)
- @ap APIC | 200,000 | 200,000 | 180,000
- @re Retained earnings | 150,000 | 150,000 | 140,000
- @tc Treasury stock, at cost | | (35,000) |
- @total (double) (hl@total) Total equity | $400,000 | $365,000 | $365,000
text @why Polar paid $35,000 in cash, so equity falls by $35,000
```

Let's put the two side by side, right after the buyback. [cs] Common stock is $50,000 either way, because the shares are still issued. [tp] The par value method takes $5,000 off right there, [ap] $20,000 out of APIC, [re] and $10,000 out of retained earnings. [tc] The cost method leaves all of those alone, and takes off $35,000 in one line at the end. [total] But look at the total. Equity went from $400,000 to $365,000 under both. [why] Polar paid out $35,000 of cash, so equity has to fall by $35,000. The method only decides which lines it comes from. A question can ask about one line, or about the total, so check which one it wants.

## Retiring the shares (retire)

```screen
# Retiring shares uses the same three pieces
table Cost method | Each share | 200 shares
- @r1 Debit common stock | $5 | $1,000
- @r2 Debit APIC (common) | $20 | $4,000
- @r3 Debit retained earnings | $10 | $2,000
- @r4 (total) Credit treasury stock | $35 | $7,000
note @less If the shares had cost less than $25 ;; The difference is a credit to APIC. It is never income.
```

Polar doesn't have to sell its treasury shares. It can retire them, and then they're not even issued anymore. Say it retires 200, under the cost method, before it sells any. You'll recognize the pieces. [r1] $5 of par, [r2] $20 of original APIC, [r3] and the $10 above the issue price, out of retained earnings. [r4] Then credit treasury stock for the $7,000 those shares cost. GAAP allows other ways to split that up, but use this one unless the question says otherwise. [less] And what if the shares had cost less than the $25 they were issued for? Here, and under the par value method too, the difference would be a credit to APIC. It's never income.

## The whole thing on one screen (recap)

```screen
# Treasury stock, start to finish
recap
- @r1 Buy, cost method | @r1 Treasury stock at what you paid
- @r2 Sell above cost | @r2b Extra to APIC (treasury stock)
- @r3 Sell below cost | @r3b That APIC, then retained earnings
- @r4 Buy, par value method | @r4b Par, original APIC, retained earnings
- @r5 Both methods | @r5b Same total equity, no gain or loss
```

Here it is on one screen. [r1] Under the cost method, record the shares at what you paid. [r2] Sell above cost, [r2b] and the extra goes to APIC from treasury stock. [r3] Sell below cost, [r3b] and use up that APIC first, then retained earnings. [r4] Under the par value method, [r4b] take out the par, the original APIC, and then retained earnings, all on the day you buy. [r5] And under both, [r5b] total equity falls by the cash you paid, and there's never a gain or a loss.

## Your turn (question)

Now you try one. This question is from the book. Bear Co. buys back 3,000 of its shares and sells them again in two batches, one above cost and one below. How much comes out of retained earnings? You won't need every number they give you. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Bear Co.: $4,000 from retained earnings
[left 56]
table Sold again | APIC | Retained // earnings
- @a1 1,000 at $46 ;; $6 above cost | $6,000 |
- @a2 2,000 at $35 ;; $5 below cost | @a3 (6,000) | @ok (4,000)
- @ok (total) Total | $0 | ($4,000)
[right]
answers
- @w1 $0 ;; Uses the original APIC
- @ok $4,000
- @w2 $10,000 ;; Skips the $6,000 of APIC
- @w3 $45,000 ;; Uses the par value method
```

Bear uses the cost method, so the number that matters is the $40 it paid. The $10 par and the {$25 issue price|twenty-five dollar issue price} are only there to distract you. [a1] The first 1,000 shares sell at $46. That's $6 above cost, so $6,000 goes into APIC from treasury stock. [a2] The other 2,000 sell at $35. That's $5 below cost, so Bear is $10,000 short. [a3] The APIC covers $6,000 of it, and then it's empty. [ok] The last $4,000 comes out of retained earnings. Now the wrong answers. [w1] Zero takes the whole shortfall from the original APIC, and that's off limits. [w2] $10,000 goes straight to retained earnings and skips the treasury stock APIC. [w3] And $45,000 is the par value method: $15 above the issue price, times 3,000 shares. The math is fine, but it's the wrong method. So before you touch a number, find the method.

## Where to go next (outro)

That's treasury stock. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation that takes a company through a whole year of equity entries. [next] In the next video, the company gives something back to its stockholders: cash, property, or more stock. [date] See you there.
