---
number: 4.4
title: Traditional or Roth: // two paths to retirement
subtitle: Pay the tax now, or pay it later
bear: crystal-ball
voice: Brendon
spoken: shine
links: Personal Financial Planning: the chapter, its practice questions, and a simulation
---

## Two boxes (hook)

```screen
# Saving for retirement: __@ti1* tax now, or tax later?__
[left 40]
image tax-now-or-later-doors 1:1 w=470
[right]
big @a0 Ada's choice: put in $8,000 of her pay
list plain
- @a1 A __@a1b traditional__ account
- @a2 Or a __@a2b Roth__ account
--- @cmp
# One skips the tax now, and __@ti2 one skips it later__
table | Traditional | Roth
- @t1 The money going in | @t1a __@t1c* No tax yet__ | @t1b Taxed now
- @t2 The growth | @t2a Taxed later | @t2b __@t2d* Tax-free__
- @t3 The money coming out | @t3a Taxed, all of it | @t3b __@t3d* Tax-free__
```

When you save for retirement, you can often choose when to pay [ti1] the income tax, now or later. Take Ada. She has a new job, with a 401(k) plan, and she wants to put in [a0] $8,000 of this year's pay. There are two boxes on the form. [a1] One is [a1b] a traditional account, [a2] and the other is [a2b] a Roth. [cmp] So what's the difference? [t1] [t1a] With a traditional account, there's [t1c] no income tax on that money today. [t2] [t2a] The growth waits, too. [t3] [t3a] But when she takes the money out, all of it is taxed. [t1b] With a Roth, she pays the tax now. [t2b] And then, if she waits until she retires, the growth is [t2d] tax-free, [t3b] and so is [ti2] [t3d] everything that she takes out. So the Roth has to win, right? [title] Not always. In this video, we'll put the two [same] side by side, and see [rate] what really decides it. Then [felix] we'll do the opposite case, [doors] and see who can use an IRA. After that, [early] what if you need the money early, [late] what if you never need it, [conv] and what if you change your mind?

## Side by side (same)

```screen
# The same $8,000 of pay, __@ti1 twice__
[left 38]
image laptop 1:1 w=450
[right]
list plain
- @b1 Ada's tax rate now: __@b1b 24%__
- @b2 Her rate when she retires: __@b2b 24%__, too
- @b3 By then, the money __@b3b triples__
--- @tb
# Follow the $8,000 through __@ti3 two accounts__
table tight Ada's 401(k) | Traditional | Roth
- @s Pay used | $8,000 | $8,000
- @n Tax now, at 24% | @n1 0 | @n2 (1,920)
- (total) @i Invested | @i1 $8,000 | @i2 $6,080
- @g Worth 3 times that later | @g1 $24,000 | @g2 $18,240
- @l Tax later, at 24% | @l1 (5,760) | @l2 0
- (total) @k She keeps | @k1 ((@k1b* $18,240)) | @k2 ((@k2b* $18,240))
--- @why
# At the same tax rate, __@ti2* it's a tie__
[left 38]
image seesaw 1:1 w=450
[right]
list plain
- @w1 Traditional: __@w1b triple__ it, then __@w1c=yellow take off 24%__
- @w2 Roth: __@w2b=yellow take off 24%__, then __@w2c triple__ it
- @w3 The IRS takes 24% __@w3b at one end or the other__
```

