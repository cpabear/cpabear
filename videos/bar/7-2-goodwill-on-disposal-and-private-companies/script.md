---
number: 7.2
title: Goodwill later on: sell part // of the unit, or amortize it
subtitle: A slice that leaves, and a line that slopes down
bear: pie
question: MCQ-BAR-01473
---

## A gain that shrank (hook)

```screen
# Bear made $140,000. Or was it $40,000?
[left 46]
image three-trucks 1:1 w=440
[right]
table The food trucks | Amount
- @p Sold for | $500,000
- @b Net assets on the books | (360,000)
- (total) @g The gain, at first | $140,000
- @r The gain that Bear reported | ==@r+1 $40,000==
```

Bear Co. owns a group of restaurants, and this year it sold the food trucks. [p] The buyer paid $500,000. [b] The trucks, the ovens, and everything else that went with them, less what they owed, were on the books at $360,000. [g] So Bear made $140,000, right? That's what the manager thought. [r] But the income statement says $40,000. Nobody made a mistake, and nothing was stolen. So where did the other $100,000 go? [title] In this video, you'll see what happens to goodwill after the deal. A slice of it can be sold, and in a private company, it can be spread over time.

## The slice that leaves (slice)

```screen
# Goodwill gets cut like the business did
stack max=2000 What the unit is worth: $2,000,000
- @v1 green 500 $500,000 ;; Food trucks, 25%
- @v2 gray 1500 $1,500,000 ;; The restaurants that stay
stack @w max=400 Its goodwill: $400,000
- @w1 green 100 $100,000 ;; Leaves with the trucks
- @w2 gray 300 $300,000 ;; Stays, and gets tested again
```

The food trucks were never a company by themselves. They're part of a reporting unit, along with Bear's restaurants, and that unit has goodwill. When you sell a business out of the unit, some of the goodwill has to go with it. How much? [v1] Look at what things are worth. The trucks sold for $500,000. [v2] The restaurants that Bear kept are worth $1,500,000. So the trucks were 25% of the unit. [w] Now cut the goodwill in the same place. The unit has $400,000 of it. [w1] 25% is $100,000, and that leaves with the trucks. [w2] The other $300,000 stays with the restaurants. And because the unit just changed, Bear tests that $300,000 for impairment, too. Notice what we used to make the cut. Fair values, for the part that you sell and the part that you keep. Not what they were on the books for.

## The entry (entry)

```screen
# So the goodwill is part of the cost
[left 66]
journal Bear sells the food trucks
- @j1 Dr Cash | 500,000
- @j2 Cr Net assets of the business sold | 360,000
- (hl@j3+0.8) @j3 Cr Goodwill | 100,000
- @j4 Cr Gain on disposal | 40,000
text @why Leave out the goodwill, and the gain is **$100,000 too high**
[right]
image working-capital-pipes 1:1 w=380
```

That's where the missing $100,000 went. Here's the entry. [j1] Bear gets $500,000 in cash. [j2] The net assets come off the books at $360,000. [j3] And $100,000 of goodwill comes off with them. So what Bear gave up was really on the books at $460,000. [j4] And the gain is $40,000. It makes sense, if you think about it. When Bear bought these restaurants, part of the price was for the staff, and for everything working together. The trucks were earning some of their money from that. [why] On the exam, a wrong answer will usually leave the goodwill out, and the gain comes out too high.

## When the slice is not 25% (which)

```screen
# Two questions before you cut
flow
- @q1 Is it a business? ;; @w A warehouse is not | @n1 No > No goodwill leaves
- @q2 Was it ever part of the unit? ;; @c Not a stand that ran by itself | @n2 No > @c2 It takes its own goodwill
- @e (end) It takes a share, by fair value
```

