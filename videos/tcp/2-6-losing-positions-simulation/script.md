---
number: 2.6
title: Simulation: which losing // positions to sell
subtitle: Four sales, a gift, and a purchase that's not on the report
bear: camera
strip: The losses | The tax | Two questions | Check
links: This simulation, more like it, and the chapter
---

## Sell all of it tomorrow (hook)

```screen
# They want to sell all four tomorrow
table Stock | Paid | Worth now | Loss
- @a Corriden Biologics | $46,000 | $28,000 | $18,000
- @a+0.8 Tresk Robotics | 39,000 | 25,000 | 14,000
- @a+1.6 Velmara Freight | 41,000 | 30,000 | 11,000
- @a+2.4 Alderbrook Timber | 72,000 | 47,000 | 25,000
- (total) @t Total | $198,000 | $130,000 | ==@t+1 $68,000==
eq @q How much of that can they use? | @q2! **$51,500**
text @m! The other $16,500 goes missing
```

Casimir and Averill Brandvold have four blocks of stock that they'd like to get rid of. [a] There's a biotech, a robotics company, a trucking company, and a timber company, and every one of them is down. [t] Together, that's $68,000 of losses. They've had a big year, with a lot of gains, so they could really use it. It's December 9, and they want to sell all four tomorrow. [q] So how much of that $68,000 can they use this year? [q2] $51,500. [m] So $16,500 of it goes missing. But if they just wait two and a half weeks on one of these, most of that comes back. [title] Let's work the whole simulation, and then I'll show you how to check the tax answers a second way.

## What is on the screen (view)

```screen
# Know where everything is before you start
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@colb) box 2008,228,940,1278 ;; 1
- @colb (until@colc) box 863,1278,359,341 ;; 2
- @colc box 1222,1278,601,341 ;; 3
[right]
list numbers
- @exh Exhibits ;; Each opens beside the task
- @colb Column B ;; The loss, and 0 is an answer
- @colc Column C ;; Pick from a list
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

Here it is in our practice exam view, and it's linked below the video. [exh] There are three exhibits along the top. [open] Click one, and it opens beside the task, so you can read the basis and type at the same time. This is Part 1. There's a row for each sale. [colb] In column B, you type the loss that's allowed, [colc] and in column C, you pick what kind of loss it is. Keep scrolling, because there's a Part 2 and a Part 3 under it.

## What each exhibit is for (plan)

```screen
# Read all three before you type anything
[left 68]
table Exhibit | What it gives you
- @p1 Position report | Dates, basis, and value
- @p2 Notes from the client call | Two purchases, and one is not on the report
- @p3 Projection and rates | Gains so far, and the rate on each
text @who The one that changes the others is ==@who+1.6 the notes==
[right]
image schedule-1a-deductions 1:1 w=360
```

Read all three before you type anything. [p1] The position report has the dates, the basis, and the value. If you just subtract, you'll get two of the four wrong. [p2] That's because of two purchases in November. They're both in the notes from the client call, and one of them isn't on the report at all. [p3] The projection has the gains they've already got this year, and the rate on each kind. [who] In a planning simulation, look for the notes first. That's where they put the fact that changes everything else.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 20 minutes
- @no Fill in every cell before you open **Show Correct Answer**
[right]
countdown Come back when you're done
image charitable-floor-lanes 1:1 w=280
```

Now you try it. [go] Open the link below the video. [time] Give yourself about 20 minutes, [no] and don't look at the correct answers until every cell has something in it. [stop] Stop the video here, and come back when you're done. [pause 8]

## Who bought what, and when (window)

```screen
strip 1
# Check 30 days back, and 30 days ahead
timeline 0..60 h=440
- @w span green 0..60 Buy the same stock in here, and it's a wash sale
- @w2 0 w=320 November 10
- @s 30 ^ w=340 December 10 ;; They sell
- @t 15 ^ w=400 November 25 ;; Averill's IRA buys 500 Tresk
- @d 20 w=420 November 30 ;; Dividend buys 100 Alderbrook
- @w3 60 w=320 January 9
--- @sh
strip 1
# How many of the shares were replaced?
table Stock | Sold | Bought in the window | Not replaced
- @r Tresk | 500 | 500 | ==@r+3 0==
- @r2 Alderbrook | 1,000 | 100 | ==@r2+3 900==
small @r3 Corriden and Velmara have no purchases in the window
```

