---
number: 6.7
title: Will a higher price // raise revenue?
subtitle: The same 20%, on two different tickets
bear: chart
question: MCQ-BAR-00423
links: Economic and Market Influences on Business: the chapter, its practice questions, and a simulation
---

## Two tickets (hook)

```screen
# Both prices go up 20%
[left 46]
image waiting-line 1:1 w=440
[right]
table Grizzly's ferries | Revenue
- @a Commuter: $10 to $12 | @a2! Up $8,000
- @b Cruise: $50 to $60 | @b2! Down $8,000
```

Grizzly Inc. runs ferries. In the morning, they take people to work, and in the evening, they take people to look at the sunset. This summer, Grizzly raises both prices by 20%. [a] The commuter ticket goes from $10 to $12, [b] and the cruise goes from $50 to $60. A month later, it looks at the numbers. [a2] The commuter ticket brought in $8,000 more. [b2] And the cruise brought in $8,000 less. Same company, same boats, same 20%. [title] In this video, we'll see why, and you'll learn how to tell which one you've got before you change the price.

## What you gain and what you lose (rect)

```screen
# A higher price adds a strip, and takes one away
svg h=510
<text x="0" y="50" text-anchor="start" font-weight="500" data-at="a0" data-fx="fade">Commuter ticket: $10</text>
<rect x="0" y="190" width="540" height="250" fill="var(--track)" data-at="a0" data-fx="fade" />
<rect x="540" y="190" width="60" height="250" fill="var(--track)" data-at="a0" data-fx="fade" />
<text x="270" y="330" text-anchor="middle" font-weight="500" data-at="a0" data-fx="fade">10,000 riders: $100,000</text>
<rect x="0" y="140" width="540" height="50" fill="var(--tint)" data-at="a1!" data-fx="fade" />
<rect x="0" y="140" width="540" height="5" fill="var(--green)" data-at="a1!" data-fx="fade" />
<text x="270" y="178" text-anchor="middle" font-weight="500" data-at="a1!" data-fx="fade">Gained: $18,000</text>
<rect x="540" y="190" width="60" height="250" fill="var(--ahead)" data-at="a2!" data-fx="fade" />
<text x="600" y="492" text-anchor="end" font-weight="500" data-at="a2!" data-fx="fade">Lost: $10,000</text>
<path d="M0 442H600" stroke="var(--text)" stroke-width="4" data-at="a0" data-fx="fade" />
<text x="900" y="50" text-anchor="start" font-weight="500" data-at="b0" data-fx="fade">Sunset cruise: $50</text>
<rect x="900" y="190" width="420" height="250" fill="var(--track)" data-at="b0" data-fx="fade" />
<rect x="1320" y="190" width="180" height="250" fill="var(--track)" data-at="b0" data-fx="fade" />
<text x="1110" y="330" text-anchor="middle" font-weight="500" data-at="b0" data-fx="fade">1,000 riders: $50,000</text>
<rect x="900" y="140" width="420" height="50" fill="var(--tint)" data-at="b1!" data-fx="fade" />
<rect x="900" y="140" width="420" height="5" fill="var(--green)" data-at="b1!" data-fx="fade" />
<text x="1110" y="178" text-anchor="middle" font-weight="500" data-at="b1!" data-fx="fade">Gained: $7,000</text>
<rect x="1320" y="190" width="180" height="250" fill="var(--ahead)" data-at="b2!" data-fx="fade" />
<text x="1500" y="492" text-anchor="end" font-weight="500" data-at="b2!" data-fx="fade">Lost: $15,000</text>
<path d="M900 442H1500" stroke="var(--text)" stroke-width="4" data-at="b0" data-fx="fade" />
```

Revenue is price times quantity, so you can draw it as a box. [a0] The height is the price, and the width is how many people buy a ticket. 10,000 commuters at $10 is $100,000. Now raise the price by $2. [a1] The people who still ride pay a little more, so you get a strip on top. There are 9,000 of them, and that's $18,000. [a2] But 1,000 people stopped riding, so you lose a strip on the side, at the old price. That's $10,000. You gained more than you lost. [b0] Now the cruise. It's 1,000 people at $50. [b1] The strip on top is just as tall. It's 20% again. [b2] But look how wide the strip on the side is. 300 people decided to do something else. So Grizzly gained $7,000, and it lost $15,000. That's the whole story. Every time you raise a price, those two strips have a fight.

