---
number: 2.9
title: A year-end plan for one couple: // three options compared
subtitle: Why the savings don't add up, and how to price them
bear: star
---

## Where did $869 go? (hook)

```screen
# Three good ideas for Cora and Ned
[left 42]
image couple 1:1 w=430
[right]
table Idea | Tax saved
- @a Two years of gifts | $1,960
- @b Sell land in January | 5,290
- @c Sell a losing fund | 3,782
- (total) @d Added up | $11,032
eq @e If they do all three | @e2 **$10,163**
```

Cora and Ned have a CPA, and she's found three ways to cut their taxes. [a] They could give two years of gifts at once, and save $1,960. [b] They're selling some land, and they could wait until January to close, and save $5,290. [c] And they could sell a mutual fund that's down, and save $3,782. [d] That adds up to $11,032. [e] So the CPA runs all three together, [e2] and it's $10,163. Nobody made a mistake. So where did the other $869 go? [title] In this video, we'll build their plan from the start, and we'll find it.

## Two years, side by side (income)

```screen
# Start with a draft of both years
[left 70]
table If they don't change anything | 2026 | 2027
- @w Wages, then a pension for Ned | $220,000 | @w2 $100,000
- @i Interest | 10,000 | @i2 10,000
- @g Gain on the land, held 9 years | 50,000 | @g2 0
- (total) @t AGI | $280,000 | @t2 $110,000
[right]
image schedule-1a-deductions 1:1 w=340
--- @src
# Three kinds of numbers go in
[left 68]
table Where it comes from | For Cora and Ned
- @s1 What's happened so far | Pay stubs and statements
- @s2 What's already scheduled | The land closes on December 28
- @s3 What you have to guess | ==@s3+1.2 Next year's interest==
[right]
image charitable-floor-lanes 1:1 w=360
```

Everything starts with a projection. It's a draft of the return, while there's still time to change it. And you do two years, because most of these moves just push something into next year. So here's 2026. [w] They made $220,000 at work, [i] plus $10,000 of interest, [g] and they'll have a $50,000 gain on the land. [t] So their AGI is $280,000. Now look at 2027. Ned retires on December 31, [w2] so between Cora's job and his pension, it's $100,000. [i2] The interest is about the same, [g2] there's no land, [t2] and they're down to $110,000. [src] Where do you get all of that? [s1] Some of it already happened, so it's on a pay stub, or a statement. [s2] Some of it's scheduled, like the closing. [s3] And some of it's a guess. Put a mark next to every guess, so that you know which numbers could move.

## What they pay if they do nothing (base)

```screen
# The deductions switch from one year to the next
table Deductions | 2026 | 2027
- @a State tax | $17,000 |
- @b Mortgage interest | 9,000 |
- @c Gifts of $10,000 | 8,600 | @c2 $2,000
- @s2 Standard deduction | | 33,200
- (total) @t Total | $34,600 | @t2 $35,200
small @as Joint return, both under 65, and the gifts are cash
--- @tax
# The worksheet, if they do nothing
table Tax | 2026 | 2027 | Both years
- @o Ordinary income | $32,412 | $8,464 | $40,876
- @l Gain on the land | 7,500 | 0 | 7,500
- @n Investment income tax | 1,140 | 0 | 1,140
- (total) @tt Total | $41,052 | $8,464 | $49,516
text @r The next dollar is in ==@r+1.2 the 22% bracket this year==, and ==@r+5 12% next year==
```

This year, they itemize. [a] There's $17,000 of state tax, [b] $9,000 of mortgage interest, [c] and $10,000 of gifts, less the half-percent floor. [t] So that's $34,600. [as] Next year, there's less to itemize, [s2] so they take the standard deduction, [c2] plus the $2,000 of gifts that anybody can take. [t2] That's $35,200. [tax] Now run the tax. This is the worksheet, and you'll fill it in again for every idea. [o] There's the tax on their ordinary income, [l] the tax on the land at 15%, [n] and the 3.8% tax, because they're $30,000 over the $250,000 line. [tt] For both years, it's $49,516. That's the number to beat. [r] And look at the next dollar. It's in the 22% bracket this year, with that 3.8% on top, and next year it's only 12%. So you want deductions in 2026, and income in 2027.

## Idea one: two years of gifts (gifts)

