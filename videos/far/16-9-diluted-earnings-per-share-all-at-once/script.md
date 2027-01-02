---
number: 16.9
title: Diluted earnings per share, // all at once
subtitle: Options, bonds, and preferred stock in one company, in the right order
bear: calculator
voice: Brendon
spoken: shine
links: Public Company Reporting: the chapter, practice questions, and a simulation
---

## Three numbers for one year (hook)

```screen
# Earnings per share (EPS) __@ti1 comes in two kinds__
buckets h=200
- @a1 ![shareholders] Basic EPS
  - @a1b __@a1b+0.2 Common shares__ that people own
- @a2 ![waiting-line] Diluted EPS
  - @a2b Also __@a2b+0.2* shares that people // could still get__
--- @pt
# At Panda Tech Inc., __@ti2 three groups__ could get shares
cards h=240
- @p1 ![option-shares] __@p1b Employees__ ;; Hold stock options
- @p2 ![bond] __@p2b Bondholders__ ;; Can trade their bonds
- @p3 ![shares] __@p3b Preferred shareholders__ ;; Can trade their stock
--- @nm
# Which one __@ti3 is diluted EPS__?
columns h=400 $ lines=1
- @n1 gray Basic | ((@n1b=black $4.80))
- @n2 gray With all three groups | ((@n2b=black $3.57))
- @n3 green With two of them | ((@n3b $3.50))
```

Basic earnings per share, or EPS, is what a company earned [a1] for each of [a1b] the common shares that people own. [a2] Diluted EPS counts more. It adds [a2b] the shares that people could still get. So a company with both shows [ti1] two numbers. [pt] Panda Tech Inc. makes computers, and [ti2] three groups could get new shares. [p1] Its [p1b] employees hold stock options. [p2] Its [p2b] bondholders can trade their bonds for common stock. [p3] And so can [p3b] the preferred shareholders, with their preferred stock. [nm] For Year 1, [n1] basic EPS is [n1b] $4.80. [n2] Put all three groups in, and you get [n2b] $3.57. But that isn't [ti3] diluted EPS. [n3] The right number is [n3b] $3.50, with one group left out. Which one, and why? [title] In this video, we'll find out. We'll start with [basic] basic EPS. Then we'll see what [options] the options, [bonds] the bonds, and the preferred stock bring, [rank] add them one at a time, and see [report] what investors get. After that, we'll change the story: [midyear] a trade during the year, [promise] a promise, and [loss] a loss.

## Basic EPS comes first (basic)

```screen
# What is left __@ti1 for the common shareholders__?
stack max=1160 Net income: __@b1 $1,160,000__
- @b2 gray 200 __@b3b $200,000__ ;; Preferred
- @b4 green 960 __@b4b* $960,000__ ;; Common
eq @b3 25,000 preferred shares × $8 | @b3b = $200,000
--- @nd
# What if the dividend __@ti2 was never declared__?
buckets h=60
- @c1 Cumulative preferred stock
  - @c2 The dividend is __@c2b still owed__
  - @c3 Take off __@c3b* this year's__, declared or not
  - @c4 Never __@c4b=yellow last year's__ again
- @c5 Noncumulative preferred stock
  - @c6 A skipped dividend is __@c6b gone__
  - @c7 Take it off __@c7b* only if declared__
--- @sh
# Each share counts __@ti3 for the months it was there__
svg h=450
<g data-at="sh"><path class="gr" d="M0 56H960M0 44V68M80 50V62M160 50V62M240 50V62M320 50V62M400 50V62M480 44V68M560 50V62M640 50V62M720 50V62M800 50V62M880 50V62M960 44V68" /><text class="ax" x="0" y="26">January 1</text><text class="ax" x="480" y="26">July 1</text><text class="ax" x="1150" y="26" text-anchor="middle">Months</text><text class="ax" x="1500" y="26" text-anchor="end">Counts as</text></g>
<g data-at="s1"><text x="0" y="130">180,000 shares</text></g><g data-at="s1" data-fx="sweep"><bar x="0" y="150" width="960" height="52" class="gray" /></g>
<g data-at="s1"><text x="1150" y="192" text-anchor="middle">12 of 12</text></g><g data-at="s1b"><text x="1500" y="192" text-anchor="end" ring="s1b=black">180,000</text></g>
<g data-at="s2"><text x="480" y="272">40,000 new shares</text></g><g data-at="s2" data-fx="sweep"><bar x="480" y="292" width="480" height="52" class="green" /></g>
<g data-at="s2a"><text x="1150" y="334" text-anchor="middle">6 of 12</text></g><g data-at="s2b"><text x="1500" y="334" text-anchor="end" ring="s2b=black">20,000</text></g>
<g data-at="s3"><path class="gr" d="M1060 374H1510" /><text x="960" y="430" text-anchor="end" font-weight="500">On average, this year</text><text x="1500" y="430" text-anchor="end" font-weight="500" ring="s3b">200,000</text></g>
--- @be
# Basic EPS is __@ti4 where you start__
[left 38]
image laptops 1:1 w=520
[right]
eq @e1 $960,000 ÷ 200,000 shares
eq @e2 = ((@e2+0.3 $4.80))
text @e3 Let a group in only if // it brings this number __@e3b* down__
```

