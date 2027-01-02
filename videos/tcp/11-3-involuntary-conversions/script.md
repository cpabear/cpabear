---
number: 11.3
title: After a fire // or a condemnation
subtitle: The insurance check can be a taxable gain
bear: shooting-star
voice: Reece
spoken: shine
links: Nontaxable Disposition of Assets: the chapter, practice questions, and a simulation
---

## The insurance check (hook)

```screen
# An involuntary conversion __@ti1* isn't your idea__
[left 38]
image burned 1:1 w=450
[right]
big @x1 You lose the property, // and __@x1b you get paid for it__
list plain
- @x2 It burns, or __@x2b somebody steals it__
- @x3 Or __@x3b the city takes it__
--- @press
# Boyd's press burned, and __@g0 he has a gain__
[left 60]
text @z1 December 2026: __@z1b=yellow a fire__ in his print shop
table Boyd's printing press | Amount
- @p The insurer pays him | __@p+0.5 $120,000__
- @b His basis, after depreciation | __@b+0.5 (50,000)__
- (total) @g His gain | ((@g+0.4 $70,000))
[right]
image print-shop 1:1 w=440
--- @owe
# Does he owe __@w0=yellow tax on a fire__?
cards h=240
- @w1 ![cash] How much ;; What the new press __@w1b costs__
- @w2 ![factory-machine] On what ;; What he __@w2b can buy__
- @w3 ![calendar] By when ;; How long __@w3b he has__
```

An involuntary conversion [ti1] isn't your idea. [x1] You lose your property, [x1b] and you get paid for it. [x2] Maybe it burns, [x2b] or somebody steals it. [x3] Or maybe [x3b] the city needs your land, and takes it. [press] Boyd runs a print shop. [z1] In December 2026, [z1b] there's a fire, and it destroys his printing press. He's insured, so in March he gets a check. [p] It's for $120,000, because that's what the press was worth. [b] But he'd been depreciating it for years, and his basis was only $50,000. [g] So on paper, [g0] he has a gain of $70,000. He didn't sell anything, and he didn't want any of this. [owe] Does he really [w0] owe tax on a fire? That's up to him. It depends on [w1] how much [w1b] he spends on a new one, [w2] on [w2b] what he buys, [w3] and [w3b] by when. [title] In this video, we'll see [rule] what counts, and work out [kept] what he's taxed on, and [basis] his new basis. Then we'll find [what] what he can buy, [who] who he can buy it from, and [clock] when his time runs out. And at the end, [bank] his building burns too, and the bank gets paid first.

## What counts as involuntary (rule)

```screen
# He has to lose it, __@q0* or be about to__
cards h=220
- @r1 ![burned] A fire ;; Or a theft. __@a1 Yes__
- @r2 ![highway-through-the-lot] Condemned ;; The city takes it. __@a2 Yes__
- @r3 ![letter] Real notice ;; He sells first. __@a3 Yes__
- @r4 ![whispered-merger] A rumor ;; He sells. __@a4=yellow No__
--- @pick
# With cash, __@e0* the choice is his__
table | Like-kind exchange | Involuntary conversion
- @e1 A gain | @e1a It has to wait | @e1b It waits __@e1b+0.4 if he elects it__
- @e2 A loss | @e2a It has to wait, too | @e2b The __@e2b+0.4 usual loss rules__
--- @direct
# If he gets property instead, __@f4* there's no choice__
[left 38]
image brick-shop 1:1 w=450
[right]
big @f1 The city takes his shop, // and __@f1b gives him another one__
list plain
- @f2 The new one is worth __@f2+0.5 $300,000__
- @f3 His old basis __@f3b comes along: $200,000__
- @f5 No gain is taxed, and there's __@f4b nothing to elect__
```

