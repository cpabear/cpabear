---
number: 7.3
title: Asset retirement obligations
subtitle: A cost that is five years away, on the books today
bear: watering-can
strip: Day one | Every year | The last day
question: MCQ-FAR-00373
links: Current Liabilities: the chapter, practice questions, and simulations
---

## A dock that has to come out (hook)

```screen
# A dock with an ending built in
[left 52]
doc State lake permit ;; Issued to Grizzly Inc.
- @cost Cost to build the dock | $500,000
- @life Permit | 5 years
- @rem At the end | Remove the dock
[right]
text @ask On day one, the dock is an asset of:
big @six! $600,000
text @paid! Grizzly has paid only $500,000
```

Grizzly Inc. builds a dock on a state lake. [cost] It costs $500,000, [life] and the permit is good for five years. [rem] After that, the law says the dock has to come out. [ask] So on the day it opens, what's the dock worth on Grizzly's balance sheet? You'd think $500,000. [six] It's $600,000. [paid] But Grizzly has only paid $500,000. The rest is for tearing the dock down, and nobody's going to do that for five years. [title] In this video, you'll see where that extra $100,000 comes from, why it goes on the books now, and what happens to it every year until the dock is gone.

## Why it can't wait (why)

```screen
# The duty starts when the dock goes in
text @def **Asset retirement obligation (ARO):** a **legal duty** to remove or clean up a long-lived asset when its life is over
table What happens | Is it an ARO?
- @q1 The law says the dock must come out | @a1! **Yes**
- @q2 A full landfill has to be capped | @a2! **Yes**
- @q3 Grizzly would like an old shed gone | @a3! **No**, it has no duty
- @q4 A leaking fuel tank must be cleaned up | @a4! **No**, expense it
```

Why not wait until the work gets done? Because Grizzly created the duty when it put the dock in the water. From that day on, it can't walk away. [def] That's an asset retirement obligation, or {ARO|A R O}: a legal duty to take apart, remove, or clean up a long-lived asset when its life is over. The key word is legal. Let's test it. [q1] The dock. The law says it has to come out. [a1] Yes. [q2] A landfill that has to be capped when it's full. [a2] Yes, that's a classic one. [q3] An old shed that Grizzly would like to pull down someday. [a3] No. Wanting to isn't a duty. [q4] And a fuel tank that leaks, so Grizzly has to clean up the soil. [pause 1.5] [a4] That's a no. An ARO comes from using an asset the way it's meant to be used. A leak is something going wrong, and that cleanup is an expense.

## Day one: a present value (dayone)

```screen
strip 1
strip done 1 @cr $100,000
# Record what the removal is worth today
timeline 0..5 pad=170
- @now 0 Today ;; Record $100,000
- @then 5 Year 5 ;; Remove the dock: // $161,051
- @disc span green 0..5 Discounted for 5 years at 10%
eq @pv $161,051 × 0.620921 | @pvb **= $100,000**
small @rate 10% is Grizzly's credit-adjusted risk-free rate
--- @deb
# The dock and the liability both go up
stack max=600 The dock: $600,000
- @deb gray 500 $500,000 ;; Cost to build it
- @arc green 100 $100,000 ;; To remove it
journal When the dock is placed in service
- @dr Dr Dock (asset retirement cost) | 100,000
- @cr Cr Asset retirement obligation | 100,000
```

So how much goes on the books? [then] Grizzly's engineers think the removal will cost $161,051 at the end of Year 5. It's an odd number, but it'll make the rest of the math easy. An ARO is measured at fair value, and money that's five years away is worth less than that today. [disc] So discount it. [rate] The rate has a long name, the credit-adjusted risk-free rate. That's a risk-free rate, adjusted for Grizzly's own credit. Here it's 10%. [pv] Multiply by the present value of $1 for five periods, [pvb] and you get $100,000. [now] That's the obligation on day one. [deb] Now, what's the debit? It isn't an expense. Grizzly can't have the dock without the duty to remove it, [arc] so that duty is part of what the dock costs. [dr] Debit the dock for $100,000. That piece is called the asset retirement cost. [cr] Credit the asset retirement obligation. And there's your $600,000 dock.