Start with the top. In Year 1, Panda Tech earned [b1] $1,160,000. How much of that is left [ti1] for the common shareholders? [b2] The preferred shareholders come first. [b3] They have 25,000 shares, and each one gets $8 a year. That's [b3b] $200,000. [b4] So [b4b] $960,000 is left. [nd] But what if the board [ti2] never declared that dividend? [c1] Panda Tech's stock is cumulative. So if it skips a dividend, [c2] that dividend is [c2b] still owed. [c3] Take off [c3b] this year's, declared or not. [c4] But never take off [c4b] last year's again. It already came off last year's income. [c5] With noncumulative stock, [c6] a dividend that's skipped is [c6b] gone. [c7] So take it off [c7b] only if the board declared it. [sh] Now the bottom. [s1] Panda Tech had 180,000 common shares all year, so [s1b] they all count. [s2] On July 1, it sold 40,000 new ones. [s2a] They were there [ti3] for six months of the twelve, so they count as [s2b] 20,000. [s3] On average, that's [s3b] 200,000 shares. [be] So [e1] divide $960,000 by 200,000, and basic EPS is [e2] $4.80. That's [ti4] where you start. [e3] From here, you let a group in only if it brings that number [e3b] down.

## Options and warrants (options)

```screen
# Ask each group __@ti0 two questions__
[left 38]
image waiting-line 1:1 w=500
[right]
list numbers
- @w01 What does it bring // __@w01b* to the top__?
- @w02 How many shares does it add // __@w02b* to the bottom__?
--- @em
# Employees can buy __@ti1 80,000 shares__
[left 38]
image option-shares 1:1 w=500
[right]
list plain
- @o1 They pay __@o1b $25__ for each one
- @o2 On average this year, // a share sold for __@o2b $50__
- @o3 So assume that __@o3b* they all buy__
--- @tm
# Pretend that the money __@ti2 buys shares back__
eq @t1 80,000 × $25 = __@t1b $2,000,000__
eq @t2 $2,000,000 ÷ $50 | @t2b = __@t2b+0.3 40,000 shares__
stack max=80000 80,000 shares go out
- @t3 gray 40000 40,000 ;; __@t3b Bought back__
- @t4 green 40000 40,000 ;; __@t4b* New shares__
text @t5 Treasury stock method: each new share brings __@t5b* $0.00__
--- @wa
# Would anybody use __@ti3 these 10,000 warrants__?
columns h=380 $ lines=1
- @w1 green A share with a warrant | ((@w1b=black $55))
- @w2 gray Price on December 31 | ((@w2b=black $60))
- @w3 gray Average price this year | ((@w3b $50))
text @w4 The average is below $55, so __@w4b=yellow* leave them out__
```

So three groups want to come in, and you ask each of them [ti0] the same two questions. [w01] What do you bring [w01b] to the top? [w02] And how many shares do you add [w02b] to the bottom? [em] First, the employees. Their options let them buy [ti1] 80,000 shares, [o1] for [o1b] $25 each. [o2] This year, a share sold for [o2b] $50, on average. That's a good deal, [o3] so assume that [o3b] they all buy. [tm] [t1] Then Panda Tech gets [t1b] $2,000,000. Now pretend that this money [ti2] buys shares back, [t2] at the average price of $50. [t2b] That's 40,000 shares. [t3] So 80,000 go out, 40,000 [t3b] come back, [t4] and [t4b] 40,000 are new. [t5] This is called the treasury stock method. And what do these shares bring to the top? Nothing. That's [t5b] $0.00 each. [wa] Some investors also hold 10,000 [ti3] warrants. They work like options, but with these, [w1] a share costs [w1b] $55. [w2] On December 31, the price was [w2b] $60, so they look useful. But the rule doesn't use that price. [w3] It uses the average, [w3b] $50. [w4] Nobody pays $55 for a $50 share, so [w4b] leave them out.