## Which strip wins? (ped)

```screen
# Divide the change in quantity by the change in price
[left 70]
table  | Commuter ticket | Sunset cruise
- @p Price | Up 20% | Up 20%
- @q1 Quantity | @q1 Down 10% | @q2 Down 30%
- (total) @e1 Elasticity | @e1 0.5 | @e2 1.5
- @n1 In a word | @n1 Inelastic | @n2 Elastic
note @why Can they do something else? ;; The more choices they have, the more elastic it is
[right]
image erm-climate-umbrella 1:1 w=360
```

There's a number for who wins the fight. It's the price elasticity of demand. [p] You take the change in quantity, and you divide it by the change in price, both in percents. [q1] The commuters dropped 10%, so 10 over 20 [e1] is 0.5. [q2] The cruise dropped 30%, and 30 over 20 [e2] is 1.5. The real answers are negative, because one goes up and the other goes down, but people drop the sign and compare the number to 1. [n1] Under 1 is inelastic. People don't react very much, so a higher price brings in more. [n2] Over 1 is elastic. They react a lot, so a higher price brings in less. At exactly 1, revenue doesn't change at all. [why] And why are the commuters so calm about it? They have to get to work, and there's no other quick way across. Nobody has to look at a sunset from a boat.

## Now go the other way (try)

```screen
# What if Grizzly cuts the cruise's price?
[left 58]
table Sunset cruise |
- @f1 Price now | $50
- @f2 Riders now | 1,000
- @f3 Elasticity | 1.5
- @f4 New price | $45
[right]
countdown What does the cruise bring in now?
image swot-compass-board 1:1 w=290
--- @done
# When demand is elastic, a cut can raise revenue
[left 70]
table Sunset cruise | Before | After
- @w1 Price | $50 | $45
- @w2 Riders | 1,000 | 1,150
- (total) @w3 Revenue | $50,000 | $51,750
[right]
image contract 1:1 w=360
```

So maybe Grizzly went the wrong way on the cruise. Say that it goes back to the start, [f1] $50, [f2] and 1,000 people, [f3] and the elasticity is still 1.5. [f4] And now it cuts the price to $45. How much does the cruise bring in? [stop] Stop the video here, and work it out. [pause 8] [done] [w1] The price went down 10%. Multiply that by 1.5, and the number of riders goes up 15%. [w2] That's 1,150 people, [w3] and $51,750. It charges less, and it takes in more. That doesn't mean that it makes more, by the way. Those extra 150 people cost something to take along. Elasticity tells you about revenue, not profit.

## The other way to measure it (mid)

```screen
# The midpoint method divides by the average
table Sunset cruise, from $50 to $60 | Change | Average | Percent
- @m1 Quantity | -300 | 850 | @m1b -35.3%
- @m2 Price | $10 | $55 | @m2b 18.2%
- (total) @m3 Elasticity |  |  | -1.94
note @m4 Still elastic ;; Use this one when a question says "midpoint" or "arc"
```

One warning. If you go from $50 to $60, that's 20%. But if you go from $60 back to $50, it's about 17%. It's the same $10, and you get two different answers. So some questions ask for the midpoint method. You divide by the average of the two numbers, and then it doesn't matter which way you go. [m1] 300 fewer riders, over an average of 850, [m1b] is 35.3%. [m2] $10, over an average of $55, [m2b] is 18.2%. [m3] So it's 1.94, and not 1.5. [m4] It's still elastic. Just use the one that the question asks for.

## The price, or anything else (shift)

