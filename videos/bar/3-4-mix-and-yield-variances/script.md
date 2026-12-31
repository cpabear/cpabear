---
number: 3.4
title: A cheaper recipe: mix, yield, // and what a variance hides
subtitle: Judge the decision, not the label
bear: birthday-cake
question: MCQ-BAR-00177
---

## The report says $1,400 saved (hook)

```screen
# Did fewer cashews save $1,400?
[left 50]
image mixers 1:1 w=440
[right]
table Grizzly's trail mix | March
- @mix Materials mix variance | $1,400 F
- @real! What the change saved | $300
```

Grizzly Inc. makes trail mix, with peanuts and cashews. Cashews cost a lot more. So in March, the plant manager put in fewer cashews and more peanuts. Then the report came out. [mix] It has a line called the mix variance, and it says $1,400, favorable. So the manager wants to keep the new recipe. But the change didn't save $1,400. [real] It saved $300, and maybe not even that. [title] In this video, we'll split a materials variance in two, and you'll see how one good number can sit right next to the bad one that it caused.

## What the recipe allows (allow)

```screen
# The recipe allows 1,000 pounds
table Standard recipe | Share | Price a pound | Allowed
- @p Peanuts | 50% | $2 | @p2 500 pounds
- @c Cashews | 50% | $9 | @c2 500 pounds
- (total) @avg Together | 100% | $5.50 | @t2 1,000 pounds
note @yl 10 pounds in, 9 pounds out ;; @yl2 Grizzly made 900 pounds, so it was allowed 1,000
```

When we did materials, the quantity variance asked if you used too much of one material. But trail mix has two, and one can stand in for the other. So first, what does the recipe allow? [p] Half peanuts, at $2 a pound, [c] and half cashews, at $9. [avg] So a pound of the mix should cost $5.50, on average. [yl] And some of it gets lost along the way. For every 10 pounds that go in, 9 come out. [yl2] In March, Grizzly made 900 pounds of trail mix. [t2] So it was allowed 1,000 pounds of nuts, [p2] 500 of peanuts, [c2] and 500 of cashews.

## Two bowls (two)

```screen
# Two bowls, both priced at standard
svg h=600
<g data-at="rec"><g transform="translate(400 225) scale(1.25) translate(-400 -225)"><g transform="translate(268.0 210) rotate(-20)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(334.0 210) rotate(35)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><path transform="translate(400.0 210) rotate(10)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(466.0 210) rotate(-40)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(532.0 210) rotate(25)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(301.0 160) rotate(-10)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(367.0 160) rotate(50)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(433.0 160) rotate(-30)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(499.0 160) rotate(15)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(400.0 110) rotate(-55)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path d="M210 225H590C590 315 510 365 460 365H340C290 365 210 315 210 225Z" fill="var(--building)" /><path d="M210 227H590" stroke="var(--quiet)" stroke-width="5" stroke-linecap="round" /></g></g>
<g data-at="rec"><text x="400" y="464" text-anchor="middle" font-weight="500">The recipe</text><text x="400" y="510" text-anchor="middle" class="ax">1,000 pounds, half cashews</text></g><g data-at="rp"><text x="400" y="578" text-anchor="middle">500 × $2 + 500 × $9 = $5,500</text></g>
<g data-at="use"><g transform="translate(1280 225) scale(1.25) translate(-1280 -225)"><g transform="translate(1148.0 210) rotate(-20)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(1214.0 210) rotate(35)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(1280.0 210) rotate(10)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><g transform="translate(1346.0 210) rotate(-40)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(1412.0 210) rotate(25)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(1181.0 160) rotate(-10)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><g transform="translate(1247.0 160) rotate(50)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(1313.0 160) rotate(-30)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(1379.0 160) rotate(15)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><g transform="translate(1214.0 110) rotate(-55)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(1280.0 110) rotate(40)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(1346.0 110) rotate(5)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path d="M1090 225H1470C1470 315 1390 365 1340 365H1220C1170 365 1090 315 1090 225Z" fill="var(--building)" /><path d="M1090 227H1470" stroke="var(--quiet)" stroke-width="5" stroke-linecap="round" /></g></g>
<g data-at="use"><text x="1280" y="464" text-anchor="middle" font-weight="500">What went in</text><text x="1280" y="510" text-anchor="middle" class="ax">1,200 pounds, a third cashews</text></g><g data-at="up"><text x="1280" y="578" text-anchor="middle">800 × $2 + 400 × $9 = $5,200</text></g>
```

