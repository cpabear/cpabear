---
number: 10.4
title: Two surtaxes: // 0.9% and 3.8%
subtitle: One on what you earn, one on what you own
bear: bar
---

## Nobody did anything wrong (hook)

```screen
[left 44]
image two-paychecks 4:3 ;; Two bears coming home from work at the same time, one in a doctor's coat and one with a hard hat, both looking surprised at a letter from the mailbox
[right]
# Where did this $1,970 come from?
table Clara and Jonas, 2026 | Amount
- @a Her salary | $170,000
- @b His salary | 130,000
- @c Investment income | 40,000
- (hl@d+0.6) @d Tax that nobody expected | $1,970
```

[a] Clara is a doctor, and she makes $170,000. [b] Jonas builds bridges, and he makes $130,000. [c] Their savings bring in another $40,000. Each of their employers takes out tax from every paycheck, and each one does it perfectly. Then, in April, [d] they owe $1,970 more than anybody told them. [title] What they've run into is two extra taxes, 0.9% on what you earn, and 3.8% on what your money earns. In this video, you'll find both of them, and you'll see why the paychecks missed them.

## Two bars and one line (line)

```screen
# Each tax starts at a line
svg h=640
<g data-at="w" data-fx="fade"><column x="0" y="180" width="280" height="360" class="gray" /></g>
<g data-at="w"><text x="0" y="600">Wages: $300,000</text></g>
<path data-at="l" d="M0 176H1680" stroke="var(--text)" stroke-width="4" /><text data-at="l" x="1680" y="226" text-anchor="end">$250,000 on a joint return</text>
<g data-at="wo" data-fx="fade"><column x="0" y="104" width="280" height="68" class="green" /></g>
<g data-at="wo"><text x="312" y="108">$50,000 over</text><text x="312" y="154" class="ax">For the 0.9% tax</text></g>
<g data-at="m" data-fx="fade"><column x="760" y="180" width="280" height="360" class="gray" /></g>
<g data-at="m"><text x="760" y="600">All of their income: $340,000</text></g>
<g data-at="agi"><text x="1072" y="540" class="ax">Adjusted gross income</text></g>
<g data-at="mo" data-fx="fade"><column x="760" y="46" width="280" height="126" class="green" /></g>
<g data-at="mo"><text x="1072" y="82">$90,000 over</text><text x="1072" y="128" class="ax">For the 3.8% tax</text></g>
```

Here's the picture to keep in your head. [w] The first bar is their wages, $300,000 together. [l] And here's a line. For a married couple who file together, it's at $250,000. Below the line, nothing happens. [wo] But their wages go $50,000 over it, and that's where the 0.9% tax comes from. [m] The second bar is all of their income, wages and investments. [agi] For most people, that's just adjusted gross income, and theirs is $340,000. [mo] That bar goes $90,000 over the very same line, and that opens the door for the 3.8% tax. So it's two taxes, with one line. But they measure two different things.

## Where the line is (status)

```screen
# The line depends on how you file
table | 0.9% on earnings | 3.8% on investments
- @j Married, filing jointly | $250,000 | $250,000
- @s Married, filing separately | 125,000 | 125,000
- @o Single, or head of household | 200,000 | 200,000
- (hl@q3+0.8) @q Qualifying surviving spouse | @q2 200,000 | @q3 250,000
small @n Set by the law, and never adjusted for inflation
```

You do have to know these lines, because they don't move. [n] Congress wrote the numbers into the law, and inflation doesn't change them. [j] A joint return gets $250,000, [s] and filing separately gets half of that, $125,000. [o] If you're single, or you're the head of a household, it's $200,000. So far, both taxes agree. [q] And then there's one that doesn't match, and the exam loves it. A qualifying surviving spouse is somebody whose husband or wife died in the last two years, and who has a child at home. For the 0.9% tax, [q2] they use $200,000. For the 3.8% tax, [q3] they use $250,000. Remember that one. You'll see it again before we're done.

## Why no paycheck caught it (wages)

