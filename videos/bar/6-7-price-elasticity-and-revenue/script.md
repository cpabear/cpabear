---
number: 6.7
title: Will a higher price // raise revenue?
subtitle: The same 20%, on two different tickets
bear: chart
voice: Reece
spoken: shine
links: Economic and Market Influences on Business: the chapter, its practice questions, and a simulation
---

## Two tickets (hook)

```screen
# Will __@ti1 a higher price__ bring in more money?
[left 38]
image price-list 1:1 w=440
[right]
big @pe It depends on // __@pe1* the price elasticity of demand__
list plain
- @re How much do buyers __@re1 react__ // when the price changes?
--- @gr
# Grizzly Inc. raises two prices __@gr1 by 20%__
buckets h=230
- @c ![ferry] Commuter ticket
  - @c1 __@c1+0.2 $10 to $12__
  - @c2 Revenue: ((@c3 up $8,000))
- @b ![captain-and-crew] Sunset cruise
  - @b1 __@b1+0.2 $50 to $60__
  - @b2 Revenue: ((@b3=black down $8,000))
```

When a company raises a price, it gets more from each sale, but it makes fewer sales. So does [ti1] a higher price bring in more money, or less? [pe] One number tells you. It's called [pe1] the price elasticity of demand, [re] and it measures how much buyers [re1] react when the price changes. [gr] Here's a company that saw it go both ways. Grizzly Inc. runs ferries. [c] In the morning, they take people to work, [b] and in the evening, they take people to look at the sunset. This summer, Grizzly raised both prices [gr1] by 20%. [c1] The commuter ticket went from $10 to $12, [b1] and the cruise went from $50 to $60. A month later, it looked at the numbers. [c2] The commuter ticket brought in [c3] $8,000 more. [b2] And the cruise brought in [b3] $8,000 less. Same company, same boats, same 20%. [title] In this video, we'll see why. We'll look at [rect] what you gain and what you lose, and [ped] the number that decides it. We'll try [cut] a lower price, and [mid] a second way to measure. Then we'll see what happens when [cross] another price or [income] people's incomes change, and [shift market both] how a whole market finds its price.

## What you gain and what you lose (rect)

