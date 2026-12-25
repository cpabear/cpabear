---
number: 5.5
title: Held for sale, // and disposals
subtitle: What changes when an asset is on its way out
bear: camera
links: Property, Plant, and Equipment: the chapter, practice questions, and simulations
---

## A loss that comes back (hook)

```screen
# This loss comes back
columns h=440 max=460000 $
- @before gray Before | $410,000
- @after gray June 30 | $375,000
- @back green December 31 | $395,000
small @before Sloth's office building, on the books
eq @why An asset you keep can't do this. | @how **Why can this one?**
```

Sloth Security owns an office building. [before] In June, it's on the books at $410,000. [after] On June 30, Sloth writes it down to $375,000, and records a loss. [back] Then, in December, it writes the building back up to $395,000. [why] If you saw the last video, that should bother you. When you keep an asset, a loss like that is never reversed. [how] So why is this one allowed? Because on June 30, Sloth decided to sell. [title] In this video, you'll learn what it takes to call an asset held for sale, the three rules that change when you do, and the entry for the day it's gone.

## Six tests, and all six (six)

```screen
# Held for sale means passing all six tests
buckets
- @g1 The decision
  - @c1 1. Management commits to a plan to sell
  - @c6 2. The plan is not likely to change
- @g2 The search
  - @c3 3. It has started to look for a buyer
  - @c5 4. The asking price is reasonable
- @g3 The sale
  - @c2 5. The asset can be sold now, as it is
  - @c4 6. A sale within one year is probable
eq @miss Miss one, | @miss2 **and it is still held for use**
```

Wanting to sell isn't enough. There are six tests, and the asset has to pass every one of them. They're easier to remember in pairs. [g1] First, the decision. [c1] Management commits to a plan to sell, and it has to be somebody with the power to approve it. [c6] And the plan isn't likely to change. [g2] Second, the search. [c3] The company has started to look for a buyer, [c5] and it's asking a price that makes sense for what the asset is worth. [g3] Third, the sale. [c2] The asset is available right now, in the condition it's in. [c4] And the sale is probable, and should be done within a year. There are a few exceptions, for delays that the company can't control. [miss] If it misses even one, [miss2] nothing changes. It's still held for use, and you keep depreciating it.

## The two that fail (fail)

```screen
# Two assets that look like they are for sale
table What the company says | How to classify it
- @a1 We'll need a few weeks to move out | @a1b **Held for sale**
- @a2 We'll stay until our new building is done | @a2b Held for use
- @a3 We'll use it for two more years, then scrap it | @a3b Held for use
text @keep Held for use: **keep depreciating**
```

The exam likes to test the one about being available now. [a1] Say that the company needs a few weeks to move out after the sale. That's normal. Every buyer expects it, [a1b] so it still counts. [a2] But what if the company says, we'll stay here until our new building is finished? Now the company is holding up the sale itself. [a2b] It's not available, so it isn't held for sale. [a3] And here's a sneaky one. A machine that's going to be scrapped. It's on its way out too, but nobody's buying it. [a3b] So it's never held for sale. [keep] It stays held for use, and you keep depreciating it until the company stops using it.

## What changes on June 30 (measure)

```screen
# Use the lower number, and stop depreciating
[left 48]
table What the books say |
- @b1 On January 1 | $430,000
- @b2 Six months of depreciation | (20,000)
- @b3 (total) On June 30 | $410,000
[right]
table What a sale would bring |
- @s1 Fair value | $400,000
- @s2 Costs to sell | (25,000)
- @s3 (total) What Sloth would get | $375,000
[full]
eq @loss $410,000 - $375,000 | @loss2 **= $35,000 loss**
--- @entry
# The loss, and a line of its own
journal June 30
- @entry Dr Loss on write-down of asset held for sale | 35,000
- @e2 Cr Building held for sale | 35,000
buckets
- @n1 From now on
  - @n1b No more depreciation
  - @n2 Its own line on the balance sheet
```

