---
number: 1.2
title: Restricted stock // and the 83(b) bet
subtitle: Pay the tax now, or when the shares are yours
bear: hourglass
---

## Shares she could lose (hook)

```screen
[left 44]
image weigh-dates 1:1 w=430
[right]
# Should Dana pay tax before she has to?
table 1,000 shares | July 1, 2026
- @n Worth today | $10 a share
- @c Hers for good | In 3 years
- @l If she leaves sooner | She loses them
text @op She has ==@op+1 30 days== to decide
```

Let's start over with Dana, who works for Kodiak Corp. No options this time. The company just gives her the stock. [n] 1,000 shares, worth $10 each. [c] But they aren't really hers for three years. [l] If she leaves before that, she has to give them all back. So is she taxed today, on shares that she could still lose? Normally, no. The tax waits. [op] But she has 30 days to tell the IRS that she'd like to pay it now. Why would anybody do that? [title] Because of what the stock might be worth in three years. In this video, we'll tax those shares both ways, and then we'll see how the bet can go wrong.

## If she does nothing (wait)

```screen
# If she waits, she is taxed at the higher price
chart h=500 x=0..50 y=0..80:20 $ xt="0 July 2026, 36 July 2029, 50 September 2030" right=330
- @line line dark 0,10 36,50 50,80
- @w area green 0,0 0,10 36,50 50,50 50,0 at=51.2,22 ;; $50 of wages
- @g area gray 36,50 50,80 50,50 at=51.2,62 ;; $30 of gain
[left 50]
note @bas Her basis is $50 a share ;; What she was taxed on
[right]
note @clock Her time starts in July 2029 ;; 14 months, so it's long-term
```

Stock like this is called restricted stock. Start with doing nothing. [line] Here's one share. It's worth $10 when she gets it, $50 three years later, and $80 when she sells it, 14 months after that. At three years, the shares vest. That means they're hers, whatever she does next. [w] And that's when she's taxed. She has $50 a share of ordinary income. On 1,000 shares, that's $50,000 of wages, the same as if Kodiak had paid her in cash. [bas] Now that she's been taxed on $50, that's her basis. [g] So when she sells at $80, the last $30 is a capital gain. [clock] And her holding period started on the day the shares vested, so 14 months makes it long-term. Now look at all that green. It's taxed as wages, at her highest rate. That's what she'd like to shrink.

## The election (elect)

```screen
# The election taxes the price on the first day
chart h=500 x=0..50 y=0..80:20 $ xt="0 July 2026, 36 July 2029, 50 September 2030" right=330
- @start+0.3 line dark 0,10 36,50 50,80
- @v vline gray 36
- @w area green 0,0 0,10 50,10 50,0 at=51.2,3 ;; $10 of wages
- @g area gray 0,10 36,50 50,80 50,10 at=51.2,45 ;; $70 of gain
[left 50]
note @file File it by July 31, 2026 ;; 30 days after she gets the stock
[right]
note @clock Her time starts in July 2026 ;; Not when the shares vest
```

Here's the other way. It's called an 83(b) election. It tells the IRS, tax me today. [w] So she has $10 a share of wages now, on shares that she could still lose. That's $10,000. [v] When they vest, nothing happens. She's already been taxed. [g] And when she sells, everything above that $10 is a capital gain. That's $70 a share. [clock] Her holding period started on the day she got the stock, so it's long-term. [file] But she can't wait and see. She has 30 days after she gets the stock, and Kodiak gave it to her on July 1. After July 31, it's too late.

## What the bet is worth (tax)

```screen
# The same $80,000, taxed two ways
[left 70]
table | No election | 83(b) election
- @r1 Wages, taxed at 24% | @a1 $50,000 | @b1 $10,000
- @r2 Long-term gain, taxed at 15% | @a2 30,000 | @b2 70,000
- (total) @r3 What she makes | $80,000 | $80,000
- (total) @t Tax | @t1 $16,500 | @t2 $12,900
text @due She pays the first $2,400 ==@due+2 before the shares are hers==
[right]
image roth-trad-buckets 1:1 w=340
```

So what's that worth? Dana's rates are the same as last time, 24% on wages and 15% on long-term gains. [r1] If she waits, she has [a1] $50,000 of wages [r2] [a2] and $30,000 of gain. [b1] With the election, it's $10,000 of wages [b2] and $70,000 of gain. [r3] Either way, she makes $80,000. The election doesn't make any of it disappear. It turns $40,000 of wages into capital gain. [t] [t1] So the tax goes from $16,500 [t2] to $12,900, and she saves $3,600. [due] But she pays the first $2,400 for 2026, on stock that isn't hers yet.

## How it goes wrong (lose)

```screen
# The election taxes $10,000, whatever happens
table If this happens | Wages with no election | With the election
- @up The stock goes up to $50 | @u1 $50,000 | @u2 $10,000
- @down The stock falls to $4 | @d1 $4,000 | @d2 $10,000
- @quit She leaves in 2028 | @q1 $0 | @q2 $10,000
note @no If she leaves, she can't deduct the $10,000 ;; @when Best when the stock is cheap, and she plans to stay
```

That's why people call it a bet. She's betting that the stock goes up, and that she stays. [up] If the stock gets to $50, [u1] [u2] she wins. [down] But say that it falls to $4 by the time the shares vest. [d1] If she'd waited, she'd have $4,000 of wages. [d2] She was already taxed on $10,000. [quit] And here's the worst one. She takes another job in 2028, and the shares go back to Kodiak. [q1] If she'd waited, there'd be no wages at all. [q2] With the election, she paid tax on $10,000 of stock that she never got to keep. [no] And she can't deduct it now. The law doesn't give that income back. [when] So the bet is safest when the stock is cheap today, and she's pretty sure that she'll stay.

