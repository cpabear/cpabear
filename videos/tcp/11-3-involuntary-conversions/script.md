---
number: 11.3
title: After a fire // or a condemnation
subtitle: The insurance check can be a taxable gain
bear: shooting-star
links: Nontaxable Disposition of Assets: the chapter, practice questions, and a simulation
---

## The insurance check (hook)

```screen
[left 40]
image burned 1:1 w=430
[right]
# Boyd's press burned, and he has a gain
table His printing press | Amount
- @p The insurer pays | $120,000
- @b His basis | (50,000)
- (total) @g His gain | $70,000
```

Boyd runs a print shop. In December 2026, there's a fire, and it destroys his printing press. He's insured, so in March he gets a check. [p] It's for $120,000, because that's what the press was worth. [b] But he'd been depreciating it for years, and his basis was only $50,000. [g] So on paper, he has a gain of $70,000. He didn't sell anything, and he didn't want any of this. Does he really owe tax on a fire? [title] That's up to him, and it depends on how much he spends, on what, and by when. We'll work out all three in this video.

## He didn't choose to sell (rule)

```screen
# He has to lose it, or be about to
[left 68]
table tight What happens to it | Is it an involuntary conversion?
- @r1 It burns, or somebody steals it | @a1 Yes
- @r2 The city condemns it, and pays for it | @a2 Yes
- @r3 The city gives real notice, so he sells first | @a3 Yes
- @r4 He hears a rumor, and sells | @a4! No, that's just a sale
list plain
- @e With cash, the deferral is ==@e+0.8 his choice==
- @l It's for gains, not losses
[right]
image roth-trad-buckets 1:1 w=360
```

This is Section 1033, and it's called an involuntary conversion. The word that matters is involuntary. [r1] [a1] A fire counts, and so does a theft. [r2] It counts when the city needs his land for a road, [a2] and takes it, and pays him. That's a condemnation. [r3] And he doesn't have to wait for the city to do it. If they've told him that it's coming, he can sell first, [a3] and it still counts. [r4] But what if he just hears a rumor, and sells? [pause 1.5] [a4] No. The threat has to be real. Now, when he gets cash, [e] it's up to him. He can pay the tax, or he can elect to put it off. A like-kind exchange doesn't give you that choice. [l] And this is only for gains. If he has a loss, the usual loss rules apply.

## What he kept (kept)

```screen
# He's taxed on what he keeps
[left 66]
stack max=120 The $120,000 from the insurer
- @s1 gray 100 $100,000 ;; Spent on a new press
- @s2 green 20 $20,000 ;; Kept
stack @g max=120 His $70,000 gain
- @g2 gray 50 $50,000 ;; Waits
- @g1 green 20 $20,000 ;; Taxed now
[right]
image like-kind-bridge 1:1 w=370
```

Say that Boyd wants to put it off. The idea is the same as in a like-kind exchange. If he puts all the money into another press, he hasn't cashed in. [s1] He finds one for $100,000. [s2] So he keeps $20,000 of the insurance money. [g] And out of his $70,000 gain, [g1] that's how much he's taxed on now. [g2] The other $50,000 waits. You don't have to figure out what's boot here. You just take what they paid him, and subtract what the new one cost.

## Where the rest goes (basis)

```screen
# The gain that waits comes off the new basis
table Boyd buys a press for | $100,000 | $40,000
- @k He keeps | $20,000 | @k2 $80,000
- @t Taxed now | 20,000 | @t2! ==@t2+0.5 70,000==
- @w Waits | 50,000 | @w2! 0
- @n His basis: the cost, less what waits | $50,000 | @n2! $40,000
```

And the basis works like it did for Ravi's new building. [k] [t] [w] The gain that waits has to go somewhere, so it goes into the new press. [n] It cost $100,000, but $50,000 of gain is still waiting, so his basis is $50,000. The new press keeps his old holding period, too. Now say he buys a smaller one, for $40,000. [k2] So he keeps $80,000. How much is he taxed on? [pause 2] [t2] It's $70,000. He kept more than that, but he only has $70,000 of gain, and he can't be taxed on more than all of it. [w2] So nothing waits, [n2] and his basis is just what he paid.

## What counts as a replacement (what)

```screen
# How close it has to be, and how long he has
table What he lost | What he can buy | Time
- @r1 His press, in a fire | One that does the same job | @t1 2 years
- @r2 His shop building, in a fire | One he uses the same way | @t2 2 years
- @r3 The same building, taken by the city | @b3! ==@b3+0.6 Any like-kind real estate== | @t3! 3 years
- @r4 His main home, in a federal disaster area | Another home | @t4 4 years
```

So what can he buy? [r1] For the press, he needs something that does the same job. That's a tighter test than like kind. He couldn't buy a delivery van. [t1] And he has 2 years. We'll see when they start in a minute. [r2] Now say it's his shop building that burned down. It's real estate, so can he buy any real estate? No. [t2] After a fire, it's the same tight test, and the same 2 years. [r3] But what if the city takes that building? [pause 1.5] [b3] Now he gets the wide test, the one from the like-kind exchange. Land would work, or apartments to rent out. [t3] And he gets a third year. That's for real estate that he holds for a business or an investment, and only when it's condemned, or about to be. The exam likes that one. [r4] [t4] And if it's his main home, in a federally declared disaster area, he gets 4 years.

