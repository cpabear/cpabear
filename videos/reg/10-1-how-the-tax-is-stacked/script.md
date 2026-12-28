---
number: 10.1
title: How the tax // is stacked
subtitle: Brackets first, and long-term gain on top
bear: coins
years: as recorded
---

## Turning down a raise (hook)

```screen
[left 44]
image raise-letter 4:3 ;; A bear at an office desk, reading a letter about a raise, while a worried friend beside the desk shakes their head
[right]
# Should Ivy say no to a raise?
table
- @a The raise | $2,000
- @b Taxable income without it | $50,000
- @c The 22% bracket starts at | $50,400
text @ask Will she take home ==@ask+5 less==?
```

Ivy's boss offers her a raise [a] of $2,000. [b] Without it, her taxable income is $50,000. [c] And in 2026, the 22% bracket starts at $50,400. So a friend tells her to turn it down. [ask] The raise will push her into a higher bracket, the friend says, and she'll take home less. Is that right? [title] It isn't, and in this video, you'll see why. Then we'll add some stock, and you'll see why a long-term gain always goes on top.

## The number to start from (base)

```screen
# The rates apply to taxable income
bridge h=440 $
- @agi (start) Adjusted gross income | 68100
- @ded Standard deduction | -16100
- @ti (total) Taxable income | 52000
text @not The question may give you ==@both both numbers==
```

First, make sure that you start from the right number. Say that Ivy takes the raise. [agi] Her adjusted gross income is $68,100. [ded] In 2026, the standard deduction for somebody who's single is $16,100. [ti] Take that away, and her taxable income is $52,000. That's the number that goes through the brackets. [not] A question may give you [both] both, so be careful which one you use.

## One layer at a time (layers)

```screen
# Each rate taxes only its own layer
stack @inc max=52000 Ivy's taxable income: $52,000
- @l1 gray 12400 $12,400 ;; 10%
- @l2 gray 38000 $38,000 ;; 12%
- @l3 green 1600 $1,600 ;; 22%
table The layer | Rate | Tax
- @t1 First $12,400 | 10% | $1,240
- @t2 Next $38,000 | 12% | 4,560
- @t3 Last $1,600 | 22% | 352
- (total) @t4 $52,000 | | $6,152
```

[inc] Now think of that $52,000 as layers, with the lowest rate first. [l1] The first $12,400 is taxed at 10%. Everybody gets that layer, no matter how much they make. [l2] The next $38,000 takes her up to $50,400, and it's taxed at 12%. [l3] That leaves only $1,600 in the 22% bracket. It's that thin green slice at the end. So work out the tax on each layer. [t1] $1,240. [t2] $4,560. [t3] And $352. [t4] The total is $6,152. The brackets go on, all the way up to 37%, and they all work this way. The amounts change every year, so the exam will give them to you.

## What the raise costs (raise)

```screen
# Ivy keeps most of the raise
[left 52]
table Ivy's tax |
- @w1 With the raise | $6,152
- @w2 Without it | 5,752
- (total) @w3 Tax on the raise | $400
[right]
stack @tax max=2000 The raise: $2,000
- @keep green 1600 $1,600 ;; She keeps it
- @tax gray 400 $400 ;; Tax
--- @rates
# Two rates, and two different questions
buckets
- @m Marginal rate ;; The tax on her next dollar
  - @m1 22%
- @av Average rate ;; The tax on all of it
  - @a1 $6,152 ÷ $52,000 = 11.8%
text @never Never multiply all of her income by the **marginal rate**
```

So what about the friend's advice? [w1] With the raise, Ivy's tax is $6,152. [w2] Without it, it's $5,752. [w3] So the raise costs her $400 of tax, [tax] [keep] and she keeps the other $1,600. A higher bracket taxes only what's inside it. It never reaches back down to the income below. [rates] That gives you two rates, so read the question to see which one it wants. [m] The marginal rate is the tax on her next dollar. [m1] For Ivy, that's 22%. [av] The average rate is her whole tax, over her whole income. [a1] That's just 11.8%. It's lower, because most of her income is in the lower layers. [never] And here's the mistake to avoid. If you take 22% of all $52,000, you've made the same mistake as the friend.