## Bonds and preferred stock (bonds)

```screen
# The bonds could become __@ti1 60,000 shares__
[left 38]
image bond 1:1 w=480
[right]
list plain
- @d1 Panda Tech Inc. owes __@d1b $2,000,000__
- @d2 As if traded on January 1: // __@d2b* no bonds, so no interest__
- @d3 This is __@d3b the if-converted method__
--- @in
# How much interest __@ti2 was there__?
table The bonds in Year 1 | Amount
- @i1 Cash interest, at 5% | ((@i1b=black $100,000))
- @i2 Part of the discount | ((@i2b=black 20,000))
- (total) @i3 Interest expense | ((@i3b $120,000))
--- @tx
# Without interest, __@ti4 there is more tax__
stack max=120 Interest expense: $120,000
- @i4 gray 30 $30,000 ;; __@i4b=yellow More tax__, at 25%
- @i5 green 90 __@i5b $90,000__ ;; Comes back to the top
eq @i6 $90,000 ÷ 60,000 shares | @i6a = ((@i6b $1.50)) each
--- @pf
# Preferred stock: __@ti3 two common shares for one__
[left 38]
image shares 1:1 w=480
[right]
list plain
- @f1 25,000 × 2 = __@f1b 50,000 new shares__
- @f2 The dividend comes back: __@f2b $200,000__
- @f3 There is __@f3b=yellow* no tax__ on it
- @f4 $200,000 ÷ 50,000 shares = __@f4b* $4.00__ each
```

Next, the bonds. [d1] Panda Tech owes [d1b] $2,000,000 on them, and the holders can trade them for [ti1] 60,000 common shares. [d2] Act as if they did that on January 1. Then [d2b] there are no bonds this year, and no interest. [d3] That's called [d3b] the if-converted method. [in] So how much interest [ti2] was there? [i1] In cash, it was [i1b] $100,000. [i2] But the bonds were sold at a discount, and [i2b] $20,000 of that became interest this year, too. [i3] So the expense is [i3b] $120,000. [tx] Does all of that come back to the top? No. Interest lowers a company's tax. So without the interest, [ti4] there's more tax. [i4] At 25%, that's [i4b] $30,000 more, [i5] and [i5b] $90,000 comes back. [i6] Over 60,000 shares, [i6a] it's [i6b] $1.50 each. [pf] Last, the preferred stock. [ti3] Each share could become two common shares, [f1] so that's [f1b] 50,000. [f2] Then there's no preferred dividend to pay, and all [f2b] $200,000 comes back. [f3] Do you take off tax here, too? [f3b] No. Interest lowers a company's tax, but a dividend doesn't. [f4] So each new share brings [f4b] $4.

## One group at a time (rank)

```screen
# The lowest amount __@ti1* goes first__
table | New shares | Each one brings
- @r1 1. Options | 40,000 | ((@r1b=black $0.00))
- @r2 2. Bonds | 60,000 | ((@r2b=black $1.50))
- @r3 3. Preferred stock | 50,000 | ((@r3b=black $4.00))
text @r4 All three are __@r4b=yellow below $4.80__
--- @ad
# Add one group, then __@ti2 look at EPS__
table | The top | Shares | EPS
- @g0 Basic | $960,000 | 200,000 | ((@g0b=black $4.80))
- @g1 With the options | 960,000 | __@g1a 240,000__ | ((@g1b=black $4.00))
- @g2 With the bonds, + $90,000 | __@g2a 1,050,000__ | __@g2c 300,000__ | ((@g2b $3.50))
text @g3 EPS went down both times, so __@g3b* both groups stay in__
--- @pr
# Does the preferred stock __@ti3 belong in__?
table | The top | Shares | EPS
- @h0 After the bonds | $1,050,000 | 300,000 | ((@h0b=black $3.50))
- @h1 The preferred stock | @h1 + 200,000 | @h2 + 50,000 |
- (total) @h3 With all three | __@h1b $1,250,000__ | __@h2b 350,000__ | ((@h3b=yellow $3.57))
text @h4 EPS __@h4b=yellow went up__
text @h5 This group is __@h5b* antidilutive__: leave it out
--- @pa
# Diluted EPS is __@ti4* the lowest that it gets__
columns h=380 $ lines=1
- @m1 gray Basic | $4.80
- @m2 gray + Options | $4.00
- @m3 green + Bonds | ((@m3b $3.50))
- @m4 gray + Preferred stock | __@m4b=yellow $3.57__
--- @wy
# Compare $4.00 __@ti5* with the last step__
table Is the preferred stock's $4.00 less than... | EPS | Answer
- @y1 Basic EPS? | $4.80 | @y1b __@y1b+0.2=yellow Yes__, so it looks fine
- @y2 EPS after the bonds? | $3.50 | @y2b __@y2b+0.2* No__, so it stays out
```

