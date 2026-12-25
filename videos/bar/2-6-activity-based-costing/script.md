---
number: 2.6
title: Activity-based costing: // the product that was losing money
subtitle: One rate for everything can hide a loss
bear: bicycle
question: MCQ-BAR-00107
---

## The star of the lineup (hook)

```screen
# Which bike should Panda push?
[left 42]
image bikes 4:3 ;; A bicycle factory with a long line of plain city bikes on one side, and a mechanic resetting a machine for a single racing bike on the other
[right]
table For one bike | City | Racing
- @p Price | $200 | $400
- @m Materials and labor | (130) | (250)
- @o Overhead | (60) | (60)
- (total) @r Profit | $10 | $90
```

Panda Industries makes two bikes. [p] The City bike sells for $200, and the Racing bike for $400. [m] Take off the materials and the labor, [o] and then $60 of overhead for each one. [r] The City bike makes $10. The Racing bike makes $90. So Panda should sell more racing bikes, right? Every salesperson thinks so. But that $60 isn't true for either bike, and Panda is really losing money on every racing bike that goes out the door. [title] In this video, we'll find out where the overhead really goes, and we'll watch that $90 disappear.

## One rate for everything (rate)

```screen
# Each bike takes an hour, so each one gets $60
eq @e1 $600,000 of overhead | @e2 ÷ 10,000 labor hours | @e3 **= $60**
table  | City | Racing
- @b1 Bikes | 9,000 | 1,000
- @b2 Labor hours, one each | 9,000 | 1,000
- (hl) @b3 Share of the overhead | 90% | 10%
```

Where did the $60 come from? [e1] Panda has $600,000 of overhead in a year. [b1] It makes 9,000 City bikes and 1,000 Racing bikes, [b2] and each one takes an hour of labor. [e2] So it divides by 10,000 hours, [e3] and gets $60 an hour. That's the kind of rate we built in the job costing video. [b3] The City bikes get 90% of the overhead, because they have 90% of the hours. But that takes something for granted. It says that every dollar of overhead goes up when somebody works another hour. Does it?

## One setup (setup)

```screen
# A setup costs $2,000, however many bikes follow
svg h=500
<g data-at="r1" data-fx="fade"><text x="0" y="44" font-weight="500">City bike</text><text x="0" y="92" class="ax">One run</text><icon name="wrench" x="400" y="10" size="80" /></g>
<g data-at="r2" data-fx="fade"><bar x="480" y="12" width="1200" class="gray" /></g>
<g data-at="r2" data-fx="fade"><text x="480" y="142" class="ax">450 bikes</text></g>
<g data-at="r3" data-fx="fade"><text x="480" y="190" font-weight="500">$2,000 ÷ 450 = about $4 a bike</text></g>
<g data-at="q1" data-fx="fade"><text x="0" y="314" font-weight="500">Racing bike</text><text x="0" y="362" class="ax">One run</text><icon name="wrench" x="400" y="280" size="80" /></g>
<g data-at="q2" data-fx="fade"><rect x="480" y="282" width="45" height="76" fill="var(--tint)" /><rect x="480" y="282" width="45" height="5" fill="var(--green)" /></g>
<g data-at="q2" data-fx="fade"><text x="480" y="412" class="ax">About 17 bikes</text></g>
<g data-at="q3" data-fx="fade"><text x="480" y="460" font-weight="500">$2,000 ÷ 17 = about $120 a bike</text></g>
```

Let's look at one piece of it. Before each run, somebody has to set up the machines. That costs $2,000, and it doesn't matter how many bikes come after it. [r1] The City bike is made in long runs. One setup, [r2] and then 450 bikes. [r3] That's about $4 a bike. [q1] The Racing bike is made to order, a few at a time. It needs the same setup, [q2] and then there are about 17 bikes. [q3] So each of those carries about $120. That's $120 for the setups alone, and Panda was charging it $60 for everything. An hour of labor can't tell you that, because the hour isn't what causes the cost.

## Follow the activity (pools)

```screen
# Each pool gets a driver of its own
table Activity | Cost | Driver | Rate
- @p1 Machining | $200,000 | 10,000 machine hours | $20
- @p2 Setups | 160,000 | 80 setups | $2,000
- @p3 Moving materials | 120,000 | 1,200 moves | $100
- @p4 Design changes | 120,000 | 60 changes | $2,000
- (total) @p5 Total | $600,000 | |
```

So let's take the $600,000 apart. Activity-based costing asks what people were doing when they spent it, and it puts the cost of each activity in a pool. Then each pool gets its own cost driver. That's whatever makes the cost go up. [p1] The machines cost $200,000, and they're driven by machine hours. [p2] Setups are driven by the number of setups. There were 80, and that's where the $2,000 comes from. [p3] Moving materials around costs $100 a move. [p4] And the engineers spend $2,000 every time they change a design. [p5] It's the same $600,000. We've only sorted it.

## Who used what? (share)

