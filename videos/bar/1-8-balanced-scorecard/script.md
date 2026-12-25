---
number: 1.8
title: The balanced scorecard: // training today, profit next year
subtitle: Profit is the last number to find out
bear: watering-can
question: MCQ-BAR-00046
---

## An easy way to save (hook)

```screen
# Here is an easy way to raise profit
[left 42]
image empty-class 4:3 ;; An empty training room at a security company: chairs stacked on the tables, a whiteboard half erased, and a coffee cup left on the windowsill
[right]
table If Sloth cuts training in half | First year
- @cut Training cost | ($200,000)
- @up Operating income | +$200,000
- @com Complaints so far | None
```

Imagine that you run Sloth Security. You watch the alarms in 10,000 homes, and it's December, and you'd like next year to look better. So here's an idea. Cut the training for your technicians in half. [cut] That saves $200,000. [up] So operating income goes up by $200,000, right away. [com] Nobody complains, and the owners are thrilled. If you only read the income statement, this was a great decision. So when would you find out that it wasn't? [title] In this video, we'll build a scorecard that would have told you, about a year before the profit does.

## Profit finds out last (late)

```screen
# Profit is the last to know
timeline 0..13 pad=160 w=330
- @m0 0 December ;; Training is cut
- @m1 6 June ;; More mistakes
- @m2 9 September ;; Customers leave
- @m3 13 Next year ;; Sales are down
- @lead span green 5..10 Other numbers move here
[left]
note @a1 A lagging number ;; Tells you what already happened
[right]
note @a2 A leading number ;; Moves first, so you can still fix it
```

Nearly everything you measured in FAR had a dollar sign on it. Those numbers matter, but they're slow. Here's what happens at Sloth. [m0] The training gets cut in December. By June, there are new technicians who don't know the system, [m1] and they make more mistakes. [m2] In September, the contracts come up for renewal, and some customers leave. [m3] And it isn't until the next year that the sales are gone. [a1] Profit is a lagging number. It tells you about something that already happened. [lead] But all this time, other numbers were moving. [a2] Those are leading numbers. They move first, while you can still do something. They just don't have dollar signs, so nobody was looking at them.

## Four levels (four)

```screen
# A scorecard has four levels
svg h=620
<path data-at="p" data-fx="rise" d="M60 511V424" stroke="var(--quiet)" stroke-width="5" />
<path data-at="c" data-fx="rise" d="M60 356V269" stroke="var(--quiet)" stroke-width="5" />
<path data-at="f" data-fx="rise" d="M60 201V114" stroke="var(--quiet)" stroke-width="5" />
<g data-at="l" data-fx="fade"><circle cx="60" cy="545" r="16" fill="var(--quiet)" /><text x="130" y="541" font-weight="500">Learning and growth</text><text x="130" y="587" class="ax">Can we keep improving?</text></g>
<g data-at="p" data-fx="fade"><circle cx="60" cy="390" r="16" fill="var(--quiet)" /><text x="130" y="386" font-weight="500">Internal process</text><text x="130" y="432" class="ax">What must we do well?</text></g>
<g data-at="c" data-fx="fade"><circle cx="60" cy="235" r="16" fill="var(--quiet)" /><text x="130" y="231" font-weight="500">Customer</text><text x="130" y="277" class="ax">How do customers see us?</text></g>
<g data-at="f" data-fx="fade"><circle cx="60" cy="80" r="16" fill="var(--quiet)" /><text x="130" y="76" font-weight="500">Financial</text><text x="130" y="122" class="ax">How do we look to owners?</text></g>
<text data-at="ml" data-fx="fade" x="900" y="557">Hours of training</text>
<text data-at="mp" data-fx="fade" x="900" y="402">Alarms handled wrong</text>
<text data-at="mc" data-fx="fade" x="900" y="247">Customers who stay</text>
<text data-at="mf" data-fx="fade" x="900" y="92">Return on equity</text>
```

Robert Kaplan and David Norton came up with a way to look at all of it together. It's called the balanced scorecard, and it asks four questions. Start at the bottom. [l] Learning and growth. Can we keep getting better? This one is about your people, and what they know. [ml] So you might count hours of training. [p] Next is internal process. What do we have to be good at? [mp] Sloth could count the alarms that it handled wrong. [c] Then the customer. How do they see us? [mc] Do they stay, or do they leave? [f] And at the top is financial. How do we look to our owners? [mf] That's where you find the numbers you already know, like return on equity. It's called balanced because you can't look at the top and skip the rest.

