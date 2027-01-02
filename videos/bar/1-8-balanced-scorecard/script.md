---
number: 1.8
title: The balanced scorecard: // training today, profit next year
subtitle: Profit is the last number to find out
bear: watering-can
voice: Reece
spoken: shine
---

## An easy way to save (hook)

```screen
# How do you know if a company __@ti1 is doing well__?
[left 38]
image swot-compass-board 1:1 w=460
[right]
big @bs It can keep __@bs1* a balanced scorecard__
list plain
- @b1 A short list of __@b1b measures__
- @b2 Some are __@b2b in dollars__
- @b3 Most of them __@b3b are not__
--- @im
# Here is an easy way to __@ti2 raise profit__
[left 38]
image empty-chairs 1:1 w=440
[right]
text @im1 Sloth Security watches the alarms // in __@im2 10,000 homes__
table If it cuts training in half | First year
- @cut Training cost | __@cut1 ($200,000)__
- @up Operating income | ((@up1 +$200,000))
- @com Complaints so far | __@com1=yellow None__
text @gd It looks like __@gd1 a great decision__
```

How do you know if a company [ti1] is doing well? You could look at its profit. But profit leaves a lot out. [bs] So many companies also keep [bs1] a balanced scorecard. [b1] It's a short list of [b1b] measures that shows how the whole company is doing. [b2] Some of them are [b2b] in dollars, [b3] and most of them [b3b] aren't. [im] Now imagine that you run Sloth Security. [im1] You watch the alarms in [im2] 10,000 homes, and it's December, and you'd like [ti2] next year to look better. So here's an idea. Cut the training for your technicians in half. [cut] That saves [cut1] $200,000. [up] So operating income goes up by [up1] $200,000, right away. [com] And nobody [com1] complains. If you only read the income statement, [gd] this was [gd1] a great decision. So when would you find out that it wasn't? [title] In this video, we'll see why [late] profit finds out last. We'll go through [four] the four levels of a scorecard, and see how [climb] each one pushes on the next. Then we'll work out [stay recommend] two numbers about customers, [card] read a whole scorecard, and [sort] decide which level a measure belongs to.

## Profit finds out last (late)

```screen
# Profit is __@ti1=yellow the last to know__
timeline 0..13 pad=160 w=330
- @m0 0 December ;; Training is cut
- @m1 6 June ;; __@m1b More mistakes__
- @m2 9 September ;; __@m2b Customers leave__
- @m3 13 Next year ;; __@m3b Sales are down__
text @fa Most numbers from FAR __@fa1=yellow are slow__
--- @lag
# Profit is __@ti2* a lagging measure__
[left 38]
image dashboard-inspector 1:1 w=460
[right]
list plain
- @a1 It tells you about something // that __@a1b* already happened__
- @a2 When it drops, __@a2b=yellow it is late to fix it__
--- @ld
# But other numbers __@ti3 were moving all year__
timeline 0..13 pad=160 w=330
- 0 December ;; Training is cut
- 6 June ;; __@lm More mistakes__
- 9 September ;; __@lc Customers leave__
- 13 Next year ;; Sales are down
- @lead span green 5..10 Leading measures move here
list plain
- @l1 A __@l1b* leading measure__ moves first, // while you __@l2* can still do something__
- @l3 __@l3=yellow Nobody was looking__ at them
```

Nearly everything you measured in FAR [fa] had a dollar sign on it. Those numbers matter, [fa1] but they're slow. Here's what happens at Sloth. [m0] The training gets cut in December. By June, there are new technicians who don't know the system, and [m1] they make [m1b] more mistakes. [m2] In September, it's time for customers to sign up again, and [m2b] some of them leave. [m3] And it isn't until the next year that [m3b] the sales are gone. So profit is [ti1] the last to know. [lag] There's a name for a number like that. It's [ti2] a lagging measure. [a1] It tells you about something that [a1b] already happened. [a2] By the time it drops, it's [a2b] late to fix the problem. [ld] But all this time, [ti3] other numbers were moving. [lead] There were [lm] the mistakes, and then there were [lc] the customers who left. [l1] Those are [l1b] leading measures. They move first, [l2] while you can still do something. They just didn't have dollar signs, so [l3] nobody was looking at them.

## Four levels (four)