```screen
# Each employer sees only its own paycheck
table 2026 | Wages | Taken out at 0.9%
- @c Clara's employer | $170,000 | @c2 $0
- @j Jonas's employer | 130,000 | @j2 0
- (total) @t On their return | $300,000 | @t2 ==@t2+0.6 $450==
--- @rule
# An employer takes it out only over $200,000
cards
- @o1 It ignores your spouse ;; Even on a joint return
- @o2 It does not pay a share ;; The 0.9% is all yours
- @o3 Form 8959 settles it ;; You pay more, or get credit
eq @ex $230,000 of wages: $30,000 × 0.9% | **= $270 taken out**
text @ex2 On a joint return with no other pay, it all comes back
```

Start with the 0.9%. It's called the additional Medicare tax, and it's on wages and self-employment income. So why did nobody take it out? [c] Because Clara's employer sees $170,000. An employer has to start taking the 0.9% out when it pays you more than $200,000, and she's below that, [c2] so it took out nothing. [j] Jonas's employer sees $130,000, [j2] and it did the same. But the return [t] adds them up. $50,000 over the line, times 0.9%, [t2] is $450. [rule] Three things about this rule show up on the exam. [o1] An employer doesn't look at your marriage. If it pays you $230,000, [ex] it takes out $270. [ex2] And if that's the only paycheck on a joint return, you don't owe the tax at all. [o2] The employer doesn't match this one. [o3] And you settle up on Form 8959, so if too much was taken out, it counts as a payment.

## If you work for yourself (own)

```screen
# A profit counts, but a loss does not
table One single person | With a profit | With a loss
- @w Wages | $180,000 | @w2 $240,000
- @b Her own business | 50,000 | @b2 (25,000)
- @c Counted against $200,000 | $230,000 | @c2 ==@c2+0.6 $240,000==
- (total) @t Tax at 0.9% | $270 | @t2 $360
```

What if somebody works for herself, too? Say that she's single, so her line is $200,000. [w] She has a job that pays $180,000, [b] and $50,000 from her own business, after the 92.35% step from the last video. [c] You add the two together. That's $30,000 over, [t] and it's $270. Now give her a bad year. [w2] Her job pays $240,000, [b2] but the business loses $25,000. Can she subtract the loss? No. [c2] Her wages count in full, [t2] and she owes $360. A profit goes in, but a loss stays out.

## What counts as investment income (kinds)

```screen
# Is it investment income?
buckets
- @y Yes ;; It can be taxed at 3.8%
  - @y1 Interest and dividends
  - @y2 Rent and royalties
  - @y3 Capital gains
  - @y4 A business you do not work in
- @r No, but it raises the total ;; It pushes you over the line
  - @r1 Wages
  - @r2 Your own business
  - @r3 Money from an IRA
- @n Neither ;; It stays out of both
  - @n1 Municipal bond interest
```

Now the 3.8%. This one's the net investment income tax. So first, what's investment income? [y] It's what your money makes for you. [y1] Interest and dividends, [y2] rent and royalties, [y3] and gains on what you sell. [y4] It's also your share of a business that you own but don't work in. [r] The middle group is where people slip. [r1] Wages aren't investment income, [r2] and neither is a business that you do work in. [r3] Money that you take out of an IRA isn't, either. But all of it still goes into your total income, so it can push you over the line. [n] And one thing does neither. [n1] It's interest on municipal bonds. It's tax-exempt, so it stays out of both numbers.

## Take the smaller one (lesser)

```screen
# The 3.8% goes on the smaller number
columns h=400 $ lines=2 max=90000
- @a green Investment // income | $40,000
- @b gray Income over // the line | $90,000
eq @c $40,000 × 3.8% | **= $1,520**
eq @d $1,520 + $450 | **= $1,970**
```

So Clara and Jonas have two numbers. [a] Their investment income is $40,000. [b] And their total income is $90,000 over the line. The tax goes on the smaller one. Think about why. It should never tax more than what the investments made, and it should never reach below the line. [c] Here, the smaller one is $40,000. At 3.8%, that's $1,520. [d] Add the $450 from their wages, and there's the $1,970 from April.

## What if he works less? (try)

```screen
# What do they owe now?
[left 60]
table Jonas works part time | Amount
- @a Her salary | $170,000
- @b His salary | 50,000
- @c Investment income | 40,000
- (total) @d Total income | $260,000
[right]
countdown
--- @go
# Now the other number is smaller
[left 50]
columns h=440 $ lines=2 max=40000
- @x gray Investment // income | $40,000
- @y green Income over // the line | $10,000
[right]
table | Tax
- @w 0.9% of nothing | $0
- @z 3.8% of $10,000 | 380
- (total) @z2 Both taxes | $380
```

