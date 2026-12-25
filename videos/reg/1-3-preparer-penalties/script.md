---
number: 1.3
title: Preparer penalties, // line by line
subtitle: Half the fee, three quarters of it, or a flat amount
bear: bicycle
question: MCQ-REG-00028
---

## Two bad returns (hook)

```screen
# Which one costs Vera more?
table | Mia's return | Dan's return
- @tax Tax that was left off | $30,000 | $2,500
- @fee What Vera charged | @f1 $1,600 | @f2 $8,000
- (total) @pen Vera's penalty | @p1! $1,000 | @p2! $4,000
```

Vera prepares tax returns for a living. Last year, she put a deduction on two of them that she should have known was no good. [tax] On Mia's return, it wiped out $30,000 of tax. On Dan's, it was only $2,500. The IRS catches both, and now it wants a penalty from Vera, too. Which return costs her more? You'd think it's the $30,000 one. [pen] But for Mia's return, [p1] she owes $1,000. [p2] And for Dan's, she owes $4,000. The clue's in the line that we skipped. [fee] Look at what she charged. [f1] Mia paid her $1,600, [f2] and Dan paid her $8,000. [title] In this video, we'll work out what a bad return costs the person who prepared it, one line at a time.

## Being wrong isn't enough (wrong)

```screen
# Losing the argument is not the problem
table Her position | It has to have
- @q Not mentioned to the IRS | @q2 Substantial authority
- @d Disclosed on the return | @d2 A reasonable basis
- @s A tax shelter | @s2 More likely than not to win
note @k The penalty is for a position with less than that ;; And only if she knew, or should have known
```

First, when is there a penalty at all? It isn't enough that the IRS said no. Good preparers lose arguments all the time. It's about how strong her position was when she took it. [q] If she says nothing about it to the IRS, she needs strong support, [q2] called substantial authority. [d] If she points it out on a form that goes with the return, [d2] a reasonable basis will do, and that's less. [s] And for a tax shelter, [s2] she has to believe that it'll probably win, whether she points it out or not. The next unit starts with that ladder. [k] For now, a position below the line is called unreasonable, and Vera pays if she knew that, or should have known. She can still avoid the penalty, but only by showing reasonable cause, and good faith.

## She should have known (half)

```screen
# An unreasonable position: half the fee, or $1,000
table | Mia's return | Dan's return
- @fee What Vera charged | $1,600 | $8,000
- @h Half of it | @h1 $800 | @h2 $4,000
- @fl Or a flat amount | @g1 $1,000 | @g2 $1,000
- (total) (hl@big) @p She pays the larger | @p1! $1,000 | @p2! $4,000
```

So let's work out Vera's two returns. The penalty is half of what she earned on the return, or $1,000, whichever is larger. [fee] Start with her fee. [h] Take half. [h1] For Mia, that's $800. [h2] For Dan, it's $4,000. [fl] Then write down the flat amount. [g1] It's $1,000 [g2] for both of them. [p] And now take the larger one in each column. What do you get? [pause 2] [p1] For Mia's return, the flat amount wins, so it's $1,000. [p2] For Dan's, half of the fee wins, so it's $4,000. [big] And the $30,000 and the $2,500 aren't on this screen at all. That's the client's tax. The exam likes to put a big number like that in the question, because half of it looks like an answer.

## She made it up (willful)

```screen
# On purpose: three quarters of the fee, or $5,000
table Finn's return | 
- @fee What Vera charged | $9,600
- @h Three quarters of it | @h1 $7,200
- @fl Or a flat amount | $5,000
- (total) @p The larger one | @p1! $7,200
--- @twice
# She doesn't pay for the same thing twice
stack max=7200 On purpose: $7,200
- @paid gray 4800 $4,800 ;; Already paid, for the same position
- @more green 2400 $2,400 ;; What she still owes
note @only If she had never been charged before ;; @all She would owe the whole $7,200
```

Now make it worse. On Finn's return, she didn't misread anything. She made up a deduction. When a preparer does it on purpose, or is reckless about the rules, both numbers go up. It's three quarters of the fee, or $5,000, whichever is larger. [fee] She charged Finn $9,600. [h] Three quarters of that is [h1] $7,200. [fl] That's more than $5,000, [p] so [p1] it's $7,200. [twice] But say that the IRS had already charged her for this same position, back when it thought that she'd just been careless. [paid] Half of $9,600 is $4,800, and she's paid it. Does she owe another $7,200 on top? No. The first one counts toward the second. [more] So she pays the difference, and that's $2,400. [only] And if nobody had charged her before, [all] she'd owe all $7,200.

## When the flat amount wins (floor)

```screen
# A small fee gets the flat amount
chart h=560 x=0..10000 y=0..8000:2000 $ xt="0 Small fee, 10000 Large fee"
- @v1 vline gray 2000 ;; $2,000 fee
- @v2 vline gray 6667 ;; $6,667 fee
- @w line gray 0,5000 6667,5000 10000,7500 at=3800,6950 ;; On purpose
- @s line green 0,1000 2000,1000 10000,5000 at=3000,700 ;; Should have known
small @x The fee is along the bottom, and the penalty is up the side.
```

Here are both rules in one picture. [x] The fee goes along the bottom, and the penalty goes up the side. [s] When she should have known, the line's flat at $1,000, until the fee is [v1] $2,000. After that, half of the fee is more, and it starts to climb. [w] When she did it on purpose, it's flat at $5,000, and it stays flat for a lot longer, until the fee is almost [v2] $6,700. So when a question gives you a small fee, be careful. If you only multiply, you'll get a number that's too low.

