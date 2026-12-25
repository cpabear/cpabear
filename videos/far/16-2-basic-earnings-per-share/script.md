---
number: 16.2
title: Basic earnings per share
subtitle: What each common share earned
bear: coins
question: MCQ-FAR-00831
---

## Last year changed (hook)

```screen
# One year, reported twice
[left 50]
doc Year 1 annual report ;; Kodiak Corp.
- @old Net income, Year 1 | $600,000
- @olds Basic EPS, Year 1 | $5.50
[right]
doc Year 2 annual report ;; Kodiak Corp.
- @new Net income, Year 1 | $600,000
- (hl@news) @news Basic EPS, Year 1 | $2.75
[full]
big @why How can both be right?
```

In Year 1, Kodiak {Corp.|Corporation} [old] earned $600,000, [olds] or $5.50 for each common share. A year later, its next annual report shows Year 1 again. [new] Net income is still $600,000. [news] But now it comes to $2.75 a share. [why] Nobody made a mistake, and no money left the company. Both numbers are right. So what happened? [title] In this video, you'll build basic earnings per share one half at a time, and you'll meet the event that reaches back and changes a year that's already over.

## Both halves need work (halves)

```screen
# The easy answer is wrong twice
eq @ni $800,000 | @sh ÷ 120,000 shares | @easy2 = ~~@wrong $6.67~~
buckets
- @top The top ;; Net income
  - @t1 Part of it belongs to **preferred** shareholders
- @bottom The bottom ;; Shares on December 31
  - @b1 They were not all there **all year**
```

Put that aside for a few minutes, and start with Year 2. Kodiak's net income [ni] is $800,000, and on December 31, it has [sh] 120,000 common shares outstanding. So divide one by the other, [easy2] and you get $6.67. [wrong] That's wrong, and it's wrong twice. Basic EPS asks how much each common share earned. [top] Look at the top. [t1] Kodiak also has preferred stock, so part of that income isn't for the common shareholders at all. [bottom] Now the bottom. 120,000 is the count on the last day. [b1] Kodiak issued some shares during the year and bought some back, so that wasn't the count all year. We'll fix the top first.

## The top: preferred dividends (top)

```screen
# Preferred shareholders come first
stack max=800 Net income: $800,000 ;; The $50,000 preferred dividend comes off first
- @left gray 750 $750,000 ;; Income available to common shareholders
- @pref green 50
table Preferred stock | Subtract from net income
- @cum Cumulative | @cum2 This year's dividend, **declared or not**
- @non Noncumulative | @non2 Only a dividend that was **declared**
--- @skip
# Two years skipped, one year subtracted
stack @behind max=100 Dividends in arrears at the end of Year 2: $100,000
- @a1 gray 50 $50,000 from Year 1 ;; Already came off Year 1's EPS
- @a2 green 50 $50,000 from Year 2 ;; Comes off now
eq @u1 $800,000 - $50,000 | @u2 **= $750,000**
```

Kodiak has 10,000 shares of 5% preferred stock, with a par value of $100. [pref] That's a dividend of $50,000 a year. Take it off net income, [left] and $750,000 is left. That's called income available to common shareholders. Now, which dividends do you subtract? It depends on the kind of preferred stock. [cum] If it's cumulative, like Kodiak's, [cum2] subtract this year's dividend, whether or not the board declared it. A dividend that the board skips is still owed, and it has to be paid before the common shareholders get anything. [non] If it's noncumulative, a skipped dividend is lost for good. [non2] So subtract it only if it was declared. [skip] Here's how the exam makes that harder. Say that Kodiak skipped the dividend in both years. Now it's [behind] $100,000 behind. So how much comes off in Year 2? Still just $50,000. [a1] The Year 1 dividend already came off Year 1's EPS. [a2] Only the Year 2 dividend comes off now. [u1] $800,000 minus $50,000, [u2] the same $750,000 as before. Paid or skipped, the answer doesn't change.

## The bottom: weighted average shares (bottom)

