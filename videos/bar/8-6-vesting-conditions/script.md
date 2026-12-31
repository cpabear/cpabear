---
number: 8.6
title: Vesting conditions: // which one is in the price?
subtitle: Two managers miss their targets
bear: star
---

## Two people who got nothing (hook)

```screen
# They both missed, but only one cost anything
[left 42]
image office 1:1 w=440
[right]
table | Ben | Cleo
- @a Shares promised | 900 | 900
- @b Target met? | No | No
- @c Shares received | 0 | 0
- (total) @d Cost to Polar | @d1! $0 | @d2! $27,000
```

Ben and Cleo both work for Polar. [a] Three years ago, Polar promised each of them 900 shares if they hit a target. [b] They both stayed, they both worked hard, and they both missed. [c] So neither of them got a single share. [d] Now look at what those promises cost Polar. [d1] For Ben, it's nothing. [d2] For Cleo, it's $27,000, and none of it is coming back. That's not a mistake. [title] It all depends on what kind of target you have. In this video, you'll learn to tell them apart with one question.

## Three gates (gates)

```screen
# Everyone has a different gate in the way
svg h=500
<icon name="user-round" x="40" y="8" size="72" data-at="ana" /><g data-at="ana"><text x="100" y="59" font-weight="500">Ana</text></g>
<road y="44" from="270" to="1440" around="800" data-at="ana" />
<icon name="calendar-clock" x="800" y="6" size="76" data-at="g1" /><g data-at="g1"><text x="800" y="136" text-anchor="middle"><tspan font-weight="500">Service:</tspan> stay three years</text></g>
<g data-at="ana"><text x="1490" y="59">900 shares</text></g>
<icon name="user-round" x="40" y="184" size="72" data-at="ben" /><g data-at="ben"><text x="100" y="235" font-weight="500">Ben</text></g>
<road y="220" from="270" to="1440" around="800" data-at="ben" />
<icon name="trending-up" x="800" y="182" size="76" data-at="g2" /><g data-at="g2"><text x="800" y="312" text-anchor="middle"><tspan font-weight="500">Performance:</tspan> revenue over $10 million</text></g>
<g data-at="ben"><text x="1490" y="235">900 shares</text></g>
<icon name="user-round" x="40" y="360" size="72" data-at="cleo" /><g data-at="cleo"><text x="100" y="411" font-weight="500">Cleo</text></g>
<road y="396" from="270" to="1440" around="800" data-at="cleo" />
<icon name="chart-line" x="800" y="358" size="76" data-at="g3" class="green" /><g data-at="g3"><text x="800" y="488" text-anchor="middle"><tspan font-weight="500">Market:</tspan> share price reaches $50</text></g>
<g data-at="cleo"><text x="1490" y="411">900 shares</text></g>
text @ask Does it depend on ==@ask+1 the share price==?
```

In the last video, the managers only had to stay for three years. Polar gives that kind of award to Ana. [ana] It's 900 restricted stock units, or {RSUs|R S U's}. That's a promise to hand over a share when it vests, and Ana doesn't pay anything for it. So it's simpler than an option. [g1] Staying is a service condition. [ben] Ben has to stay too, but there's one more gate. [g2] Polar's revenue has to pass $10 million by Year 3. That's about how the business does, and it's called a performance condition. [cleo] And Cleo has to stay, [g3] and the share price has to reach $50. That's a market condition. So here's the question to ask. [ask] Does it depend on the share price? If it does, it's a market condition. If it's about sales, or earnings, or finishing a project, it's a performance condition.

## What goes into the price (price)

```screen
# Only one gate is in the fair value
table | Ana | Ben | Cleo
- @p1 Share price on the grant date | $40 | $40 | $40
- @p2 For the chance of a miss | @p2a 0 | @p2b 0 | @p2c (10)
- (total) @p3 Fair value | $40 | $40 | ==@p3+0.8 $30==
- @p4 900 units | $36,000 | $36,000 | @p4c $27,000
```

On the grant date, a share is selling for $40. [p1] An {RSU|R S U} is worth about one share, so start there for all three. [p2] Now, what about the chance that somebody misses? [p2a] For Ana, you ignore it. [p2b] For Ben, you ignore it too. A performance target isn't in the fair value. [p2c] But Cleo's target is about the share price, and the market already puts a price on that. If you tried to sell a promise like that, nobody would pay you the full $40 for it. So the chance of missing goes in on the first day. It takes $10 off, [p3] and each unit is worth $30. That number usually comes from a Monte Carlo simulation. It runs the share price thousands of times and looks at how often it gets there. On the exam, they'll give you the answer. [p4] So Ana and Ben could cost $36,000 each. [p4c] Cleo costs $27,000.

## Ben's cost can come back (ben)

```screen
# Ben: record it only while it's probable
table Year | Will revenue pass $10 million? | Cost so far | Expense
- @b1 1 | Probably not | @b1a $0 | @b1b $0
- @b2 2 | Probably | @b2a 24,000 | @b2b 24,000
- @b3 3 | It didn't | @b3a 0 | @b3b (24,000)
```

The chance of missing isn't in Ben's price. So it has to show up somewhere else, and it does. Every year, Polar asks if the target is probable. [b1] In Year 1, sales are slow, so it's not. [b1a] There's no cost [b1b] and no expense. [b2] In Year 2, Polar signs two big customers, and now it's probable. Two of the three years are over, [b2a] so the cost so far should be two thirds of $36,000. That's $24,000. [b2b] And nothing was recorded before, so all of it lands in Year 2. Polar doesn't go back and fix Year 1. It was a fair guess at the time. [b3] Then in Year 3, one of those customers leaves, and revenue stops at $9 million. The target is missed, [b3a] so the cost goes back to zero, [b3b] and Polar takes back the whole $24,000. That's how Ben ends up costing nothing.