```screen
# A scorecard asks __@ti1 four questions__
svg h=620
<path data-at="p" data-fx="rise" d="M60 511V424" stroke="var(--quiet)" stroke-width="5" />
<path data-at="c" data-fx="rise" d="M60 356V269" stroke="var(--quiet)" stroke-width="5" />
<path data-at="f" data-fx="rise" d="M60 201V114" stroke="var(--quiet)" stroke-width="5" />
<g data-at="l" data-fx="fade"><circle cx="60" cy="545" r="16" fill="var(--quiet)" /></g><text data-at="l" x="130" y="541" font-weight="500" hl="l">Learning and growth</text><text data-at="l1" x="130" y="587" class="ax">Can we keep getting better?</text>
<g data-at="p" data-fx="fade"><circle cx="60" cy="390" r="16" fill="var(--quiet)" /></g><text data-at="p" x="130" y="386" font-weight="500" hl="p">Internal process</text><text data-at="p1" x="130" y="432" class="ax">What do we have to be good at?</text>
<g data-at="c" data-fx="fade"><circle cx="60" cy="235" r="16" fill="var(--quiet)" /></g><text data-at="c" x="130" y="231" font-weight="500" hl="c">Customer</text><text data-at="c1" x="130" y="277" class="ax">How do customers see us?</text>
<g data-at="f" data-fx="fade"><circle cx="60" cy="80" r="16" fill="var(--quiet)" /></g><text data-at="f" x="130" y="76" font-weight="500" hl="f">Financial</text><text data-at="f1" x="130" y="122" class="ax">How do we look to our owners?</text>
<text data-at="ml" x="900" y="561" hl="ml">Hours of training</text>
<text data-at="mp" x="900" y="406" hl="mp">Alarms handled wrong</text>
<text data-at="mc" x="900" y="251" hl="mc">Customers who stay</text>
<text data-at="mf" x="900" y="96" hl="mf">Return on equity</text>
small @kn From Robert Kaplan and David Norton. The exam calls each level __@pv1* a perspective__
--- @bal
# Why is it called __@ti2 balanced__?
[left 38]
image scale 1:1 w=440
[right]
list
- (x@bl1) @bl1 Watch the financial level, // and __@bl1b=yellow skip the rest__
- (v@bl2) @bl2 Give __@bl2b* all four__ some attention
--- @goal
# Each measure needs __@ti3 a target and a plan__
table Sloth Security | Learning and growth
- @go1 The goal | @go1 Technicians who know the system
- @go2 The measure | @go2 __@go2b Hours of training__
- @go3 The target | @go3 __@go3b 40 hours a year__
- @go4 The plan | @go4 __@go4b A class every quarter__
```

[kn] Robert Kaplan and David Norton came up with a way to look at all of it together. That's the balanced scorecard, and it asks [ti1] four questions. Each one is a level, and the exam calls it [pv1] a perspective. Start at the bottom. [l] Learning and growth. [l1] Can we keep getting better? This one is about your people, and what they know. [ml] So you might count hours of training. [p] Next is internal process. [p1] What do we have to be good at? [mp] Sloth could count the alarms that it handled wrong. [c] Then there's the customer. [c1] How do they see us? [mc] Do they stay, or do they leave? [f] And at the top is financial. [f1] How do we look to our owners? [mf] That's where you find the numbers that you already know, like return on equity. [bal] So why is it called [ti2] balanced? Because it's easy [bl1] to watch the money, and [bl1b] skip the rest. [bl2] The card gives [bl2b] all four of them a place. [goal] And a measure isn't enough on its own. It needs [ti3] a target and a plan. [go1] Say that the goal is technicians who know the system. [go2] The measure is [go2b] hours of training. [go3] The target could be [go3b] 40 hours a year. [go4] And the plan is how you'll get there, such as [go4b] a class every quarter.

## Climb the levels (climb)