Let's put that in a bowl. [rec] Every nut you see here is 100 pounds. The peanuts are gray, and the cashews are green. There's five of each. [rp] At the standard prices, this bowl costs $5,500. [use] And here's what went in. It's 800 pounds of peanuts and 400 pounds of cashews. [up] Price this one at standard, too, and it's $5,200. So the bowl on the right is $300 cheaper. That's the whole materials quantity variance, $300, favorable. But look at the two bowls again. Two things are different, not one. There are fewer cashews, and there's more in the bowl. To see what each of those did, we need to change one thing at a time.

## A bowl in between (three)

```screen
# Change one thing at a time
svg h=530
<g data-at="a"><g transform="translate(78.0 195) rotate(-20)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(144.0 195) rotate(35)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><path transform="translate(210.0 195) rotate(10)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(276.0 195) rotate(-40)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(342.0 195) rotate(25)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(111.0 145) rotate(-10)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(177.0 145) rotate(50)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(243.0 145) rotate(-30)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(309.0 145) rotate(15)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(210.0 95) rotate(-55)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path d="M20 210H400C400 300 320 350 270 350H150C100 350 20 300 20 210Z" fill="var(--building)" /><path d="M20 212H400" stroke="var(--quiet)" stroke-width="5" stroke-linecap="round" /></g><g data-at="a"><text x="210" y="420" text-anchor="middle" font-weight="500">The recipe</text><text x="210" y="466" text-anchor="middle" class="ax">1,000 pounds</text><text x="210" y="512" text-anchor="middle">$5,500</text></g>
<g data-at="b"><g transform="translate(708.0 195) rotate(-20)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(774.0 195) rotate(35)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(840.0 195) rotate(10)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(906.0 195) rotate(-40)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(972.0 195) rotate(25)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(741.0 145) rotate(-10)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><path transform="translate(807.0 145) rotate(50)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(873.0 145) rotate(-30)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(939.0 145) rotate(15)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(774.0 95) rotate(-55)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(840.0 95) rotate(40)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(906.0 95) rotate(5)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path d="M650 210H1030C1030 300 950 350 900 350H780C730 350 650 300 650 210Z" fill="var(--building)" /><path d="M650 212H1030" stroke="var(--quiet)" stroke-width="5" stroke-linecap="round" /></g><g data-at="b"><text x="840" y="420" text-anchor="middle" font-weight="500">More of the recipe</text><text x="840" y="466" text-anchor="middle" class="ax">1,200 pounds</text><text x="840" y="512" text-anchor="middle">$6,600</text></g>
<g data-at="c"><g transform="translate(1338.0 195) rotate(-20)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(1404.0 195) rotate(35)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(1470.0 195) rotate(10)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><g transform="translate(1536.0 195) rotate(-40)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(1602.0 195) rotate(25)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(1371.0 145) rotate(-10)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><g transform="translate(1437.0 145) rotate(50)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(1503.0 145) rotate(-30)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(1569.0 145) rotate(15)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><g transform="translate(1404.0 95) rotate(-55)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(1470.0 95) rotate(40)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(1536.0 95) rotate(5)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path d="M1280 210H1660C1660 300 1580 350 1530 350H1410C1360 350 1280 300 1280 210Z" fill="var(--building)" /><path d="M1280 212H1660" stroke="var(--quiet)" stroke-width="5" stroke-linecap="round" /></g><g data-at="c"><text x="1470" y="420" text-anchor="middle" font-weight="500">What went in</text><text x="1470" y="466" text-anchor="middle" class="ax">1,200 pounds</text><text x="1470" y="512" text-anchor="middle">$5,200</text></g>
<g data-at="y" data-fx="fade"><text x="525" y="276" text-anchor="middle" font-weight="500">Yield</text><text x="525" y="322" text-anchor="middle" class="ax">$1,100 U</text></g>
<g data-at="m" data-fx="fade"><text x="1155" y="276" text-anchor="middle" font-weight="500">Mix</text><text x="1155" y="322" text-anchor="middle" class="ax">$1,400 F</text></g>
```

