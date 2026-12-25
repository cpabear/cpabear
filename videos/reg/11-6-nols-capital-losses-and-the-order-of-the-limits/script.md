---
number: 11.6
title: NOLs, capital losses, // and the order of the limits
subtitle: One return, four steps, and the old loss used twice
bear: hourglass
links: C Corporation: the chapter, its practice questions, and a simulation
strip: Income | Gift | Dividends | Old loss
---

## Two losses, and one of them helps (hook)

```screen
[left 44]
image two-papers 4:3 ;; A bear at a desk, holding a fresh sheet of paper in one hand and an old, dusty one in the other, looking from one to the other
[right]
# Which loss lowers this year's tax?
table Kodiak's losses |
- @a On stock, this year | $25,000
- @b From its business, in 2024 | $140,000
text @c! Only ==@c+0.5 the old one==
```

Kodiak Inc. has two losses. [a] This year, in 2026, it came out $25,000 behind on its stocks. [b] And it still has $140,000 left from a bad year in 2024. Only one of them is going to lower its taxable income this year. Would you guess the new one? [c] It's the old one. The new one doesn't count for anything yet. [title] In this video, you'll see where each kind of loss can go. Then we'll put them on one return, with a gift and some dividends, and take every limit in the right order.

## The loss on stock (stock)

```screen
# A capital loss needs a capital gain
stack @l max=35000 Kodiak lost $35,000 on stock
- @u gray 10000 $10,000 ;; Used against its gains
- @n green 25000 $25,000 ;; Not deducted in 2026
timeline 2023..2031 pad=110
- @t1 2023 2023 ;; First
- @t0 2026 2026 ;; The loss
- @t2 2031 2031 ;; The last year
- @bk span gray 2023..2026 Back 3 years
- @fw span gray 2026..2031 Then forward 5 years
```

Start with the stock. [l] Kodiak had $35,000 of losses on stock this year, [u] and $10,000 of gains. A corporation can use a capital loss only against capital gains. So $10,000 of it is used up, [n] and the other $25,000 can't touch the income from the business. An individual would get to deduct $3,000. A corporation gets nothing. [t0] So where does it go? [bk] First, it goes back three years, [t1] to the oldest one, against any capital gains there. Kodiak can't choose to skip that. [fw] Then it goes forward for five years, [t2] until it runs out. And wherever it goes, it's always a short-term loss.

## The loss from the business (nol)

```screen
# An old loss can erase only 80% of the income
stack @y max=300000 Income in 2025: $200,000
- @y1 green 160000 $160,000 ;; Erased
- @y2 gray 40000 $40,000 ;; Still taxed
stack @x max=300000 The loss from 2024: $300,000
- @x1 green 160000 $160,000 ;; Used in 2025
- @x2 gray 140000 $140,000 ;; Left for 2026
--- @old
# The year of the loss sets the rule
table A loss from | Before 2018 | After 2017
- @o1 Goes back | 2 years | No
- @o2 Goes forward | 20 years | With no end
- @o3 Can erase | 100% of income | 80% of income
text @first Use the ==@first+1 older one== first
```

Now the loss from the business. That's a net operating loss, or {NOL|N O L} for short. [x] Kodiak lost $300,000 in 2024. A loss from after 2017 generally doesn't go back. It only goes forward, but it never runs out. [y] In 2025, Kodiak made $200,000. Could it erase all of that? No. [y1] An old loss can take out only 80% of taxable income. That's $160,000, [y2] so Kodiak still paid tax on $40,000. [x1] It used up $160,000 of the loss, [x2] and it has $140,000 left. That's the old loss we started with. [old] If a question gives you a loss from before 2018, the rules are different. [o1] It could go back two years, [o2] and it lasts for only 20. [o3] But it can erase all of the income. [first] When there's one of each, use the older one first. Then take 80% of what's left, not 80% of the whole.

## The order (order)

```screen
# Four steps, in this order
list numbers
- @s1 Income ;; Without the loss on stock
- @s2 Gift ;; 1% and 10% of the income after the old loss
- @s3 Dividends ;; The limit comes after the gift
- @s4 Old loss ;; 80% of what is left
```

So here's 2026. There are four steps, and the order matters, because each limit is a percentage of what the step before it left. [s1] First, the income, without the loss on stock. [s2] Then the charitable gift, [s3] then the deduction for dividends, [s4] and the old loss goes last. That's the order in which they come off. But look at the second step. The old loss is in there, too, and that's what most people miss. Let's do it.

## Step 1: the income (income)

```screen
strip 1
strip done 1 @t $340,000
# Step 1: start without the loss on stock
table Kodiak, 2026 | Amount
- @g Gross profit | $800,000
- @e Operating expenses | (500,000)
- @d Dividends, from a 30% stake | 40,000
- @c Net capital loss | 0
- (total) @t Before any of the limits | $340,000
```

[g] Kodiak has $800,000 of gross profit, [e] and $500,000 of expenses. [d] It got $40,000 of dividends from a domestic corporation, and it owns 30% of that one. [c] The loss on stock counts for zero, so it's not going to help. [t] That's $340,000.

## Step 2: the gift (gift)

