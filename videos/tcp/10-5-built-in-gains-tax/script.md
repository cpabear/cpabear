---
number: 10.5
title: The built-in // gains tax
subtitle: Old gain, and a five-year wait
bear: chart
links: Tax Planning for S Corporations: the chapter, its practice questions, and a simulation
---

## A bill she didn't expect (hook)

```screen
[left 44]
image empty-lot 1:1 w=430
[right]
# Why does Koala owe tax?
doc Koala Inc. ;; Owned by Opal
- @s0 S corporation from | Jan. 1, 2027
- @a Land, sold in 2029 | $400,000
- @b What it cost | $100,000
- (hl@c) @c Koala's own tax | $50,400
```

Opal owns all of Koala Inc. now, and she's tired of paying tax twice. So Koala elects to be an S corporation, [s0] starting January 1, 2027. After that, the income goes on her return, and Koala usually doesn't pay. Then, in 2029, it sells some land [a] for $400,000. [b] It cost $100,000, a long time ago. And Koala gets a tax bill of its own, [c] for $50,400. How can that be? [title] It's called the built-in gains tax. In this video, we'll see where that number comes from, when it goes away, and how to make it smaller.

## Where the gain came from (line)

```screen
# The land grew on both sides of the line
chart h=540 x=2018..2033 y=0..500000:100000 $ xt="2018 Bought in 2018, 2027 January 2027, 2032 January 2032" right=70
- @old area green 2029,100000 2029,340000 2029.5,340000 2029.5,100000 at=2029.75,225000 ;; $240,000 // before
- @new area dark 2029,346000 2029,400000 2029.5,400000 2029.5,346000 at=2029.75,355000 ;; $60,000 // after
- @five! area gray 2027,0 2027,500000 2032,500000 2032,0
- @price line dark 2018,100000 2027,340000 2029,400000
- @buy dot dark 2018,100000 at=2018.3,55000 ;; $100,000
- @cut dot dark 2027,340000 at=2024.4,360000 ;; $340,000
- @sold dot dark 2029,400000 at=2026.75,428000 ;; $400,000
text @five! Selling inside ==@five+1.2 the five years== taxes the old gain at 21%
```

Let's draw the price. [price] Koala bought the land in 2018, [buy] for $100,000, and it kept going up. [cut] On January 1, 2027, the first day as an S corporation, it was worth $340,000. [sold] And in 2029, it sold for $400,000. So there's $300,000 of gain. But look at when it happened. [old] $240,000 of it was there before the election, while Koala was still a C corporation. [new] Only $60,000 came after. If there were no rule about this, a company could make the election on Monday, sell everything on Tuesday, and skip the corporate tax. So the law keeps track of the old gain [five] for five years. If Koala sells inside those five years, it pays the corporate tax on the part that was already built in.

## What the sale costs (cost)

```screen
# Koala pays first, and then Opal
eq @a $240,000 | @b × 21% | @c **= $50,400 for Koala to pay**
eq @d $300,000 | @e - $50,400 | @f **= $249,600 for Opal to report**
table @w Tax on the sale, at a price of $400,000 | In 2029 | In 2032
- @g Koala's tax | $50,400 | @g2 $0
- @h Opal's tax, at 20% | 49,920 | @h2 60,000
- (total) @i Both taxes | $100,320 | @i2 $60,000
text @z Waiting until January 1, 2032, saves ==@sv+0.4 $40,320==
```

So here's the bill. You take the smaller of two numbers: the gain on the sale, or the gain that was there on day one. [a] That's $240,000, [b] and the rate is the corporate one, 21%. [c] There's the $50,400. Then the gain still goes to Opal, but Koala's tax comes with it, as a loss. [d] So she has $300,000 of gain, [e] less $50,400, [f] and she's taxed on $249,600. [w] Say that her rate is 20%. [g] [h] Her tax is $49,920, [i] and with Koala's, that's just over $100,000. [z] What if she waits? The five years end on December 31, 2031. If she sells the next day, for the same price, [g2] Koala owes nothing. [h2] [i2] It's $60,000, and that's all. So waiting saves [sv] $40,320. Of course, the price could fall while she waits.

## The most it can be (limit)

```screen
# One ceiling for everything it owned
table January 1, 2027 | Worth | Basis | Gain
- @a The land | $340,000 | $100,000 | $240,000
- @b The workshop | 230,000 | 200,000 | 30,000
- @c The parking lot | 60,000 | 80,000 | (20,000)
- (total) @d All of it | $630,000 | $380,000 | $250,000
--- @s
# The land uses up most of the ceiling
[left 66]
stack max=250000 The most that can be taxed in five years
- @s1 green 240000 $240,000 ;; The land
- @s2 dark 10000 ;;
small @s2b $250,000 - $240,000 = $10,000 left for anything else
text @y Each year, it also ==@y2 stops at the company's taxable income==
small @y3 The part that doesn't fit waits for the next year
[right]
image three-folders 1:1 w=370
```

The land isn't the only thing that Koala had that day. So you make a list. [a] The land has $240,000 of gain. [b] The workshop has $30,000. [c] And the parking lot has gone down. It's worth $20,000 less than its basis. Everything else is worth just what it cost. [d] Add them up, and it's $250,000. That's called the net unrealized built-in gain, and it's a ceiling. [s] For all five years together, Koala can't be taxed on more than that. [s1] The land uses up $240,000, [s2] [s2b] so there's only $10,000 left for whatever it sells next. [y] And there's a second ceiling, one year at a time. The tax can't be on more than [y2] Koala's taxable income for that year, figured as if it were a C corporation. [y3] The part that doesn't fit carries over to the next year.