```screen
# The Racing bike's share of each driver
svg h=600
<g data-at="s0" data-fx="fade"><text x="0" y="58" font-weight="500">Labor hours</text><rect x="360" y="8" width="1140" height="72" fill="var(--track)" /></g><g data-at="s0+0.4" data-fx="fade"><rect x="360" y="8" width="114" height="72" fill="var(--tint)" /><rect x="469" y="8" width="5" height="72" fill="var(--green)" /><text x="1680" y="58" text-anchor="end" font-weight="500">10%</text></g>
<g data-at="s1" data-fx="fade"><text x="0" y="178" font-weight="500">Machine hours</text><rect x="360" y="128" width="1140" height="72" fill="var(--track)" /></g><g data-at="s1+0.4" data-fx="fade"><rect x="360" y="128" width="114" height="72" fill="var(--tint)" /><rect x="469" y="128" width="5" height="72" fill="var(--green)" /><text x="1680" y="178" text-anchor="end" font-weight="500">10%</text></g>
<g data-at="s2" data-fx="fade"><text x="0" y="298" font-weight="500">Setups</text><rect x="360" y="248" width="1140" height="72" fill="var(--track)" /></g><g data-at="s2+0.4" data-fx="fade"><rect x="360" y="248" width="855" height="72" fill="var(--tint)" /><rect x="1210" y="248" width="5" height="72" fill="var(--green)" /><text x="1680" y="298" text-anchor="end" font-weight="500">75%</text></g>
<g data-at="s3" data-fx="fade"><text x="0" y="418" font-weight="500">Material moves</text><rect x="360" y="368" width="1140" height="72" fill="var(--track)" /></g><g data-at="s3+0.4" data-fx="fade"><rect x="360" y="368" width="285" height="72" fill="var(--tint)" /><rect x="640" y="368" width="5" height="72" fill="var(--green)" /><text x="1680" y="418" text-anchor="end" font-weight="500">25%</text></g>
<g data-at="s4" data-fx="fade"><text x="0" y="538" font-weight="500">Design changes</text><rect x="360" y="488" width="1140" height="72" fill="var(--track)" /></g><g data-at="s4+0.4" data-fx="fade"><rect x="360" y="488" width="665" height="72" fill="var(--tint)" /><rect x="1020" y="488" width="5" height="72" fill="var(--green)" /><text x="1680" y="538" text-anchor="end" font-weight="500">58%</text></g>
```

Now ask how much of each activity the Racing bike used. [s0] It has 10% of the labor hours, so that's the share of overhead it was getting. [s1] It has 10% of the machine hours, too, so for the machining, the old rate wasn't bad. [s2] But look at the setups. 60 out of 80. That's 75%, for a tenth of the bikes. [s3] It takes a quarter of the material moves, [s4] and more than half of the design changes, because racers always want something new. So a rate based on hours sent most of those costs to the City bike, and the City bike didn't cause them.

## Your turn (try)

```screen
# What does one Racing bike cost Panda in overhead?
[left 60]
table tight For 1,000 bikes | Used | Overhead
- @t1 Machining, $20 | 1,000 | $20,000
- @t2 Setups, $2,000 | 60 | 120,000
- @t3 Moves, $100 | 300 | @u3! 30,000
- @t4 Design, $2,000 | 35 | @u4! 70,000
- (total) @u5! Total | | $240,000
[right]
countdown Finish the last two, and divide
```

Let's work out the Racing bike, and I'll leave the end of it to you. [t1] 1,000 machine hours, at $20, is $20,000. [t2] 60 setups, at $2,000, is $120,000. [t3] Then there are 300 moves, [t4] and 35 design changes. How much is that in total, and how much is it for each of the 1,000 bikes? [stop] Stop the video here, and work it out. [pause 8] [u3] The moves are $30,000. [u4] The design changes are $70,000. [u5] So the total is $240,000, and that's $240 for each bike. It had been getting $60. The other $360,000 belongs to the City bikes. Spread that over 9,000, and it's $40 each.

## The profit disappears (reveal)

```screen
# Profit on one bike, before and after
svg h=600
<g data-at="b0" data-fx="fade"><rect x="120" y="228" width="230" height="22" fill="var(--track)" /><rect x="120" y="228" width="230" height="5" fill="var(--quiet)" /><text x="235" y="210" text-anchor="middle" font-weight="500">$10</text></g>
<g data-at="b1" data-fx="fade"><rect x="420" y="184" width="230" height="66" fill="var(--track)" /><rect x="420" y="184" width="230" height="5" fill="var(--quiet)" /><text x="535" y="166" text-anchor="middle" font-weight="500">$30</text></g>
<g data-at="b0" data-fx="fade"><rect x="1030" y="52" width="230" height="198" fill="var(--track)" /><rect x="1030" y="52" width="230" height="5" fill="var(--quiet)" /><text x="1145" y="34" text-anchor="middle" font-weight="500">$90</text></g>
<g data-at="b2" data-fx="fade"><rect x="1330" y="250" width="230" height="198" fill="var(--tint)" /><rect x="1330" y="443" width="230" height="5" fill="var(--green)" /><text x="1445" y="494" text-anchor="middle" font-weight="500">-$90</text></g>
<path d="M60 250H1620" stroke="var(--text)" stroke-width="3" />
<text x="235" y="300" text-anchor="middle" class="ax">One rate</text><text x="535" y="300" text-anchor="middle" class="ax">By activity</text><text x="1145" y="300" text-anchor="middle" class="ax">One rate</text><text x="1445" y="228" text-anchor="middle" class="ax">By activity</text>
<text x="385" y="570" text-anchor="middle" font-weight="500">City bike</text><text x="1295" y="570" text-anchor="middle" font-weight="500">Racing bike</text>
```