```screen
# Idea one: give $20,000 now, and nothing in 2027
table Tax | 2026 | 2027 | Both years
- @o Ordinary income | ==@o+0.6 $30,212== | ==@o2 $8,704== | $38,916
- @l Gain on the land | 7,500 | 0 | 7,500
- @l Investment income tax | 1,140 | 0 | 1,140
- (total) @t Total | $38,852 | $8,704 | $47,556
eq @s $49,516 | @s - $47,556 | @s2 **= $1,960 saved**
```

Idea one. They give $10,000 every year. So this December, they put $20,000 into a donor-advised fund, and the fund can send it out over two years. [o] That's $10,000 more to deduct this year. At 22%, it saves $2,200. [o2] Next year, they don't give anything, so they lose that $2,000 deduction, and that costs them $240. [l] Nothing else moves. [t] Add up both years, and it's $47,556. [s] Take that away from $49,516, [s2] and they save $1,960.

## Idea two: close in January (land)

```screen
# In 2027, more than half of the gain is taxed at 0%
[left 66]
stack max=124800 Their 2027 taxable income, with the land: $124,800
- @a gray 74800 $74,800 ;; Everything else
- @b green 27300 $27,300 ;; Gain, at 0%
- @c gray 22700 $22,700 ;; At 15%
text @z The 0% rate stops at $102,100
[right]
image roth-trad-buckets 1:1 w=370
--- @go
# Idea two: close on January 4
table Tax | 2026 | 2027 | Both years
- @o Ordinary income | $32,357 | $8,464 | $40,821
- @l Gain on the land | ==@l+0.4 0== | ==@l2 3,405== | 3,405
- @n Investment income tax | ==@n+0.4 0== | 0 | 0
- (total) @t Total | $32,357 | $11,869 | $44,226
eq @s $49,516 | @s - $44,226 | @s2 **= $5,290 saved**
```

Idea two. Move the closing from December 28 to January 4. It's one week, but it's a different tax year. In 2027, their income's a lot lower. [a] Everything else fills up $74,800. [z] The 0% rate on gains goes up to $102,100. [b] So $27,300 of the gain isn't taxed at all, [c] and the other $22,700 is at 15%. [go] Fill in the worksheet again. [o] The top line barely moves. [l] This year, there's no tax on the land, [l2] and next year, it's $3,405, and not $7,500. [n] And without that gain, they're at $230,000, so the 3.8% tax is gone, too. [t] It's $44,226 for both years, [s] [s2] and that saves $5,290. But if the buyer wants to pay them this year, it doesn't work. If they've been paid in December, it's December's income.

## Idea three: sell the loser (loss)

```screen
# Idea three: sell the fund at a $20,000 loss
table Tax | 2026 | 2027 | Both years
- @o Ordinary income | $32,390 | $8,464 | $40,854
- @l Gain on the land | ==@l+0.6 4,500== | 0 | 4,500
- @n Investment income tax | ==@n+0.6 380== | 0 | 380
- (total) @t Total | $37,270 | $8,464 | $45,734
eq @s $49,516 | @s - $45,734 | @s2 **= $3,782 saved**
```

And idea three. They own a mutual fund that's down $20,000, and they've had it for years. They sell it, and buy a different fund, so it's not a wash sale. For this one, the land closes in December, like it was going to. [l] So the loss comes off the gain, and they pay 15% on $30,000, and not on $50,000. [n] And they're only $10,000 over the line, so the 3.8% tax drops to $380. [o] The top line moves by a few dollars, because the floor on their gifts goes by AGI. [t] So it's $45,734, [s] [s2] and that saves $3,782.

## All three at once (all)

```screen
# Now run all three together
table Tax | 2026 | 2027 | Both years
- @o Ordinary income | $29,494 | $8,704 | $38,198
- @l Gain, after the loss | 0 | 1,155 | 1,155
- @n Investment income tax | 0 | 0 | 0
- (total) @t Total | $29,494 | $9,859 | $39,353
eq @s $49,516 | @s - $39,353 | @s2 **= $10,163 saved**
--- @why
# Where the $869 went
[left 70]
table What the $20,000 loss saves | By itself | With idea two
- @w1 Tax on the gain | $3,000 | @x1 $2,550
- @w2 Tax on their other income | 22 | @x2 663
- @w3 The 3.8% tax | 760 | @x3 ==@x3+0.6 0==
- (total) @w4 Total | $3,782 | @x4 $3,213
eq @y $569 less for the loss | @y2 + $300 less for the gifts | @y3 **= $869**
[right]
image ira-shares 1:1 w=340
```

