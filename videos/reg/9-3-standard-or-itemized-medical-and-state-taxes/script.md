---
number: 9.3
title: Standard or itemized: // medical costs and state taxes
subtitle: A stack of bills has to beat one number
bear: scale
voice: Rob
spoken: shine
links: Adjustments and Deductions: the chapter, practice questions, and a simulation
---

## One number, or your own list (hook)

```screen
# After AGI, __@ti1 one of two amounts__ comes off
[left 42]
image stack-or-block 1:1 w=500
[right]
list plain
- @std __@std2* The standard deduction__ ;; One number from the law
- @itm __@itm2* Itemized deductions__ ;; Certain costs of your own
text @lar Take the one that is __@lar2 larger__
--- @fig
# How many returns __@ti2 itemize__?
columns h=340 bare lines=2
- @f1 gray 2017 // __@f1b 31%__ | 31
- @f2 gray 2018 // __@f2b 11%__ | 11
- @f3 green 2023 // __@f3b 9%__ | 9
text @nl From 2018: __@nlb a larger standard deduction__, and a cap on state taxes
small IRS, Publication 4801, tax years 2017, 2018, and 2023
```

After adjusted gross income, or AGI, almost everybody gets to take off [ti1] one of two amounts. [std] It can be [std2] the standard deduction, and that's one number from the law. [itm] Or you can [itm2] itemize, and that means you add up certain costs of your own. [lar] You'd take whichever is [lar2] larger. [fig] So how many people [ti2] itemize? [f1] For 2017, it was about [f1b] 31% of returns. [nl] Then a new law made [nlb] the standard deduction much larger, and it put a cap on state taxes. [f2] For 2018, it was about [f2b] 11%, [f3] and for 2023, about [f3b] 9%. [title] In this video, we'll start with [number] the number to beat. Then we'll build one family's list. We'll see [care] which medical costs count, [floor] and how much of them is lost. We'll add [taxes] their state and local taxes, [cap] and the cap on those, [shrink] which shrinks for people with high incomes. [both] And then we'll work out the family's return both ways.

## The number to beat (number)

```screen
# The standard deduction __@ti1 for 2026__
table How they file | Standard deduction
- @n1 Single, or married filing separately | ((@n1b $16,100))
- @n2 Head of household | ((@n2b $24,150))
- @n3 Married filing jointly | ((@n3b $32,200))
--- @old
# It grows __@ti2* at 65, or if you are blind__
[left 40]
image retired 1:1 w=480
[right]
table Single, 70, and blind |
- @o1 Standard deduction | $16,100
- @o2 65 or older | __@o2b 2,050__
- @o3 Blind | __@o3b 2,050__
- (total) @o4 Total | ((@o4b $20,200))
small @o5 On a married person's return, each one adds $1,650.
--- @dep
# A dependent's is __@ti3=yellow usually smaller__
[left 40]
image student 1:1 w=460
[right]
table A student a parent can claim | 2026
- @d1 No pay from work | ((@d1b $1,350))
- @d2 __@d2c $3,000 of pay__, __@d2a plus $450__ | ((@d2b $3,450))
- @dm At most, the regular one | __@dmb $16,100__
text @d3 Interest __@d3b=yellow does not raise it__
--- @zero
# Three people get __@ti4=yellow* none at all__
cards h=210
- @z1 ![couple] Files separately, // and __@z1b the spouse // itemizes__
- @z2 ![passport] Is a // __@z2b nonresident // alien__
- @z3 ![calendar] Has a short // year, after // __@z3b changing it__
```