Welcome back. Start with wash sales. You know the rule from REG: sell at a loss, and buy the same stock within 30 days, and you can't take the loss. They sell on December 10, [w] so the window goes from [w2] November 10 [w3] to January 9. [s] Anything they buy in there counts, and so does anything their IRAs buy. Now read the notes. [t] On November 25, Averill's IRA bought 500 shares of Tresk. It's at a different firm, so it's not on the position report. [d] And on November 30, a dividend got reinvested, and that bought 100 shares of Alderbrook. Nobody even decided to do that. It just happened. [sh] So count the shares. [r] With Tresk, they're selling 500 shares, and all 500 were replaced. [r2] With Alderbrook, they're selling 1,000, and only 100 were replaced. [r3] And there's nothing in the notes about Corriden or Velmara.

## The four losses (losses)

```screen
strip 1
# Only the replaced shares lose their loss
[left 66]
stack max=25000 The loss on 1,000 Alderbrook shares: $25,000
- @k green 22500 $22,500 ;; 900 shares, allowed
- @x gray 2500 $2,500 ;; 100 shares
eq @e1 $25,000 ÷ 1,000 shares | @e1b = $25 a share
eq @e2 $25 × 100 shares | @e3 **= $2,500 not allowed**
[right]
image roth-trad-buckets 1:1 w=370
--- @tab
strip 1
# Part 1, filled in
table Stock | Loss | Not allowed | Allowed | Kind
- @c Corriden | $18,000 | $0 | @c2 $18,000 | @c3 Short-term
- @t Tresk | 14,000 | (14,000) | @t2 0 | @t3 None
- @v Velmara | 11,000 | 0 | @v2 11,000 | @v3 ==@v3+0.4 Short-term==
- @l Alderbrook | 25,000 | (2,500) | @l2 22,500 | @l3 Long-term
- (total) @s Total | $68,000 | ($16,500) | @s2 $51,500 |
```

So do they lose the whole Alderbrook loss, because of one little dividend? No. [e1] It's a $25,000 loss on 1,000 shares, [e1b] so that's $25 a share. [e2] 100 of them were replaced, [e3] and that's $2,500 that they can't take. [x] [k] The other $22,500 is fine. [tab] Now fill in the table. [c] Corriden's simple. Nobody bought any more of it, [c2] so it's $18,000, [c3] and they've had it since March, so it's short-term. [t] Tresk is a wash sale on every share. [t2] The loss is zero, [t3] and in column C, you pick no loss allowed. And since it's an IRA that bought them, they never get that one back. [v] For Velmara, look hard at the dates. They bought it on December 11 of last year, and they're selling on December 10. That's one day short of a year. [v2] So it's $11,000, [v3] and it's short-term. [l] Alderbrook is [l2] $22,500, [l3] and it's been years, so it's long-term. [s] [s2] And there's the $51,500.

## What a dollar of loss is worth (rates)

```screen
strip 2
# First, find their bracket
[left 68]
table The projection, before any sales | Amount
- @a Taxable income | $757,800
- @b Qualified dividends | (22,000)
- @b2 Net long-term gain | (64,000)
- (total) @o Ordinary part | $671,800
[right]
image ira-shares 1:1 w=360
--- @rt
strip 2
# Two kinds of gain, and two rates
[left 70]
table Rate on a dollar of gain | Short-term | Long-term
- @r1 Regular tax | 35% | @r2 20%
- @n Net investment income tax | 3.8% | @n2 3.8%
- (total) @t Both | ==@t+1.5 38.8%== | @t2 ==@t2+0.8 23.8%==
[right]
image piano-store 1:1 w=340
```