Sloth's building passes all six tests on June 30. So what changes? First, bring the books up to that day. [b1] The building started the year at $430,000, [b2] and six months of depreciation is $20,000. [b3] So it's carried at $410,000. Now, what would Sloth walk away with if it sold today? [s1] The fair value is $400,000, [s2] but it'll cost $25,000 to sell it. [s3] So that's $375,000. An asset held for sale is carried at the lower of those two numbers. [loss] That's $375,000, [loss2] and the loss is $35,000. Did you notice the costs to sell? When you keep an asset, you ignore them. When you're selling it, they count, because you're really going to pay them. [entry] Debit the loss, [e2] and credit the building. [n1] And from that day on, [n1b] the depreciation stops. You're not using the building up anymore. You're waiting for a buyer. [n2] It also gets its own line on the balance sheet, apart from the assets that the company is keeping.

## How far it can come back (back)

```screen
# It can come back, but only to $410,000
chart h=520 x=0..12.4 y=360..440:20 $ xt="0 January 1, 6 June 30, 12 December 31"
- @line line dark 0,430 6,410 6,375 12,375 at=1.2,386 ;; On the books, in thousands
- @up dot green 12,395 at=8.1,394 ;; After costs to sell: $395
- @up2 dot gray 12,420 at=10.6,421 ;; Or $420
- @cap hline gray 410 at=0.3,404 ;; The limit: $410
--- @gains
# The gain stops at the loss you took
table December 31 | First case | Second case
- @gains Fair value less costs to sell | $395,000 | $420,000
- @f1 On the books since June 30 | (375,000) | (375,000)
- @f2 (total) Increase | $20,000 | @t1 $45,000
- @f3 Gain that Sloth records | **$20,000** | @t2 **$35,000**
- @f4 Building held for sale | $395,000 | @t3 $410,000
```

Now it's December 31, and the building still hasn't sold. [line] Look at its path so far. It came down slowly while Sloth was using it, dropped by $35,000 on June 30, and then stayed flat. [up] Say that the fair value, less costs to sell, is now $395,000. When an asset is held for sale, you do write it back up. [up2] But what if it had gone all the way to $420,000? [cap] Then there's a limit. You can only take back the losses that you recorded while it was held for sale. So the building never goes above $410,000, which is where it was on the day you classified it. [gains] Here's how that looks in numbers. [f1] Both times, start from $375,000. [f2] In the first case, it went up by $20,000, [f3] so that's the gain, [f4] and the building goes up to $395,000. [t1] In the second case, it went up by $45,000. [t2] But Sloth only wrote off $35,000, so the gain stops there, [t3] and the building stops at $410,000.

## If Sloth changes its mind (mind)

```screen
# Changing your mind doesn't erase the depreciation
table
- @m1 On the books, June 30 | $410,000
- @m2 Six more months of depreciation | (20,000)
- @m3 (total) If it was never for sale | $390,000
- @m4 Fair value today | $430,000
eq @m5 The lower one: **$390,000**
text @m6 Up $15,000, in ==@m7 income from continuing operations==
```

One more twist. Say that the building is still on the books at $375,000 when Sloth changes its mind, and decides to keep it. Now what? Go back and ask where the building would have been if it had never been for sale. [m1] It was at $410,000, [m2] and it would have had six more months of depreciation, $20,000. [m3] So that's $390,000. [m4] Compare that with the fair value on the day of the decision, $430,000. [m5] And take the lower one, $390,000. [m6] The books say $375,000, so that's an increase of $15,000, [m7] and it goes in income from continuing operations. You can't skip depreciation just by putting up a for sale sign.

## The day it's gone (gone)

```screen
# Build the entry one line at a time
[left 42]
table Equipment |
- @g1 Cost | $50,000
- @g2 Accumulated depreciation | (35,000)
- @g3 (total) Book value | $15,000
- @g4 Cash received | $20,000
- @g5 (total) Gain | $5,000
[right]
journal Sold for $20,000
- @j1 Dr Cash | 20,000
- @j2 Dr Accumulated depreciation | 35,000
- @j3 Cr Equipment | 50,000
- @j4 Cr Gain on sale of equipment | 5,000
```