Let's put them side by side, with the same $8,000 of pay [ti1] in each one. First, what do we assume? [b1] Ada's tax rate is [b1b] 24% today. [b2] Say that it'll still be [b2b] 24% when she retires. [b3] And by then, say that the money [b3b] has tripled. [tb] Now [ti3] follow the money. [s] She starts with $8,000 of pay, either way. [n] Is there a tax now? [n1] Not in the traditional account, [i] [i1] so the whole $8,000 gets invested. [n2] In the Roth, $1,920 goes to the IRS first, [i2] and she invests $6,080. [g] Then it triples. [g1] That's $24,000 in one, [g2] and $18,240 in the other. [l] Now she takes it out. [l1] The traditional account loses 24%, which is $5,760. [l2] The Roth loses nothing. [k] So she keeps [k1] [k1b] $18,240 from the first one, [k2] and [k2b] $18,240 from the second. [why] It's [ti2] a tie, and it isn't a coincidence. [w1] In one, the money grows [w1b] to three times as much, and then [w1c] it loses 24%. [w2] In the other, it loses [w2b] the 24% first, and then [w2c] it grows. [w3] The IRS takes the same share, [w3b] at one end or the other. So tax-free growth isn't what makes a Roth win.

## What decides it (rate)

```screen
# Her __@ti1 tax rate later__ is what decides it
cap What Ada keeps
svg h=520
<path d="M0 420H1560" stroke="var(--text)" stroke-width="3" />
<column x="380" y="71" width="230" height="347" class="green" data-at="d1" />
<column x="780" y="119" width="230" height="299" class="gray" data-at="d0" />
<column x="1180" y="150" width="230" height="268" class="dark" data-at="d2" />
<g data-at="r"><path d="M250 119H1560" stroke="var(--text)" stroke-width="4" stroke-dasharray="16 12" /><text x="0" y="112" font-weight="500" ring="r1">$18,240</text><text class="ax" x="0" y="160">Roth, always</text></g>
<text data-at="d1" x="495" y="46" text-anchor="middle" font-weight="500" hl="gap">$21,120</text>
<text data-at="d2" x="1295" y="100" text-anchor="middle" font-weight="500" hl="wi=yellow">$16,320</text>
<text data-at="t" class="ax" x="0" y="474">Traditional,</text><text data-at="t" class="ax" x="0" y="518">by rate later</text>
<text data-at="mo" class="ax" x="495" y="260" text-anchor="middle">$2,880 more</text><text data-at="le" class="ax" x="1295" y="260" text-anchor="middle">$1,920 less</text>
<text data-at="d1" x="495" y="474" text-anchor="middle">12%</text><text data-at="d0" x="895" y="474" text-anchor="middle">24%</text><text data-at="d2" x="1295" y="474" text-anchor="middle">32%</text>
--- @rule
# Compare the rate now with __@ti2* the rate later__
[left 38]
image signpost 1:1 w=440
[right]
list plain
- @u1 Lower later: __@u1b* traditional__
- @u2 Higher later: __@u2b* Roth__
- @u3 The same: a tie
- @u4 Ada will live on less when she retires, // so she checks __@u4b traditional__
--- @full
# At the limit, __@ti3 a Roth holds more__
[left 38]
image roth-trad-buckets 1:1 w=450
[right]
list plain
- @f1 One yearly limit, __@f1b the same number__
- @f2 In a Roth, it is __@f2b already taxed__
- @f3 So a full Roth __@f3b shelters more__
```

So what does decide it? [r] The Roth is already settled. She'll keep [r1] $18,240, whatever happens. [t] The traditional account depends on [ti1] her rate on the day that she takes the money out. [d0] At 24%, it's the same. [d1] But if she's at 12% by then, she keeps [gap] $21,120. That's [mo] $2,880 more, because she skipped the tax at 24%, and paid it at 12%. [d2] And if her rate goes up to 32%, she keeps only [wi] $16,320. That's [le] $1,920 less, so she'd wish that she'd picked the Roth. [rule] So here's the rule. Compare the rate now with [ti2] the rate later. [u1] If it'll be lower later, go [u1b] traditional. [u2] If it'll be higher later, go [u2b] Roth. [u3] And if it's the same, it's a tie. [u4] Ada expects to live on less when she retires, so she checks [u4b] the traditional box. [full] There's one more thing to look at, for people who save a lot. [f1] The yearly limit is [f1b] the same number for both kinds. [f2] But in a Roth, that's money that's [f2b] already been taxed, and in a traditional account, some of it still belongs to the IRS. [f3] So if you put in the most that you can, [ti3] the Roth [f3b] shelters more of your savings.