Part 2 wants the tax that they save, so you need to know what a dollar of loss is worth to them. [a] Start with their taxable income, [b] take out the dividends, [b2] and take out the long-term gain. [o] What's left is $671,800 of ordinary income. [rt] Now look that up in the rate table. [r1] It's in the 35% bracket, so that's the rate on a short-term gain. [r2] And it's already past $613,700, where the 15% rate runs out, so their long-term gains are at 20%. [n] [n2] Their AGI is $790,000, so the 3.8% tax goes on top of both. [t] So a loss is worth 38.8 cents on the dollar against a short-term gain, [t2] and 23.8 cents against a long-term one.

## Match each loss to a gain (net)

```screen
strip 2
# Like goes against like
stack max=33500 Short-term gains so far: $31,000
- @c green 18000 $18,000 ;; Corriden
- @v green 11000 $11,000 ;; Velmara
- @left gray 2000 $2,000 ;; Left
stack max=64000 Long-term gains so far: $64,000
- @l green 22500 $22,500 ;; Alderbrook
- @left2 gray 41500 $41,500 ;; Left
eq @e1 $29,000 at 38.8% | @e2 + $22,500 at 23.8% | @e3 **= $16,607**
```

Now match them up. Short-term losses go against short-term gains first. They've got $31,000 of those. [c] Corriden takes $18,000, [v] and Velmara takes $11,000. [left] That leaves $2,000. Long-term losses go against long-term gains. They've got $64,000, [l] and Alderbrook takes $22,500 of it, [left2] so there's plenty left. [e1] So that's $29,000 at 38.8%, [e2] and $22,500 at 23.8%. [e3] Add those, and they save $16,607. That's the first answer in Part 2.

## If Tresk can wait (wait)

```screen
strip 2
# On December 28, the Tresk loss counts
eq @d0 November 25 to December 28 | @d1 **= 33 days**
stack max=14000 The Tresk loss: $14,000
- @a green 2000 $2,000 ;; Short-term
- @b gray 12000 $12,000 ;; Crosses over to long-term
eq @c $776 on the first part | @d + $2,856 on the rest | @t **= $3,632 more**
```

The next one's about Tresk. What if they sell it on December 28 instead? [d0] The IRA bought on November 25, [d1] and that's 33 days before. So it's outside the window, and they get the whole $14,000. But don't multiply all of it by 38.8%. [a] There's only $2,000 of short-term gain left to use it on. [b] The other $12,000 crosses over, and goes against the long-term gains. [c] So it's $776 on the first part, [d] plus $2,856 on the rest. [t] That's another $3,632, just for waiting two and a half weeks. Of course, the stock could move while they wait, so tell them that, too.

## The gift to Linnea (gift)

```screen
strip 2
# Now a winner: the Pellmoor shares
[left 68]
table If the Brandvolds sell them | Amount
- @g1 What they're worth | $33,000
- @g2 What they paid, in 2016 | (9,000)
- (total) @g3 Long-term gain | $24,000
text @p1 At 23.8%, they pay **$5,712**
note @p2 If they give the shares to Linnea ;; The basis and the holding period go along
[right]
image bank 1:1 w=360
--- @lin
strip 2
# Linnea's income fills the bottom first
[left 66]
stack max=62450 Linnea's taxable income, with the gain
- @w gray 38450 $38,450 ;; Wages
- @z gray 11000 $11,000 ;; Gain, at 0%
- @f green 13000 $13,000 ;; Gain, at 15%
eq @q1 $13,000 at 15% | @q2 **= $1,950**
note @gt No gift tax return for this ;; $16,500 from each parent, and the limit is $19,000
[right]
image gift-estate-vault 1:1 w=370
```

The last one in Part 2 is about a winner. The Pellmoor shares are [g1] worth $33,000, [g2] and they paid $9,000. [g3] If the Brandvolds sold them, that's a $24,000 gain, [p1] and at 23.8%, they'd pay $5,712. [p2] So they'll give the shares to their daughter, Linnea, who's 27, and Linnea will sell them. Linnea takes over the $9,000 basis, and the ten years, too, so it's the same long-term gain. [lin] But the rate's different. [w] Linnea has $38,450 of taxable income from wages, and that goes on the bottom. The 0% rate runs up to $49,450, [z] so there's no tax on the first $11,000 of the gain. [f] The other $13,000 [q1] is at 15%, [q2] and that's $1,950. [gt] As for gift tax, it's $16,500 from each parent, and that's under the $19,000 limit.

