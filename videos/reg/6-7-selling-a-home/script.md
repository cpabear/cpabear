---
number: 6.7
title: Selling a home
subtitle: How much of the gain is never taxed, and which parts still are
bear: knitting
---

## A gain of $300,000 (hook)

```screen
[left 44]
image moving-day 4:3 ;; A bear sitting on the front steps of a small house, with moving boxes around it and a teapot on top of one
[right]
# How much of Ivy's gain is taxed?
table Ivy's house | Amount
- @s What she got for it | $530,000
- @b Her basis | (230,000)
- (total) @g Gain | $300,000
text @n! Only **$50,000**
```

Ivy is sitting on her front steps for the last time. The house is sold. [s] After the agent's commission, she got $530,000 for it. [b] Her basis was $230,000. [g] So she has a gain of $300,000, the biggest one of her life. How much of it do you think is taxed? [n] Just $50,000. [title] In this video, we'll cut that gain into its parts. You'll see which part the law lets her keep, which parts it doesn't, and what it takes to qualify.

## Two years out of five (tests)

```screen
# Two years, out of the last five
timeline 0..5 pad=110
- 0 5 years ago
- 5 The sale
- @l1 span green 0.5..1.5 12 months
- @l2 span green 3.5..4.5 12 months
table A single person can exclude $250,000 | How long?
- @o She owned it | 2 of the last 5 years
- @u It was her main home | 2 of the last 5 years
- @e She last excluded a gain | Over 2 years ago
```

When you sell your main home, you can exclude up to $250,000 of the gain. Excluded means that it's not taxed now, and it's not taxed later. You don't have to buy another house, either. But there are tests. [o] You have to own the home for at least 2 of the 5 years before the sale. [u] And you have to use it as your main home for 2 of those 5 years. It doesn't have to be 2 years in a row. [l1] Say that somebody lives in a house for a year, moves away for two, [l2] and comes back for another year. That's 24 months, and it's enough. [e] And you can only do this once every 2 years. Ivy owned her house, and lived in it, for years, and she's never done this before. So she passes all three.

## Cut the gain into parts (parts)

```screen
# Start with her basis
bridge h=420 $
- @p (start) She paid | 220000
- @k A new kitchen | +30000
- @d Depreciation | -20000
- @a (total) Basis | 230000
--- @gain
# Most of the gain is excluded
stack @g max=300000 Her gain: $300,000
- @x (hatch) 250000 $250,000 ;; Excluded
- @t dark 50000 $50,000 ;; Taxed
stack @z max=50000 A closer look at the $50,000
- @dep dark 20000 $20,000 ;; Depreciation: taxed at up to 25%
- @lt green 30000 $30,000 ;; Over the limit: a long-term capital gain
```

Now let's find her $50,000. It starts with her basis. [p] She paid $220,000 for the house. [k] She put in a new kitchen for $30,000. [d] And one of the bedrooms was the office for her business, so over the years, she took $20,000 of depreciation on it. [a] That gets you to $230,000. [gain] Here's the gain. [g] It's $300,000, and she can exclude up to $250,000. But the depreciation comes first, because it can't be excluded at all. She's already deducted that $20,000, so the law takes it back. [x] That leaves $280,000, and she excludes $250,000 of it. [t] So $50,000 is taxed, [z] and it's in two pieces. [dep] The $20,000 from depreciation is taxed at up to 25%. [lt] The other $30,000 is just over the limit. It's a regular long-term capital gain, so it gets the lower rates. And notice what we didn't do. We didn't split the whole gain between the house and the office. The office was a room inside the house, so only the depreciation counts.

## Two people, $500,000 (joint)

```screen
# On a joint return, who has to pass?
table To exclude $500,000 | Who?
- @o Owned it for 2 years | @o1 Either one of them
- @u Lived there for 2 years | @u1 Both of them
- @e No exclusion in the last 2 years | @e1 Both of them
```

If you're married and you file jointly, the limit can be $500,000. But look at who has to pass each test. [o] Owning it is easy. [o1] It's enough if either one of you did. [u] Living there is harder. [u1] Both of you need the 2 years. [e] And if either of you used the exclusion in the last 2 years, [e1] you can't have the full $500,000. So the exam likes a couple who got married not long ago, where one of them already had the house.

## If you have to leave early (early)

```screen
# The limit grows with the months
columns h=400 $
- @m6 gray 6 months | 62500
- @m12 gray 12 months | 125000
- @m24 green 24 months | 250000
list plain
- @why Only for **a job, health, or something unforeseen**
```