## When the clock runs out (clock)

```screen
# The clock runs from the year he has the gain
timeline 2026.7..2030 pad=110
- @c1 2026.95 December 2026 ;; The fire
- @c2 2027.2 ^ March 2027 ;; The check comes
- @c5 2028 End of 2027
- @c3 span gray 2028..2030 2 years
- @c4! 2030 December 31, 2029 ;; His last day
text @not! Not 2 years from the fire, and not from the check
--- @more
# Buy after the fire, and spend enough
[left 68]
table If Boyd | Then
- @d1 Bought a spare press before the fire | It doesn't count
- @d2 Elects on his 2027 return, and buys later | It counts, if it's in time
- @d3 Spends too little in the end | He amends his 2027 return
[right]
image insurance 1:1 w=360
```

When does the clock run out? [c1] The fire was in December 2026. [c2] But the check came in March 2027, and that's when it was more than his basis. So 2027 is the year that he has the gain. He gets [c5] [c3] 2 years from the end of that year. So what's his last day? [pause 2] [c4] December 31, 2029. That's three years after the fire. [not] So don't count from the fire, and don't count from the check. [more] It does matter when he starts, though. [d1] If he already had a spare press before the fire, that one doesn't count. And he makes the election on his 2027 return. [d2] He might not have bought anything by then, and that's fine. [d3] But if he ends up spending too little, he goes back and amends 2027, and pays the tax for that year.

## The bank gets paid first (bank)

```screen
# What the bank gets still counts as his
[left 68]
table His shop building burned, too | Amount
- @m1 The insurer pays the bank | $90,000
- @m2 The insurer pays Boyd | 210,000
- (total) @m3 The insurer pays | $300,000
- @m4 The new building costs | $300,000
note @m5 He puts in $40,000, and borrows $260,000 ;; @m6! They paid $300,000 and he spent $300,000, so ==@m6+0.8 none of the gain is taxed==
small @m7! There's no netting of loans here, and no boot
[right]
image section-351-control 1:1 w=360
```

One more, and this is where it's different from a like-kind exchange. The fire got his shop building, too. His basis is $200,000, and there's a mortgage on it. [m1] So the insurer pays the bank $90,000 first, [m2] and Boyd gets the rest. How much did he get? [m3] All of it. Paying off his loan counts as paying him. So he has a gain of $100,000. [m4] Now he buys another shop building for $300,000, [m5] but he only puts in $40,000 of his own, and he borrows the rest. How much is he taxed on? [pause 2] [m6] Nothing. It doesn't matter where the money came from. They paid $300,000, and the new building cost $300,000. [m7] In a like-kind exchange, you'd be netting the loans, and any cash that he got would be boot. Here, you don't do any of that.

## The whole thing (recap)

```screen
# What did they pay, and what did he spend?
[left 66]
recap
- @r1 What they paid | @r1b All of it, with the bank's share
- @r2 Taxed now | @r2b What he kept, up to the gain
- @r3 New basis | @r3b The cost, less the gain that waits
- @r4 The usual test | @r4b Same use, within 2 years
- @r5 Business real estate, condemned | @r5b Like kind, within 3 years
[right]
image exchange 1:1 w=360
```

So here it is. [r1] Start with everything they paid, [r1b] and that includes the bank's share. [r2] He's taxed on what he kept, [r2b] but never more than the gain. [r3] His new basis [r3b] is the cost, less the gain that's waiting. [r4] [r4b] He usually needs something with the same use, and he has 2 years after the year of the gain. [r5] [r5b] If the city takes real estate that he holds for business or investment, it's like kind, and he has 3.

## One from the book (question)

Now one from the chapter. It's another fire and another machine, but look at what the new one costs. Find the gain, see how much of it waits, and then find the basis. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The new machine cost more than the check
[left 54]
table tight Polar's machine | Amount
- @a1 Insurance proceeds | $200,000
- @a2 Its old basis | (80,000)
- (total) @a3 Gain, and all of it waits | $120,000
- @a4 Cost of the new machine | $230,000
- @a5 The gain that waits | (120,000)
- (total) @a6 Basis in the new machine | $110,000
[right]
answers
- @ok $110,000
- @x1 $120,000 ;; That's the gain
- @x2 $200,000 ;; That's the check
- @x3 $230,000 ;; Forgets the gain
```

[a1] The insurer pays Polar $200,000, [a2] and the old machine's basis is $80,000. [a3] So that's a gain of $120,000. Is any of it taxed? The new machine costs $230,000, so Polar spent the whole check and then some. It didn't keep anything, and all of the gain waits. [a4] Now take the cost, [a5] and subtract the gain. [a6] [ok] $110,000. What about the others? [x1] $120,000 is the gain itself. [x2] $200,000 is just the insurance check. [x3] And $230,000 is the cost. That would be right if Polar hadn't made the election, but then it would've paid tax on the whole gain.

## Where to go next (outro)

So before a client spends the insurance money, make sure they know what they have to buy, and by when. [links] There's a simulation on this on cpabear.com, and the chapter's there, too. It's all free. [next] Now you know two ways for a gain to wait. In the next video, there are four files on your desk. Each one says how much is taxed, and you'll check whether it's right. [date] See you there.