First, the number to beat. Here's [ti1] 2026. [n1] For a single person, or somebody who's married and files separately, it's [n1b] $16,100. [n2] For a head of household, it's [n2b] $24,150, [n3] and on a joint return, it's [n3b] $32,200. [old] It grows [ti2] at 65, or if you're blind. [o1] Take a single person who's 70 and blind. [o2] They add [o2b] $2,050 for their age, [o3] and [o3b] $2,050 more for being blind, [o4] so they get [o4b] $20,200. [o5] For a married person, each of those is $1,650. [dep] It's [ti3] usually smaller if somebody can claim you as a dependent. [d1] With no pay from work, it's [d1b] $1,350. [d2] With pay, it's that pay [d2a] plus $450, if that's more. So a student who earned [d2c] $3,000 gets [d2b] $3,450. [dm] It never goes above [dmb] the regular amount. [d3] Interest on their savings [d3b] doesn't raise it. [zero] And three people get [ti4] none at all. [z1] One is married and files separately, and [z1b] the spouse itemizes. [z2] One is [z2b] a nonresident alien. [z3] And one files for a short year, because they [z3b] changed their tax year.

## Which medical costs count? (care)

```screen
# Elsa and Ralph had __@ti1 an expensive year__
[left 42]
image elsa-family 1:1 w=540 | @el Elsa | @ra Ralph
[right]
big @ag AGI: __@ag2 $110,000__
list plain
- @br Their daughter broke her leg
- @br2 They __@br3 paid part__ of the bills
--- @yes
# These costs __@ti2* count__
cards h=200
- @y1 ![doctor] __@y1b Doctors // and hospitals__
- @y2 ![medicine] __@y2b Prescriptions // and insulin__
- @y3 ![car] __@y3b Getting // to the care__
- @y4 ![insurance] Insurance, // from __@y4b after-tax // money__
--- @no
# These costs __@ti3=yellow* do not__
cards h=200
- @x1 ![gym-weights] __@x1b=yellow A gym__
- @x2 ![scissors] __@x2b=yellow Most cosmetic // surgery__
- @x3 ![store] Medicine __@x3b=yellow without // a prescription__
- @x4 ![piggybank] What __@x4b=yellow an HSA // or insurance__ paid
--- @home
# For work on a house, __@ti4 look at its value__
buckets h=210
- @h1 ![ramp] Elsa's ramp: $2,700
  - @h2 It adds __@h2b nothing__ to the value
  - @h3 __@h3b* All $2,700__ counts
- @h4 ![builder] An elevator: $30,000
  - @h5 It adds __@h5b $18,000__ to the value
  - @h6 __@h6b* $12,000__ counts
--- @stay
# A room near the hospital __@ti5 has its own limit__
[left 40]
image night-inn 1:1 w=480
[right]
table Six nights, at $120 a night |
- @s1 For each person, a night | ((@s1b $50))
- @s2 Elsa and her daughter | $100
- (total) @s3 Six nights | ((@s3b $600))
text @s4 Their meals __@s4b=yellow do not count__
```

[el] Elsa and [ra] Ralph are married, and they file a joint return. [ag] Their AGI for 2026 is [ag2] $110,000. [br] In February, their daughter broke her leg on a ski trip, so it was [ti1] an expensive year. [br2] The insurance paid most of the bills, and they [br3] paid the rest. So which costs [yes] [ti2] count? [y1] [y1b] Doctors, dentists, and hospitals. [y2] Medicine, if it's [y2b] prescribed, and insulin. [y3] Getting to the care, [y3b] for the patient, and for a parent who has to go along. [y4] And health insurance that they [y4b] paid for with money after tax. [no] Some costs [ti3] don't. [x1] That's [x1b] a gym, [x2] [x2b] most cosmetic surgery, [x3] and medicine [x3b] without a prescription. [x4] And you can't count what came out of [x4b] an HSA, a health savings account, or what the insurance paid. [home] For work on a house, [ti4] look at its value. [h1] They built a ramp to the front door for $2,700. [h2] A ramp usually adds [h2b] nothing to the value, [h3] so [h3b] all of it counts. [h4] But say somebody puts in an elevator for $30,000, [h5] and the house is worth [h5b] $18,000 more. [h6] Then only the difference counts, [h6b] $12,000. [stay] And Elsa stayed near the hospital with her daughter. The room was $120 a night, but there's [ti5] a limit. [s1] It's [s1b] $50 a night for each person. [s2] For two people, that's $100, [s3] and for six nights, it's [s3b] $600. [s4] Their meals [s4b] don't count.