```screen
# Each level __@ti1 pushes on the one above it__
svg h=620
<g data-at="t" data-fx="fade"><text x="1260" y="28" text-anchor="end" class="ax">Before</text><text x="1540" y="28" text-anchor="end" class="ax">After</text></g>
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
<text data-at="t" x="600" y="557">Training, a technician</text><text data-at="t" x="1260" y="557" text-anchor="end" class="ax">40 hours</text><text data-at="t1" x="1540" y="557" text-anchor="end" font-weight="500" ring="t1=black">20 hours</text>
<text data-at="r" x="600" y="402">Alarms handled wrong</text><text data-at="r" x="1260" y="402" text-anchor="end" class="ax">1%</text><text data-at="r" x="1540" y="402" text-anchor="end" font-weight="500" ring="r1=black">3%</text>
<text data-at="k" x="600" y="247">Customers who stay</text><text data-at="k1" x="1260" y="247" text-anchor="end" class="ax">92%</text><text data-at="k2" x="1540" y="247" text-anchor="end" font-weight="500" ring="k2=black">85%</text>
<text data-at="m" x="600" y="92">Sales next year</text><text data-at="m1" x="1540" y="92" text-anchor="end" font-weight="500" ring="m1">$350,000 less</text>
--- @two
# It saves money first, and __@ti2=yellow loses sales later__
columns h=430 $
- @v1 green Training saved // in the first year | ((@v1b=black 200000))
- @v2 gray Sales lost // in the next year | ((@v2b=black 350000))
text @v3 And the customers who left // __@v3b* are gone the year after, too__
--- @bot
# The damage __@ti3 starts at the bottom__
[left 38]
image dominoes 1:1 w=480
[right]
list plain
- @o1 It reaches the money __@o1b=yellow last__
- @o2 For next year's profit, look at // __@o2b* the bottom of this year's card__
- @o3 Check the chain __@o3b every year__
small @o4 More training, and no fewer mistakes? // Then something in the chain __@o4b=yellow is wrong__
```

The real use of a scorecard is that the levels are connected. [ti1] Each one pushes on the one above it. So let's follow Sloth's decision up. [t] At the bottom, training goes from 40 hours a year [t1] to 20. [r] So one level up, [r1] 3 alarms in 100 are handled wrong, instead of 1. [k] Then the customers notice. [k1] 92% of them used to stay every year, [k2] and now it's 85. [m] And at the top, that's [m1] $350,000 of sales that Sloth doesn't have next year. [two] So it saves [v1] [v1b] $200,000 in the first year, [ti2] and it loses [v2] [v2b] $350,000 of sales in the next one. [v3] And those customers [v3b] won't be there the year after, either. [bot] Look at the order. The damage [ti3] starts at the bottom, and [o1] it reaches the money [o1b] last. [o2] So if you want to know what next year's profit looks like, look at [o2b] the bottom of this year's scorecard. [o3] One warning, though. The chain is only what management expects, so check it [o3b] every year. [o4] If training goes up, and the mistakes don't go down, then something in the chain [o4b] is wrong.

## Who really stayed? (stay)

```screen
# How many of the customers __@ti1 stayed__?
bridge h=430
- @s1 (start) In January | ((@s1b=black 10,000))
- @s2 Left | ((@s2b=black -1,500))
- @s3 (total) green Stayed | ((@s3b 8,500))
- @s4 New this year | ((@s4b=black +800))
- @s5 (total) In December | ((@s5b=black 9,300))
--- @ret
# This is __@ti2* the retention rate__
[left 38]
image customer-cards 1:1 w=400
[right]
eq @e1 9,300 | @e2 - 800 | @e3 = ((@e3b=black 8,500))
eq @e4 8,500 ÷ 10,000 | @e5 = ((@e5b 85%))
text @e6 (Customers at the end, __@e6b minus new ones__) // ÷ customers __@e6c at the start__
--- @trp
# The trap is to __@ti3=yellow forget the new customers__
list
- (x@tr) @tr 9,300 ÷ 10,000 = __@tr1=yellow 93%__ ;; @tr2 The new ones were not there in January
- (v@tr3) @tr3 8,500 ÷ 10,000 = __@tr3b* 85%__ ;; @tr3 Only the customers who stayed
--- @mon
# What did it cost? __@ti4 7 points of 10,000__
table Customers who stayed | Out of 10,000
- @d1 At 92% | __@d1b 9,200__
- @d2 At 85% | __@d2b (8,500)__
- @d3 (total) Customers lost | @d3 ((@d3b=black 700))
- @d4 Sales at $500 a year each | @d4 ((@d4b $350,000))
```

