---
number: 9.4
title: Cash, property, // and stock dividends, and splits
subtitle: What leaves equity, and what only moves
bear: birthday-cake
links: Stockholders' Equity: the chapter, practice questions, and simulations
years: as recorded
---

## Nine free shares (hook)

```screen
# Nvidia splits its stock, ten for one
table One stockholder | Before | After
- @own Shares | 10 | @more 100
- @div Dividend per share | $0.10 | @cent $0.01
- @sum Dividend in all | $1.00 | @sum+1 $1.00
small @own Nvidia Corporation, Form 8-K, May 22, 2024
eq @q What did the split give this stockholder? | @zero! [g:**Nothing**]
```

In May 2024, Nvidia made an announcement. For every share of stock you owned, you'd get nine more, free. [own] So a stockholder with 10 shares [more] ends up with 100. [div] The next dividend was {$0.10|ten cents} a share before the split, [cent] and that's the same as {$0.01|one cent} a share after it. [sum] Either way, this stockholder gets a dollar. [q] So what did all those new shares really give this stockholder? [zero] Nothing. It's the same ownership, cut into more pieces. [title] Sometimes a company really does give something away. In this video, you'll learn to tell the difference, with cash dividends, property dividends, stock dividends, and splits.

## Cash dividends (cash)

```screen
# A cash dividend has three dates
timeline 0..10 pad=230
- @dec 0 March 1 ;; Board declares it
- @rec 5 March 20 ;; Record date: // no entry
- @paid 10 April 15 ;; Cash goes out
[left 50]
journal March 1
- @d1 Dr Retained earnings | 300,000
- @d2 Cr Dividends payable | 300,000
[right]
journal April 15
- @p1 Dr Dividends payable | 300,000
- @p2 Cr Cash | 300,000
--- @fall
# Equity falls on the day it is declared
stack @fall max=2000 Panda's equity before: $2,000,000
- @fall gray 500 $500,000 ;; Common stock
- @fall gray 500 $500,000 ;; APIC
- @fall gray 1000 $1,000,000 ;; Retained earnings
stack @aft max=2000 After a $3 cash dividend: $1,700,000
- @aft gray 500 $500,000 ;; Common stock
- @aft gray 500 $500,000 ;; APIC
- @aft gray 700 $700,000 ;; Retained earnings
- @aft (hatch) 300 $300,000
note @out Only outstanding shares get a dividend ;; Shares in the treasury get nothing.
```

Start with cash. Panda Industries has 100,000 shares outstanding, and its board declares a dividend of $3 a share. That's $300,000. A cash dividend comes with three dates. [dec] On March 1, the board declares it. From that moment, Panda owes the money, [d1] so debit retained earnings, [d2] and credit dividends payable. [rec] On March 20, Panda checks who owns the shares. That's the record date, and there's no entry. [paid] And on April 15, the cash goes out. [p1] Debit the payable, [p2] and credit cash. Notice that the second entry doesn't touch equity. [fall] Here's Panda's equity before all this, $2,000,000 in three parts. We'll come back to this picture for every kind of dividend. [aft] The cash dividend takes $300,000 out of retained earnings, and out of the total. And it happens on the day that the dividend is declared, not on the day it's paid. [out] One more thing. Dividends go only to outstanding shares, so if you see treasury shares, take them out first.

## More than it has earned (liquidating)

```screen
# A dividend bigger than retained earnings
stack max=1200 What if Panda declares $1,200,000?
- @re gray 1000 $1,000,000 ;; Retained earnings: a share of the profits
- @ap green 200 $200,000 ;; APIC
journal Declares the dividend
- @re Dr Retained earnings | 1,000,000
- @ap Dr APIC | 200,000
- @pay Cr Dividends payable | 1,200,000
```

What if the dividend is bigger than that? Say that Panda declares $1,200,000, but it has only $1,000,000 of retained earnings. [re] The first $1,000,000 is a share of the profits, so it comes out of retained earnings, as usual. [ap] But the last $200,000 can't be profits, because there aren't any left. Panda is handing its stockholders some of their own investment back. That part is a liquidating dividend, and it comes out of APIC. [pay] The payable is still the full $1,200,000. And the rule is the same if the board simply says that part of a dividend is a return of capital.

## Property dividends (property)