## Long-term gain goes on top (top)

```screen
# A long-term gain sits on top of the pile
svg h=620
<path d="M440 596.5H900" stroke="var(--text)" stroke-width="3" />
<g data-at="ord" data-fx="fade"><column x="520" y="224" width="300" height="371" class="gray" /></g>
<g data-at="ord"><text x="480" y="400" text-anchor="end" font-weight="500">$39,450</text><text class="ax" x="480" y="448" text-anchor="end">Ordinary income</text></g>
<g data-at="gain" data-fx="fade"><column x="520" y="30" width="300" height="188" class="green" /></g>
<g data-at="gain"><text x="480" y="116" text-anchor="end" font-weight="500">$20,000</text><text class="ax" x="480" y="164" text-anchor="end">Long-term gain</text></g>
<text data-at="ordr" x="860" y="424">Taxed at 10%, then 12%</text>
<g data-at="line" data-fx="fade"><path d="M500 124H1240" fill="none" style="stroke:var(--text);stroke-width:4;stroke-dasharray:14 10" /><text x="1262" y="139" font-weight="500">$49,450</text></g>
<text data-at="zero" x="860" y="190">Taxed at 0%</text>
<text data-at="fif" x="860" y="88">Taxed at 15%</text>
<text data-at="not2" class="ax" x="1262" y="187">Not $50,400</text>
```

Now meet Ivy's brother, Max. He's single, too. [ord] He has $39,450 of taxable income from his job. That's ordinary income. [gain] And he sold some stock that he'd held for years, for a long-term gain of $20,000. Long-term gain has lower rates of its own. But where does it go? Always on top. [ordr] The ordinary income goes in first, and it fills the brackets from the bottom. Then the gain sits on top of it. [line] Now draw a line. In 2026, for somebody who's single, it's at $49,450 of taxable income. [zero] The part of the gain below the line is taxed at 0%. That's right, zero. [fif] The part above it is taxed at 15%. And watch out. [not2] This line isn't where the 12% bracket ends. That's at $50,400. They're two different schedules, and it's easy to mix them up.

## Work out Max's tax (try)

```screen
# What is Max's tax?
[left 58]
table
- @a Ordinary income | $39,450
- @b Long-term gain | $20,000
- @c 10% bracket, up to | $12,400
- @d 12% bracket, up to | $50,400
- @e 0% rate on gain, up to | $49,450
[right]
countdown
```

So what does Max owe? [a] He has $39,450 of ordinary income, [b] and $20,000 of long-term gain. [c] Here are the two brackets that you need, [d] and here's the line [e] for the gain. [stop] Stop the video here, and work it out. [pause 8]

## Max's tax, worked (worked)

```screen
# Half of the gain is taxed at zero
stack @o max=59450 Max's taxable income: $59,450
- @o gray 39450 $39,450 ;; Ordinary
- @z green 10000 $10,000 ;; 0%
- @f green 10000 $10,000 ;; 15%
table The layer | Tax
- @t1 $12,400 at 10% | $1,240
- @t2 $27,050 at 12% | 3,246
- @t3 $10,000 at 15% | 1,500
- (total) @t4 Max's tax | $5,986
--- @wrong
# Three ways to miss it
table If you got | You probably
- @x1 $4,486 | Taxed all of the gain at 0%
- @x2 $7,486 | Taxed all of the gain at 15%
- (hl@short) @x3 $7,791 | Put the gain through the brackets
text @short The last one is right for a **short-term** gain
text @save $7,791 - $5,986 = $1,805 saved by waiting
```