## The floor under medical costs (floor)

```screen
# Now __@ti1 add them up__
table Paid in 2026, and not paid back |
- @a1 Hospital and surgeon | $14,500
- @a2 Prescriptions | 1,800
- @a3 The ramp | 2,700
- @a4 The room | 600
- (total) @a5 Costs that count | ((@a5b $19,600))
--- @cut
# The first __@ti2=yellow* 7.5% of AGI__ is lost
eq @c1 $110,000 × 7.5% | @c1b = ((@c1c=black $8,250))
stack @c2 max=19600 Their medical costs: $19,600
- @c3 (hatch) 8250 __@c3b=yellow $8,250__ ;; Under the floor
- @c4 green 11350 __@c4b* $11,350__ ;; Itemized deduction
--- @real
# The floor __@ti3 on 3.8 million returns__
stack @r1 max=118 They listed __@r1b $118 billion__ of medical costs
- @r2 (hatch) 29 __@r2b=yellow $29 billion__ ;; Under the floor
- @r3 green 89 __@r3b $89 billion__ ;; Deducted
small Rounded, from IRS, Publication 4801, tax year 2023, estimates, for returns that deducted them
```

[a1] Now [ti1] add them up. They paid $14,500 to the hospital and the surgeon, [a2] $1,800 for prescriptions, [a3] $2,700 for the ramp, [a4] and $600 for the room. [a5] That's [a5b] $19,600. [cut] But they can't deduct all of that, because medical costs have a floor. The first [ti2] 7.5% of AGI is lost. [c1] For them, 7.5% of $110,000 [c1b] is [c1c] $8,250. [c2] So out of $19,600, [c3] the first [c3b] $8,250 does nothing, [c4] and they deduct [c4b] $11,350. [real] For 2023, about [ti3] 3.8 million returns deducted medical costs. [r1] They listed [r1b] $118 billion, [r2] and about [r2b] $29 billion of that was under it. [r3] The other [r3b] $89 billion was deducted.

## Which taxes count? (taxes)

```screen
# Which taxes __@ti1 count__?
table A tax | Counts?
- @t1 State income tax, __@t1a or sales tax__ | __@t1b* Yes, one of them__
- @t2 Property tax on a home | __@t2b* Yes__
- @t3 Car tax, based on its value | __@t3b* Yes__
- @t4 Federal income tax, or Social Security | __@t4b=yellow* No__
- @t5 A tax on a gift, or on what you inherit | __@t5b=yellow* No__
- @t6 A fine | __@t6b=yellow* No__
--- @pick
# Income tax or sales tax? __@ti4* Not both__
buckets h=210
- @pk1 ![statehouse] State income tax
  - @pk1 They paid ((@pk1b $6,600))
- @pk2 ![store] State sales tax
  - @pk2 They paid __@pk2b=black $2,100__
text @pk3 Where a state has no income tax, __@pk3b sales tax still counts__
--- @when
# It counts in the year __@ti2* when it is paid__
[left 38]
image check 1:1 w=460
[right]
table Elsa and Ralph, 2026 |
- @w1 State tax, from their pay | $5,900
- @w2 State tax for 2025, __@w2b paid in April__ | 700
- @w3 Property tax | 6,300
- @w4 Car tax | 300
- (total) @w5 State and local taxes | ((@w5b $13,200))
--- @sale
# If a house is sold, __@ti3 two people share it__
blocks 12 ;; January | December
- @p1 green 3
- @p2 gray 9
table Sold on April 1, __@p0 at $20 a day__ | Days | Property tax
- @p1 The seller, __@p1b before that day__ | 90 | ((@p1c $1,800))
- @p2 The buyer, __@p2b from that day on__ | 275 | ((@p2c=black $5,500))
text @p3 It does not matter __@p3b* who pays the bill__
```