Now you can line them up. The group that brings [ti1] the least for each share goes first. [r1] The options bring [r1b] nothing, [r2] the bonds bring [r2b] $1.50, [r3] and the preferred stock brings [r3b] $4. [r4] All of them are [r4b] below $4.80, so it looks as if all three belong in. Let's see. [ad] Add one group, then [ti2] look at EPS. [g0] You start at [g0b] $4.80. [g1] With the options, the top stays the same, and there are [g1a] 240,000 shares. EPS goes down to [g1b] $4. [g2] The bonds bring $90,000, so the top is now [g2a] $1,050,000, and there are [g2c] 300,000 shares. EPS goes down to [g2b] $3.50. [g3] So [g3b] both groups stay in. [pr] [h0] So EPS is [h0b] $3.50 now. What about the preferred stock? [ti3] Does it belong in? [h1] Its $200,000 takes the top to [h1b] $1,250,000. [h2] Its shares take the bottom to [h2b] 350,000. [h3] That's [h3b] $3.57. [h4] So EPS [h4b] went up! [h5] The word for that is [h5b] antidilutive, and you leave it out. [pa] Here are all the steps. [m1] Basic EPS, [m2] then the options, [m3] and then the bonds. [m4] The preferred stock would [m4b] turn it around. So diluted EPS is [m3b] $3.50, [ti4] the lowest that it gets. [wy] Here's the mistake that many people make. Each preferred share brings $4. [y1] They compare that with basic EPS, [y1b] and yes, it's lower, so they let it in. [y2] But it joins after the bonds, and by then, EPS is $3.50. [y2b] So no, it isn't lower. Always compare [ti5] with the last step.

## What investors see (report)

```screen
# Both numbers go __@ti1 on the income statement__
statement Panda Tech Inc. ;; Earnings per common share | Year 1
- @j1 Basic | ((@j1b=black $4.80))
- @j2 Diluted | ((@j2b $3.50))
text @j3 They get __@j3b* equal prominence__
--- @no
# A note shows __@ti2 how you got there__
table | The top | Shares
- @k1 Basic | $960,000 | 200,000
- @k2 Options | 0 | 40,000
- @k3 Bonds | 90,000 | 60,000
- (total) @k4 Diluted | __@k4b $1,050,000__ | __@k4b 300,000__
text @k5 Left out: __@k5b=yellow the warrants and the preferred stock__
```

What do investors see? Both numbers, [ti1] on the income statement: [j1] [j1b] $4.80, [j2] and [j2b] $3.50. [j3] They get [j3b] equal prominence, so the company can't put the lower one in small print. [no] Then a note shows [ti2] how you got there. [k1] You start with basic, [k2] add the options, [k3] add the bonds, [k4] and there's [k4b] diluted. [k5] The note also says what you left out, [k5b] the warrants and the preferred stock. They could still bring EPS down in another year.

## When something happens during the year (midyear)