## The opposite case (felix)

```screen
# Felix's tax rate __@ti1 is zero this year__
[left 42]
image study-table 1:1 w=480
[right]
list plain
- @e1 He earned __@e1b $9,000__ last summer
- @e2 His standard deduction __@e2b covers it all__
- @e3 He wants to put __@e3b $2,000__ in an IRA
- @e4 Tax that a deduction would save: ((@e4b=black $0))
--- @tab
# So __@ti2* Felix should pick the Roth__
table | Rate now | Rate later | Better off in
- @a Ada | @a1 24% | @a2 12% | @a3 __@a3b* Traditional__
- @f Felix | @f0 0% | @f1 22% or more | @f2 __@f2b* Roth__
- @u Somebody who can't guess | ? | ? | @u2 Some of each
```

Now look at her son, Felix. He's in college, [e1] and he earned [e1b] $9,000 last summer. [e2] His standard deduction [e2b] covers all of it, so [ti1] his tax rate is zero. [e3] He wants to put [e3b] $2,000 of it in an IRA. [e4] If he picks a traditional one, the deduction saves him [e4b] nothing, because there's no tax to save. [tab] So compare the two of them. [a] [a1] Ada goes from 24% now [a2] to 12% later, [a3] so she's better off in [a3b] a traditional account. [f] [f0] Felix is at 0% now, [f1] and once he has a real job, his rate will only go up. [f2] So [ti2] he should pick [f2b] the Roth. He pays no tax now, and no tax later. Any year with a very low rate is a good year for a Roth. [u] And what if you really can't guess? [u2] Some people split it, so at least part of the money is in the right place.

## Who can use an IRA (doors)

```screen
# An IRA is an account __@ti1 that you open yourself__
[left 38]
image piggybank 1:1 w=440
[right]
list plain
- @o1 __@o1b One limit__ each year, // for the two kinds together
- @o2 It is higher __@o2b from age 50__
--- @ded
# Can Ada __@ti2 deduct__ a traditional IRA?
fork
- @q1 Is she, or a spouse, // in a plan at work? | @no1 No > Deduct all of it
- @q2 Is her income over the range? | @no2 No > Deduct it, or part of it // inside the range
- @nd (end) No deduction
text @bs But it gives her __@bs2 basis__, so that part isn't taxed again
--- @roth
# A Roth IRA has __@ti3 an income limit, too__
[left 38]
image height-bar 1:1 w=450
[right]
list plain
- @h1 It is __@h1b never deductible__
- @h2 Income over the range: // __@h2b=yellow nothing can go in__
- @h3 The ranges go up with inflation, // so look for them __@h3b in the facts__
```

Ada's 401(k) is a plan at work. An IRA is an account [ti1] that you open yourself. [o1] There's [o1b] one limit each year for the two kinds together, so she can't fill up both. [o2] And it's a little higher [o2b] once you're 50. [ded] Then, can she [ti2] deduct what she puts in a traditional IRA? [q1] First, ask if she's in a plan at work, or if she's married to somebody who is. [no1] If not, she can deduct all of it. [q2] Ada is in a plan, so now her income matters. [no2] If it's under a certain range, she still gets all of it, and inside the range, she gets part. [nd] If it's over, she can put the money in, but she can't deduct it. [bs] That gives her [bs2] basis, which means that she won't be taxed on that part again. [roth] What about a Roth IRA? [h1] It's [h1b] never deductible, [h2] and [ti3] it has an income limit of its own. If she earns too much, [h2b] she can't put anything in. [h3] The ranges change every year, so look for them [h3b] in the facts that you're given.

## Taking it early (early)