Next, their taxes. Which ones [ti1] count? [t1] State income tax does, [t1a] or sales tax, but only [t1b] one of them. [t2] Property tax on a home [t2b] counts, [t3] and so does a tax on a car, [t3b] if it's based on the car's value. [t4] Federal income tax and Social Security tax [t4b] don't. [t5] A tax on a gift, or on something you inherit, [t5b] doesn't, [t6] and [t6b] a fine doesn't, either. [pick] So which one would Elsa and Ralph pick? [pk1] In 2026, they paid [pk1b] $6,600 of state income tax, [pk2] and about [pk2b] $2,100 of sales tax. They can't take [ti4] both, so they pick the income tax. [pk3] In a state with no income tax, people can [pk3b] still deduct the sales tax. [when] And a tax counts in the year [ti2] when it's paid, just like a medical bill. [w1] Of that $6,600, $5,900 came out of their pay. [w2] The other $700 was really for 2025, but they [w2b] paid it in April 2026, so it counts for 2026. [w3] Their property tax was $6,300, [w4] and the tax on their car was $300. [w5] Altogether, it's [w5b] $13,200. [sale] If a house is sold during the year, [ti3] two people share the property tax. Say it's $7,300 for the year, [p0] or $20 a day, and the sale is on April 1. [p1] The seller gets the days [p1b] before the sale, [p1c] so that's $1,800. [p2] The buyer gets the rest, [p2b] from that day on, [p2c] and that's $5,500. [p3] It doesn't matter [p3b] who pays the bill.

## The cap on state and local taxes (cap)

```screen
# A floor, __@ti3* and a cap__
stack @fc1 max=100 Medical costs
- @fc1 (hatch) 40 __@fc1b=yellow Lost__ ;; Under the floor
- @fc1 green 60 Deducted ;; The top
stack @fc2 max=100 State and local taxes
- @fc2 green 60 Deducted ;; The bottom
- @fc2 (hatch) 40 __@fc2b=yellow Lost__ ;; Over the cap
--- @old23
# For 2023, a cap __@ti1=yellow cut off most of it__
stack @q1 max=332 They listed __@q1b $332 billion__ of state and local taxes
- @q2 green 121 __@q2b $121 billion__ ;; Deducted
- @q3 (hatch) 211 __@q3b=yellow $211 billion__ ;; Over the cap of that time
small Rounded, from IRS, Publication 4801, tax year 2023, estimates
--- @now
# Now the cap __@ti2* is higher__
columns h=330 $ bare lines=2
- @k1 gray 2024 // __@k1b $10,000__ | 10000
- @k2 gray 2025 // __@k2b $40,000__ | 40000
- @k3 green 2026 // __@k3b $40,400__ | 40400
- @k3c green 2027 // __@k3d $40,804__ | 40804
- @k4 gray 2030 // __@k4b=yellow $10,000__ | 10000
text @k5 Elsa and Ralph: $13,200, so __@k5b* all of it counts__
```

The medical costs had a floor, and these taxes [ti3] have a cap. [fc1] A floor [fc1b] cuts off the bottom, [fc2] and a cap [fc2b] cuts off the top. [old23] How much can that be? [q1] For 2023, people who itemized listed about [q1b] $332 billion of state and local taxes. [q2] But they could only deduct about [q2b] $121 billion. [q3] The cap of that time [ti1] cut off most of it, [q3b] about $211 billion. [now] Now the cap [ti2] is higher. [k1] It was [k1b] $10,000 through 2024. [k2] For 2025, it went up to [k2b] $40,000, [k3] for 2026 it's [k3b] $40,400, [k3c] and for 2027 it's [k3d] $40,804. It grows by 1% a year through 2029. [k4] Then in 2030, it goes back to [k4b] $10,000. [k5] Elsa and Ralph have $13,200, so [k5b] all of it counts.

## When a high income shrinks the cap (shrink)