```screen
# Revenue is a box: __@t1 price times riders__
svg h=560
<text data-at="a0" x="140" y="192" text-anchor="end" class="ax" ring="h1">$10</text>
<text data-at="a1!" data-fx="fade" x="140" y="134" text-anchor="end" font-weight="500">$12</text>
<rect x="160" y="180" width="900" height="290" fill="var(--track)" data-at="a0" data-fx="fade" />
<rect x="1060" y="180" width="100" height="290" fill="var(--track)" data-at="a0" data-fx="fade" />
<rect x="1060" y="180" width="100" height="290" fill="var(--ahead)" data-at="l1!" data-fx="fade" />
<rect x="160" y="122" width="900" height="58" fill="var(--tint)" data-at="a1!" data-fx="fade" />
<rect x="160" y="122" width="900" height="5" fill="var(--green)" data-at="a1!" data-fx="fade" />
<path d="M160 472H1160" stroke="var(--text)" stroke-width="4" data-at="a0" data-fx="fade" />
<text data-at="a0" data-fx="fade" x="610" y="316" text-anchor="middle" font-weight="500" hl="w1">10,000 commuters at $10</text>
<text data-at="w2!" data-fx="fade" x="610" y="372" text-anchor="middle" ring="w3">$100,000</text>
<text data-at="s1!" data-fx="fade" x="610" y="526" text-anchor="middle" class="ax">9,000 still ride, and pay $2 more</text>
<text data-at="l1!" data-fx="fade" x="1110" y="526" text-anchor="middle" class="ax">1,000 leave</text>
<text data-at="s2!" data-fx="fade" x="1260" y="106" font-weight="500">Gained</text><text data-at="s2!" data-fx="fade" x="1260" y="158" ring="s3">$18,000</text>
<pointer from="1244 128" to="1072 148" class="green" data-at="s2" bend="-0.2" />
<text data-at="l2!" data-fx="fade" x="1260" y="306" font-weight="500">Lost</text><text data-at="l2!" data-fx="fade" x="1260" y="358" ring="l3">$10,000</text>
<pointer from="1244 328" to="1172 328" class="dark" data-at="l2" bend="0" />
--- @cr
# The cruise __@t2 loses a much wider strip__
svg h=560
<text data-at="b0" x="140" y="192" text-anchor="end" class="ax">$50</text>
<text data-at="b1!" data-fx="fade" x="140" y="134" text-anchor="end" font-weight="500">$60</text>
<rect x="160" y="180" width="700" height="290" fill="var(--track)" data-at="b0" data-fx="fade" />
<rect x="860" y="180" width="300" height="290" fill="var(--track)" data-at="b0" data-fx="fade" />
<rect x="860" y="180" width="300" height="290" fill="var(--ahead)" data-at="m1!" data-fx="fade" />
<rect x="160" y="122" width="700" height="58" fill="var(--tint)" data-at="b1!" data-fx="fade" />
<rect x="160" y="122" width="700" height="5" fill="var(--green)" data-at="b1!" data-fx="fade" />
<path d="M160 472H1160" stroke="var(--text)" stroke-width="4" data-at="b0" data-fx="fade" />
<text data-at="b0" data-fx="fade" x="510" y="316" text-anchor="middle" font-weight="500">1,000 passengers at $50</text>
<text data-at="b0" data-fx="fade" x="510" y="372" text-anchor="middle" ring="b2">$50,000</text>
<text data-at="b1!" data-fx="fade" x="510" y="526" text-anchor="middle" class="ax">700 still ride, and pay $10 more</text>
<text data-at="m1!" data-fx="fade" x="1010" y="526" text-anchor="middle" class="ax">300 leave</text>
<text data-at="g1!" data-fx="fade" x="1260" y="106" font-weight="500">Gained</text><text data-at="g1!" data-fx="fade" x="1260" y="158" ring="g2">$7,000</text>
<pointer from="1244 128" to="872 148" class="green" data-at="g1" bend="-0.1" />
<text data-at="m2!" data-fx="fade" x="1260" y="306" font-weight="500">Lost</text><text data-at="m2!" data-fx="fade" x="1260" y="358" ring="m3">$15,000</text>
<pointer from="1244 328" to="1172 328" class="dark" data-at="m2" bend="0" />
--- @cmp
# It comes down to __@t3 which strip is bigger__
table A higher price | Gained | Lost | Change in revenue
- @v1 Commuter ticket | $18,000 | $10,000 | ((@v2 Up $8,000))
- @v3 Sunset cruise | $7,000 | $15,000 | ((@v4=black Down $8,000))
```

Revenue is [t1] price times riders, so you can draw it as a box. [a0] The height is [h1] the price, and the width is how many people buy a ticket. [w1] 10,000 commuters at $10 [w2] is [w3] $100,000. [a1] Now raise the price to $12. [s1] 9,000 people still ride, and each one pays $2 more. So you get a strip on top, [s2] and it's worth [s3] $18,000. [l1] But 1,000 people stopped riding. So you lose a strip on the side, at the old price of $10. [l2] That's [l3] $10,000. You gained more than you lost. [cr] Now the cruise. [b0] It had 1,000 passengers at $50, [b2] so $50,000. [b1] At $60, 700 still ride, and each one pays $10 more. [g1] That adds [g2] $7,000. [m1] But look at the side. 300 people decided to do something else, so [t2] the cruise loses a much wider strip. [m2] At $50 each, that's [m3] $15,000. [cmp] So every time you raise a price, ask [t3] which strip is bigger. [v1] For the commuters, it was the gain, [v2] and revenue went up. [v3] For the cruise, it was the loss, [v4] and revenue went down.

## The number that decides it (ped)