This is Section 1033 of the tax code, and the word that matters is involuntary. [r1] A fire counts, [a1] and so does a theft. [r2] It counts when the city needs his land for a road, [a2] and takes it, and pays him. That's called a condemnation. [r3] And he doesn't have to wait for the city to do it. [q0] If they've told him that it's coming, he can sell first, [a3] and it still counts. [r4] But what if he just hears a rumor, and sells? [a4] That doesn't count. The threat has to be real. [pick] Now, when he gets cash, [e0] it's up to him. [e1] [e1a] In a like-kind exchange, the gain has to wait. [e1b] Here, he can pay the tax now, or he can elect to put it off. [e2] And this rule is only for gains. [e2a] A loss doesn't have to wait here. [e2b] The usual loss rules apply. [direct] There's one case without a choice. [f1] Say the city takes his shop building, [f1b] and gives him another one instead of cash. [f2] It's worth $300,000, and [f3] his basis in the old one was $200,000. He never got any money, [f5] so no gain is taxed. [f4] And he can't choose to pay now: there's [f4b] nothing to elect. [f3b] The new building just keeps the old basis.

## He's taxed on what he keeps (kept)

```screen
# He spends __@s0 most of the check__
[left 64]
stack max=120000 The $120,000 from the insurer
- @s1 gray 100000 __@s1+0.4 $100,000__ ;; Spent on a new press
- @s2 green 20000 __@s2+0.4 $20,000__ ;; Kept
text @s3 All of it in a new press? __@s3b Nothing is taxed__
[right]
image print-shop 1:1 w=420
--- @cut
# What he keeps __@h0* is taxed now__
[left 64]
stack max=120000 His gain: $70,000
- @g2 (hatch) 50000 __@g2+0.4 $50,000__ ;; Waits
- @g1 green 20000 __@g1+0.4 $20,000__ ;; Taxed now
[right]
list plain
- @h1 What __@h1b they paid him__
- @h2 Less __@h2b what the new one cost__
```

Say that Boyd wants to put it off. The idea is the same as in a like-kind exchange. [s3] If he puts all the money into another press, he hasn't cashed in, [s3b] so nothing is taxed. [s1] He finds one for $100,000. [s0] That's most of the check. [s2] So he keeps $20,000 of the insurance money. [cut] And out of his $70,000 gain, [g1] that's how much he's taxed on now. [h0] It's what he kept. [g2] The other $50,000 waits. And look how short the math is. You don't have to figure out what's boot. [h1] You take what [h1b] they paid him, [h2] and subtract [h2b] what the new one cost.

## Where the rest goes (basis)

```screen
# The gain that waits __@n0* comes off the new basis__
[left 64]
stack max=120000 The new press: it cost $100,000
- @n2! green 50000 __@n2+0.4 $50,000__ ;; His new basis
- @n1 (hatch) 50000 __@n1+0.4 $50,000__ ;; The gain that waits
text @n4 He'll deduct __@n4b less each year__
[right]
image factory-machine 1:1 w=420
text @n3 His old years __@n3b come along, too__
--- @small
# What if he __@k0=yellow keeps more than his gain__?
[left 64]
stack max=120000 The $120,000 from the insurer
- @k1 gray 40000 __@k1+0.4 $40,000__ ;; A smaller press
- @k2 green 80000 __@k2+0.4 $80,000__ ;; Kept
stack @k3 max=120000 His whole gain
- @k4 green 70000 __@k4+0.4 $70,000__ ;; All of it is taxed now
[right]
big @k5 Never more // than __@k5b the gain__
--- @side
# The two presses, __@t0 side by side__
table Boyd buys a press for | $100,000 | $40,000
- @t1 He keeps | @t1a $20,000 | @t1b $80,000
- @t2 Taxed now | @t2a 20,000 | @t2b __@t2b+0.2 70,000__
- @t3 Waits | @t3a 50,000 | @t3b 0
- (total) @t4 His new basis | @t4a __@t4a+0.2 $50,000__ | @t4b __@t4b+0.2 $40,000__
```