## Two questions in words (words)

```screen
strip 3
# What if they sell Velmara on December 14?
table The $11,000 loss | Kind | Rate | Tax saved
- @a December 10 | Short-term | 38.8% | $4,268
- @b December 14 | Long-term | 23.8% | 2,618
- (total) @c Waiting costs them | | | ==@c+0.6 $1,650==
text @yr Over a year is good for a gain, and bad for a loss
--- @g
strip 3
# What if they give Linnea the Corriden shares?
[left 68]
table Corriden | Amount
- @g1 What they paid | $46,000
- @g2 Linnea's basis for a loss | $28,000
text @g3 The $18,000 in between is ==@g3+1 never deducted==
text @g4 Sell it, and give Linnea the cash
[right]
image mailbox 1:1 w=360
```

Part 3 asks two questions. First, what if they sell Velmara on December 14, and not December 10? You'd think that waiting is good. By then, they've had it for over a year. [yr] But that's good for a gain, and this is a loss. [a] On December 10, it's short-term, so it saves $4,268. [b] Four days later, it's long-term, and it only saves $2,618. [c] So they'd lose $1,650, and that's the answer. The $2,618 is one of the choices, too, so read what it says. [g] And why not give Linnea the Corriden shares? [g1] They paid $46,000. [g2] But when you give away something that's down, the new basis for a loss is what it's worth that day, $28,000. [g3] So that $18,000 is gone for everybody. [g4] They should sell it, take the loss, and give Linnea the cash.

## Check it another way (check)

```screen
strip done 4 @same Both agree
# Now get the same answers another way
table Every loss saves at least 23.8% | The four sales | Tresk later
- @a0 All of the loss, at 23.8% | @a $12,257 | @a2 $3,332
- @b0 15% more on the short-term part | @b 4,350 | @b2 300
- (total) @same Tax saved | $16,607 | @same2 $3,632
text @v Velmara: 15% of $11,000 is ==@v+1.4 $1,650==
```

Here's that second way to check the tax. [a0] Every dollar of loss saves them at least 23.8 cents. [b0] And if it goes against a short-term gain, it saves another 15. So take the whole $51,500 at 23.8%, [a] and that's $12,257. [b] Then add 15% of the $29,000 that was short-term, and that's $4,350. [same] You get $16,607 again. Do the same thing for Tresk. [a2] It's $3,332 on all of it, [b2] and $300 more on the $2,000. [same2] That's $3,632. [v] And Velmara? If it turns long-term, all they lose is the extra 15%, and that's your $1,650. So three answers come from the same two rates.

## The habits to keep (recap)

```screen
# Before you sell a loser
[left 66]
recap
- @r1 Look for purchases | @r1b 30 days back, and 30 ahead
- @r2 Look at every account | @r2b Both spouses, and the IRAs
- @r3 Check the one-year date | @r3b Short-term can save more
- @r4 See what gains are left | @r4b The rest crosses over
- @r5 Give the winners | @r5b And sell the losers
[right]
image couple 1:1 w=360
```

So here's what to do before anybody sells a loser. [r1] Look for purchases, [r1b] 30 days back and 30 days ahead. [r2] Look at every account, [r2b] and that means both of them, and their IRAs. [r3] Check the one-year date, [r3b] because a short-term loss can be worth more. [r4] See how much gain is left for it to use up, [r4b] because the rest crosses over at a lower rate. [r5] And give away the winners, [r5b] but sell the losers yourself.

## Where to go next (outro)

[links] This simulation is free on cpabear.com, along with more like it, and the full chapter. [next] In the next video, we'll open up an IRA in December. There are three things you might do with it, and if you do them in the wrong order, one of them doesn't count. [date] See you there.