You don't always cut a slice. Ask two questions first. [q1] Is the thing that you sold a business? Say that Bear sells a warehouse. [w] It's in the same unit, and the unit has goodwill. But a warehouse isn't a business. It's one asset. [n1] So no goodwill leaves with it. The gain is just the price, less what the warehouse was on the books for. [q2] If it is a business, was it ever really part of the unit? Say that Bear bought a coffee stand last year. It paid for $80,000 of goodwill, and put it in the restaurant unit. [c] But it never combined anything. The stand kept its own staff and its own suppliers. Then [n2] Bear sells it. The restaurants never got any use out of that goodwill. [c2] So all $80,000 goes with the stand, and you don't need a percentage. [e] Everything else gets the slice.

## Try the catering business (try)

```screen
# Now Bear sells the catering business
[left 60]
table tight The rest of the unit | Amount
- @f1 Catering sells for | $450,000
- @f2 Its net assets on the books | $400,000
- @f3 What Bear keeps is worth | $1,050,000
- @f4 Goodwill in the unit | $300,000
[right]
countdown Gain or loss?
image lab 1:1 w=290
--- @done
# It looks like a gain, but it is a loss
[left 68]
eq @s1 $450,000 ÷ $1,500,000 | @s2 **= 30%**
table Catering | Amount
- @a1 Sold for | $450,000
- @a2 Net assets on the books | (400,000)
- @a3 Goodwill, 30% × $300,000 | (90,000)
- (total) @a4 Loss on disposal | ($40,000)
[right]
image patent-seal-vault 1:1 w=380
```

Now you try one. A year later, Bear sells its catering business. [f1] The price is $450,000. [f2] Its net assets are on the books at $400,000. [f3] What Bear keeps is worth $1,050,000, [f4] and the unit still has $300,000 of goodwill. Does Bear have a gain or a loss? [stop] Stop the video here, and work it out. [pause 8] [done] You need the percentage first. [s1] Put the two parts together, and the unit was worth $1,500,000. Catering was $450,000 of that, [s2] so it's 30%. If you divided by the $1,050,000 that's left, you got about 43%, and that's the mistake to watch for. [a1] Now start from the price, [a2] take off the net assets, [a3] and take off 30% of the goodwill, $90,000. [a4] Bear lost $40,000 on a deal that looked like it made $50,000.

## A private company can let it go (private)

```screen
# A private company can spread it over 10 years
[left 62]
chart h=600 x=0..10 y=0..480000:120000 $ xt="0 Bought, 5 Year 5, 10 Year 10"
- @pub line gray 0,480000 10,480000 at=6.2,440000 ;; Public company
- @pri line green 0,480000 10,0 at=4.6,300000 ;; Grizzly
[right]
note @j1 Amortization expense ;; $48,000 a year
note @j2 The credit ;; Straight to goodwill
image scale 1:1 w=290
--- @rules
# One choice makes the work much lighter
table | Public | Private, by choice
- @r1 Amortize? | No | 10 years or less
- @r2 When to test | Every year, or a triggering event | Only a triggering event
- @r3 What to test | The unit | The unit, or the whole company
- @r4 The loss | @r4 The gap, up to goodwill | @r4 The same
```

So that's one way for goodwill to leave. Here's another. Say that Grizzly Inc. buys a company, and it has $480,000 of goodwill. [pub] If Grizzly were public, that would sit on the books at $480,000 until something went wrong. But Grizzly is private, so it has a choice. [pri] It can amortize goodwill in a straight line, over 10 years. [j1] That's $48,000 a year, [j2] and the credit goes right to goodwill. It can use less than 10 years if it can show that a shorter life makes more sense. It can never use more. [rules] [r1] So that's the first difference. [r2] The second one saves even more work. A public company tests every year, no matter what. If Grizzly makes this choice, it only tests when there's a triggering event. That's a sign that something's wrong, like the ones that we saw in the last video. [r3] And it can test the whole company at once, not one unit at a time. [r4] If it does find a loss, it works the way that you know. It's carrying amount less fair value, and never more than the goodwill.

## The second choice (fold)