So where does that $50,000 go? [n0] Into the new press. [n1] It cost $100,000, and $50,000 of gain is still waiting in it. [n2] So his basis is $50,000. [n4] He'll deduct less depreciation [n4b] each year, and that's how the tax catches up with him. [n3] The new press [n3b] keeps his old holding period, too. [small] Now say that he buys a smaller one. [k1] It costs $40,000, [k2] so he keeps $80,000. [k0] That's more than his gain. [k3] [k4] He only has $70,000 of gain, and he can't be taxed on more than all of it. [k5] So it's what he kept, [k5b] but never more than the gain. [side] Look at the two [t0] side by side. [t1] [t1a] With the first press, he kept $20,000, [t2] [t2a] and he was taxed on that. [t3] [t3a] $50,000 waited, [t4] [t4a] so his basis was $50,000. [t1b] With the small one, he keeps $80,000, [t2b] and he's taxed on $70,000. [t3b] Nothing waits, [t4b] so his basis is just what he paid.

## What he can buy (what)

```screen
# For his press, it has to __@p0* do the same job__
cards h=250
- @p1 ![factory-machine] Another press ;; __@p1b Yes,__ it prints
- @p2 ![delivery-truck] A delivery van ;; __@p2b=yellow No,__ it drives
text @p3 He has __@p3b 2 years__
--- @burns
# If his building burns, __@b0* it's the same tight test__
cards h=250
- @b1 ![brick-shop] Another building // for his shop ;; __@b1b Yes__
- @b2 ![apartments] Apartments // to rent out ;; __@b2b=yellow No,__ he used his himself
text @b3 He has __@b3b 2 years__
--- @city
# If the city takes it, __@c0* any like kind will do__
cards h=230
- @c1 ![brick-shop] Another shop ;; __@c1b Yes__
- @c2 ![apartments] Apartments ;; __@c2b Yes__
- @c3 ![empty-lot] Land to hold ;; __@c3b Yes__
text @c4 And he has __@c4b 3 years__
--- @sum
# Ask __@d0 how he lost it__
table What he lost | What he can buy | Time
- @d1 Anything, in a fire or a theft | @d1b The same use | @d1c __@d1c+0.2 2 years__
- @d2 Business real estate, condemned | @d2b Like kind | @d2c __@d2c+0.2 3 years__
- @d3 His main home, in a federal disaster | @d3b Another home | @d3c __@d3c+0.2 4 years__
```

So what can he buy? [p0] For the press, he needs something that does the same job. That's a much tighter test than like kind. [p1] Another press [p1b] is fine. [p2] A delivery van [p2b] isn't, even if he needs one. [p3] And he has [p3b] 2 years. We'll see when they start in a minute. [burns] Now say it's his shop building that burned down. It's real estate, so can he buy any real estate? No. [b0] After a fire, it's the same tight test. [b1] He can buy [b1b] another building for his shop. [b2] He can't buy apartments to rent out, [b2b] because he used his old building himself. [b3] [b3b] And it's 2 years again. [city] But what if the city takes that building? [c0] Now he gets the wide test, the one from the like-kind exchange. [c1] [c1b] Another shop works. [c2] [c2b] So do apartments, [c3] [c3b] and so does land that he'll hold as an investment. [c4] And he gets [c4b] a third year. [sum] So first, [d0] ask how he lost it. [d1] After a fire or a theft, [d1b] it's the same use, [d1c] and 2 years. [d2] If the city takes real estate that he holds for a business or an investment, [d2b] it's like kind, [d2c] and 3 years. The exam likes that one. [d3] And if he loses his main home in a federally declared disaster, [d3b] he can buy another home, [d3c] and he has 4 years.

## Who he can buy it from (who)

