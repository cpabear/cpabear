---
number: 9.5
title: Charitable gifts // and casualty losses
subtitle: How much of a gift counts, and how much of a storm
bear: high-five
---

## Where did $3,400 go? (hook)

```screen
[left 44]
image toy-shop 4:3 ;; A panda who runs a toy shop, loading a box of wooden toys into the back of a van with a big ribbon on it, in front of the shop
[right]
# Ada gave away $30,000
table In 2026 | Worth
- @a Cash, to a food bank | $5,000
- @b Toys, to a shelter | 5,000
- @c Stock, to a museum | 20,000
- (total) @d What she gave | $30,000
- (total) @e What she deducts | $26,600
```

Ada owns a toy shop, and she likes to give things away. In 2026, she gave [a] $5,000 to a food bank, [b] toys that sell for $5,000 to a shelter, [c] and stock worth $20,000 to a museum. [d] That's $30,000, all to public charities, and she has a thank-you letter for each one. [e] On her tax return, she deducts $26,600. So what happened to the other $3,400? Part of it's in the toys, and part of it's a rule that's brand new. [title] In this video, you'll see what each kind of gift is worth, how much of it fits in one year, and what comes off the bottom. Then a storm hits, and we'll see how much of the damage comes off, too.

## What is the gift worth? (kinds)

```screen
# The museum's stock counts in full, and the toys do not
table What Ada gave | She paid | Worth | Counts
- @k1 Cash | | $5,000 | $5,000
- @k2 Toys from her shop | $2,000 | $5,000 | @k2b $2,000
- @k3 Stock she held for 3 years | $9,000 | $20,000 | @k3b $20,000
--- @why
# Ask what would happen if she sold it
flow
- @q Is it a long-term capital gain? | @no No > The smaller of cost and value
- @yes (end) Its value today
note @foot A private foundation is different ;; You usually get only your cost, unless it's publicly traded stock
```

First, how much is each gift worth? [k1] Cash is easy. [k2] The toys cost her $2,000, and they'd sell for $5,000. For these, she gets [k2b] only the $2,000. [k3] The stock cost her $9,000, and it's worth $20,000. [k3b] And here, she gets all $20,000, and nobody ever taxes the $11,000 that it went up. That looks unfair, so ask one question. [why] [q] If she sold it, would it be a long-term capital gain? [no] For the toys, no. They're inventory, so selling them makes ordinary income. Then you get the smaller number, what it cost or what it's worth. It's the same for anything that you've held for a year or less, and that includes stock. [yes] If the answer is yes, you get what it's worth today. But if you give a painting to a charity that won't use it in its work, you get only your cost. [foot] There's one more trap. If the gift goes to a private foundation, you usually get only your cost, unless it's stock that trades on an exchange.

## How much fits this year (limits)

```screen
# Each kind of gift has a ceiling
svg h=580
<g data-at="c1" data-fx="fade"><rect x="30" y="110" width="250" height="390" fill="var(--track)" /><rect x="30" y="110" width="250" height="4" fill="var(--quiet)" /></g>
<g data-at="c1"><text x="308" y="128" font-weight="500">$48,000</text><text class="ax" x="308" y="174">60% of AGI</text></g>
<g data-at="c1" data-fx="fade"><column x="30" y="459" width="250" height="41" class="green" /></g>
<text data-at="c1" x="308" y="478" font-weight="500" style="fill:var(--green-text)">$5,000</text>
<text x="30" y="558">Cash</text>
<g data-at="c2" data-fx="fade"><rect x="600" y="175" width="250" height="325" fill="var(--track)" /><rect x="600" y="175" width="250" height="4" fill="var(--quiet)" /></g>
<g data-at="c2"><text x="878" y="193" font-weight="500">$40,000</text><text class="ax" x="878" y="239">50% of AGI</text></g>
<g data-at="c2" data-fx="fade"><column x="600" y="484" width="250" height="16" class="green" /></g>
<text data-at="c2" x="878" y="478" font-weight="500" style="fill:var(--green-text)">$2,000</text>
<text x="600" y="558">Toys from her shop</text>
<g data-at="c3" data-fx="fade"><rect x="1170" y="305" width="250" height="195" fill="var(--track)" /><rect x="1170" y="305" width="250" height="4" fill="var(--quiet)" /></g>
<g data-at="c3"><text x="1448" y="323" font-weight="500">$24,000</text><text class="ax" x="1448" y="369">30% of AGI</text></g>
<g data-at="c3" data-fx="fade"><column x="1170" y="338" width="250" height="162" class="green" /></g>
<text data-at="c3" x="1448" y="440" font-weight="500" style="fill:var(--green-text)">$20,000</text>
<text x="1170" y="558">Stock held 3 years</text>
<rect x="0" y="500" width="1680" height="4" fill="var(--text)" />
--- @over
# A larger gift waits its turn
stack max=30000 If the stock were worth $30,000
- @fit green 24000 $24,000 ;; 2026
- @wait (hatch) 6000 $6,000 ;; Carried to later years, up to 5
```