```screen
# It can also fold some intangibles into goodwill
table What Grizzly bought | Kept apart | Folded in
- @t1 Equipment and other assets | $400,000 | $400,000
- @t2 A customer list that it could sell | 100,000 | @t2b 100,000
- @t3 Contracts that it can't sell alone | 90,000 | @t3b -
- @t4 A noncompete agreement | 30,000 | @t4b -
- (hl@t5b) @t5 Goodwill | $480,000 | @t5b $600,000
--- @link
# The second choice needs the first
tree
- @link Does it amortize goodwill?
  - @c1 No ;; It keeps the intangibles apart
  - @c2 Yes
    - @c2 It keeps them apart
    - @c3 ==@c4b It folds some of them in==
```

There's a second choice, and the exam likes to mix up the two. When Grizzly buys a company, it has to put a value on things like customer contracts. That's slow, and it costs money. So a private company can skip some of it. [t1] Here's what Grizzly bought. [t3] Some of the contracts can't be sold apart from the business. [t3b] So they can go into goodwill. [t4] So can a noncompete agreement. [t4b] That's a promise from the old owner to stay out of the market. [t2] But look at the customer list. Grizzly could sell that by itself, [t2b] so it has to stay separate. [t5] So instead of $480,000 of goodwill, [t5b] Grizzly has $600,000. [link] Now, how do the two choices fit together? [c1] Grizzly can skip both. [c2] It can amortize goodwill, and still keep every intangible apart. [c3] Or it can do both. But can it fold in the intangibles, and not amortize? [c4b] No. Those contracts would have been amortized, and now they'd just sit there in goodwill. So the second choice only comes with the first.

## Before you answer (recap)

```screen
# What happens to goodwill later on
recap
- @k1 You sell a business from the unit | @k1b A share, by fair value
- @k2 You sell just an asset | @k2b None
- @k3 It was never part of the unit | @k3b Its own goodwill, all of it
- @k4 A private company may amortize | @k4b 10 years or less
- @k5 It folds in intangibles | @k5b Only if it amortizes
```

Let's put it together. [k1] When you sell a business out of a unit, it takes a share of the goodwill, [k1b] by relative fair value. [k2] An asset that isn't a business [k2b] takes none. [k3] And a business that always ran by itself [k3b] takes its own. [k4] A private company may amortize, [k4b] over 10 years or less. [k5] And it can fold in some intangibles, [k5b] but only if it amortizes.

## One from the practice set (question)

Here's one from the practice set. Polar is a private company, and it's choosing its policies. Read each choice as a pair. What is it doing with goodwill, and what is it doing with the intangibles? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The link runs one way
[left 40]
table | Allowed?
- @a1 Amortize only | @a1b Yes
- @a2 Fold in only | @a2b No
- @a3 15 years | @a3b No
- @a4 Fold in a list it could sell | @a4b No
[right]
answers
- @ok Amortizing goodwill without making the intangibles election
- @x1 Making the intangibles election without ... ;; Backwards
- @x2 Amortizing goodwill over 15 years ... ;; 10 is the most
- @x3 Subsuming a customer list ... ;; It could be sold separately
```

[a1] Polar can amortize goodwill, and still list every intangible apart. [a1b] Those are two choices, and it can stop after the first one. [ok] So that's the answer. [a2] Can it make the intangibles election without amortizing? [a2b] [x1] No. That one has the link backwards. [a3] What about 15 years, if the benefits really last that long? [a3b] [x2] It doesn't matter how long they last. 10 is the most. [a4] And the customer list [a4b] [x3] could be sold separately, so it can't go into goodwill at all. "Subsume" is just the formal word for folding it in.

## Where to go next (outro)

So when somebody shows you a gain on selling a business, ask what happened to the goodwill. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where part of a unit gets sold. [next] In the next video, a company builds its own software, and we'll take the invoices one at a time to see which ones become an asset. [date] See you there.