```screen
# Along the curve, or onto a new one
svg h=540
<path d="M0 90V490H560" fill="none" stroke="var(--text)" stroke-width="4" data-at="p1" data-fx="fade" /><text x="0" y="28" text-anchor="start" font-weight="500" data-at="p1" data-fx="fade">The price changes</text><text x="0" y="74" text-anchor="start" class="ax" data-at="p1" data-fx="fade">Price</text><text x="560" y="534" text-anchor="end" class="ax" data-at="p1" data-fx="fade">Quantity</text>
<path d="M56 130L504 450" fill="none" stroke="var(--text)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="p1" data-fx="draw" data-d="0.8" />
<text x="518" y="462" text-anchor="start" font-weight="500" data-at="p1" data-fx="fade">Demand</text>
<circle cx="336" cy="330" r="13" fill="var(--text)" data-at="p1" data-fx="fade" />
<circle cx="224" cy="250" r="13" fill="var(--green)" data-at="p2!+0.6" data-fx="fade" />
<path d="M900 90V490H1460" fill="none" stroke="var(--text)" stroke-width="4" data-at="s1" data-fx="fade" /><text x="900" y="28" text-anchor="start" font-weight="500" data-at="s1" data-fx="fade">Anything else changes</text><text x="900" y="74" text-anchor="start" class="ax" data-at="s1" data-fx="fade">Price</text><text x="1460" y="534" text-anchor="end" class="ax" data-at="s1" data-fx="fade">Quantity</text>
<path d="M956 130L1404 450" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="s1" data-fx="draw" data-d="0.8" />
<text x="1418" y="462" text-anchor="start" font-weight="500" data-at="s1" data-fx="fade">Demand</text>
<path d="M1090 130L1438 378" fill="none" stroke="var(--green)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="s2!" data-fx="draw" data-d="0.8" />
<text x="1451.6" y="370" text-anchor="start" font-weight="500" data-at="s2!" data-fx="fade">New demand</text>
```

So far, only the price has changed. [p1] When you change the price, people move along the same demand curve. [p2] That's called a change in the quantity demanded. [s1] But what if the price stays the same, and something else changes? Say that people earn more, or the toll on the bridge goes up, or the ferry's in a movie. [s2] Now more people want a ticket at every price. The whole curve moves. That's a change in demand. The exam loves to swap those two phrases. The trick is to ask, did its own price change? If so, stay on the curve. If it's anything else, move it.

## Where the two lines meet (market)

```screen
# Move one line, and see where they cross
svg h=570
<path d="M0 90V440H560" fill="none" stroke="var(--text)" stroke-width="4" data-at="d0" data-fx="fade" /><text x="0" y="28" text-anchor="start" font-weight="500" data-at="d0" data-fx="fade">A bridge closes</text><text x="0" y="74" text-anchor="start" class="ax" data-at="d0" data-fx="fade">Price</text><text x="560" y="484" text-anchor="end" class="ax" data-at="d0" data-fx="fade">Quantity</text>
<path d="M56 125L504 405" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="d0" data-fx="draw" data-d="0.8" />
<path d="M56 405L504 125" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="d0" data-fx="draw" data-d="0.8" />
<text x="518" y="417" text-anchor="start" font-weight="500" data-at="d0" data-fx="fade">Demand</text>
<text x="518" y="137" text-anchor="start" font-weight="500" data-at="d0" data-fx="fade">Supply</text>
<circle cx="280" cy="265" r="13" fill="var(--text)" data-at="d0" data-fx="fade" />
<path d="M224 125L538 321" fill="none" stroke="var(--green)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="d1!" data-fx="draw" data-d="0.8" />
<circle cx="364" cy="212" r="13" fill="var(--green)" data-at="d2!" data-fx="fade" />
<path d="M900 90V440H1460" fill="none" stroke="var(--text)" stroke-width="4" data-at="e0" data-fx="fade" /><text x="900" y="28" text-anchor="start" font-weight="500" data-at="e0" data-fx="fade">Fuel gets expensive</text><text x="900" y="74" text-anchor="start" class="ax" data-at="e0" data-fx="fade">Price</text><text x="1460" y="484" text-anchor="end" class="ax" data-at="e0" data-fx="fade">Quantity</text>
<path d="M956 125L1404 405" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="e0" data-fx="draw" data-d="0.8" />
<path d="M956 405L1404 125" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="e0" data-fx="draw" data-d="0.8" />
<text x="1418" y="417" text-anchor="start" font-weight="500" data-at="e0" data-fx="fade">Demand</text>
<text x="1418" y="137" text-anchor="start" font-weight="500" data-at="e0" data-fx="fade">Supply</text>
<circle cx="1180" cy="265" r="13" fill="var(--text)" data-at="e0" data-fx="fade" />
<path d="M934 314L1236 125" fill="none" stroke="var(--green)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="e1!" data-fx="draw" data-d="0.8" />
<circle cx="1096" cy="212" r="13" fill="var(--green)" data-at="e2!" data-fx="fade" />
<text x="0" y="552" text-anchor="start" font-weight="500" data-at="t1!" data-fx="fade">Price rises, and quantity rises</text><text x="900" y="552" text-anchor="start" font-weight="500" data-at="t2!" data-fx="fade">Price rises, and quantity falls</text>
```