```screen
# Property goes out at fair value
[left 50]
journal 1. Write it up
- @g1 Dr Investments | 30,000
- @g2 Cr Gain | 30,000
[right]
journal 2. Declare it
- @d1 Dr Retained earnings | 150,000
- @d2 Cr Dividend payable | 150,000
[full]
note @when Use fair value on the declaration date ;; Not on the date the property is handed over
--- @net
# Equity falls by the old carrying amount
stack max=150 The dividend, at fair value: $150,000
- @e3 gray 120 $120,000 ;; What the investments were on the books for
- @e1 green 30 $30,000 ;; The gain
table Effect on Panda's equity | Amount
- @e1 Gain, through net income | $30,000
- @e2 Dividend | (150,000)
- @e3 (total) Net change | ($120,000)
```

A dividend doesn't have to be cash. Say that Panda gives its stockholders some investments instead. They're on its books at $120,000, and on the day of the declaration, they're worth $150,000. That's a property dividend, and it takes two steps. [g1] First, bring the investments up to fair value, as if Panda had sold them. [g2] That's a gain of $30,000, and it goes in net income. [d1] Then record the dividend at that fair value, $150,000. [d2] When the investments go out, debit the payable, and credit investments. [when] The day that counts is the declaration date. If the value changes before they're handed over, ignore it. [net] Now look at what happens to equity. [e1] The gain raises it by $30,000, [e2] and the dividend lowers it by $150,000. [e3] So the net change is $120,000, which is just what the investments were on the books for.

## A small stock dividend (small)

```screen
# A stock dividend moves equity around
stack max=2000 Before: $2,000,000
- @b gray 500 $500,000 ;; Common stock
- @b gray 500 $500,000 ;; APIC
- @b gray 1000 $1,000,000 ;; Retained earnings
stack @after max=2000 After a 10% stock dividend: still $2,000,000
- @cs gray 500 $550,000 ;; Common stock
- @cs green 50
- @ap gray 500 $750,000 ;; APIC
- @ap green 250
- @re gray 700 $700,000 ;; Retained earnings
note @rule Small: less than 20% to 25% of the shares ;; Use the fair value on the day it is declared.
--- @entry
# 10,000 new shares, at their $30 fair value
[left 60]
journal The declaration
- @entry Dr Retained earnings | 300,000
- @c1 Cr Stock dividend distributable | 50,000
- @c2 Cr APIC | 250,000
[right]
list
- @no1 $5 par for each new share
- @no2 **Equity**, not a liability
- @no3 Becomes common stock when the shares go out
```

Now the other kind of dividend, where stockholders get more stock. Panda gives everyone 10% more shares. [b] What leaves the company? Nothing. There's no cash and no property. And if everyone gets 10% more, everyone still owns the same slice of Panda. [after] So the total stays at $2,000,000. An amount just moves from one part of equity to another. [re] It comes out of retained earnings, [cs] and it goes into common stock [ap] and APIC. That's the green part. But how much moves? [rule] If the new shares are less than {20% to 25%|twenty to twenty-five percent} of the old ones, it's a small stock dividend, and you use their fair value. The idea is that so few new shares won't change the market price. [entry] 10% of 100,000 shares is 10,000 new ones. The stock is at $30, so $300,000 comes out of retained earnings. [c1] The par goes to an account called common stock dividend distributable. [no1] That's $5 a share, or $50,000. [c2] The other $250,000 goes to APIC. [no2] And that long account name is a trap. It sounds like something Panda owes, but it's part of equity, because Panda will never use its assets to settle it. [no3] When the shares go out, it turns into common stock.

## A large stock dividend (large)

```screen
# A large stock dividend moves only par
stack max=2000 Before: $2,000,000
- @b gray 500 $500,000 ;; Common stock
- @b gray 500 $500,000 ;; APIC
- @b gray 1000 $1,000,000 ;; Retained earnings
stack @after max=2000 After a 50% stock dividend: still $2,000,000
- @cs gray 500 $750,000 ;; Common stock
- @cs green 250
- @ap gray 500 $500,000 ;; APIC
- @re gray 750 $750,000 ;; Retained earnings
eq @n 50,000 new shares × $5 par | @n2 **= $250,000**
```

