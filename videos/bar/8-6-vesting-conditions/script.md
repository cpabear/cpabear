---
number: 8.6
title: Vesting conditions: // which one is in the price?
subtitle: Two managers miss their targets
bear: star
voice: Wren
spoken: shine
links: Stock Compensation: the chapter, its practice questions, and a simulation
---

## Two people who got nothing (hook)

```screen
# Shares given as pay come with __@ti1 vesting conditions__
[left 38]
image three-gates 1:1 w=500
[right]
big @o1 What must happen before // __@o1b* the shares are yours__
list plain
- @o2 __@o2b Stay__ at the company
- @o3 Or reach __@o3b a target__ for the business
- @o4 Or get __@o4b the share price__ up
--- @tw
# They both missed, but __@ti2 only one cost anything__
table Polar Inc.'s promises | Ben | Cleo
- @a Shares promised | 900 | 900
- @b Target reached? | @b1 No | @b1 No
- @c Shares received | @c1 0 | @c1 0
- (total) @d Cost to Polar Inc. | @d1! ((@d1+0.3=black $0)) | @d2! ((@d2+0.3 $27,000))
```

When a company pays people with its shares, it usually adds [ti1] vesting conditions. [o1] Those are the things that have to happen [o1b] before the shares are yours. [o2] You may have to [o2b] stay for a few years. [o3] You may have to reach [o3b] a target for the business, [o4] or [o4b] the share price may have to go up. Let's see why it matters. [tw] Ben and Cleo both work for Polar. [a] Three years ago, Polar promised each of them 900 shares if they reached a target. [b] They both stayed, they both worked hard, [b1] and they both missed. [c] So neither of them [c1] got a single share. [d] Now look at what those promises cost Polar. [d1] For Ben, it's nothing. [d2] For Cleo, it's $27,000, [ti2] and none of it is coming back. That's not a mistake. [title] In this video, we'll see [gates] the three kinds of conditions, [price] which one goes into the price, [ana inputs] and what else does. Then we'll see [ben] why Ben's cost came back, [cleo] and why Cleo's didn't. [graded] Last, we'll let the shares vest a piece at a time.

## Three gates (gates)

```screen
# Polar Inc. promises __@h1 a share for each unit__
[left 38]
image paid-in-shares 1:1 w=480
[right]
big @r1 Restricted stock units, __@r1b or RSUs__
list plain
- @r2 You get __@r2b* one share for each unit__ when it vests
- @r3 You pay __@r3b nothing__ for it
--- @ga
# Everyone has __@h2 a different gate in the way__
svg h=590
<g data-at="ana"><picture name="brown-admin" x="70" y="130" width="130" height="130" /><text x="160" y="84" font-weight="500">Ana</text></g>
<road y="68" from="290" to="1330" around="800" data-at="ana" />
<g data-at="g1"><picture name="calendar" x="800" y="108" width="120" height="100" /><text x="800" y="148" text-anchor="middle" font-weight="500" hl="g1b">Service condition</text><text class="ax" x="800" y="184" text-anchor="middle">Stay for three years</text></g>
<g data-at="ana"><text x="1370" y="84">900 units</text></g>
<g data-at="bn"><picture name="polar-clerk" x="70" y="330" width="130" height="130" /><text x="160" y="284" font-weight="500">Ben</text></g>
<road y="268" from="290" to="1330" around="800" data-at="bn" />
<g data-at="g2"><picture name="bar-chart" x="800" y="308" width="120" height="100" /><text x="800" y="348" text-anchor="middle" font-weight="500" hl="g2b">Performance condition</text><text class="ax" x="800" y="384" text-anchor="middle">Revenue over $10 million</text></g>
<g data-at="bn"><text x="1370" y="284">900 units</text></g>
<g data-at="cl"><picture name="panda-manager" x="70" y="530" width="130" height="130" /><text x="160" y="484" font-weight="500">Cleo</text></g>
<road y="468" from="290" to="1330" around="800" data-at="cl" />
<g data-at="g3"><picture name="share-price" x="800" y="508" width="120" height="100" /><text x="800" y="548" text-anchor="middle" font-weight="500" hl="g3b">Market condition</text><text class="ax" x="800" y="584" text-anchor="middle">Share price reaches $50</text></g>
<g data-at="cl"><text x="1370" y="484">900 units</text></g>
--- @as
# Does it depend on __@h3* the share price__?
buckets h=200
- @n ![bar-chart] __@n1 No: performance__
  - @n2 Sales of $10 million
  - @n3 A project finished on time
  - @n4 __@n4b=yellow* Earnings per share__ of $3
- @y ![share-price] __@y1 Yes: market__
  - @y2 A share price of $50
  - @y3 Doing better than // __@y3b an index of other stocks__
```