Now add supply, for all of the ferry companies on the river. [d0] It goes up, because at a higher price, they'll run more boats. The market settles where the two lines cross. Now a bridge closes. [d1] More people need a ferry, so demand moves to the right, [d2] and look at the new crossing. [t1] The price goes up, and so does the quantity. [e0] Go back to the start, and this time, fuel gets expensive. That doesn't change what riders want. It changes what it costs to run a boat, so it's a supply problem. [e1] At every price, the companies run fewer boats. Supply moves to the left. [e2] The price goes up again, [t2] but this time, the quantity falls. So here's how you do any of these. Ask which line moves. Ask which way. Then look at where they cross. The other two are just these two in reverse.

## Three questions (recap)

```screen
# Before you change a price
recap
- @r1 Quantity % ÷ price % | @r1b Over 1 is elastic
- @r2 Inelastic, under 1 | @r2b A higher price raises revenue
- @r3 Elastic, over 1 | @r3b A higher price lowers it
- @r4 Its own price changes | @r4b Move along the curve
- @r5 Anything else changes | @r5b Move the curve, and find the crossing
```

Let's put it together. [r1] Divide the change in quantity by the change in price, [r1b] and compare it to 1. [r2] Under 1, raise the price, [r2b] and you take in more. [r3] Over 1, [r3b] you take in less. [r4] If a question changes the price, [r4b] you're moving along the curve. [r5] If it changes anything else, [r5b] draw the two lines, move one, and see where they cross.

## One from the book (question)

This one from the book is about jackets, and there aren't any numbers in it. So do it with a pencil. Draw the two lines, decide which one moves, and look at the crossing. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# More sellers move the supply line to the right
[left 52]
svg h=460 w=760
<path d="M0 60V390H560" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="0" y="40" text-anchor="start" class="ax">Price</text>
<text x="560" y="438" text-anchor="end" class="ax">Quantity</text>
<path d="M56 93L504 357" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="a" data-fx="draw" data-d="0.8" />
<path d="M56 357L504 93" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="a" data-fx="draw" data-d="0.8" />
<text x="518" y="369" text-anchor="start" font-weight="500" data-at="a" data-fx="fade">Demand</text>
<text x="518" y="105" text-anchor="start" font-weight="500" data-at="a" data-fx="fade">Supply</text>
<circle cx="280" cy="225" r="13" fill="var(--text)" data-at="a" data-fx="fade" />
<path d="M202 370L538 172" fill="none" stroke="var(--green)" stroke-width="6" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" data-at="b!" data-fx="draw" data-d="0.8" />
<text x="551.6" y="184.2" text-anchor="start" font-weight="500" data-at="b!" data-fx="fade">New</text>
<circle cx="364" cy="274" r="13" fill="var(--green)" data-at="c!" data-fx="fade" />
[right]
answers
- @x1 Falls; falls ;; Demand decreases
- @ok Falls; rises
- @x2 Rises; falls ;; Supply decreases
- @x3 Rises; rises ;; Demand increases
```

[a] New companies start making jackets. Buyers don't want any more or any fewer than they did before, so the demand line stays put. [b] But there are more sellers, so there are more jackets at every price. Supply moves to the right. [c] Now the lines cross lower down, and farther to the right. [ok] The price falls, and the quantity rises. That's the fuel story in reverse. [x1] Falls and falls is what happens when people stop wanting jackets. [x2] Rises and falls is what fuel did to the ferries. [x3] And rises and rises is the bridge. If you picked that one, you probably saw the word new, and moved demand.

## Where to go next (outro)

[links] The full chapter is free on cpabear.com, along with practice questions and a simulation on elasticity, supply and demand, and opportunity cost. [next] In the next video, somebody has a company for sale. Polar has to decide if it should buy a competitor, or sell a part of itself, and what the right price is for each one. [date] See you there.