Next, does it fit? Each kind of gift has a ceiling, and it's a percentage of AGI. Ada's AGI is $80,000. [c1] Cash to a public charity can go up to 60%, so that's $48,000. [c2] The toys can go up to 50%. [c3] And stock that you get full value for has the lowest ceiling, 30%, or $24,000. That's the price of the better deal. All three of hers fit. But what if the stock had gone up more, [over] and it was worth $30,000? [fit] Then $24,000 fits in 2026, [wait] and the rest isn't lost. She can use it in the next five years. When a question gives you a large gift of stock, check the 30% before you do anything else.

## The new floor (floor)

```screen
# From 2026, the first 0.5% does not count
bridge h=470 $
- @b1 (start) Cash | 5000
- @b2 Toys | +2000
- @b3 Stock | +20000
- @b4 0.5% floor | -400
- @b5 (total) Deduction | 26600
--- @non
# Without itemizing, a little still counts
table For 2026 | The most you can deduct
- @n1 Single | $1,000
- @n2 A joint return | $2,000
text @n3 Only ==@n3+0.6 cash==, and only to a public charity
```

Now add them up. [b1] $5,000 of cash, [b2] $2,000 for the toys, [b3] and $20,000 for the stock. That's $27,000. And here's the new rule. Starting in 2026, you lose the first part of your gifts, up to half a percent of AGI. [b4] For Ada, that's $400. [b5] So she deducts $26,600. And that explains the $3,400. It's $3,000 on the toys, and $400 for the floor. [non] There's another new rule, and it's for people who don't itemize. They used to get nothing. [n1] Now they can deduct up to $1,000, [n2] or $2,000 on a joint return, and there's no floor. [n3] But it has to be cash, and it has to go to a public charity. A bag of old clothes doesn't count here.

## Gifts that shrink (shrink)

```screen
# What did Gus really give?
table He says he gave | Counts
- @g1 A $300 ticket to a dinner ;; The meal is worth $90 | @g1b $210
- @g2 40 hours at the food bank ;; He earns $50 an hour | @g2b $0
- @g3 500 miles of driving for them ;; 14 cents a mile | @g3b $70
--- @proof
# A larger gift needs more proof
table If a gift is | You also need
- @p1 $250 or more | A letter from the charity
- @p2 Over $500, and not cash | Form 8283
- @p3 Over $5,000, and not cash | An appraisal ;; Not for stock that trades on an exchange
```

Ada's brother, Gus, gives in smaller ways. [g1] He paid $300 for a ticket to a charity dinner, and the meal was worth $90. You only get what you gave up, [g1b] so it's $210. [g2] He also gave 40 hours of his time, and he earns $50 an hour. That's worth $2,000 to somebody, [g2b] but on a tax return, time is worth nothing. [g3] His costs do count, though. He drove 500 miles for them, at 14 cents a mile, [g3b] and that's $70. [proof] And all of this needs proof. [p1] At $250, you need a letter from the charity. [p2] For things that aren't cash, there's a form once they're over $500, [p3] and an appraisal once they're over $5,000. Stock that trades on an exchange doesn't need the appraisal.

## Then a storm hits (storm)