Now start over, [b] and make the stock dividend 50%. That's more than {20% to 25%|twenty to twenty-five percent}, so it's a large one. With that many new shares around, the market price will probably drop, so today's price isn't a good measure anymore. [n] Use par instead. 50,000 new shares, at $5 of par, [n2] is $250,000. [re] That comes out of retained earnings, [cs] and it all goes to common stock. [ap] APIC doesn't move, because there's nothing above par to put there. [after] And the total is still $2,000,000. So a large stock dividend can move less money than a small one, and that surprises people.

## Splits (split)

```screen
# A split changes the count, not the dollars
table Panda's stock, split 2 for 1 | Before | After
- @sh Shares | 100,000 | @sh2 200,000
- @pr Par value per share | $5.00 | @pr2 $2.50
- @tot (total) Common stock | $500,000 | @tot2 $500,000
text @memo **No entry**, just a memo
note @trap If the par value does not change ;; Move the par of the new shares, as for a large stock dividend.
```

That leaves the stock split, and it isn't a dividend at all. Say that Panda splits its stock 2 for 1. [sh] The 100,000 shares [sh2] become 200,000. [pr] The $5 par [pr2] is cut in half, to $2.50. [tot] Multiply them, [tot2] and common stock is $500,000 before and after. [memo] Not one account changes, so there's no entry. Panda just makes a memo of it. [trap] There's one catch, though. If a company calls it a split, but leaves the par value alone, then total par does go up. That's a split in the form of a dividend. Move the par of the new shares to common stock, the same way as a large stock dividend.

## All five, side by side (recap)

```screen
# Panda's equity after each one, in thousands
table | Before | Cash | Property | 10% stock | 50% stock | Split
- @r1 Common stock | $500 | $500 | $500 | @s1 $550 | @l1 $750 | @p1 $500
- @r1 APIC | 500 | 500 | 500 | @s1 750 | @l1 500 | @p1 500
- @r1 Retained earnings | 1,000 | @c 700 | @p 880 | @s1 700 | @l1 750 | @p1 1,000
- @r1 (total) (hl@tt) Total equity | $2,000 | @c $1,700 | @p $1,880 | @tt $2,000 | @tt $2,000 | @tt $2,000
- @shr Shares | 100 | 100 | 100 | 110 | 150 | 200
```

Here they all are, side by side. [r1] Panda starts with equity of $2,000,000. [c] A cash dividend takes the cash out of retained earnings. [p] A property dividend takes out what the property was on the books for, once you count the gain. In both, assets leave the company, so the total falls. [s1] A small stock dividend moves the fair value of the new shares. [l1] A large one moves only their par. [p1] And a split moves nothing. [tt] In all three of those, the total doesn't change. [shr] Only the number of shares does.

## Your turn (question)

Now you try one from the book. Cub Entertainment declares a stock dividend, and the question gives you three different prices for its stock. First, decide whether it's small or large. Then pick the right price. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Cub Entertainment: $540,000
[left 58]
eq @n 200,000 × 15% | @n2 = 30,000 shares
eq @m 30,000 × $18 | @ok **= $540,000**
table Price | When | Use it?
- @t1 $10 | When first issued | No
- @t2 $18 | On the declaration date | **Yes**
- @t3 $16 | After the shares went out | No
[right]
answers
- @w1 $0 ;; Treats it as a split
- @w2 $60,000 ;; Only the par
- @w3 $480,000 ;; Only the part for APIC
- @ok $540,000
```

Small or large? It's 15%, so it's small, and that means fair value. [n] 15% of 200,000 shares [n2] is 30,000 new ones. Now pick the price. [t1] $10 is what the stock was first issued for, and that's history. [t3] $16 is the price after the shares went out, and that's too late. [t2] You want the price on the day of the declaration, $18. [m] So 30,000 shares, times $18, [ok] is $540,000. Now the wrong answers. [w1] Zero treats it as a split, with nothing but a memo. [w2] $60,000 is only the $2 par on the new shares, and that would be right for a large stock dividend. [w3] And $480,000 is only the part that goes to APIC. Retained earnings gives up the whole amount, par included.

## Where to go next (outro)

That's what a company can give its stockholders. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with a cash dividend, a property dividend, and a return of capital, all in one year. [next] In the next video, we'll leave corporations behind, and look at partnerships, where every owner has a capital account. [date] See you there.