Polar gave them restricted stock units, [r1] [r1b] or {RSUs|R S U's}. [h1] [r2] An {RSU|R S U} is a promise to give you [r2b] one share when it vests. [r3] And you pay [r3b] nothing for it, so it's simpler than an option. [ga] Now, here are three people, and [h2] each one has a different gate in the way. [ana] Ana gets 900 units, [g1] and she only has to stay for three years. That's called [g1b] a service condition. [bn] Ben has to stay too, but he has one more gate. [g2] Polar's revenue has to pass $10 million by Year 3. That's about how the business does, so it's [g2b] a performance condition. [cl] And Cleo has to stay, [g3] and the share price has to reach $50. That's [g3b] a market condition. [as] So how do you tell the last two apart? You ask one question. [h3] Does it depend on the share price? [n] If it doesn't, [n1] it's a performance condition. [n2] That could be sales, [n3] or a project that's finished on time. [n4] And be careful with [n4b] earnings per share. It sounds like the stock market, but it's about profit, so it's performance too. [y] If it does, [y1] it's a market condition. [y2] That's a share price of $50, [y3] or doing better than [y3b] an index of other stocks.

## What goes into the price (price)

```screen
# Only __@h1* the market condition__ is in the fair value
table One unit, on the grant date | Ana | Ben | Cleo
- @p1 Price of a share | $40 | $40 | $40
- @p2 For the chance of a miss | @p2a __@p2a+0.3 0__ | @p2b __@p2b+0.3 0__ | @p2c ((@p2c+0.3 (10)))
- (total) @p3 Fair value | @p3 $40 | @p3 $40 | @p3b ((@p3b+0.3 $30))
--- @wy
# Would you pay __@w0 the full $40__ for Cleo's unit?
[left 38]
image share-price 1:1 w=440
[right]
big @w1 You get the share // __@w1b only if the price reaches $50__
text @w2 So you would __@w2b pay less__
text @w3 The chance of a miss is in the price // __@w3b* on the first day__
--- @mo
# The price often comes from a __@h2* Monte Carlo simulation__
chart h=540 x=0..3 y=20..60:10 $ xt="0 Grant, 1 Year 1, 2 Year 2, 3 Year 3" right=250
- @m0 hline 50 ;; Target
- @m1 gray line 0,40 1,34 2,37 3,29
- @m2 gray line 0,40 1,45 2,41 3,44
- @m3 gray line 0,40 1,37 2,30 3,35
- @m4 green line 0,40 1,42 2,49 3,56
small @m5 It runs the share price into the future thousands of times
--- @to
# What the three promises __@h3 could cost__
cards h=220
- @t1 ![brown-admin] Ana ;; 900 × $40 // ((@t1b+0.5=black $36,000))
- @t2 ![polar-clerk] Ben ;; 900 × $40 // ((@t2b+0.3=black $36,000))
- @t3 ![panda-manager] Cleo ;; 900 × $30 // ((@t3b+0.3 $27,000))
```

On the grant date, a share sells for $40. [p1] One unit is worth about one share, so start there for all three. [p2] Now, what about the chance that somebody misses? [p2a] For Ana, you ignore it. [p2b] For Ben, you ignore it too. His target isn't in the fair value. [p2c] But for Cleo, $10 comes off. [p3] So each of her units is worth [p3b] $30. [h1] Her market condition is the only one that's in the fair value. [wy] Why is that? Well, would you pay [w0] the full $40 for a promise like hers? [w1] You'd get the share [w1b] only if the price reaches $50. [w2] Nobody would pay $40 for that. You'd [w2b] pay less. [w3] So for Cleo, the chance of a miss is in the price [w3b] on the first day. [mo] Where does a number like that come from? It's usually [h2] a Monte Carlo simulation. A computer starts with today's price, [m1] and lets it move around for three years. [m2] Then it does that again, [m3] and again, [m5] thousands of times. [m0] And it looks at [m4] how often the price reaches the target. On the exam, they'll give you the answer. [to] So here's what the three promises [h3] could cost. [t1] Ana's units are 900 times $40. [t1b] That's $36,000. [t2] [t2b] Ben's are the same. [t3] And Cleo's are [t3b] $27,000.

## Ana only has to stay (ana)

```screen
# Ana's cost is __@h1 spread over three years__
eq @e1 $36,000 | @e2 ÷ 3 years | @e3 = ((@e3+0.3 $12,000 a year))
columns h=330 $
- @e4 Year 1 | 12000
- @e5 Year 2 | 12000
- @e6 Year 3 | 12000
--- @jo
# Then the units vest, and __@h2 Ana gets her shares__
journal The day the units vest
- @j1 Dr __@j1b APIC, stock units__ | 36,000
- @j2 Cr __@j2b Common stock__, $1 par | 900
- @j3 Cr __@j3b Additional paid-in capital__ | 35,100
```

Ana's is the easy one, because it works like the options in the last video. [e1] You take the $36,000, [h1] [e2] and spread it over her three years. [e3] That's $12,000 a year. [e4] Each year, [e5] you debit compensation expense, [e6] and you credit additional paid-in capital. [jo] When the units vest, [h2] Ana gets her 900 shares. [j1] Take the $36,000 [j1b] out of paid-in capital for stock units. APIC is short for that. [j2] Then [j2b] common stock gets the par value, [j3] and the rest goes to [j3b] ordinary paid-in capital. No cash comes in, because she doesn't pay for them.

## When it's an option (inputs)

```screen
# An option's price comes from __@h1 a formula__
[left 36]
image control-panel 1:1 w=440
[right]
big @i1 The best known is __@i1b* Black-Scholes-Merton__
list plain
- @i2 It needs __@i2b six numbers__
- @i3 A __@i3b lattice model__ goes one step at a time
- @i4 It is better when people // may __@i4b use their options early__
- @i5 Know __@i5b* which way__ each number pushes the price
--- @up
# These push an option's price __@h2* up__
cards h=240
- @u1 ![share-price] Share price ;; You would buy // __@u1b something worth more__
- @u2 ![storm-or-sail] Volatility ;; You can __@u2b win more__, // and still not lose
--- @u3
# A long time and high rates __@h5* push it up__, too
cards h=240
- @u3 ![hourglass] Expected term ;; There is __@u3b more time__ // to win
- @u4 ![bank] Risk-free rate ;; Paying later // __@u4b costs less today__
--- @dn
# And two push it __@h3=yellow* down__
cards h=220
- @d1 ![wallet] Exercise price ;; You __@d1b would pay more__ // for the share
- @d2 ![milk-dividend] Dividends ;; They go to shareholders, // and __@d2b you are not one yet__
--- @pv
# A private company __@h6 may not know its volatility__
[left 38]
image office 1:1 w=440
[right]
big @d3 Its shares __@d3a are not traded__
list plain
- @d4 It may use __@d4b* an industry index__ instead
- @d5 That is called __@d5b calculated value__
```

What if Polar had given out options instead? Then the price of a share isn't enough, and you need [h1] a formula. [i1] The best known one is called [i1b] Black-Scholes-Merton, [i2] and it needs [i2b] six numbers. [i3] There's also a [i3b] lattice model, which goes one step at a time. [i4] It works better when people may [i4b] use their options early. You won't have to run either one on the exam. [i5] But you should know [i5b] which way each number pushes the price. [up] Four of them [h2] push it up. [u1] The first is the share price, because you'd be buying [u1b] something worth more. [u2] The second is volatility, which is how much the price jumps around. You can [u2b] win more, and you still can't lose. [u3] A longer term gives you [u3b] more time to win. [u4] And when interest rates are high, paying later [u4b] costs you less in today's money. [h5] So those two push it up as well. [dn] Two of them [h3] push it down. [d1] If the exercise price is higher, [d1b] you'd pay more for the share. [d2] And dividends go to the shareholders, [d2b] and you're not one of them yet. [pv] And what about a private company? It [h6] may not know its own volatility, [d3] because its shares [d3a] aren't traded. [d4] So it may use [d4b] the volatility of an index for its industry instead. [d5] That's called [d5b] calculated value.

## Ben's cost can come back (ben)

```screen
# Ben's price __@h0 left something out__
[left 38]
image polar-clerk 1:1 w=440
[right]
big @a1 His units use __@a1b the full $40__
list plain
- @a2 The chance of a miss __@a2b=yellow is not in there__
- @a3 So it shows up later, __@a3b* in the expense__
--- @ye
# Each year, ask if the target is __@h1* probable__
table Year | Will revenue pass $10 million? | The cost
- @b1 1 | @b1a Probably not | @b1b __@b1b+0.2 Record nothing__
- @b2 2 | @b2a Probably | @b2b __@b2b+0.2* Catch up__
- @b3 3 | @b3a No, it was $9 million | @b3b __@b3b+0.2* Take it all back__
--- @y2
# In Year 2, Polar Inc. __@h2 catches up__
eq @c1 $36,000 | @c2 × 2/3 | @c3 = ((@c3+0.3 $24,000))
list plain
- @c4 Nothing was recorded before, // so __@c4b* all of it is Year 2 expense__
- @c5 Year 1 __@c5b does not change__
--- @y3
# In Year 3, __@h3 the target is missed__
journal Year 3
- @j1 Dr __@j1b APIC, stock units__ | 24,000
- @j2 Cr __@j2b Compensation expense__ | 24,000
eq @j3 $24,000 | @j4 - $24,000 | @j5 = ((@j5+0.3 $0)) in the end
```

Now let's go back to Ben. [h0] [a1] His units use [a1b] the full $40, just like Ana's. [a2] So the chance of a miss [a2b] isn't in his price, [a3] and it has to show up later, [a3b] in the expense. [ye] Every year, Polar asks if the target is [h1] probable. [b1] In Year 1, sales are slow, [b1a] so it isn't, [b1b] and Polar records nothing. [b2] In Year 2, it signs two big customers. [b2a] Now it's probable, [b2b] so the cost has to catch up. [b3] Then one of those customers leaves, [b3a] and revenue stops at $9 million. [b3b] So Polar takes it all back. [y2] Here's how it [h2] catches up. [c1] The whole cost is $36,000, [c2] and two of the three years are done. [c3] So the cost so far should be $24,000. [c4] Nothing was recorded before, so [c4b] all of it is Year 2's expense. [c5] Year 1 [c5b] doesn't change. It was a fair guess at the time. [y3] And in Year 3, when [h3] the target is missed, turn the entry around. [j1] Debit [j1b] paid-in capital, [j2] and credit [j2b] compensation expense. [j3] $24,000 went in, [j4] $24,000 came out, [j5] and Ben costs nothing in the end.

## Cleo's cost stays (cleo)

```screen
# Cleo's cost __@h1* does not wait for the target__
chart h=540 x=0..3 y=0..30000:10000 $ xt="0 Grant, 1 Year 1, 2 Year 2, 3 Year 3" right=330
- @be gray line 0,0 1,0 2,24000 3,0 ;; Ben $0
- @cl green line 0,0 1,9000 2,18000 3,27000 ;; Cleo $27,000
small Total cost recorded so far, $9,000 a year for Cleo
--- @en
# At the end of Year 3, __@h4 the price is $44__
[left 62]
table Cleo's 900 units | Year 3
- @n1 Share price that she needed | ((@n1+0.3=black $50))
- @n2 Share price on the last day | ((@n2+0.3=black $44))
- @n3 Shares that she gets | ((@n3+0.3=black 0))
- (total) @n4 Cost that Polar Inc. keeps | ((@n4+0.3 $27,000))
[right]
image panda-manager 1:1 w=380
--- @why
# Why does Cleo's cost stay?
[left 38]
image share-drop 1:1 w=440
[right]
text @w1 The chance of a miss was __@w1b in the price__
eq @w2 $40 | @w3 - $10 | @w4 = ((@w4+0.3 $30))
text @w5 Polar Inc. __@w5b* cannot take it off twice__
--- @qu
# But they both __@h2 had to stay__
table What happens | Ben | Cleo
- @q1 Misses the target | @q1a Take it back | @q1b __@q1b+0.2* Leave it__
- @q2 Quits before Year 3 ends | @q2a Take it back | @q2b __@q2b+0.2=yellow* Take it back__
```

Here are the two of them together. [be] Ben's cost goes up when the target looks good, and it comes back down when it's missed. [cl] Cleo's just climbs, $9,000 every year, [h1] and nobody asks if she's going to reach her target. [en] So what happens at the end? [n1] She needed a share price of $50, and on the last day of Year 3, [h4] [n2] it's at $44. [n3] So she gets no shares at all, [n4] and Polar still keeps the whole $27,000 of cost. [why] Does that seem unfair to Polar? [w1] Well, the chance of a miss [w1b] was already in the price. [w2] A unit was worth $40, [w3] and $10 came off for it on the first day, [w4] so Polar used $30. [w5] It [w5b] can't take it off twice. Ben never got that discount. [qu] But remember that both of them [h2] had to stay, too. [q1] If they miss the target, [q1a] you take Ben's cost back, [q1b] and you leave Cleo's. [q2] If they quit before Year 3 ends, they broke the service condition. [q2a] Ben's cost comes back, [q2b] and this time, so does Cleo's.

## When the shares come in pieces (graded)

```screen
# A third each year: __@h1 graded vesting__
eq @s0 300 units × $40 | @s00 = __@s00+0.3 $12,000 for each third__
timeline 0..3 pad=40
- @s1 span row=3 green 0..1 $12,000
- @s2 span row=2 gray 0..2 $6,000 a year
- @s3 span row=1 gray 0..3 $4,000 a year
- 1 Year 1
- 2 Year 2
- 3 Year 3
--- @add
# So __@h2* more of the cost comes early__
table Ana's cost | Piece by piece | Straight line
- @v1 Year 1 | ((@v1+0.3 $22,000)) | @v2 $12,000
- @v1b Year 2 | 10,000 | @v2 12,000
- @v1c Year 3 | 4,000 | @v2 12,000
- (total) @tt Total | $36,000 | $36,000
--- @on
# When may a company choose __@h3 the straight line__?
buckets h=200
- @k1 ![calendar] Staying is the only condition
  - @k2 __@k2b* Choose either way__
- @k3 ![target] There is a target, too
  - @k4 __@k4b=yellow* Always piece by piece__
```

One more thing can change. Say that a third of Ana's units vest at the end of each year. That's called [h1] graded vesting. [s0] Each third is 300 units, [s00] so it's worth $12,000. [s1] The first one takes one year to earn. [s2] The second takes two years, so it's $6,000 a year. [s3] And the last one takes three, so it's $4,000 a year. [add] Now add up each year. [v1] Year 1 gets all of the first piece, and part of the other two. That's $22,000. [v1b] Year 2 gets $10,000, [v1c] and Year 3 gets $4,000. [h2] So more of the cost comes early, because in Year 1, Ana is working on all three pieces at once. [v2] Or Polar may choose a straight line, and record $12,000 each year. [tt] The total is the same. [on] But when may a company choose [h3] the straight line? [k1] Only when staying is the only condition. [k2] Then it can [k2b] choose either way. [k3] If there's a target, too, like Ben's or Cleo's, there's no choice. [k4] You always go [k4b] piece by piece.

## Three gates in one table (recap)

```screen
# Ask __@h1 what the condition depends on__
table The condition | In the fair value? | If it is missed
- @r1 __@r1+0.2 Staying__: service | @r1a No | @r1b Take the cost back
- @r2 __@r2+0.2 Sales or profit__: performance | @r2a No | @r2b Take the cost back
- @r3 __@r3+0.2 Share price__: market | @r3a __@r3a+0.2* Yes__ | @r3b __@r3b+0.2* The cost stays__
```

So when you see a condition, [h1] ask what it depends on. [r1] If it's about staying, [r1a] it's not in the fair value, [r1b] and you take the cost back when somebody leaves. [r2] If it's about sales or profit, [r2a] it's not in there either. You record the cost while the target is probable, [r2b] and take it back if it's missed. [r3] And if it's about the share price, [r3a] it's in the fair value from the first day, [r3b] so a miss changes nothing.

## Where to go next (outro)

[links] So when somebody misses a target, don't take anything back until you know what kind of target it was. [next] So far, every award was measured once. In the next video, the cost changes every single year, and one year it's even negative. [date] Try the numbers yourself as we go.