And finally, the sale itself. Sloth sells some equipment for $20,000. Before you do anything else, record depreciation up to the day of the sale. Say that's done. [g1] The equipment cost $50,000, [g2] and the accumulated depreciation is $35,000. [g3] So the book value is $15,000. [g4] Sloth gets $20,000, [g5] so there's a gain of $5,000. Now build the entry. [j1] Debit the cash. [j2] Debit accumulated depreciation, to clear it out. [j3] Credit the equipment for its full cost, not its book value. [j4] And whatever it takes to balance is the gain, $5,000.

## Fire, and the scrap heap (other)

```screen
# The same math, however the asset leaves
table What happens to it | Cash | Book value | Gain
- @o1 Sloth sells it | $20,000 | $15,000 | $5,000
- @o2 It burns, and the insurer pays | $60,000 | @o2b $15,000 | @o2c $45,000
- @o3 It is worn out, and gets scrapped | $0 | @o3b $0 | @o3c $0
note @o4 Buying a new one does not change the gain ;; Under U.S. GAAP, record it even if all the cash goes into a replacement
```

It works the same way when the asset leaves by some other door. [o1] A sale, you've just seen. [o2] Say that the equipment burned instead, and the insurance company paid $60,000. That's called an involuntary conversion. [o2b] Same book value, [o2c] so the gain is $45,000. [o4] And here's the trap. Sloth might spend all of that cash on new equipment. It doesn't matter. Under U.S. GAAP, you still record the gain now. [o3] And if an old machine is fully depreciated, and it gets hauled away for nothing, [o3b] then its book value is zero, [o3c] and there's no gain or loss. You just take the cost and the accumulated depreciation off the books.

## The whole thing on one screen (recap)

```screen
# Keep it, or sell it?
table | Held for use | Held for sale
- @r1 Depreciation | Keeps going | @r1b **Stops**
- @r2 Write it down to | Fair value | @r2b Fair value **less costs to sell**
- @r3 If it recovers | Do nothing | @r3b **Write it up**, to the limit
text @r4 To be held for sale, it has to pass **all six tests**
text @r5 When it is gone: cash - book value **= gain or loss**
```

Here it is on one screen, side by side with an asset that you keep. [r1] When you keep it, depreciation goes on. [r1b] Held for sale, it stops. [r2] When you keep it, a loss takes it down to fair value. [r2b] Held for sale, take off the costs to sell, too. [r3] When you keep it, a loss never comes back. [r3b] Held for sale, it can, but only as much as you wrote down. [r4] The asset has to pass all six tests to get there. [r5] And on the day it leaves, the gain or loss is the cash, minus the book value.

## Your turn (question)

Now you try one from the book. Polar Co. decides to sell a warehouse on September 30, and it's still there at the end of the year. Start by bringing the depreciation up to September. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The warehouse comes back to $490,000
[left 56]
table
- @s1 Cost | $900,000
- @s2 Depreciation so far | (410,000)
- @s3 (total) Carrying amount | $490,000
- @s4 A sale would bring | $450,000
- @s5 Loss | $40,000
- @s6 At December 31 | $500,000
- @s7 (double) Limit: no higher than | $490,000
[right]
answers
- @w1 $450,000 ;; Keeps the write-down
- @w2 $480,000 ;; Keeps depreciating
- @ok $490,000
- @w3 $500,000 ;; Forgets the limit
```

First, September 30. [s1] The warehouse cost $900,000. [s2] It had $380,000 of depreciation in January, and nine more months is $30,000, so that's $410,000. [s3] It's carried at $490,000. [s4] A sale would bring $470,000, less $20,000. That's $450,000, [s5] so there's a loss of $40,000. [s6] Now December 31. A sale would bring $525,000, less $25,000, and that's $500,000. It went up by $50,000. [s7] But Polar only wrote off $40,000, so it can't go back above $490,000. [ok] That's the answer. Now the wrong ones. [w1] $450,000 leaves the write-down in place, as if Polar were keeping the warehouse. [w2] $480,000 keeps on depreciating until December. [w3] And $500,000 forgets the limit.

## Where to go next (outro)

That's held for sale, and that's how assets leave the books. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on impairment, sales, and assets held for sale. [next] In the next video, we'll put this whole part to work in a simulation, and find out why a fixed asset register doesn't match the ledger. [date] See you there.