Where did that 85% come from? It's a formula that the exam likes, so let's work it out. [s1] Sloth starts the year with [s1b] 10,000 customers, and [s5] ends it with [s5b] 9,300. [s4] But [s4b] 800 of those are new. So [ti1] how many of the old ones stayed? [s2] [s2b] 1,500 of them left, [s3] and [s3b] 8,500 are still here. [ret] That's [ti2] the retention rate. [e1] You take the customers at the end, 9,300. [e2] You subtract the 800 new ones, [e3] and that gives you [e3b] the same 8,500. [e4] Then you divide by the 10,000 that you started with, [e5] and it's [e5b] 85%. [e6] So remember to [e6b] take out the new ones, and divide by the number [e6c] at the start. [trp] The trap is to [ti3] forget about them. [tr] If you divide 9,300 by 10,000, you get [tr1] 93. [tr2] But the new customers can't count as staying, because they weren't there in January. [tr3] The answer is [tr3b] 85. [mon] And what did it cost? [d1] At 92%, [d1b] 9,200 customers would have stayed. [d2] Only [d2b] 8,500 did. [d3] So that's [ti4] [d3b] 700 more who left. [d4] Each of them pays $500 a year, and that's the [d4b] $350,000.

## Would they recommend it? (recommend)

```screen
# Another measure: the __@ti1* net promoter score__
[left 34]
image phonecall 1:1 w=400
[right]
big @n0 "Would you recommend us?" ;; From 0 to 10
list plain
- @n1 9 or 10: __@n1b* a promoter__
- @n2 7 or 8: __@n2b a passive__
- @n3 0 to 6: __@n3b=yellow* a detractor__
--- @sco
# Subtract __@ti2 the unhappy from the happy__
table 200 customers answered | Customers | Percent
- @z1 Promoters | 110 | @z1b __@z1c 55%__
- @z2 Passives | 50 | @z2b 25%
- @z3 Detractors | 40 | @z3b __@z3c 20%__
eq @z4 55 | @z5 - 20 | @z6 = ((@z6b 35))
text @z7 The passives are not subtracted, // but they are __@z7b* in the total of 200__
```

Retention tells you who stayed. There's another measure that asks how they feel, and it's called [ti1] the net promoter score. [n0] You ask each customer one thing. From 0 to 10, how likely are you to recommend us? [n1] A 9 or a 10 is [n1b] a promoter, somebody who'd tell a friend. [n3] Anything from 0 to 6 is [n3b] a detractor. They might tell a friend, too, but not what you'd like. [n2] And a 7 or an 8 is [n2b] a passive. They're happy enough, but they don't talk about it, so they only count in the total. [sco] Say that 200 customers answer. [z1] 110 of them are promoters, [z1b] and that's [z1c] 55%. [z3] 40 are detractors, [z3b] and that's [z3c] 20%. [z2] [z2b] The other 50 are passives. [z4] Now [ti2] subtract. 55, [z5] less 20, [z6] is a score of [z6b] 35. [z7] The passives aren't subtracted, but they're [z7b] in the total, so they make both of the percentages smaller.

## Read the whole card (card)

```screen
# Only __@ti1=yellow the profit__ met its target
table Sloth Security | Target | Actual
- @c1 Operating income | $1,000,000 | @c1b ((@c1c=black $1,200,000))
- @c2 Customers who stay | 90% | @c2b __@c2c=yellow* 85%__
- @c3 Alarms handled wrong | 1% | @c3b __@c3c=yellow* 3%__
- @c4 Hours of training | 40 | @c4b __@c4c=yellow* 20__
--- @sig
# Look for __@ti2* signals that disagree__
[left 38]
image alarm-watch 1:1 w=460
[right]
list
- (v@g1) @g1 The profit looks good
- (x@g2) @g2 The other three __@g2b do not__
text @g3 A good result can __@g3b=yellow* hide something weak__
--- @fix
# Then find __@ti3 where the trouble starts__
[left 38]
image staff-class 1:1 w=460
[right]
list numbers
- @h1 Operating income ;; Fine for now
- @h2 Customers who stay ;; They leave because of __@h2b the mistakes__
- @h3 Alarms handled wrong ;; They come from __@h3b too little training__
- @h4 __@h4b* Hours of training__ ;; __@h4c* Fix this first__
```