Start with the pile. [o] The ordinary income takes Max up to $39,450. [z] The line is at $49,450, so there's room for $10,000 of the gain at 0%. [f] The other $10,000 is above the line, at 15%. Now add up the tax. [t1] $1,240 on the first layer. [t2] The rest of his ordinary income is $27,050, and at 12%, that's $3,246. [t3] $1,500 on the top half of the gain. [t4] The total is $5,986. [wrong] If you got something else, look for it here. [x1] $4,486 taxes the whole gain at zero. That's what happens if you put the gain at the bottom of the pile. [x2] $7,486 forgets that there's any room below the line. [x3] And $7,791 runs the gain through the ordinary brackets, as if it came from his job. [short] That one would be right if Max had held the stock for one year or less. A short-term gain gets no special rate. So [save] waiting saved him $1,805.

## Gains with rates of their own (kinds)

```screen
# Read what kind of gain it is
table The income | The rate
- @k1 Long-term gain, qualified dividends | 0%, 15%, or 20%
- @k2 Gain from depreciation on real estate | At most 25%
- @k3 Collectibles, such as art and coins | At most 28%
- @k4 Short-term gain | Ordinary rates
text @net Take a short-term loss off the long-term gain first
```

So always read what kind of gain it is. [k1] Qualified dividends work just like long-term gain. They go on top, at 0%, 15%, or, for very high incomes, 20%. [k2] When you sell real estate, the gain that comes from past depreciation is taxed at no more than 25%. [k3] Collectibles, such as art and coins, have a top rate of 28%. [k4] And a short-term gain is taxed at ordinary rates. [net] If there's a short-term loss, take it off the long-term gain first. What's left is the net capital gain, and that's what goes on top.

## The order to work in (recap)

```screen
# From taxable income to the tax
recap
- @r1 Start with taxable income | @r1b Not adjusted gross income
- @r2 Put in ordinary income first | @r2b It fills the brackets from the bottom
- @r3 Tax each layer at its own rate | @r3b Not all of it at the top rate
- @r4 Put long-term gain on top | @r4b With qualified dividends
- @r5 Find the line for the gain | @r5b 0% below it, 15% above it
```

Here's the order to work in. [r1] Start with taxable income, [r1b] not adjusted gross income. [r2] Put in the ordinary income first, [r2b] and let it fill the brackets from the bottom. [r3] Tax each layer at its own rate, [r3b] and never all of it at the top rate. [r4] Then put the long-term gain on top, [r4b] along with any qualified dividends. [r5] Find the line, [r5b] and split the gain there.

## Your turn (question)

Now you try one from the book. Nate is single, and all of his income is ordinary. The question gives you the brackets, and they're the same ones that you've been using. Just be careful where you start. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Nate's $80,000 fills two brackets and part of a third
[left 54]
table The layer | Tax
- @a $12,400 at 10% | $1,240
- @b $38,000 at 12% | 4,560
- @c $29,600 at 22% | 6,512
- (total) @d $80,000 | $12,312
text @avg Average rate: 15.4%
[right]
answers
- @ok $12,312
- @x1 $12,560 ;; Starts at 12%, not 10%
- @x2 $15,854 ;; Uses $96,100
- @x3 $17,600 ;; 22% of all $80,000
```

Start with taxable income, which is $80,000. The standard deduction is already out of it. [a] The first $12,400 is taxed at 10%, so that's $1,240. [b] The next $38,000 fills the 12% bracket. That's $4,560. [c] And the last $29,600 is in the 22% bracket, for $6,512. [d] Add them up, [ok] and you get $12,312. Now the wrong answers. [x1] $12,560 skips the first layer, and taxes it at 12%. [x2] $15,854 starts from the $96,100, before the standard deduction. [x3] And $17,600 is the friend's mistake again. It takes 22% of everything. Nate's marginal rate is 22%, [avg] but his average rate is only 15.4%.

## Where to go next (outro)

So the tax is a pile, and the only thing that changes is what's on top. And Ivy should take the raise. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] That's the tax before credits. In the next video, we'll take credits off it, for children, for college, and for child care, and see which ones can give you money back. [date] See you there.