```screen
# Divide __@t1 one percent by the other__
table Price elasticity of demand | Commuter ticket | Sunset cruise
- @q1 __@q1+0.2 % change in quantity__ | @q3 __@q3+0.2 Down 10%__ | @q5 __@q5+0.2 Down 30%__
- @q2 ÷ __@q2+0.2 % change in price__ | @q2 Up 20% | @q2 Up 20%
- (total) Elasticity | @q4 ((@q4+0.2 0.5)) | @q6 ((@q6+0.2=black 1.5))
text @sg The true answers are __@sg1=yellow negative__, but you drop the sign
--- @one
# Then __@t2 compare it with 1__
table Elasticity | Demand is | A higher price
- @u1 Under 1 | __@u2* Inelastic__ | __@u3 Raises__ revenue
- @o1 Over 1 | __@o2* Elastic__ | __@o3=yellow Lowers__ revenue
- @e1 Exactly 1 | __@e2* Unit elastic__ | __@e3 Changes nothing__
--- @why
# Why do commuters __@t3 react so little__?
buckets h=230
- @k1 ![commuter] Inelastic
  - @k2 They __@k2b have to get to work__
  - @k3 There is __@k3b no other quick way__
- @n1 ![cinema] Elastic
  - @n2 There are __@n2b many other things__ to do
  - @n3 __@n3b* More choices__ make demand more elastic
```

How do you know which strip will win? You work out the elasticity. It's [t1] one percent divided by the other. [q1] Take the percent change in quantity, [q2] and divide it by the percent change in price. [q3] The commuters dropped 10%, and 10 over 20 [q4] is 0.5. [q5] The cruise dropped 30%, and 30 over 20 [q6] is 1.5. [sg] The true answers are [sg1] negative, because the price goes up and the quantity goes down. But people drop the sign, [one] and [t2] compare the number with 1. [u1] Under 1, demand is [u2] inelastic. People don't react much, so a higher price [u3] raises revenue. [o1] Over 1, demand is [o2] elastic. They react a lot, so a higher price [o3] lowers revenue. [e1] At exactly 1, it's [e2] unit elastic, and revenue [e3] doesn't change at all. [why] So why do the commuters [t3] react so little? [k1] [k2] They [k2b] have to get to work, [k3] and there's [k3b] no other quick way across. [n1] But nobody has to look at a sunset from a boat. [n2] There are [n2b] many other things to do in the evening. [n3] And the [n3b] more choices people have, the more elastic their demand is.

## Now cut the price (cut)

```screen
# What if Grizzly Inc. __@t1 cuts the cruise's price__?
[left 38]
image price-tag 1:1 w=400
[right]
list plain
- @f1 It had 1,000 passengers at __@f1b $50__
- @f2 The new price is __@f2b $45__
- @f3 The elasticity is still __@f3b 1.5__
--- @st
# __@t2 One step at a time__
table Sunset cruise | Work it out | Result
- @w1 Change in price | $5 ÷ $50 | ((@w1b=black Down 10%))
- @w2 Change in quantity | 10% × 1.5 | ((@w2b Up 15%))
- @w3 Passengers | 1,000 + 15% | ((@w3b 1,150))
- (total) @w4 Revenue | 1,150 × $45 | ((@w4b $51,750))
--- @pr
# A cut raised __@t3 revenue__, but what about __@t4=yellow profit__?
[left 50]
columns h=360 max=60000 $
- @x1 At $50 | ((@x1b=black 50000))
- @x2 green At $45 | ((@x2b 51750))
[right]
list plain
- @x3 When demand is elastic, // __@x3b* a lower price raises revenue__
- @x4 But 150 more passengers // __@x4b=yellow cost something__ to take along
```

So maybe Grizzly went the wrong way on the cruise. What if it [t1] cuts the price? Go back to the start. [f1] There were 1,000 passengers at [f1b] $50. [f2] Now the price is [f2b] $45, [f3] and the elasticity is still [f3b] 1.5. [st] Let's take it [t2] one step at a time. [w1] The price falls by $5 out of $50, [w1b] so it's down 10%. [w2] Multiply that by the elasticity, 1.5, and the number of passengers [w2b] goes up 15%. [w3] 15% more than 1,000 [w3b] is 1,150 people. [w4] And at $45 each, they pay [w4b] $51,750. [pr] So the cruise charges less, and it takes in more. [x1] It went from [x1b] $50,000 [x2] to [x2b] $51,750. [x3] When demand is elastic, [x3b] a lower price raises [t3] revenue. [x4] That doesn't mean a higher [t4] profit, though. Those 150 extra people [x4b] cost something to take along. Elasticity only tells you about revenue.