Now you try one. The next year, Jonas goes part time. [a] Clara still makes $170,000. [b] He makes $50,000, [c] and the investments still bring in $40,000. [d] That's $260,000 in all. What do they owe for each tax? [stop] Stop the video here, and work it out. [pause 8] [go] Take the wages first. [w] $220,000 is under the line, so the 0.9% tax is zero. Does that mean they're done? No, because the other bar is still over. [x] They have $40,000 of investment income, [y] but they're only $10,000 over the line. This time, that's the smaller one. [z] So the 3.8% tax is $380, [z2] and that's all they owe.

## When they sell their home (home)

```screen
# Only the taxed part of the gain counts
stack max=620000 Gain on their home: $620,000
- @e gray 500000 $500,000 ;; Tax free, so it counts nowhere
- @t green 120000 $120,000 ;; Counts in both
table With their full salaries | Before | After the sale
- @i Investment income | $40,000 | @i2 ==@i2+0.6 $160,000==
- @o Over the line | 90,000 | @o2 210,000
- (total) @x Tax at 3.8% | $1,520 | @x2 $6,080
```

One more. Go back to the first year, with both full salaries, and say that they also sell their home, for a gain of $620,000. [e] A couple can leave out $500,000 of the gain on their main home. That part isn't income, so it's not in either number. [t] The other $120,000 is taxed, and it goes into both. [i] [i2] So their investment income is $160,000 now, [o] and they're [o2] $210,000 over the line. [x] Take the smaller one, $160,000, [x2] and the tax is $6,080. What about a vacation home? There's nothing to leave out, so all of the gain counts.

## Two taxes, side by side (recap)

```screen
# Which one is it?
table | 0.9% | 3.8%
- @a Goes on | @a1 What you earn | @a2 What your money earns
- @b Compare | @b1 Earnings to the line | @b2 The smaller of two numbers
- @c Surviving spouse | @c1 $200,000 | @c2 $250,000
- @d Your employer | @d1 Over $200,000 it paid | @d2 Takes out nothing
- @e Settle it on | @e1 Form 8959 | @e2 Form 8960
```

Put them side by side. [a] The 0.9% [a1] goes on what you earn, [a2] and the 3.8% goes on what your money earns. [b] For the first, [b1] compare the earnings to the line. [b2] For the second, take the smaller of two numbers. [c] The lines match, except for a surviving spouse, [c1] with $200,000 [c2] and $250,000. [d] Your employer [d1] only looks at what it paid you, [d2] and it never sees your investments. [e] And each tax [e1] has a form [e2] of its own.

## Your turn (question)

Here's one from the book. Tess has wages, and she has interest and dividends. Look hard at how she files, and find both taxes. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Tess has two different lines
[left 56]
table Tess | 0.9% | 3.8%
- @w Wages, or total income | $240,000 | @m $270,000
- @l Her line | 200,000 | @l2 250,000
- @o Over the line | $40,000 | @o2 $20,000
- @i Investment income | | @i2 30,000
- (total) @t Tax | $360 | @t2 $760
[right]
answers
- @x1 $0; $760 ;; $250,000 for both
- @ok $360; $760
- @x2 $0; $1,140 ;; Swapped
- @x3 $360; $1,140 ;; $200,000 for both
```

Tess is a qualifying surviving spouse, so she has two lines. [w] Her wages are $240,000, [l] and for the 0.9% tax, her line is $200,000. [o] That's $40,000 over, [t] so she owes $360. [m] Her total income is $270,000, [l2] and now her line is $250,000. [o2] That's $20,000 over. [i] [i2] She has $30,000 of investment income, but $20,000 is smaller, [t2] so she owes $760. [ok] It's $360 and $760. [x1] If you got zero for the first one, you used $250,000 for both. [x3] If you got $1,140 for the second one, you used $200,000 for both. [x2] And if you got zero and $1,140, you had the right two lines, but you swapped them.

## Where to go next (outro)

So check two things, how they file, and which number is smaller. [links] The full chapter is free on cpabear.com, along with practice questions. [next] Clara and Jonas found out in April, and that can cost extra. In the next video, you'll see how much to pay in during the year, so that there's no penalty. [date] See you there.
