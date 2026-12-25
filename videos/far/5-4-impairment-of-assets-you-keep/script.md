---
number: 5.4
title: Impairment of assets you keep
subtitle: Can you get it back, and if not, how much is lost?
bear: balloons
links: Property, Plant, and Equipment: the chapter and its practice questions
---

## Two rides, one loss (hook)

```screen
# Two rides, both worth less than the books say
table | Carousel | Roller coaster
- @books On the books | $800,000 | $800,000
- @worth Worth today | $600,000 | $500,000
- @loss Impairment loss | @l1 **$0** | @l2 **$300,000**
eq @why Why does only one of them // have a loss?
```

Cub Entertainment runs a theme park, and it has two old rides. A carousel, and a roller coaster. [books] Both are on the books at $800,000. [worth] And both are worth less than that today. The carousel would sell for about $600,000, and the coaster for $500,000. [loss] So how big is the loss on each one? [l1] On the carousel, zero. [l2] On the coaster, $300,000. [why] Why does only one of them have a loss? [title] In this video, you'll learn the two-step test that decides it, and why the two steps use two different numbers.

## Something has to go wrong first (when)

```screen
# Cub tests a ride only when something goes wrong
[left 50]
chart h=480 x=1..3 y=0..100:50 xt="1 Year 1, 2 Year 2, 3 Year 3"
- @v1 dot dark 1,90
- @v2 line dark 1,90 2,85 dur=1
- @v3 line green 2,85 3,40 dur=1
small @v1 Riders on the coaster, in thousands
[right]
note @event A triggering event ;; The cost may not come back
list
- @t1 Its price drops a lot
- @t2 Its use changes for the worse
- @t3 It keeps losing money
```

First, when do you even run this test? Not every year. A company tests an asset that it's keeping only when something tells it that the cost may not come back. [v1] At Cub, it was the number of riders. [v2] It was slipping already, [v3] and then, in Year 3, it fell by more than half. [event] That's called a triggering event. [t1] It could also be a big drop in the asset's market price. [t2] It could be a bad change in how the asset is used, [t3] or a history of losses. In a question, look for that sentence, because it's your signal to start. No signal, no test.

## Step 1: can Cub get it back? (step1)

```screen
# Step 1: the carousel earns back its $800,000
stack max=850 On the books
- @car gray 800 $800,000
stack @cf max=850 Undiscounted cash flows: $850,000
- @cf green 170 $170,000
- @cf+0.4 green 170 $170,000
- @cf+0.8 green 170 $170,000
- @cf+1.2 green 170 $170,000
- @cf+1.6 green 170 $170,000
eq @pass $850,000 is more than $800,000, | @stop **so stop here. No loss.**
--- @coaster
# Step 1: the roller coaster falls short
stack max=850 On the books
- @coaster gray 800 $800,000
stack @cc max=850 Undiscounted cash flows: $600,000
- @cc green 150 $150,000
- @cc+0.4 green 150 $150,000
- @cc+0.8 green 150 $150,000
- @cc+1.2 green 150 $150,000
eq @fail $600,000 is less than $800,000, | @go **so go to step two**

```

Step one asks a simple question. If Cub just keeps running the ride, will it get its money back? [car] Take the carousel. It's on the books at $800,000. [cf] Cub thinks that it'll bring in $170,000 a year for five more years. Add that up, and it's $850,000. The exam calls that the undiscounted future cash flows. [pass] $850,000 is more than $800,000. So Cub gets its money back, [stop] and you stop right there. There's no loss, even though the carousel is worth only $600,000 today. Cub isn't selling it, so that doesn't matter. [coaster] Now the coaster. It's on the books at $800,000 too. [cc] But Cub expects only $150,000 a year, for four years. That's $600,000. [fail] And that doesn't cover $800,000. [go] So the coaster fails the test, and it goes on to step two. Notice that you just add the cash up. You don't take anything off for the wait. That's what undiscounted means.

## Step 2: how much is lost? (step2)