## The other way to measure it (mid)

```screen
# The same $10 can be __@t1 two different percents__
svg h=520
<path d="M560 110H1020" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="790" y="82" text-anchor="middle" font-weight="500">$60</text>
<path d="M560 410H1020" stroke="var(--text)" stroke-width="4" stroke-linecap="round" /><text x="790" y="464" text-anchor="middle" font-weight="500">$50</text>
<pointer from="640 392" to="640 128" class="green" data-at="a1" bend="0" />
<pointer from="940 128" to="940 392" class="dark" data-at="a3" bend="0" />
<text data-at="a1!" data-fx="fade" x="520" y="232" text-anchor="end" font-weight="500">Going up</text>
<text data-at="a2!" data-fx="fade" x="520" y="292" text-anchor="end" ring="a2c">$10 ÷ $50 = 20%</text>
<text data-at="a3!" data-fx="fade" x="1060" y="232" font-weight="500">Going down</text>
<text data-at="a4!" data-fx="fade" x="1060" y="292" ring="a4c">$10 ÷ $60 = 16.7%</text>
--- @md
# The midpoint method __@t2* divides by the average__
table Cruise, $50 to $60 | Change | Average | Percent
- @m1 Passengers, 1,000 to 700 | __@m1b -300__ | @m2 __@m2b 850__ | @m3 ((@m3b=black -35.3%))
- @m4 Price, $50 to $60 | __@m4b $10__ | @m5 __@m5b $55__ | @m6 ((@m6b=black 18.2%))
- (total) @m7 Elasticity | | | ((@m7b -1.94))
text @m8 Use it when you are told to: // also called __@m8b* the arc method__
```

One warning. [t1] The same $10 can be two different percents. [a1] Go up from $50, [a2] and you divide by 50. That's [a2c] 20%. [a3] Go back down from $60, [a4] and you divide by 60. That's only [a4c] 16.7%. [md] So there's a second way, the midpoint method. [t2] You divide by the average of the old number and the new one, and then the direction doesn't matter. [m1] The cruise lost [m1b] 300 passengers. [m2] The average of 1,000 and 700 is [m2b] 850, [m3] so that's [m3b] 35.3%. [m4] The price rose by [m4b] $10. [m5] The average of $50 and $60 is [m5b] $55, [m6] so that's [m6b] 18.2%. [m7] Divide the two, and the elasticity is [m7b] 1.94, not 1.5. It's still elastic. [m8] Use this method when a problem says midpoint, or [m8b] arc. If it doesn't, use the starting numbers.

## When another price changes (cross)

```screen
# Cross-price elasticity: __@t1 somebody else's price__ changes
[left 38]
image bridge 1:1 w=480
[right]
big @d1 The bridge next door
list plain
- @d2 Its toll goes __@d2b up 10%__
- @d3 Ferry riders go __@d3b up 5%__
- @d4 5% ÷ 10% = ((@d4b +0.5))
- @d5 Positive means __@d5b* substitutes__
--- @g1
# __@t2 Parking at the ferry__ costs more
[left 38]
image parking-lot 1:1 w=480
[right]
big Parking and the ferry // go together
list plain
- @g2 Its price goes __@g2b up 20%__
- @g3 Ferry riders go __@g3b down 4%__
- @g4 -4% ÷ 20% = ((@g4b=black -0.2))
- @g5 Negative means __@g5b* complements__
--- @so
# So __@t3 the sign__ tells you how two things go together
table Cross-price elasticity | The two are | Buyers use
- @o1 Positive | __@o1b* Substitutes__ | __@o2 One instead of the other__
- @o3 Negative | __@o3b* Complements__ | __@o4 The two together__
- @o5 Zero | __@o5b* Unrelated__ | __@o6 Neither affects the other__
```