So what if they do all three? You don't add up the savings. You run the worksheet again, with everything in it. [o] It's $38,198 on their regular income, [l] $1,155 on the land, [n] and no 3.8% tax at all. [t] That's $39,353, [s] [s2] so they save $10,163. [why] And here's where the $869 went. By itself, the loss saved them [w1] $3,000 on the land, [w2] $22 on their other income, [w3] and $760 of the 3.8% tax. [w4] That's the $3,782. Now put it next to idea two. The land closes in January, so this year, there's no gain for the loss to go against. [x2] They can only take $3,000 of it off their other income, and that saves $663. [x1] The other $17,000 waits for 2027, and saves $2,550 on the land. [x3] And the 3.8% tax? Idea two already got rid of it, and you can't save the same tax twice. [x4] So now the loss is only worth $3,213. [y] That's $569 less. [y2] The other $300 is from the gifts. They gave up a $2,000 deduction in 2027, and that pushes $2,000 of the land gain out of the 0% rate. At 15%, that's $300. [y3] And there's your $869.

## Before they say yes (choose)

```screen
# All three together is the lowest
[left 68]
columns h=400 $ lines=2 max=49516
- @c0 gray Do // nothing | $49,516
- @c1 gray Two years // of gifts | $47,556
- @c2 gray Close in // January | $44,226
- @c3 gray Sell the // loser | $45,734
- @c4 green All // three | $39,353
[right]
image piano-store 1:1 w=370
--- @risk
# The biggest saving isn't always the plan
[left 68]
table Idea | What could go wrong
- @a Two years of gifts | They can't take it back
- @b Close in January | The buyer could walk away
- @c Sell the loser | They buy the same fund too soon
- @d Any of them | One of the guesses is wrong
[right]
image firehouse 1:1 w=360
```

So put them side by side, with the tax for both years. [c0] It's $49,516 if they do nothing. [c1] Here's the gifts, [c2] the land, [c3] and the loss. [c4] And all three together is the lowest. [risk] But a plan is more than the tax. [a] If they put $20,000 in that fund, they can't get it back, and Ned's about to retire. [b] If they move the closing, the buyer gets another week to walk away. Is that worth $5,290? That's up to them. [c] If they buy the same mutual fund back within 30 days, the loss doesn't count. [d] And some of these numbers were guesses. So change the guesses, and run it again. If the plan only works when one guess is right, tell them that.

## How to build the plan (recap)

```screen
# Five steps to a year-end plan
[left 66]
recap
- @r1 Project both years | @r1b And mark the guesses
- @r2 Price the next dollar | @r2b In each year
- @r3 Run one idea at a time | @r3b Both years, every line
- @r4 Run them together | @r4b Never add up the savings
- @r5 Ask what could go wrong | @r5b Then let them pick
[right]
image bank 1:1 w=360
```

Here's how you do it. [r1] Project both years, [r1b] and mark the guesses. [r2] Find out what the next dollar costs [r2b] in each one. [r3] Try one idea at a time, [r3b] and fill in every line, for both years. [r4] Then run them together, [r4b] and don't just add up the savings. [r5] And ask what could go wrong, [r5b] before anybody signs anything.

## One from the book (question)

This question goes back to the first step. Riley's CPA has four numbers to put in a projection. Which one's the guess? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Three are already set, and one is a guess
[left 42]
table Riley's item | Known now?
- @b The bonus | Yes
- @r The RMD | Yes
- @g The land sale | Yes
- @k The K-1 | ==@k+1 No==
[right]
answers
- @ok Riley's partnership income...
- @x1 A $10,000 bonus... ;; Set by contract
- @x2 The required... ;; Set by last year's balance
- @x3 The gain on a land sale... ;; Price and date are set
```

Ask the same thing about each one: do we already know the number? [b] [x1] The bonus is in Riley's contract, and there's a date. [r] [x2] The required withdrawal comes from last year's balance in the IRA, so you can work it out today. [g] [x3] The land has a price, and a closing date. [k] But the partnership won't send its K-1 until March. [ok] So that's the guess. You'd start with last year's K-1, ask Riley how this year went, and put a mark next to it.

## Where to go next (outro)

[links] The full chapter is free on cpabear.com, and it works through a bigger case, along with practice questions. [next] That's year-end planning. Next, say you own part of a business. You put in some money, it borrowed more, and now there's a big loss. How much could you really lose? We'll see in the next video. [date] See you there.