```screen
# Step 2: write the coaster down to fair value
[left 46]
bridge h=430 $
- @b1 (start) On the books | 800,000
- @loss Loss | -300,000
- @b2 (total) Fair value | 500,000
[right]
journal At the end of Year 3
- @j1 Dr Impairment loss | 300,000
- @j2 Cr Accumulated depreciation | 300,000
text @sell Ignore the costs to sell. // Cub is **keeping** this ride.
```

Step two. The coaster has a problem, so how much is lost? [b1] Start with what's on the books, $800,000. [b2] And now, go down to fair value. That's $500,000. [loss] So the loss is $300,000. [j1] Debit impairment loss, [j2] and credit accumulated depreciation. The book value drops to $500,000, and that's the new starting point. [sell] Sometimes a question gives you the costs to sell, too. Leave them out. Cub is keeping this ride, so it won't pay them.

## Two questions, two numbers (two)

```screen
# Each question has its own number
buckets
- @q1 Is there a loss? ;; Use the undiscounted cash flows
  - @q1b $600,000 against $800,000
  - @q1c **Yes**
- @q2 How big is it? ;; Use the fair value
  - @q2b $800,000 - $500,000
  - @q2c **$300,000**
eq @trap The trap: | @trap2 $800,000 - ~~@trap3 $600,000~~ | @trap3 **= $200,000**
text @wait Cash that comes later is worth less today
text @easy Step one ignores that, so it is easier to pass
```

Let's slow down here, because this is the heart of it. There are two questions, and each one has its own number. [q1] Is there a loss? For that, use the undiscounted cash flows. [q1b] $600,000 doesn't cover $800,000, [q1c] so yes. [q2] How big is it? For that, use the fair value. [q2b] $800,000, minus $500,000, [q2c] is $300,000. [trap] And here's the trap. The exam will offer you $200,000. [trap2] That's $800,000 minus the cash flows. [trap3] It uses step one's number to answer step two's question. So why isn't the ride worth $600,000? [wait] Because that cash comes in over four years, and money that you have to wait for is worth less today. A buyer would pay only $500,000 for it. [easy] Step one doesn't take that off, so it's the easier test to pass. An asset has to be in real trouble to fail it.

## After the loss (after)

```screen
# The new number never goes back up
[left 50]
table | Before | After
- @d1 Book value | $800,000 | @d2 $500,000
- @d1 Years left | 4 | @d2 4
- @d1 (total) A year | $200,000 | @d2 $125,000
small @d1 Straight-line, no salvage value. The chart is in thousands.
[right]
chart h=380 x=0..4 y=0..600:200 $ xt="0 Year 3, 2 Year 5, 4 Year 7"
- @line line dark 0,500 1,375 2,250 3,125 4,0 at=0.45,110 ;; Book value
- @up dot green 1,550 at=1.15,530 ;; Fair value, a year later
[full]
text @never The coaster recovers? **Do nothing.** The loss is never reversed.
```

What happens next year? Cub keeps the ride, so it keeps depreciating it, but from the new number. [d1] Before, it was $800,000 over four years, or $200,000 a year. [d2] Now it's $500,000 over four years, so $125,000. [line] And the book value goes down from there. [up] Now say that the coaster gets popular again, and a year later, it's worth $550,000. Can Cub write it back up? [never] No. When you keep the asset, U.S. GAAP never lets you reverse the loss. If the question gives you a fair value from a later year, it's just there to tempt you.

## When one asset can't be tested alone (group)

```screen
# A wave pool sells no tickets of its own
stack max=1000 On the books: $1,000,000
- @w3 gray 100 Snacks
- @w2 gray 600 Slides
- @w1 green 300 Wave pool
text @g **Asset group**: the lowest level with cash flows of its own
table The water park's test |
- @g2 Undiscounted cash flows | $900,000
- @g3 Fair value | $820,000
- @g4 (total) Loss for the group | $180,000
--- @split
# Only the long-lived assets share the loss
table Water park | On the books | Share | Loss
- @s1 Snack inventory | $100,000 | @s1b None | @s1b $0
- @s2 Slides | 600,000 | @s2b 600/900 | @s2c 120,000
- @s3 Wave pool | 300,000 | @s3b 300/900 | @s3c 60,000
- @s2 (total) Total | $1,000,000 | | @s3c $180,000
--- @floor
# No asset goes below its own fair value
table | First split | With the limit
- @f1 Wave pool | $60,000 | @f3 $30,000
- @f1 Slides | 120,000 | @f4 150,000
- @f1 (total) Total | $180,000 | @f4 $180,000
text @f0 The wave pool's fair value is $270,000
eq @f2 $300,000 - $270,000 **= $30,000 at most**
```