So let's put a third bowl in between. [a] We start with the recipe. [b] Then we make it bigger, 1,200 pounds, but we keep the recipe, half and half. That would cost $6,600. [y] So the extra 200 pounds cost $1,100. That's the yield variance. It's unfavorable, because it took more nuts to make the same trail mix. [c] Now keep the size, and change only the recipe. We go from half cashews to a third, and we're down to $5,200. [m] That's the mix variance, $1,400, favorable. So $1,400 is true. It's just not the whole story. The new recipe saved $1,400, and then it took 200 more pounds to fill the same bags. Maybe the cheap peanuts break, and get swept up. Whatever the reason was, it came with the change.

## How to work it (work)

```screen
# Mix by the ingredient, yield by the pound
table Mix variance | Used | At the recipe | Price | Variance
- @p Peanuts | 800 | 600 | $2 | @pv $400 U
- @c Cashews | 400 | 600 | $9 | @cv $1,800 F
- (total) @tv Total | 1,200 | 1,200 | | $1,400 F
table Yield variance | Used | Allowed | Price | Variance
- (hl@avg) @y All the nuts | 1,200 | 1,000 | $5.50 | @yv $1,100 U
```

Here's how you'd work it on the exam. For the mix, take each ingredient by itself. How much did you use, and how much would've been in there if you'd used the same total, at the recipe? [p] Half of 1,200 is 600. Grizzly used 200 pounds more peanuts than that. [pv] At $2, that's $400, unfavorable. [c] And it used 200 pounds less of the cashews. [cv] At $9, that's $1,800, favorable. [tv] Together, $1,400. [y] For the yield, forget the ingredients. Grizzly used 200 pounds more than it was allowed, [avg] and the price is the average, $5.50. [yv] That's $1,100. Did you notice which prices we used? They're all standard. So neither one can tell you what Grizzly really paid for its nuts. If cashews got cheaper, that's in the materials price variance, and it's somewhere else in the report.

## One decision, one number (net)

```screen
# One decision made both of them
[left 68]
bridge h=430 $
- @b (start) Allowed | 5,500
- @y gray Yield | +1,100
- @m green Mix | -1,400
- @e (total) Used, at standard | 5,200
text @k Saved: $300, ==@who before anybody tastes it==
[right]
image city-safety-hub 1:1 w=380
```

So how should Grizzly's board read this? [b] The recipe allowed $5,500. [y] The extra pounds took it up, [m] and the cheaper mix brought it down. [e] You can't praise the manager for one and then blame somebody else for the other. It was one decision, and it made both of them. So put them together. [k] The change saved $300. [who] And that's before we ask if the customers want trail mix with fewer cashews. If they stop buying it, that won't show up in the materials variances at all. It'll be in sales.

## How one variance starts three more (chain)

```screen
# One cheap purchase, four variances
svg h=560
<trail y="250" stops="s1 210, s2 630, s3 1050, s4 1470" />
<g data-at="s1"><icon name="tag" x="210" y="160" size="56" /><text x="210" y="330" text-anchor="middle">Lower-grade nuts</text><text x="210" y="390" text-anchor="middle" class="ax">Price</text><text x="210" y="436" text-anchor="middle" class="ax">Favorable</text></g>
<g data-at="s2"><icon name="trash-2" x="630" y="160" size="56" /><text x="630" y="330" text-anchor="middle">More thrown out</text><text x="630" y="390" text-anchor="middle" class="ax">Quantity</text><text x="630" y="436" text-anchor="middle" class="ax">Unfavorable</text></g>
<g data-at="s3"><icon name="clock" x="1050" y="160" size="56" /><text x="1050" y="330" text-anchor="middle">Slower work</text><text x="1050" y="390" text-anchor="middle" class="ax">Labor efficiency</text><text x="1050" y="436" text-anchor="middle" class="ax">Unfavorable</text></g>
<g data-at="s4"><icon name="factory" x="1470" y="160" size="56" /><text x="1470" y="330" text-anchor="middle">More overhead</text><text x="1470" y="390" text-anchor="middle" class="ax">Overhead efficiency</text><text x="1470" y="436" text-anchor="middle" class="ax">Unfavorable</text></g>
```