## Small rules, small prices (small)

```screen
# These cost her even when the tax is right
table For returns filed in 2027 | Each time
- @s She didn't sign the return | @s1 $65
- @n She left off her PTIN | $65
- @c She gave the client no copy | $65
- @k She kept no copy or list for three years | $65
- (hl@ch2) @ch She endorsed a client's refund check | @ch1 $665
```

The other penalties work in another way. The tax can be perfect, and she still owes them, because they're for not following the steps. [s] Say she forgot to sign a return. For returns filed in 2027, [s1] that's $65, each time. [n] It's the same if she leaves off her preparer number, [c] or doesn't give the client a copy, [k] or doesn't keep a copy or a list for three years. Each of those stops at $33,000 a year. [ch] But one of them's a lot more. If she endorses a client's refund check, [ch1] that's $665, every time. [ch2] It doesn't matter if the money goes into a trust account that she keeps for her clients. She can't cash that check, or sign it over. You don't have to know the $65 or the $665. They move with inflation, so a question will give them to you.

## Four things that need a checklist (credits)

```screen
# Four items need a checklist, Form 8867
[left 50]
list
- @e Earned income credit
- @c Child tax credit
- @a American Opportunity credit
- @h Head of household status
[right]
note @each $665 for each one that she skips ;; Not for each return
note @boys "I'm 22, and my sons are 10 and 11" ;; Ask, and write down the answer
```

There's one more $665. Four things on a return get claimed wrong so often that a paid preparer has to do some extra work on them. [e] The earned income credit. [c] The child tax credit. [a] The American Opportunity credit, for college. [h] And head of household status. If a return has any of them, Vera has to fill in a checklist, called Form 8867, send it in with the return, and keep her worksheets for three years. [boys] And she has to ask when an answer doesn't sound right. If a client's 22, and has sons who are 10 and 11, she can't just type that in. [each] If she skips the work, it's $665 for each item, and not for each return. So one return with three of these on it could cost her almost $2,000.

## Vera's whole season (season)

```screen
# What did the season cost her?
table | How many | Each | Total
- @a Clients' returns she didn't sign | 5 | $65 | @a1! $325
- @b Refund checks she endorsed | 1 | $665 | @b1! $665
- @c Items with no checklist | @c0! 2 | $665 | @c1! $1,330
- @d Her sister's free return, not signed | 1 | None | @d1! $0
- (total) @t Total | | | @t1! $2,320
```

Let's add up a season. These are only the small ones. [a] She forgot to sign five clients' returns, at $65 each. [a1] That's $325. [b] She endorsed one refund check, [b1] so that's $665. [c] And one client was head of household, and claimed the American Opportunity credit. She didn't fill in a checklist for either of them. How many penalties is that? [c0] It's two, for one return. [c1] So that's $1,330. [d] She also did her sister's return, and didn't sign it. But she didn't charge her sister. [d1] So for that return, she isn't a paid preparer, and there's no penalty. [t] All together, [t1] it's $2,320.

## Before you answer (recap)

```screen
# Start with what she did
recap
- @r1 She should have known | @r1b Half the fee, or $1,000
- @r2 On purpose, or reckless | @r2b Three quarters, or $5,000
- @r3 The same position twice | @r3b Subtract what she paid
- @r4 A step she skipped | @r4b A set amount, each time
- @r5 The client's tax | @r5b Leave it out
```

Here it is on one screen. [r1] If she should have known, [r1b] it's half the fee, or $1,000. [r2] If it was on purpose, or reckless, [r2b] it's three quarters, or $5,000. You take the larger one. [r3] If she's already paid for the same position, [r3b] subtract it. [r4] A step that she skipped [r4b] has a set price, each time. [r5] And the client's tax [r5b] isn't part of any of it.

## One from the book (question)

Now you try one. Derek's a preparer, too, and you'll need to decide which of the two rules he broke. Then write down two numbers, and compare them. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Reckless, so it is the higher rule
[left 46]
table Derek | 
- @fee His fee | $4,000
- @h Three quarters | @h1 $3,000
- @fl Flat amount | @f1 $5,000
- (total) (hl@big) @p The larger | @p1 $5,000
[right]
answers
- @ok $5,000 ;; The flat amount wins
- @x3 $3,000 ;; Stopped before comparing
- @x2 $2,000 ;; Half, which is the other rule
- @x1 $1,000 ;; The other rule's flat amount
```

The word to find is "reckless". That puts Derek under the higher rule. [fee] His fee was $4,000. [h] Three quarters of that is [h1] $3,000. [fl] The flat amount is [f1] $5,000. [p] Take the larger one, [p1] and [ok] it's $5,000. [big] Yes, that's more than he charged. A flat amount can do that. [x3] If you got $3,000, you did the multiplying, and you stopped before you compared. [x2] $2,000 is half of the fee, and that's for a preparer who should have known. [x1] And $1,000 is the flat amount from that same rule. He wouldn't even have paid $1,000 under it, because half of his fee is more.

## Where to go next (outro)

So find the fee, find the rule, and take the larger number. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on these amounts. [next] In the next video, a CPA does something worse than this, and three different organizations write to her. Only one of them can take her license. [date] See you there.