```screen
# A big gain means __@v0* no buying from family__
[left 60]
table His gains from losses this year | His sister's press?
- @v1 $70,000 | @v1b __@v1b+0.2 Yes__, it's $100,000 or less
- @v2 $70,000 + $100,000 = __@v2c $170,000__ | @v2b __@v2b+0.2=yellow No__, it's over $100,000
[right]
image family 1:1 w=420
text @v6 Nothing new __@v6b would come in__
--- @corp
# For a C corporation, __@v3* any gain is too much__
[left 38]
image office 1:1 w=450
[right]
list plain
- @v4 It buys from a related person, // like __@v4c a company that it controls__
- @v6c Then it __@v4b can't put off any gain__
- @v5 One way out: the relative // __@v5b just bought it from a stranger__
```

Can Boyd buy a press from his sister? It depends on the size of his gains. [v1] He has $70,000 of gain from the fire, [v1b] and that's fine, because it isn't over $100,000. But say that he lost a building in the same year, too, [v2] with another $100,000 of gain. Now he's at [v2c] $170,000. [v2b] So he can't buy from a relative, and still put off the gain. [v0] Why not? The family would just move a press from her to him, and keep the cash. [v6] Nothing new [v6b] would come in. [corp] For a C corporation, it's stricter. [v3] The size of the gain doesn't matter. [v4] If it buys from a related person, [v4c] like a company that it controls, [v6c] [v4b] it can't put off any gain. [v5] There's one way out, and it works for everybody. It's fine if the relative [v5b] bought it from a stranger during his replacement period.

## When the clock runs out (clock)

```screen
# The clock runs from __@c9* the year he has the gain__
timeline 2026.7..2030 pad=110
- @c1 2026.95 December 2026 ;; The fire
- @c2 2027.2 ^ March 2027 ;; The check comes
- @c5 2028 End of 2027
- @c3 span green 2028..2030 2 years
- @c4! (ring@c4+0.5) 2030 December 31, 2029 ;; His last day
text @not! Not 2 years __@not+0.5=yellow from the fire__, and not __@not2=yellow from the check__
--- @early
# A press that he bought __@i0* before the fire__ doesn't count
table Boyd buys a press | Does it count?
- @i1 In October 2026, before the fire | @i1b __@i1b+0.2=yellow No__, it isn't a replacement
- @i2 In January 2027, before the check | @i2b __@i2b+0.2 Yes__, it comes after the fire
- @i3 In June 2029 | @i3b __@i3b+0.2 Yes__, it's in time
--- @elect
# He elects on __@j0* his 2027 return__
[left 38]
image marked-return 1:1 w=430
[right]
list plain
- @j1 That's the year __@j1b of the gain__
- @j2 He __@j2b may not have a new press yet__
- @j3 Does he spend too little in the end? // __@j3b=yellow He amends 2027__, and pays for that year
```

When does the clock run out? [c1] The fire was in December 2026. [c2] But the check came in March 2027, and that's when it was more than his basis. [c9] So 2027 is the year that he has the gain. [c5] Go to the end of that year, [c3] and add 2 years. [c4] His last day is December 31, 2029. That's three years after the fire. [not] So don't count from the fire, [not2] and don't count from the check. [early] There's a start, too, and that one is the fire. [i0] A press that he bought before then doesn't count. [i1] So if he bought a spare one in October, [i1b] that isn't a replacement. [i2] But he doesn't have to wait for the check. [i2b] A press that he buys in January counts, [i3] [i3b] and so does one that he buys in the summer of 2029. [elect] And how does he tell the IRS? [j0] He makes the election on his 2027 return, [j1] because that's the year [j1b] of the gain. [j2] He may not have bought anything [j2b] by then, and that's fine. [j3] But if he ends up spending too little, or nothing at all, [j3b] he goes back and amends 2027, and he pays the tax for that year.

## The bank gets paid first (bank)