So far, Grizzly changed its own price. But the ferry also loses or gains riders when [t1] somebody else changes theirs. That's called cross-price elasticity. [d1] Say there's a bridge next door, [d2] and the toll to cross it goes [d2b] up 10%. [d3] Ferry riders go [d3b] up 5%. [d4] 5 over 10 is [d4b] plus 0.5. This time, you keep the sign. [d5] A positive number means the two are [d5b] substitutes. [g1] Now take [t2] the parking lot at the ferry. [g2] Its price goes [g2b] up 20%, [g3] and ferry riders go [g3b] down 4%. [g4] That's [g4b] minus 0.2. [g5] A negative number means they're [g5b] complements. [so] So look at [t3] the sign. [o1] If it's positive, they're [o1b] substitutes. People use [o2] one instead of the other. [o3] If it's negative, they're [o3b] complements. People use [o4] the two together. [o5] And if it's zero, they're [o5b] unrelated. [o6] Neither one affects the other.

## When people's incomes change (income)

```screen
# Income elasticity: __@t1 what if people earn less__?
table __@i0 Incomes fall 4%__ | Riders | Elasticity | It is
- @i1 Commuter ticket | __@i1b Down 2%__ | @i2 ((@i2b=black 0.5)) | @i3 __@i3b* A necessity__
- @j1 Sunset cruise | __@j1b Down 8%__ | @j2 ((@j2b=black 2.0)) | @j3 __@j3b* A luxury__
- @k1 The slow bus around the bay | __@k1b Up 2%__ | @k2 ((@k2b=black -0.5)) | @k3 __@k3b* An inferior good__
--- @no
# A bad year __@t2=yellow hurts the luxury most__
[left 38]
image bread-or-yacht 1:1 w=480
[right]
list plain
- @r1 Above 1: __@r1b a luxury__
- @r2 Between 0 and 1: __@r2b a necessity__
- @r3 Below 0: __@r3b an inferior good__
text @r4 The first two are both __@r4b* normal goods__
```

The other thing that changes demand is income, and income elasticity measures it. So [t1] what if people earn less? Say that [i0] incomes fall by 4%. Divide the change in riders by that, and keep the sign here, too. [i1] Commuters fall by [i1b] 2%. [i2] 2 over 4 is [i2b] 0.5, [i3] and that makes the ticket [i3b] a necessity. [j1] Cruise passengers fall by [j1b] 8%. [j2] That's [j2b] 2, [j3] and it's [j3b] a luxury. [k1] And the slow bus around the bay is cheaper, so it [k1b] gains 2%. [k2] That's [k2b] minus 0.5, [k3] and it's called [k3b] an inferior good. People use it more when they have less. [no] So a bad year [t2] hurts the luxury most. [r1] Above 1 is [r1b] a luxury. [r2] Between 0 and 1 is [r2b] a necessity. [r3] And below 0 is [r3b] an inferior good. [r4] The first two are both called [r4b] normal goods, because people buy more of them as they earn more.

## Along the line, or a new line (shift)

```screen
# Its own price changes: __@t1 move along the line__
[left 58]
svg h=560 w=900
<path d="M40 60V480H680" fill="none" stroke="var(--text)" stroke-width="4" /><text x="40" y="36" class="ax">Price</text><text x="680" y="532" text-anchor="end" class="ax">Quantity</text>
<path d="M90 110L590 450" fill="none" stroke="var(--text)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="p1" data-fx="draw" data-d="0.8" />
<text x="606" y="462" font-weight="500" data-at="p1" data-fx="fade">Demand</text>
<circle cx="400" cy="320.8" r="13" fill="var(--quiet)" data-at="p1" data-fx="fade" />
<circle cx="250" cy="218.8" r="15" fill="var(--green)" data-at="p2!" data-fx="fade" />
<pointer from="384 268" to="290 204" class="green" data-at="p2" bend="0.1" />
[right]
list plain
- @p2b A higher price, // and fewer riders
- @p3 A change in // __@p3b* the quantity demanded__
--- @sh
# Anything else changes: __@t2 the whole line moves__
[left 58]
svg h=560 w=900
<path d="M40 60V480H680" fill="none" stroke="var(--text)" stroke-width="4" /><text x="40" y="36" class="ax">Price</text><text x="680" y="532" text-anchor="end" class="ax">Quantity</text>
<path d="M90 110L590 450" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" />
<text x="606" y="462" class="ax">Demand</text>
<path d="M200 89.6L590 354.8" fill="none" stroke="var(--green)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="s1!" data-fx="draw" data-d="0.8" />
<text x="606" y="366" font-weight="500" data-at="s1!" data-fx="fade">New demand</text>
[right]
list plain
- @s2 People's __@s2b incomes__
- @s3 The price of __@s3b something else__
- @s4 What people __@s4b like__ or __@s4c expect__
- @s5 __@s5b How many__ buyers there are
- @s6 A change in __@s6b* demand__
```