## Climb the levels (climb)

```screen
# Each level pushes on the one above it
svg h=620
<g data-at="t" data-fx="fade"><text x="1340" y="28" text-anchor="end" class="ax">Before</text><text x="1640" y="28" text-anchor="end" class="ax">After</text></g>
<path data-at="r" data-fx="rise" d="M60 511V424" stroke="var(--green)" stroke-width="5" />
<path data-at="k" data-fx="rise" d="M60 356V269" stroke="var(--green)" stroke-width="5" />
<path data-at="m" data-fx="rise" d="M60 201V114" stroke="var(--green)" stroke-width="5" />
<text x="130" y="557" class="ax">Learning and growth</text>
<circle cx="60" cy="545" r="16" fill="var(--track)" /><circle data-at="t" data-fx="fade" cx="60" cy="545" r="16" fill="var(--green)" />
<text x="130" y="402" class="ax">Internal process</text>
<circle cx="60" cy="390" r="16" fill="var(--track)" /><circle data-at="r" data-fx="fade" cx="60" cy="390" r="16" fill="var(--green)" />
<text x="130" y="247" class="ax">Customer</text>
<circle cx="60" cy="235" r="16" fill="var(--track)" /><circle data-at="k" data-fx="fade" cx="60" cy="235" r="16" fill="var(--green)" />
<text x="130" y="92" class="ax">Financial</text>
<circle cx="60" cy="80" r="16" fill="var(--track)" /><circle data-at="m" data-fx="fade" cx="60" cy="80" r="16" fill="var(--green)" />
<g data-at="t" data-fx="fade"><text x="600" y="557">Training, a technician</text><text x="1340" y="557" text-anchor="end" class="ax">40 hours</text><text x="1640" y="557" text-anchor="end" font-weight="500">20 hours</text></g>
<g data-at="r" data-fx="fade"><text x="600" y="402">Alarms handled wrong</text><text x="1340" y="402" text-anchor="end" class="ax">1%</text><text x="1640" y="402" text-anchor="end" font-weight="500">3%</text></g>
<g data-at="k" data-fx="fade"><text x="600" y="247">Customers who stay</text><text x="1340" y="247" text-anchor="end" class="ax">92%</text><text x="1640" y="247" text-anchor="end" font-weight="500">85%</text></g>
<g data-at="m" data-fx="fade"><text x="600" y="92">Sales next year</text><text x="1340" y="92" text-anchor="end" class="ax"></text><text x="1640" y="92" text-anchor="end" font-weight="500">$350,000 less</text></g>
```

The real use of it is that the levels are connected. So let's follow Sloth's decision up. [t] At the bottom, training goes from 40 hours a year to 20. [r] So one level up, 3 alarms in 100 are handled wrong, instead of 1. [k] Then the customers notice. 92% of them used to stay every year, and now it's 85. [m] And at the top, that's $350,000 of sales that Sloth doesn't have next year. So it saves $200,000 in the first year, and it loses $350,000 of sales in the next one. And look at the order. The damage starts at the bottom, and it reaches the money last. So if you want to know what next year's profit looks like, look at the bottom of this year's scorecard.

## Who really stayed? (stay)

```screen
# Do not count the new customers as loyal
bridge h=420
- @s1 (start) In January | 10,000
- @s2 Left | -1,500
- @s3 (total) green Stayed | 8,500
- @s4 New this year | +800
- @s5 (total) In December | 9,300
eq @e1 (9,300 - 800) ÷ 10,000 | @e2 **= 85%**
text @tr Not 9,300 ÷ 10,000: ==@tr2 the new ones were not there to stay==
```

Where did that 85% come from? This is a formula that the exam likes, so let's work it. [s1] Sloth starts the year with 10,000 customers, [s5] and ends it with 9,300. [s4] But 800 of those are new. [s3] So 8,500 of the original customers are still here, [s2] and 1,500 left. [e1] Take the ending customers, subtract the new ones, and divide by how many you started with. [e2] That's 85%. [tr] The trap is to divide 9,300 by 10,000, and get 93. [tr2] The new customers can't count as staying, because they weren't there in January. And the money? At 92%, 700 more customers would have stayed. Each one pays $500 a year, so that's the $350,000.