```screen
# Joan's income __@ti1 is much higher__
[left 40]
image joan 1:1 w=520 | @jo Joan
[right]
table Joan and her husband, 2026 |
- @j1 Modified AGI | __@j1b $575,000__
- @j2 State and local taxes | __@j2b $52,000__
text @j3 Above __@j3b=yellow* $505,000__ (2026) or __@j3c $510,050__ (2027), the cap shrinks
--- @steps
# The cap loses __@ti2* 30% of what is over__
[left 40]
image joan 1:1 w=460
[right]
eq @e1 $575,000 - $505,000 | @e1b = $70,000
eq @e2 $70,000 × 30% | @e2b = ((@e2c=black $21,000))
eq @e3 $40,400 - $21,000 | @e3b = ((@e3c $19,400))
--- @ch
# It stops shrinking __@ti3 at $10,000__
chart h=540 x=400..700 y=0..50000:10000 $ xt="400 $400, 505 $505, 606 $606, 700 $700"
- @v1 line green 400,40400 505,40400 at=412,44000 ;; The whole cap: $40,400
- @v2 line green 505,40400 606.33,10000 dur=1.6
- @v3 line green 606.33,10000 700,10000 at=628,14000 ;; $10,000
- (ring@v4b) @v4 dot dark 575,19400 at=584,21600 ;; $19,400
small Up: the most state and local tax they can deduct. Across: modified AGI, in thousands.
--- @half
# If they file separately, __@ti4 cut it in half__
table | Joint return | Each, if separate
- @m1 The cap | $40,400 | ((@m1b $20,200))
- @m2 It shrinks above | $505,000 | ((@m2b $252,500))
- @m3 It stops at | $10,000 | ((@m3b $5,000))
--- @biz
# The cap is __@ti5* for personal taxes__
buckets h=210
- @i1 ![house] Joan's house
  - @i1 Property tax: __@i1b=yellow under the cap__
- @i2 ![dentist-chair] Joan's clinic
  - @i2 Property tax: __@i2b* a business cost__
  - @i3 A rental's: __@i3b* a rental cost__
--- @ent
# Some businesses can __@ti6 pay the owners' tax__
flow
- @en1 Partnership or S corporation ;; Pays the state income tax
- @en2 Its income ;; __@en2b* Already lower__
- @en3 The owners ;; __@en3b* Nothing under the cap__
```

But for people with high incomes, the cap shrinks. [jo] Joan is a dentist with her own clinic. She and her husband file jointly, and [ti1] their income is much higher. [j1] Their modified AGI is [j1b] $575,000, [j2] and they paid [j2b] $52,000 of state and local taxes. [j3] For 2026, the cap starts to shrink above [j3b] $505,000, and for 2027 above [j3c] $510,050. [steps] It loses [ti2] 30% of what's over. [e1] They're over [e1b] by $70,000. [e2] 30% of that [e2b] is [e2c] $21,000. [e3] So their cap isn't $40,400 anymore. [e3b] It's [e3c] $19,400, and that's all they can deduct. [ch] Here's the whole picture. [v1] Up to $505,000, they'd have the whole cap. [v2] Then it goes down, [v3] but it stops [ti3] at $10,000, a little above $606,000. [v4] And Joan and her husband are here, [v4b] at $19,400. [half] What if a couple files separately? Then [ti4] cut all three numbers in half. [m1] Each one has a cap of [m1b] $20,200. [m2] It shrinks above [m2b] $252,500, [m3] and it stops at [m3b] $5,000. [biz] And one more thing. The cap is only [ti5] for personal taxes. [i1] The property tax on Joan's house is [i1b] under the cap. [i2] But the property tax on her clinic is [i2b] a business cost, so it has no cap. [i3] It's the same for [i3b] a rental. [ent] In many states, a partnership or an S corporation can even [ti6] pay its owners' state income tax itself. [en1] The business pays it, [en2] so its income is [en2b] already lower [en3] when it reaches the owners, and that tax [en3b] never meets their cap.

## The family, both ways (both)