Those last two differ from the first in one big way. When Grizzly changes its own price, [p1] people [t1] move along the same demand line. [p2] [p2b] The price is higher, so fewer people ride. [p3] That's called a change in [p3b] the quantity demanded. [sh] But if anything else changes, [t2] the whole line moves. [s1] At every price, more people want a ticket, or fewer. [s2] It could be [s2b] incomes, [s3] or the price of [s3b] something else, like that bridge. [s4] It could be what people [s4b] like, or what they [s4c] expect, [s5] or [s5b] how many buyers there are. [s6] That's called a change in [s6b] demand. The two phrases sound alike, so ask one thing. Did its own price change?

## Where the two lines meet (market)

```screen
# The price settles __@t1 where the lines cross__
[left 58]
svg h=560 w=900
<path d="M40 60V480H680" fill="none" stroke="var(--text)" stroke-width="4" /><text x="40" y="36" class="ax">Price</text><text x="680" y="532" text-anchor="end" class="ax">Quantity</text>
<path d="M90 110L590 450" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" /><text x="606" y="462" class="ax">Demand</text>
<path d="M90 450L590 110" fill="none" stroke="var(--text)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="u1" data-fx="draw" data-d="0.8" /><text x="606" y="122" font-weight="500" data-at="u1" data-fx="fade">Supply</text>
<path d="M200 185H480" stroke="var(--green)" stroke-width="8" stroke-linecap="round" data-at="u3!" data-fx="fade" /><text x="340" y="164" text-anchor="middle" font-weight="500" data-at="u3!" data-fx="fade">Surplus</text>
<path d="M200 375H480" stroke="var(--text)" stroke-width="8" stroke-linecap="round" data-at="u5!" data-fx="fade" /><text x="340" y="424" text-anchor="middle" font-weight="500" data-at="u5!" data-fx="fade">Shortage</text>
<circle cx="340" cy="280" r="15" fill="var(--green)" data-at="u2!" data-fx="fade" />
[right]
list plain
- @u2 Here: __@u2b* equilibrium__
- @u3 Price too high: __@u3b* a surplus__ // Too much is offered
- @u5 Price too low: __@u5b* a shortage__ // Too little is offered
--- @br
# A bridge closes, so __@t2 demand goes up__
[left 58]
svg h=560 w=900
<path d="M40 60V480H680" fill="none" stroke="var(--text)" stroke-width="4" /><text x="40" y="36" class="ax">Price</text><text x="680" y="532" text-anchor="end" class="ax">Quantity</text>
<path d="M90 110L590 450" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" /><text x="606" y="462" class="ax">Demand</text>
<path d="M90 450L590 110" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" /><text x="606" y="122" class="ax">Supply</text>
<path d="M200 89.6L590 354.8" fill="none" stroke="var(--green)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="d1!" data-fx="draw" data-d="0.8" /><text x="606" y="366" font-weight="500" data-at="d1!" data-fx="fade">New demand</text>
<circle cx="340" cy="280" r="13" fill="var(--quiet)" /><circle cx="410" cy="232.4" r="15" fill="var(--green)" data-at="d2!" data-fx="fade" />
[right]
image broken-bridge 1:1 w=260
list plain
- @d3 Price: __@d3b up__
- @d4 Quantity: __@d4b up__
--- @fu
# Fuel costs more, so __@t3 supply goes down__
[left 58]
svg h=560 w=900
<path d="M40 60V480H680" fill="none" stroke="var(--text)" stroke-width="4" /><text x="40" y="36" class="ax">Price</text><text x="680" y="532" text-anchor="end" class="ax">Quantity</text>
<path d="M90 110L590 450" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" /><text x="606" y="462" class="ax">Demand</text>
<path d="M90 450L590 110" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" /><text x="606" y="122" class="ax">Supply</text>
<path d="M70 368.4L430 123.6" fill="none" stroke="var(--green)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="e1!" data-fx="draw" data-d="0.8" /><text x="416" y="96" text-anchor="end" font-weight="500" data-at="e1!" data-fx="fade">New supply</text>
<circle cx="340" cy="280" r="13" fill="var(--quiet)" /><circle cx="270" cy="232.4" r="15" fill="var(--green)" data-at="e2!" data-fx="fade" />
[right]
image fuel-tax-for-roads 1:1 w=260
list plain
- @e3 Price: __@e3b up__
- @e4 Quantity: __@e4b=yellow down__
```