## Make it smaller (try)

```screen
[left 60]
# What's the tax with a loss or two?
table In 2029 | Amount
- @a Built-in gain on the land | $240,000
- @b Parking lot, loss on the sale | $30,000
- @c Parking lot, loss on day one | $20,000
- @d Old business loss, from 2024 | $60,000
[right]
countdown
image scorp-basis-waterfall 1:1 w=280
```

Now let's shrink that bill, and you do the math. [a] It's 2029, and Koala sells the land. In the same year, it sells the parking lot, too, [b] and it loses $30,000. [c] Remember, $20,000 of that was already there on day one. [d] And Koala still has $60,000 of an old business loss, from when it was a C corporation. That loss can't go on Opal's return, but it can be used here. Its income for the year is high enough that it doesn't get in the way. What's the tax now? [stop] Stop the video here, and work it out. [pause 8]

## Two old losses at work (solved)

```screen
# Old losses go against old gain
[left 68]
table In 2029 | Amount
- @a Built-in gain on the land | $240,000
- @b Built-in loss on the parking lot | (20,000)
- @c Old business loss | (60,000)
- (total) @d What gets taxed | $160,000
- @e Tax at 21% | $33,600
- @h Less than before | $16,800
[right]
image basis-two-way-tanks 1:1 w=360
```

Start with [a] the $240,000. A built-in loss counts against it, if it's in the same year. [b] But only the part from before the election, so that's $20,000, and not $30,000. [c] Then take off the old business loss, all $60,000. [d] That leaves $160,000. [e] At 21%, it's $33,600. [h] So the bill went down by $16,800, and Opal didn't have to wait. The parking lot had to be sold in the same year, though. If Koala had sold it a year earlier, with no built-in gain that year, that loss wouldn't have helped with the land.

## What counts, and what doesn't (counts)

```screen
# What does the 21% tax reach?
buckets h=180
- @y ![ski-factory] Taxed at 21%
  - @y1 Old bills that customers pay later
  - @y2 A 2029 sale, paid for in 2033
  - @y3 Land given to Opal in 2029
- @n ![shareholders] Not taxed at 21%
  - @n1 Growth since January 1, 2027
  - @n2 Things bought after that
  - @n3 A sale in 2032 or later
text @ap Get ==@ap+0.6 an appraisal== on the first day
```

And it isn't only about land. [y] [y1] Say that Koala used the cash method, and customers still owed it money on January 1, 2027. It hasn't been taxed on that yet. So when they pay, that's built-in gain, too. [y2] Getting paid over time doesn't help, either. If the sale is inside the five years, the old gain in each payment gets taxed, even in 2033. [y3] And if Koala gives the land to Opal, that counts as if it sold it. [n] On the other side, [n1] there's the growth since that day, [n2] anything that it bought later, [n3] and a sale after the five years are up. But how do you prove what was there on day one? [ap] You get an appraisal. Without one, you have a problem, because the law treats the whole gain as old unless Koala can show that it isn't.

## The five questions (recap)

```screen
# Before a former C corporation sells
[left 66]
recap
- @r1 When did it elect? | @r1b The first S day starts five years
- @r2 What was built in? | @r2b That day's value, less its basis
- @r3 Is there a ceiling? | @r3b All of the assets, netted
- @r4 Any old losses? | @r4b They come off first
- @r5 Can it wait? | @r5b Then only the owner pays
[right]
image safe 1:1 w=360
```

So here's what to ask. [r1] When did it elect? [r1b] The five years start on the first day as an S corporation. [r2] How much gain was built in? [r2b] That's the value on that day, less the basis. [r3] Is there a ceiling? [r3b] Net all of the assets from that day. [r4] Are there any old losses? [r4b] Use them before the 21%. [r5] And can it wait? [r5b] After five years, only the owner pays.

## One from the book (question)

Here's one from the book, and there isn't any math in it. It's four plans for a company with land like Koala's. For each one, ask what the company has to pay on the way. [stop] Stop the video here, and pick one. [pause 8]

## The answer (answer)

```screen
# Only one plan has no corporate tax
timeline 0..6 pad=110 w=300
- 0 S election
- @t3 2.5 Third year
- @t6 5.6 After the fifth
- @five span gray 0..5 Old gain taxed at 21%
answers
- @x1 Convert the corporation into an LLC taxed as a partnership ;; It counts as a liquidation
- @x2 Liquidate the corporation and form a new S corporation ;; The company pays, and then the owners pay
- @x3 Elect S status and sell the land in its third S year
- @ok Elect S status and sell the land after its fifth S year
```

The last one works. [ok] Grizzly elects S status, and that costs nothing today. Then it waits out [five] the five years, [t6] and when it sells, the gain goes only to the owners. [x1] The first one sounds like paperwork. But when a corporation turns into a partnership, the tax law treats it as a liquidation, so Grizzly is taxed on all of that gain right away. [x2] The second one is a real liquidation. Grizzly pays tax, and then the owners pay, too. A brand new S corporation doesn't undo that. [x3] And the third one is on the right path, but it's too soon. [t3] The third year is inside the five, so the old gain gets the 21% tax.

## Where to go next (outro)

So when a C corporation elects, write down that date, and what everything was worth. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with a company's whole appraisal. [next] In the next video, Opal takes cash out of Koala, and there are old C corporation earnings in there, too. She gets to choose what comes out first, and the tax isn't the same. [date] See you there.