```screen
# What if the bonds were traded __@ti1 on July 1__?
svg h=450
<g data-at="v0"><path class="gr" d="M0 56H960M0 44V68M80 50V62M160 50V62M240 50V62M320 50V62M400 50V62M480 44V68M560 50V62M640 50V62M720 50V62M800 50V62M880 50V62M960 44V68" /><text class="ax" x="0" y="26">January 1</text><text class="ax" x="480" y="26">July 1</text><text class="ax" x="1150" y="26" text-anchor="middle">Months</text><text class="ax" x="1500" y="26" text-anchor="end">Counts as</text></g>
<g data-at="v1"><text x="480" y="130" hl="v1a">Real shares: basic EPS</text></g><g data-at="v1" data-fx="sweep"><bar x="480" y="150" width="480" height="52" class="gray" /></g>
<g data-at="v1"><text x="1150" y="192" text-anchor="middle">6 of 12</text></g><g data-at="v1b"><text x="1500" y="192" text-anchor="end" ring="v1b=black">30,000</text></g>
<g data-at="v2"><text x="0" y="272" hl="v2a">Still bonds: diluted EPS adds them</text></g><g data-at="v2" data-fx="sweep"><bar x="0" y="292" width="480" height="52" class="green" /></g>
<g data-at="v2"><text x="1150" y="334" text-anchor="middle">6 of 12</text></g><g data-at="v2b"><text x="1500" y="334" text-anchor="end" ring="v2b=black">30,000</text></g>
<g data-at="v4"><path class="gr" d="M1060 374H1510" /><text x="960" y="430" text-anchor="end" font-weight="500">Together</text><text x="1500" y="430" text-anchor="end" font-weight="500" ring="v4b">60,000</text></g>
text @v3 With six months of interest, after tax: __@v3b $45,000__
--- @op
# What if employees really bought __@ti2 on April 1__?
[left 38]
image calendar 1:1 w=460
[right]
list plain
- @x1 Basic EPS: 80,000 × 9/12 // = __@x1b 60,000 shares__
- @x2 Diluted EPS also adds // __@x2b January to March__
- @x3 Use the average price // __@x3b=yellow* of those three months__: __@x3c $40__
--- @op2
# Before April 1, __@ti3 they were still options__
eq @y1 $2,000,000 ÷ $40 | @y1b = __@y1b+0.3 50,000 shares__
stack max=80000 80,000 shares go out
- @y2 gray 50000 50,000 ;; __@y2b Bought back__
- @y3 green 30000 30,000 ;; __@y3b New shares__
eq @y4 30,000 × 3/12 | @y4b = __@y4b+0.3* 7,500 shares__ for diluted EPS
```

[v0] So far, nobody has really traded anything. But what if the bondholders did, [ti1] on July 1? [v1] From that day, they have [v1a] real shares, so basic EPS counts them, for six months. That's [v1b] 30,000. [v2] Before that, they [v2a] still had bonds. So diluted EPS adds the other [v2b] 30,000, [v3] and [v3b] six months of interest, after tax. [v4] Together, that's [v4b] 60,000 shares, and none of them counts twice. [op] Or what if the employees really bought their shares, [ti2] on April 1? [x1] Basic EPS counts all 80,000, for nine months. That's [x1b] 60,000. [x2] Diluted EPS also adds [x2b] January to March. But be careful with the price. [x3] Use the average [x3b] of those three months, not of the whole year. Say that it was [x3c] $40. [op2] In those months, [ti3] they were still options. [y1] So the same $2,000,000 buys back [y1b] 50,000 shares, [y2] [y2b] at $40 each, [y3] and [y3b] 30,000 are new. [y4] They count for three months of the twelve, so diluted EPS adds [y4b] 7,500.

## Shares that are only a promise (promise)

```screen
# Will a manager get __@ti1 10,000 free shares__?
[left 38]
image promise-to-customers 1:1 w=500
[right]
big @z1 Yes, if Years 1 and 2 together // earn __@z1b $1,000,000__
list plain
- @z2 Year 1 alone: __@z2b $1,160,000__
- @z3 But Year 2 __@z3b=yellow could have a loss__
--- @to
# What if the two years __@ti2 ended today__?
table Shares to count for Year 1 | Basic EPS | Diluted EPS
- @q1 It earned $1,160,000 | ((@q1b=black 0)) | ((@q1c 10,000))
- @q2 What if it earned only $800,000? | ((@q2b=black 0)) | ((@q2c=black 0))
```

Some shares are only a promise. Say that on January 1, Panda Tech promised a manager [ti1] 10,000 free shares, [z1] if Years 1 and 2 together earn [z1b] $1,000,000. [z2] Year 1 alone earned [z2b] $1,160,000. So has the manager earned them? Not yet, [z3] because Year 2 [z3b] could have a loss. [to] [q1] So for Year 1, basic EPS counts [q1b] none of them. But diluted EPS asks another question. What if the two years [ti2] ended today? Then the goal is met, so it counts [q1c] all 10,000. [q2] And what if Year 1 had earned only $800,000? Then the goal isn't met, so both of them count [q2b] [q2c] zero.

## A year with a loss (loss)