## Every year: one climbs, one falls (years)

```screen
strip 2
# The liability climbs as the asset steps down
chart h=600 x=0..5 y=0..200000:50000 $ xt="0 Day one, 1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4, 5 Year 5"
- @aro line green 0,100000 1,110000 2,121000 3,133100 4,146410 5,161051 at=1.2,150000 ;; Liability: up to $161,051
- @arc line dark 0,100000 1,80000 2,60000 3,40000 4,20000 5,0 at=2.7,62000 ;; Asset retirement cost: down to $0
--- @y1
strip done 2 @j4 $30,000 in Year 1
# Two entries at the end of Year 1
journal $100,000 × 10%, and $100,000 ÷ 5 years
- @y1 Dr Accretion expense | 10,000
- @j2 Cr Asset retirement obligation | 10,000
- @j3 Dr Depreciation expense | 20,000
- @j4 Cr Accumulated depreciation | 20,000
text @oper Accretion is an **operating expense**, not interest.
```

Now watch what happens over the five years. Both numbers start at $100,000, and then they go opposite ways. [aro] The liability climbs. Every year the removal gets closer, so its present value goes up, until it reaches the whole $161,051. [arc] The asset retirement cost does the reverse. It's part of the dock, so it's depreciated with the dock, straight down to zero. Here's Year 1. [y1] The liability grows by 10% of $100,000. That's $10,000, and it's called accretion expense. [j2] The credit goes to the obligation, so now it's $110,000, and next year's 10% will be on that. [j3] Then depreciation: $100,000 over five years is $20,000 a year. [j4] The credit is accumulated depreciation, as usual. So the removal costs Grizzly $30,000 in Year 1, on top of the regular depreciation of the dock. [oper] And here's the trap. Accretion is worked out just like interest, but it isn't interest expense. It's an operating expense, and it's never capitalized as interest.

## The last day (settle)

```screen
strip 3
strip done 3 @gain $1,051 gain
# All of the removal cost gets expensed
table | Accretion | Depreciation | Both
- @a1 Year 1 | $10,000 | $20,000 | $30,000
- @a2 Year 2 | 11,000 | 20,000 | 31,000
- Year 3 | 12,100 | 20,000 | 32,100
- @a4 Year 4 | 13,310 | 20,000 | 33,310
- Year 5 | 14,641 | 20,000 | 34,641
- @tot (double) (hl@tot) Total | $61,051 | $100,000 | $161,051
--- @last
# The books say one number, the crew another
tacct Asset retirement obligation
- @last right Day one | 100,000
- @accr right Five years of accretion | 61,051
- @bal right (total) Balance | 161,051
- @act left Paid to the crew | 160,000
- @gain left Gain on settlement | 1,051
```

Let's put all five years together. [a1] Accretion starts at $10,000, [a2] and it grows by 10% each year, [a4] because the balance does. Depreciation stays at $20,000. [tot] Add them up, and it's $161,051, the whole cost of the removal, spread over the years that used the dock. That's the point of all this. [last] Now look at the liability. It started at $100,000, [accr] five years of accretion went on top, [bal] and on the last day it's $161,051. Then the crew comes in and takes the dock out. [act] They charge $160,000. The whole liability comes off the books, [gain] so the other $1,051 is a gain on settlement. If the crew had charged more than the liability, it'd be a loss.

## When the estimate moves (change)