What if you have to sell before the 2 years are up? Usually, that means that you exclude nothing. [why] But if you're leaving because your job moved, or because of your health, or because of something that nobody could've foreseen, you get part of it. [m24] The full limit is for 24 months. [m12] So if you were there for 12 months, you get half of it. [m6] For 6 months, you get a quarter. Watch what's being cut down here. It's the limit, and not the gain. Just wanting a bigger house doesn't count.

## You try Cal's house (try)

```screen
# How much of Cal's gain is taxed?
[left 60]
table tight Cal is single | Facts
- @a Owned and used | 18 months
- @b Sold because | His job moved
- @c Gain | $200,000
[right]
countdown
--- @done
# Cut the limit, and never the gain
table Cal's house | Amount
- @g His gain | $200,000
- @l Limit: $250,000 × 18/24 | (187,500)
- (total) @t Taxed | $12,500
```

Try one. Ivy's brother, Cal, is single. [a] He owned his house, and lived in it, for only 18 months. [b] Then his job moved him across the country. [c] He sold it, and his gain is $200,000. How much of that is taxed? [stop] Stop the video here, and work it out. [pause 8] [done] [g] His gain is $200,000. [l] 18 months is three quarters of 24, so his limit is three quarters of $250,000. That's $187,500. [t] So $12,500 is taxed. If you got $50,000, you took three quarters of the gain. It's a very common mistake, so expect to see it among the choices.

## Before it was a home (before)

```screen
# Years before it was a home are taxed
timeline 0..10 pad=80
- 0 Bought
- @m 2 ^ Moves in
- @o 9 ^ Moves out
- 10 Sold
- @v span dark 0..2 Vacations
- @h span green 2..9 Her main home
- @e span gray 9..10 Empty
eq @c $200,000 gain × 2 ÷ 10 years | @c2 **= $40,000 taxed**
text @after The year after she moved out does not count against her
```

There's one more part that can be taxed. Suppose that Ivy's friend bought a cabin, [v] and for 2 years, it was only for vacations. [m] Then she moved in, [h] and it was her main home for 7 years. [o] She moved out, [e] and it was empty for a year before it sold. She owned it for 10 years in all, and her gain is $200,000. She passes the 2-year tests. But for those first 2 years, it wasn't her home, so that share of the gain can't be excluded. That's for years after 2008, and these are. [c] It's 2 years out of 10, [c2] or $40,000. [after] And that last year is fine. Time after you move out doesn't count against you, as long as it's within the 5 years before the sale. So the order matters. Years before it was home are taxed, and years after usually aren't.

## All of it on one screen (recap)

```screen
# What happens to each part of the gain?
recap
- @r1 Up to $250,000, or $500,000 | @r1b Excluded for good
- @r2 Anything over that | @r2b A long-term capital gain
- @r3 Depreciation | @r3b Always taxed, at up to 25%
- @r4 Years before it was home | @r4b Taxed, by time
- @r5 A loss | @r5b Never deducted
```

So let's put the parts together. [r1] You can exclude up to $250,000, or $500,000 on a joint return, [r1b] and it's gone for good. [r2] What's over the limit [r2b] is a long-term capital gain. [r3] Gain that comes from depreciation [r3b] is always taxed. [r4] And if it wasn't your home at first, [r4b] that share of the gain is taxed. [r5] What if you sell your home at a loss? [r5b] You can't deduct it. It's something that you used yourself, and those losses don't count.

## Your turn (question)

Here's one from the book. Mia has owned her house for about 10 years, and Noah moved in after they got married. For each choice, ask which test it touches, and who has to pass it. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# They both have to live there for 2 years
[left 48]
table For $500,000 | Mia | Noah
- @o Owned it | 10 years | No need
- @u Lived there | 10 years | 18 months
- @e Last exclusion | None | 3 years ago
[right]
answers
- @x1 They do not reinvest the... ;; There's no such rule
- @x2 Only Mia's name has ever... ;; One owner is enough
- @x3 Noah excluded gain on his own... ;; It's over 2 years ago
- @ok Noah moved in only 18 months...
```

[o] Start with owning it. Mia has, for about 10 years. [x2] It only takes one of them, so it doesn't matter that Noah's name isn't on the title. [u] But living there takes both of them. [ok] If Noah moved in 18 months ago, he's 6 months short, and they can't exclude $500,000. They'd be down to Mia's $250,000. [e] What about the house that Noah sold? [x3] That was 3 years ago, and the rule is once every 2 years, so it's fine. [x1] And nobody has to buy another home. What they do with the money doesn't matter at all.

## Where to go next (outro)

So it isn't one gain. It's a few parts, and you ask about each one. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, somebody sells land to a relative at a real loss, and it never counts. [date] See you there.