## Read the whole card (card)

```screen
# Only the profit met its target
table Sloth's scorecard | Target | Actual
- @c1 Operating income | $1,000,000 | @c1b $1,200,000
- @c2 Customers who stay | 90% | @c2b 85%
- @c3 Alarms handled wrong | 1% | @c3b 3%
- (hl@fix) @c4 Hours of training | 40 | @c4b 20
[left 48]
countdown Which one would you fix first?
[right]
note @g1! Look for signals that disagree ;; @g2! Then find where the trouble starts
```

So here's the card for the year of the cut, and this is how a question might show it to you. [c1] Operating income beat its target. [c1b] $1.2 million. [c2] Fewer customers stayed [c2b] than Sloth wanted. [c3] There were three times as many mistakes [c3b] as it allows. [c4] And training [c4b] was half of what it should be. Sloth can only fix one of these first. Which one would you pick? [stop] Stop the video here, and decide. [pause 8] [fix] It's the training. The other two won't get better until that does. When you see a scorecard on the exam, [g1] look for signals that don't agree. Very often, a good financial result is hiding something weak underneath it. [g2] Then go down the card, and look for where the trouble starts.

## Which level is it? (sort)

```screen
# Ask what the number is about
flow
- @q1 Is it a result for the owners? | @y1 Yes > Financial
- @q2 Is it what the customer sees? | @y2 Yes > Customer
- @q3 Is it how the work gets done? | @y3 Yes > Internal process
- @last (end) Your people and new ideas: learning and growth
```

One more skill. The exam gives you a measure, and asks which level it belongs to. So ask what it's about. [q1] Is it a result for the owners, like growth in free cash flow? [y1] That's financial. [q2] Is it something the customer sees? [y2] Then it's customer. [q3] Is it about how the work gets done, inside the building? A defect rate, or how long a step takes. [y3] That's internal process. [last] And if it's about your people, or new ideas, it's learning and growth. So employee turnover goes there, and so do patents. The hard ones are in the middle, because a good process gives a good result for the customer. So ask who's looking. The customer sees the result. Only you see the process behind it.

## Four questions (recap)

```screen
# What the scorecard is for
recap
- @r1 Financial | @r1b The result, and it comes last
- @r2 Customer | @r2b What they see, and if they stay
- @r3 Internal process | @r3b How well the work gets done
- @r4 Learning and growth | @r4b People and skills, and it comes first
- @r5 Customer retention | @r5b (End - new) ÷ start
```

So those are the four. [r1] Financial is the result, [r1b] and it comes last. [r2] Customer is [r2b] what they see, and if they stay. [r3] Internal process [r3b] is how well the work gets done. [r4] And learning and growth is people and skills, [r4b] where all of it starts. [r5] For retention, [r5b] take the new customers out before you divide.

## One from the book (question)

Now try one from the book. Polar wants to win grocery stores by filling their orders faster and more completely. You get four measures, and only one is about the internal process. Two of them are close, so ask who's looking. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Two of them are about speed
[left 50]
list plain
- @a1 Learning and growth ;; Training
- @a2 Internal process ;; Filling the order
- @a3 Customer ;; It arrives on time
- @a4 Financial ;; Revenue
[right]
answers
- @x1 Percentage of orders delivered on time ;; What the store sees
- @x2 Revenue from grocery chain customers ;; The result, in dollars
- @x3 Training hours per warehouse employee ;; Where it starts
- @ok Order fulfillment cycle time
```

All four of them are part of one story, so put them in order. [a1] Polar trains the people in its warehouse. [a2] So they fill an order in less time. [a3] So it gets to the store when it should. [a4] So the store buys more. [ok] The process is the second one, order fulfillment cycle time. That's a clock inside Polar's own warehouse. [x1] On-time delivery is the close one. But the store is the one that sees the truck, so it's customer. [x2] Revenue is financial, [x3] and training is learning and growth.

## Where to go next (outro)

Profit tells you how the company did. The other three tell you how it's going to do. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with a scorecard to sort and finish. That's the end of unit 1. [next] In the next video, we'll go inside the company and start with its costs. A freezer runs three times as long, and the electric bill doesn't even double. We'll find out why. [date] See you there.