## Cleo's cost stays (cleo)

```screen
# Cleo's cost doesn't care about the target
chart h=560 x=0..3 y=0..30000:10000 $ xt="0 Grant, 1 Year 1, 2 Year 2, 3 Year 3" right=330
- @ben gray line 0,0 1,0 2,24000 3,0 ;; Ben $0
- @cleo green line 0,0 1,9000 2,18000 3,27000 ;; Cleo $27,000
small Total cost recorded so far
--- @why
# The discount already paid for the miss
[left 70]
table What happens | Ben | Cleo
- @w1 Misses the target | @w1a Take it back | @w1b No change
- @w2 Quits early | Take it back | @w2b Take it back
[right]
image contract 1:1 w=360
```

Here are the two of them together. [ben] Ben's cost goes up when the target looks good, and it comes back down when it's missed. [cleo] Cleo's just climbs, $9,000 every year. Nobody asks if the share price will reach $50. At the end of Year 3, it's at $44. Cleo gets no shares, and the $27,000 stays. [why] Does that seem unfair to Polar? Remember the $10. [w1] Polar already took something off for the chance of a miss, [w1b] so it can't take it off again. [w1a] Ben never got that discount. [w2] But both of them still had to stay. If Cleo quits in Year 2, that's a service condition, just like Ana's. [w2b] Then the cost does come back. So check two things. Did they stay? And what kind of target was it?

## When the shares come in pieces (graded)

```screen
# If a third vests each year, the cost comes early
timeline 0..3 pad=40
- @s1 span row=3 green 0..1 $12,000
- @s2 span row=2 gray 0..2 $6,000 a year
- @s3 span row=1 gray 0..3 $4,000 a year
- 1 Year 1
- 2 Year 2
- 3 Year 3
--- @add
# Both ways end at $36,000
[left 70]
table Year | Each piece on its own | Straight line
- @v1 1 | @v1 $22,000 | @v2 $12,000
- @v1 2 | @v1b 10,000 | @v2 12,000
- @v1 3 | @v1c 4,000 | @v2 12,000
- (total) @tot Total | $36,000 | $36,000
note @only A straight line needs a service condition, and nothing else ;; With any other target, take each piece on its own
[right]
image graded-vesting-stairs 1:1 w=360
```

One more thing can change. Say that Ana's shares vest a piece at a time, a third at the end of each year. That's called graded vesting. Each piece is worth $12,000. [s1] The first one takes one year to earn. [s2] The second takes two years, so it's $6,000 a year. [s3] And the third takes three, so it's $4,000 a year. [add] [v1] Add up what lands in each year. The first year gets all of the first piece, half of the second, and a third of the last one, and that's $22,000. [v1b] The second year gets 10, [v1c] and the third gets 4. That's called graded attribution. More of the cost comes early, because Ana is working on all three pieces in the first year. [v2] Or Polar can choose the straight line, and record $12,000 each year. [tot] The total is the same. [only] But it only gets that choice when staying is the only condition. With a performance or a market condition, it has to take each piece on its own.

## Three gates in one table (recap)

```screen
# Ask what the condition depends on
table The gate | In the fair value? | If it's missed
- @r1 Staying: service | @r1a No | @r1b Take the cost back
- @r2 Sales or profit: performance | @r2a No | @r2b Take the cost back
- (hl@r3b+0.5) @r3 Share price: market | @r3a Yes | @r3b The cost stays
```

So here are the three gates. [r1] If it's about staying, [r1a] it's not in the fair value, [r1b] and you take the cost back when somebody leaves. [r2] If it's about sales or profit, [r2a] it's not in there either. You record it while it's probable, [r2b] and you take it back if it's missed. [r3] And if it's about the share price, [r3a] it's in the fair value from the first day, [r3b] so a miss changes nothing.

## One from the practice set (question)

Here's one from the practice set, and there's nothing to calculate. Grizzly is choosing a condition for its stock options. Ask your question about each one. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which one depends on the share price?
[left 54]
table The condition | About
- @a1 Three more years | Staying
- @a2 Earnings per share | Profit
- @a3 Revenue | Sales
- (hl@a4+0.8) @a4 Total shareholder return | The share price
[right]
answers
- @x1 Three more years of employment ... ;; Service
- @x2 Earnings per share ... ;; Performance
- @x3 Cumulative revenue ... ;; Performance
- @ok Total shareholder return above ...
```

[a1] Three more years at Grizzly is about staying, [x1] so it's a service condition. [a2] Earnings per share is the one that catches people, because it has the word share in it. But it's about profit, [x2] so it's a performance condition. [a3] Revenue is about sales, [x3] so that's performance, too. [a4] And total shareholder return is what you'd make by owning the stock. It comes from the share price, plus dividends. [ok] So it's a market condition, and it's the only one that goes into the fair value on the grant date.

## Where to go next (outro)

So when somebody misses a target, don't reverse anything until you know what kind of target it was. [links] The full chapter is free on cpabear.com, along with practice questions, and flashcards for the words in this video. [next] So far, every award was measured once. In the next one, the cost changes every single year, and one year it's even negative. [date] See you there.