```screen
# 120,000 shares, for only three months
chart h=640 x=0..12 y=0..150000:50000 xt="0 January 1, 3 April 1, 9 October 1, 12 December 31"
- @s1 area gray 0,0 0,100000 3,100000 3,0 ;; 100,000
- @s2 area dark 3,0 3,140000 9,140000 9,0 ;; 140,000
- @s3 area green 9,0 9,120000 12,120000 12,0 ;; 120,000
- @line hline dark 125000 at=0.15,133000 ;; The average?
--- @weigh
# Count each change from its own date
table Change | Shares | Months | Weighted
- @r1 Held on January 1 | 100,000 | 12 of 12 | @r1n 100,000
- @r2 Issued April 1 | 40,000 | 9 of 12 | @r2n 30,000
- @r3 Bought back October 1 | (20,000) | 3 of 12 | @r3n (5,000)
- (double) @avg Weighted average shares | | | 125,000
```

Now the bottom. [s1] Kodiak began the year with 100,000 common shares. [s2] On April 1, it issued 40,000 more, which makes 140,000. [s3] And on October 1, it bought back 20,000 as treasury stock. That leaves 120,000, but only for the last three months. So what do you divide by? [line] The average over the whole year. Shares count for the part of the year that they were outstanding, and no more. [weigh] Take each change, and count from its date to the end of the year. [r1] The first 100,000 were there for all twelve months, [r1n] so they count in full. [r2] The April shares were there from April through December. That's nine months, [r2n] so 30,000. [r3] The treasury shares were gone for the last three months. [r3n] Take off 5,000. [avg] The weighted average is 125,000 shares.

## Put the halves together (eps)

```screen
# Put the two halves together
eq @e1 $750,000 | @e2 ÷ 125,000 shares | @e3 **= $6.00**
cap @f1 On the face of the income statement
list
- @f2 EPS for net income
- @f3 EPS for income from continuing operations
--- @two
# The preferred dividend makes a loss bigger
table | Amount | Preferred dividend | Per share
- (hl@worse) @c1 Continuing operations | ($200,000) | @c2 ($50,000) | @c3 ($2.00)
- @d1 Discontinued operations | 1,000,000 | @d2 None | @d3 8.00
- (total) @n1 Net income | $800,000 | ($50,000) | @n3 $6.00
```

Both halves are ready. [e1] $750,000, [e2] divided by 125,000 shares, [e3] is $6. [f1] A public company shows EPS on the face of its income statement, [f2] for net income, [f3] and for income from continuing operations. Those two are the same number unless there are discontinued operations. [two] So suppose there are, and the $800,000 came in two pieces. [c1] A $200,000 loss from continuing operations, [d1] and a gain of $1,000,000 from discontinued operations. Where does the preferred dividend go? [c2] It comes off continuing operations, and look at what that does to a loss. [worse] The loss gets bigger. The common shareholders bear the loss, and the dividend on top of it. That's $250,000, [c3] or a loss of $2 a share. [d2] The discontinued line takes no dividend. [d3] Just divide, and you get $8. [n1] Net income does take the dividend, [n3] so it's still $6. And the lines add up. Minus $2, plus $8, is $6.

## A split rewrites the count (split)

```screen
# A split only cuts smaller slices
stack max=6 Before the split: one share
- @one gray 6 $6.00
stack @twos max=6 After a 2-for-1 split: two shares
- @twos gray 3 $3.00
- @twos+0.4 gray 3 $3.00
eq @ask Do the new shares count for one month? | @rule! **No, from the start**
--- @redo
# Restate the whole year, not just December
chart h=570 x=0..12 y=0..300000:100000 xt="0 January 1, 3 April 1, 9 October 1, 11 Split"
- @was line dark 0,100000 3,100000 3,140000 9,140000 9,120000 11,120000 11,240000 12,240000 at=4.1,75000 ;; As it happened
- @now line green 0,200000 3,200000 3,280000 9,280000 9,240000 12,240000 at=4.1,215000 ;; Restated for the split
eq @w2 $750,000 | @w1 ÷ 250,000 shares | @w3 **= $3.00**
```

So far, I've left something out. On December 1 of Year 2, Kodiak also split its stock 2-for-1. Every count up to now was [one] in old shares. In the split, everyone who had one share [twos] got two. But nobody paid for the new ones. Kodiak has the same business and the same income, just cut into smaller slices. So [ask] do the new shares count for one month, because they came in December? No. [rule] Treat them as if they had been there from the start. [redo] Here's the share count [was] the way it happened, with the jump in December. [now] And here it is restated. Every share from before the split is doubled, all the way back to January 1. So the weighted average doubles too, from 125,000 to [w1] 250,000. [w2] $750,000 divided by 250,000 shares [w3] is $3.