This happens all the time, and not just with recipes. Here's the classic one. [s1] A buyer finds a cheap batch of nuts. It's a lower grade, but the price variance looks great. [s2] Then a lot of them turn out to be bad, so more get thrown out. That's the quantity variance. [s3] The crew has to sort through them, so the work goes slower. That's labor efficiency. [s4] And since overhead goes by labor hours, that one goes bad, too. The buyer started all of it. But if you only judge the buyer on the price variance, you'd give them a bonus. So on the exam, when several variances move at once, ask what one decision could've caused them all.

## Your turn: the new crew (try)

```screen
# Did the cheaper crew pay off?
[left 62]
table tight Packing, March | Allowed | Actual
- @t1 Hours | 100 | 120
- @t2 Wage | $25 | $20
- @t3 Labor cost | $2,500 | $2,400
- @t4 Variable overhead | $10 an hour |
[right]
countdown Include the overhead
image working-capital-pipes 1:1 w=290
--- @go
# Not once you count the overhead
[left 70]
table The crew decision | Working | Variance
- @g1 Labor rate | 120 × $5 | $600 F
- @g2 Labor efficiency | 20 × $25 | 500 U
- (hl@g3h) @g3 Variable overhead efficiency | 20 × $10 | 200 U
- (total) @g4 Together | | $100 U
[right]
image budget-blueprint-desk 1:1 w=360
```

Now you be the judge. Grizzly also hired a new crew to do the packing. [t1] March's output was allowed 100 hours, and the new crew took 120. [t2] But the standard wage is $25, and they work for $20. [t3] So labor cost $2,400, when it should've cost $2,500. The manager says they've saved $100 already. [t4] Variable overhead is $10 for each labor hour. Did the crew pay off? [stop] Stop the video here, and work it out. [pause 8] [go] [g1] The lower wage saved $5 on each of 120 hours. $600, favorable. [g2] The 20 extra hours, at $25, cost $500. So far, the manager is right. It's $100 to the good. [g3] But those 20 hours brought overhead with them, at $10. [g3h] That's $200. [g4] So all together, the new crew cost Grizzly $100 more than standard. If they get faster with practice, it may still work out. So that's the next question to ask.

## Favorable, and bad news (bad)

```screen
# Favorable is arithmetic, not praise
[left 68]
table When this is favorable | It may be because
- @b1 Materials price | @b1a Somebody bought a lower grade
- @b2 Fixed overhead spending | @b2a Maintenance got put off
- @b3 Production volume | @b3a It made more than anybody wants
- @b4 Labor efficiency | @b4a The work was rushed, and comes back
[right]
image currency-option-floor 1:1 w=380
```

So favorable is just arithmetic. It doesn't mean good. Here are four that the exam likes. [b1] A favorable price variance. [b1a] Did somebody buy a lower grade? [b2] Fixed overhead came in under budget. [b2a] Or did somebody put off the maintenance? You'll pay for that later. [b3] The volume variance is favorable. [b3a] But is Grizzly making more than anybody wants to buy? [b4] And the crew beat the standard hours. [b4a] Did they rush, and will the bags come back?

## A granola recipe (question)

Here's one from the book. It's granola this time, and somebody swapped out some of the honey. You get both variances, and you have to say what they mean together. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Put the two halves back together
[left 46]
table June | Variance
- @a Mix | $3,000 F
- @b Yield | 4,500 U
- (total) @c Quantity | $1,500 U
[right]
answers
- @ok The cheaper blend needed more...
- @x1 The cheaper blend saved... ;; Stops at the mix variance
- @x2 Oats and honey cost less... ;; These are at standard prices
- @x3 The blend matched the recipe... ;; Then there's no mix variance
```

[a] The cheaper blend saved $3,000 on the mix. [b] But it took more oats and honey to make the same granola, and that cost $4,500. [c] So all together, it's $1,500 the wrong way. [ok] The answer is the one that puts both halves together. The cheaper blend needed more input, and it cost $1,500 more. [x1] The one that says it saved $3,000 stops halfway, just like Grizzly's report. [x2] The one about prices can't be right, because mix and yield are both at standard prices. [x3] And if the blend had matched the recipe, there wouldn't be any mix variance.

## Where to go next (outro)

So when one variance looks great, look at the ones next to it. [links] The full chapter is free on cpabear.com, along with its practice questions. [next] In the next video, we'll go over to the sales side. A company sells 20% more than it planned, and makes less money. We'll split that miss into price, mix, and what the market did. [date] See you there.