```screen
# The rate depends on which way it moves
table Estimate | Discount the change at | Why
- @up Goes **up** | @upr Today's rate | @upw It adds a new layer
- @dn Goes **down** | @dnr The original rate | @dnw It takes some back
text @both Either way, change the liability and the asset together.
--- @cond
# Not knowing when is not a way out
flow
- @cond Is there a legal duty to do it someday? | No > No ARO | Yes
- @est Can you estimate the possible dates // and their odds? | @no No > Disclose it, and say why ;; Record it when you can | Yes
- @yes (end) Record it now: weight each present value by its odds
```

Two things can complicate it. First, the estimate changes. Say that after two years, Grizzly finds out the removal will cost more. [up] When the estimate goes up, [upr] discount the increase at today's rate. [upw] Think of it as a new layer, added today. [dn] When the estimate goes down, [dnr] use the original rate, [dnw] because you're taking back part of a layer that went on at that rate. [both] Either way, the liability and the asset change by the same amount. Second, sometimes you don't know when. [cond] Think of an old warehouse with asbestos in it. The law says it needs special handling if the building ever comes down, but nobody knows the date. The duty is there already. Only the timing is in doubt. [est] So can Grizzly estimate the possible dates, and how likely each one is? [yes] If so, it records the ARO now, and weights the present value for each date by its odds. [no] If it has no idea, it doesn't record anything yet. It discloses the obligation, and says why it can't put a number on it.

## The life of an ARO (recap)

```screen
# One removal, from start to finish
recap
- @r1 A legal duty | @r1b An ARO, from the first day
- @r2 Day one | @r2b Present value, on both sides
- @r3 Every year | @r3b Accretion and depreciation
- @r4 A new estimate | @r4b Up: today's rate. Down: the original
- @r5 The last day | @r5b A gain or a loss
```

Here it is from start to finish. [r1] First, look for a legal duty. [r1b] If there is one, it's an ARO from the day the asset goes in. [r2] On day one, [r2b] take the present value. Debit the asset, and credit the liability. [r3] Every year, [r3b] the liability grows by accretion, and the asset is depreciated. That's two expenses, not one. [r4] If the estimate changes, [r4b] use today's rate going up, and the original rate going down. [r5] And on the last day, [r5b] compare the liability with the bill. The difference is a gain or a loss.

## Your turn (question)

Now you try one from the book. Panda Industries has four duties to clean up or take something down, and three of them are AROs. Find the one that isn't. Ask where each duty comes from. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The leak is not an ARO
[left 46]
table fit The duty | Comes from
- @x1 Capping the landfill | Normal use
- (hl@ok) @ok Cleaning up the leak | A mishap
- @x2 Taking down the plant | Normal use
- @x3 Removing the platform | Normal use
text @b1 **ARO:** add the cost to the asset
text @b2 **Remediation:** expense it
[right]
answers
- @x1 Capping a landfill... ;; An ARO: it fills up in normal use
- @ok Cleaning up solvent that leaked...
- @x2 Dismantling a nuclear plant... ;; An ARO: its normal life is over
- @x3 Removing an offshore platform... ;; An ARO: a lease can create the duty
```

All four are legal duties, so that won't help you. Look at where each one comes from. An ARO comes from using an asset the way it's meant to be used. [x1] A landfill fills up, and its permit says that it has to be capped. That's normal use. [ok] But a tank that leaks solvent is something going wrong. That's the one. [x2] A nuclear plant reaches the end of its license, and the law says to take it down. Normal use. [x3] And a lease ends, so the platform has to go. A contract can create the duty, too, and it's still normal use. So why does it matter? [b1] For an ARO, Panda adds the cost to the asset, and it turns into expense over the asset's life. [b2] The cost of a cleanup like this one doesn't go on the asset. It's an expense, as soon as it's probable and Panda can estimate it.

## Where to go next (outro)

So the end of an asset's life goes on the books at the start of it. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation that takes one ARO from day one to settlement. [next] In the next video, somebody sues, and nobody knows who'll win. You'll see when that's a liability, when it's a note, and when it's nothing at all. [date] See you there.