Now look at all of the ferry companies on the river. [u1] The supply line goes up, because at a higher price, they run more boats. [u2] The price settles [t1] where the two lines cross. That point is called [u2b] the equilibrium. [u3] If the price is higher than that, there are empty seats. That's [u3b] a surplus. [u5] If it's lower, some people can't get a ticket. That's [u5b] a shortage. [br] Now a bridge closes. More people need a ferry, so [t2] demand goes up, [d1] and its line moves to the right. [d2] Look at the new crossing. [d3] The price goes [d3b] up, [d4] and so does [d4b] the quantity. [fu] Go back to the start. This time, fuel gets expensive. Riders want the same as before, but each boat costs more to run. So [t3] supply goes down, [e1] and its line moves to the left. [e2] Look at the crossing again. [e3] The price still goes [e3b] up, [e4] but now the quantity goes [e4b] down.

## When both lines move (both)

```screen
# The bridge closes, __@t1 and fuel costs more__
table Both at once | Demand up | Supply down | Together
- @y1 Price | __@y2 Up__ | __@y3 Up__ | @y4 __@y4b* Up__
- @z1 Quantity | __@z2 Up__ | __@z3 Down__ | @z4 __@z4b=yellow* Can't tell__
text @z5 It depends on __@z5b which line moves more__
```

What if the bridge closes [t1] and fuel costs more in the same month? [y1] Take the price first. [y2] More demand pushes it up, [y3] and less supply pushes it up, too. [y4] So [y4b] it goes up. [z1] Now the quantity. [z2] More demand pushes it up, [z3] but less supply pushes it down. [z4] So [z4b] you can't tell, [z5] unless you know [z5b] which line moved more. If a problem gives you no sizes, that's the answer.

## Before you change a price (recap)

```screen
# Before you change a price
recap
- @r1 :percent: Price elasticity | @r1b Quantity % ÷ price %, __@r1c* against 1__
- @r2 :shield: Inelastic, under 1 | @r2b A higher price __@r2c* raises revenue__
- @r3 :activity: Elastic, over 1 | @r3b A higher price __@r3c* lowers it__
- @r4 :link: Another price, or incomes | @r4b __@r4c* Keep the sign__
- @r5 :move-down-right: Its own price changes | @r5b Move __@r5c* along the line__
- @r6 :shuffle: Anything else changes | @r6b __@r6c* Move the line__, and find the crossing
```

Let's put it together. [r1] For price elasticity, divide the change in quantity by the change in price, [r1b] and [r1c] compare it with 1. [r2] If it's under 1, [r2b] a higher price [r2c] raises revenue. [r3] If it's over 1, [r3b] a higher price [r3c] lowers it. [r4] If another price changes, or incomes do, [r4b] then [r4c] keep the sign, because the sign is the answer. [r5] When its own price changes, [r5b] you move [r5c] along the line. [r6] When anything else changes, [r6b] you [r6c] move the line, and see where the two cross.

## Where to go next (outro)

[links] So before you raise a price, ask what your customers would do instead. [next] In the next video, somebody has a company for sale. Polar Inc. has to decide if it should buy a competitor, or sell a part of itself, and what the right price is for each one. [date] Enjoy the rest of your day.