One more idea, and then you'll try one. Cub also has a water park. [w1] Could you test the wave pool by itself? [w2] Or the slides? No, because nobody buys a ticket just for the pool. [w3] The cash comes in for the whole park. [g] So you test the whole park as one asset group: the lowest level that has cash flows of its own. The two steps are the same. It's on the books at a million dollars. [g2] The cash flows are $900,000, so it fails. [g3] The fair value is $820,000, [g4] so the loss is $180,000. Now, who takes that loss? [split] There are three rules. [s1] First, the snack inventory takes none of it. [s1b] Inventory has its own rules. Only the long-lived assets share the loss. [s2] Second, they share it by their book values. [s3] $600,000 and $300,000. [s2b] So the slides take six ninths, [s2c] $120,000, [s3b] and the pool takes three ninths, [s3c] $60,000. [floor] Third, don't push an asset below its own fair value, if you know it. [f1] We had $60,000 for the pool. [f0] But say that an appraiser puts the pool at $270,000. [f2] Then it can only lose $30,000. [f3] So stop there, [f4] and move the other $30,000 over to the slides.

## The whole thing on one screen (recap)

```screen
# Two steps, and then it stays down
recap
- @r1 A triggering event | @r1b Then test it
- @r2 Is there a loss? | @r2b Undiscounted cash flows
- @r3 How big is it? | @r3b Carrying amount - fair value
- @r4 Costs to sell | @r4b Ignore them
- @r5 Later recovery | @r5b Ignore that too
- @r6 A group | @r6b Long-lived assets share the loss
```

Here it is on one screen. [r1] Wait for a triggering event, [r1b] and then test the asset. [r2] Is there a loss? [r2b] Compare the carrying amount with the undiscounted cash flows. That's the exam's name for the amount on the books: the carrying amount. [r3] How big is it? [r3b] Carrying amount, minus fair value. [r4] Since you're keeping the asset, [r4b] ignore the costs to sell. [r5] And if it recovers later, [r5b] ignore that too. [r6] In a group, [r6b] only the long-lived assets share the loss.

## Your turn (question)

Now you try one from the book. Demand falls for a product that Grizzly Inc. makes on one of its machines. Grizzly plans to keep the machine. You'll get five numbers, and you won't need all of them. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Grizzly's loss is $140,000
[left 54]
table
- @s1 Cost | $800,000
- @s2 Accumulated depreciation | (300,000)
- @s3 (total) Carrying amount | $500,000
- @s4 Undiscounted cash flows | $430,000
- @s5 Fair value | $360,000
- @s6 (double) Impairment loss | $140,000
[right]
answers
- @w1 $70,000 ;; Uses the cash flows
- @ok $140,000
- @w2 $150,000 ;; Takes off the costs to sell
- @w3 $440,000 ;; Starts from the original cost
```

Start with what's on the books. [s1] The cost is $800,000, [s2] less $300,000 of depreciation so far, [s3] so the carrying amount is $500,000. [s4] Step one. The undiscounted cash flows are $430,000. That's less than $500,000, so there is a loss. [s5] Step two. The fair value is $360,000. [s6] $500,000, minus $360,000, [ok] is $140,000. Now look at how each wrong answer was made. [w1] $70,000 is the gap in step one, the $500,000 minus the $430,000. That only tells you that there's a loss. [w2] $150,000 takes off the $10,000 of costs to sell, but Grizzly is keeping the machine. [w3] And $440,000 starts from the original cost, and forgets the depreciation.

## Where to go next (outro)

That's impairment, when you keep the asset. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, the company decides to sell the asset instead. The rules change, and this time, a loss can come back. [date] See you there.