```screen
# How much of the damage can Gus deduct?
[left 62]
table A tornado, in May 2027 | Amount
- @f1 What he paid for the house | $180,000
- @f2 Drop in its value | $60,000
- @f3 Insurance paid | $38,000
- @f4 His AGI for 2027 | $70,000
[right]
countdown
--- @work
# Four steps, always in this order
table | Gus
- @s1 The smaller of the drop and his basis | $60,000
- @s2 Less: insurance | (38,000)
- @s3 Less: $100 for each event | (100)
- @s4 Less: 10% of AGI | (7,000)
- (total) @s5 Deduction | $14,900
```

Now for the bad news. In May of 2027, a tornado hits Gus's house. Can he even deduct that? A personal loss counts only if it's from a disaster that the federal government declared, or, starting in 2026, certain ones that a state declared. A pipe that bursts doesn't count, and neither does a burglary. This one was declared, and Gus itemizes. [f1] He paid $180,000 for the house. [f2] It lost $60,000 of its value, [f3] and the insurance paid $38,000. [f4] His AGI is $70,000. There are two small amounts to take off at the end. One is $100, and the other is 10% of AGI. [stop] Stop the video here, and work it out. [pause 8] [work] There are four steps. [s1] Take the smaller of what it lost and what he paid. That's $60,000. [s2] Take off the insurance. [s3] Take off $100 for the storm. [s4] And take off 10% of his AGI, $7,000. [s5] He deducts $14,900.

## Last year's return (prior)

```screen
# He can move the loss back one year
columns h=520 $
- @y27 gray On his 2027 return | 14900
- @y26 green On his 2026 return | 17900
```

Gus doesn't have to wait for that. When it's a federal disaster, he can choose to put the loss on the return for the year before. It's as if the storm came in 2026. And that changes the math, because the 10% uses that year's AGI. [y27] In 2027, he made $70,000, so the floor was $7,000. [y26] In 2026, he made only $40,000, so the floor is $4,000, and he deducts $17,900. It's more money, and it comes sooner. One warning. For some big disasters through the end of 2026, a newer law is more generous, and the chapter covers it. So check the date of the storm.

## Gifts and storms (recap)

```screen
# Two more parts of Schedule A
recap
- @r1 What does a gift count for? | @r1 Value, if it's a long-term gain
- @r2 Does it fit this year? | @r2 60%, 50%, or 30% of AGI
- @r3 What comes off the bottom? | @r3 0.5% of AGI
- @r4 Is the storm a declared disaster? | @r4 If not, stop
- @r5 What comes off the loss? | @r5 Insurance, $100, and 10% of AGI
```

So here are both of them, the gift and the storm. [r1] For a gift, ask if selling it would be a long-term gain. If so, use its value. If not, use the smaller number. [r2] See if it fits, [r3] and take half a percent off the total. [r4] For a loss, make sure that it's a declared disaster. [r5] Then take off the insurance, $100, and 10% of AGI, in that order.

## Your turn (question)

Now try one from the book. Vera gives cash, and she gives stock, and she's itemizing. There's one small number in the question that decides everything, and it isn't a dollar amount. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Eight months is not long enough
[left 60]
table Vera's gifts | Counts
- @a Cash | $8,000
- @b Stock she held for 8 months | 14,000
- (total) @c Together | $22,000
- @d Less: 0.5% of $120,000 | (600)
- (total) @e Deduction | $21,400
[right]
answers
- @ok $21,400
- @x1 $22,000 ;; Skips the floor
- @x2 $22,400 ;; Adds $1,000 for people who don't itemize
- @x3 $27,400 ;; Uses the stock's value
```

The small number is eight months. She held the stock for less than a year, so selling it wouldn't be a long-term gain. [b] That means you use the smaller number, and it's the $14,000 she paid. [a] The cash counts in full. [c] That's $22,000, and it's well under her ceilings. [d] Then take off half a percent of her AGI, $600. [e] That leaves $21,400. [ok] [x1] If you got $22,000, you forgot the floor. [x2] $22,400 adds the $1,000 for people who don't itemize, and Vera does. [x3] And $27,400 uses what the stock is worth. If she'd waited four more months and a day, that would be right.

## Where to go next (outro)

So before you deduct a gift, ask what would happen if you sold it. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you work out somebody's itemized deductions. [next] In the next video, we'll look at a deduction that you get just for owning a business, and why two people with the same profit don't get the same amount. [date] See you there.