```screen
# Year 2 has __@ti1 a loss and a gain__
cards h=250
- @l1 ![laptops] Computers ;; Continuing operations // __@l1b=yellow A loss of $350,000__
- @l2 ![smartphone] Phones ;; Discontinued operations // __@l2b A gain of $990,000__
text @l3 Net income is __@l3b $640,000__
--- @ln
# Work out basic EPS __@ti2 line by line__
table Year 2, with 220,000 shares | For common stock | Basic EPS
- @u1 Continuing operations | __@u1a (550,000)__ | ((@u1b=black ($2.50)))
- @u2 Discontinued operations | 990,000 | ((@u2b=black 4.50))
- (total) @u3 Net income | $440,000 | ((@u3b=black $2.00))
text @u4 $350,000 + the $200,000 preferred dividend = __@u4b=yellow a bigger loss__
--- @ct
# Do the options __@ti3 count this time__?
columns h=380 $ lines=1
- (legend) gray Loss per share
- @x1 gray Without them: // 220,000 shares | ((@x1b=black $2.50))
- @x2 green With 40,000 more: // 260,000 shares | ((@x2b=black $2.12))
text @x3 The loss looks smaller, so they are __@x3b* antidilutive__
--- @ev
# Continuing operations __@ti4* decide for every line__
statement Panda Tech Inc. ;; Earnings per common share, Year 2 | Basic | Diluted
- @y1 Continuing operations | ($2.50) | ((@y1b ($2.50)))
- @y2 Discontinued operations | 4.50 | ((@y2b 4.50))
- (double) @y3 Net income | $2.00 | ((@y3b $2.00))
text @y4 Not $440,000 ÷ 260,000 = __@y4b=yellow $1.69__
```

Year 2 is different. It has [ti1] a loss and a gain. [l1] The computers, which carry on, had [l1b] a loss of $350,000. [l2] But Panda Tech sold its phone business, and that brought [l2b] a gain of $990,000. That's a discontinued operation. [l3] So net income is [l3b] $640,000. [ln] There are 220,000 common shares now. So work out basic EPS [ti2] line by line. [u1] Start with continuing operations. [u4] To the $350,000, add the preferred dividend. It makes [u4b] the loss bigger for the common shareholders. That's [u1a] $550,000, or a loss of [u1b] $2.50 a share. [u2] The phones add [u2b] $4.50. [u3] And for net income, it's [u3b] $2. [ct] Now, [ti3] do the options count this time? Say that they'd add 40,000 shares again. [x1] Without them, the loss is [x1b] $2.50 a share. [x2] With them, it's [x2b] $2.12. [x3] So they make the loss look smaller, and that's [x3b] antidilutive. Leave them out. [ev] But the company has net income. Do the options count on that line? No. [ti4] Continuing operations decide for every line, so they're called the control number. [y1] So diluted is the same as basic for [y1b] continuing operations, [y2] for [y2b] the phones, [y3] and for [y3b] net income. [y4] If you get [y4b] $1.69 on the last line, you've let the options in.

## The whole thing on one screen (recap)

```screen
# Lowest first, and __@ti1 stop when EPS goes up__
recap
- @rr1 :key-round: Options, warrants | @rr1b Use __@rr1c* the average price__
- @rr2 :scroll-text: Convertible bonds | @rr2b Interest expense, __@rr2c* after tax__
- @rr3 :badge-check: Convertible preferred | @rr3b The dividend, __@rr3c* with no tax__
- @rr4 :list-ordered: Each group | @rr4b Compare it __@rr4c* with the last step__
- @rr5 :calendar: During the year | @rr5b Diluted adds __@rr5c* the months before__
- @rr6 :trending-down: Continuing loss | @rr6b Diluted __@rr6c* is the same as basic__
```

Here's the whole thing. [rr1] For options and warrants, [rr1b] use [rr1c] the average price. [rr2] For convertible bonds, [rr2b] bring back the interest expense, [rr2c] after tax. [rr3] For convertible preferred stock, [rr3b] bring back the dividend, [rr3c] with no tax. [rr4] Take the lowest first, [rr4b] compare each group [rr4c] with the last step, and [ti1] stop when EPS goes up. [rr5] If somebody trades or buys during the year, [rr5b] diluted EPS adds [rr5c] the months before. [rr6] And with a loss from continuing operations, [rr6b] diluted [rr6c] is the same as basic.

## Where to go next (outro)

[links] So at Panda Tech, the preferred stock stays out. It was below basic EPS, but it came after the bonds, and by then, its $4 was too much. [next] In the next video, we'll take a plumbing company that only writes down its cash, and turn its year into accrual statements.