```screen
# Ada needs money __@ti0 before she retires__
[left 38]
image house-storm 1:1 w=440
[right]
list plain
- @i1 She is __@i1b 50__, with a broken roof
- @i2 She needs __@i2b $22,000__
- @i3 Her Roth IRA has __@i3b $27,000__ in it
--- @own
# A Roth IRA gives back __@ti1* her own money first__
stack @st max=27 Ada's Roth IRA: $27,000
- @c gray 20 $20,000 ;; What she put in
- @e green 7 $7,000 ;; Growth
- (mark) @m 22 $22,000 out
list plain
- @x1 The first $20,000 is __@x1b free__
- @x2 Only __@x2b=yellow $2,000__ is growth
--- @cost
# The same $22,000 costs more __@ti2 from a traditional IRA__
table If she takes $22,000 at 50 | Roth IRA | Traditional IRA
- @p1 Ordinary income | @p1a ((@p1c $2,000)) | @p1b ((@p1d=black $22,000))
- @p2 Extra 10%, before 59½ | @p2a ((@p2c $200)) | @p2b ((@p2d=black $2,200))
--- @exc
# Some reasons __@ti3 skip the extra 10%__
[left 38]
image early-door-with-exceptions 1:1 w=440
[right]
list plain
- @y1 A disability
- @y2 College costs
- @y3 Up to $10,000 for a first home
- @y4 But growth is still __@y4b=yellow ordinary income__
```

So what if she needs the money early? Jump ahead a few years. [i1] Ada is [i1b] 50, and a storm has broken her roof. [i2] She needs [i2b] $22,000 [ti0] now. [i3] And she has a Roth IRA with [i3b] $27,000 in it. [own] [st] So let's look inside. [c] She put in $20,000 of that herself, [e] and the other $7,000 is growth. [m] She takes out $22,000. How much of it is taxed? In a Roth IRA, [ti1] her own money comes out first, and she's already paid tax on that. [x1] So $20,000 is [x1b] free, [x2] and only the last [x2b] $2,000 is growth. [cost] [p1] [p1a] That [p1c] $2,000 is ordinary income. [p2] She's under {59½|59 and a half}, so there's also an extra 10% on it, [p2a] which is [p2c] $200. Now say that she took it [ti2] from a traditional IRA, where everything had been deducted. [p1b] The whole [p1d] $22,000 would be income, [p2b] and the extra 10% would be [p2d] $2,200. [exc] A few reasons for taking money out early [ti3] skip the extra 10%. [y1] A disability is one. [y2] The cost of college is another, [y3] and so is up to $10,000 for a first home. [y4] For college, though, it only skips the 10%. The part that's taxable is still [y4b] ordinary income.

## Later in life (late)

```screen
# After 59½, __@ti1 the extra 10% is over__
timeline 45..90
- @y span gray 47..59.5 Extra 10%
- @ok 59.5 59½ ;; The extra 10% ends
- @m span green 75..90 Every year
- @r 75 75 ;; Traditional withdrawals must start
list plain
- @five A Roth IRA: growth is tax-free after 59½, // once her first one is __@five2 5 years old__
--- @rmd
# A traditional account __@ti2 has to pay out__
[left 38]
image must-take-some-out 1:1 w=450
[right]
list plain
- @z1 She must take some out __@z1b every year__, // from the year she turns 75
- @z2 The first one can wait // __@z2b until April 1__ of the next year
- @z3 Born before 1960: __@z3b at 73__
- @z4 A Roth: __@z4b* nothing__ while she's alive, // so __@z5b more can go to Felix__
```

[y] That extra 10% can hit either kind, [ok] until she's {59½|59 and a half}. [ti1] Then it's over. [five] For a Roth IRA, there's one more test. Her first one has to be at least [five2] 5 years old. After that, everything in it comes out tax-free. [r] A traditional account has another date to watch, [m] and that's 75. [rmd] The IRS has waited a long time for its tax. So [ti2] the account has to start paying out. [z1] From the year that she turns 75, she has to take some of it out [z1b] every year, even if she doesn't need it. [z2] The very first one can wait [z2b] until April 1 of the next year. [z3] If she'd been born before 1960, it would start [z3b] at 73. [z4] And a Roth? It asks for [z4b] nothing while she's alive. So if she'd rather leave the money alone, and [z5b] pass it on to Felix, that's a point for the Roth.