```screen
# What the bank gets __@m0* still counts as his__
[left 64]
text @m6 His shop building burned, too, and there's __@m6b a mortgage__ on it
stack max=300000 The insurer pays $300,000 for the building
- @m1 gray 90000 __@m1+0.4 $90,000__ ;; To the bank
- @m2 green 210000 __@m2+0.4 $210,000__ ;; To Boyd
eq @m3 $300,000 | @m4 - $200,000 | @m5 = ((@m5+0.3 $100,000 of gain))
[right]
image insurer-pays-lender-first 1:1 w=420
--- @borrow
# It doesn't matter __@o0* where the money came from__
[left 64]
stack max=300000 The new building: it costs $300,000
- @o2 gray 260000 __@o2+0.4 $260,000__ ;; Borrowed
- @o1 green 40000 __@o1+0.4 $40,000__ ;; His own
table tight Is any gain taxed? | Amount
- @o3 What they paid | $300,000
- @o4 What the new one cost | (300,000)
- (total) @o5 Taxed now | ((@o5+0.3 $0))
[right]
image brick-shop 1:1 w=400
text @o6 The check can go on __@o6b paper and ink__
--- @versus
# Here, __@u0* nobody nets the loans__
table | Like-kind exchange | Involuntary conversion
- @u1 Loans | @u1a Net them | @u1b __@u1b+0.2 Leave them out__
- @u2 Taxed now | @u2a The boot | @u2b __@u2b+0.2 What they paid, less the cost__
- @u3 The limit | @u3a The gain | @u3b The gain
text @u4 His new basis: $300,000 - $100,000 = ((@u4b $200,000))
```

One more, and this is where it's different from a like-kind exchange. [m6] The fire got his shop building, too, [m6b] and there's a mortgage on it. [m1] So the insurer pays the bank $90,000 first, [m2] and Boyd gets $210,000. How much did he get? [m0] All of it. Paying off his loan counts as paying him. [m3] So that's $300,000, [m4] and his basis is $200,000. [m5] He has a gain of $100,000. [borrow] Now he buys another shop building for $300,000. [o1] He only puts in $40,000 of his own, [o2] and he borrows the other $260,000. How much is he taxed on? [o3] They paid $300,000, [o4] and the new one cost $300,000. [o5] So he's taxed on nothing. [o0] It doesn't matter where the money came from. [o6] He could even spend the insurance check [o6b] on paper and ink. [versus] So keep the two rules apart. [u1] [u1a] In a like-kind exchange, you net the loans. [u1b] [u0] Here, you leave them out. [u2] [u2a] There, he's taxed on the boot. [u2b] Here, it's what they paid, less what the new one cost. [u3] [u3a] [u3b] And both stop at the gain. [u4] His basis in the new building is $300,000, less the $100,000 that waits. [u4b] That's $200,000.

## The whole thing (recap)

```screen
# What did they pay, __@y0 and what did he spend__?
recap
- @r1 :banknote: What they paid | @r1b All of it, __@r1c* with the bank's share__
- @r2 :receipt: Taxed now | @r2b __@r2c* What he kept__, up to the gain
- @r3 :scale: New basis | @r3b The cost, __@r3c* less the gain that waits__
- @r4 :flame: Fire or theft | @r4b __@r4c* The same use__, within 2 years
- @r5 :landmark: Real estate, condemned | @r5b __@r5c* Like kind__, within 3 years
```

So there are two things to ask. What did they pay, [y0] and what did he spend? [r1] [r1b] Start with everything they paid, [r1c] and that includes the bank's share. [r2] He's taxed on [r2b] [r2c] what he kept, but never more than the gain. [r3] His new basis [r3b] is the cost, [r3c] less the gain that's waiting. [r4] After a fire or a theft, [r4b] [r4c] he needs the same use, and he has 2 years after the year of the gain. [r5] And if the city takes real estate that he holds for business or investment, [r5b] [r5c] it's like kind, and he has 3.

## Where to go next (outro)

[links] So before a client spends the insurance money, make sure they know what they have to buy, and by when. [next] Now you know two ways for a gain to wait. In the next video, there are four files on your desk. Each one says how much is taxed, and you'll check whether it's right.