```screen
strip 2
strip done 2 @t -$18,000
# Step 2: the old loss shrinks the limits
eq @a $340,000 | @b - $140,000 | @c **= $200,000**
table Kodiak gave $30,000 | Amount
- @cap The cap, 10% of $200,000 | $20,000
- @fl The floor, 1% of $200,000 | (2,000)
- (total) @t Deducted | $18,000
```

Step two. Kodiak gave $30,000 of cash to charity. From the video on gifts, you know that a gift has to fit between 1% and 10% of income. But which income? [a] Not $340,000. An old loss that's carried forward [b] comes off first. [c] So the limits are measured on $200,000. You're not deducting the loss yet. You're only using it to find the limits. [cap] The cap is $20,000, [fl] and the floor is $2,000. [t] So Kodiak deducts $18,000. And don't take the deduction for dividends out of that income. It stays in. If a loss is carried back from a later year, leave that alone, too. Only the one that comes forward counts here.

## You finish it (try)

```screen
# What is Kodiak's taxable income?
[left 60]
table
- @a Income after the gift | $322,000
- @b Dividends, from a 30% stake | $40,000
- @c The old loss | $140,000
[right]
countdown
```

Now you finish it. [a] $340,000 less $18,000 is $322,000. [b] There are $40,000 of dividends, from a 30% stake. [c] And there's the old loss. Take the deduction for the dividends first, check its limit, and then do the same for the loss. [stop] Stop the video here, and work it out. [pause 8]

## Steps 3 and 4 (finish)

```screen
strip 3
strip done 3 @d -$26,000
strip 4 @l
strip done 4 @t -$140,000
# Steps 3 and 4: both limits have room
table Kodiak, 2026 | Amount | Its limit
- @s After the gift | $322,000 |
- @d 65% of the dividends | (26,000) | @dl $209,300
- @m What is left | 296,000 |
- @l The old loss | (140,000) | @ll $236,800
- (total) @t Taxable income | $156,000 |
--- @wrong
# Three ways to miss it
table If you got | You probably
- @x1 $147,400 | Measured the gift on $340,000
- @x2 $154,000 | Forgot the 1% floor
- @x3 $184,000 | Took 80% of the loss, not of the income
```

[s] Step three. [d] At 30%, the rate is 65%, so that's $26,000. [dl] Its limit is 65% of $322,000, and that's way up there. So take all of it. [m] That leaves $296,000. [l] Now, step four, the old loss. [ll] 80% of $296,000 is $236,800. The loss is only $140,000, so Kodiak can use every dollar. [t] Its taxable income is $156,000, and at 21%, the tax is $32,760. If the loss were over its limit, the gift and the loss would each depend on the other, and that's a job for software. [wrong] If you got something else, look here. [x1] $147,400 measures the gift on $340,000, before the old loss. [x2] $154,000 forgets the floor. [x3] And $184,000 takes 80% of the loss. The 80% is for the income. It tells you how much you're allowed to erase.

## On one screen (recap)

```screen
# Two losses and four steps
table | Capital loss | Old business loss
- @a Goes against | Capital gains | Any income, up to 80%
- @b Goes back | 3 years | No
- @c Goes forward | 5 years | With no end
text @d **Income**, then **gift**, then **dividends**, then **old loss**
text @e But the old loss also comes out of the ==@e+2 gift's== income
```

Here it is on one screen. [a] A capital loss goes only against capital gains. A business loss goes against any income, up to 80% of it. [b] The capital loss goes back three years, [c] and then forward five. The business loss only goes forward, and it never runs out. [d] On the return, work in order. Income, gift, dividends, and then the old loss. [e] And use the old loss once more, early, to find the limits on the gift.

## Your turn (question)

Now you try one from the book. Bear Co. has all three: a gift, some dividends, and an old loss from 2023. The question asks for taxable income, so take the steps in order, and be careful with the income that you use for the gift. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Bear's gift is measured on $300,000
[left 52]
table Bear, 2026 | Amount
- @a Before the limits | $500,000
- @g The gift, less the floor | (27,000)
- @d Half of the dividends | (50,000)
- @l The old loss | (200,000)
- (total) @t Taxable income | $223,000
[right]
answers
- @x1 $215,000 ;; Gift measured on $500,000
- @x2 $220,000 ;; No floor
- @ok $223,000
- @x3 $227,500 ;; Dividends out of the gift's income
```

[a] Bear's profit is $400,000, and with the dividends, it's $500,000. Now the gift. Take out the old loss, and the limits are measured on $300,000. So the cap is $30,000, and the floor is $3,000. Bear gave $40,000, which is over the cap, [g] so it deducts $27,000. [d] It owns 10% of the payer, so it deducts half of the dividends, $50,000. The limit is much higher. [l] Then the old loss. 80% of what's left is well over $200,000, so all of it comes off. [t] That's $223,000. [ok] Now the wrong answers. [x1] $215,000 measures the gift on all $500,000. [x2] $220,000 forgets the floor. [x3] And $227,500 takes the deduction for dividends out of the gift's income. That one stays in.

## Where to go next (outro)

So the old loss comes off last, but you need it early. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on both kinds of loss. [next] In the next video, we'll open a company's income statement and find three expenses that the return won't take the way the books do: pay, bad debts, and interest. [date] See you there.