## Why last year changes too (prior)

```screen
# Restate Year 1 too, so the years compare
[left 50]
cap @mix Year 2 restated, Year 1 not
columns h=400 max=5.5
- @mix Year 1 | $5.50
- @mix2 Year 2 | $3.00
[right]
cap @both Both years restated
columns h=400 max=5.5
- @both1 green Year 1 | $2.75
- @both2 Year 2 | $3.00
--- @more
# The same rule, three more ways
table What happens | What to do
- @m1 A 10% stock dividend | @m1b Multiply earlier shares by 1.10
- @m2 A split after year-end ;; But before the statements are issued | @m2b Restate anyway
- @m3 Shares issued after the split ;; Or bought back | @m3b Leave them alone
```

But the report shows Year 1 beside Year 2, and that's a problem. [mix] Put the old $5.50 [mix2] next to $3, and it looks like Kodiak had a terrible year. It didn't. It earned more. The two numbers just count different-sized shares. [both] So go back and restate Year 1 too. After the preferred dividend, it had $550,000. Its 100,000 shares become 200,000, and that makes [both1] $2.75. [both2] Now you can see the truth. EPS went up. That's why the rule reaches back to the beginning of the earliest year in the report. [more] The exam has a few ways to ask about this. [m1] A stock dividend works like a split. [m1b] For 10%, multiply the earlier shares by 1.1. [m2] If the split comes after year-end, but before the statements are issued, [m2b] restate anyway. [m3] And if shares are issued or bought back after the split, [m3b] leave them alone. They're already counted in new shares.

## The whole thing on one screen (recap)

```screen
# Fix the top, fix the bottom, then divide
recap
- @r1 The top | @r1 Net income - preferred dividends
- @r2 Cumulative | @r2 This year's, declared or not
- @r3 Noncumulative | @r3 Only if declared
- @r4 The bottom | @r4 Shares, weighted by months
- @r5 Split or stock dividend | @r5 Restate every year shown
```

Here it is on one screen. [r1] The top is net income, minus preferred dividends. [r2] For cumulative stock, that's this year's dividend, declared or not. [r3] For noncumulative stock, it's only what was declared. [r4] The bottom is common shares, weighted by the months they were outstanding. [r5] And a split or a stock dividend isn't weighted at all. Restate every year in the report.

## Your turn (question)

Now you try one from the book, and all of the work is on the bottom. Grizzly Inc. issues some shares, distributes a stock dividend, and buys some shares back, in that order. For each one, ask how far back it reaches. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The weighted average is 120,750 shares
[left 60]
table fit | Shares | Months | Weighted
- @p1 January 1 | 99,000 | @p1m 12 | 99,000
- @p2 April 1 | 33,000 | @p2m 9 | @p2n 24,750
- @p3 October 1 | (12,000) | @p3m 3 | @p3n (3,000)
- (double) @ok Average | | | 120,750
text @re The first two rows include the 10% dividend
[right]
answers
- @x1 115,500 ;; Dividend only from July
- @x2 120,000 ;; The count at year-end
- @ok 120,750
- @x3 123,750 ;; Skips the buyback
```

Start with the stock dividend, because it reaches back. [re] Multiply every share from before it by 1.1. [p1] So the first 90,000 shares become 99,000, [p1m] and they were there for all twelve months. [p2] The 30,000 from April become 33,000, [p2m] for nine months. [p2n] That's 24,750. [p3] The buyback came after the dividend, so leave it at 12,000. [p3m] Those shares were gone for three months, [p3n] so take off 3,000. [ok] The weighted average is 120,750. Now the wrong answers. [x1] 115,500 counts the dividend shares only from July. But nobody paid for them, so they count from the start. [x2] 120,000 is what's left on the last day, with no weighting at all. [x3] And 123,750 is right until October, and then it misses the buyback.

## Where to go next (outro)

That's basic earnings per share. [links] The full chapter is free on cpabear.com, along with its practice questions. [next] In the next video, we'll ask what happens to EPS if stock options and convertible bonds turn into common shares. That's diluted earnings per share. [date] See you there.