```screen
# Can their list __@ti1 beat $32,200__?
table Elsa and Ralph, 2026 |
- @b1 Medical costs above the floor | __@b1b $11,350__
- @b2 State and local taxes | __@b2b 13,200__
- @b3 Mortgage interest | __@b3b 8,900__
- (total) @b4 Itemized deductions | ((@b4b $33,450))
--- @bar
# Does it beat __@ti4 the standard deduction__?
stack @br0 max=36000 Their list: $33,450
- @br1 green 11350 $11,350 ;; Medical
- @br2 gray 13200 $13,200 ;; Taxes
- @br3x dark 8900 $8,900 ;; Interest
- (mark) @br4 32200 $32,200 standard
text @br5 It is over the line __@br5b* because of the leg__
--- @win
# Itemizing wins __@ti2* by $1,250__
table | Standard | Itemized
- @g1 AGI | $110,000 | $110,000
- @g2 Deduction | __@g2b (32,200)__ | __@g2c (33,450)__
- (total) @g3 Taxable income | ((@g3a=black $77,800)) | @g3c ((@g3b $76,550))
text @g4 They __@g4b* itemize__
--- @wo
# What if __@ti3 nobody broke a leg__?
stack @u1 max=36000 State taxes and mortgage interest: $22,100
- @u2 gray 13200 $13,200 ;; State and local taxes
- @u3 gray 8900 $8,900 ;; Mortgage interest
- (mark) @u4 32200 $32,200 standard
text @u5 Medical costs of $2,000 are __@u5b=yellow* all under the floor__
text @u6 They take __@u6b* the standard deduction__
```

So now Elsa and Ralph can do their return both ways. On a joint return, the number to beat is [ti1] $32,200. [b1] Their medical costs above the floor are [b1b] $11,350. [b2] Their state and local taxes are [b2b] $13,200. [b3] And they paid [b3b] $8,900 of interest on their mortgage, which all counts. [b4] The list comes to [b4b] $33,450. [bar] [br0] So does it beat [ti4] the standard deduction? [br1] Here are the medical costs, [br2] the taxes, [br3x] and the interest. [br4] And here's the line to beat. The list gets over it, but not by much, [br5] and only [br5b] because of the leg. [win] [g1] So itemizing wins, [ti2] by $1,250. [g2] With [g2b] the standard deduction, [g3] taxable income is [g3a] $77,800. [g3c] With [g2c] the list, it's [g3b] $76,550. [g4] So they [g4b] itemize. [wo] But what if [ti3] nobody had broken a leg? [u1] They'd still have [u2] the state and local taxes, [u3] and the interest, and that's $22,100. [u4] The number to beat is still $32,200. [u5] And with normal medical costs, say $2,000, [u5b] nothing gets above the floor. [u6] So they'd take [u6b] the standard deduction.

## Before you choose (recap)

```screen
# Standard or itemized?
recap
- @r1 :scale: The choice | Take __@l1* the larger one__
- @r2 :users-round: Married, filing separately | If one itemizes, __@l2=yellow* the other gets none__
- @r3 :stethoscope: Medical costs | Above __@l3* 7.5% of AGI__
- @r4 :landmark: State and local taxes | Up to __@l4* $40,400__ for 2026
- @r5 :trending-down: A high income | The cap can __@l5=yellow* shrink to $10,000__
- @r6 :store: Taxes of a business | __@l6* No cap__
```

So before you choose, check the list. [r1] You take [l1] the larger one. [r2] If a married couple files separately, and one of them itemizes, [l2] the other gets no standard deduction. [r3] Medical costs count above [l3] 7.5% of AGI. [r4] State and local taxes count up to [l4] $40,400 for 2026. [r5] With a high income, that cap [l5] shrinks, but not below $10,000. [r6] And the taxes of a business [l6] have no cap.

## Where to go next (outro)

So don't ask how big the stack of bills is. Ask how much of it is left after the floor and the cap. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you fix two draft returns. [next] In the next video, we'll look at the interest on that mortgage, and see when it stops being deductible. [date] See you there.