So here's the card for the year of the cut, and a question might show you one like it. [c1] Operating income [ti1] beat its target. [c1b] It was [c1c] $1.2 million. [c2] Sloth wanted 90% of its customers to stay, [c2b] and only [c2c] 85 did. [c3] There were [c3b] [c3c] three times as many mistakes as it allows. [c4] And training was [c4b] [c4c] half of what it should be. [sig] When you see a scorecard on the exam, look for [ti2] signals that don't agree. [g1] Here, the profit looks good, [g2] and the other three [g2b] don't. [g3] Very often, a good financial result is [g3b] hiding something weak underneath it. [fix] Then go down the card, and look for [ti3] where the trouble starts. [h1] The profit is fine for now. [h2] Customers are leaving, because of [h2b] the mistakes. [h3] There are mistakes, because nobody had [h3b] enough training. [h4] So [h4b] the training is what Sloth [h4c] should fix first. The other two won't get better until it does.

## Which level is it? (sort)

```screen
# Ask __@ti1 what the measure is about__
fork
- @q1 Is it a result for the owners? | @y1 Yes > __@y1b Financial__
- (no) @q2 Is it what the customer sees? | @y2 Yes > __@y2b Customer__
- (no) @q3 Is it how the work gets done? | @y3 Yes > __@y3b Internal process__
- (end) @last __@last1* Learning and growth__: people and new ideas
--- @ex
# Here is one measure __@ti2 for each of them__
table Measure | Level
- @x1 Growth in free cash flow | @x1 __@x1b Financial__
- @x2 Market share | @x2 __@x2b Customer__
- @x3 Defect rate | @x3 __@x3b Internal process__
- @x4 Employee turnover, or patents filed | @x4 __@x4b Learning and growth__
--- @hard
# The hard ones: __@ti3 who is looking__?
buckets h=230
- @w1 ![delivery-truck] The customer sees it
  - @w1b On-time delivery
  - @w1c That is __@w1d* customer__
- @w2 ![bike-packer] Only the company sees it
  - @w2b Time to fill an order
  - @w2c That is __@w2d* internal process__
```

There's one more skill. The exam can name a measure, and ask which level it belongs to. So ask [ti1] what it's about. [q1] Is it a result for the owners? [y1] [y1b] That's financial. [q2] Is it something that the customer sees? [y2] [y2b] Then it's customer. [q3] Is it about how the work gets done, inside the building? [y3] [y3b] That's internal process. [last] And if it's about your people, or new ideas, it's [last1] learning and growth. [ex] Let's try [ti2] a few. [x1] Growth in free cash flow is [x1b] financial. [x2] Market share is [x2b] customer. [x3] A defect rate is [x3b] internal process. [x4] And employee turnover is [x4b] learning and growth. So are patents, because they come from new ideas. [hard] The hard ones are in the middle, because a good process gives the customer a good result. So ask [ti3] who's looking. [w1] [w1b] The customer sees if the delivery comes on time, [w1c] so that's [w1d] customer. [w2] But only the company sees [w2b] how long it took to fill the order. [w2c] That's [w2d] internal process.

## Four questions (recap)

```screen
# What the scorecard is for
recap
- @r1 :landmark: Financial | @r1b The result, and __@r1c* it comes last__
- @r2 :users: Customer | @r2b What they see, and __@r2c* if they stay__
- @r3 :settings: Internal process | @r3b __@r3c* How well__ the work gets done
- @r4 :graduation-cap: Learning and growth | @r4b People and skills, __@r4c* where it starts__
- @r5 :repeat: Retention rate | @r5b __@r5c* (End - new)__ ÷ start
- @r6 :thumbs-up: Net promoter score | @r6b __@r6c* Promoters - detractors__, in percent
```

So those are the four. [r1] Financial is the result, [r1b] and [r1c] it comes last. [r2] Customer is [r2b] what they see, and [r2c] if they stay. [r3] Internal process [r3b] is [r3c] how well the work gets done. [r4] And learning and growth is [r4b] people and skills, [r4c] where all of it starts. [r5] For retention, [r5b] [r5c] take the new customers out before you divide. [r6] And for the net promoter score, [r6b] take the percent who are promoters, [r6c] and subtract the percent who are detractors.

## Where to go next (outro)

[links] Profit tells you how the company did. The other three levels tell you how it's going to do. [next] In the next video, we'll look at charts. A company's numbers can be right, and the picture of them can still fool you. We'll see how that happens, and how to check the data behind it.