So let's do the profit again. [b0] With one rate, it was $10 on a City bike, and $90 on a Racing bike. [b1] Now the City bike has only $40 of overhead, so it makes $30. That's three times what Panda thought. [b2] And the Racing bike? $400, less $250, less $240. It loses $90, every time. Panda's total profit is the same $180,000 either way. We didn't find any new money. We found out who was making it. And that's how it usually goes. A single rate charges too much to the product with high volume, and too little to the one made in small batches. A company that doesn't know this loses its simple business to cheaper competitors, and it wins all the special orders that nobody else wants.

## Four levels of cost (levels)

```screen
# What would make this cost go up?
table One more... | Level | Example
- @l1 Unit | Unit-level | Power for the machines
- @l2 Batch | Batch-level | Setups, moving materials
- @l3 Product line | Product-sustaining | Engineering design
- @l4 Factory | Facility-level | Rent, the plant manager
```

The exam likes to ask what kind of cost something is, so here's a way to sort them. Ask what you'd need one more of to make the cost go up. [l1] One more bike needs more power for the machines. That's unit-level. [l2] One more batch needs a setup, and somebody to move the materials, whether it's 17 bikes or 450. That's batch-level. [l3] One more product line needs its own design. That's product-sustaining. [l4] And some costs are there for the whole factory, like the rent, and the plant manager. That's facility-level. There's no good driver for those, so many companies don't push them down to the products at all.

## Before you drop it (care)

```screen
# A loss on paper is a question, not an order
[left 50]
note @c1 Raise the price ;; Or charge for each setup
note @c2 Run bigger batches ;; Half the setups, half the cost to explain
[right]
note @c3 Drop it only if the cost goes too ;; A setup crew on salary still gets paid
note @c4 ABC has a cost of its own ;; Worth it when products differ and overhead is large
```

So should Panda stop making the Racing bike? Not yet. [c1] It could raise the price. [c2] It could make the bikes in bigger batches, and need fewer setups. That's the best thing about this kind of costing. It shows you what to work on. [c3] And before it drops anything, Panda has to ask which costs would really go away. If the people who do the setups are on a salary, they'll still be there next month. [c4] Activity-based costing takes a lot of work to keep up, too. It pays off when overhead is large and the products are very different. If a company makes only one product, it doesn't tell you anything new.

## How it works (recap)

```screen
# From one rate to many
recap
- @r1 Sort the overhead | @r1b One pool for each activity
- @r2 Pick a driver | @r2b What makes the cost go up
- @r3 Find each rate | @r3b Pool ÷ total driver
- @r4 Assign it | @r4b Rate × what the product used
- @r5 Small batches | @r5b Usually cost more than they show
```

Here's the whole method. [r1] Sort the overhead [r1b] into a pool for each activity. [r2] Pick a driver, [r2b] which is whatever makes that cost go up. [r3] Divide, [r3b] to get a rate for each pool. [r4] And charge each product [r4b] for what it really used. [r5] When you're done, the products in small batches [r5b] will usually cost more than anybody thought.

## One from the book (question)

Here's one from the book. Grizzly Industries wants a pool for costs that depend on the number of batches, and not on how many units are in them. So try each choice, and ask what you'd need one more of to make it go up. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which one happens once for each batch?
answers
- @x1 Running the machines that shape each unit ;; Unit-level: one more unit, more machine time
- @ok Setting up the machines before each run
- @x2 Maintaining the design of each product line ;; Product-sustaining: one more line
- @x3 Insuring and heating the factory building ;; Facility-level: there for the whole plant
```

[ok] It's setting up the machines. You do it once before each run, and it costs the same if 50 units come after it, or 5,000. [x1] Running the machines is different. Every unit needs its own time on them, so that's unit-level. [x2] The design belongs to the product line. You'd have to keep it up even if you ran only one batch all year. That's product-sustaining. [x3] And the insurance and the heat are for the whole building, no matter what's made in it. That's facility-level.

## Where to go next (outro)

So before you call a product your best one, ask who's been paying for its setups. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, a company sells the same number of sleds as last year, at the same price, and its profit goes up by $40,000. We'll find out where it came from. [date] See you there.