## Changing your mind (conv)

```screen
# Anybody can __@ti1 convert__ a traditional IRA to a Roth
[left 38]
image jar-pour 1:1 w=440
[right]
list plain
- @v1 At __@v1b any income__
- @v2 Ada earns too much for a Roth IRA
- @v3 So she puts __@v3b $6,000__ in a traditional IRA, // with no deduction, and converts it
- @v4 It is taxed already, // so is the conversion __@v4b free__?
--- @all
# The rule __@ti2=yellow counts all of her IRAs__
[left 64]
stack @a0 max=30 Ada's traditional IRAs, together: $30,000
- @a green 6 $6,000 ;; Taxed
- @b gray 24 $24,000 ;; Never taxed
text @pcx Only __@pc 20%__ of the total has been taxed
[right]
image ira-shares 1:1 w=400
--- @part
# So only 20% of the conversion __@ti4 is free__
stack @c max=6 The $6,000 that she converts
- @d green 1.2 $1,200 ;; Free
- @e gray 4.8 $4,800 ;; Income this year
--- @know
# Before she converts, __@ti5 three things to know__
[left 38]
image five-rings-of-a-tree 1:1 w=440
[right]
list plain
- @n1 There is __@n1b no extra 10%__ on a conversion
- @n2 It __@n2b=yellow can't be undone__
- @n3 Taken out again __@n3b=yellow within 5 years__, // before 59½: __@n3c=yellow the 10% comes back__
```

What if you have a traditional IRA, and you'd rather have a Roth? You can [ti1] convert it. You pay the tax this year, and from then on, it's a Roth. [v1] And you can do it [v1b] at any income. [v2] So say that Ada earns too much to put money in a Roth IRA. [v3] Instead, she puts [v3b] $6,000 in a traditional IRA, with no deduction, and converts it the same month. [v4] That money's already been taxed, so is the conversion [v4b] free? [all] It would be, if this were her only IRA. [a0] So look at all of them. [a] She has that $6,000. [b] But she also has another $24,000 at the end of the year, in an IRA from an old job, and that's never been taxed. The rule [ti2] treats them all as one IRA, [pcx] and only [pc] 20% of the total has been taxed. [part] [c] So only 20% of the $6,000 that she converts [ti4] is free. [d] That's $1,200. [e] The other $4,800 is income this year. [know] And [ti5] there are three more things to know. [n1] There's [n1b] no extra 10% on a conversion. [n2] Once it's done, it [n2b] can't be undone. [n3] And if she takes that money out again [n3b] within 5 years, and she's under {59½|59 and a half}, the extra 10% [n3c] comes back, on the part that was taxable.

## How to choose (recap)

```screen
# Start with __@ti1* the rate__, then look at the rest
recap
- @r1 :trending-down: A lower rate later | @r1b __@r1b* Traditional__
- @r2 :trending-up: A higher rate later | @r2b __@r2b* Roth__
- @r3 :equal: The same rate | @r3b __@r3b* A tie__, so look at the rest
- @r4 :hand-coins: You may need it early | @r4b __@r4b* Roth IRA__: your own money first
- @r5 :hourglass: You may never need it | @r5b __@r5b* Roth__: no required withdrawals
```

So start with [ti1] the rate. [r1] If it's going down, [r1b] go traditional. [r2] If it's going up, [r2b] go Roth. [r3] If it stays the same, [r3b] it's a tie, and the other things decide. [r4] Might you need the money early? [r4b] Then a Roth IRA gives you back your own money first. [r5] And if you might never need it, [r5b] a Roth won't push it out to you while you're alive.

## Where to go next (outro)

[links] So a Roth isn't magic. It's a guess about your tax rate. [next] In the next video, Milo has some cash to put in bonds. One pays more interest than the other, and it leaves him with less. [date] If you have time for one more, make it that one.