## If she paid something (paid)

```screen
# What if she had paid $1 a share?
stack @val max=10000 Her basis with the election: $10,000
- @p green 1000 $1,000 ;; Paid
- @inc gray 9000 $9,000 ;; Taxed as wages
table @lv! She leaves, and Kodiak gives nothing back | Can she deduct it?
- @p2! The $1,000 that she paid | @y! Yes, as a capital loss
- @i2! The $9,000 that she was taxed on | @n! No
```

Now change one fact. Say that Dana paid Kodiak $1 a share. [val] The stock is still worth $10,000 that day. [p] She paid $1,000 of it, [inc] so the election taxes her only on the other $9,000. Add those together, and that's her basis, $10,000. Then she leaves, and the shares are gone. How big is her loss? [pause 1.5] It isn't $10,000. [lv] Split her basis in two again. [p2] The $1,000 was real money, and Kodiak didn't give it back. [y] So that's a capital loss. [i2] The $9,000 was only income that she reported, [n] and there's no deduction for it. This is the one the exam likes to ask.

## Two other awards (other)

```screen
# Two more ways to pay her in stock
table Award | She has income | 83(b) election?
- @rsu Restricted stock unit | @rd At delivery | @rn No, it's just a promise
- @plan Stock purchase plan | @ps At the sale | @pn No need for one
--- @buy
# She buys at $17, and sells at $30
[left 66]
text @first $20 on the first day, and $25 when she buys. ==@price 15% off the lower one==
stack @wait max=13 If she waits: $13 a share
- @o1 green 3 $3 ;; Ordinary
- @g1 gray 10 $10 ;; Long-term gain
stack @soon max=13 If she sells too soon: $13 a share
- @o2 green 8 $8 ;; Ordinary
- @g2 gray 5 $5 ;; Capital gain
[right]
image parent-child 1:1 w=370
```

Two other awards look a lot like this one. [rsu] The first is a restricted stock unit, or {RSU|R S U}. It isn't stock yet. It's a promise to give her stock later. [rn] So there's nothing to make an election on, [rd] and she has wages on the day the shares are delivered. [plan] The second is an employee stock purchase plan. It lets nearly everyone buy the stock out of their pay, at up to 15% off. [ps] She has no income until she sells, [pn] and unlike an ISO, it doesn't touch the alternative minimum tax. [buy] Say that the stock is at $20 on the first day of the plan's offer, and [first] $25 on the day she buys. [price] Many plans take 15% off whichever is lower, so she pays $17. Then she sells at $30. The holding periods are the same two that you know from ISOs. [wait] If she passes both, [o1] her ordinary income is the discount on the first day, $3, or her whole gain, if that's less. [g1] The rest is long-term. [soon] If she sells too soon, [o2] it's the discount on the day she bought, $25 less $17. That's $8, [g2] and the other $5 is a capital gain. And here's one more difference from an ISO. That $8 is ordinary income, even if the price has dropped by the time she sells.

## The whole thing (recap)

```screen
# When is she taxed, and on what price?
[left 66]
recap
- @r1 No election | @r1b Wages when it vests, at that price
- @r2 83(b) election | @r2b Wages now, and gain on the rest
- @r3 She leaves after electing | @r3b Loss only for what she paid
- @r4 A restricted stock unit | @r4b Wages at delivery, no election
[right]
image two-forms 1:1 w=360
```

So here's what to keep. [r1] With no election, [r1b] she has wages when the stock vests, at whatever it's worth that day. [r2] With an 83(b) election, filed within 30 days, [r2b] she has wages now, and all the growth is capital gain. [r3] If she elects and then leaves, [r3b] she can only take a loss for what she really paid. [r4] And a unit [r4b] never gets the election.

## One from the book (question)

Now one from the chapter. Casey works for Polar Inc., and made the election on shares that cost $2 each. Then Casey leaves. Sort out which dollars Casey paid, and which ones Casey only reported. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only the $2,000 was Casey's own money
[left 50]
table Casey's 1,000 shares | Amount
- (hl@b) @a Paid, at $2 | $2,000
- @c Taxed with the election | 10,000
- (total) @d Basis | $12,000
[right]
answers
- @x0 $0 ;; Forgets what Casey paid
- @ok $2,000
- @x10 $10,000 ;; The income, not the price
- @x12 $12,000 ;; The whole basis
```

[a] Casey paid $2,000 for the shares. [c] They were worth $12,000 that day, so the election taxed the other $10,000. [d] That makes the basis $12,000. Then Casey resigns before the shares vest, and Polar gives nothing back. [b] The only loss is the money that Casey really paid. [ok] That's $2,000, and it's a capital loss. Now the wrong answers. [x0] Zero goes too far. It's the income that can't be deducted, not the price. [x10] $10,000 is that income. It was taxed in 2026, and it doesn't come back. [x12] And $12,000 is the whole basis. That would be right for a sale, but not for shares that were given back.

## Where to go next (outro)

So for Dana, the election saves $3,600, as long as she stays and the stock goes up. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on restricted stock and purchase plans. [next] In the next video, we'll go back to her options, and find out what the alternative minimum tax does with her $40,000 bargain element. [date] See you there.
